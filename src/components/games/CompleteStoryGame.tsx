import React, { useState } from 'react';
import { COMPLETE_STORY_ITEMS } from '../../data/zooData';
import { Language } from '../../types';
import { playSfx, speakText } from '../../utils/sound';

interface CompleteStoryGameProps {
  language: Language;
  soundEnabled: boolean;
  onAddStars: (amount: number) => void;
  onConfetti: () => void;
  onCompleteGame: (score: number) => void;
  onBackToHub: () => void;
}

export const CompleteStoryGame: React.FC<CompleteStoryGameProps> = ({
  language,
  soundEnabled,
  onAddStars,
  onConfetti,
  onCompleteGame,
  onBackToHub,
}) => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedChoice, setSelectedChoice] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const current = COMPLETE_STORY_ITEMS[index];

  const handleChoose = (choice: string) => {
    if (isCorrect === true) return;
    setSelectedChoice(choice);
    if (choice === current.correctPast) {
      setIsCorrect(true);
      setScore((s) => s + 1);
      playSfx('correct', soundEnabled);
      onAddStars(2);
      onConfetti();
      speakText(`${current.sentenceBefore} ${current.correctPast} ${current.sentenceAfter}`, 0.85);
    } else {
      setIsCorrect(false);
      playSfx('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    playSfx('click', soundEnabled);
    if (index + 1 >= COMPLETE_STORY_ITEMS.length) {
      setFinished(true);
      playSfx('win', soundEnabled);
      onCompleteGame(score);
    } else {
      setIndex((i) => i + 1);
      setSelectedChoice(null);
      setIsCorrect(null);
    }
  };

  const handleRestart = () => {
    playSfx('click', soundEnabled);
    setIndex(0);
    setScore(0);
    setSelectedChoice(null);
    setIsCorrect(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="card-3d rounded-[2.25rem] p-8 max-w-xl mx-auto text-center animate-pop">
        <span className="emoji-3d text-7xl mb-3">✍️</span>
        <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
          {language === 'en' ? 'Past-Tense Hero!' : 'Jagoan Past Tense!'}
        </h3>
        <p className="text-xl font-bold text-slate-700 mb-6">
          {language === 'en'
            ? `You completed ${score} / ${COMPLETE_STORY_ITEMS.length} sentences!`
            : `Kamu melengkapi ${score} / ${COMPLETE_STORY_ITEMS.length} kalimat!`}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={handleRestart}
            className="btn-3d px-7 py-3.5 rounded-3xl bg-[#FF8A3D] text-white font-heading text-lg font-bold"
            style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
          >
            🔄 {language === 'en' ? 'Play Again' : 'Main Lagi'}
          </button>
          <button
            type="button"
            onClick={onBackToHub}
            className="btn-3d px-7 py-3.5 rounded-3xl bg-[#2ECC71] text-white font-heading text-lg font-bold"
            style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
          >
            🎮 {language === 'en' ? 'More Games' : 'Game Lainnya'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-8">
        <div className="flex items-center justify-between gap-3 mb-5">
          <span className="font-heading font-bold text-lg text-[#FF8A3D]">
            ✍️ {language === 'en' ? `Sentence ${index + 1} of ${COMPLETE_STORY_ITEMS.length}` : `Kalimat ${index + 1} dari ${COMPLETE_STORY_ITEMS.length}`}
          </span>
          <span className="font-heading font-bold text-sm bg-amber-100 text-amber-900 px-3.5 py-1.5 rounded-2xl border border-amber-300">
            Base verb: ({current.baseVerb}) · {current.indonesianHint}
          </span>
        </div>

        {/* Fill-in-the-blank Sentence */}
        <div className="bg-[#FFFBF0] border-3 border-amber-200 rounded-3xl p-6 mb-6 text-center">
          <p className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 leading-relaxed">
            {current.sentenceBefore}{' '}
            <span
              className={`inline-block min-w-[110px] px-4 py-1 mx-1 rounded-2xl border-b-4 ${
                isCorrect
                  ? 'bg-[#2ECC71] text-white border-[#1E8449]'
                  : 'bg-white text-[#FF8A3D] border-[#FF8A3D]'
              }`}
            >
              {isCorrect ? current.correctPast : '______'}
            </span>{' '}
            {current.sentenceAfter}
          </p>
        </div>

        {/* Choice Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          {current.choices.map((choice) => {
            const picked = selectedChoice === choice;
            const rightThis = isCorrect === true && choice === current.correctPast;
            const wrongThis = picked && isCorrect === false;

            return (
              <button
                key={choice}
                type="button"
                onClick={() => handleChoose(choice)}
                disabled={isCorrect === true}
                className={`btn-3d h-16 rounded-2xl font-heading text-2xl font-bold border-3 ${
                  rightThis
                    ? 'bg-[#2ECC71] text-white border-white'
                    : wrongThis
                    ? 'bg-[#FF6B81] text-white border-white animate-shake'
                    : 'bg-white text-slate-900 border-slate-200'
                }`}
                style={
                  {
                    '--btn-shadow': rightThis ? '#1E8449' : wrongThis ? '#BE185D' : '#CBD5E1',
                  } as React.CSSProperties
                }
              >
                {choice}
              </button>
            );
          })}
        </div>

        {/* Feedback */}
        {isCorrect !== null && (
          <div
            className={`rounded-3xl p-4 sm:p-5 border-3 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop ${
              isCorrect
                ? 'bg-emerald-100 border-[#2ECC71] text-emerald-950'
                : 'bg-rose-100 border-[#FF6B81] text-rose-950'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="emoji-3d text-4xl shrink-0">{isCorrect ? '🎉' : '🦉'}</span>
              <div>
                <p className="font-heading text-xl font-bold">
                  {isCorrect ? 'AWESOME! 🎉 (+2 ⭐)' : 'OOPS! TRY AGAIN 💪'}
                </p>
                <p className="text-sm sm:text-base font-bold">
                  {isCorrect
                    ? language === 'en'
                      ? current.explanationEn
                      : current.explanationId
                    : language === 'en'
                    ? `Hint: Look for the past tense of "${current.baseVerb}".`
                    : `Petunjuk: Cari bentuk lampau (past tense) dari kata "${current.baseVerb}".`}
                </p>
              </div>
            </div>

            {isCorrect && (
              <button
                type="button"
                onClick={handleNext}
                className="btn-3d h-12 px-6 rounded-2xl bg-[#2ECC71] text-white font-heading font-bold shrink-0"
                style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
              >
                {index + 1 >= COMPLETE_STORY_ITEMS.length
                  ? language === 'en'
                    ? 'Finish ▶'
                    : 'Selesai ▶'
                  : language === 'en'
                  ? 'Next ▶'
                  : 'Lanjut ▶'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
