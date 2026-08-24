import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import type { CheckIn, AppScreen } from '../../types';
import {
  Sparkles,
  CalendarCheck,
  TrendingUp,
  PhoneCall,
  ArrowRight,
  Wind,
  ShieldAlert,
  Bot,
  Activity,
  HeartHandshake,
  Clock,
  CheckCircle2,
  Smile,
  Zap,
} from 'lucide-react';
import { copingToolsList } from '../../lib/tools/copingToolsData';

interface HomeDashboardProps {
  checkins: CheckIn[];
  onStartCheckIn: () => void;
  onOpenChat: () => void;
  onNavigate: (screen: AppScreen) => void;
}

export const HomeDashboard: React.FC<HomeDashboardProps> = ({
  checkins,
  onStartCheckIn,
  onOpenChat,
  onNavigate,
}) => {
  const { t, language } = useLanguage();
  const { user } = useAuth();
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);

  const latestCheckin = checkins[0];
  const greetingKey = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'dash_greeting_morning';
    if (hour < 18) return 'dash_greeting_afternoon';
    return 'dash_greeting_evening';
  };

  // Calculate average well-being index across records
  const averageScore = checkins.length
    ? Math.round(checkins.reduce((acc, cur) => acc + cur.wellbeing_index, 0) / checkins.length)
    : 70;

  // Radial progress calculations for Latest Index circle
  const scoreValue = latestCheckin ? latestCheckin.wellbeing_index : 70;
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scoreValue / 100) * circumference;

  const getScoreTheme = (score: number) => {
    const getStatusLabel = (tier: 'good' | 'mod' | 'low') => {
      if (tier === 'good') {
        if (language === 'hi') return 'संतुलित एवं शांत';
        if (language === 'ta') return 'சமநிலையான & அமைதியானது';
        if (language === 'bn') return 'ভারসাম্যপূর্ণ ও শান্ত';
        if (language === 'te') return 'సమతుల్య & ప్రశాంతత';
        if (language === 'mr') return 'संतुलित आणि शांत';
        if (language === 'gu') return 'સંતુલિત અને શાંત';
        if (language === 'kn') return 'ಸಮತೋಲನ ಮತ್ತು ಶಾಂತ';
        return 'Balanced & Grounded';
      }
      if (tier === 'mod') {
        if (language === 'hi') return 'सामान्य मनोस्थिति';
        if (language === 'ta') return 'மிதமான சமநிலை';
        if (language === 'bn') return 'মাঝারি ভারসাম্য';
        if (language === 'te') return 'మధ్యస్థ సమతుల్యత';
        if (language === 'mr') return 'मध्यम संतुलन';
        if (language === 'gu') return 'મધ્યમ સંતુલન';
        if (language === 'kn') return 'ಮಧ್ಯಮ ಸಮತೋಲನ';
        return 'Moderate Balance';
      }
      if (language === 'hi') return 'तनाव संकेत';
      if (language === 'ta') return 'மன அழுத்த எச்சரிக்கை';
      if (language === 'bn') return 'মানসিক চাপ চিহ্নিত';
      if (language === 'te') return 'ఒత్తిడి సంకేతం';
      if (language === 'mr') return 'तणावाचा इशारा';
      if (language === 'gu') return 'તણાવ સંકેત';
      if (language === 'kn') return 'ಒತ್ತಡದ ಸೂಚನೆ';
      return 'Stress Detected';
    };

    if (score >= 70) {
      return {
        strokeColor: '#059669',
        badgeBg: 'bg-emerald-50 text-emerald-800 border-emerald-200',
        label: getStatusLabel('good'),
        barGradient: 'from-emerald-400 to-emerald-600',
        glowColor: 'rgba(16, 185, 129, 0.3)',
      };
    }
    if (score >= 45) {
      return {
        strokeColor: '#d97706',
        badgeBg: 'bg-amber-50 text-amber-800 border-amber-200',
        label: getStatusLabel('mod'),
        barGradient: 'from-amber-400 to-amber-600',
        glowColor: 'rgba(245, 158, 11, 0.3)',
      };
    }
    return {
      strokeColor: '#e11d48',
      badgeBg: 'bg-rose-50 text-rose-800 border-rose-200',
      label: getStatusLabel('low'),
      barGradient: 'from-rose-400 to-rose-600',
      glowColor: 'rgba(225, 29, 72, 0.3)',
    };
  };

  const scoreTheme = getScoreTheme(scoreValue);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-rise">
      {/* 1. Header Greeting Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/80 pb-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#6F6F6F] font-semibold">
            {t(greetingKey())}
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-black mt-0.5 tracking-tight">
            {user?.display_name ? user.display_name : 'Friend'}, welcome back.
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onStartCheckIn}
            className="flex items-center gap-2 rounded-full px-6 py-3 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-xs sm:text-sm shadow-md"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>{t('dash_hero_checkin_btn')}</span>
          </button>
        </div>
      </div>

      {/* 2. Primary Hero Grid: Emotional Radar + Rebuilt Latest Index Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Left: Emotional Radar Glass Card */}
        <div className="lg:col-span-2 glass-radar-container">
          <div className="glass-radar-box">
            {/* Top Row: Title & Badge */}
            <div>
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-emerald-300 text-xs font-semibold uppercase tracking-wider border border-white/10 backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>EMOTIONAL RADAR</span>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-stone-300 font-mono tracking-widest">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>24×7 ACTIVE</span>
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-4xl text-white tracking-tight leading-tight mb-2">
                {t('dash_hero_checkin_title')}
              </h2>
              <p className="text-xs sm:text-sm text-stone-300 font-light tracking-wide max-w-lg leading-relaxed">
                {t('dash_hero_checkin_desc')}
              </p>
            </div>

            {/* Bottom Row: Metadata & Interactive CTAs */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <strong className="block text-xs uppercase tracking-widest text-stone-400 font-medium mb-1">
                  MINDEASE COMPANION
                </strong>
                <div className="flex items-center gap-3 text-xs text-stone-300 font-mono">
                  <span className="text-emerald-300 font-semibold">VALID</span>
                  <span>TODAY • 2026</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={onStartCheckIn}
                  className="rounded-full px-6 py-3 text-xs sm:text-sm bg-white text-black hover:bg-stone-100 hover:scale-[1.03] transition-all font-semibold cursor-pointer shadow-lg flex items-center gap-2"
                >
                  <Activity className="w-4 h-4 text-emerald-700" />
                  <span>{t('dash_hero_checkin_btn')}</span>
                </button>

                <button
                  type="button"
                  onClick={onOpenChat}
                  className="rounded-full px-5 py-3 text-xs sm:text-sm bg-white/10 hover:bg-white/20 text-white transition-all font-medium cursor-pointer border border-white/15 backdrop-blur-sm flex items-center gap-2"
                >
                  <Bot className="w-4 h-4 text-emerald-300" />
                  <span>{t('dash_chat_fab_label')}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Rebuilt Elevated Latest Index Card */}
        <div className="rounded-3xl bg-white border border-stone-200/90 p-6 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.07)] transition-all flex flex-col justify-between relative overflow-hidden group">
          {/* Subtle Ambient Radial Glow */}
          <div
            className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl pointer-events-none opacity-40 transition-opacity group-hover:opacity-70"
            style={{ backgroundColor: scoreTheme.strokeColor }}
          />

          <div>
            {/* Header */}
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500">
                LATEST WELL-BEING INDEX
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-stone-400 font-mono">
                <Clock className="w-3 h-3" />
                <span>TODAY</span>
              </span>
            </div>

            {/* Radial Gauge & Score */}
            <div className="flex items-center gap-5 my-2">
              <div className="relative w-24 h-24 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 90 90">
                  {/* Track circle */}
                  <circle
                    cx="45"
                    cy="45"
                    r={radius}
                    className="text-stone-100"
                    strokeWidth="6"
                    stroke="currentColor"
                    fill="transparent"
                  />
                  {/* Progress stroke */}
                  <circle
                    cx="45"
                    cy="45"
                    r={radius}
                    stroke={scoreTheme.strokeColor}
                    strokeWidth="6"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out"
                  />
                </svg>

                {/* Score Number in Center */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="font-serif text-3xl font-semibold text-black leading-none tracking-tight">
                    {scoreValue}
                  </span>
                  <span className="text-[9px] text-stone-400 font-medium mt-0.5">/ 100</span>
                </div>
              </div>

              <div>
                <span
                  className={`inline-block px-3 py-1 rounded-full text-[11px] font-semibold border ${scoreTheme.badgeBg} mb-1.5 shadow-xs`}
                >
                  {scoreTheme.label}
                </span>
                <p className="text-xs text-stone-500 line-clamp-2 leading-snug">
                  {latestCheckin?.ai_summary ||
                    'Mental baseline is steady and grounded. Keep cultivating quiet moments.'}
                </p>
              </div>
            </div>
          </div>

          {/* Footer Action */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-between mt-3">
            <button
              type="button"
              onClick={() => onNavigate('checkins')}
              className="text-xs font-semibold text-stone-800 hover:text-black flex items-center gap-1.5 transition-colors cursor-pointer group-hover:translate-x-0.5"
            >
              <span>{t('view_all')} {t('nav_checkins')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <span className="text-[10px] text-stone-400 font-medium">
              {checkins.length} check-in{checkins.length !== 1 ? 's' : ''} logged
            </span>
          </div>
        </div>
      </div>

      {/* 3. Mood Rhythm Trend Visualization (Rebuilt with Gradient Bars, Grid & Tooltips) */}
      <div className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.05)] transition-all relative overflow-hidden">
        {/* Card Header & Insight Stats */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-stone-900 text-white flex items-center justify-center shadow-sm">
              <TrendingUp className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif text-2xl sm:text-3xl text-black tracking-tight">
                {t('dash_trend_title')}
              </h3>
              <p className="text-xs text-[#6F6F6F]">
                Continuous longitudinal tracking across your recent entries
              </p>
            </div>
          </div>

          {/* Quick Metrics Badges */}
          <div className="flex items-center gap-3">
            <div className="px-3.5 py-1.5 rounded-full bg-stone-50 border border-stone-200/80 text-xs text-stone-800 font-medium flex items-center gap-1.5 shadow-xs">
              <Smile className="w-3.5 h-3.5 text-emerald-600" />
              <span>Avg Score: <strong>{averageScore}/100</strong></span>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('checkins')}
              className="text-xs font-semibold text-black hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>{t('history_title')}</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Dynamic Interactive Chart Area */}
        {checkins.length >= 2 ? (
          <div className="space-y-4">
            <div className="relative h-44 w-full pt-6 pb-4 border-b border-stone-100 flex items-end gap-3 sm:gap-6 bg-gradient-to-b from-stone-50/50 via-white to-transparent rounded-2xl px-4">
              {/* Background Reference Dashed Lines */}
              <div className="absolute inset-x-4 top-4 border-b border-dashed border-stone-200/70 text-[10px] text-stone-400 text-right pr-1">
                Optimal Zone (70+)
              </div>
              <div className="absolute inset-x-4 top-1/2 border-b border-dashed border-stone-200/50 text-[10px] text-stone-300 text-right pr-1">
                Median (50)
              </div>

              {/* Rendered Rhythm Bars */}
              {checkins.slice(0, 8).reverse().map((c) => {
                const heightPercent = Math.max(18, c.wellbeing_index);
                const isHovered = hoveredBarId === c.id;
                const barTheme = getScoreTheme(c.wellbeing_index);

                return (
                  <div
                    key={c.id}
                    onMouseEnter={() => setHoveredBarId(c.id)}
                    onMouseLeave={() => setHoveredBarId(null)}
                    className="flex-1 flex flex-col items-center justify-end h-full relative group cursor-pointer"
                  >
                    {/* Hover Floating Tooltip */}
                    {isHovered && (
                      <div className="absolute -top-14 z-30 px-3 py-1.5 rounded-xl bg-stone-900 text-white text-[11px] font-medium shadow-xl border border-stone-700 whitespace-nowrap animate-fade-rise flex flex-col items-center">
                        <span className="font-bold text-emerald-300">{c.wellbeing_index}/100 • {barTheme.label}</span>
                        <span className="text-[9px] text-stone-300">
                          {new Date(c.created_at).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
                            weekday: 'short',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </span>
                        {/* Tooltip triangle */}
                        <div className="w-2 h-2 bg-stone-900 rotate-45 -mb-1 mt-0.5 border-r border-b border-stone-700" />
                      </div>
                    )}

                    {/* Top Score text indicator */}
                    <span
                      className={`text-[11px] font-semibold mb-1.5 transition-colors ${
                        isHovered ? 'text-black scale-110' : 'text-stone-400'
                      }`}
                    >
                      {c.wellbeing_index}
                    </span>

                    {/* Gradient Bar */}
                    <div
                      className={`w-full max-w-[38px] rounded-t-xl transition-all duration-300 bg-gradient-to-t ${
                        barTheme.barGradient
                      } ${isHovered ? 'scale-y-[1.03] brightness-110 shadow-md' : 'opacity-90'}`}
                      style={{
                        height: `${heightPercent}%`,
                        boxShadow: isHovered ? `0 0 15px ${barTheme.glowColor}` : 'none',
                      }}
                    />

                    {/* Date label at bottom */}
                    <span className="text-[10px] text-stone-500 font-medium truncate max-w-[48px] mt-2 group-hover:text-black">
                      {new Date(c.created_at).toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Explanatory Footer */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-500 gap-2 pt-2">
              <p className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Scores above <strong>70</strong> indicate optimal restorative recovery and low acute distress.</span>
              </p>

              <span className="text-[11px] font-mono text-stone-400">
                Auto-synced with Mock/Cloud DB
              </span>
            </div>
          </div>
        ) : (
          <div className="py-12 text-center bg-stone-50/80 rounded-2xl border border-dashed border-stone-200">
            <Sparkles className="w-6 h-6 text-stone-400 mx-auto mb-2" />
            <p className="text-xs sm:text-sm text-[#6F6F6F] font-medium">{t('dash_trend_empty')}</p>
          </div>
        )}
      </div>

      {/* 4. Quick Coping Tools & Human Counselor Grid (Rebuilt with Noise Art Cards) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Rebuilt Card 1: Quick Coping Tools (Textured Emerald Noise) */}
        <div className="art-noise-card group" onClick={() => onNavigate('tools')}>
          <div className="art-noise-bg art-noise-bg-coping" />

          {/* Top Row */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/10 backdrop-blur-md text-emerald-900 text-xs font-semibold uppercase tracking-wider border border-emerald-900/10">
                <Wind className="w-3.5 h-3.5 text-emerald-800" />
                <span>{t('dash_quick_tools_title')}</span>
              </div>
              <span className="text-[11px] text-emerald-900/70 font-mono font-medium">
                3–5 MIN EXERCISES
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold art-noise-title-coping leading-tight mb-2">
              Breathe, ground & release tension.
            </h3>

            <p className="text-xs sm:text-sm text-stone-700/90 font-light leading-relaxed max-w-md">
              Evidence-based breathing rhythms and sensory grounding tools tailored for rapid de-escalation.
            </p>
          </div>

          {/* Bottom Row */}
          <div className="relative z-10 pt-4 mt-4 border-t border-emerald-900/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-[11px] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-emerald-950 font-medium border border-emerald-900/10 shadow-xs">
                Box Breathing 4-4-4-4
              </span>
              <span className="text-[11px] bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full text-emerald-950 font-medium border border-emerald-900/10 shadow-xs hidden sm:inline-block">
                5-4-3-2-1 Grounding
              </span>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('tools');
              }}
              className="rounded-full px-4 py-2 bg-emerald-950 text-white hover:bg-black text-xs font-semibold transition-transform group-hover:scale-[1.03] cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <span>{t('tools_start_exercise')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Rebuilt Card 2: Need to Talk to a Human Counselor (Textured Rose/Coral Noise) */}
        <div className="art-noise-card group" onClick={() => onNavigate('resources')}>
          <div className="art-noise-bg art-noise-bg-helpline" />

          {/* Top Row */}
          <div className="relative z-10">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/10 backdrop-blur-md text-rose-950 text-xs font-semibold uppercase tracking-wider border border-rose-950/10">
                <HeartHandshake className="w-3.5 h-3.5 text-rose-800" />
                <span>{t('dash_helpline_banner_title')}</span>
              </div>
              <span className="text-[11px] text-rose-950/70 font-mono font-medium">
                24×7 TOLL-FREE
              </span>
            </div>

            <h3 className="font-serif text-2xl sm:text-3xl font-semibold art-noise-title-helpline leading-tight mb-2">
              Talk to a human counsellor.
            </h3>

            <p className="text-xs sm:text-sm text-stone-700/90 font-light leading-relaxed max-w-md">
              {t('dash_helpline_banner_desc')}
            </p>
          </div>

          {/* Bottom Row */}
          <div className="relative z-10 pt-4 mt-4 border-t border-rose-950/10 flex items-center justify-between gap-3">
            <a
              href="tel:14416"
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 text-xs font-semibold text-rose-950 bg-white/80 backdrop-blur-sm px-3.5 py-1.5 rounded-full border border-rose-900/10 hover:bg-white shadow-xs"
              title="Call Tele-MANAS 14416"
            >
              <PhoneCall className="w-3 h-3 text-rose-700" />
              <span>Tele-MANAS: 14416</span>
            </a>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('resources');
              }}
              className="rounded-full px-4 py-2 bg-rose-950 text-white hover:bg-black text-xs font-semibold transition-transform group-hover:scale-[1.03] cursor-pointer flex items-center gap-1.5 shadow-sm"
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>{t('dash_helpline_banner_btn')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
