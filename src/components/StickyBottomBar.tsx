import React, { useState } from 'react';
import { Phone, MessageCircle, Share2, Check } from 'lucide-react';
import { MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface StickyBottomBarProps {
  lang: Language;
}

export const StickyBottomBar: React.FC<StickyBottomBarProps> = ({ lang }) => {
  const isHi = lang === 'hi';
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const shareData = {
      title: 'Khana Khajana Mess - Ithadhi',
      text: 'Khana Khajana Mess, Ithadhi, Buxar - Monthly Mess Plans & Daily Food Routine (₹3,000/mo)',
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Ignored or cancelled
      }
    } else {
      navigator.clipboard.writeText(
        `Khana Khajana Mess - Ithadhi, Buxar | Call: ${MESS_CONFIG.phoneDisplay} | ${window.location.href}`
      );
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 shadow-2xl py-2.5 px-3 sm:px-6">
      <div className="max-w-md mx-auto flex items-center gap-2">
        {/* Call Button */}
        <a
          id="sticky-call-btn"
          href={`tel:${MESS_CONFIG.phone}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-xs sm:text-sm transition-transform active:scale-95 shadow-xs border border-slate-200"
        >
          <Phone className="w-4 h-4 text-rose-600 fill-rose-600" />
          <span>{isHi ? 'कॉल करें' : 'Call'}</span>
        </a>

        {/* WhatsApp Order Button */}
        <a
          id="sticky-wa-btn"
          href={`https://wa.me/${MESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(
            isHi
              ? 'नमस्ते खाना खजाना मेस, मुझे मेस जॉइन करने की जानकारी चाहिए।'
              : 'Namaste Khana Khajana Mess, mujhe details chahiye'
          )}`}
          target="_blank"
          rel="noreferrer"
          className="flex-[1.6] flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs sm:text-sm shadow-md transition-transform active:scale-95"
        >
          <MessageCircle className="w-4 h-4 fill-white" />
          <span>{isHi ? 'व्हाट्सएप आर्डर' : 'WhatsApp Order'}</span>
        </a>

        {/* Share Button */}
        <button
          onClick={handleShare}
          className="p-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors border border-slate-200 shrink-0"
          title="Share mess details"
        >
          {shared ? (
            <Check className="w-4 h-4 text-emerald-600" />
          ) : (
            <Share2 className="w-4 h-4" />
          )}
        </button>
      </div>
    </div>
  );
};
