import React, { useState } from 'react';
import { CalendarRange, Search, Table, LayoutGrid, Sun, Sunset, Moon, Sparkles, Check, Utensils } from 'lucide-react';
import { WEEKLY_MENU } from '../data/messData';
import { Language, MealRoutine } from '../types';

interface WeeklyMenuSectionProps {
  lang: Language;
  selectedDayIndex: number;
  onSelectDay: (index: number) => void;
}

export const WeeklyMenuSection: React.FC<WeeklyMenuSectionProps> = ({
  lang,
  selectedDayIndex,
  onSelectDay,
}) => {
  const isHi = lang === 'hi';
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const currentDayIndex = new Date().getDay();

  // Find active day menu object
  const activeDayMenu = WEEKLY_MENU.find((m) => m.dayIndex === selectedDayIndex) || WEEKLY_MENU[0];

  // Filtered menu if searching
  const filteredDays = WEEKLY_MENU.filter((m) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const content = `${m.day} ${m.dayHindi} ${m.breakfast} ${m.breakfastHindi} ${m.lunch} ${m.lunchHindi} ${m.dinner} ${m.dinnerHindi}`.toLowerCase();
    return content.includes(query);
  });

  return (
    <section id="weekly-menu-section" className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-slate-200/80">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <CalendarRange className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isHi ? 'साप्ताहिक मेन्यू (Weekly Routine)' : 'Weekly Routine Menu'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              {isHi
                ? 'सोमवार से रविवार तक प्रतिदिन अलग और स्वादिष्ट भोजन'
                : 'Balanced & delicious food schedule for all 7 days'}
            </p>
          </div>
        </div>

        {/* View Switcher Controls */}
        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
            <button
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'cards'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>{isHi ? 'डे-वाइज' : 'Day View'}</span>
            </button>
            <button
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                viewMode === 'table'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Table className="w-3.5 h-3.5" />
              <span>{isHi ? 'सारणी (Table)' : 'Full Table'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Dish Bar */}
      <div className="relative mb-5">
        <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={
            isHi
              ? 'व्यंजन खोजें (उदा. पनीर, खीर, बिरयानी, पराठा, कढ़ी, अंडा, चिकन...)'
              : 'Search dish (e.g. Paneer, Kheer, Biryani, Paratha, Kadhi, Chicken...)'
          }
          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-600 hover:text-slate-700 bg-slate-200 px-2 py-0.5 rounded-md"
          >
            Clear
          </button>
        )}
      </div>

      {/* If Search Query Active */}
      {searchQuery.trim() ? (
        <div className="space-y-4">
          <div className="text-xs font-bold text-slate-600">
            {isHi ? `खोज परिणाम (${filteredDays.length} दिन मिले)` : `Search results (${filteredDays.length} days found)`}
          </div>
          {filteredDays.length === 0 ? (
            <div className="text-center py-8 text-slate-600 text-sm">
              {isHi ? 'कोई मिलान नहीं मिला। कृपया दूसरा नाम खोजें।' : 'No dishes matched your search query.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDays.map((m) => (
                <div key={m.day} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-extrabold text-sm text-rose-700">
                      {isHi ? m.dayHindi : m.day}
                    </span>
                    {m.isSpecial && (
                      <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded">
                        {m.specialBadge || 'Special'}
                      </span>
                    )}
                  </div>
                  <div className="space-y-2 text-xs text-slate-700">
                    <div>
                      <span className="font-bold text-amber-700">{isHi ? 'नाश्ता: ' : 'Breakfast: '}</span>
                      {isHi ? m.breakfastHindi : m.breakfast}
                    </div>
                    <div>
                      <span className="font-bold text-orange-700">{isHi ? 'लंच: ' : 'Lunch: '}</span>
                      {isHi ? m.lunchHindi : m.lunch}
                    </div>
                    <div>
                      <span className="font-bold text-indigo-700">{isHi ? 'डिनर: ' : 'Dinner: '}</span>
                      {isHi ? m.dinnerHindi : m.dinner}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : viewMode === 'cards' ? (
        /* DAY-WISE CARD MODE */
        <div>
          {/* Day Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {WEEKLY_MENU.map((item) => {
              const isSelected = item.dayIndex === selectedDayIndex;
              const isToday = item.dayIndex === currentDayIndex;

              return (
                <button
                  key={item.day}
                  onClick={() => onSelectDay(item.dayIndex)}
                  className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold transition-all relative flex flex-col items-center gap-0.5 ${
                    isSelected
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/20 scale-[1.02]'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  <div className="flex items-center gap-1">
                    <span>{item.day.slice(0, 3)}</span>
                    {isToday && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          isSelected ? 'bg-amber-300' : 'bg-emerald-500'
                        }`}
                      />
                    )}
                  </div>
                  <span
                    className={`text-[10px] ${
                      isSelected ? 'text-rose-100' : 'text-slate-600'
                    }`}
                  >
                    {isToday ? (isHi ? 'आज' : 'Today') : item.day.slice(0, 3)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Day Detail Display */}
          <div className="bg-gradient-to-br from-slate-50 to-amber-50/30 rounded-2xl p-5 sm:p-6 border border-slate-200 relative">
            {/* Day Title */}
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-3 border-b border-slate-200">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  {isHi ? 'दैनिक मेन्यू' : 'Daily Routine'}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900">
                  {isHi ? activeDayMenu.dayHindi : `${activeDayMenu.day} Routine`}
                </h3>
              </div>
              {activeDayMenu.isSpecial && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300/80 rounded-full text-xs font-extrabold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>{activeDayMenu.specialBadge || (isHi ? 'स्पेशल व्यंजन' : 'Special Menu')}</span>
                </div>
              )}
            </div>

            {/* 3 Meals Details */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Breakfast */}
              <div className="bg-white rounded-xl p-4 border border-amber-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">
                    <Sun className="w-3.5 h-3.5" />
                    {isHi ? 'नाश्ता (Breakfast)' : 'Breakfast'}
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold">8:00 - 10:00 AM</span>
                </div>
                <div className="font-bold text-slate-800 text-base mt-2">
                  {isHi ? activeDayMenu.breakfastHindi : activeDayMenu.breakfast}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {isHi ? 'गरम व ताज़ा नाश्ता' : 'Freshly prepared morning breakfast'}
                </p>
              </div>

              {/* Lunch */}
              <div className="bg-white rounded-xl p-4 border border-orange-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-700 bg-orange-50 px-2.5 py-1 rounded-md">
                    <Sunset className="w-3.5 h-3.5" />
                    {isHi ? 'दोपहर भोजन (Lunch)' : 'Lunch'}
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold">12:30 - 2:30 PM</span>
                </div>
                <div className="font-bold text-slate-800 text-base mt-2">
                  {isHi ? activeDayMenu.lunchHindi : activeDayMenu.lunch}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {isHi ? 'भरपेट संपूर्ण संतुलित थाली' : 'Complete balanced lunch meal'}
                </p>
              </div>

              {/* Dinner */}
              <div className="bg-white rounded-xl p-4 border border-indigo-100 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md">
                    <Moon className="w-3.5 h-3.5" />
                    {isHi ? 'रात का खाना (Dinner)' : 'Dinner'}
                  </span>
                  <span className="text-[11px] text-slate-600 font-semibold">8:00 - 10:00 PM</span>
                </div>
                <div className="font-bold text-slate-800 text-base mt-2">
                  {isHi ? activeDayMenu.dinnerHindi : activeDayMenu.dinner}
                </div>
                <p className="text-xs text-slate-600 mt-1">
                  {isHi ? 'सुपाच्य व स्वादिष्ट रात्रि भोजन' : 'Satisfying & nutritious night dinner'}
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* COMPLETE TABLE VIEW (Matches original table layout strictly) */
        <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-inner">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="bg-slate-100 text-slate-800 border-b-2 border-slate-200">
                <th className="py-3 px-3 sm:px-4 font-bold">{isHi ? 'दिन (Day)' : 'Day'}</th>
                <th className="py-3 px-3 sm:px-4 font-bold">{isHi ? 'नाश्ता (Breakfast)' : 'Breakfast'}</th>
                <th className="py-3 px-3 sm:px-4 font-bold">{isHi ? 'लंच (Lunch)' : 'Lunch'}</th>
                <th className="py-3 px-3 sm:px-4 font-bold">{isHi ? 'डिनर (Dinner)' : 'Dinner'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 bg-white">
              {WEEKLY_MENU.map((item) => {
                const isToday = item.dayIndex === currentDayIndex;
                return (
                  <tr
                    key={item.day}
                    className={`transition-colors hover:bg-amber-50/50 ${
                      isToday ? 'bg-rose-50/40 font-semibold' : ''
                    }`}
                  >
                    <td className="py-3 px-3 sm:px-4 whitespace-nowrap">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-rose-700">
                          {isHi ? item.dayHindi : item.day}
                        </span>
                        {isToday && (
                          <span className="text-[10px] bg-rose-600 text-white font-bold px-1.5 py-0.5 rounded">
                            {isHi ? 'आज' : 'Today'}
                          </span>
                        )}
                      </div>
                      {item.isSpecial && (
                        <div className="text-[10px] text-amber-700 font-bold mt-0.5">
                          {item.specialBadge || 'Special'}
                        </div>
                      )}
                    </td>
                    <td className="py-3 px-3 sm:px-4 text-slate-700">
                      {isHi ? item.breakfastHindi : item.breakfast}
                    </td>
                    <td className="py-3 px-3 sm:px-4 text-slate-700">
                      {isHi ? item.lunchHindi : item.lunch}
                    </td>
                    <td className="py-3 px-3 sm:px-4 text-slate-700 font-medium">
                      {isHi ? item.dinnerHindi : item.dinner}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};
