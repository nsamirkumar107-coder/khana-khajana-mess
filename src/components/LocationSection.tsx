import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, ExternalLink, Phone, PhoneCall } from 'lucide-react';
import { MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface LocationSectionProps {
  lang: Language;
}

export const LocationSection: React.FC<LocationSectionProps> = ({ lang }) => {
  const isHi = lang === 'hi';
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(MESS_CONFIG.address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="location-section" className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-slate-200/80">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
          <MapPin className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isHi ? 'स्थान एवं संपर्क (Location & Directions)' : 'Location & Directions'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {isHi ? 'इटाढ़ी, बक्सर में आसानी से पहुंचें' : 'Easy to locate in Ithadhi, Buxar'}
          </p>
        </div>
      </div>

      {/* Address & Quick Contacts */}
      <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5 mb-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wide block mb-0.5">
            {isHi ? 'पता / Address:' : 'Official Address:'}
          </span>
          <p className="text-sm sm:text-base font-bold text-slate-800">
            {isHi ? MESS_CONFIG.addressHindi : MESS_CONFIG.address}
          </p>
          <p className="text-xs text-slate-600 mt-1">
            {isHi
              ? 'विद्यार्थी लॉज और कोचिंग के समीप'
              : 'Conveniently located near student lodges and coaching institutes.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={handleCopyAddress}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold transition-all shadow-xs"
            title="Copy address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700">{isHi ? 'कॉपी हो गया' : 'Copied'}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{isHi ? 'पता कॉपी करें' : 'Copy Address'}</span>
              </>
            )}
          </button>

          <a
            href={`tel:${MESS_CONFIG.phone}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-bold transition-all"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>{isHi ? 'कॉल करें' : 'Call'}</span>
          </a>
        </div>
      </div>

      {/* Map Viewer Container */}
      <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 mb-4 h-64 sm:h-72 w-full">
        <iframe
          title="Khana Khajana Mess Location Map"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://maps.google.com/maps?q=Itarhi,Buxar,Bihar&t=&z=14&ie=UTF8&iwloc=&output=embed"
        />
      </div>

      {/* Open in Google Maps Primary Button */}
      <a
        id="open-gmaps-btn"
        href={MESS_CONFIG.gmapsUrl}
        target="_blank"
        rel="noreferrer"
        className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow-md transition-transform active:scale-[0.99]"
      >
        <Navigation className="w-4 h-4 text-amber-400" />
        <span>{isHi ? 'गूगल मैप्स में रास्ता देखें (Open Navigation)' : 'Open Navigation in Google Maps'}</span>
        <ExternalLink className="w-3.5 h-3.5 opacity-70 ml-1" />
      </a>
    </section>
  );
};
