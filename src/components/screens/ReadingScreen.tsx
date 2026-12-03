import React, { useEffect, useMemo, useRef, useState } from 'react';
import { PAST_VERBS_MAP, STORY_PAGES, TEXT_STRUCTURE_BLOCKS } from '../../data/zooData';
import { Language, PastVerbInfo } from '../../types';
import { playSfx, speakText, stopSpeaking } from '../../utils/sound';

interface ReadingScreenProps {
  language: Language;
  soundEnabled: boolean;
  isCompleted: boolean;
  onCompleteSection: () => void;
}

type ReadingTab = 'page1' | 'page2' | 'structure';

export const ReadingScreen: React.FC<ReadingScreenProps> = ({
  language,
  soundEnabled,
  isCompleted,
  onCompleteSection,
}) => {
  const [activeTab, setActiveTab] = useState<ReadingTab>('page1');
  const [isReading, setIsReading] = useState(false);
  const [activeWordIndex, setActiveWordIndex] = useState<number>(-1);
  const [selectedVerb, setSelectedVerb] = useState<PastVerbInfo | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentPage = useMemo(() => {
    if (activeTab === 'page1') return STORY_PAGES[0];
    if (activeTab === 'page2') return STORY_PAGES[1];
    return null;
  }, [activeTab]);

  const tokens = useMemo(() => {
    if (!currentPage) return [];
    return currentPage.text.split(' ').map((raw, idx) => {
      const cleaned = raw.toLowerCase().replace(/[^a-z]/g, '');
      const verbInfo = PAST_VERBS_MAP[cleaned] || null;
      return { raw, idx, verbInfo };
    });
  }, [currentPage]);

  const clearReadingState = () => {
    if (timerRef.current) {
      globalThis.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    stopSpeaking();
    setIsReading(false);
    setActiveWordIndex(-1);
  };

  useEffect(() => {
    return () => {
      clearReadingState();
    };
  }, []);

  const handleTabChange = (tab: ReadingTab) => {
    playSfx('click', soundEnabled);
    clearReadingState();
    setActiveTab(tab);
  };

  const handleReadAloud = () => {
    if (!currentPage) return;
    if (isReading) {
      clearReadingState();
      return;
    }

    setIsReading(true);
    setActiveWordIndex(0);

    const wordsList = tokens;
    let currentIndex = 0;

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(currentPage.text);
      utter.lang = 'en-US';
      utter.rate = 0.82;

      const voices = window.speechSynthesis.getVoices();
      const enUs =
        voices.find((v) => v.lang === 'en-US' && v.localService) ||
        voices.find((v) => v.lang.startsWith('en-US')) ||
        voices.find((v) => v.lang.startsWith('en'));
      if (enUs) utter.voice = enUs;

      let boundaryFired = false;

      // Map character indices to token indices for accurate boundary sync
      const charStarts: number[] = [];
      let cursor = 0;
      wordsList.forEach((tok) => {
        charStarts.push(cursor);
        cursor += tok.raw.length + 1;
      });

      utter.onboundary = (event) => {
        if (event.name === 'word') {
          boundaryFired = true;
          const charIdx = event.charIndex;
          let matched = 0;
          for (let i = 0; i < charStarts.length; i++) {
            if (charStarts[i] <= charIdx) matched = i;
            else break;
          }
          setActiveWordIndex(matched);
        }
      };

      // Fallback progression timer if browser speechSynthesis omits onboundary
      timerRef.current = globalThis.setInterval(() => {
        if (boundaryFired) return;
        currentIndex += 1;
        if (currentIndex < wordsList.length) {
          setActiveWordIndex(currentIndex);
        }
      }, 420);

      utter.onend = () => {
        clearReadingState();
      };
      utter.onerror = () => {
        clearReadingState();
      };

      window.speechSynthesis.speak(utter);
    } else {
      // Offline fallback highlighting without TTS
      timerRef.current = globalThis.setInterval(() => {
        currentIndex += 1;
        if (currentIndex >= wordsList.length) {
          clearReadingState();
        } else {
          setActiveWordIndex(currentIndex);
        }
      }, 420);
    }
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-5 pb-12">
      <div className="text-center mb-5">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {language === 'en' ? 'Reading: My Trip to the Zoo' : 'Membaca: Perjalananku ke Kebun Binatang'}
        </h2>
        <p className="text-slate-700 font-bold text-sm sm:text-base mt-1">
          {language === 'en'
            ? 'Tap any orange past-tense verb to see its base form! Explore all 3 parts.'
            : 'Ketuk kata kerja lampau berwarna oranye untuk melihat bentuk dasarnya!'}
        </p>
      </div>

      {/* Page Switcher */}
      <div className="flex flex-wrap justify-center gap-3 mb-6">
        <button
          type="button"
          onClick={() => handleTabChange('page1')}
          className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base ${
            activeTab === 'page1' ? 'bg-[#FF8A3D] text-white' : 'bg-white text-slate-800'
          }`}
          style={{ '--btn-shadow': activeTab === 'page1' ? '#C25912' : '#CBD5E1' } as React.CSSProperties}
        >
          📖 {language === 'en' ? 'Page 1: Savanna' : 'Halaman 1: Sabana'}
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('page2')}
          className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base ${
            activeTab === 'page2' ? 'bg-[#FF8A3D] text-white' : 'bg-white text-slate-800'
          }`}
          style={{ '--btn-shadow': activeTab === 'page2' ? '#C25912' : '#CBD5E1' } as React.CSSProperties}
        >
          🦜 {language === 'en' ? 'Page 2: Bird & Reptile' : 'Halaman 2: Burung & Reptil'}
        </button>

        <button
          type="button"
          onClick={() => handleTabChange('structure')}
          className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base ${
            activeTab === 'structure' ? 'bg-[#4FC3F7] text-white' : 'bg-white text-slate-800'
          }`}
          style={{ '--btn-shadow': activeTab === 'structure' ? '#0284C7' : '#CBD5E1' } as React.CSSProperties}
        >
          🧱 {language === 'en' ? 'Text Structure' : 'Struktur Teks'}
        </button>
      </div>

      {currentPage ? (
        <div className="card-3d rounded-[2.25rem] p-5 sm:p-8 mb-7 animate-pop">
          {/* Story Scene Illustration made of Cartoon Emojis */}
          <div
            className="rounded-3xl p-5 mb-6 border-3 border-emerald-200 text-center"
            style={{
              background: 'linear-gradient(135deg, #E0F7FA 0%, #DCFCE7 55%, #FEF9C3 100%)',
            }}
          >
            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-7 mb-2">
              {currentPage.sceneEmojis.map((item, idx) => (
                <span
                  key={idx}
                  title={item.label}
                  className={`emoji-3d text-5xl sm:text-6xl ${item.animation || ''}`}
                >
                  {item.emoji}
                </span>
              ))}
            </div>
            <p className="text-xs sm:text-sm font-bold text-emerald-900">
              {language === 'en' ? currentPage.sceneCaptionEn : currentPage.sceneCaptionId}
            </p>
          </div>

          {/* Read Aloud Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h3 className="font-heading text-2xl font-bold text-slate-900">
              {language === 'en' ? currentPage.titleEn : `${currentPage.titleEn} (${currentPage.titleId})`}
            </h3>

            <button
              type="button"
              onClick={handleReadAloud}
              className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base flex items-center gap-2 text-white ${
                isReading ? 'bg-[#FF6B81]' : 'bg-[#2ECC71]'
              }`}
              style={{ '--btn-shadow': isReading ? '#BE185D' : '#1E8449' } as React.CSSProperties}
            >
              <span>{isReading ? '⏹' : '🔊'}</span>
              <span>
                {isReading
                  ? language === 'en'
                    ? 'Stop Reading'
                    : 'Berhenti'
                  : language === 'en'
                  ? 'Read Aloud'
                  : 'Bacakan Cerita'}
              </span>
            </button>
          </div>

          {/* Story Paragraph with Word Highlighting & Tappable Past-Tense Verbs */}
          <p className="text-xl sm:text-2xl leading-[2.1] font-semibold text-slate-800 bg-[#FFFBF0] rounded-3xl p-5 sm:p-7 border-2 border-amber-200">
            {tokens.map((tok) => {
              const isSpoken = tok.idx === activeWordIndex;
              if (tok.verbInfo) {
                return (
                  <React.Fragment key={tok.idx}>
                    <button
                      type="button"
                      onClick={() => {
                        playSfx('click', soundEnabled);
                        setSelectedVerb(tok.verbInfo);
                        speakText(`${tok.verbInfo!.past}, from ${tok.verbInfo!.base}`, 0.8);
                      }}
                      className={`inline-block px-2 py-0.5 mx-0.5 rounded-xl font-heading font-bold border-b-3 transition-transform focus-visible:outline-4 focus-visible:outline-amber-400 ${
                        isSpoken
                          ? 'bg-[#FFC93C] text-slate-900 border-amber-700 scale-110 shadow-md'
                          : 'bg-[#FFF3E0] text-[#C25912] border-[#FF8A3D] hover:bg-[#FFE0B2] hover:-translate-y-0.5'
                      }`}
                    >
                      {tok.raw}
                    </button>{' '}
                  </React.Fragment>
                );
              }

              return (
                <React.Fragment key={tok.idx}>
                  <span
                    className={`inline-block rounded-lg px-0.5 transition-colors ${
                      isSpoken ? 'bg-[#FFC93C] text-slate-900 font-bold px-1.5' : ''
                    }`}
                  >
                    {tok.raw}
                  </span>{' '}
                </React.Fragment>
              );
            })}
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-bold text-slate-600">
              💡{' '}
              {language === 'en'
                ? 'Orange words are past-tense verbs! Tap one to inspect.'
                : 'Kata berwarna oranye adalah kata kerja lampau (past tense). Ketuk untuk melihat bentuk dasarnya!'}
            </span>

            {activeTab === 'page1' ? (
              <button
                type="button"
                onClick={() => handleTabChange('page2')}
                className="btn-3d h-12 px-5 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold"
                style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
              >
                {language === 'en' ? 'Next: Page 2 ▶' : 'Lanjut: Halaman 2 ▶'}
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleTabChange('structure')}
                className="btn-3d h-12 px-5 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold"
                style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
              >
                {language === 'en' ? 'See Text Structure ▶' : 'Lihat Struktur Teks ▶'}
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Text Structure Toy-Block Cards */
        <div className="space-y-6 mb-7 animate-pop">
          <div className="text-center">
            <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
              {language === 'en'
                ? 'Recount Text Building Blocks'
                : 'Blok Struktur Teks Recount'}
            </h3>
            <p className="text-slate-700 font-bold text-sm sm:text-base mt-1">
              {language === 'en'
                ? 'A recount text retells past experiences in 3 colorful steps:'
                : 'Teks recount menceritakan pengalaman lampau dalam 3 bagian:'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {TEXT_STRUCTURE_BLOCKS.map((block, idx) => (
              <div
                key={block.id}
                className="rounded-[2rem] p-5 border-4 border-white shadow-[0_8px_0_rgba(148,163,184,0.45),0_16px_28px_rgba(15,23,42,0.12)] flex flex-col justify-between"
                style={{ backgroundColor: block.bgSoft }}
              >
                <div>
                  <div
                    className="rounded-2xl px-4 py-3 text-white font-heading mb-4 shadow-sm"
                    style={{ backgroundColor: block.color }}
                  >
                    <p className="text-xs font-bold opacity-90">Block {idx + 1}</p>
                    <h4 className="text-2xl font-bold">
                      {language === 'en' ? block.title : `${block.title} (${block.titleId})`}
                    </h4>
                    <p className="text-xs font-bold mt-0.5">
                      {language === 'en' ? block.badge : block.badgeId}
                    </p>
                  </div>

                  <p className="text-slate-800 font-bold text-sm sm:text-base mb-3">
                    {language === 'en' ? block.descriptionEn : block.descriptionId}
                  </p>

                  <div className="bg-white/90 rounded-2xl p-3.5 border border-slate-200 mb-3">
                    <p className="text-xs font-bold text-slate-500 mb-1">
                      {language === 'en' ? 'Example from Story:' : 'Contoh dari Cerita:'}
                    </p>
                    <p className="text-sm font-bold text-slate-900 italic">
                      {block.exampleFromText}
                    </p>
                  </div>
                </div>

                <ul className="space-y-1 text-xs sm:text-sm font-bold text-slate-700">
                  {block.highlights.map((h, i) => (
                    <li key={i}>• {h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Completion Button */}
      <div className="flex justify-center">
        <button
          type="button"
          onClick={onCompleteSection}
          className="btn-3d px-8 py-4 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl font-bold flex items-center gap-2 focus-visible:outline-4 focus-visible:outline-amber-400"
          style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
        >
          <span>
            {isCompleted
              ? language === 'en'
                ? 'Reading Completed ✔ · Play Games ▶'
                : 'Membaca Selesai ✔ · Main Game ▶'
              : language === 'en'
              ? 'Finish Reading & Go to Games ✔'
              : 'Selesaikan Membaca & Lanjut ke Game ✔'}
          </span>
        </button>
      </div>

      {/* Past-Tense Verb Popup */}
      {selectedVerb && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedVerb(null)}
        >
          <div
            className="card-3d rounded-[2rem] p-6 sm:p-7 max-w-sm w-full text-center animate-pop"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-heading font-bold text-sm text-[#FF8A3D] mb-2">
              {language === 'en' ? 'Past-Tense Verb Detective' : 'Detektif Kata Kerja Lampau'}
            </p>
            <div className="bg-[#FFF3E0] border-2 border-[#FF8A3D] rounded-3xl p-4 mb-4">
              <div className="flex items-center justify-center gap-3 font-heading text-3xl font-bold">
                <span className="text-[#C25912]">{selectedVerb.past}</span>
                <span className="text-slate-400">→</span>
                <span className="text-[#1E8449]">{selectedVerb.base}</span>
              </div>
              <p className="text-sm font-bold text-slate-600 mt-1">
                (Past Tense → Base Form)
              </p>
            </div>

            <p className="font-bold text-lg text-slate-900 mb-1">
              {language === 'en' ? 'Meaning:' : 'Arti:'} {selectedVerb.indonesian}
            </p>
            <p className="text-sm font-semibold text-slate-600 mb-5">{selectedVerb.example}</p>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => speakText(`${selectedVerb.base}. ${selectedVerb.past}.`, 0.78)}
                className="btn-3d flex-1 h-12 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold"
                style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
              >
                🔊 Listen
              </button>
              <button
                type="button"
                onClick={() => setSelectedVerb(null)}
                className="btn-3d flex-1 h-12 rounded-2xl bg-[#2ECC71] text-white font-heading font-bold"
                style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
              >
                OK ✔
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
