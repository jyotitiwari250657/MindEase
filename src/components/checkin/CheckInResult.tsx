import React, { useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { audioEngine } from '../../lib/audio/audioEngine';
import type { CheckIn } from '../../types';
import {
  Sparkles,
  MessageCircleHeart,
  Wind,
  ArrowRight,
  PhoneCall,
  Activity,
  Smile,
  ShieldCheck,
} from 'lucide-react';
import { AIBotAvatar } from '../chat/AIBotAvatar';

interface CheckInResultProps {
  checkin: CheckIn;
  onGoHome: () => void;
  onOpenChat: () => void;
  onOpenTools: () => void;
}

export const CheckInResult: React.FC<CheckInResultProps> = ({
  checkin,
  onGoHome,
  onOpenChat,
  onOpenTools,
}) => {
  const { t, language } = useLanguage();

  useEffect(() => {
    audioEngine.playCelebrationChime();
  }, []);

  const score = checkin.wellbeing_index;
  const isGrounded = score >= 70;
  const isModerate = score >= 45 && score < 70;

  const radius = 46;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const themeColor = isGrounded ? '#059669' : isModerate ? '#d97706' : '#e11d48';

  return (
    <div className="max-w-xl mx-auto px-4 py-8 sm:py-12 animate-fade-rise">
      <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-2xl text-center relative overflow-hidden">
        {/* Ambient Glow */}
        <div
          className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 rounded-full blur-3xl pointer-events-none opacity-30"
          style={{ backgroundColor: themeColor }}
        />

        {/* Header Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold uppercase tracking-wider mb-6 border border-emerald-200 shadow-xs">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{t('checkin_complete_title')}</span>
        </div>

        {/* Radial SVG Score Gauge */}
        <div className="relative w-36 h-36 mx-auto mb-4 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 110 110">
            <circle
              cx="55"
              cy="55"
              r={radius}
              className="text-stone-100"
              strokeWidth="7"
              stroke="currentColor"
              fill="transparent"
            />
            <circle
              cx="55"
              cy="55"
              r={radius}
              stroke={themeColor}
              strokeWidth="7"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
          </svg>

          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-5xl font-semibold text-black leading-none tracking-tight">
              {score}
            </span>
            <span className="text-[10px] text-stone-400 font-medium mt-1">/ 100</span>
          </div>
        </div>

        {/* Tier Status Label */}
        <div className="mb-6">
          <span
            className={`inline-block px-4 py-1 rounded-full text-xs font-semibold border shadow-xs ${
              isGrounded
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                : isModerate
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-rose-50 text-rose-800 border-rose-200'
            }`}
          >
            {isGrounded ? 'Balanced & Grounded' : isModerate ? 'Moderate Balance' : 'Support Recommended'}
          </span>
        </div>

        {/* Companion AI Summary Card */}
        <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-5 text-left mb-6 relative">
          <div className="flex items-center gap-3 mb-2">
            <AIBotAvatar size="sm" animate={true} />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-stone-700">
              {t('checkin_ai_summary_title')}
            </h3>
          </div>
          <p className="text-xs sm:text-sm text-stone-800 leading-relaxed font-light pl-9">
            "{checkin.ai_summary || checkin.summary}"
          </p>
        </div>

        {/* Crisis Alert Card if triggered */}
        {checkin.crisis_flag && (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-left mb-6 text-rose-950">
            <div className="flex items-center gap-2 mb-1 text-xs font-bold text-rose-900">
              <PhoneCall className="w-4 h-4 text-rose-700" />
              <span>{t('chat_crisis_alert_title')}</span>
            </div>
            <p className="text-xs text-rose-800 leading-relaxed mb-3">
              {t('chat_crisis_alert_desc')}
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <a
                href="tel:18005990019"
                className="bg-rose-700 hover:bg-rose-800 text-white px-3 py-1.5 rounded-full font-medium transition-colors"
              >
                Kiran: 1800-599-0019
              </a>
              <a
                href="tel:14416"
                className="bg-rose-700 hover:bg-rose-800 text-white px-3 py-1.5 rounded-full font-medium transition-colors"
              >
                Tele-MANAS: 14416
              </a>
            </div>
          </div>
        )}

        {/* Action Controls */}
        <div className="space-y-3">
          <button
            type="button"
            onClick={onOpenChat}
            className="w-full rounded-full py-3.5 bg-black text-white hover:bg-stone-800 hover:scale-[1.02] transition-all cursor-pointer font-semibold text-xs sm:text-sm shadow-md flex items-center justify-center gap-2"
          >
            <MessageCircleHeart className="w-4 h-4 text-emerald-400" />
            <span>{t('checkin_cta_chat')}</span>
          </button>

          <button
            type="button"
            onClick={onOpenTools}
            className="w-full rounded-full py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-900 transition-colors cursor-pointer font-semibold text-xs sm:text-sm border border-stone-200 flex items-center justify-center gap-2"
          >
            <Wind className="w-4 h-4 text-stone-700" />
            <span>{t('checkin_cta_tools')}</span>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="w-full py-2.5 text-xs text-stone-500 hover:text-black font-medium transition-colors cursor-pointer flex items-center justify-center gap-1 mt-2"
          >
            <span>Back to Dashboard</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
