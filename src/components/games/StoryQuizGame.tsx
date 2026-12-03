import React, { useEffect, useState } from 'react';
import { STORY_PAGES, STORY_QUIZ_QUESTIONS } from '../../data/zooData';
import { Language } from '../../types';
import { playSfx, speakText, stopSpeaking } from '../../utils/sound';

interface StoryQuizGameProps {
  language: Language;
  soundEnabled: boolean;
  onAddStars: (amount: number) => void;
  onConfetti: () => void;
  onCompleteGame: (score: number) => void;
  onBackToHub: () => void;
}

export const StoryQuizGame: React.FC<StoryQuizGameProps> = ({
  language,
  soundEnabled,
  onAddStars,
  onConfetti,
  onCompleteGame,
  onBackToHub,
}) => {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [finished, setFinished] = useState(false);
  const [showStory, setShowStory] = useState(true);
  const [isReadingStory, setIsReadingStory] = useState(false);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const current = STORY_QUIZ_QUESTIONS[index];
  const fullStoryText = `${STORY_PAGES[0].text} ${STORY_PAGES[1].text}`;

  const handleToggleReadStory = () => {
    if (isReadingStory) {
      stopSpeaking();
      setIsReadingStory(false);
    } else {
      setIsReadingStory(true);
      speakText(fullStoryText, 0.82, () => setIsReadingStory(false));
    }
  };

  const handleSelect = (optionId: string) => {
    if (isCorrect === true) return;
    setSelectedId(optionId);
    if (optionId === current.correctId) {
      setIsCorrect(true);
      setScore((s) => s + 1);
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
    if (index + 1 >= STORY_QUIZ_QUESTIONS.length) {
      stopSpeaking();
      setIsReadingStory(false);
      setFinished(true);
      playSfx('win', soundEnabled);
      onCompleteGame(score);
    } else {
      setIndex((i) => i + 1);
      setSelectedId(null);
      setIsCorrect(null);
    }
  };

  const handleRestart = () => {
    playSfx('click', soundEnabled);
    setIndex(0);
    setScore(0);
    setSelectedId(null);
    setIsCorrect(null);
    setFinished(false);
  };

  if (finished) {
    return (
      <div className="card-3d rounded-[2.25rem] p-8 max-w-xl mx-auto text-center animate-pop">
        <span className="emoji-3d text-7xl mb-3">📖</span>
        <h3 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900 mb-2">
          {language === 'en' ? 'Story Quiz Complete!' : 'Kuis Cerita Selesai!'}
        </h3>
        <p className="text-xl font-bold text-slate-700 mb-6">
          {language === 'en'
            ? `Score: ${score} / ${STORY_QUIZ_QUESTIONS.length} questions!`
            : `Skor: ${score} / ${STORY_QUIZ_QUESTIONS.length} pertanyaan!`}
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
    <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      {/* Story Reading Reference Panel */}
      <div className="lg:col-span-6 card-3d rounded-[2.25rem] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900 flex items-center gap-2">
            <span>📖</span>
            <span>{language === 'en' ? 'My Trip to the Zoo' : 'Teks: My Trip to the Zoo'}</span>
          </h3>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleReadStory}
              className={`btn-3d h-11 px-3.5 rounded-2xl text-white font-heading font-bold text-sm ${
                isReadingStory ? 'bg-[#FF6B81]' : 'bg-[#2ECC71]'
              }`}
              style={{ '--btn-shadow': isReadingStory ? '#BE185D' : '#1E8449' } as React.CSSProperties}
            >
              {isReadingStory ? '⏹ Stop' : '🔊 Read'}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click', soundEnabled);
                setShowStory((s) => !s);
              }}
              className="lg:hidden btn-3d h-11 px-3.5 rounded-2xl bg-slate-100 text-slate-800 font-heading font-bold text-sm"
              style={{ '--btn-shadow': '#CBD5E1' } as React.CSSProperties}
            >
              {showStory
                ? language === 'en'
                  ? 'Hide'
                  : 'Sembunyikan'
                : language === 'en'
                ? 'Show'
                : 'Tampilkan'}
            </button>
          </div>
        </div>

        <div className={`${showStory ? 'block' : 'hidden lg:block'} space-y-3`}>
          {STORY_PAGES.map((page) => (
            <div
              key={page.pageNumber}
              className="bg-[#FFFBF0] border-2 border-amber-200 rounded-2xl p-4"
            >
              <p className="font-heading font-bold text-xs text-[#FF8A3D] uppercase tracking-wide mb-1">
                {language === 'en'
                  ? `Part ${page.pageNumber}: ${page.titleEn}`
                  : `Bagian ${page.pageNumber}: ${page.titleId}`}
              </p>
              <p className="text-base sm:text-lg leading-relaxed font-semibold text-slate-800">
                {page.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Quiz Card */}
      <div className="lg:col-span-6 card-3d rounded-[2.25rem] p-6 sm:p-7">
        <div className="flex items-center justify-between gap-3 mb-4">
          <span className="font-heading font-bold text-lg text-[#4FC3F7]">
            📝 {language === 'en' ? `Question ${index + 1} of ${STORY_QUIZ_QUESTIONS.length}` : `Pertanyaan ${index + 1} dari ${STORY_QUIZ_QUESTIONS.length}`}
          </span>
          <button
            type="button"
            onClick={() => speakText(current.questionEn, 0.85)}
            aria-label="Read question aloud"
            className="btn-3d h-12 px-4 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold"
            style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
          >
            🔊
          </button>
        </div>

        <div className="bg-[#FFFBF0] border-3 border-sky-200 rounded-3xl p-5 mb-5">
          <h3 className="font-heading text-xl sm:text-2xl font-bold text-slate-900">
            {current.questionEn}
          </h3>
          {language === 'id' && (
            <p className="text-sm sm:text-base font-bold text-slate-600 mt-1.5">
              {current.questionId}
            </p>
          )}
        </div>

        <div className="space-y-3 mb-5">
          {current.options.map((opt, idx) => {
            const picked = selectedId === opt.id;
            const rightThis = isCorrect === true && opt.id === current.correctId;
            const wrongThis = picked && isCorrect === false;
            const letter = ['A', 'B', 'C'][idx];

            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => handleSelect(opt.id)}
                disabled={isCorrect === true}
                className={`btn-3d w-full min-h-[60px] rounded-2xl px-5 py-3.5 border-3 text-left flex items-center gap-4 ${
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
                <span
                  className={`w-10 h-10 rounded-xl font-heading font-bold flex items-center justify-center shrink-0 ${
                    rightThis || wrongThis ? 'bg-white/25 text-white' : 'bg-sky-100 text-sky-900'
                  }`}
                >
                  {letter}
                </span>
                <div>
                  <p className="font-heading font-bold text-lg sm:text-xl leading-snug">
                    {opt.textEn}
                  </p>
                  {language === 'id' && (
                    <p className="text-xs sm:text-sm font-bold opacity-80">{opt.textId}</p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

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
                    ? 'Remember what happened in "My Trip to the Zoo" and try another choice!'
                    : 'Ingat kembali isi cerita "My Trip to the Zoo" dan coba pilih jawaban lain!'}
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
                {index + 1 >= STORY_QUIZ_QUESTIONS.length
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
