import React from 'react';
import { IndianRupee, CheckCircle2, Sparkles, MessageCircle, PhoneCall, ShieldCheck } from 'lucide-react';
import { PRICING_PLANS, MESS_CONFIG } from '../data/messData';
import { Language } from '../types';

interface PricingPlansProps {
  lang: Language;
  onOpenInquiry: (planName: string) => void;
}

export const PricingPlans: React.FC<PricingPlansProps> = ({ lang, onOpenInquiry }) => {
  const isHi = lang === 'hi';

  return (
    <section id="pricing-section" className="bg-white rounded-3xl p-5 sm:p-8 shadow-md border border-slate-200/80">
      {/* Section Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center font-bold">
          <IndianRupee className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {isHi ? 'मासिक मेस प्लान (Monthly Plans)' : 'Monthly Mess Plans'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-600">
            {isHi
              ? 'इटाढ़ी में सबसे किफायती एवं पौष्टिक मासिक भोजन योजना'
              : 'Affordable, transparent & nutritious monthly mess options in Ithadhi'}
          </p>
        </div>
      </div>

      {/* Pricing Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {PRICING_PLANS.map((plan) => {
          const waText = isHi
            ? `नमस्ते खाना खजाना मेस, मुझे ${plan.titleHindi} (₹${plan.price}/महीना) प्लान में एडमिशन लेना है। कृपया प्रक्रिया बताएं।`
            : `Namaste Khana Khajana Mess, I want to join the ${plan.title} (₹${plan.price}/month) plan. Please provide details.`;

          return (
            <div
              key={plan.id}
              className={`rounded-2xl p-5 sm:p-6 transition-all relative flex flex-col justify-between ${
                plan.featured
                  ? 'bg-gradient-to-b from-rose-50/70 via-white to-amber-50/40 border-2 border-rose-300 shadow-md ring-1 ring-rose-200'
                  : 'bg-slate-50 border-2 border-slate-200 hover:border-slate-300'
              }`}
            >
              {/* Badge */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span
                  className={`text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider ${
                    plan.featured
                      ? 'bg-rose-600 text-white shadow-sm'
                      : 'bg-slate-200 text-slate-700'
                  }`}
                >
                  {isHi ? plan.badgeHindi : plan.badge}
                </span>

                {plan.featured && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-0.5 rounded-md">
                    <Sparkles className="w-3 h-3 text-amber-600" />
                    {isHi ? 'सर्वाधिक लोकप्रिय' : 'Most Popular'}
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-1">
                  {isHi ? plan.titleHindi : plan.title}
                </h3>
                <div className="flex items-baseline gap-1 my-3">
                  <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
                    ₹{plan.price.toLocaleString('en-IN')}
                  </span>
                  <span className="text-xs sm:text-sm font-semibold text-slate-600">
                    /{isHi ? plan.periodHindi : plan.period}
                  </span>
                </div>

                {/* Features List */}
                <ul className="space-y-2.5 my-5 text-xs sm:text-sm text-slate-700">
                  {(isHi ? plan.featuresHindi : plan.features).map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="leading-snug">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action CTAs */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row gap-2 mt-auto">
                <a
                  href={`https://wa.me/${MESS_CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`}
                  target="_blank"
                  rel="noreferrer"
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-xl font-bold text-xs sm:text-sm transition-all text-white shadow-sm ${
                    plan.featured
                      ? 'bg-emerald-600 hover:bg-emerald-500'
                      : 'bg-slate-800 hover:bg-slate-700'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  {isHi ? 'व्हाट्सएप पर बुक करें' : 'Book on WhatsApp'}
                </a>

                <button
                  onClick={() => onOpenInquiry(plan.title)}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 transition-colors"
                >
                  {isHi ? 'पूछताछ करें' : 'Quick Inquiry'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Trial / Guarantee footnote */}
      <div className="mt-5 p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-600 flex items-center gap-2.5">
        <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
        <p>
          <strong className="text-slate-800">{isHi ? 'विशेष सुविधा:' : 'Note for Students:'}</strong>{' '}
          {isHi
            ? 'आप पहले आकर खाना टेस्ट कर सकते हैं। समय पर ताजा और भरपेट भोजन की गारंटी।'
            : 'You are welcome to visit for a trial meal. Guaranteed fresh, hot, and hygienic food on time.'}
        </p>
      </div>
    </section>
  );
};
