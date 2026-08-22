import React, { createContext, useContext, useState, useEffect } from 'react';
import type { LanguageCode } from '../types';
import { translate, type TranslationKey } from '../lib/i18n';
import { MockBackendEngine } from '../lib/storage/mockBackend';

interface LanguageContextType {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  t: (key: TranslationKey, replacements?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<LanguageCode>(() => {
    const profile = MockBackendEngine.getProfile();
    return profile.preferred_language || 'en';
  });

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
    MockBackendEngine.updateLanguage(lang);
  };

  const t = (key: TranslationKey, replacements?: Record<string, string | number>) => {
    return translate(key, language, replacements);
  };

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
