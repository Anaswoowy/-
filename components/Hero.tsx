
import React from 'react';

const Hero: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="relative overflow-hidden py-24 px-6">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <div className="inline-flex items-center space-x-2 space-x-reverse px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="font-bold">مدعوم بالذكاء الاصطناعي Gemini</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight leading-tight">
          احمِ عالمك <span className="text-cyan-400">الرقمي</span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-3xl mb-10 leading-relaxed font-medium">
          مرحباً بك في مستقبل تعلم الأمن السيبراني. تم بناء هذه المنصة خصيصاً لطلاب 
          <span className="text-cyan-300 font-bold"> مدرسة الحريري الأساسية</span>، باستخدام أحدث تقنيات الذكاء الاصطناعي لجعل التعلم سلساً وتفاعلياً.
        </p>

        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 sm:space-x-reverse">
          <button 
            onClick={onStart}
            className="px-10 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black rounded-xl transition-all shadow-lg shadow-cyan-500/30 transform hover:scale-105"
          >
            ابدأ التعلم الآن
          </button>
          <button className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl border border-slate-700 transition-all">
            استعراض المنهج
          </button>
        </div>

        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-12 grayscale opacity-60">
           <div className="flex flex-col">
             <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">المؤسسة التعليمية</span>
             <span className="text-sm font-bold text-slate-300">مدرسة الحريري الأساسية</span>
           </div>
           <div className="flex flex-col">
             <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">إشراف المعلمة</span>
             <span className="text-sm font-bold text-slate-300">الست نادية</span>
           </div>
           <div className="flex flex-col">
             <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">المبرمج</span>
             <span className="text-sm font-bold text-slate-300">أنس أسامة</span>
           </div>
        </div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
      <div className="absolute top-1/2 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl"></div>
    </div>
  );
};

export default Hero;
