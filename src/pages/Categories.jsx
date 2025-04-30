import { categories } from "./data";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

// تأثيرات الحركة
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

function Categories() {
  return (
    <div className="w-full px-4 sm:px-6 py-12 bg-gradient-to-b from-gray-50 to-white">
      {/* العنوان مع تأثير مميز */}
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-3 relative inline-block">
          <span className="relative z-10">تصفح أقسامنا</span>
          <span className="absolute bottom-0 left-0 w-full h-3 bg-purple-200 opacity-40 -z-0 transform -rotate-1"></span>
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          اكتشف مجموعتنا الواسعة من الفساتين المناسبة لكل المناسبات
        </p>
      </div>

      {/* شبكة الفئات مع تأثيرات حركة */}
      <motion.div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {categories.map((cat) => (
          <motion.div key={cat.id} variants={itemVariants}>
            <Link
              to={`/category/${cat.id}`}
              className="block group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 h-full"
            >
              {/* صورة الفئة مع تأثير التكبير */}
              <div className="aspect-w-3 aspect-h-4 w-full overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
              </div>

              {/* طبقة تدرج لوني */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300" />

              {/* محتوى الفئة */}
              <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                <h3 className="text-2xl font-bold text-white mb-2 transition-transform duration-300 group-hover:translate-y-1">
                  {cat.name}
                </h3>
                <p className="text-gray-200 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  {cat.items} منتج
                </p>
                <button className="mt-3 px-4 py-2 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium border border-white/20 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 hover:bg-white/20">
                  تصفح الآن
                </button>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      {/* زر عرض المزيد (اختياري) */}
      <div className="text-center mt-12">
        <Link
          to="/category"
          className="inline-block px-8 py-3 bg-purple-600 text-white font-medium rounded-full shadow-md hover:bg-purple-700 transition-colors duration-300 hover:shadow-lg"
        >
          عرض جميع الأقسام
        </Link>
      </div>
    </div>
  );
}

export default Categories;
