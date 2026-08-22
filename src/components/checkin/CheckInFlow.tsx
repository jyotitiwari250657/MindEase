import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { periodicCheckInQuestions } from '../../lib/questions/questionBank';
import { MockBackendEngine } from '../../lib/storage/mockBackend';
import { generateCheckInSummary } from '../../lib/ai/geminiClient';
import type { CheckIn } from '../../types';
import { Tower3DLoader } from '../common/Tower3DLoader';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Sparkles,
  X,
  Lock,
  HeartHandshake,
} from 'lucide-react';

interface CheckInFlowProps {
  onCancel: () => void;
  onCompleted: (result: CheckIn) => void;
}

export const CheckInFlow: React.FC<CheckInFlowProps> = ({ onCancel, onCompleted }) => {
  const { t, language } = useLanguage();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number | string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const currentQ = periodicCheckInQuestions[currentIdx];
  const progress = Math.round(((currentIdx + 1) / periodicCheckInQuestions.length) * 100);

  const handleSelectOption = (val: number) => {
    setAnswers((prev) => ({ ...prev, [currentQ.id]: val }));
  };

  const handleNext = () => {
    if (currentIdx < periodicCheckInQuestions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      // Submit check-in with Gemini 2.5 Flash synthesis
      setIsSubmitting(true);
      const checkin = MockBackendEngine.submitCheckIn('periodic', answers, language);
      const promptContext = Object.entries(answers).map(([k, v]) => `${k}: ${v}`).join(', ');

      generateCheckInSummary(checkin.wellbeing_index, promptContext, language as 'en' | 'hi')
        .then((aiSummary) => {
          if (aiSummary) {
            checkin.ai_summary = aiSummary;
          }
          setIsSubmitting(false);
          onCompleted(checkin);
        })
        .catch(() => {
          setIsSubmitting(false);
          onCompleted(checkin);
        });
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 sm:py-10 animate-fade-rise">
      <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-2xl relative overflow-hidden">
        {/* Close Button */}
        <button
          type="button"
          onClick={onCancel}
          aria-label="Close"
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Progress Tracker */}
        <div className="mb-6">
          <div className="flex items-center justify-between text-xs text-stone-500 font-medium mb-2">
            <span className="flex items-center gap-1.5 text-stone-800 font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>{t('checkin_periodic_title')}</span>
            </span>
            <span className="font-mono text-stone-400">
              Question {currentIdx + 1} of {periodicCheckInQuestions.length} ({progress}%)
            </span>
          </div>

          <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-stone-800 to-black transition-all duration-300 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question Body / 3D Tower Loader */}
        {isSubmitting ? (
          <Tower3DLoader
            label={t('onboarding_analyzing_title')}
            sublabel={t('onboarding_analyzing_desc')}
            variant="emerald"
          />
        ) : (
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-black mb-6 tracking-tight leading-snug">
              {language === 'hi' ? currentQ.promptHi : currentQ.promptEn}
            </h2>

            {currentQ.type === 'likert' && currentQ.options && (
              <div className="space-y-2.5 mb-8">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = answers[currentQ.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => handleSelectOption(opt.value)}
                      className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between group ${
                        isSelected
                          ? 'border-black bg-stone-950 text-white shadow-md scale-[1.01]'
                          : 'border-stone-200 hover:border-black bg-white hover:bg-stone-50 text-stone-900'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`w-6 h-6 rounded-lg text-xs font-mono font-semibold flex items-center justify-center ${
                            isSelected
                              ? 'bg-white/20 text-white'
                              : 'bg-stone-100 text-stone-600 group-hover:bg-black group-hover:text-white'
                          }`}
                        >
                          {idx + 1}
                        </span>
                        <span className="text-xs sm:text-sm font-medium">
                          {language === 'hi' ? opt.labelHi : opt.labelEn}
                        </span>
                      </div>

                      {isSelected && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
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
                  className="w-full p-4 rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-black/20 text-xs sm:text-sm leading-relaxed"
                />
              </div>
            )}

            {/* Stepper Footer Controls */}
            <div className="flex items-center justify-between pt-4 border-t border-stone-100">
              <button
                type="button"
                onClick={handlePrev}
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
                onClick={handleNext}
                disabled={currentQ.type === 'likert' && !answers[currentQ.id]}
                className="rounded-full px-8 py-3.5 bg-black disabled:bg-stone-200 text-white font-semibold text-xs sm:text-sm transition-all hover:scale-[1.02] cursor-pointer shadow-md disabled:cursor-not-allowed flex items-center gap-2"
              >
                <span>
                  {currentIdx === periodicCheckInQuestions.length - 1
                    ? t('finish')
                    : t('next')}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Privacy Micro-Reassurance */}
            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400 mt-6">
              <Lock className="w-3 h-3 text-emerald-600" />
              <span>100% Private & Encrypted • Never shared with third parties</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
