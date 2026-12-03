import React from 'react';
import { Language, ScreenId } from '../types';

interface TopNavProps {
  currentScreen: ScreenId;
  stars: number;
  progressPercent: number;
  soundEnabled: boolean;
  language: Language;
  canGoBack: boolean;
  canGoNext: boolean;
  onHome: () => void;
  onBack: () => void;
  onNext: () => void;
  onToggleSound: () => void;
  onToggleLanguage: () => void;
  onOpenTeacher: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  currentScreen,
  stars,
  progressPercent,
  soundEnabled,
  language,
  canGoBack,
  canGoNext,
  onHome,
  onBack,
  onNext,
  onToggleSound,
  onToggleLanguage,
  onOpenTeacher,
}) => {
  return (
    <header className="sticky top-0 z-30 w-full px-3 pt-2 pb-2 sm:px-6 no-print">
      <div className="max-w-6xl mx-auto bg-white/90 backdrop-blur-md border-2 border-white rounded-3xl px-3 py-2 sm:px-5 shadow-[0_6px_0_rgba(148,163,184,0.35),0_12px_24px_rgba(15,23,42,0.08)] flex flex-wrap items-center justify-between gap-2 sm:gap-4">
        {/* Left: Round 3D Navigation Buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onHome}
            aria-label={language === 'en' ? 'Home' : 'Beranda'}
            title={language === 'en' ? 'Home' : 'Beranda'}
            className="btn-3d w-12 h-12 rounded-full bg-[#4FC3F7] text-white flex items-center justify-center text-xl font-bold focus-visible:outline-4 focus-visible:outline-amber-400"
            style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
          >
            🏠
          </button>

          <button
            type="button"
            onClick={onBack}
            disabled={!canGoBack}
            aria-label={language === 'en' ? 'Back' : 'Kembali'}
            title={language === 'en' ? 'Back' : 'Kembali'}
            className="btn-3d w-12 h-12 rounded-full bg-[#FF8A3D] text-white flex items-center justify-center text-xl font-bold focus-visible:outline-4 focus-visible:outline-amber-400"
            style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
          >
            ⬅
          </button>

          <button
            type="button"
            onClick={onNext}
            disabled={!canGoNext}
            aria-label={language === 'en' ? 'Next' : 'Lanjut'}
            title={language === 'en' ? 'Next' : 'Lanjut'}
            className="btn-3d w-12 h-12 rounded-full bg-[#2ECC71] text-white flex items-center justify-center text-xl font-bold focus-visible:outline-4 focus-visible:outline-amber-400"
            style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
          >
            ➡
          </button>

          <button
            type="button"
            onClick={onToggleSound}
            aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}
            title={soundEnabled ? 'Sound ON' : 'Sound OFF'}
            className={`btn-3d w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold focus-visible:outline-4 focus-visible:outline-amber-400 ${
              soundEnabled ? 'bg-[#FFC93C] text-slate-900' : 'bg-slate-300 text-slate-600'
            }`}
            style={{ '--btn-shadow': soundEnabled ? '#D97706' : '#64748B' } as React.CSSProperties}
          >
            {soundEnabled ? '🔊' : '🔇'}
          </button>
        </div>

        {/* Center: Progress Bar & Star Counter */}
        <div className="flex-1 min-w-[160px] max-w-md flex items-center gap-3 px-1">
          <div className="flex items-center gap-1.5 bg-[#FFF3CD] border-2 border-[#FFC93C] rounded-2xl px-3 py-1.5 shadow-sm shrink-0">
            <span className="text-xl leading-none" aria-hidden="true">⭐</span>
            <span className="font-heading font-bold text-lg text-amber-900 tabular-nums">
              {stars}
            </span>
          </div>

          <div className="flex-1 flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700">
              <span className="whitespace-nowrap">
                {language === 'en' ? 'Zoo Progress' : 'Progres'}
              </span>
              <span className="tabular-nums">{progressPercent}%</span>
            </div>
            <div
              className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden border border-slate-300"
              role="progressbar"
              aria-valuenow={progressPercent}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPercent}%`,
                  background: 'linear-gradient(90deg, #2ECC71 0%, #FFC93C 100%)',
                }}
              />
            </div>
          </div>
        </div>

        {/* Right: EN/ID Toggle & Teacher Mode */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Toggle English or Indonesian hints"
            className="btn-3d h-12 px-3.5 rounded-2xl bg-[#FF6B81] text-white font-heading font-bold text-sm sm:text-base whitespace-nowrap focus-visible:outline-4 focus-visible:outline-amber-400"
            style={{ '--btn-shadow': '#BE185D' } as React.CSSProperties}
          >
            {language === 'en' ? '🇬🇧 EN' : '🇮🇩 ID'}
          </button>

          {currentScreen !== 'passport' && (
            <button
              type="button"
              onClick={onOpenTeacher}
              aria-label={language === 'en' ? 'Teacher Mode' : 'Mode Guru'}
              title={language === 'en' ? 'Teacher Mode (PIN 1234)' : 'Mode Guru (PIN 1234)'}
              className="btn-3d w-12 h-12 rounded-2xl bg-slate-700 text-white flex items-center justify-center text-lg focus-visible:outline-4 focus-visible:outline-amber-400"
              style={{ '--btn-shadow': '#334155' } as React.CSSProperties}
            >
              👩‍🏫
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
