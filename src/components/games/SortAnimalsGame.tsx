import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ANIMAL_GROUPS, VOCABULARY_WORDS } from '../../data/zooData';
import { AnimalGroupId, FlashcardWord, Language } from '../../types';
import { playSfx } from '../../utils/sound';

interface SortAnimalsGameProps {
  language: Language;
  soundEnabled: boolean;
  onAddStars: (amount: number) => void;
  onConfetti: () => void;
  onCompleteGame: (score: number) => void;
  onBackToHub: () => void;
}

const GROUPS: AnimalGroupId[] = ['mammals', 'fish', 'birds', 'amphibians', 'reptiles'];

function pickTenRandomAnimals(): FlashcardWord[] {
  const picked: FlashcardWord[] = [];
  // Pick 2 from each of the 5 groups for balanced, fair classroom play
  GROUPS.forEach((groupId) => {
    const pool = VOCABULARY_WORDS.filter((w) => w.group === groupId);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    picked.push(...shuffled.slice(0, 2));
  });
  return picked.sort(() => Math.random() - 0.5);
}

export const SortAnimalsGame: React.FC<SortAnimalsGameProps> = ({
  language,
  soundEnabled,
  onAddStars,
  onConfetti,
  onCompleteGame,
  onBackToHub,
}) => {
  const [cards, setCards] = useState<FlashcardWord[]>(() => pickTenRandomAnimals());
  const [placements, setPlacements] = useState<Record<string, AnimalGroupId | null>>({});
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);
  const [checkedStatus, setCheckedStatus] = useState<Record<string, 'correct' | 'wrong'>>({});
  const [shakingId, setShakingId] = useState<string | null>(null);
  const [feedbackBanner, setFeedbackBanner] = useState<{
    type: 'good' | 'hint';
    message: string;
  } | null>(null);
  const [seconds, setSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // Pointer Drag State (mouse & touch)
  const [draggingCard, setDraggingCard] = useState<FlashcardWord | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [hoveredBasket, setHoveredBasket] = useState<AnimalGroupId | null>(null);
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const basketRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    if (isFinished) return;
    const timer = window.setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isFinished]);

  const unplacedCards = useMemo(
    () => cards.filter((c) => !placements[c.id]),
    [cards, placements]
  );

  const placedCount = cards.length - unplacedCards.length;

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const findBasketAtPoint = (clientX: number, clientY: number): AnimalGroupId | null => {
    for (const groupId of GROUPS) {
      const el = basketRefs.current[groupId];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        clientX >= rect.left &&
        clientX <= rect.right &&
        clientY >= rect.top &&
        clientY <= rect.bottom
      ) {
        return groupId;
      }
    }
    return null;
  };

  const assignCardToBasket = (cardId: string, basketId: AnimalGroupId) => {
    if (checkedStatus[cardId] === 'correct' || isFinished) return;
    playSfx('click', soundEnabled);
    setPlacements((prev) => ({ ...prev, [cardId]: basketId }));
    setCheckedStatus((prev) => {
      const copy = { ...prev };
      delete copy[cardId];
      return copy;
    });
    setSelectedCardId(null);
  };

  const removeCardFromBasket = (cardId: string) => {
    if (checkedStatus[cardId] === 'correct' || isFinished) return;
    playSfx('click', soundEnabled);
    setPlacements((prev) => ({ ...prev, [cardId]: null }));
    setCheckedStatus((prev) => {
      const copy = { ...prev };
      delete copy[cardId];
      return copy;
    });
  };

  const handlePointerDown = (e: React.PointerEvent, card: FlashcardWord) => {
    if (checkedStatus[card.id] === 'correct' || isFinished) return;
    e.preventDefault();
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    setDraggingCard(card);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  useEffect(() => {
    if (!draggingCard) return;

    const handleMove = (e: PointerEvent) => {
      setDragPos({ x: e.clientX, y: e.clientY });
      setHoveredBasket(findBasketAtPoint(e.clientX, e.clientY));
    };

    const handleUp = (e: PointerEvent) => {
      const targetBasket = findBasketAtPoint(e.clientX, e.clientY);
      const start = dragStartRef.current;
      const movedDist = start
        ? Math.hypot(e.clientX - start.x, e.clientY - start.y)
        : 999;

      if (targetBasket) {
        assignCardToBasket(draggingCard.id, targetBasket);
      } else if (movedDist < 10) {
        // Treat as tap-select for tap-to-place convenience
        playSfx('click', soundEnabled);
        setSelectedCardId((prev) => (prev === draggingCard.id ? null : draggingCard.id));
      }

      setDraggingCard(null);
      setHoveredBasket(null);
      dragStartRef.current = null;
    };

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('pointercancel', handleUp);

    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('pointercancel', handleUp);
    };
  }, [draggingCard, soundEnabled]);

  const handleCheckAnswers = () => {
    const nextStatus: Record<string, 'correct' | 'wrong'> = { ...checkedStatus };
    const wrongCards: FlashcardWord[] = [];
    let newlyCorrect = 0;

    cards.forEach((card) => {
      const basket = placements[card.id];
      if (!basket) return;
      if (basket === card.group) {
        if (nextStatus[card.id] !== 'correct') {
          newlyCorrect += 1;
        }
        nextStatus[card.id] = 'correct';
      } else {
        nextStatus[card.id] = 'wrong';
        wrongCards.push(card);
      }
    });

    setCheckedStatus(nextStatus);

    const totalCorrect = Object.values(nextStatus).filter((v) => v === 'correct').length;

    if (wrongCards.length > 0) {
      playSfx('wrong', soundEnabled);
      const firstWrong = wrongCards[0];
      const groupHint = ANIMAL_GROUPS[firstWrong.group];
      setShakingId(firstWrong.id);
      window.setTimeout(() => {
        setShakingId(null);
        // Move wrong cards back to tray so student can retry
        setPlacements((prev) => {
          const updated = { ...prev };
          wrongCards.forEach((wc) => {
            updated[wc.id] = null;
          });
          return updated;
        });
      }, 450);

      setFeedbackBanner({
        type: 'hint',
        message:
          language === 'en'
            ? `OOPS! TRY AGAIN 💪 Hint for ${firstWrong.word}: ${groupHint.facts[0].detailEn}`
            : `OOPS! COBA LAGI 💪 Petunjuk ${firstWrong.word}: ${groupHint.facts[0].detailId}`,
      });
    } else if (newlyCorrect > 0) {
      playSfx('correct', soundEnabled);
      onConfetti();
      setFeedbackBanner({
        type: 'good',
        message:
          language === 'en'
            ? `AWESOME! 🎉 ${totalCorrect}/10 sorted correctly!`
            : `HEBAT! 🎉 ${totalCorrect}/10 sudah benar!`,
      });
    }

    if (totalCorrect === cards.length) {
      setIsFinished(true);
      playSfx('win', soundEnabled);
      onConfetti();
      onAddStars(5);
      onCompleteGame(10);
      setFeedbackBanner({
        type: 'good',
        message:
          language === 'en'
            ? `AWESOME! 🎉 All 10 animals sorted in ${formatTime(seconds)}! (+5 ⭐)`
            : `LUAR BIASA! 🎉 Semua 10 hewan dikelompokkan dalam ${formatTime(seconds)}! (+5 ⭐)`,
      });
    }
  };

  const handleRestart = () => {
    playSfx('click', soundEnabled);
    setCards(pickTenRandomAnimals());
    setPlacements({});
    setCheckedStatus({});
    setSelectedCardId(null);
    setFeedbackBanner(null);
    setSeconds(0);
    setIsFinished(false);
  };

  return (
    <div className="space-y-5">
      {/* Game Header & Timer */}
      <div className="card-3d rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900">
            🧺 {language === 'en' ? 'Sort the Animals' : 'Kelompokkan Hewan'}
          </h3>
          <p className="text-sm font-bold text-slate-600">
            {language === 'en'
              ? 'Drag (or tap) each animal into the right habitat basket, then press CHECK!'
              : 'Seret (atau ketuk) tiap hewan ke keranjang yang tepat, lalu tekan CHECK!'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="bg-amber-100 border-2 border-[#FFC93C] rounded-2xl px-4 py-2 font-heading font-bold text-lg text-amber-950 tabular-nums">
            ⏱ {formatTime(seconds)}
          </div>
          <div className="bg-emerald-100 border-2 border-[#2ECC71] rounded-2xl px-4 py-2 font-heading font-bold text-lg text-emerald-900 tabular-nums">
            {Object.values(checkedStatus).filter((s) => s === 'correct').length}/10 ✔
          </div>
        </div>
      </div>

      {/* Feedback Banner */}
      {feedbackBanner && (
        <div
          className={`rounded-3xl p-4 border-3 flex items-center gap-3 font-bold animate-pop ${
            feedbackBanner.type === 'good'
              ? 'bg-emerald-100 border-[#2ECC71] text-emerald-950'
              : 'bg-rose-100 border-[#FF6B81] text-rose-950'
          }`}
        >
          <span className="text-3xl shrink-0">
            {feedbackBanner.type === 'good' ? '🎉' : '🦉'}
          </span>
          <p className="text-sm sm:text-base">{feedbackBanner.message}</p>
        </div>
      )}

      {/* Unplaced Animal Cards Tray */}
      {!isFinished && (
        <div className="card-3d rounded-3xl p-4 sm:p-5">
          <p className="font-heading font-bold text-sm text-slate-500 mb-3">
            {language === 'en'
              ? `Animals to Sort (${unplacedCards.length} left):`
              : `Hewan yang Perlu Dikelompokkan (sisa ${unplacedCards.length}):`}
          </p>
          {unplacedCards.length === 0 ? (
            <p className="text-center font-heading font-bold text-lg text-[#1E8449] py-3">
              {language === 'en'
                ? 'All 10 animals placed! Press CHECK below!'
                : 'Semua 10 hewan sudah masuk keranjang! Tekan CHECK di bawah!'}
            </p>
          ) : (
            <div className="flex flex-wrap justify-center gap-3">
              {unplacedCards.map((card) => {
                const isSelected = selectedCardId === card.id;
                const isBeingDragged = draggingCard?.id === card.id;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onPointerDown={(e) => handlePointerDown(e, card)}
                    style={{ touchAction: 'none', '--btn-shadow': '#CBD5E1' } as React.CSSProperties}
                    className={`btn-3d rounded-2xl px-4 py-2.5 bg-white border-3 flex items-center gap-2.5 min-h-[56px] cursor-grab active:cursor-grabbing select-none ${
                      isSelected
                        ? 'border-[#4FC3F7] ring-4 ring-[#4FC3F7]/40 -translate-y-1'
                        : 'border-slate-200'
                    } ${isBeingDragged ? 'opacity-30' : ''}`}
                  >
                    <span className="emoji-3d text-3xl">{card.emoji}</span>
                    <span className="font-heading font-bold text-base sm:text-lg text-slate-900 capitalize">
                      {card.word}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* 5 Habitat Baskets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {GROUPS.map((groupId) => {
          const info = ANIMAL_GROUPS[groupId];
          const cardsHere = cards.filter((c) => placements[c.id] === groupId);
          const isDropHovered = hoveredBasket === groupId;
          const allCorrectHere =
            cardsHere.length > 0 && cardsHere.every((c) => checkedStatus[c.id] === 'correct');

          return (
            <div
              key={groupId}
              ref={(el) => {
                basketRefs.current[groupId] = el;
              }}
              onClick={() => {
                if (selectedCardId) {
                  assignCardToBasket(selectedCardId, groupId);
                }
              }}
              className={`rounded-3xl p-4 min-h-[180px] border-4 transition-all flex flex-col ${
                isDropHovered
                  ? 'scale-[1.03] ring-4 ring-amber-300'
                  : selectedCardId
                  ? 'cursor-pointer hover:scale-[1.02]'
                  : ''
              } ${
                allCorrectHere
                  ? 'shadow-[0_0_24px_rgba(46,204,113,0.5)] border-[#2ECC71]'
                  : 'border-white shadow-[0_6px_0_rgba(148,163,184,0.4)]'
              }`}
              style={{ backgroundColor: info.badgeBg }}
            >
              <div
                className="rounded-2xl px-3 py-2 text-white font-heading font-bold text-center mb-3 flex items-center justify-center gap-2 shadow-sm"
                style={{ backgroundColor: info.color }}
              >
                <span className="text-2xl">{info.emoji}</span>
                <span className="text-base sm:text-lg">
                  {language === 'en' ? info.name : info.nameId}
                </span>
              </div>

              <div className="flex-1 flex flex-col gap-2">
                {cardsHere.length === 0 ? (
                  <p className="text-xs font-bold text-slate-500 text-center my-auto">
                    {selectedCardId
                      ? language === 'en'
                        ? 'Tap here to place!'
                        : 'Ketuk untuk taruh!'
                      : language === 'en'
                      ? 'Drop animals here'
                      : 'Taruh hewan di sini'}
                  </p>
                ) : (
                  cardsHere.map((card) => {
                    const status = checkedStatus[card.id];
                    const isShaking = shakingId === card.id;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeCardFromBasket(card.id);
                        }}
                        disabled={status === 'correct'}
                        className={`rounded-2xl px-3 py-2 bg-white border-2 flex items-center justify-between gap-2 text-left transition-all min-h-[48px] ${
                          status === 'correct'
                            ? 'border-[#2ECC71] bg-emerald-50 shadow-[0_0_12px_rgba(46,204,113,0.45)]'
                            : status === 'wrong'
                            ? 'border-[#FF6B81] bg-rose-50'
                            : 'border-slate-200 hover:border-amber-400'
                        } ${isShaking ? 'animate-shake' : ''}`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{card.emoji}</span>
                          <span className="font-heading font-bold text-sm text-slate-900 capitalize">
                            {card.word}
                          </span>
                        </div>
                        <span className="text-sm font-bold">
                          {status === 'correct' ? '✔' : '✕'}
                        </span>
                      </button>
                    );
                  })
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        {!isFinished ? (
          <button
            type="button"
            onClick={handleCheckAnswers}
            disabled={placedCount === 0}
            className="btn-3d px-8 py-4 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl font-bold"
            style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
          >
            ✔ {language === 'en' ? 'CHECK ANSWERS' : 'PERIKSA JAWABAN'} ({placedCount}/10)
          </button>
        ) : (
          <>
            <button
              type="button"
              onClick={handleRestart}
              className="btn-3d px-7 py-4 rounded-3xl bg-[#FF8A3D] text-white font-heading text-xl font-bold"
              style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
            >
              🔄 {language === 'en' ? 'Play Again' : 'Main Lagi'}
            </button>
            <button
              type="button"
              onClick={onBackToHub}
              className="btn-3d px-7 py-4 rounded-3xl bg-[#4FC3F7] text-white font-heading text-xl font-bold"
              style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
            >
              🎮 {language === 'en' ? 'More Games' : 'Game Lainnya'}
            </button>
          </>
        )}
      </div>

      {/* Floating Drag Ghost */}
      {draggingCard && (
        <div
          aria-hidden="true"
          className="fixed z-50 pointer-events-none rounded-2xl px-4 py-2.5 bg-white border-3 border-[#FFC93C] shadow-2xl flex items-center gap-2.5"
          style={{
            left: dragPos.x,
            top: dragPos.y,
            transform: 'translate(-50%, -50%) scale(1.08)',
          }}
        >
          <span className="text-3xl">{draggingCard.emoji}</span>
          <span className="font-heading font-bold text-lg text-slate-900 capitalize">
            {draggingCard.word}
          </span>
        </div>
      )}
    </div>
  );
};
