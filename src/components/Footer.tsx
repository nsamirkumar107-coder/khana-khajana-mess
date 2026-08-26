import React from 'react';
import { Utensils, Heart, Phone, MapPin, MessageCircle } from 'lucide-react';
import { MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface FooterProps {
  lang: Language;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const isHi = lang === 'hi';

  return (
    <footer className="text-center text-xs text-slate-500 pt-8 pb-12 border-t border-slate-200/80 mt-10">
      <div className="flex items-center justify-center gap-2 mb-2">
        <div className="w-6 h-6 rounded-md bg-rose-600 text-white flex items-center justify-center">
          <Utensils className="w-3.5 h-3.5" />
        </div>
        <span className="font-extrabold text-slate-800 text-sm">{MESS_CONFIG.name}</span>
      </div>

      <p className="text-slate-600 mb-3 max-w-sm mx-auto text-[11px] leading-relaxed">
        {isHi ? MESS_CONFIG.addressHindi : MESS_CONFIG.address}
      </p>

      <div className="flex items-center justify-center gap-4 text-xs font-semibold text-slate-700 mb-4">
        <a href={`tel:${MESS_CONFIG.phone}`} className="hover:text-rose-600 flex items-center gap-1">
          <Phone className="w-3 h-3 text-rose-600" /> {MESS_CONFIG.phoneDisplay}
        </a>
        <span>•</span>
        <a
          href={`https://wa.me/${MESS_CONFIG.whatsappNumber}`}
          target="_blank"
          rel="noreferrer"
          className="hover:text-emerald-600 flex items-center gap-1"
        >
          <MessageCircle className="w-3 h-3 text-emerald-600" /> WhatsApp
        </a>
        <span>•</span>
        <a
          href={MESS_CONFIG.gmapsUrl}
          target="_blank"
          rel="noreferrer"
          className="hover:text-blue-600 flex items-center gap-1"
        >
          <MapPin className="w-3 h-3 text-blue-600" /> Maps
        </a>
      </div>

      <p className="text-slate-600 text-[11px]">
        © 2026 {MESS_CONFIG.name}, Ithadhi. All Rights Reserved.
      </p>
    </footer>
  );
};
