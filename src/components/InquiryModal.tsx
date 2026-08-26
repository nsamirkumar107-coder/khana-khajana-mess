import React, { useState } from 'react';
import { X, MessageCircle, Phone, Sparkles, Send } from 'lucide-react';
import { MESS_CONFIG, PRICING_PLANS } from '../data/messData';
import { Language } from '../types';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  defaultPlan?: string;
}

export const InquiryModal: React.FC<InquiryModalProps> = ({
  isOpen,
  onClose,
  lang,
  defaultPlan = '3 Times Daily',
}) => {
  const isHi = lang === 'hi';
  const [name, setName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState(defaultPlan);
  const [customNotes, setCustomNotes] = useState('');

  if (!isOpen) return null;

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = name.trim() || (isHi ? 'एक विद्यार्थी' : 'A student');
    const msg = isHi
      ? `नमस्ते खाना खजाना मेस!\n\nमेरा नाम: ${cleanName}\nप्लान: ${selectedPlan}\nटिप्पणी: ${customNotes.trim() || 'मुझे मेस एडमिशन और खाने की जानकारी चाहिए।'}`
      : `Namaste Khana Khajana Mess!\n\nName: ${cleanName}\nSelected Plan: ${selectedPlan}\nMessage: ${customNotes.trim() || 'I want to inquire about mess admission and timings.'}`;

    const url = `https://wa.me/${MESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div
        className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center transition-colors"
          title="Close modal"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-lg text-slate-900">
              {isHi ? 'मेस प्रवेश एवं जानकारी' : 'Mess Admission Inquiry'}
            </h3>
            <p className="text-xs text-slate-600">
              {isHi ? 'सीधे व्हाट्सएप पर संचालक से बात करें' : 'Connect directly with mess operator'}
            </p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSendWhatsApp} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {isHi ? 'आपका नाम (Your Name)' : 'Your Name'}
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={isHi ? 'उदा. राहुल कुमार' : 'e.g. Rahul Kumar'}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {isHi ? 'पसंदीदा प्लान (Select Plan)' : 'Select Plan'}
            </label>
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            >
              {PRICING_PLANS.map((p) => (
                <option key={p.id} value={p.title}>
                  {isHi ? p.titleHindi : p.title} (₹{p.price}/mo)
                </option>
              ))}
              <option value="Trial Meal / Custom">
                {isHi ? 'ट्रायल मील / अन्य पूछताछ' : 'Trial Meal / Other'}
              </option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              {isHi ? 'संदेश / कोई सवाल (Message)' : 'Message / Specific Query (Optional)'}
            </label>
            <textarea
              rows={2}
              value={customNotes}
              onChange={(e) => setCustomNotes(e.target.value)}
              placeholder={
                isHi
                  ? 'उदा. मैं कल से मेस जॉइन करना चाहता हूं...'
                  : 'e.g. I want to start from tomorrow...'
              }
              className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-md transition-transform active:scale-95"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{isHi ? 'व्हाट्सएप पर भेजें' : 'Send via WhatsApp'}</span>
            </button>

            <a
              href={`tel:${MESS_CONFIG.phone}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{isHi ? 'सीधे कॉल करें (6200745004)' : 'Call Directly (6200745004)'}</span>
            </a>
          </div>
        </form>
      </div>
    </div>
  );
};
