import { useState } from "react";
import ShippingPage from "./ShippingPage";
function PaymentGateway() {
  const [activeMethod, setActiveMethod] = useState("card");
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [bankName, setBankName] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [epsProvider, setEpsProvider] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);
  const [amount] = useState(1000); // 1000 ريال

  // Format card number with spaces every 4 digits
  const formatCardNumber = (value) => {
    return value
      .replace(/\s/g, "")
      .replace(/(\d{4})/g, "$1 ")
      .trim();
  };

  // Format expiry date as MM/YY
  const formatExpiry = (value) => {
    return value.replace(/[^0-9]/g, "").replace(/(\d{2})(\d{0,2})/, "$1/$2");
  };

  // Process payment internally
  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Randomly determine success (80% chance)
      const isSuccess = Math.random() > 0.2;

      if (isSuccess) {
        setPaymentStatus("success");
      } else {
        setPaymentStatus("failed");
      }
    } catch (error) {
      setPaymentStatus("error");
    } finally {
      setIsProcessing(false);
    }
  };

  // Reset form
  const resetPayment = () => {
    setPaymentStatus(null);
    setCardNumber("");
    setCardName("");
    setExpiry("");
    setCvc("");
    setBankName("");
    setAccountNumber("");
    setEpsProvider("");
  };

  if (paymentStatus === "success") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100 mb-4">
              <svg
                className="h-6 w-6 text-green-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              تمت عملية الدفع بنجاح
            </h3>
            <p className="text-gray-600 mb-6">
              تم خصم مبلغ {amount} ريال من حسابك
            </p>
            <button
              onClick={resetPayment}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition"
            >
              إتمام عملية أخرى
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (paymentStatus === "failed" || paymentStatus === "error") {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-md p-8 max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
              <svg
                className="h-6 w-6 text-red-600"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {paymentStatus === "failed"
                ? "فشل عملية الدفع"
                : "حدث خطأ في النظام"}
            </h3>
            <p className="text-gray-600 mb-6">
              {paymentStatus === "failed"
                ? "يرجى التحقق من معلومات الدفع والمحاولة مرة أخرى"
                : "يرجى المحاولة مرة أخرى لاحقاً"}
            </p>
            <button
              onClick={resetPayment}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-2 px-4 rounded-md transition"
            >
              المحاولة مرة أخرى
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
<div className="h-full bg-gray-50 grid grid-cols-1 lg:grid-cols-2 shadow-lg p-4">

    <div className="h-full bg-gray-50 flex  justify-center shadow-lg p-4 ">
      <div className="bg-white rounded-xl  overflow-hidden max-w-md w-full">
        <div className="p-6">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
            دفع آمن
          </h2>
          <p className="text-gray-600 text-center mb-6">
            المبلغ: {amount} ريال
          </p>

          <div className="flex border-b border-gray-200 mb-6">
            <button
              type="button"
              className={`flex-1 py-3 px-1 text-center border-b-2 font-medium text-sm ${
                activeMethod === "card"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveMethod("card")}
            >
              💳 بطاقة
            </button>
            <button
              type="button"
              className={`flex-1 py-3 px-1 text-center border-b-2 font-medium text-sm ${
                activeMethod === "bank"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveMethod("bank")}
            >
              🏦 حساب بنكي
            </button>
            <button
              type="button"
              className={`flex-1 py-3 px-1 text-center border-b-2 font-medium text-sm ${
                activeMethod === "eps"
                  ? "border-indigo-500 text-indigo-600"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={() => setActiveMethod("eps")}
            >
              🔐 مدفوعات إلكترونية
            </button>
          </div>

          <form onSubmit={handlePayment}>
            {activeMethod === "card" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    رقم البطاقة
                  </label>
                  <input
                    type="text"
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    اسم حامل البطاقة
                  </label>
                  <input
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    placeholder="كما هو مدون على البطاقة"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      تاريخ الانتهاء
                    </label>
                    <input
                      type="text"
                      value={expiry}
                      onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                      placeholder="MM/YY"
                      maxLength={5}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      رمز الأمان (CVV)
                    </label>
                    <input
                      type="text"
                      value={cvc}
                      onChange={(e) =>
                        setCvc(e.target.value.replace(/[^0-9]/g, ""))
                      }
                      placeholder="123"
                      maxLength={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {activeMethod === "bank" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    اسم البنك
                  </label>
                  <select
                    value={bankName}
                    onChange={(e) => setBankName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  >
                    <option value="">اختر البنك</option>
                    <option value="alrajhi">البنك الأهلي</option>
                    <option value="albilad">بنك البلاد</option>
                    <option value="sabb">بنك ساب</option>
                    <option value="alinma">بنك الإنما</option>
                    <option value="riyad">بنك الرياض</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    رقم الحساب البنكي
                  </label>
                  <input
                    type="text"
                    value={accountNumber}
                    onChange={(e) =>
                      setAccountNumber(e.target.value.replace(/[^0-9]/g, ""))
                    }
                    placeholder="رقم الحساب فقط"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                    required
                  />
                </div>
                <div className="bg-blue-50 p-3 rounded-md">
                  <p className="text-blue-800 text-sm">
                    سيتم التحقق من الحساب البنكي تلقائياً دون الحاجة للخروج من
                    النظام
                  </p>
                </div>
              </div>
            )}

            {activeMethod === "eps" && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">
                    اختر مزود الخدمة
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {["STC Pay", "مدى", "Apple Pay", "Google Pay"].map(
                      (provider) => (
                        <div
                          key={provider}
                          className={`border rounded-md p-3 cursor-pointer ${
                            epsProvider === provider
                              ? "border-indigo-500 bg-indigo-50"
                              : "border-gray-300 hover:border-gray-400"
                          }`}
                          onClick={() => setEpsProvider(provider)}
                        >
                          <div className="flex items-center">
                            <div
                              className={`w-4 h-4 rounded-full border mr-2 ${
                                epsProvider === provider
                                  ? "border-indigo-500 bg-indigo-500"
                                  : "border-gray-400"
                              }`}
                            ></div>
                            <span className="text-sm mr-4">{provider}</span>
                          </div>
                        </div>
                      )
                    )}
                  </div>
                </div>
                {epsProvider && (
                  <div className="bg-blue-50 p-3 rounded-md">
                    <p className="text-blue-800 text-sm">
                      سيتم استخدام {epsProvider} لإتمام الدفع دون مغادرة الصفحة
                    </p>
                  </div>
                )}
              </div>
            )}

            <div className="mt-6">
              <button
                type="submit"
                disabled={isProcessing}
                className={`w-full flex justify-center py-2 px-8 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 ${
                  isProcessing ? "opacity-70 cursor-not-allowed" : ""
                }`}
              >
                {isProcessing ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    جاري المعالجة...
                  </>
                ) : (
                  `دفع ${amount} ريال`
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
          <div className="flex justify-center space-x-4">
            {["Visa", "Mastercard", "Mada", "STC Pay"].map((method) => (
              <div key={method} className="text-xs text-gray-500">
                {method}
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-500 mt-2">
            جميع المعاملات مشفرة ومؤمنة
          </p>
        </div>
      </div>
      
      <ShippingPage/>
    </div>
 </div>

  );
}

export default PaymentGateway;
