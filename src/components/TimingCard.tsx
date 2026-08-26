import React from 'react';
import { Clock, Sun, Sunset, Moon } from 'lucide-react';
import { MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface TimingCardProps {
  lang: Language;
}

export const TimingCard: React.FC<TimingCardProps> = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <section className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-slate-200/80">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isHi ? 'भोजन समय सारणी (Mess Timings)' : 'Mess Meal Timings'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {isHi ? 'नियमित समय पर गरम भोजन परोसा जाता है' : 'Strictly maintained hot meal service'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Breakfast Timing */}
        <div className="p-4 rounded-2xl bg-amber-50/60 border border-amber-200 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0">
            <Sun className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
              {isHi ? 'सुबह का नाश्ता' : 'Breakfast'}
            </span>
            <span className="text-sm font-extrabold text-slate-900 block">
              {MESS_CONFIG.timing.breakfast}
            </span>
          </div>
        </div>

        {/* Lunch Timing */}
        <div className="p-4 rounded-2xl bg-orange-50/60 border border-orange-200 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
            <Sunset className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-orange-800 uppercase tracking-wider block">
              {isHi ? 'दोपहर का भोजन' : 'Lunch'}
            </span>
            <span className="text-sm font-extrabold text-slate-900 block">
              {MESS_CONFIG.timing.lunch}
            </span>
          </div>
        </div>

        {/* Dinner Timing */}
        <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0">
            <Moon className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-bold text-indigo-800 uppercase tracking-wider block">
              {isHi ? 'रात का खाना' : 'Dinner'}
            </span>
            <span className="text-sm font-extrabold text-slate-900 block">
              {MESS_CONFIG.timing.dinner}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
