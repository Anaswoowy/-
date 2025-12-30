
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const DATA = [
  { name: 'التصيد', score: 85 },
  { name: 'الكلمات', score: 92 },
  { name: 'الفيروسات', score: 65 },
  { name: 'الشبكات', score: 78 },
  { name: 'السلوك', score: 88 },
];

const Dashboard: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto py-12 px-6">
      <div className="mb-12">
        <h2 className="text-4xl font-black mb-4">لوحة التقدم الدراسي</h2>
        <p className="text-slate-400 text-lg">راقب مستواك في مهارات الأمن السيبراني.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl">
          <h3 className="text-xl font-bold mb-8 text-white">الأداء حسب الفئة</h3>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={DATA} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={true} vertical={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={14} tickLine={false} axisLine={false} orientation="right" width={100} />
                <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} domain={[0, 100]} />
                <Tooltip 
                  cursor={{ fill: 'rgba(34, 211, 238, 0.05)' }}
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '16px', textAlign: 'right' }}
                  itemStyle={{ color: '#22d3ee', fontWeight: 'bold' }}
                />
                <Bar dataKey="score" radius={[0, 8, 8, 0]} barSize={32}>
                  {DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.score > 80 ? '#22d3ee' : '#3b82f6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl">
            <h4 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-3">التقدير الحالي</h4>
            <div className="text-6xl font-black text-cyan-400">ممتاز</div>
            <p className="text-slate-400 text-sm mt-6 font-medium leading-relaxed italic border-r-4 border-cyan-500 pr-4">
              عمل رائع! الست نادية فخورة جداً بتقدمك الملحوظ في هذه الدروس.
            </p>
          </div>

          <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-8 shadow-xl">
            <h4 className="text-slate-500 text-xs font-black uppercase tracking-widest mb-6">الإنجازات المكتسبة</h4>
            <div className="space-y-5">
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-12 h-12 bg-yellow-500/10 text-yellow-500 rounded-xl flex items-center justify-center text-xl shadow-inner">🏆</div>
                <div>
                  <div className="text-sm font-black text-white">خبير الشبكات</div>
                  <div className="text-[10px] text-slate-500 font-bold">أكملت درس أمان الشبكات</div>
                </div>
              </div>
              <div className="flex items-center space-x-4 space-x-reverse">
                <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-xl flex items-center justify-center text-xl shadow-inner">🛡️</div>
                <div>
                  <div className="text-sm font-black text-white">صائد التصيد</div>
                  <div className="text-[10px] text-slate-500 font-bold">حصلت على درجة كاملة</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
