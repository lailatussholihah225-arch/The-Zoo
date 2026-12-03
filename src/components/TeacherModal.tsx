import React, { useState } from 'react';
import { AppProgress, Language } from '../types';
import { playSfx } from '../utils/sound';

interface TeacherModalProps {
  progress: AppProgress;
  language: Language;
  soundEnabled: boolean;
  onClose: () => void;
  onResetProgress: () => void;
}

export const TeacherModal: React.FC<TeacherModalProps> = ({
  progress,
  language,
  soundEnabled,
  onClose,
  onResetProgress,
}) => {
  const [pin, setPin] = useState('');
  const [unlocked, setUnlocked] = useState(false);
  const [pinError, setPinError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin.trim() === '1234') {
      playSfx('correct', soundEnabled);
      setUnlocked(true);
      setPinError(false);
    } else {
      playSfx('wrong', soundEnabled);
      setPinError(true);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-labelledby="teacher-modal-title"
    >
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-8 max-w-lg w-full animate-pop">
        <div className="flex items-center justify-between mb-4">
          <h3 id="teacher-modal-title" className="font-heading text-2xl font-bold text-slate-900">
            👩‍🏫 {language === 'en' ? 'Teacher Mode' : 'Mode Guru'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-xl text-slate-700"
          >
            ✕
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handlePinSubmit} className="space-y-4">
            <p className="text-slate-700 font-bold text-sm sm:text-base">
              {language === 'en'
                ? 'Enter Teacher PIN (1234) to view student scores or reset progress.'
                : 'Masukkan PIN Guru (1234) untuk melihat nilai siswa atau mengatur ulang progres.'}
            </p>
            <input
              type="password"
              inputMode="numeric"
              value={pin}
              onChange={(e) => {
                setPin(e.target.value);
                setPinError(false);
              }}
              placeholder="PIN (1234)"
              maxLength={8}
              autoFocus
              className="w-full h-14 px-5 rounded-2xl bg-[#FFFBF0] border-3 border-slate-300 text-center font-heading text-2xl font-bold tracking-widest focus:outline-none focus:border-[#4FC3F7]"
            />
            {pinError && (
              <p className="text-rose-600 font-bold text-sm text-center">
                {language === 'en' ? 'Incorrect PIN. Try 1234.' : 'PIN salah. Coba 1234.'}
              </p>
            )}
            <button
              type="submit"
              className="btn-3d w-full h-14 rounded-2xl bg-[#2ECC71] text-white font-heading text-xl font-bold"
              style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
            >
              {language === 'en' ? 'Unlock Dashboard' : 'Buka Dasbor'}
            </button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="bg-[#FFFBF0] rounded-2xl p-4 border-2 border-amber-200">
              <p className="text-sm font-bold text-slate-500">
                {language === 'en' ? 'Student Name' : 'Nama Siswa'}
              </p>
              <p className="font-heading text-2xl font-bold text-slate-900">
                {progress.studentName.trim() || '(Not entered yet)'}
              </p>
              <p className="font-bold text-amber-700 mt-1 tabular-nums">
                ⭐ {progress.stars} Stars · 🗣️ {progress.practicedWords.length}/26 Words Practiced
              </p>
            </div>

            {/* Section Completion */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <p className="font-heading font-bold text-base text-slate-800 mb-2">
                {language === 'en' ? 'Completed Sections' : 'Bagian Selesai'}
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm font-bold">
                <span>{progress.completedSections.goals ? '✔' : '⬜'} Learning Goals</span>
                <span>{progress.completedSections.vocabulary ? '✔' : '⬜'} Zoo Vocabulary</span>
                <span>{progress.completedSections.kingdom ? '✔' : '⬜'} Animal Kingdom</span>
                <span>{progress.completedSections.reading ? '✔' : '⬜'} Reading & Structure</span>
                <span>{progress.completedSections.games ? '✔' : '⬜'} Games & Quiz</span>
              </div>
            </div>

            {/* Game Scores */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200">
              <p className="font-heading font-bold text-base text-slate-800 mb-2">
                {language === 'en' ? 'Best Game Scores' : 'Skor Game Terbaik'}
              </p>
              <div className="grid grid-cols-2 gap-2 text-sm font-bold tabular-nums">
                <span>🧺 Sort Animals: {progress.gameScores.sortAnimals}/10</span>
                <span>🕵️ Who Am I: {progress.gameScores.whoAmI}/6</span>
                <span>📖 Story Quiz: {progress.gameScores.storyQuiz}/5</span>
                <span>✍️ Complete Story: {progress.gameScores.completeStory}/6</span>
              </div>
            </div>

            {/* Reset Progress */}
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="btn-3d w-full h-12 rounded-2xl bg-[#FF6B81] text-white font-heading text-lg font-bold"
                style={{ '--btn-shadow': '#BE185D' } as React.CSSProperties}
              >
                🗑️ {language === 'en' ? 'Reset Student Progress' : 'Reset Progres Siswa'}
              </button>
            ) : (
              <div className="bg-rose-50 border-2 border-rose-300 rounded-2xl p-4 space-y-3 text-center">
                <p className="font-bold text-rose-900 text-sm">
                  {language === 'en'
                    ? 'Are you sure? This will clear all stars, scores, and name.'
                    : 'Yakin ingin menghapus semua bintang, skor, dan nama siswa?'}
                </p>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="btn-3d flex-1 h-11 rounded-xl bg-white text-slate-800 font-heading font-bold"
                    style={{ '--btn-shadow': '#CBD5E1' } as React.CSSProperties}
                  >
                    {language === 'en' ? 'Cancel' : 'Batal'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      playSfx('click', soundEnabled);
                      onResetProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="btn-3d flex-1 h-11 rounded-xl bg-[#FF6B81] text-white font-heading font-bold"
                    style={{ '--btn-shadow': '#BE185D' } as React.CSSProperties}
                  >
                    {language === 'en' ? 'Yes, Reset' : 'Ya, Reset'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
