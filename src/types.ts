export type ScreenId =
  | 'cover'
  | 'menu'
  | 'goals'
  | 'vocabulary'
  | 'kingdom'
  | 'reading'
  | 'games'
  | 'passport';

export type Language = 'en' | 'id';

export type AnimalGroupId = 'mammals' | 'birds' | 'fish' | 'amphibians' | 'reptiles';

export interface FlashcardWord {
  id: string;
  word: string;
  indonesian: string;
  emoji: string;
  group: AnimalGroupId;
  exampleEn: string;
  exampleId: string;
}

export interface AnimalGroupInfo {
  id: AnimalGroupId;
  name: string;
  nameId: string;
  emoji: string;
  color: string;
  shadowColor: string;
  badgeBg: string;
  description: string;
  descriptionId: string;
  facts: {
    titleEn: string;
    titleId: string;
    detailEn: string;
    detailId: string;
    icon: string;
  }[];
  examples: { word: string; emoji: string; indonesian: string }[];
  tableSummary: {
    bodyCovering: string;
    bodyCoveringId: string;
    breathing: string;
    breathingId: string;
    reproduction: string;
    reproductionId: string;
    habitat: string;
    habitatId: string;
  };
}

export interface PastVerbInfo {
  past: string;
  base: string;
  indonesian: string;
  example: string;
}

export interface StoryPage {
  pageNumber: 1 | 2;
  titleEn: string;
  titleId: string;
  sceneEmojis: { emoji: string; label: string; animation?: string }[];
  sceneCaptionEn: string;
  sceneCaptionId: string;
  text: string;
}

export interface RiddleQuestion {
  id: string;
  riddleEn: string;
  riddleId: string;
  hintEn: string;
  hintId: string;
  group: AnimalGroupId;
  correctWord: string;
  correctEmoji: string;
  options: { word: string; emoji: string; indonesian: string }[];
  explanationEn: string;
  explanationId: string;
}

export interface StoryQuizQuestion {
  id: string;
  questionEn: string;
  questionId: string;
  options: { id: string; textEn: string; textId: string }[];
  correctId: string;
  explanationEn: string;
  explanationId: string;
}

export interface FillBlankItem {
  id: string;
  sentenceBefore: string;
  sentenceAfter: string;
  baseVerb: string;
  correctPast: string;
  choices: string[];
  indonesianHint: string;
  explanationEn: string;
  explanationId: string;
}

export interface GameScores {
  sortAnimals: number;
  whoAmI: number;
  storyQuiz: number;
  completeStory: number;
}

export interface AppProgress {
  studentName: string;
  stars: number;
  soundEnabled: boolean;
  language: Language;
  completedSections: {
    goals: boolean;
    vocabulary: boolean;
    kingdom: boolean;
    reading: boolean;
    games: boolean;
  };
  practicedWords: string[];
  gameScores: GameScores;
  selfAssessment: [number, number, number];
}
