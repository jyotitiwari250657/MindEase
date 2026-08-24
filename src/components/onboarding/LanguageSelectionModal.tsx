import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import type { LanguageCode } from '../../types';
import { Check, X } from 'lucide-react';

interface LanguageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed?: () => void;
}

interface LanguageOption {
  code: LanguageCode;
  nameNative: string;
  nameEn: string;
  region: string;
  subtext: string;
}

const supportedLanguages: LanguageOption[] = [
  { code: 'en', nameNative: 'English', nameEn: 'English', region: 'Global', subtext: 'English Interface' },
  { code: 'hi', nameNative: 'हिन्दी', nameEn: 'Hindi', region: 'भारत', subtext: 'हिंदी इंटरफ़ेस' },
  { code: 'ta', nameNative: 'தமிழ்', nameEn: 'Tamil', region: 'தமிழ்நாடு', subtext: 'தமிழ் இடைமுகம்' },
  { code: 'bn', nameNative: 'বাংলা', nameEn: 'Bengali', region: 'পশ্চিমবঙ্গ / ভারত', subtext: 'বাংলা ইন্টারফেস' },
  { code: 'te', nameNative: 'తెలుగు', nameEn: 'Telugu', region: 'ఆంధ్రప్రదేశ్ / తెలంగాణ', subtext: 'తెలుగు ఇంటర్‌ఫేస్' },
  { code: 'mr', nameNative: 'मराठी', nameEn: 'Marathi', region: 'महाराष्ट्र', subtext: 'मराठी इंटरफेस' },
  { code: 'gu', nameNative: 'ગુજરાતી', nameEn: 'Gujarati', region: 'ગુજરાત', subtext: 'ગુજરાતી ઇન્ટરફેસ' },
  { code: 'kn', nameNative: 'ಕನ್ನಡ', nameEn: 'Kannada', region: 'ಕರ್ನಾಟಕ', subtext: 'ಕನ್ನಡ ಇಂಟರ್ಫೇಸ್' },
];

export const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({
  isOpen,
  onClose,
  onProceed,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const { updateUserLanguage } = useAuth();

  if (!isOpen) return null;

  const handleSelectLanguage = (lang: LanguageCode) => {
    setLanguage(lang);
    updateUserLanguage(lang);
    if (onProceed) {
      onProceed();
    } else {
      onClose();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-rise"
    >
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-100 text-center max-h-[90vh] flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-14 h-14 rounded-2xl bg-black flex items-center justify-center mx-auto mb-3.5 p-2 shadow-md">
          <img
            src="/logo.png"
            alt="MindEase Logo"
            className="w-full h-full object-contain"
          />
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-black mb-1 tracking-tight">
          {t('onboarding_lang_title')}
        </h2>
        <p className="text-xs sm:text-sm text-[#6F6F6F] max-w-sm mx-auto mb-5 leading-relaxed">
          {t('onboarding_lang_subtitle')}
        </p>

        {/* Language Option Cards Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6 overflow-y-auto max-h-[46vh] pr-1 py-1">
          {supportedLanguages.map((langOpt) => {
            const isSelected = language === langOpt.code;
            return (
              <button
                key={langOpt.code}
                type="button"
                onClick={() => handleSelectLanguage(langOpt.code)}
                className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between h-24 relative ${
                  isSelected
                    ? 'border-black bg-stone-50 shadow-sm'
                    : 'border-stone-200 hover:border-stone-400 bg-white'
                }`}
              >
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 w-4 h-4 rounded-full bg-black text-white flex items-center justify-center">
                    <Check className="w-2.5 h-2.5" />
                  </span>
                )}
                <span className="text-[10px] text-stone-500 font-medium truncate pr-4">
                  {langOpt.region}
                </span>
                <div>
                  <span className="block font-serif text-lg leading-tight text-black">
                    {langOpt.nameNative}
                  </span>
                  <span className="text-[11px] text-stone-600 truncate block">
                    {langOpt.nameEn} ({langOpt.code.toUpperCase()})
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => (onProceed ? onProceed() : onClose())}
          className="w-full rounded-full py-3.5 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-sm shadow-md shrink-0"
        >
          {t('next')}
        </button>
      </div>
    </div>
  );
};
