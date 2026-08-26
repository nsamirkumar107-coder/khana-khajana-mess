import React from 'react';
import { UtensilsCrossed, ShieldCheck, Sparkles, Clock, Droplets, HeartHandshake, CheckCircle } from 'lucide-react';
import { MESS_FEATURES } from '../data/messData';
import { Language } from '../types';

interface SpecialHighlightsProps {
  lang: Language;
}

const iconMap: Record<string, React.ReactNode> = {
  UtensilsCrossed: <UtensilsCrossed className="w-5 h-5 text-rose-600" />,
  ShieldCheck: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
  Sparkles: <Sparkles className="w-5 h-5 text-amber-600" />,
  Clock: <Clock className="w-5 h-5 text-blue-600" />,
  Droplets: <Droplets className="w-5 h-5 text-cyan-600" />,
  HeartHandshake: <HeartHandshake className="w-5 h-5 text-purple-600" />,
};

export const SpecialHighlights: React.FC<SpecialHighlightsProps> = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-slate-200/80">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isHi ? 'खाना खजाना की विशेषताएं (Why Choose Us)' : 'Why Choose Khana Khajana Mess'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {isHi ? 'शुद्धता, स्वाद और सेहत का पूरा ख्याल' : 'Purity, taste, health & timely dining'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {MESS_FEATURES.map((item, idx) => (
          <div
            key={idx}
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 hover:border-slate-300 hover:bg-slate-100/50 transition-all flex flex-col justify-start"
          >
            <div className="w-10 h-10 rounded-xl bg-white shadow-xs border border-slate-200 flex items-center justify-center mb-3">
              {iconMap[item.icon] || <CheckCircle className="w-5 h-5 text-slate-600" />}
            </div>
            <h3 className="font-extrabold text-slate-800 text-sm sm:text-base mb-1">
              {isHi ? item.titleHindi : item.title}
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              {isHi ? item.descriptionHindi : item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
