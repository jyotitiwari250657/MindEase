import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import type { CheckIn } from '../../types';
import {
  CalendarCheck,
  TrendingUp,
  Sparkles,
  ChevronRight,
  Clock,
  Activity,
  Smile,
  Zap,
  ArrowRight,
} from 'lucide-react';

interface CheckInHistoryProps {
  checkins: CheckIn[];
  onStartNewCheckIn: () => void;
  onSelectCheckIn: (checkin: CheckIn) => void;
}

export const CheckInHistory: React.FC<CheckInHistoryProps> = ({
  checkins,
  onStartNewCheckIn,
  onSelectCheckIn,
}) => {
  const { t, language } = useLanguage();
  const [filterTier, setFilterTier] = useState<'all' | 'optimal' | 'moderate' | 'stress'>('all');

  const stats = useMemo(() => {
    if (!checkins.length) return { avg: 0, highest: 0, total: 0 };
    const total = checkins.length;
    const sum = checkins.reduce((acc, c) => acc + c.wellbeing_index, 0);
    const avg = Math.round(sum / total);
    const highest = Math.max(...checkins.map((c) => c.wellbeing_index));
    return { avg, highest, total };
  }, [checkins]);

  const filteredCheckins = useMemo(() => {
    return checkins.filter((c) => {
      if (filterTier === 'optimal') return c.wellbeing_index >= 70;
      if (filterTier === 'moderate') return c.wellbeing_index >= 45 && c.wellbeing_index < 70;
      if (filterTier === 'stress') return c.wellbeing_index < 45;
      return true;
    });
  }, [checkins, filterTier]);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-rise">
      {/* 1. Header with Stats Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#6F6F6F] font-semibold">
            {t('brand_name')} Longitudinal Journey
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-black mt-0.5 tracking-tight">
            {t('history_title')}
          </h1>
          <p className="text-xs sm:text-sm text-[#6F6F6F] mt-1">
            Review past baseline logs, mood rhythms, and AI companion reflections
          </p>
        </div>

        <button
          type="button"
          onClick={onStartNewCheckIn}
          className="flex items-center gap-2 rounded-full px-6 py-3 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-xs sm:text-sm shadow-md self-start sm:self-auto"
        >
          <CalendarCheck className="w-4 h-4" />
          <span>{t('dash_hero_checkin_btn')}</span>
        </button>
      </div>

      {/* 2. Key Summary Metric Cards */}
      {checkins.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-800 flex items-center justify-center font-bold font-serif text-xl shrink-0">
              {stats.avg}
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                Average Baseline
              </span>
              <p className="text-sm font-semibold text-stone-900">
                {stats.avg >= 70 ? 'Balanced & Grounded' : stats.avg >= 45 ? 'Moderate Steady' : 'Needs Care'}
              </p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-800 flex items-center justify-center font-bold font-serif text-xl shrink-0">
              {stats.highest}
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                Peak Recovery Score
              </span>
              <p className="text-sm font-semibold text-stone-900">Optimal High State</p>
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-stone-200/90 p-5 shadow-[0_4px_20px_rgba(0,0,0,0.02)] flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 text-stone-800 flex items-center justify-center font-bold font-serif text-xl shrink-0">
              {stats.total}
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-wider text-stone-400 font-semibold block">
                Total Check-Ins
              </span>
              <p className="text-sm font-semibold text-stone-900">Recorded In Archive</p>
            </div>
          </div>
        </div>
      )}

      {/* 3. Filter Controls */}
      {checkins.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterTier('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filterTier === 'all'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            All Logs ({checkins.length})
          </button>

          <button
            type="button"
            onClick={() => setFilterTier('optimal')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filterTier === 'optimal'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            Grounded (70–100)
          </button>

          <button
            type="button"
            onClick={() => setFilterTier('moderate')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filterTier === 'moderate'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            Moderate (45–69)
          </button>

          <button
            type="button"
            onClick={() => setFilterTier('stress')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              filterTier === 'stress'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            Stress Signals (&lt;45)
          </button>
        </div>
      )}

      {/* 4. History Items Timeline */}
      {filteredCheckins.length > 0 ? (
        <div className="space-y-3.5">
          {filteredCheckins.map((item) => {
            const isGrounded = item.wellbeing_index >= 70;
            const isModerate = item.wellbeing_index >= 45 && item.wellbeing_index < 70;

            return (
              <div
                key={item.id}
                onClick={() => onSelectCheckIn(item)}
                className="p-5 sm:p-6 rounded-3xl bg-white border border-stone-200/90 hover:border-black hover:shadow-lg transition-all cursor-pointer flex items-center justify-between gap-4 group"
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-5 flex-1">
                  {/* Score Indicator Badge */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-white shrink-0 shadow-sm transition-transform group-hover:scale-105 ${
                      isGrounded
                        ? 'bg-gradient-to-br from-emerald-600 to-emerald-800'
                        : isModerate
                        ? 'bg-gradient-to-br from-amber-600 to-stone-900'
                        : 'bg-gradient-to-br from-rose-600 to-rose-800'
                    }`}
                  >
                    <span className="font-serif text-2xl font-bold leading-none">
                      {item.wellbeing_index}
                    </span>
                    <span className="text-[9px] opacity-85 mt-0.5 font-medium">/100</span>
                  </div>

                  {/* Log Details */}
                  <div className="space-y-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-bold text-black uppercase tracking-wider">
                        {item.type === 'initial' ? 'Initial Baseline' : 'Periodic Check-In'}
                      </span>

                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                          isGrounded
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                            : isModerate
                            ? 'bg-amber-50 text-amber-800 border-amber-200'
                            : 'bg-rose-50 text-rose-800 border-rose-200'
                        }`}
                      >
                        {isGrounded ? 'Balanced' : isModerate ? 'Moderate' : 'Care Needed'}
                      </span>

                      <span className="text-stone-300 hidden sm:inline">•</span>

                      <span className="text-xs text-stone-500 font-medium flex items-center gap-1">
                        <Clock className="w-3 h-3 text-stone-400" />
                        <span>
                          {new Date(item.created_at).toLocaleDateString(
                            language === 'hi' ? 'hi-IN' : 'en-US',
                            {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric',
                              hour: '2-digit',
                              minute: '2-digit',
                            }
                          )}
                        </span>
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#6F6F6F] line-clamp-2 leading-relaxed">
                      {item.ai_summary || item.summary || 'Summary recorded in archive.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-stone-400 group-hover:text-black group-hover:translate-x-1 transition-all shrink-0">
                  <span className="text-xs font-semibold hidden md:inline">View Analysis</span>
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-16 text-center bg-white rounded-3xl border border-stone-200 p-8 shadow-sm">
          <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto mb-4 text-stone-600">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="font-serif text-2xl text-black mb-2">{t('history_empty_title')}</h3>
          <p className="text-xs sm:text-sm text-[#6F6F6F] max-w-sm mx-auto mb-6">
            {t('history_empty_desc')}
          </p>
          <button
            type="button"
            onClick={onStartNewCheckIn}
            className="rounded-full px-6 py-3 bg-black text-white hover:scale-[1.02] transition-transform font-medium text-xs sm:text-sm shadow-md"
          >
            {t('dash_hero_checkin_btn')}
          </button>
        </div>
      )}
    </div>
  );
};
