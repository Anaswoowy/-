
import React, { useState } from 'react';
import { Lesson } from '../types';
import { generateLessonContent, generateSpeech } from '../services/geminiService';
import { playPCM } from '../services/audioService';

const LESSONS: Lesson[] = [
  { id: '1', title: 'التصيد الاحتيالي', description: 'تعلم كيف تكتشف الرسائل والمواقع المزيفة التي تحاول سرقة بياناتك.', difficulty: 'Beginner', category: 'الهندسة الاجتماعية' },
  { id: '2', title: 'أمان كلمات المرور', description: 'كيفية إنشاء كلمات مرور قوية جداً واستخدام التحقق بخطوتين.', difficulty: 'Beginner', category: 'الهوية الرقمية' },
  { id: '3', title: 'الحماية من الفيروسات', description: 'أنواع البرمجيات الخبيثة وكيف تحمي أجهزة المدرسة والمنزل.', difficulty: 'Intermediate', category: 'التهديدات الرقمية' },
  { id: '4', title: 'أمان الشبكات والواي فاي', description: 'التصفح الآمن عند استخدام شبكات الواي فاي العامة والمدارس.', difficulty: 'Intermediate', category: 'الشبكات' },
  { id: '5', title: 'التنمر الإلكتروني', description: 'كيفية التعامل مع التنمر والبقاء آمناً في وسائل التواصل الاجتماعي.', difficulty: 'Beginner', category: 'السلوك الرقمي' },
  { id: '6', title: 'خصوصية البيانات', description: 'أهمية حماية معلوماتك الشخصية وصورك من الوصول غير المصرح به.', difficulty: 'Beginner', category: 'الخصوصية' },
  { id: '7', title: 'أمان الهواتف المحمولة', description: 'حماية هاتفك الذكي من التطبيقات المشبوهة والأذونات الزائدة.', difficulty: 'Intermediate', category: 'الأجهزة المحمولة' },
  { id: '8', title: 'الأمان في وسائل التواصل', description: 'ضبط إعدادات الخصوصية في تيك توك وإنستغرام وغيرها من المنصات.', difficulty: 'Beginner', category: 'السلوك الرقمي' },
  { id: '9', title: 'المصادقة الثنائية (2FA)', description: 'لماذا تعتبر الرموز التي تصل لهاتفك أهم خط دفاع عن حساباتك.', difficulty: 'Intermediate', category: 'الهوية الرقمية' },
  { id: '10', title: 'التسوق الآمن عبر الإنترنت', description: 'كيف تميز بين المتاجر الحقيقية والمزيفة وتستخدم طرق دفع آمنة.', difficulty: 'Intermediate', category: 'التجارة الإلكترونية' },
  { id: '11', title: 'النسخ الاحتياطي للبيانات', description: 'أهمية حفظ نسخة من ملفاتك الدراسية وصورك الشخصية في مكان آمن.', difficulty: 'Beginner', category: 'إدارة البيانات' },
  { id: '12', title: 'الأثر الرقمي (Digital Footprint)', description: 'كل ما تفعله على الإنترنت يترك أثراً دائماً؛ تعلم كيف تديره بذكاء.', difficulty: 'Beginner', category: 'السلوك الرقمي' },
  { id: '13', title: 'سرقة الهوية الرقمية', description: 'ماذا تفعل إذا انتحل شخص شخصيتك وما هي العلامات التحذيرية؟', difficulty: 'Advanced', category: 'الجرائم الإلكترونية' },
  { id: '14', title: 'أمان إنترنت الأشياء (IoT)', description: 'حماية الساعات الذكية والأجهزة المنزلية المتصلة من الاختراق.', difficulty: 'Advanced', category: 'الأجهزة الذكية' },
  { id: '15', title: 'التحقق من المعلومات', description: 'كيف تميز بين الأخبار الحقيقية والإشاعات المضللة في الفضاء الرقمي.', difficulty: 'Beginner', category: 'الوعي المعلوماتي' },
];

