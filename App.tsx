
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Lessons from './components/Lessons';
import AITutor from './components/AITutor';
import Dashboard from './components/Dashboard';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'lessons' | 'tutor' | 'dashboard'>('home');

  const renderContent = () => {
    switch (view) {
      case 'home':
        return <Hero onStart={() => setView('lessons')} />;
      case 'lessons':
        return <Lessons />;
      case 'tutor':
        return (
          <div className="py-12 px-6">
            <div className="max-w-4xl mx-auto mb-10 text-center space-y-4">
              <h2 className="text-4xl font-black text-white">المدرب الذكي التفاعلي</h2>
              <p className="text-slate-400 text-lg font-medium">دعم تعليمي مخصص لطلاب مدرسة الحريري الأساسية بإشراف الست نادية.</p>
            </div>
            <AITutor />
          </div>
        );
      case 'dashboard':
        return <Dashboard />;
      default:
        return <Hero onStart={() => setView('lessons')} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col selection:bg-cyan-500/30 selection:text-cyan-200">
      <Navbar onNavigate={setView} currentView={view} />
      
      <main className="flex-1 transition-all duration-300">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
};

export default App;
