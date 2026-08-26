import React, { useMemo } from 'react';
import { Clock, Utensils, Sun, Sunset, Moon, Sparkles, Calendar } from 'lucide-react';
import { WEEKLY_MENU } from '../data/messData';
import { Language, MealRoutine } from '../types';

interface LiveTodayMealProps {
  lang: Language;
  onSelectDay: (dayIndex: number) => void;
}

export const LiveTodayMeal: React.FC<LiveTodayMealProps> = ({ lang, onSelectDay }) => {
  const isHi = lang === 'hi';

  // Get current day and hour
  const now = new Date();
  const currentDayIndex = now.getDay(); // 0 = Sunday, 1 = Monday, etc.
  const currentHour = now.getHours();

  const todayMenu: MealRoutine = useMemo(() => {
    return WEEKLY_MENU.find((m) => m.dayIndex === currentDayIndex) || WEEKLY_MENU[0];
  }, [currentDayIndex]);

  // Determine current/next meal
  // Breakfast: 0-10:30, Lunch: 10:30-15:30, Dinner: 15:30-24:00
  const activeMealType = useMemo(() => {
    if (currentHour < 11) return 'breakfast';
    if (currentHour < 16) return 'lunch';
    return 'dinner';
  }, [currentHour]);

  return (
    <section className="bg-gradient-to-br from-amber-500/10 via-rose-500/5 to-orange-500/10 border border-amber-200/80 rounded-2xl p-4 sm:p-6 shadow-md relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/10 rounded-full blur-xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-amber-200/60">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-lg bg-amber-500 text-white flex items-center justify-center shadow-sm">
            <Utensils className="w-4 h-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-extrabold text-slate-800 tracking-tight">
                {isHi ? "आज का मेन्यू (Today's Menu)" : "Today's Live Menu"}
              </h2>
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>
            <p className="text-xs font-semibold text-rose-700">
              {isHi ? todayMenu.dayHindi : `${todayMenu.day} Routine`}
              {todayMenu.isSpecial && ` • ${todayMenu.specialBadge || 'Special Day'}`}
            </p>
          </div>
        </div>

        <button
          onClick={() => onSelectDay(todayMenu.dayIndex)}
          className="text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1.5 rounded-full transition-colors inline-flex items-center gap-1"
        >
          <Calendar className="w-3 h-3" />
          {isHi ? 'पूरा हफ्ता देखें' : 'View Full Week'}
        </button>
      </div>

      {/* 3 Meal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* Breakfast */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeMealType === 'breakfast'
              ? 'bg-white border-amber-400 ring-2 ring-amber-300/40 shadow-sm'
              : 'bg-white/80 border-slate-200 hover:bg-white'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded-md">
              <Sun className="w-3 h-3" />
              {isHi ? 'नाश्ता (Breakfast)' : 'Breakfast'}
            </span>
            <span className="text-[11px] text-slate-600 font-medium">8:00 - 10:00 AM</span>
          </div>
          <p className="text-sm font-bold text-slate-800 leading-snug">
            {isHi ? todayMenu.breakfastHindi : todayMenu.breakfast}
          </p>
          {activeMealType === 'breakfast' && (
            <span className="mt-2 inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
              ● {isHi ? 'सक्रिय / अगली मील' : 'Active / Next Meal'}
            </span>
          )}
        </div>

        {/* Lunch */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeMealType === 'lunch'
              ? 'bg-white border-amber-400 ring-2 ring-amber-300/40 shadow-sm'
              : 'bg-white/80 border-slate-200 hover:bg-white'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-orange-700 bg-orange-100/70 px-2 py-0.5 rounded-md">
              <Sunset className="w-3 h-3" />
              {isHi ? 'दोपहर भोजन (Lunch)' : 'Lunch'}
            </span>
            <span className="text-[11px] text-slate-600 font-medium">12:30 - 2:30 PM</span>
          </div>
          <p className="text-sm font-bold text-slate-800 leading-snug">
            {isHi ? todayMenu.lunchHindi : todayMenu.lunch}
          </p>
          {activeMealType === 'lunch' && (
            <span className="mt-2 inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
              ● {isHi ? 'सक्रिय / अगली मील' : 'Active / Next Meal'}
            </span>
          )}
        </div>

        {/* Dinner */}
        <div
          className={`p-3.5 rounded-xl border transition-all ${
            activeMealType === 'dinner'
              ? 'bg-white border-amber-400 ring-2 ring-amber-300/40 shadow-sm'
              : 'bg-white/80 border-slate-200 hover:bg-white'
          }`}
        >
          <div className="flex items-center justify-between mb-1.5">
            <span className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 bg-indigo-100/70 px-2 py-0.5 rounded-md">
              <Moon className="w-3 h-3" />
              {isHi ? 'रात का खाना (Dinner)' : 'Dinner'}
            </span>
            <span className="text-[11px] text-slate-600 font-medium">8:00 - 10:00 PM</span>
          </div>
          <p className="text-sm font-bold text-slate-800 leading-snug">
            {isHi ? todayMenu.dinnerHindi : todayMenu.dinner}
          </p>
          {activeMealType === 'dinner' && (
            <span className="mt-2 inline-block text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
              ● {isHi ? 'सक्रिय / अगली मील' : 'Active / Next Meal'}
            </span>
          )}
        </div>
      </div>
    </section>
  );
};
