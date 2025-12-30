
import React from 'react';

interface NavbarProps {
  onNavigate: (view: 'home' | 'lessons' | 'tutor' | 'dashboard') => void;
  currentView: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  return (
    <nav className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3 space-x-reverse">
        <div className="w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center shadow-lg shadow-cyan-500/20">
          <svg className="w-6 h-6 text-slate-950" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
        </div>
        <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          أكاديمية درع الأمن
        </span>
      </div>

      <div className="hidden md:flex space-x-8 space-x-reverse">
        {[
          { id: 'home', label: 'الرئيسية' },
          { id: 'lessons', label: 'الدروس' },
          { id: 'tutor', label: 'المدرب الذكي' },
          { id: 'dashboard', label: 'لوحة التقدم' },
        ].map((item) => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as any)}
            className={`text-sm font-bold transition-all hover:text-cyan-400 ${
              currentView === item.id ? 'text-cyan-400 border-b-2 border-cyan-400 pb-1' : 'text-slate-400'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="text-xs text-slate-500 hidden lg:block text-left">
        <div className="font-bold text-cyan-500">مدرسة الحريري الأساسية</div>
        <div className="font-medium text-slate-400">إشراف الست نادية</div>
      </div>
    </nav>
  );
};

export default Navbar;
