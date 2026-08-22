import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import type { LanguageCode } from '../../types';
import { Check, Globe2, X } from 'lucide-react';

interface LanguageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onProceed?: () => void;
}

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
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-100 text-center">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4 text-black">
          <Globe2 className="w-6 h-6" />
        </div>

        <h2 className="font-serif text-2xl sm:text-3xl text-black mb-2 tracking-tight">
          {t('onboarding_lang_title')}
        </h2>
        <p className="text-xs sm:text-sm text-[#6F6F6F] max-w-sm mx-auto mb-6 leading-relaxed">
          {t('onboarding_lang_subtitle')}
        </p>

        {/* Language Option Cards */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* English */}
          <button
            type="button"
            onClick={() => handleSelectLanguage('en')}
            className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between h-28 relative ${
              language === 'en'
                ? 'border-black bg-stone-50 shadow-sm'
                : 'border-stone-200 hover:border-stone-400 bg-white'
            }`}
          >
            {language === 'en' && (
              <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
                <Check className="w-3 h-3" />
              </span>
            )}
            <span className="text-xs text-stone-500 font-medium">Global</span>
            <div>
              <span className="block font-serif text-xl text-black">English</span>
              <span className="text-xs text-stone-600">English Interface</span>
            </div>
          </button>

          {/* Hindi */}
          <button
            type="button"
            onClick={() => handleSelectLanguage('hi')}
            className={`p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between h-28 relative ${
              language === 'hi'
                ? 'border-black bg-stone-50 shadow-sm'
                : 'border-stone-200 hover:border-stone-400 bg-white'
            }`}
          >
            {language === 'hi' && (
              <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center">
                <Check className="w-3 h-3" />
              </span>
            )}
            <span className="text-xs text-stone-500 font-medium">भारत</span>
            <div>
              <span className="block font-serif text-xl text-black">हिन्दी</span>
              <span className="text-xs text-stone-600">हिंदी इंटरफ़ेस</span>
            </div>
          </button>
        </div>

        <button
          type="button"
          onClick={() => (onProceed ? onProceed() : onClose())}
          className="w-full rounded-full py-3.5 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-sm shadow-md"
        >
          {t('next')}
        </button>
      </div>
    </div>
  );
};