const Lessons: React.FC = () => {
  const [activeLesson, setActiveLesson] = useState<Lesson | null>(null);
  const [lessonContent, setLessonContent] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const startLesson = async (lesson: Lesson) => {
    setActiveLesson(lesson);
    setLoading(true);
    setLessonContent(null);
    try {
      const content = await generateLessonContent(lesson);
      setLessonContent(content || 'فشل تحميل محتوى الدرس.');
    } catch (error) {
      console.error(error);
      setLessonContent('حدث خطأ أثناء إنشاء المحتوى. يرجى التحقق من اتصالك.');
    } finally {
      setLoading(false);
    }
  };

  const handleListen = async () => {
    if (!lessonContent) return;
    setIsSpeaking(true);
    try {
      const audioData = await generateSpeech(lessonContent.slice(0, 1000));
      if (audioData) {
        await playPCM(audioData);
      }
    } catch (error) {
      console.error("Audio error:", error);
    } finally {
      setIsSpeaking(false);
    }
  };

  if (activeLesson) {
    return (
      <div className="max-w-4xl mx-auto py-10 px-6">
        <div className="flex justify-between items-center mb-10">
          <button 
            onClick={() => setActiveLesson(null)}
            className="flex items-center space-x-2 space-x-reverse text-cyan-400 hover:text-cyan-300 font-black bg-cyan-500/5 px-4 py-2 rounded-xl border border-cyan-500/10 transition-all hover:scale-105"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
            <span>العودة إلى القائمة</span>
          </button>

          {!loading && lessonContent && (
            <button 
              onClick={handleListen}
              disabled={isSpeaking}
              className={`flex items-center space-x-2 space-x-reverse px-6 py-2.5 rounded-xl font-bold transition-all shadow-lg ${isSpeaking ? 'bg-slate-800 text-cyan-400 animate-pulse' : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 hover:scale-105'}`}
            >
              <svg className={`w-5 h-5 ${isSpeaking ? 'animate-bounce' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
              </svg>
              <span>{isSpeaking ? 'جاري القراءة...' : 'استمع للدرس'}</span>
            </button>
          )}
        </div>

        <div className="bg-slate-900/60 border border-slate-800/50 rounded-[2.5rem] p-12 backdrop-blur-xl shadow-2xl transition-all duration-700 hover:border-cyan-500/20">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
            <h2 className="text-4xl font-black text-white leading-tight">{activeLesson.title}</h2>
            <div className="flex gap-2">
              <span className="px-5 py-2 bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 rounded-full text-sm font-black uppercase tracking-wider">
                {activeLesson.difficulty === 'Beginner' ? 'مبتدئ' : activeLesson.difficulty === 'Intermediate' ? 'متوسط' : 'متقدم'}
              </span>
              <span className="px-5 py-2 bg-slate-800 border border-slate-700 text-slate-400 rounded-full text-sm font-black uppercase">
                {activeLesson.category}
              </span>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-32">
              <div className="w-20 h-20 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin mb-8 shadow-glow"></div>
              <p className="text-slate-400 animate-pulse font-black text-xl">الذكاء الاصطناعي يجهز لك الدرس...</p>
            </div>
          ) : (
            <div className="prose prose-invert max-w-none text-slate-200 whitespace-pre-wrap leading-relaxed font-medium text-xl">
              {lessonContent}
              
              <div className="mt-20 pt-10 border-t border-slate-800/50 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-black italic">
                 <div className="flex items-center space-x-2 space-x-reverse">
                   <div className="w-2 h-2 bg-cyan-500 rounded-full"></div>
                   <span className="text-slate-500">مدرسة الحريري الأساسية</span>
                 </div>
                 <div className="text-cyan-600 bg-cyan-500/5 px-4 py-2 rounded-full border border-cyan-500/10">
                   برمجة أنس أسامة - إشراف الست نادية
                 </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto py-16 px-6">
      <div className="mb-16 flex flex-col md:flex-row justify-between items-end gap-6">
        <div>
          <h2 className="text-5xl font-black mb-4 bg-gradient-to-l from-white to-slate-500 bg-clip-text text-transparent">وحدات التعلم</h2>
          <p className="text-slate-400 text-xl font-medium">دروس مختارة بعناية لطلاب مدرسة الحريري الأساسية.</p>
        </div>
        <div className="hidden md:block text-right">
          <p className="text-xs font-black text-slate-600 uppercase tracking-[0.2em] mb-1">المطور الرئيسي</p>
          <p className="text-lg font-black text-cyan-500">أنس أسامة</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {LESSONS.map((lesson) => (
          <div 
            key={lesson.id}
            onClick={() => startLesson(lesson)}
            className="group cursor-pointer bg-slate-900/40 border border-slate-800/50 p-10 rounded-[2.5rem] hover:border-cyan-500/50 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/10 transform hover:-translate-y-2 backdrop-blur-sm"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center mb-10 group-hover:from-cyan-500 group-hover:to-blue-600 group-hover:text-slate-950 transition-all shadow-xl">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-black mb-4 group-hover:text-cyan-400 transition-colors leading-tight h-16 line-clamp-2">{lesson.title}</h3>
            <p className="text-slate-400 text-base mb-10 leading-relaxed font-medium h-18 overflow-hidden line-clamp-3">{lesson.description}</p>
            <div className="flex items-center justify-between border-t border-slate-800/50 pt-8">
              <span className="text-[11px] font-black text-slate-500 uppercase tracking-widest">
                {lesson.difficulty === 'Beginner' ? 'مستوى مبتدئ' : lesson.difficulty === 'Intermediate' ? 'مستوى متوسط' : 'مستوى متقدم'}
              </span>
              <div className="w-10 h-10 rounded-full border border-slate-800 flex items-center justify-center group-hover:bg-cyan-500 group-hover:text-slate-950 transition-all group-hover:border-cyan-500">
                <svg className="w-5 h-5 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </div>
          </div>
        ))}
        
        {/* Coming Soon Card */}
        <div className="bg-slate-900/20 border border-slate-800/30 p-10 rounded-[2.5rem] border-dashed flex flex-col items-center justify-center text-center group">
          <div className="w-16 h-16 bg-slate-800/50 rounded-full flex items-center justify-center mb-6 text-slate-600 group-hover:text-cyan-500/50 transition-colors">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="text-2xl font-black text-slate-600 mb-2">قريباً جداً</h3>
          <p className="text-slate-700 font-bold text-lg">سيكون هناك المزيد من الدروس قريباً</p>
          <div className="mt-4 text-[10px] text-slate-800 font-black uppercase tracking-widest">مدرسة الحريري الأساسية</div>
        </div>
      </div>
    </div>
  );
};

export default Lessons;
