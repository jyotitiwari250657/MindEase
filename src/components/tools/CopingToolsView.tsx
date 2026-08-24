import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { copingToolsList } from '../../lib/tools/copingToolsData';
import { audioEngine } from '../../lib/audio/audioEngine';
import type { CopingTool } from '../../types';
import {
  Wind,
  Activity,
  Anchor,
  BookOpen,
  Moon,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  Clock,
  Volume2,
  VolumeX,
} from 'lucide-react';

export const CopingToolsView: React.FC = () => {
  const { t, language } = useLanguage();
  const [selectedTool, setSelectedTool] = useState<CopingTool | null>(null);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [timerSeconds, setTimerSeconds] = useState(4);
  const [isRunning, setIsRunning] = useState(false);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [soundEnabled, setSoundEnabled] = useState(false);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      audioEngine.playSingingBowlChime(528, 2.5, 0.4);
    }
  };

  const getToolIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wind':
        return <Wind className="w-5 h-5 text-emerald-600" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-purple-600" />;
      case 'Anchor':
        return <Anchor className="w-5 h-5 text-blue-600" />;
      case 'BookOpen':
        return <BookOpen className="w-5 h-5 text-amber-600" />;
      case 'Moon':
        return <Moon className="w-5 h-5 text-indigo-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-stone-600" />;
    }
  };

  const handleOpenTool = (tool: CopingTool) => {
    setSelectedTool(tool);
    setActiveStepIdx(0);
    setTimerSeconds(tool.steps[0]?.durationSeconds || 4);
    setIsRunning(true);
    setCompletedCycles(0);
  };

  // Breathing & Timer Runner with Audio Guide Chimes
  useEffect(() => {
    let interval: number | undefined;

    if (isRunning && selectedTool && selectedTool.steps[activeStepIdx]?.durationSeconds) {
      const currentStep = selectedTool.steps[activeStepIdx];
      if (soundEnabled && currentStep) {
        const stepName = currentStep.titleKey.toLowerCase();
        const duration = currentStep.durationSeconds || 4;
        if (stepName.includes('inhale')) {
          audioEngine.playInhaleTone(duration);
        } else if (stepName.includes('exhale')) {
          audioEngine.playExhaleTone(duration);
        } else {
          audioEngine.playSingingBowlChime(432, duration, 0.35);
        }
      }

      interval = window.setInterval(() => {
        setTimerSeconds((prev) => {
          if (prev <= 1) {
            // Advance to next step
            const nextIdx = (activeStepIdx + 1) % selectedTool.steps.length;
            if (nextIdx === 0) {
              setCompletedCycles((c) => c + 1);
              if (soundEnabled) {
                audioEngine.playCelebrationChime();
              }
            }
            setActiveStepIdx(nextIdx);
            return selectedTool.steps[nextIdx]?.durationSeconds || 4;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning, activeStepIdx, selectedTool, soundEnabled]);

  const filteredTools = copingToolsList.filter((tool) => {
    if (selectedCategory === 'all') return true;
    return tool.category === selectedCategory;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6 sm:space-y-8 animate-fade-rise">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200 pb-6">
        <div>
          <span className="text-xs uppercase tracking-wider text-[#6F6F6F] font-semibold">
            {t('brand_name')} Calm Studio
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl text-black mt-0.5 tracking-tight">
            {t('tools_title')}
          </h1>
          <p className="text-xs sm:text-sm text-[#6F6F6F] max-w-xl mt-1 leading-relaxed">
            {t('tools_subtitle')}
          </p>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            All Tools ({copingToolsList.length})
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('breathing')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'breathing'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            Breathing Rhythms
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory('grounding')}
            className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
              selectedCategory === 'grounding'
                ? 'bg-black text-white shadow-sm'
                : 'bg-white border border-stone-200 text-stone-700 hover:border-black'
            }`}
          >
            Grounding & Sleep
          </button>
        </div>
      </div>

      {/* Selected Tool Interactive Exercise Studio */}
      {selectedTool && (
        <div className="rounded-3xl bg-gradient-to-b from-stone-950 via-stone-900 to-black text-white p-6 sm:p-10 shadow-2xl relative overflow-hidden animate-fade-rise border border-stone-800">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-2xl bg-white/10 text-white backdrop-blur-md">
                {getToolIcon(selectedTool.iconName)}
              </span>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight">
                  {selectedTool.titleKey}
                </h3>
                <span className="text-xs text-stone-400 font-medium">
                  {selectedTool.durationMinutes} min session • {completedCycles} cycle{completedCycles !== 1 ? 's' : ''} completed
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleToggleSound}
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-300 transition-colors cursor-pointer"
                title={soundEnabled ? 'Mute tone' : 'Enable ambient tone'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => setSelectedTool(null)}
                className="rounded-full px-4 py-1.5 bg-white/10 hover:bg-white/20 text-xs font-medium text-stone-300 hover:text-white transition-colors cursor-pointer border border-white/10"
              >
                Exit Studio
              </button>
            </div>
          </div>

          {/* Interactive Breathing & Grounding Visualizer */}
          <div className="py-8 flex flex-col items-center justify-center text-center">
            {/* Concentric Expanding Pacing Rings */}
            <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center mb-8">
              {/* Outer Ambient Pulse Ring */}
              <div
                className={`absolute inset-0 rounded-full border-2 border-emerald-400/30 transition-transform duration-1000 ease-in-out ${
                  isRunning
                    ? selectedTool.steps[activeStepIdx]?.titleKey.toLowerCase().includes('inhale')
                      ? 'scale-125 bg-emerald-500/20 shadow-[0_0_40px_rgba(16,185,129,0.3)]'
                      : selectedTool.steps[activeStepIdx]?.titleKey.toLowerCase().includes('exhale')
                      ? 'scale-90 bg-emerald-500/5'
                      : 'scale-110 bg-emerald-500/15'
                    : 'scale-100 bg-white/5'
                }`}
              />

              {/* Inner Focus Circle */}
              <div className="relative z-10 flex flex-col items-center justify-center">
                <span className="font-serif text-6xl font-normal leading-none block text-white mb-2">
                  {timerSeconds}
                </span>
                <span className="text-xs uppercase tracking-widest text-emerald-300 font-bold px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10">
                  {selectedTool.steps[activeStepIdx]?.titleKey}
                </span>
              </div>
            </div>

            {/* Instruction Description */}
            <p className="text-sm sm:text-base text-stone-200 max-w-md mx-auto mb-6 leading-relaxed font-light">
              {selectedTool.steps[activeStepIdx]?.instructionsKey}
            </p>

            {/* Stage Progress Step Dots */}
            <div className="flex items-center gap-2 mb-8">
              {selectedTool.steps.map((s, idx) => (
                <div
                  key={idx}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === activeStepIdx
                      ? 'w-8 bg-emerald-400'
                      : 'w-2 bg-stone-700'
                  }`}
                  title={s.titleKey}
                />
              ))}
            </div>

            {/* Playback Controls */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsRunning(!isRunning)}
                className="rounded-full px-8 py-3.5 bg-white text-black font-semibold text-xs sm:text-sm hover:scale-[1.03] transition-transform cursor-pointer shadow-xl flex items-center gap-2"
              >
                {isRunning ? <Pause className="w-4 h-4 fill-black" /> : <Play className="w-4 h-4 fill-black" />}
                <span>{isRunning ? 'Pause' : 'Resume Exercise'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setActiveStepIdx(0);
                  setTimerSeconds(selectedTool.steps[0]?.durationSeconds || 4);
                  setCompletedCycles(0);
                }}
                className="p-3.5 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 transition-colors cursor-pointer"
                title="Reset Exercise"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Coping Tools Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredTools.map((tool) => (
          <div
            key={tool.id}
            onClick={() => handleOpenTool(tool)}
            className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] hover:border-black transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              {/* Top Row: Icon & Duration */}
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-2xl bg-stone-100 group-hover:bg-black group-hover:text-white text-stone-900 flex items-center justify-center transition-colors shadow-xs">
                  {getToolIcon(tool.iconName)}
                </div>

                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-stone-700 bg-stone-100 px-3 py-1 rounded-full border border-stone-200">
                  <Clock className="w-3 h-3 text-stone-500" />
                  <span>{tool.durationMinutes} min</span>
                </span>
              </div>

              {/* Title & Description */}
              <h3 className="font-serif text-xl sm:text-2xl text-black tracking-tight mb-2 group-hover:translate-x-0.5 transition-transform">
                {tool.titleKey}
              </h3>
              <p className="text-xs sm:text-sm text-[#6F6F6F] leading-relaxed mb-6">
                {tool.descriptionKey}
              </p>

              {/* Steps Checklist Preview */}
              <div className="space-y-1.5 mb-6 pt-4 border-t border-stone-100">
                {tool.steps.slice(0, 3).map((s, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-stone-600">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span className="truncate">{s.titleKey}: {s.instructionsKey}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Launch CTA */}
            <div className="pt-2">
              <button
                type="button"
                className="w-full rounded-full py-3 bg-stone-100 group-hover:bg-black group-hover:text-white text-stone-900 text-xs font-semibold transition-all flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span>Start Exercise</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
