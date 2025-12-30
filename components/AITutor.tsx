
import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage } from '../types';
import { chatWithAI, generateSpeech } from '../services/geminiService';
import { playPCM } from '../services/audioService';

const AITutor: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "مرحباً! أنا مدربك الذكي في أكاديمية الأمن السيبراني. هل أنت مستعد لتعلم كيفية حماية نفسك على الإنترنت؟ اسألني عن أي شيء!", timestamp: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      
      const response = await chatWithAI(input, history);
      const aiMessage: ChatMessage = { 
        role: 'model', 
        text: response || "عذراً، واجهت مشكلة في الاتصال. يرجى المحاولة مرة أخرى.", 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleListen = async (text: string, index: number) => {
    setIsSpeaking(index);
    try {
      const audioData = await generateSpeech(text);
      if (audioData) {
        await playPCM(audioData);
      }
    } catch (error) {
      console.error("Audio error:", error);
    } finally {
      setIsSpeaking(null);
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[70vh] flex flex-col bg-slate-900/40 border border-slate-800/50 rounded-3xl overflow-hidden backdrop-blur-xl shadow-2xl transition-all duration-500 hover:border-cyan-500/30">
      <div className="p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/60 backdrop-blur-md">
        <div className="flex items-center space-x-4 space-x-reverse">
          <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-cyan-500/20 ring-2 ring-cyan-500/20">
            <svg className="w-7 h-7 text-slate-950" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
          </div>
          <div>
            <h3 className="font-black text-white text-xl">المدرب الذكي (AI)</h3>
            <p className="text-xs text-cyan-400 font-bold uppercase tracking-widest">مدرسة الحريري الأساسية</p>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-slate-500 font-black px-3 py-1 bg-slate-800/50 rounded-full border border-slate-700">برمجة أنس أسامة</span>
          <span className="text-[9px] text-cyan-600 mt-1 font-bold">بإشراف الست نادية</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 bg-gradient-to-b from-slate-950/40 to-transparent">
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fadeIn`}>
            <div className={`group relative max-w-[85%] px-6 py-4 rounded-3xl shadow-xl transition-all duration-300 ${
              msg.role === 'user' 
                ? 'bg-gradient-to-br from-cyan-600 to-blue-700 text-white rounded-tr-none' 
                : 'bg-slate-800/80 text-slate-100 rounded-tl-none border border-slate-700/50'
            }`}>
              <p className="text-base leading-relaxed font-medium mb-2">{msg.text}</p>
              
              <div className="flex items-center justify-between mt-3 opacity-60 group-hover:opacity-100 transition-opacity">
                <span className="text-[10px] font-bold">
                  {msg.timestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
                </span>
                
                {msg.role === 'model' && (
                  <button 
                    onClick={() => handleListen(msg.text, i)}
                    disabled={isSpeaking !== null}
                    className={`flex items-center space-x-1 space-x-reverse px-3 py-1 rounded-full bg-slate-950/50 hover:bg-cyan-500 hover:text-slate-950 transition-all text-[10px] font-bold ${isSpeaking === i ? 'animate-pulse text-cyan-400' : ''}`}
                  >
                    <svg className={`w-4 h-4 ${isSpeaking === i ? 'animate-bounce' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                    <span>{isSpeaking === i ? 'جاري القراءة...' : 'استمع'}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-slate-800/50 px-6 py-5 rounded-3xl rounded-tl-none flex space-x-2 space-x-reverse items-center border border-slate-700/50 backdrop-blur-md">
              <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-bounce"></div>
              <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-2.5 h-2.5 bg-cyan-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-slate-950/80 border-t border-slate-800">
        <div className="flex space-x-4 space-x-reverse max-w-4xl mx-auto">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="اسأل عن أي شيء في الأمن السيبراني..."
            className="flex-1 bg-slate-900/50 border border-slate-700 rounded-2xl px-6 py-4 text-base focus:outline-none focus:ring-2 focus:ring-cyan-500/50 text-white placeholder-slate-500 transition-all focus:bg-slate-900"
          />
          <button
            onClick={handleSend}
            disabled={isLoading}
            className="px-8 bg-gradient-to-br from-cyan-500 to-blue-600 text-slate-950 rounded-2xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 shadow-xl shadow-cyan-500/20 font-black text-lg"
          >
            <svg className="w-7 h-7 rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default AITutor;
