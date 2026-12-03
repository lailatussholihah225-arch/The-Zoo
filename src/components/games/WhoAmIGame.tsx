import React, { useState } from 'react';
import { ANIMAL_GROUPS, WHO_AM_I_RIDDLES } from '../../data/zooData';
import { Language } from '../../types';
import { playSfx, speakText } from '../../utils/sound';

interface WhoAmIGameProps {
  language: Language;
  soundEnabled: boolean;
  stars: number;
  onAddStars: (amount: number) => void;
  onSpendStar: () => boolean;
  onConfetti: () => void;
  onCompleteGame: (score: number) => void;
  onBackToHub: () => void;
}

export const WhoAmIGame: React.FC<WhoAmIGameProps> = ({
  language,
  soundEnabled,
  stars,
  onAddStars,
  onSpendStar,
  onConfetti,
  onCompleteGame,
  onBackToHub,
}) => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [hintShown, setHintShown] = useState(false);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);

  const current = WHO_AM_I_RIDDLES[index];

  const handleUseHint = () => {
    if (hintShown || stars < 1 || isCorrect === true) return;
    const spent = onSpendStar();
    if (spent) {
      playSfx('click', soundEnabled);
      setHintShown(true);
    }
  };

  const handleChoose = (word: string) => {
    if (isCorrect === true) return;
    setSelectedWord(word);

    if (word === current.correctWord) {
      setIsCorrect(true);
      const nextScore = score + 1;
      setScore(nextScore);
      playSfx('correct', soundEnabled);
      onAddStars(2);
      onConfetti();
    } else {
      setIsCorrect(false);
      playSfx('wrong', soundEnabled);
    }
  };

  const handleNext = () => {
    playSfx('click', soundEnabled);
    if (index + 1 >= WHO_AM_I_RIDDLES.length) {
      setFinished(true);
      playSfx('win', soundEnabled);
      onCompleteGame(score);
    } else {
      setIndex((i) => i + 1);
      setHintShown(false);
      setSelectedWord(null);
      setIsCorrect(null);
    }
  };

  const handleRestart = () => {
    playSfx('click', soundEnabled);
    setIndex(0);
    setScore(0);
    setHintShown(false);
    setSelectedWord(null);
    setIsCorrect(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="card-3d rounded-[2.25rem] p-8 max-w-xl mx-auto text-center animate-pop">
        <span className="emoji-3d text-7xl mb-3">🕵️</span>
        <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
          {language === 'en' ? 'Riddle Master!' : 'Ahli Tebak Hewan!'}
        </h3>
        <p className="text-xl font-bold text-slate-700 mb-6">
          {language === 'en'
            ? `You solved ${score} out of ${WHO_AM_I_RIDDLES.length} riddles!`
            : `Kamu memecahkan ${score} dari ${WHO_AM_I_RIDDLES.length} teka-teki!`}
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
    <div className="max-w-3xl mx-auto space-y-5">
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-8">
        {/* Progress & Hint Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <span className="font-heading font-bold text-lg text-[#FF6B81]">
            ❓ {language === 'en' ? `Riddle ${index + 1} of ${WHO_AM_I_RIDDLES.length}` : `Teka-teki ${index + 1} dari ${WHO_AM_I_RIDDLES.length}`}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => speakText(current.riddleEn, 0.85)}
              aria-label="Read riddle aloud"
              className="btn-3d h-12 px-4 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold"
              style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
            >
              🔊
            </button>
            <button
              type="button"
              onClick={handleUseHint}
              disabled={hintShown || stars < 1 || isCorrect === true}
              className="btn-3d h-12 px-4 rounded-2xl bg-[#FFC93C] text-slate-900 font-heading font-bold text-sm sm:text-base"
              style={{ '--btn-shadow': '#D97706' } as React.CSSProperties}
            >
              💡 {language === 'en' ? 'HINT (-1 ⭐)' : 'PETUNJUK (-1 ⭐)'}
            </button>
          </div>
        </div>

        {/* Riddle Prompt */}
        <div className="bg-[#FFFBF0] border-3 border-amber-200 rounded-3xl p-5 sm:p-6 mb-5 text-center">
          <p className="font-heading text-xl sm:text-2xl font-bold text-slate-900 leading-relaxed">
            “{current.riddleEn}”
          </p>
          {language === 'id' && (
            <p className="text-sm sm:text-base font-bold text-slate-600 mt-2">
              {current.riddleId}
            </p>
          )}
        </div>

        {/* Hint Box */}
        {hintShown && (
          <div className="bg-amber-100 border-2 border-amber-400 rounded-2xl p-3.5 mb-5 text-center font-bold text-amber-950 animate-pop">
            💡 {language === 'en' ? current.hintEn : current.hintId} (Group: {ANIMAL_GROUPS[current.group].name})
          </div>
        )}

        {/* 3 Answer Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
          {current.options.map((opt) => {
            const pickedThis = selectedWord === opt.word;
            const rightThis = isCorrect === true && opt.word === current.correctWord;
            const wrongThis = pickedThis && isCorrect === false;

            return (
              <button
                key={opt.word}
                type="button"
                onClick={() => handleChoose(opt.word)}
                disabled={isCorrect === true}
                className={`btn-3d rounded-3xl p-4 flex flex-col items-center gap-2 min-h-[120px] border-3 ${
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
                <span className="emoji-3d text-5xl">{opt.emoji}</span>
                <span className="font-heading text-xl font-bold">{opt.word}</span>
                {language === 'id' && (
                  <span className="text-xs font-bold opacity-80">{opt.indonesian}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Feedback */}
        {isCorrect !== null && (
          <div
            className={`rounded-3xl p-4 sm:p-5 border-3 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop ${
              isCorrect
                ? 'bg-emerald-100 border-[#2ECC71] text-emerald-950'
                : 'bg-rose-100 border-[#FF6B81] text-rose-950'
            }`}
          >
            <div className="flex items-center gap-3 text-left">
              <span className="emoji-3d text-4xl shrink-0">
                {isCorrect ? '🎉' : '🦉'}
              </span>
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
                    ? 'Read the clues carefully and pick another animal!'
                    : 'Baca petunjuknya lagi dengan teliti dan pilih hewan lain!'}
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
                {index + 1 >= WHO_AM_I_RIDDLES.length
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
