import React from 'react';
import { AppProgress, Language, ScreenId } from '../../types';

interface ZooMenuScreenProps {
  progress: AppProgress;
  language: Language;
  onNavigate: (screen: ScreenId) => void;
}

export const ZooMenuScreen: React.FC<ZooMenuScreenProps> = ({
  progress,
  language,
  onNavigate,
}) => {
  const menuItems: {
    screen: ScreenId;
    titleEn: string;
    titleId: string;
    subEn: string;
    subId: string;
    emoji: string;
    completed: boolean;
    accent: string;
  }[] = [
    {
      screen: 'goals',
      titleEn: 'Learning Goals',
      titleId: 'Tujuan Belajar',
      subEn: "Today's 3-step mission",
      subId: 'Misi belajar hari ini',
      emoji: '🎯',
      completed: progress.completedSections.goals,
      accent: '#FFC93C',
    },
    {
      screen: 'vocabulary',
      titleEn: 'Zoo Vocabulary',
      titleId: 'Kosakata Hewan',
      subEn: '26 flashcards + Say It!',
      subId: '26 kartu kata + ucapkan!',
      emoji: '🦁',
      completed: progress.completedSections.vocabulary,
      accent: '#2ECC71',
    },
    {
      screen: 'kingdom',
      titleEn: 'The Animal Kingdom',
      titleId: 'Kerajaan Hewan',
      subEn: '5 groups on the giant tree',
      subId: '5 kelompok di pohon besar',
      emoji: '🌳',
      completed: progress.completedSections.kingdom,
      accent: '#4FC3F7',
    },
    {
      screen: 'reading',
      titleEn: 'Reading: My Trip to the Zoo',
      titleId: 'Membaca: Perjalananku',
      subEn: 'Story, past verbs & structure',
      subId: 'Cerita, kata kerja lampau & struktur',
      emoji: '📖',
      completed: progress.completedSections.reading,
      accent: '#FF8A3D',
    },
    {
      screen: 'games',
      titleEn: 'Games & Quiz',
      titleId: 'Permainan & Kuis',
      subEn: '4 fun games to earn stars',
      subId: '4 game seru berhadiah bintang',
      emoji: '🎮',
      completed: progress.completedSections.games,
      accent: '#FF6B81',
    },
  ];

  return (
    <section className="max-w-5xl mx-auto px-4 py-6 pb-12">
      <div className="text-center mb-6">
        <p className="font-heading text-sm sm:text-base font-bold text-[#1E8449] mb-1">
          {progress.studentName.trim()
            ? language === 'en'
              ? `Welcome Explorer, ${progress.studentName}!`
              : `Selamat datang Penjelajah, ${progress.studentName}!`
            : language === 'en'
            ? 'Welcome to the Safari Map!'
            : 'Selamat Datang di Peta Kebun Binatang!'}
        </p>
        <h2 className="font-heading text-3xl sm:text-4xl font-bold text-slate-900">
          {language === 'en' ? 'Zoo Adventure Map' : 'Peta Petualangan Kebun Binatang'}
        </h2>
      </div>

      {/* Cartoon Zoo Map Board */}
      <div className="relative rounded-[2.25rem] p-5 sm:p-8 border-4 border-[#8D4925] shadow-[0_12px_0_#6B3418,0_20px_35px_rgba(15,23,42,0.16)] overflow-hidden"
        style={{
          background: 'radial-gradient(circle at 20% 20%, #DCFCE7 0%, #BBF7D0 52%, #86EFAC 100%)',
        }}
      >
        {/* Decorative Map Path & Scenery */}
        <svg
          aria-hidden="true"
          className="hidden md:block absolute inset-0 w-full h-full pointer-events-none opacity-65"
          viewBox="0 0 900 500"
          preserveAspectRatio="none"
        >
          <path
            d="M 180 120 Q 450 80 700 130 T 450 280 T 220 410 T 700 410"
            fill="none"
            stroke="#FDE68A"
            strokeWidth="36"
            strokeLinecap="round"
            strokeDasharray="18 18"
          />
        </svg>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {menuItems.map((item, idx) => (
            <button
              key={item.screen}
              type="button"
              onClick={() => onNavigate(item.screen)}
              className={`wood-sign rounded-3xl p-4 sm:p-5 text-left flex items-center gap-4 min-h-[96px] focus-visible:outline-4 focus-visible:outline-amber-300 ${
                idx === 4 ? 'md:col-span-2 md:max-w-xl md:mx-auto md:w-full' : ''
              }`}
            >
              <div
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center shrink-0 border-3 border-white/80 shadow-md"
                style={{ backgroundColor: item.accent }}
              >
                <span className="emoji-3d text-4xl sm:text-5xl">{item.emoji}</span>
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-heading text-xl sm:text-2xl font-bold text-white drop-shadow-sm leading-snug">
                    {language === 'en' ? item.titleEn : item.titleId}
                  </span>
                </div>
                <p className="text-amber-100 font-bold text-sm sm:text-base mt-0.5">
                  {language === 'en' ? item.subEn : item.subId}
                </p>
              </div>

              {item.completed ? (
                <div
                  className="w-11 h-11 rounded-full bg-[#2ECC71] border-3 border-white text-white flex items-center justify-center text-xl font-bold shadow-md shrink-0"
                  title={language === 'en' ? 'Completed' : 'Selesai'}
                  aria-label={language === 'en' ? 'Completed' : 'Selesai'}
                >
                  ✔
                </div>
              ) : (
                <div className="w-11 h-11 rounded-full bg-white/25 text-white flex items-center justify-center text-xl font-bold shrink-0">
                  ▶
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Passport Banner Button */}
        <div className="relative z-10 mt-7 flex justify-center">
          <button
            type="button"
            onClick={() => onNavigate('passport')}
            className="btn-3d px-7 py-4 rounded-3xl bg-[#FFC93C] text-slate-900 font-heading text-xl sm:text-2xl font-bold flex items-center gap-3 focus-visible:outline-4 focus-visible:outline-white"
            style={{ '--btn-shadow': '#D97706' } as React.CSSProperties}
          >
            <span className="emoji-3d text-3xl">🛂</span>
            <span>{language === 'en' ? 'My Zoo Passport & Certificate' : 'Paspor & Sertifikat Kebun Binatang'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
