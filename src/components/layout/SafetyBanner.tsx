import React, { useState, useEffect } from 'react';
import { AlertCircle, PhoneCall, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const SafetyBanner: React.FC = () => {
  const { t } = useLanguage();
  const [isDismissed, setIsDismissed] = useState(() => {
    try {
      return sessionStorage.getItem('mindease_safety_dismissed') === 'true';
    } catch {
      return false;
    }
  });

  const handleDismiss = () => {
    setIsDismissed(true);
    try {
      sessionStorage.setItem('mindease_safety_dismissed', 'true');
    } catch {}
  };

  if (isDismissed) return null;

  return (
    <div
      role="region"
      aria-label="Safety notice"
      className="bg-stone-900 text-stone-100 text-xs px-4 py-2 flex items-center justify-between gap-3 border-b border-stone-800 transition-all"
    >
      <div className="flex items-center gap-2 flex-1 max-w-5xl mx-auto">
        <AlertCircle className="w-4 h-4 text-emerald-400 shrink-0" aria-hidden="true" />
        <p className="leading-snug text-stone-300 font-normal">
          {t('safety_banner_note')}
        </p>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <a
          href="tel:112"
          className="flex items-center gap-1.5 bg-rose-700 hover:bg-rose-800 text-white font-medium px-2.5 py-1 rounded-full text-xs transition-colors"
          title="Immediate Emergency Hotline 112"
        >
          <PhoneCall className="w-3 h-3" />
          <span>112</span>
        </a>

        {/* Dismiss Cross (X) Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Dismiss safety banner"
          title="Dismiss for this session"
          className="p-1 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
