import React from 'react';
import { Phone, MessageCircle, MapPin, Sparkles, Utensils, Award, Clock } from 'lucide-react';
import { MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface HeaderHeroProps {
  lang: Language;
  onOpenInquiry: (planName?: string) => void;
  onToggleLang: () => void;
}

export const HeaderHero: React.FC<HeaderHeroProps> = ({
  lang,
  onOpenInquiry,
  onToggleLang,
}) => {
  const isHi = lang === 'hi';

  return (
    <header className="relative bg-gradient-to-br from-rose-600 via-red-600 to-amber-700 text-white pt-6 pb-16 px-4 md:px-8 rounded-b-[2.5rem] shadow-xl overflow-hidden">
      {/* Decorative background circles */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/20 rounded-full blur-3xl pointer-events-none" />

      {/* Top Navbar */}
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-3 mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 shadow-inner">
            <Utensils className="w-5 h-5 text-amber-200" />
          </div>
          <div>
            <span className="font-extrabold tracking-tight text-lg text-white block leading-tight">
              {MESS_CONFIG.name}
            </span>
            <span className="text-xs text-rose-100 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-amber-300 inline" /> Ithadhi, Buxar (Bihar)
            </span>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            id="lang-toggle-btn"
            onClick={onToggleLang}
            className="px-3 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 backdrop-blur-md text-xs font-semibold tracking-wide transition-colors flex items-center gap-1.5 text-white"
            title="Toggle Hindi / English"
          >
            <span className={isHi ? 'font-bold text-amber-300' : 'opacity-70'}>हिन्दी</span>
            <span className="opacity-50">/</span>
            <span className={!isHi ? 'font-bold text-amber-300' : 'opacity-70'}>EN</span>
          </button>

          <button
            id="quick-join-btn"
            onClick={() => onOpenInquiry()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-400 hover:bg-amber-300 text-slate-900 font-bold text-xs shadow-md transition-transform active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5" />
            {isHi ? 'प्रवेश पूछताछ' : 'Join Mess'}
          </button>
        </div>
      </div>

      {/* Hero Body Content */}
      <div className="max-w-2xl mx-auto text-center relative z-10">
        {/* Quality Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-xs md:text-sm font-semibold tracking-wide mb-4 shadow-sm animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>{isHi ? 'शुद्ध, स्वच्छ एवं स्वादिष्ट भोजन' : 'Shuddh & Swadisht Bhojan'}</span>
          <span className="bg-amber-400 text-slate-900 text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">
            {isHi ? '100% ताजा' : 'Fresh Daily'}
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-3 drop-shadow-sm">
          {isHi ? 'खाना खजाना मेस' : 'Khana Khajana Mess'}
        </h1>

        {/* Subtitle */}
        <p className="text-sm sm:text-base md:text-lg text-rose-100 max-w-xl mx-auto mb-6 leading-relaxed">
          {isHi
            ? 'इटाढ़ी में विद्यार्थियों और कामकाजी भाईयों के लिए घर जैसा पौष्टिक भोजन, उत्तम स्वाद और किफायती मासिक मेस सेवा।'
            : 'Ithadhi | Ghar jaisa paushtik bhojan, daily fresh menu & affordable monthly mess service.'}
        </p>

        {/* Call to Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            id="hero-call-btn"
            href={`tel:${MESS_CONFIG.phone}`}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white text-rose-700 hover:bg-rose-50 font-bold text-sm shadow-lg shadow-black/10 transition-all hover:scale-105 active:scale-95"
          >
            <Phone className="w-4 h-4 text-rose-600 fill-rose-600" />
            <span>{isHi ? 'कॉल करें 6200745004' : 'Call 6200745004'}</span>
          </a>

          <a
            id="hero-whatsapp-btn"
            href={`https://wa.me/${MESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
              isHi
                ? 'नमस्ते खाना खजाना मेस, मुझे मेस एडमिशन / खाने की जानकारी चाहिए।'
                : 'Namaste Khana Khajana Mess, mujhe admission/details chahiye'
            )}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white font-bold text-sm shadow-lg shadow-emerald-900/20 transition-all hover:scale-105 active:scale-95"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>{isHi ? 'व्हाट्सएप पर बात करें' : 'WhatsApp Inquiry'}</span>
          </a>
        </div>

        {/* Quick Highlights Ribbon */}
        <div className="mt-8 pt-6 border-t border-white/20 grid grid-cols-3 gap-2 text-center">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2 px-1 border border-white/10">
            <span className="text-amber-300 font-extrabold text-sm md:text-base block">₹3,000+</span>
            <span className="text-[11px] text-rose-100 block">{isHi ? 'मासिक प्लान' : 'Monthly Plans'}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2 px-1 border border-white/10">
            <span className="text-amber-300 font-extrabold text-sm md:text-base block">7 Days</span>
            <span className="text-[11px] text-rose-100 block">{isHi ? 'अलग-अलग मेन्यू' : 'Varied Menu'}</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl py-2 px-1 border border-white/10">
            <span className="text-amber-300 font-extrabold text-sm md:text-base block">Sunday Feast</span>
            <span className="text-[11px] text-rose-100 block">{isHi ? 'चिकन / पनीर स्पेशल' : 'Special Dish'}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
