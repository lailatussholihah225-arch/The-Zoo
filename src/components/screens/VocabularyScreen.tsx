import React, { useMemo, useState } from 'react';
import { ANIMAL_GROUPS, VOCABULARY_WORDS } from '../../data/zooData';
import { AnimalGroupId, FlashcardWord, Language } from '../../types';
import { playSfx, speakText } from '../../utils/sound';

interface VocabularyScreenProps {
  language: Language;
  soundEnabled: boolean;
  practicedWords: string[];
  isCompleted: boolean;
  onWordPracticed: (wordId: string) => void;
  onCompleteSection: () => void;
  onConfetti: () => void;
}

const GROUPS_ORDER: AnimalGroupId[] = ['mammals', 'birds', 'fish', 'amphibians', 'reptiles'];

export const VocabularyScreen: React.FC<VocabularyScreenProps> = ({
  language,
  soundEnabled,
  practicedWords,
  isCompleted,
  onWordPracticed,
  onCompleteSection,
  onConfetti,
}) => {
  const [selectedGroup, setSelectedGroup] = useState<AnimalGroupId>('mammals');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});
  const [sayItWord, setSayItWord] = useState<FlashcardWord | null>(null);
  const [sayCount, setSayCount] = useState(0);

  const wordsInGroup = useMemo(
    () => VOCABULARY_WORDS.filter((w) => w.group === selectedGroup),
    [selectedGroup]
  );

  const toggleFlip = (id: string) => {
    playSfx('flip', soundEnabled);
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleListen = (e: React.MouseEvent, word: string) => {
    e.stopPropagation();
    speakText(word, 0.75);
  };

  const openSayItMode = (e: React.MouseEvent, item: FlashcardWord) => {
    e.stopPropagation();
    playSfx('click', soundEnabled);
    setSayItWord(item);
    setSayCount(0);
    speakText(item.word, 0.72);
  };

  const handleRepeatTap = () => {
    if (!sayItWord) return;
    const next = Math.min(3, sayCount + 1);
    setSayCount(next);
    if (next < 3) {
      playSfx('click', soundEnabled);
      speakText(sayItWord.word, 0.75);
    } else {
      playSfx('correct', soundEnabled);
      onWordPracticed(sayItWord.id);
      onConfetti();
    }
  };

  return (
    <section className="max-w-6xl mx-auto px-4 py-5 pb-12">
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {language === 'en' ? 'Zoo Vocabulary Flashcards' : 'Kartu Kosakata Kebun Binatang'}
        </h2>
        <p className="text-slate-700 font-bold text-sm sm:text-base mt-1">
          {language === 'en'
            ? 'Tap any card to flip! Tap 🔊 to hear the English word, or try "SAY IT!" mode.'
            : 'Ketuk kartu untuk membalik! Tekan 🔊 untuk mendengar suara, atau coba mode "SAY IT!".'}
        </p>
      </div>

      {/* Habitat Filter Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-6">
        {GROUPS_ORDER.map((groupId) => {
          const info = ANIMAL_GROUPS[groupId];
          const active = selectedGroup === groupId;
          return (
            <button
              key={groupId}
              type="button"
              onClick={() => {
                playSfx('click', soundEnabled);
                setSelectedGroup(groupId);
              }}
              className={`btn-3d h-12 px-4 sm:px-5 rounded-2xl font-heading font-bold text-base sm:text-lg flex items-center gap-2 whitespace-nowrap shrink-0 focus-visible:outline-4 focus-visible:outline-amber-400 ${
                active ? 'text-white scale-105' : 'bg-white text-slate-800'
              }`}
              style={
                {
                  backgroundColor: active ? info.color : '#FFFFFF',
                  '--btn-shadow': active ? info.shadowColor : '#CBD5E1',
                } as React.CSSProperties
              }
            >
              <span aria-hidden="true">{info.emoji}</span>
              <span>{language === 'en' ? info.name : `${info.name} (${info.nameId})`}</span>
            </button>
          );
        })}
      </div>

      {/* Flashcards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
        {wordsInGroup.map((item) => {
          const isFlipped = !!flippedIds[item.id];
          const practiced = practicedWords.includes(item.id);
          const groupInfo = ANIMAL_GROUPS[item.group];

          return (
            <div key={item.id} className="perspective-1000 h-72 sm:h-76">
              <div
                onClick={() => toggleFlip(item.id)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleFlip(item.id);
                  }
                }}
                aria-label={`${item.word} flashcard. Press to flip.`}
                className={`flip-inner cursor-pointer rounded-[2rem] focus-visible:outline-4 focus-visible:outline-amber-400 ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                {/* FRONT */}
                <div className="flip-face card-3d rounded-[2rem] p-5 flex flex-col items-center justify-between">
                  <div className="w-full flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-500">
                      {practiced ? '⭐ Practiced' : language === 'en' ? 'Tap card to flip' : 'Ketuk untuk balik'}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleListen(e, item.word)}
                      aria-label={`Listen to ${item.word}`}
                      className="btn-3d w-12 h-12 rounded-full bg-[#4FC3F7] text-white text-xl flex items-center justify-center"
                      style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
                    >
                      🔊
                    </button>
                  </div>

                  <div className="flex flex-col items-center my-1">
                    <span className="emoji-3d text-7xl sm:text-8xl leading-none mb-3">
                      {item.emoji}
                    </span>
                    <h3 className="font-heading text-3xl font-bold text-slate-900 capitalize">
                      {item.word}
                    </h3>
                  </div>

                  <div className="w-full flex justify-center">
                    <button
                      type="button"
                      onClick={(e) => openSayItMode(e, item)}
                      className="btn-3d h-12 px-5 rounded-2xl bg-[#FF8A3D] text-white font-heading font-bold text-base flex items-center gap-2"
                      style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
                    >
                      <span>🎙️</span>
                      <span>SAY IT!</span>
                    </button>
                  </div>
                </div>

                {/* BACK */}
                <div
                  className="flip-face flip-back rounded-[2rem] p-5 flex flex-col justify-between border-4 border-white shadow-[0_8px_0_rgba(148,163,184,0.5),0_16px_28px_rgba(15,23,42,0.12)]"
                  style={{ backgroundColor: groupInfo.badgeBg }}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-heading font-bold text-sm text-slate-600 capitalize">
                      {item.word}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => handleListen(e, item.exampleEn)}
                      aria-label={`Listen to example sentence for ${item.word}`}
                      className="btn-3d w-12 h-12 rounded-full bg-[#2ECC71] text-white text-xl flex items-center justify-center"
                      style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
                    >
                      🔊
                    </button>
                  </div>

                  <div className="text-center my-1">
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Indonesian Meaning
                    </p>
                    <p className="font-heading text-3xl font-bold text-slate-900 mt-0.5 mb-3">
                      {item.indonesian}
                    </p>
                    <p className="text-base font-bold text-slate-800 leading-snug bg-white/80 rounded-2xl p-3">
                      “{item.exampleEn}”
                    </p>
                    {language === 'id' && (
                      <p className="text-xs font-semibold text-slate-600 mt-1.5">
                        {item.exampleId}
                      </p>
                    )}
                  </div>

                  <p className="text-center text-xs font-bold text-slate-500">
                    {language === 'en' ? 'Tap card to flip back' : 'Ketuk untuk kembali'}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Section Completion Footer */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <div className="text-sm sm:text-base font-bold text-slate-700 bg-white/80 rounded-2xl px-4 py-2.5 border border-slate-200">
          {language === 'en'
            ? `Words practiced in SAY IT! mode: ${practicedWords.length} / ${VOCABULARY_WORDS.length}`
            : `Kata dilatih di mode SAY IT!: ${practicedWords.length} / ${VOCABULARY_WORDS.length}`}
        </div>
        <button
          type="button"
          onClick={onCompleteSection}
          className="btn-3d px-7 py-3.5 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl font-bold flex items-center gap-2 focus-visible:outline-4 focus-visible:outline-amber-400"
          style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
        >
          <span>
            {isCompleted
              ? language === 'en'
                ? 'Vocabulary Completed ✔ · Next ▶'
                : 'Kosakata Selesai ✔ · Lanjut ▶'
              : language === 'en'
              ? 'Finish Vocabulary ✔'
              : 'Selesaikan Kosakata ✔'}
          </span>
        </button>
      </div>

      {/* SAY IT! Modal */}
      {sayItWord && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="say-it-title"
        >
          <div className="card-3d rounded-[2.25rem] p-6 sm:p-8 max-w-md w-full text-center animate-pop">
            <div className="flex items-center justify-between mb-3">
              <span className="font-heading font-bold text-lg text-[#FF8A3D]">
                🎙️ SAY IT! Mode
              </span>
              <button
                type="button"
                onClick={() => setSayItWord(null)}
                aria-label="Close"
                className="w-12 h-12 rounded-full bg-slate-100 hover:bg-slate-200 font-bold text-xl text-slate-700"
              >
                ✕
              </button>
            </div>

            <span className="emoji-3d text-8xl my-2">{sayItWord.emoji}</span>
            <h3 id="say-it-title" className="font-heading text-4xl font-bold text-slate-900 capitalize mt-1">
              {sayItWord.word}
            </h3>
            <p className="text-slate-600 font-bold text-base mt-1 mb-4">
              {sayItWord.indonesian}
            </p>

            {/* Replay Audio Button */}
            <button
              type="button"
              onClick={() => speakText(sayItWord.word, 0.72)}
              className="btn-3d h-12 px-5 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold text-base inline-flex items-center gap-2 mb-5"
              style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
            >
              <span>🔊</span>
              <span>{language === 'en' ? 'Listen Again' : 'Dengar Lagi'}</span>
            </button>

            {/* 3-Times Repeat Counter */}
            <div className="bg-[#FFFBF0] border-2 border-amber-200 rounded-3xl p-4 mb-5">
              <p className="font-bold text-slate-800 mb-3">
                {language === 'en'
                  ? 'Say the word out loud 3 times!'
                  : 'Ucapkan kata ini dengan lantang 3 kali!'}
              </p>

              <div className="flex justify-center gap-3 mb-4">
                {[1, 2, 3].map((step) => (
                  <div
                    key={step}
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-heading text-xl font-bold border-3 transition-transform ${
                      sayCount >= step
                        ? 'bg-[#2ECC71] border-white text-white scale-110 shadow-md'
                        : 'bg-white border-slate-300 text-slate-400'
                    }`}
                  >
                    {sayCount >= step ? '✔' : step}
                  </div>
                ))}
              </div>

              {sayCount < 3 ? (
                <button
                  type="button"
                  onClick={handleRepeatTap}
                  className="btn-3d w-full h-14 rounded-2xl bg-[#FF8A3D] text-white font-heading text-xl font-bold"
                  style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
                >
                  {language === 'en'
                    ? `Tap When You Say It! (${sayCount}/3)`
                    : `Ketuk Setelah Mengucapkan! (${sayCount}/3)`}
                </button>
              ) : (
                <div className="space-y-3">
                  <p className="font-heading text-2xl font-bold text-[#1E8449]">
                    AWESOME! 🎉 (+1 ⭐)
                  </p>
                  <button
                    type="button"
                    onClick={() => setSayItWord(null)}
                    className="btn-3d w-full h-12 rounded-2xl bg-[#2ECC71] text-white font-heading text-lg font-bold"
                    style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
                  >
                    {language === 'en' ? 'Done!' : 'Selesai!'}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
