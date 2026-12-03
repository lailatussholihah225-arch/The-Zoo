import { useEffect, useMemo, useState } from 'react';
import { ConfettiBurst } from './components/ConfettiBurst';
import { TeacherModal } from './components/TeacherModal';
import { TopNav } from './components/TopNav';
import { ZooBackground } from './components/ZooBackground';
import { AnimalKingdomScreen } from './components/screens/AnimalKingdomScreen';
import { CoverScreen } from './components/screens/CoverScreen';
import { GameZoneScreen } from './components/screens/GameZoneScreen';
import { LearningGoalsScreen } from './components/screens/LearningGoalsScreen';
import { PassportScreen } from './components/screens/PassportScreen';
import { ReadingScreen } from './components/screens/ReadingScreen';
import { VocabularyScreen } from './components/screens/VocabularyScreen';
import { ZooMenuScreen } from './components/screens/ZooMenuScreen';
import { SECTION_ORDER } from './data/zooData';
import { AppProgress, GameScores, ScreenId } from './types';
import { playSfx, stopSpeaking } from './utils/sound';

const STORAGE_KEY = 'zoo_animal_kingdom_progress_v1';

const DEFAULT_PROGRESS: AppProgress = {
  studentName: '',
  stars: 0,
  soundEnabled: true,
  language: 'en',
  completedSections: {
    goals: false,
    vocabulary: false,
    kingdom: false,
    reading: false,
    games: false,
  },
  practicedWords: [],
  gameScores: {
    sortAnimals: 0,
    whoAmI: 0,
    storyQuiz: 0,
    completeStory: 0,
  },
  selfAssessment: [0, 0, 0],
};

