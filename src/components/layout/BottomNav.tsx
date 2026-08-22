import React from 'react';
import { Home, CalendarCheck, PhoneCall, Sparkles, MessageCircleHeart } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { AppScreen } from '../../types';

interface BottomNavProps {
  currentScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  const { t } = useLanguage();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 border-t border-stone-200 px-3 py-2 flex items-center justify-around shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      {/* Home Tab */}
      <button
        type="button"
        onClick={() => onNavigate('home')}
        className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer py-1 px-2 ${
          currentScreen === 'home' ? 'text-black font-semibold' : 'text-stone-500 hover:text-black'
        }`}
      >
        <Home className="w-5 h-5" />
        <span>{t('nav_home')}</span>
      </button>

      {/* Check-Ins Tab */}
      <button
        type="button"
        onClick={() => onNavigate('checkins')}
        className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer py-1 px-2 ${
          currentScreen === 'checkins' || currentScreen === 'checkin_flow' || currentScreen === 'checkin_result'
            ? 'text-black font-semibold'
            : 'text-stone-500 hover:text-black'
        }`}
      >
        <CalendarCheck className="w-5 h-5" />
        <span>{t('nav_checkins')}</span>
      </button>

      {/* AI Chat Center FAB */}
      <button
        type="button"
        onClick={() => onNavigate('chat')}
        aria-label={t('nav_chat')}
        className={`-mt-6 w-12 h-12 rounded-full flex items-center justify-center bg-black text-white shadow-lg transition-transform hover:scale-105 active:scale-95 cursor-pointer ${
          currentScreen === 'chat' ? 'ring-4 ring-black/15' : ''
        }`}
      >
        <MessageCircleHeart className="w-6 h-6 text-emerald-300" />
      </button>

      {/* Helplines Tab */}
      <button
        type="button"
        onClick={() => onNavigate('resources')}
        className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer py-1 px-2 ${
          currentScreen === 'resources' ? 'text-black font-semibold' : 'text-stone-500 hover:text-black'
        }`}
      >
        <PhoneCall className="w-5 h-5" />
        <span>{t('nav_resources')}</span>
      </button>

      {/* Coping Tools Tab */}
      <button
        type="button"
        onClick={() => onNavigate('tools')}
        className={`flex flex-col items-center gap-1 text-[11px] font-medium transition-colors cursor-pointer py-1 px-2 ${
          currentScreen === 'tools' || currentScreen === 'tool_detail'
            ? 'text-black font-semibold'
            : 'text-stone-500 hover:text-black'
        }`}
      >
        <Sparkles className="w-5 h-5" />
        <span>{t('nav_tools')}</span>
      </button>
    </div>
  );
};
