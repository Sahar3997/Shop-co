import { useState } from 'react';
import { motion } from 'framer-motion';
import { b } from 'framer-motion/client';

const CheckoutPage = () => {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, name: 'الشحن' },
    { id: 2, name: 'الدفع' },
    { id: 3, name: 'مراجعة الطلب' }
  ];
  const style_InputCkenck="w-full px-4 py-2 border   shadow-inner border-gray-300 outline-none rounded-md focus:border-purple-600";

  return (
    <div className="min-h-screen bg-gray-100 shadow-inner py-12 mt-12 z-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* خطوات التقدم */}
        <div className="mb-8">
          <div className="flex items-center  justify-center space-x-12">
            {steps.map((stepItem) => (
              <div key={stepItem.id} className="flex items-center">
                <div className={`flex items-center justify-center w-10 h-10 rounded-full 
                  ${step >= stepItem.id ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' : 'bg-gray-200 text-gray-600'}
                  transition-all duration-300`}>
                  {stepItem.id}
                </div>
                <span className="ml-3 mx-2 text-sm font-medium text-gray-700">{stepItem.name}</span>
                {stepItem.id !== steps.length && (
                  <div className={`w-24 h-0.5 ml-4 ${step > stepItem.id ? 'bg-purple-600' : 'bg-gray-200'}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* نماذج الإكمال */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          {step === 1 && (
            <div className="space-y-6 ">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">معلومات الشحن</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">الاسم الأول</label>
                  <input
                    type="text"
                    className={`${style_InputCkenck}`}
                    placeholder="أدخل اسمك الأول"
                
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">اسم العائلة</label>
                  <input
                    type="text"
                    className={`${style_InputCkenck}`}
                    placeholder="أدخل اسم العائلة"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-2">العنوان</label>
                  <input
                    type="text"
                    className={`${style_InputCkenck}`}
                    placeholder="أدخل عنوانك"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">المدينة</label>
                  <input
                    type="text"
                    className={`${style_InputCkenck}`}
                    placeholder="أدخل اسم المدينة"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم الهاتف</label>
                  <input
                    type="tel"
                    className={`${style_InputCkenck}`}
                    placeholder="أدخل رقم هاتفك"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">تفاصيل الدفع</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">رقم البطاقة</label>
                  <input
                    type="text"
                    className={`${style_InputCkenck}`}
                    placeholder="1234 5678 9012 3456"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">تاريخ الانتهاء</label>
                    <input
                      type="text"
                      className={`${style_InputCkenck}`}
                      placeholder="MM/YY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">CVV</label>
                    <input
                      type="text"
                      className={`${style_InputCkenck}`}
                      placeholder="123"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">مراجعة الطلب</h2>
              <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الإجمالي الفرعي</span>
                  <span className="text-gray-900 font-medium">199.99 ر.س</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الشحن</span>
                  <span className="text-gray-900 font-medium">9.99 ر.س</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">الضرائب</span>
                  <span className="text-gray-900 font-medium">20.00 ر.س</span>
                </div>
                <div className="border-t pt-4">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-gray-900">الإجمالي</span>
                    <span className="text-lg font-bold text-gray-900">229.98 ر.س</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* أزرار التنقل */}
          <div className="mt-8 flex justify-between">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 transition-colors duration-300"
              >
                العودة
              </button>
            )}
            <button
              onClick={() => {
                if (step < 3) setStep(step + 1);
                else alert('تم تقديم الطلب بنجاح!');
              }}
              className="ml-auto px-6 py-3 bg-green-600 text-white rounded-md hover:bg-blue-700 transition-colors duration-300"
            >
              {step === 3 ? 'تأكيد الطلب' : 'التالي'}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default CheckoutPage;
