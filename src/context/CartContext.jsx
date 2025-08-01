import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // تحميل السلة من localStorage عند التحميل الأولي
  useEffect(() => {
    const loadCart = () => {
      try {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
          const parsedCart = JSON.parse(savedCart);
          // التحقق من صحة البيانات المحملة
          if (Array.isArray(parsedCart)) {
            setCart(parsedCart);
          }
        }
      } catch (error) {
        console.error("Failed to load cart:", error);
        localStorage.removeItem("cart");
      } finally {
        setIsLoading(false);
      }
    };

    loadCart();
  }, []);

  // حفظ السلة في localStorage عند أي تغيير
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem("cart", JSON.stringify(cart));
    }
  }, [cart, isLoading]);

  // إضافة إلى السلة مع معالجة الأخطاء
  const addToCart = useCallback((product, quantity = 1, options = {}) => {
    if (!product || !product.id) {
      toast.error("منتج غير صحيح");
      return;
    }

    if (quantity < 1) {
      toast.warning("الكمية يجب أن تكون على الأقل 1");
      return;
    }

    setCart((prevCart) => {
      const existingItemIndex = prevCart.findIndex(
        (item) =>
          item.product.id === product.id &&
          JSON.stringify(item.options) === JSON.stringify(options)
      );

      if (existingItemIndex >= 0) {
        // تحديث الكمية إذا كان المنتج موجودًا بنفس الخيارات
        const updatedCart = [...prevCart];
        updatedCart[existingItemIndex] = {
          ...updatedCart[existingItemIndex],
          quantity: updatedCart[existingItemIndex].quantity + quantity,
        };
        toast.success("تم تحديث الكمية في السلة");
        return updatedCart;
      } else {
        console.log("Cart items:", cart);
        // إضافة منتج جديد إلى السلة
        toast.success("تمت إضافة المنتج إلى السلة");
        return [
          ...prevCart,
          {
            product,
            quantity,
            options,
            addedAt: new Date().toISOString(),
          },
        ];
      }
    });
  }, []);

  // إزالة من السلة
  const removeFromCart = useCallback((cartItemId) => {
    setCart((prevCart) => {
      const updatedCart = prevCart.filter(
        (item) => item.product.id !== cartItemId
      );
      if (updatedCart.length < prevCart.length) {
        toast.success("تمت إزالة المنتج من السلة");
      }
      return updatedCart;
    });
  }, []);

  // تحديث الكمية مع التحقق
  const updateQuantity = useCallback((cartItemId, newQuantity) => {
    if (newQuantity < 1) {
      toast.warning("الكمية يجب أن تكون على الأقل 1");
      return;
    }

    if (newQuantity > 100) {
      toast.warning("الحد الأقصى للكمية هو 100");
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === cartItemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  }, []);

  // تفريغ السلة
  const clearCart = useCallback(() => {
    setCart([]);
    toast.info("تم تفريغ السلة");
  }, []);

  // حساب الإجمالي مع الخصومات إن وجدت
  const cartTotal = cart.reduce((total, item) => {
    const price =
      typeof item.product.price === "string"
        ? parseFloat(item.product.price.replace(/[^\d.-]/g, ""))
        : item.product.price;
    return total + price * item.quantity;
  }, 0);

  // حساب عدد العناصر الفريدة
  const uniqueItemsCount = cart.length;

  // حساب إجمالي الكميات
  const totalItemsCount = cart.reduce(
    (count, item) => count + item.quantity,
    0
  );

  // التحقق من وجود منتج في السلة
  const isInCart = useCallback(
    (productId) => {
      return cart.some((item) => item.product.id === productId);
    },
    [cart]
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        isLoading,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        uniqueItemsCount,
        totalItemsCount,
        isInCart,
        cartDiscount: cart.reduce(
          (total, item) =>
            item.product.discountPrice
              ? total +
                (item.product.price - item.product.discountPrice) *
                  item.quantity
              : total,
          0
        ),
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
