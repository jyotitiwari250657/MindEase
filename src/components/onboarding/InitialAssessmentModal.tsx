import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { initialAssessmentQuestions } from '../../lib/questions/questionBank';
import { MockBackendEngine } from '../../lib/storage/mockBackend';
import { generateCheckInSummary } from '../../lib/ai/geminiClient';
import type { CheckIn } from '../../types';
import { Tower3DLoader } from '../common/Tower3DLoader';
import { Sparkles, ArrowRight, ArrowLeft, CheckCircle2, HeartHandshake, PhoneCall } from 'lucide-react';

interface InitialAssessmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onFinish: () => void;
  onOpenChat: () => void;
}

export const InitialAssessmentModal: React.FC<InitialAssessmentModalProps> = ({
  isOpen,
  onClose,
  onFinish,
  onOpenChat,
}) => {
  const { t, language } = useLanguage();
  const { completeOnboarding } = useAuth();

  const [stage, setStage] = useState<'welcome' | 'questions' | 'calculating' | 'result'>('welcome');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [nameInput, setNameInput] = useState('');
  const [resultCheckIn, setResultCheckIn] = useState<CheckIn | null>(null);

  if (!isOpen) return null;

  const currentQ = initialAssessmentQuestions[currentIdx];
  const progressPercent = Math.round(((currentIdx + 1) / initialAssessmentQuestions.length) * 100);

  const handleSelectOption = (val: number) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: val }));
  };

  const handleNextQuestion = () => {
    if (currentIdx < initialAssessmentQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Complete assessment with Gemini 2.5 Flash synthesis
      setStage('calculating');
      const checkin = MockBackendEngine.submitCheckIn('initial', answers, language);
      completeOnboarding(nameInput || undefined, checkin.wellbeing_index);
      const promptContext = Object.entries(answers).map(([k, v]) => `${k}: ${v}`).join(', ');

      generateCheckInSummary(checkin.wellbeing_index, promptContext, language as 'en' | 'hi')
        .then((aiSummary) => {
          if (aiSummary) {
            checkin.ai_summary = aiSummary;
          }
          setResultCheckIn(checkin);
          setStage('result');
        })
        .catch(() => {
          setResultCheckIn(checkin);
          setStage('result');
        });
    }
  };

  const handlePrevQuestion = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto animate-fade-rise"
    >
      <div className="relative w-full max-w-xl bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-stone-100 my-8">
        {/* STAGE 1: WELCOME SCREEN */}
        {stage === 'welcome' && (
          <div className="text-center">
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-5 border border-emerald-100">
              <HeartHandshake className="w-7 h-7" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl text-black mb-3 tracking-tight">
              {t('onboarding_welcome_title')}
            </h2>
            <p className="text-sm sm:text-base text-[#6F6F6F] max-w-md mx-auto mb-8 leading-relaxed">
              {t('onboarding_welcome_desc')}
            </p>

            <div className="text-left mb-6">
              <label htmlFor="user-display-name" className="block text-xs font-medium text-stone-700 mb-1.5">
                {t('settings_name_label')}
              </label>
              <input
                id="user-display-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Aarav, Priya, or leave blank"
                className="w-full px-4 py-3 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-black/20 text-sm"
              />
            </div>

            <button
              type="button"
              onClick={() => setStage('questions')}
              className="w-full rounded-full py-4 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-sm sm:text-base shadow-md flex items-center justify-center gap-2"
            >
              <span>{t('onboarding_begin_btn')}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* STAGE 2: QUESTION STEPPER */}
        {stage === 'questions' && currentQ && (
          <div>
            {/* Progress Header */}
            <div className="flex items-center justify-between text-xs text-stone-500 mb-2">
              <span className="font-medium">
                {t('onboarding_step_of', {
                  current: currentIdx + 1,
                  total: initialAssessmentQuestions.length,
                })}
              </span>
              <span>{progressPercent}%</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1.5 bg-stone-100 rounded-full mb-8 overflow-hidden">
              <div
                className="h-full bg-black transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Question Prompt */}
            <h3 className="font-serif text-2xl sm:text-3xl text-black mb-6 tracking-tight leading-snug">
              {language === 'hi' ? currentQ.promptHi : currentQ.promptEn}
            </h3>

            {/* Options or Text Area */}
            {currentQ.type === 'likert' && currentQ.options && (
              <div className="space-y-2.5 mb-8">
                {currentQ.options.map((opt) => {
                  const isSelected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                        isSelected
                          ? 'border-black bg-stone-900 text-white shadow-sm'
                          : 'border-stone-200 hover:border-stone-400 bg-white text-stone-900'
                      }`}
                    >
                      <span className="text-sm font-medium">
                        {language === 'hi' ? opt.labelHi : opt.labelEn}
                      </span>
                      {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </button>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'text' && (
              <div className="mb-8">
                <textarea
                  rows={4}
                  value={String(answers[currentQ.id] || '')}
                  onChange={(e) =>
                    setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))
                  }
                  placeholder={t('onboarding_open_placeholder')}
                  className="w-full p-4 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-black/20 text-sm"
                />
              </div>
            )}

            {/* Step Navigation Controls */}
            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={handlePrevQuestion}
                disabled={currentIdx === 0}
                className={`flex items-center gap-1.5 text-xs font-medium px-4 py-2.5 rounded-full transition-colors ${
                  currentIdx === 0
                    ? 'opacity-0 pointer-events-none'
                    : 'text-stone-600 hover:text-black hover:bg-stone-100 cursor-pointer'
                }`}
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{t('back')}</span>
              </button>

              <button
                type="button"
                onClick={handleNextQuestion}
                disabled={currentQ.type === 'likert' && !answers[currentQ.id]}
                className="rounded-full px-8 py-3 bg-black disabled:bg-stone-300 text-white font-medium text-sm transition-all hover:scale-[1.02] cursor-pointer shadow-md disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span>
                  {currentIdx === initialAssessmentQuestions.length - 1
                    ? t('finish')
                    : t('next')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STAGE 3: CALCULATING / ANALYZING STATE WITH 3D TOWER LOADER */}
        {stage === 'calculating' && (
          <Tower3DLoader
            label={t('onboarding_analyzing_title')}
            sublabel={t('onboarding_analyzing_desc')}
            variant="emerald"
          />
        )}

        {/* STAGE 4: BASELINE SNAPSHOT RESULT (S4) */}
        {stage === 'result' && resultCheckIn && (
          <div className="text-center">
            <div className="inline-flex items-center justify-center p-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-100 mb-4">
              <Sparkles className="w-5 h-5 mr-1.5" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                {t('snapshot_title')}
              </span>
            </div>

            {/* Score Ring Display */}
            <div className="my-6">
              <div className="w-24 h-24 rounded-full bg-stone-900 text-white flex flex-col items-center justify-center mx-auto shadow-xl">
                <span className="font-serif text-4xl leading-none">
                  {resultCheckIn.wellbeing_index}
                </span>
                <span className="text-[10px] text-stone-400 mt-1">/ 100</span>
              </div>
              <p className="text-xs text-stone-500 mt-2 font-medium">
                {t('snapshot_index_label')}
              </p>
            </div>

            {/* AI Reflection Card */}
            <div className="bg-stone-50 border border-stone-200/80 rounded-2xl p-5 text-left mb-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                {t('checkin_ai_summary_title')}
              </h4>
              <p className="text-sm text-stone-800 leading-relaxed font-normal">
                {resultCheckIn.ai_summary}
              </p>
            </div>

            {/* Crisis Alert Card if triggered */}
            {resultCheckIn.crisis_flag && (
              <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 text-left mb-6 text-rose-900">
                <div className="flex items-center gap-2 mb-1 font-semibold text-xs text-rose-800">
                  <PhoneCall className="w-4 h-4 text-rose-700" />
                  <span>{t('chat_crisis_alert_title')}</span>
                </div>
                <p className="text-xs text-rose-800 leading-relaxed mb-3">
                  {t('chat_crisis_alert_desc')}
                </p>
                <div className="flex flex-wrap gap-2 text-xs">
                  <a
                    href="tel:18005990019"
                    className="bg-rose-700 text-white px-3 py-1.5 rounded-full font-medium"
                  >
                    Kiran: 1800-599-0019
                  </a>
                  <a
                    href="tel:14416"
                    className="bg-rose-700 text-white px-3 py-1.5 rounded-full font-medium"
                  >
                    Tele-MANAS: 14416
                  </a>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  onFinish();
                  onClose();
                }}
                className="w-full rounded-full py-3.5 bg-black text-white hover:scale-[1.02] transition-transform cursor-pointer font-medium text-sm shadow-md"
              >
                {t('snapshot_cta_dashboard')}
              </button>

              <button
                type="button"
                onClick={() => {
                  onOpenChat();
                  onClose();
                }}
                className="w-full rounded-full py-3.5 bg-stone-100 hover:bg-stone-200 text-black transition-colors cursor-pointer font-medium text-sm border border-stone-200"
              >
                {t('snapshot_cta_chat')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
