import React, { useState } from 'react';
import { HeaderHero } from './components/HeaderHero';
import { LiveTodayMeal } from './components/LiveTodayMeal';
import { PricingPlans } from './components/PricingPlans';
import { WeeklyMenuSection } from './components/WeeklyMenuSection';
import { SpecialHighlights } from './components/SpecialHighlights';
import { TimingCard } from './components/TimingCard';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { StickyBottomBar } from './components/StickyBottomBar';
import { InquiryModal } from './components/InquiryModal';
import { Language } from './types';

export default function App() {
  const [lang, setLang] = useState<Language>('hi');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(() => {
    return new Date().getDay();
  });
  const [inquiryModalOpen, setInquiryModalOpen] = useState(false);
  const [inquiryPlanName, setInquiryPlanName] = useState<string>('3 Times Daily');

  const handleOpenInquiry = (planName?: string) => {
    if (planName) setInquiryPlanName(planName);
    setInquiryModalOpen(true);
  };

  const handleToggleLang = () => {
    setLang((prev) => (prev === 'hi' ? 'en' : 'hi'));
  };

  return (
    <div className="min-h-screen bg-slate-100/70 text-slate-800 pb-20 md:pb-12">
      {/* Top Hero Banner */}
      <HeaderHero
        lang={lang}
        onOpenInquiry={handleOpenInquiry}
        onToggleLang={handleToggleLang}
      />

      {/* Main Content Container (Pulled up nicely into the Hero curve) */}
      <main className="w-[94%] max-w-4xl mx-auto -mt-10 relative z-20 space-y-6">
        {/* Today's Live Menu Card */}
        <LiveTodayMeal
          lang={lang}
          onSelectDay={(idx) => {
            setSelectedDayIndex(idx);
            const el = document.getElementById('weekly-menu-section');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Monthly Pricing Plans */}
        <PricingPlans
          lang={lang}
          onOpenInquiry={handleOpenInquiry}
        />

        {/* Weekly Routine Menu */}
        <WeeklyMenuSection
          lang={lang}
          selectedDayIndex={selectedDayIndex}
          onSelectDay={setSelectedDayIndex}
        />

        {/* Timing Card */}
        <TimingCard lang={lang} />

        {/* Special Highlights & Food Standards */}
        <SpecialHighlights lang={lang} />

        {/* Location & Directions */}
        <LocationSection lang={lang} />

        {/* Footer */}
        <Footer lang={lang} />
      </main>

      {/* Fixed Sticky Bottom Navigation on Mobile */}
      <StickyBottomBar lang={lang} />

      {/* Inquiry & Admission WhatsApp Modal */}
      <InquiryModal
        isOpen={inquiryModalOpen}
        onClose={() => setInquiryModalOpen(false)}
        lang={lang}
        defaultPlan={inquiryPlanName}
      />
    </div>
  );
}
