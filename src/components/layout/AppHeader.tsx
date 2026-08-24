import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import type { AppScreen } from '../../types';
import { Globe, User as UserIcon } from 'lucide-react';

interface AppHeaderProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  onStartCheckIn: () => void;
  onOpenLanguageModal: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  currentScreen,
  onNavigate,
  onStartCheckIn,
  onOpenLanguageModal,
}) => {
  const { t, language } = useLanguage();
  const { user, isAuthenticated } = useAuth();

  return (
    <header className="relative z-20 px-4 sm:px-8 pt-4 sm:pt-6">
      <nav className="max-w-7xl mx-auto rounded-full border border-white/70 bg-white/75 px-4 sm:px-6 py-3.5 shadow-[0_8px_32px_rgba(0,0,0,0.08)] flex items-center justify-between transition-all">
        {/* Brand Logo - ALWAYS navigates to the Landing Hero Page (#landing) */}
        <button
          type="button"
          onClick={() => onNavigate('landing')}
          title="Return to MindEase Landing Page (#landing)"
          className="flex items-center gap-2.5 font-serif text-2xl sm:text-3xl tracking-tight text-[#000000] select-none hover:opacity-80 transition-opacity cursor-pointer text-left"
        >
          <img
            src="/logo.png"
            alt="MindEase Logo"
            className="w-8 h-8 rounded-xl object-contain shadow-xs bg-black p-0.5"
          />
          <span>MindEase<sup className="text-xs ml-0.5 font-sans font-medium">®</sup></span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm">
          {/* 1. Home Dashboard (#home) */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`transition-colors cursor-pointer ${
              currentScreen === 'home'
                ? 'text-black font-bold'
                : 'text-[#6F6F6F] hover:text-black font-medium'
            }`}
          >
            {t('nav_home')}
          </button>

          {/* 2. Check-Ins (#checkins) */}
          <button
            type="button"
            onClick={() => onNavigate('checkins')}
            className={`transition-colors cursor-pointer ${
              currentScreen === 'checkins' ||
              currentScreen === 'checkin_flow' ||
              currentScreen === 'checkin_result'
                ? 'text-black font-bold'
                : 'text-[#6F6F6F] hover:text-black font-medium'
            }`}
          >
            {t('nav_checkins')}
          </button>

          {/* 3. AI Companion Chat (#chat) */}
          <button
            type="button"
            onClick={() => onNavigate('chat')}
            className={`transition-colors cursor-pointer ${
              currentScreen === 'chat'
                ? 'text-black font-bold'
                : 'text-[#6F6F6F] hover:text-black font-medium'
            }`}
          >
            {t('nav_chat')}
          </button>

          {/* 4. Helplines & Crisis Support (#helplines) */}
          <button
            type="button"
            onClick={() => onNavigate('resources')}
            className={`transition-colors cursor-pointer ${
              currentScreen === 'resources'
                ? 'text-black font-bold'
                : 'text-[#6F6F6F] hover:text-black font-medium'
            }`}
          >
            {t('nav_resources')}
          </button>

          {/* 5. Coping Tools Studio (#tools) */}
          <button
            type="button"
            onClick={() => onNavigate('tools')}
            className={`transition-colors cursor-pointer ${
              currentScreen === 'tools' || currentScreen === 'tool_detail'
                ? 'text-black font-bold'
                : 'text-[#6F6F6F] hover:text-black font-medium'
            }`}
          >
            {t('nav_tools')}
          </button>
        </div>

        {/* Action Controls: Language, CheckIn CTA, Profile/Settings */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Language Switcher */}
          <button
            type="button"
            onClick={onOpenLanguageModal}
            aria-label="Change Language"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-stone-200/80 hover:border-black text-xs font-medium text-stone-800 bg-white/90 hover:bg-white transition-colors cursor-pointer shadow-sm"
          >
            <img src="/logo.png" alt="MindEase" className="w-3.5 h-3.5 rounded-md object-contain bg-black" />
            <span>
              {language === 'hi'
                ? 'हिन्दी'
                : language === 'ta'
                ? 'தமிழ்'
                : language === 'bn'
                ? 'বাংলা'
                : language === 'te'
                ? 'తెలుగు'
                : language === 'mr'
                ? 'मराठी'
                : language === 'gu'
                ? 'ગુજરાતી'
                : language === 'kn'
                ? 'ಕನ್ನಡ'
                : 'EN'}
            </span>
          </button>

          {/* Start Check-In CTA */}
          <button
            type="button"
            onClick={onStartCheckIn}
            className="rounded-full px-5 sm:px-6 py-2.5 text-xs sm:text-sm bg-black text-white hover:scale-[1.03] transition-transform cursor-pointer font-medium shadow-sm"
          >
            {t('nav_start_checkin')}
          </button>

          {/* Settings / Profile Icon (#settings) */}
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            title={t('nav_settings')}
            aria-label={t('nav_settings')}
            className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all cursor-pointer shadow-sm ${
              currentScreen === 'settings'
                ? 'border-black bg-black text-white'
                : 'border-stone-200/80 bg-white hover:bg-stone-50 text-stone-800'
            }`}
          >
            {user?.avatar_initials ? (
              <span className="text-xs font-semibold">{user.avatar_initials}</span>
            ) : (
              <UserIcon className="w-4 h-4" />
            )}
          </button>
        </div>
      </nav>
    </header>
  );
};
