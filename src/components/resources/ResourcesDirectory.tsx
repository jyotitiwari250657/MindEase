import React, { useState, useMemo } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { verifiedIndianResources } from '../../lib/resources/resourcesData';
import type { ResourceCategory } from '../../types';
import {
  PhoneCall,
  ExternalLink,
  Copy,
  Check,
  ShieldAlert,
  Search,
  Lock,
  Globe,
  Clock,
  Sparkles,
} from 'lucide-react';

export const ResourcesDirectory: React.FC = () => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | ResourceCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredResources = useMemo(() => {
    return verifiedIndianResources.filter((r) => {
      const matchesCategory =
        selectedCategory === 'all' || r.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const langs = r.languages || ['Hindi', 'English'];
      const matchesSearch =
        !q ||
        r.name.toLowerCase().includes(q) ||
        r.description.toLowerCase().includes(q) ||
        (r.phone && r.phone.toLowerCase().includes(q)) ||
        langs.some((lang) => lang.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopyNumber = (id: string, phone: string) => {
    navigator.clipboard.writeText(phone);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-rise">
      {/* 1. Emergency Crisis Hub Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 text-white p-6 sm:p-8 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        {/* Subtle Ambient Decorative Ring */}
        <div className="absolute -right-12 -bottom-12 w-48 h-48 rounded-full bg-rose-500/20 blur-2xl pointer-events-none" />

        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider border border-white/15">
            <ShieldAlert className="w-3.5 h-3.5 text-rose-300" />
            <span>24×7 Free Professional Support</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl text-white tracking-tight">
            {t('resources_title')}
          </h1>
          <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed font-light">
            {t('resources_subtitle')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
          <a
            href="tel:112"
            className="rounded-full px-6 py-3.5 bg-white text-rose-950 font-bold text-xs sm:text-sm transition-transform hover:scale-[1.03] shadow-lg flex items-center justify-center gap-2"
            title="Immediate National Emergency Hotline 112"
          >
            <PhoneCall className="w-4 h-4 text-rose-700" />
            <span>Emergency 112</span>
          </a>

          <a
            href="tel:14416"
            className="rounded-full px-5 py-3.5 bg-white/15 hover:bg-white/25 text-white border border-white/20 font-medium text-xs sm:text-sm transition-colors flex items-center justify-center gap-2"
            title="Call Tele-MANAS Govt of India"
          >
            <PhoneCall className="w-4 h-4" />
            <span>Tele-MANAS: 14416</span>
          </a>
        </div>
      </div>

      {/* 2. Live Search & Category Filter Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-black text-white shadow-md'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            {t('res_category_all')} ({verifiedIndianResources.length})
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('helpline')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'helpline'
                ? 'bg-black text-white shadow-md'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            {t('res_category_helplines')}
          </button>

          <button
            type="button"
            onClick={() => setSelectedCategory('chat_support')}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'chat_support'
                ? 'bg-black text-white shadow-md'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            {t('res_category_chat')}
          </button>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search helpline or language..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-stone-200 bg-white text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-black/20 focus:border-black transition-all"
          />
        </div>
      </div>

      {/* 3. Verified Helplines Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredResources.map((res) => {
          const languagesList = res.languages || ['Hindi', 'English'];

          return (
            <div
              key={res.id}
              className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-stone-400 transition-all flex flex-col justify-between group"
            >
              <div>
                {/* Card Header Badges */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <h3 className="font-serif text-2xl text-black tracking-tight group-hover:text-stone-800">
                      {res.name}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                        <Clock className="w-3 h-3 text-emerald-600" />
                        <span>{res.hours}</span>
                      </span>

                      {res.emergency && (
                        <span className="text-[10px] uppercase font-bold text-rose-800 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                          National Toll-Free
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-600 shrink-0">
                    <PhoneCall className="w-4 h-4" />
                  </div>
                </div>

                {/* Description */}
                <p className="text-xs sm:text-sm text-[#6F6F6F] leading-relaxed mb-4">
                  {res.description}
                </p>

                {/* Languages Supported */}
                <div className="flex items-center gap-1.5 text-xs text-stone-500 mb-6 flex-wrap">
                  <Globe className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span className="font-medium text-stone-700">Languages:</span>
                  <span className="text-stone-600">{languagesList.join(', ')}</span>
                </div>
              </div>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-stone-100">
                {res.phone ? (
                  <>
                    <a
                      href={`tel:${res.phone.replace(/[^0-9+]/g, '')}`}
                      className="flex-1 rounded-full py-3 px-5 bg-black text-white hover:bg-stone-800 text-xs font-semibold transition-transform hover:scale-[1.02] flex items-center justify-center gap-2 shadow-sm"
                    >
                      <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Call: {res.phone}</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyNumber(res.id, res.phone!)}
                      title={t('res_copy_number')}
                      aria-label={t('res_copy_number')}
                      className="p-3 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                    >
                      {copiedId === res.id ? (
                        <Check className="w-4 h-4 text-emerald-600" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </>
                ) : null}

                {res.url && (
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full py-3 px-4 bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-medium transition-colors flex items-center gap-1.5"
                  >
                    <span>{t('res_visit_site')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 4. Reassurance & What to Expect FAQ Card */}
      <div className="rounded-3xl bg-stone-50 border border-stone-200/80 p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
        <div className="w-12 h-12 rounded-2xl bg-black text-white flex items-center justify-center shrink-0 shadow-sm">
          <Lock className="w-6 h-6 text-emerald-400" />
        </div>
        <div className="space-y-1 text-left">
          <h3 className="font-serif text-xl text-black">100% Free, Confidential & Judgment-Free</h3>
          <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-3xl">
            When you call any verified Indian helpline listed here, you will speak with a trained counselor. You are never obligated to share your name or location, and you can end the call at any time.
          </p>
        </div>
      </div>
    </div>
  );
};
