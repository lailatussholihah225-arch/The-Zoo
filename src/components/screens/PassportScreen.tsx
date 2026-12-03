import React from 'react';
import { BADGE_DEFINITIONS, LEARNING_GOALS } from '../../data/zooData';
import { AppProgress, Language } from '../../types';
import { playSfx } from '../../utils/sound';

interface PassportScreenProps {
  progress: AppProgress;
  language: Language;
  soundEnabled: boolean;
  onRateGoal: (goalIdx: number, rating: number) => void;
  onPlayAgain: () => void;
  onBackToMenu: () => void;
}

export const PassportScreen: React.FC<PassportScreenProps> = ({
  progress,
  language,
  soundEnabled,
  onRateGoal,
  onPlayAgain,
  onBackToMenu,
}) => {
  const displayName = progress.studentName.trim() || 'Super Zoo Explorer';

  const unlockedBadges: Record<string, boolean> = {
    vocab: progress.completedSections.vocabulary,
    expert: progress.completedSections.kingdom,
    reading: progress.completedSections.reading,
    champion: progress.stars >= 8 || progress.completedSections.games,
  };

  const handlePrint = () => {
    playSfx('win', soundEnabled);
    window.print();
  };

  return (
    <section className="max-w-5xl mx-auto px-4 py-5 pb-14 space-y-7">
      {/* Header Summary */}
      <div className="text-center no-print">
        <span className="emoji-3d text-6xl mb-2 animate-bounce-gentle">🛂</span>
        <h2 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900">
          {language === 'en' ? 'My Zoo Passport' : 'Paspor Kebun Binatangku'}
        </h2>
        <p className="text-slate-700 font-bold text-base sm:text-lg mt-1">
          {language === 'en'
            ? `Great job, ${displayName}! Check your stars, badges, and printable certificate.`
            : `Hebat sekali, ${displayName}! Lihat bintang, lencana, dan sertifikatmu.`}
        </p>
      </div>

      {/* Total Stars & Badges */}
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-8 no-print">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-3xl bg-[#FFC93C] border-4 border-white shadow-md flex items-center justify-center">
              <span className="emoji-3d text-5xl">⭐</span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-500">
                {language === 'en' ? 'Total Stars Earned' : 'Total Bintang Terkumpul'}
              </p>
              <p className="font-heading text-4xl sm:text-5xl font-bold text-amber-600 tabular-nums">
                {progress.stars} {language === 'en' ? 'Stars' : 'Bintang'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="btn-3d h-14 px-6 rounded-2xl bg-[#4FC3F7] text-white font-heading text-lg font-bold flex items-center gap-2"
            style={{ '--btn-shadow': '#0284C7' } as React.CSSProperties}
          >
            <span>🖨️</span>
            <span>{language === 'en' ? 'Print Certificate' : 'Cetak Sertifikat'}</span>
          </button>
        </div>

        {/* 4 Badges */}
        <h3 className="font-heading text-2xl font-bold text-slate-900 mt-6 mb-4 text-center">
          {language === 'en' ? 'Explorer Badges' : 'Lencana Penjelajah'}
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BADGE_DEFINITIONS.map((badge) => {
            const isUnlocked = unlockedBadges[badge.id];
            return (
              <div
                key={badge.id}
                className={`rounded-3xl p-4 border-3 text-center transition-all ${
                  isUnlocked
                    ? 'bg-white border-amber-300 shadow-md'
                    : 'bg-slate-100/80 border-slate-200 opacity-65 grayscale'
                }`}
              >
                <div
                  className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-4xl mb-2 border-2 border-white shadow-sm"
                  style={{ backgroundColor: isUnlocked ? badge.color : '#CBD5E1' }}
                >
                  <span className="emoji-3d">{badge.emoji}</span>
                </div>
                <p className="font-heading font-bold text-lg text-slate-900">
                  {language === 'en' ? badge.titleEn : badge.titleId}
                </p>
                <p className="text-xs font-bold text-slate-600 mt-1">
                  {isUnlocked
                    ? language === 'en'
                      ? '✔ Unlocked!'
                      : '✔ Terbuka!'
                    : language === 'en'
                    ? badge.requirementEn
                    : badge.requirementId}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Self-Assessment for the 3 Learning Goals */}
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-8 no-print">
        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-slate-900 text-center mb-2">
          {language === 'en' ? 'My Self-Assessment' : 'Penilaian Diriku'}
        </h3>
        <p className="text-center text-sm sm:text-base font-bold text-slate-600 mb-6">
          {language === 'en'
            ? 'Tap the stars (1 to 5) to rate how confident you feel about each goal!'
            : 'Ketuk bintang (1 sampai 5) untuk menilai pemahamanmu pada tiap tujuan!'}
        </p>

        <div className="space-y-4">
          {LEARNING_GOALS.map((goal, idx) => {
            const currentRating = progress.selfAssessment[idx] || 0;
            return (
              <div
                key={goal.id}
                className="bg-[#FFFBF0] border-2 border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3">
                  <span className="emoji-3d text-4xl shrink-0">{goal.emoji}</span>
                  <div>
                    <p className="font-heading font-bold text-lg text-slate-900">
                      "{goal.textEn}"
                    </p>
                    {language === 'id' && (
                      <p className="text-xs font-bold text-slate-600">{goal.textId}</p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0" role="group" aria-label={`Rate goal ${idx + 1}`}>
                  {[1, 2, 3, 4, 5].map((starVal) => (
                    <button
                      key={starVal}
                      type="button"
                      onClick={() => {
                        playSfx('correct', soundEnabled);
                        onRateGoal(idx, starVal);
                      }}
                      aria-label={`${starVal} stars`}
                      className={`w-12 h-12 rounded-2xl text-2xl transition-transform hover:scale-110 flex items-center justify-center border-2 ${
                        starVal <= currentRating
                          ? 'bg-[#FFC93C] border-amber-500 shadow-sm'
                          : 'bg-white border-slate-200 opacity-50'
                      }`}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Printable Certificate */}
      <div
        className="print-only-area rounded-[2.25rem] p-6 sm:p-10 bg-white border-8 border-[#FFC93C] shadow-[0_10px_0_#D97706,0_20px_35px_rgba(15,23,42,0.14)] text-center relative overflow-hidden"
        style={{
          backgroundImage:
            'radial-gradient(circle at top left, #FEF9C3 0%, #FFFFFF 42%, #DCFCE7 100%)',
        }}
      >
        <div className="flex justify-center gap-4 text-4xl sm:text-5xl mb-3">
          <span>🦁</span>
          <span>🏆</span>
          <span>🦒</span>
          <span>🦜</span>
          <span>🐢</span>
        </div>

        <p className="font-heading text-sm sm:text-base font-bold text-[#1E8449] tracking-widest uppercase">
          Certificate of Achievement · Grade 6 English
        </p>

        <h3 className="font-heading text-3xl sm:text-5xl font-bold text-slate-900 mt-2 mb-3">
          Zoo Explorer Award
        </h3>

        <p className="text-base sm:text-lg font-bold text-slate-600">
          This proud certificate is presented to
        </p>

        <p
          className="font-heading text-3xl sm:text-5xl font-bold text-[#FF8A3D] my-4 py-2 border-b-4 border-dashed border-amber-300 max-w-lg mx-auto"
        >
          {displayName}
        </p>

        <p className="text-base sm:text-lg font-bold text-slate-700 max-w-2xl mx-auto mb-6">
          for exploring zoo animal vocabulary, mastering the 5 groups of the Animal Kingdom,
          understanding past-tense recount stories, and earning{' '}
          <span className="text-amber-600 font-extrabold">{progress.stars} stars</span>!
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {BADGE_DEFINITIONS.filter((b) => unlockedBadges[b.id]).map((b) => (
            <span
              key={b.id}
              className="px-4 py-2 rounded-2xl bg-white/90 border-2 border-amber-300 font-heading font-bold text-sm text-slate-800"
            >
              {b.emoji} {b.titleEn}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between max-w-lg mx-auto pt-4 border-t border-slate-300 text-xs sm:text-sm font-bold text-slate-600">
          <span>A Trip to the Zoo: The Animal Kingdom</span>
          <span>Date: {new Date().toLocaleDateString()}</span>
        </div>
      </div>

      {/* Bottom Action Buttons */}
      <div className="flex flex-wrap justify-center gap-4 no-print">
        <button
          type="button"
          onClick={onPlayAgain}
          className="btn-3d px-8 py-4 rounded-3xl bg-[#2ECC71] text-white font-heading text-xl font-bold"
          style={{ '--btn-shadow': '#1E8449' } as React.CSSProperties}
        >
          🔄 {language === 'en' ? 'PLAY AGAIN' : 'MAIN LAGI'}
        </button>

        <button
          type="button"
          onClick={onBackToMenu}
          className="btn-3d px-8 py-4 rounded-3xl bg-[#FF8A3D] text-white font-heading text-xl font-bold"
          style={{ '--btn-shadow': '#C25912' } as React.CSSProperties}
        >
          🗺️ {language === 'en' ? 'BACK TO MENU' : 'KEMBALI KE MENU'}
        </button>
      </div>
    </section>
  );
};
