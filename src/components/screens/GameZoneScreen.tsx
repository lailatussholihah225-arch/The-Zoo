import React, { useState } from 'react';
import { AppProgress, GameScores, Language } from '../../types';
import { playSfx } from '../../utils/sound';
import { CompleteStoryGame } from '../games/CompleteStoryGame';
import { SortAnimalsGame } from '../games/SortAnimalsGame';
import { StoryQuizGame } from '../games/StoryQuizGame';
import { WhoAmIGame } from '../games/WhoAmIGame';

type ActiveGame = 'hub' | 'sort' | 'riddles' | 'quiz' | 'fill';

interface GameZoneScreenProps {
  progress: AppProgress;
  language: Language;
  soundEnabled: boolean;
  onAddStars: (amount: number) => void;
  onSpendStar: () => boolean;
  onConfetti: () => void;
  onSaveGameScore: (gameKey: keyof GameScores, score: number) => void;
  onGoToPassport: () => void;
}

export const GameZoneScreen: React.FC<GameZoneScreenProps> = ({
  progress,
  language,
  soundEnabled,
  onAddStars,
  onSpendStar,
  onConfetti,
  onSaveGameScore,
  onGoToPassport,
}) => {
  const [activeGame, setActiveGame] = useState<ActiveGame>('hub');

  const gamesList: {
    id: Exclude<ActiveGame, 'hub'>;
    scoreKey: keyof GameScores;
    maxScore: number;
    emoji: string;
    titleEn: string;
    titleId: string;
    descEn: string;
    descId: string;
    color: string;
    shadow: string;
  }[] = [
    {
      id: 'sort',
      scoreKey: 'sortAnimals',
      maxScore: 10,
      emoji: '🧺',
      titleEn: 'Sort the Animals',
      titleId: 'Kelompokkan Hewan',
      descEn: 'Drag 10 animals into 5 habitat baskets before time runs out!',
      descId: 'Seret 10 hewan ke 5 keranjang kelompok hewan!',
      color: '#2ECC71',
      shadow: '#1E8449',
    },
    {
      id: 'riddles',
      scoreKey: 'whoAmI',
      maxScore: 6,
      emoji: '🕵️',
      titleEn: 'Who Am I?',
      titleId: 'Siapakah Aku?',
      descEn: 'Solve 6 animal riddles across all 5 groups. Use hints if stuck!',
      descId: 'Pecahkan 6 teka-teki hewan dari semua kelompok!',
      color: '#FF6B81',
      shadow: '#BE185D',
    },
    {
      id: 'quiz',
      scoreKey: 'storyQuiz',
      maxScore: 5,
      emoji: '📖',
      titleEn: 'Story Quiz',
      titleId: 'Kuis Cerita',
      descEn: 'Answer 5 questions about "My Trip to the Zoo".',
      descId: 'Jawab 5 pertanyaan tentang cerita "My Trip to the Zoo".',
      color: '#4FC3F7',
      shadow: '#0284C7',
    },
    {
      id: 'fill',
      scoreKey: 'completeStory',
      maxScore: 6,
      emoji: '✍️',
      titleEn: 'Complete the Story',
      titleId: 'Lengkapi Cerita',
      descEn: 'Pick the right past-tense verbs (went, saw, ate, took, fed, visited).',
      descId: 'Pilih kata kerja lampau (past tense) yang tepat!',
      color: '#FF8A3D',
      shadow: '#C25912',
    },
  ];

  if (activeGame !== 'hub') {
    return (
      <section className="max-w-6xl mx-auto px-4 py-5 pb-12">
        <div className="mb-4">
          <button
            type="button"
            onClick={() => {
              playSfx('click', soundEnabled);
              setActiveGame('hub');
            }}
            className="btn-3d h-12 px-5 rounded-2xl bg-white text-slate-800 font-heading font-bold text-base flex items-center gap-2"
            style={{ '--btn-shadow': '#CBD5E1' } as React.CSSProperties}
          >
            <span>⬅</span>
            <span>{language === 'en' ? 'Back to Game Zone' : 'Kembali ke Zona Game'}</span>
          </button>
        </div>

        {activeGame === 'sort' && (
          <SortAnimalsGame
            language={language}
            soundEnabled={soundEnabled}
            onAddStars={onAddStars}
            onConfetti={onConfetti}
            onCompleteGame={(s) => onSaveGameScore('sortAnimals', s)}
            onBackToHub={() => setActiveGame('hub')}
          />
        )}

        {activeGame === 'riddles' && (
          <WhoAmIGame
            language={language}
            soundEnabled={soundEnabled}
            stars={progress.stars}
            onAddStars={onAddStars}
            onSpendStar={onSpendStar}
            onConfetti={onConfetti}
            onCompleteGame={(s) => onSaveGameScore('whoAmI', s)}
            onBackToHub={() => setActiveGame('hub')}
          />
        )}

        {activeGame === 'quiz' && (
          <StoryQuizGame
            language={language}
            soundEnabled={soundEnabled}
            onAddStars={onAddStars}
            onConfetti={onConfetti}
            onCompleteGame={(s) => onSaveGameScore('storyQuiz', s)}
            onBackToHub={() => setActiveGame('hub')}
          />
        )}

        {activeGame === 'fill' && (
          <CompleteStoryGame
            language={language}
            soundEnabled={soundEnabled}
            onAddStars={onAddStars}
            onConfetti={onConfetti}
            onCompleteGame={(s) => onSaveGameScore('completeStory', s)}
            onBackToHub={() => setActiveGame('hub')}
          />
        )}
      </section>
    );
  }

  return (
    <section className="max-w-5xl mx-auto px-4 py-5 pb-12">
      <div className="text-center mb-6">
        <span className="emoji-3d text-6xl mb-2 animate-bounce-gentle">🎮</span>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900">
          {language === 'en' ? 'Zoo Game Zone' : 'Zona Permainan Kebun Binatang'}
        </h2>
        <p className="text-slate-700 font-bold text-base sm:text-lg mt-1">
          {language === 'en'
            ? 'Play all 4 mini-games to earn stars and unlock your Game Champion badge!'
            : 'Mainkan 4 game seru untuk mengumpulkan bintang dan lencana Juara!'}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {gamesList.map((g) => {
          const best = progress.gameScores[g.scoreKey];
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                playSfx('click', soundEnabled);
                setActiveGame(g.id);
              }}
              className="card-3d rounded-[2rem] p-6 text-left flex flex-col justify-between gap-4 transition-transform hover:-translate-y-1.5 focus-visible:outline-4 focus-visible:outline-amber-400"
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-20 h-20 rounded-3xl flex items-center justify-center shrink-0 border-4 border-white shadow-md"
                  style={{ backgroundColor: g.color }}
                >
                  <span className="emoji-3d text-5xl">{g.emoji}</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold text-slate-900">
                    {language === 'en' ? g.titleEn : g.titleId}
                  </h3>
                  <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
                    {language === 'en' ? g.descEn : g.descId}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-slate-200">
                <span className="font-heading font-bold text-sm text-slate-600 tabular-nums">
                  {language === 'en' ? 'Best Score:' : 'Skor Terbaik:'} {best} / {g.maxScore}
                </span>
                <span
                  className="btn-3d px-5 py-2.5 rounded-2xl text-white font-heading font-bold text-base"
                  style={
                    {
                      backgroundColor: g.color,
                      '--btn-shadow': g.shadow,
                    } as React.CSSProperties
                  }
                >
                  {language === 'en' ? 'PLAY ▶' : 'MAIN ▶'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={onGoToPassport}
          className="btn-3d px-8 py-4 rounded-3xl bg-[#FFC93C] text-slate-900 font-heading text-xl sm:text-2xl font-bold flex items-center gap-3"
          style={{ '--btn-shadow': '#D97706' } as React.CSSProperties}
        >
          <span className="emoji-3d text-3xl">🛂</span>
          <span>{language === 'en' ? 'See My Zoo Passport ▶' : 'Lihat Paspor Saya ▶'}</span>
        </button>
      </div>
    </section>
  );
};
