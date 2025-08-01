import  { useEffect, useState } from "react";
import { Breadcrumbs, Typography, Link as MUILink } from "@mui/material";
import { useLocation, Link } from "react-router-dom";
import { featuredDresses, categories } from "../pages/data";

const routeNames = {
  "": "الرئيسية",
  user: "العميل",
  home: "الرئيسية",
  product: "تفاصيل المنتج",
  checkout: "الدفع",
  Payment: "الدفع",
  Order: "طلباتي",
  admin: "الإدارة",
  "product-list": "قائمة المنتجات",
  "add-product": "إضافة منتج",
  "new-arrivals": "العروض ",
  "isOnSale": "المخفضة",
  "isFeatured":"المميزة",
  "order-list": "قائمة الطلبات",
  settings: "الإعدادات",
  category: "الأصناف",
  Products: "كل المنتجات",
  Model: "الموديلات",
  products: "منتجات",
};

const BreadcrumbsNav = () => {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  const [productName, setProductName] = useState("");
  const [categoryName, setCategoryName] = useState("");

  useEffect(() => {
    const lastSegment = pathnames[pathnames.length - 1];

    // تحميل اسم المنتج إذا الصفحة صفحة منتج
    if (pathnames.includes("product") && !isNaN(lastSegment)) {
      const productId = parseInt(lastSegment);
      const product = featuredDresses.find((item) => item.id === productId);
      setProductName(product?.name || "اسم غير متوفر");
    } else {
      setProductName("");
    }

    // تحميل اسم التصنيف إذا الصفحة صفحة تصنيف
    if (pathnames.includes("category") && !isNaN(lastSegment)) {
      const categoryId = parseInt(lastSegment);
      const category = featuredDresses.find(
        (item) => item.category === categoryId
      );
      setCategoryName(category?.name || "اسم غير متوفر");
    } else {
      setCategoryName("");
    }
  }, [location]);

  return (
    <div className="p-4 mx-10">
      <Breadcrumbs separator="›" aria-label="breadcrumb" >
        <MUILink component={Link} to="/" underline="hover" color="inherit">
          <h1 className="font-bold text-lg">الرئيسية</h1>
        </MUILink>

        {pathnames.map((value, index) => {
          const to = "/" + pathnames.slice(0, index + 1).join("/");
          const isLast = index === pathnames.length - 1;

          const isProductDetail =
            pathnames[index - 1] === "product" && !isNaN(value);
          const isCategoryDetail =
            pathnames[index - 1] === "category" && !isNaN(value);

          let name = routeNames[value] || value;

          if (isProductDetail && productName) {
            name = productName;
          } else if (isCategoryDetail && categoryName) {
            name = categoryName;
          }

          return isLast ? (
            <Typography color="text.primary" key={to}>
              {name}
            </Typography>
          ) : (
            <MUILink
              className="font-bold text-3xl"
              component={Link}
              to={to}
              underline="hover"
              color="inherit"
              key={to}
            >
              {name}
            </MUILink>
          );
        })}
      </Breadcrumbs>
    </div>
  );
};

export default BreadcrumbsNav;