function loadProgress(): AppProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<AppProgress>;
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      completedSections: {
        ...DEFAULT_PROGRESS.completedSections,
        ...(parsed.completedSections || {}),
      },
      gameScores: {
        ...DEFAULT_PROGRESS.gameScores,
        ...(parsed.gameScores || {}),
      },
      practicedWords: Array.isArray(parsed.practicedWords) ? parsed.practicedWords : [],
      selfAssessment: Array.isArray(parsed.selfAssessment) && parsed.selfAssessment.length === 3
        ? (parsed.selfAssessment as [number, number, number])
        : [0, 0, 0],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export default function App() {
  const [screen, setScreen] = useState<ScreenId>('cover');
  const [progress, setProgress] = useState<AppProgress>(() => loadProgress());
  const [confettiTrigger, setConfettiTrigger] = useState(0);
  const [teacherOpen, setTeacherOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage quota errors
    }
  }, [progress]);

  const progressPercent = useMemo(() => {
    const completed = Object.values(progress.completedSections).filter(Boolean).length;
    return Math.round((completed / 5) * 100);
  }, [progress.completedSections]);

  const currentIdx = SECTION_ORDER.indexOf(screen);
  const canGoBack = currentIdx > 0;
  const canGoNext = currentIdx < SECTION_ORDER.length - 1;

  const navigateTo = (target: ScreenId) => {
    stopSpeaking();
    playSfx('click', progress.soundEnabled);
    setScreen(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    if (!canGoBack) return;
    navigateTo(SECTION_ORDER[currentIdx - 1]);
  };

  const handleNext = () => {
    if (!canGoNext) return;
    navigateTo(SECTION_ORDER[currentIdx + 1]);
  };

  const handleHome = () => {
    navigateTo(screen === 'menu' ? 'cover' : 'menu');
  };

  const triggerConfetti = () => {
    setConfettiTrigger((c) => c + 1);
  };

  const addStars = (amount: number) => {
    setProgress((prev) => ({ ...prev, stars: prev.stars + amount }));
  };

  const spendStar = (): boolean => {
    if (progress.stars < 1) return false;
    setProgress((prev) => ({ ...prev, stars: Math.max(0, prev.stars - 1) }));
    return true;
  };

  const markSectionComplete = (
    key: keyof AppProgress['completedSections'],
    nextScreen: ScreenId,
    starReward = 2
  ) => {
    const alreadyDone = progress.completedSections[key];
    if (!alreadyDone) {
      playSfx('win', progress.soundEnabled);
      triggerConfetti();
      setProgress((prev) => ({
        ...prev,
        stars: prev.stars + starReward,
        completedSections: {
          ...prev.completedSections,
          [key]: true,
        },
      }));
    }
    navigateTo(nextScreen);
  };

  const handleWordPracticed = (wordId: string) => {
    setProgress((prev) => {
      if (prev.practicedWords.includes(wordId)) return prev;
      return {
        ...prev,
        stars: prev.stars + 1,
        practicedWords: [...prev.practicedWords, wordId],
      };
    });
  };

  const handleSaveGameScore = (gameKey: keyof GameScores, score: number) => {
    setProgress((prev) => ({
      ...prev,
      completedSections: {
        ...prev.completedSections,
        games: true,
      },
      gameScores: {
        ...prev.gameScores,
        [gameKey]: Math.max(prev.gameScores[gameKey], score),
      },
    }));
  };

  const handleRateGoal = (goalIdx: number, rating: number) => {
    setProgress((prev) => {
      const updated: [number, number, number] = [...prev.selfAssessment] as [
        number,
        number,
        number
      ];
      updated[goalIdx] = rating;
      return { ...prev, selfAssessment: updated };
    });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    window.localStorage.removeItem(STORAGE_KEY);
    setScreen('cover');
  };

  return (
    <div className="min-h-screen flex flex-col relative">
      <ZooBackground />
      <ConfettiBurst trigger={confettiTrigger} />

      <TopNav
        currentScreen={screen}
        stars={progress.stars}
        progressPercent={progressPercent}
        soundEnabled={progress.soundEnabled}
        language={progress.language}
        canGoBack={canGoBack}
        canGoNext={canGoNext}
        onHome={handleHome}
        onBack={handleBack}
        onNext={handleNext}
        onToggleSound={() => {
          setProgress((prev) => {
            const nextSound = !prev.soundEnabled;
            if (!nextSound) stopSpeaking();
            else playSfx('click', true);
            return { ...prev, soundEnabled: nextSound };
          });
        }}
        onToggleLanguage={() => {
          playSfx('click', progress.soundEnabled);
          setProgress((prev) => ({
            ...prev,
            language: prev.language === 'en' ? 'id' : 'en',
          }));
        }}
        onOpenTeacher={() => {
          playSfx('click', progress.soundEnabled);
          setTeacherOpen(true);
        }}
      />

      <main key={screen} className="flex-1 animate-pop">
        {screen === 'cover' && (
          <CoverScreen
            studentName={progress.studentName}
            language={progress.language}
            onNameChange={(name) =>
              setProgress((prev) => ({ ...prev, studentName: name }))
            }
            onStart={() => navigateTo('menu')}
          />
        )}

        {screen === 'menu' && (
          <ZooMenuScreen
            progress={progress}
            language={progress.language}
            onNavigate={navigateTo}
          />
        )}

        {screen === 'goals' && (
          <LearningGoalsScreen
            language={progress.language}
            isCompleted={progress.completedSections.goals}
            onCompleteAndContinue={() =>
              markSectionComplete('goals', 'vocabulary', 1)
            }
          />
        )}

        {screen === 'vocabulary' && (
          <VocabularyScreen
            language={progress.language}
            soundEnabled={progress.soundEnabled}
            practicedWords={progress.practicedWords}
            isCompleted={progress.completedSections.vocabulary}
            onWordPracticed={handleWordPracticed}
            onCompleteSection={() =>
              markSectionComplete('vocabulary', 'kingdom', 2)
            }
            onConfetti={triggerConfetti}
          />
        )}

        {screen === 'kingdom' && (
          <AnimalKingdomScreen
            language={progress.language}
            soundEnabled={progress.soundEnabled}
            isCompleted={progress.completedSections.kingdom}
            onCompleteSection={() =>
              markSectionComplete('kingdom', 'reading', 2)
            }
          />
        )}

        {screen === 'reading' && (
          <ReadingScreen
            language={progress.language}
            soundEnabled={progress.soundEnabled}
            isCompleted={progress.completedSections.reading}
            onCompleteSection={() =>
              markSectionComplete('reading', 'games', 2)
            }
          />
        )}

        {screen === 'games' && (
          <GameZoneScreen
            progress={progress}
            language={progress.language}
            soundEnabled={progress.soundEnabled}
            onAddStars={addStars}
            onSpendStar={spendStar}
            onConfetti={triggerConfetti}
            onSaveGameScore={handleSaveGameScore}
            onGoToPassport={() => navigateTo('passport')}
          />
        )}

        {screen === 'passport' && (
          <PassportScreen
            progress={progress}
            language={progress.language}
            soundEnabled={progress.soundEnabled}
            onRateGoal={handleRateGoal}
            onPlayAgain={() => navigateTo('games')}
            onBackToMenu={() => navigateTo('menu')}
          />
        )}
      </main>

      {teacherOpen && (
        <TeacherModal
          progress={progress}
          language={progress.language}
          soundEnabled={progress.soundEnabled}
          onClose={() => setTeacherOpen(false)}
          onResetProgress={handleResetProgress}
        />
      )}
    </div>
  );
}
