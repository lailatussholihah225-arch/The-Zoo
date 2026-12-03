import React, { useState } from 'react';
import { ANIMAL_GROUPS } from '../../data/zooData';
import { AnimalGroupId, Language } from '../../types';
import { playSfx, speakText } from '../../utils/sound';

interface AnimalKingdomScreenProps {
  language: Language;
  soundEnabled: boolean;
  isCompleted: boolean;
  onCompleteSection: () => void;
}

const BRANCH_ORDER: AnimalGroupId[] = ['mammals', 'birds', 'fish', 'amphibians', 'reptiles'];

export const AnimalKingdomScreen: React.FC<AnimalKingdomScreenProps> = ({
  language,
  soundEnabled,
  isCompleted,
  onCompleteSection,
}) => {
  const [activeGroup, setActiveGroup] = useState<AnimalGroupId | null>(null);
  const [visitedGroups, setVisitedGroups] = useState<AnimalGroupId[]>([]);
  const [showTable, setShowTable] = useState(false);

  const openGroup = (id: AnimalGroupId) => {
    playSfx('click', soundEnabled);
    setActiveGroup(id);
    setShowTable(false);
    if (!visitedGroups.includes(id)) {
      setVisitedGroups((prev) => [...prev, id]);
    }
  };

  if (activeGroup) {
    const info = ANIMAL_GROUPS[activeGroup];
    return (
      <section className="max-w-5xl mx-auto px-4 py-5 pb-12 animate-pop">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <button
            type="button"
            onClick={() => {
              playSfx('click', soundEnabled);
              setActiveGroup(null);
            }}
            className="btn-3d h-12 px-5 rounded-2xl bg-white text-slate-800 font-heading font-bold text-base flex items-center gap-2"
            style={{ '--btn-shadow': '#CBD5E1' } as React.CSSProperties}
          >
            <span>⬅</span>
            <span>{language === 'en' ? 'Back to Kingdom Tree' : 'Kembali ke Pohon Hewan'}</span>
          </button>

          <button
            type="button"
            onClick={() => speakText(`${info.name}. ${info.description}`, 0.82)}
            className="btn-3d h-12 px-5 rounded-2xl bg-[#4FC3F7] text-white font-heading font-bold text-base flex items-center gap-2"
            style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
          >
            <span>🔊</span>
            <span>{language === 'en' ? 'Read Info' : 'Bacakan Info'}</span>
          </button>
        </div>

        {/* Group Banner */}
        <div
          className="rounded-[2.25rem] p-6 sm:p-8 text-white shadow-[0_10px_0_rgba(15,23,42,0.18),0_20px_32px_rgba(15,23,42,0.14)] border-4 border-white mb-6 flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left"
          style={{ backgroundColor: info.color }}
        >
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white/25 backdrop-blur-sm flex items-center justify-center shrink-0 border-2 border-white/60">
            <span className="emoji-3d text-6xl sm:text-7xl">{info.emoji}</span>
          </div>
          <div>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold drop-shadow-sm">
              {info.name} {language === 'id' ? `(${info.nameId})` : ''}
            </h2>
            <p className="text-base sm:text-xl font-bold text-white/95 mt-1">
              {language === 'en' ? info.description : info.descriptionId}
            </p>
          </div>
        </div>

        {/* 3 Fact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-7">
          {info.facts.map((fact, idx) => (
            <div key={idx} className="card-3d rounded-[2rem] p-5 flex flex-col items-center text-center">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-4xl mb-3 border-2 border-white shadow-sm"
                style={{ backgroundColor: info.badgeBg }}
              >
                <span className="emoji-3d">{fact.icon}</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-slate-900 mb-2">
                {language === 'en' ? fact.titleEn : `${fact.titleEn} (${fact.titleId})`}
              </h3>
              <p className="text-slate-700 font-semibold text-sm sm:text-base leading-relaxed">
                {language === 'en' ? fact.detailEn : fact.detailId}
              </p>
            </div>
          ))}
        </div>

        {/* Examples Card */}
        <div className="card-3d rounded-[2rem] p-5 sm:p-6">
          <h3 className="font-heading text-2xl font-bold text-slate-900 text-center mb-4">
            {language === 'en' ? `Examples of ${info.name}` : `Contoh Hewan ${info.nameId}`}
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {info.examples.map((ex) => (
              <button
                key={ex.word}
                type="button"
                onClick={() => speakText(ex.word, 0.78)}
                className="btn-3d bg-[#FFFBF0] hover:bg-amber-50 border-2 border-amber-200 rounded-3xl px-5 py-3.5 flex items-center gap-3 min-h-[64px]"
                style={{ '--btn-shadow': '#E2E8F0' } as React.CSSProperties}
              >
                <span className="emoji-3d text-4xl">{ex.emoji}</span>
                <div className="text-left">
                  <p className="font-heading font-bold text-lg text-slate-900 leading-tight">
                    {ex.word}
                  </p>
                  <p className="text-xs font-bold text-slate-500">{ex.indonesian} · 🔊</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-4 py-5 pb-12">
      <div className="text-center mb-5">
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {language === 'en' ? 'The Animal Kingdom Tree' : 'Pohon Kerajaan Hewan'}
        </h2>
        <p className="text-slate-700 font-bold text-sm sm:text-base mt-1">
          {language === 'en'
            ? 'Click any bubble branch to learn the 5 animal groups, then compare them!'
            : 'Klik tiap cabang gelembung untuk mempelajari 5 kelompok hewan, lalu bandingkan!'}
        </p>
      </div>

      {/* View Toggle: Tree vs Summary Table */}
      <div className="flex justify-center gap-3 mb-6">
        <button
          type="button"
          onClick={() => {
            playSfx('click', soundEnabled);
            setShowTable(false);
          }}
          className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base flex items-center gap-2 ${
            !showTable ? 'bg-[#2ECC71] text-white' : 'bg-white text-slate-800'
          }`}
          style={{ '--btn-shadow': !showTable ? '#1E8449' : '#CBD5E1' } as React.CSSProperties}
        >
          <span>🌳</span>
          <span>{language === 'en' ? 'Kingdom Tree' : 'Pohon Hewan'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSfx('click', soundEnabled);
            setShowTable(true);
          }}
          className={`btn-3d h-12 px-5 rounded-2xl font-heading font-bold text-base flex items-center gap-2 ${
            showTable ? 'bg-[#4FC3F7] text-white' : 'bg-white text-slate-800'
          }`}
          style={{ '--btn-shadow': showTable ? '#0284C7' : '#CBD5E1' } as React.CSSProperties}
        >
          <span>📊</span>
          <span>{language === 'en' ? 'Comparison Table' : 'Tabel Perbandingan'}</span>
        </button>
      </div>

      {!showTable ? (
        /* 3D Tree with 5 Clickable Bubble Branches */
        <div className="card-3d rounded-[2.25rem] p-5 sm:p-8 relative overflow-hidden mb-7">
          <div className="relative max-w-4xl mx-auto md:py-4 md:px-6 md:min-h-[470px] flex flex-col justify-center">
            {/* Cartoon Tree Canopy & Trunk Backdrop (Desktop & Tablet) */}
            <svg
              aria-hidden="true"
              className="hidden md:block absolute inset-0 w-full h-full pointer-events-none"
              viewBox="0 0 900 470"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Soft Grass Mound */}
              <ellipse cx="450" cy="442" rx="235" ry="24" fill="#6EE7B7" />

              {/* Lush Layered Canopy */}
              <circle cx="450" cy="120" r="105" fill="#BBF7D0" opacity="0.75" />
              <circle cx="230" cy="190" r="95" fill="#A7F3D0" opacity="0.7" />
              <circle cx="670" cy="190" r="95" fill="#A7F3D0" opacity="0.7" />
              <circle cx="260" cy="315" r="85" fill="#BBF7D0" opacity="0.65" />
              <circle cx="640" cy="315" r="85" fill="#BBF7D0" opacity="0.65" />

              {/* Main Trunk & 5 Symmetrical Branches */}
              <path
                d="M450,435 L450,115"
                stroke="#8D4925"
                strokeWidth="44"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M450,245 C365,215 280,195 190,190"
                stroke="#8D4925"
                strokeWidth="26"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M450,245 C535,215 620,195 710,190"
                stroke="#8D4925"
                strokeWidth="26"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M450,335 C370,320 295,320 215,340"
                stroke="#8D4925"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M450,335 C530,320 605,320 685,340"
                stroke="#8D4925"
                strokeWidth="28"
                strokeLinecap="round"
                fill="none"
              />

              {/* Trunk Highlight */}
              <rect x="428" y="255" width="44" height="178" rx="16" fill="#A0522D" />
            </svg>

            {/* Mobile/Small Tablet Grid (centered 5th item) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:hidden relative z-10">
              {BRANCH_ORDER.map((groupId, idx) => {
                const info = ANIMAL_GROUPS[groupId];
                const visited = visitedGroups.includes(groupId);
                return (
                  <button
                    key={groupId}
                    type="button"
                    onClick={() => openGroup(groupId)}
                    className={`btn-3d rounded-[2rem] p-4 text-white flex items-center gap-3.5 border-4 border-white w-full focus-visible:outline-4 focus-visible:outline-amber-300 ${
                      idx === 4 ? 'sm:col-span-2 sm:max-w-xs sm:mx-auto' : ''
                    }`}
                    style={
                      {
                        backgroundColor: info.color,
                        '--btn-shadow': info.shadowColor,
                      } as React.CSSProperties
                    }
                  >
                    <div className="w-14 h-14 rounded-2xl bg-white/30 flex items-center justify-center shrink-0">
                      <span className="emoji-3d text-4xl">{info.emoji}</span>
                    </div>
                    <div className="text-left flex-1 min-w-0">
                      <p className="font-heading text-xl font-bold leading-tight truncate">
                        {info.name}
                      </p>
                      <p className="text-xs font-bold text-white/90">
                        {language === 'id' ? info.nameId : 'Tap to explore'}
                      </p>
                    </div>
                    {visited && (
                      <span
                        className="w-7 h-7 rounded-full bg-white text-emerald-700 font-bold flex items-center justify-center text-sm shrink-0"
                        title="Explored"
                      >
                        ✔
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Desktop & Tablet Symmetrical 3-Tier Tree Layout */}
            <div className="hidden md:flex flex-col justify-between gap-10 relative z-10 py-2">
              {/* Tier 1: Top Crown (Mammals) */}
              <div className="flex justify-center">
                {(() => {
                  const info = ANIMAL_GROUPS.mammals;
                  const visited = visitedGroups.includes('mammals');
                  return (
                    <button
                      type="button"
                      onClick={() => openGroup('mammals')}
                      className="btn-3d rounded-[2rem] px-6 py-4 text-white flex items-center gap-3.5 border-4 border-white w-64 focus-visible:outline-4 focus-visible:outline-amber-300"
                      style={
                        {
                          backgroundColor: info.color,
                          '--btn-shadow': info.shadowColor,
                        } as React.CSSProperties
                      }
                    >
                      <div className="w-14 h-14 rounded-2xl bg-white/30 flex items-center justify-center shrink-0">
                        <span className="emoji-3d text-4xl">{info.emoji}</span>
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <p className="font-heading text-2xl font-bold leading-tight">{info.name}</p>
                        <p className="text-xs font-bold text-white/90">
                          {language === 'id' ? info.nameId : 'Tap to explore'}
                        </p>
                      </div>
                      {visited && (
                        <span className="w-7 h-7 rounded-full bg-white text-emerald-700 font-bold flex items-center justify-center text-sm shrink-0">
                          ✔
                        </span>
                      )}
                    </button>
                  );
                })()}
              </div>

              {/* Tier 2: Upper Left (Birds) & Upper Right (Fish) */}
              <div className="flex items-center justify-between gap-8 px-2 lg:px-6">
                {(['birds', 'fish'] as AnimalGroupId[]).map((groupId) => {
                  const info = ANIMAL_GROUPS[groupId];
                  const visited = visitedGroups.includes(groupId);
                  return (
                    <button
                      key={groupId}
                      type="button"
                      onClick={() => openGroup(groupId)}
                      className="btn-3d rounded-[2rem] px-6 py-4 text-white flex items-center gap-3.5 border-4 border-white w-64 focus-visible:outline-4 focus-visible:outline-amber-300"
                      style={
                        {
                          backgroundColor: info.color,
                          '--btn-shadow': info.shadowColor,
                        } as React.CSSProperties
                      }
                    >
                      <div className="w-14 h-14 rounded-2xl bg-white/30 flex items-center justify-center shrink-0">
                        <span className="emoji-3d text-4xl">{info.emoji}</span>
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <p className="font-heading text-2xl font-bold leading-tight">{info.name}</p>
                        <p className="text-xs font-bold text-white/90">
                          {language === 'id' ? info.nameId : 'Tap to explore'}
                        </p>
                      </div>
                      {visited && (
                        <span className="w-7 h-7 rounded-full bg-white text-emerald-700 font-bold flex items-center justify-center text-sm shrink-0">
                          ✔
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Tier 3: Lower Left (Amphibians) & Lower Right (Reptiles) */}
              <div className="flex items-center justify-between gap-8 px-4 lg:px-10">
                {(['amphibians', 'reptiles'] as AnimalGroupId[]).map((groupId) => {
                  const info = ANIMAL_GROUPS[groupId];
                  const visited = visitedGroups.includes(groupId);
                  return (
                    <button
                      key={groupId}
                      type="button"
                      onClick={() => openGroup(groupId)}
                      className="btn-3d rounded-[2rem] px-6 py-4 text-white flex items-center gap-3.5 border-4 border-white w-64 focus-visible:outline-4 focus-visible:outline-amber-300"
                      style={
                        {
                          backgroundColor: info.color,
                          '--btn-shadow': info.shadowColor,
                        } as React.CSSProperties
                      }
                    >
                      <div className="w-14 h-14 rounded-2xl bg-white/30 flex items-center justify-center shrink-0">
                        <span className="emoji-3d text-4xl">{info.emoji}</span>
                      </div>
                      <div className="text-left flex-1 min-w-0">
                        <p className="font-heading text-2xl font-bold leading-tight">{info.name}</p>
                        <p className="text-xs font-bold text-white/90">
                          {language === 'id' ? info.nameId : 'Tap to explore'}
                        </p>
                      </div>
                      {visited && (
                        <span className="w-7 h-7 rounded-full bg-white text-emerald-700 font-bold flex items-center justify-center text-sm shrink-0">
                          ✔
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Summary Comparison Table */
        <div className="card-3d rounded-[2.25rem] p-4 sm:p-7 mb-7 overflow-x-auto animate-pop">
          <h3 className="font-heading text-2xl font-bold text-slate-900 mb-4 text-center">
            {language === 'en'
              ? 'Animal Kingdom Comparison Table'
              : 'Tabel Perbandingan 5 Kelompok Hewan'}
          </h3>
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr className="border-b-3 border-slate-200 text-slate-700 font-heading text-base">
                <th className="py-3 px-3">{language === 'en' ? 'Group' : 'Kelompok'}</th>
                <th className="py-3 px-3">{language === 'en' ? 'Body Covering' : 'Penutup Tubuh'}</th>
                <th className="py-3 px-3">{language === 'en' ? 'Breathing' : 'Alat Napas'}</th>
                <th className="py-3 px-3">{language === 'en' ? 'Babies' : 'Berkembang Biak'}</th>
                <th className="py-3 px-3">{language === 'en' ? 'Habitat' : 'Habitat'}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 font-semibold text-sm sm:text-base">
              {BRANCH_ORDER.map((id) => {
                const g = ANIMAL_GROUPS[id];
                return (
                  <tr
                    key={id}
                    onClick={() => openGroup(id)}
                    className="hover:bg-amber-50/70 cursor-pointer transition-colors"
                  >
                    <td className="py-3.5 px-3">
                      <div className="flex items-center gap-2.5 font-heading font-bold text-slate-900">
                        <span className="text-2xl">{g.emoji}</span>
                        <span>{language === 'en' ? g.name : `${g.name} (${g.nameId})`}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-3 text-slate-800">
                      {language === 'en' ? g.tableSummary.bodyCovering : g.tableSummary.bodyCoveringId}
                    </td>
                    <td className="py-3.5 px-3 text-slate-800">
                      {language === 'en' ? g.tableSummary.breathing : g.tableSummary.breathingId}
                    </td>
                    <td className="py-3.5 px-3 text-slate-800">
                      {language === 'en' ? g.tableSummary.reproduction : g.tableSummary.reproductionId}
                    </td>
                    <td className="py-3.5 px-3 text-slate-800">
                      {language === 'en' ? g.tableSummary.habitat : g.tableSummary.habitatId}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Footer Complete Action */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        <span className="text-sm sm:text-base font-bold text-slate-700 bg-white/80 rounded-2xl px-4 py-2.5 border border-slate-200">
          {language === 'en'
            ? `Groups explored: ${visitedGroups.length} / 5`
            : `Kelompok dipelajari: ${visitedGroups.length} / 5`}
        </span>
        <button
          type="button"
          onClick={onCompleteSection}
          className="btn-3d px-7 py-3.5 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl font-bold flex items-center gap-2 focus-visible:outline-4 focus-visible:outline-amber-400"
          style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
        >
          <span>
            {isCompleted
              ? language === 'en'
                ? 'Animal Kingdom Completed ✔ · Next ▶'
                : 'Kerajaan Hewan Selesai ✔ · Lanjut ▶'
              : language === 'en'
              ? 'Finish Animal Kingdom ✔'
              : 'Selesaikan Kerajaan Hewan ✔'}
          </span>
        </button>
      </div>
    </section>
  );
};
