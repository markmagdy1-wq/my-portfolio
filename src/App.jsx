import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiLayout, FiCode, FiSmartphone, FiSend, FiExternalLink } from 'react-icons/fi';

export default function App() {
  // هنا بنعمل محاكاة لقراءة المشاريع من الـ CMS لحد ما ترفعها لايف
  const [projects, setProjects] = useState([
    { title: "متجر إلكتروني مودرن", description: "تصميم تجربة مستخدم ساحرة متوافقة مع الموبايل", image: "https://unsplash.com", link: "#" },
    { title: "صفحة هبوط لشركة ناشئة", description: "ألوان نيون وحركات بصرية سريعة لزيادة المبيعات", image: "https://unsplash.com", link: "#" }
  ]);

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 font-sans selection:bg-purple-500 selection:text-white">
      
      {/* 1. الـ Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0b0f19]/80 backdrop-blur-md border-b border-purple-500/10 px-6 py-4 flex justify-between items-center">
        <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">Designer.Hub</div>
        <div className="space-x-reverse space-x-6 text-sm text-slate-400">
          <a href="#services" className="hover:text-purple-400 transition-colors">خدماتي</a>
          <a href="#portfolio" className="hover:text-purple-400 transition-colors">أعمالي</a>
          <a href="#contact" className="hover:text-purple-400 transition-colors">تواصل معي</a>
        </div>
      </nav>

      {/* 2. الـ Hero Section (حركات نيون ساحرة) */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-4 relative overflow-hidden pt-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse delay-700"></div>

        <motion.h1 
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6"
        >
          أصنع <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">تجارب ويب</span> تخطف الأنظار
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl text-slate-400 max-w-2xl mb-10 leading-relaxed"
        >
          مرحباً بك! أنا مصمم ومطور مواقع محترف. أساعد الشركات والأفراد في تحويل أفكارهم إلى مواقع وتطبيقات ويب سريعة، تفاعلية، وذات تصميم عصري فريد.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <a href="#portfolio" className="px-8 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 font-medium rounded-full shadow-lg shadow-purple-500/20 transition-all transform hover:-translate-y-1">
            رؤية أعمالي
          </a>
          <a href="#contact" className="px-8 py-3 bg-slate-800/80 hover:bg-slate-800 border border-slate-700 font-medium rounded-full transition-all transform hover:-translate-y-1">
            تواصل معي
          </a>
        </motion.div>
      </section>

      {/* 3. قسم الخدمات (Services) */}
      <section id="services" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <h2 className="text-3xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">كيف يمكنني مساعدتك؟</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "تصميم واجهات UI/UX", desc: "بناء واجهات عصرية ومريحة للمستخدم تضمن بقاء العميل أطول فترة ممكنة.", icon: "🎨" },
            { title: "تطوير تطبيقات الويب", desc: "برمجة مواقع تفاعلية سريعة الصاروخ متوافقة مع محركات البحث SEO.", icon: "💻" },
            { title: "تجاوب كامل مع الموبايل", desc: "تأمين ظهور موقعك بشكل مذهل وبدون أخطاء على كافة شاشات الهواتف والتابلت.", icon: "📱" }
          ].map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10, borderColor: 'rgba(168, 85, 247, 0.4)' }}
              className="p-8 bg-slate-900/40 border border-slate-800 rounded-3xl backdrop-blur-sm transition-all"
            >
              <div className="text-4xl mb-6">{service.icon}</div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. قسم معرض الأعمال (Portfolio) */}
      <section id="portfolio" className="py-24 px-6 max-w-6xl mx-auto border-t border-slate-900">
        <h2 className="text-3xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">آخر المشاريع الإبداعية</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              whileHover={{ scale: 1.02 }}
              className="group bg-slate-900/30 border border-slate-800 rounded-3xl overflow-hidden shadow-xl"
            >
              <div className="overflow-hidden relative h-56 bg-slate-800">
                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">{project.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{project.description}</p>
                <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors">
                  معاينة حية لايف <FiExternalLink />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. قسم تواصل معي (Contact) */}
      <section id="contact" className="py-24 px-6 max-w-3xl mx-auto border-t border-slate-900 text-center">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">لنبدأ مشروعك القادم معاً</h2>
        <p className="text-slate-400 mb-12">هل لديك فكرة رائعة تريد تحويلها إلى موقع حقيقي؟ أرسل لي رسالة فوراً!</p>
        
        <form className="space-y-4 text-right">
          <input type="text" placeholder="اسمك الكريم" className="w-full p-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:outline-none focus:border-purple-500 transition-colors text-slate-100" />
          <input type="email" placeholder="بريدك الإلكتروني" className="w-full p-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:outline-none focus:border-purple-500 transition-colors text-slate-100" />
          <textarea rows="4" placeholder="تفاصيل مشروعك الفخم..." className="w-full p-4 bg-slate-900/50 border border-slate-800 rounded-2xl focus:outline-none focus:border-purple-500 transition-colors text-slate-100 resize-none"></textarea>
          <button type="submit" className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 font-bold rounded-2xl shadow-lg hover:from-purple-500 hover:to-pink-500 transition-all">
            إرسال الرسالة 🚀
          </button>
        </form>
      </section>

    </div>
  );
}
