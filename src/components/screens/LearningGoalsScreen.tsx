import React from 'react';
import { LEARNING_GOALS } from '../../data/zooData';
import { Language } from '../../types';

interface LearningGoalsScreenProps {
  language: Language;
  isCompleted: boolean;
  onCompleteAndContinue: () => void;
}

export const LearningGoalsScreen: React.FC<LearningGoalsScreenProps> = ({
  language,
  isCompleted,
  onCompleteAndContinue,
}) => {
  return (
    <section className="max-w-5xl mx-auto px-4 py-6 pb-12">
      <div className="text-center mb-7">
        <span className="emoji-3d text-6xl mb-2 animate-bounce-gentle">🎯</span>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900">
          {language === 'en' ? "Today's Mission" : 'Misi Belajar Hari Ini'}
        </h2>
        <p className="text-slate-700 font-bold text-base sm:text-lg mt-2">
          {language === 'en'
            ? 'Read our 3 goals before we start exploring the zoo!'
            : 'Baca 3 target belajar kita sebelum mulai menjelajahi kebun binatang!'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {LEARNING_GOALS.map((goal, idx) => (
          <div
            key={goal.id}
            className="card-3d rounded-[2rem] p-6 flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
          >
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center mb-4 border-4 border-white shadow-md"
              style={{ backgroundColor: goal.color }}
            >
              <span className="emoji-3d text-5xl">{goal.emoji}</span>
            </div>

            <span className="font-heading font-bold text-sm text-slate-500 mb-1">
              {language === 'en' ? `Mission 0${idx + 1}` : `Misi 0${idx + 1}`}
            </span>

            <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 leading-snug mb-3">
              "{goal.textEn}"
            </h3>

            <p className="text-sm sm:text-base text-slate-700 font-semibold leading-relaxed">
              {language === 'id' ? goal.textId : goal.detailEn}
            </p>
            {language === 'id' && (
              <p className="text-xs text-slate-500 font-semibold mt-2">
                {goal.detailId}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onCompleteAndContinue}
          className="btn-3d px-8 py-4 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl sm:text-2xl font-bold flex items-center gap-3 focus-visible:outline-4 focus-visible:outline-amber-400"
          style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
        >
          <span>
            {isCompleted
              ? language === 'en'
                ? 'Next: Zoo Vocabulary ▶'
                : 'Lanjut: Kosakata Hewan ▶'
              : language === 'en'
              ? 'Accept Mission & Start! ✔'
              : 'Terima Misi & Mulai! ✔'}
          </span>
        </button>
      </div>
    </section>
  );
};
