
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 py-16 px-6 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        <div className="space-y-4">
          <h4 className="text-xl font-black text-white">أكاديمية درع الأمن</h4>
          <p className="text-slate-400 text-sm leading-relaxed font-medium">
            الرفيق التعليمي الأفضل لطلاب 
            <span className="text-cyan-400 font-bold"> مدرسة الحريري الأساسية</span> لتعلم حماية أنفسهم في العالم الرقمي.
          </p>
          <div className="text-xs font-bold text-slate-600">صُممت المنصة لتكون سريعة وبدون أي تأخير.</div>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-xl font-black text-white">اعتمادات المشروع</h4>
          <ul className="text-slate-400 text-sm space-y-3 font-bold">
            <li className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-500">المبرمج:</span> 
              <span className="text-cyan-500">أنس أسامة (Anas Osama)</span>
            </li>
            <li className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-500">بإشراف:</span> 
              <span className="text-white">الست نادية</span>
            </li>
            <li className="flex justify-between border-b border-slate-900 pb-2">
              <span className="text-slate-500">المؤسسة:</span> 
              <span className="text-slate-300">مدرسة الحريري الأساسية</span>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h4 className="text-xl font-black text-white">نصائح سريعة</h4>
          <ul className="text-slate-400 text-sm space-y-3 font-medium">
            <li className="flex items-center space-x-2 space-x-reverse">
              <span className="text-cyan-500 text-lg">•</span>
              <span>استخدم كلمات مرور مختلفة لكل حساب.</span>
            </li>
            <li className="flex items-center space-x-2 space-x-reverse">
              <span className="text-cyan-500 text-lg">•</span>
              <span>لا تفتح روابط من أشخاص لا تعرفهم.</span>
            </li>
            <li className="flex items-center space-x-2 space-x-reverse">
              <span className="text-cyan-500 text-lg">•</span>
              <span>فعّل ميزة التحقق بخطوتين دائماً.</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate-900 text-center">
        <p className="text-slate-600 text-xs font-bold tracking-wide">
          جميع الحقوق محفوظة مدرسة الحريري الأساسية © {new Date().getFullYear()} - برمجة المبدع أنس أسامة
        </p>
      </div>
    </footer>
  );
};

export default Footer;
