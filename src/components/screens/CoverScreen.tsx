import React from 'react';
import { Language } from '../../types';

interface CoverScreenProps {
  studentName: string;
  language: Language;
  onNameChange: (name: string) => void;
  onStart: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  studentName,
  language,
  onNameChange,
  onStart,
}) => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart();
  };

  return (
    <section className="relative max-w-5xl mx-auto px-4 py-6 sm:py-10 flex flex-col items-center justify-center min-h-[calc(100vh-110px)]">
      {/* Peeking Animals on Left */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col gap-8 absolute left-0 lg:-left-6 top-14 pointer-events-none"
      >
        <span className="emoji-3d text-7xl lg:text-8xl animate-wiggle">🦁</span>
        <span className="emoji-3d text-6xl lg:text-7xl animate-float ml-6">🦒</span>
        <span className="emoji-3d text-6xl lg:text-7xl animate-bounce-gentle">🐸</span>
      </div>

      {/* Peeking Animals on Right */}
      <div
        aria-hidden="true"
        className="hidden md:flex flex-col gap-8 absolute right-0 lg:-right-6 top-14 pointer-events-none"
      >
        <span className="emoji-3d text-7xl lg:text-8xl animate-float">🐘</span>
        <span className="emoji-3d text-6xl lg:text-7xl animate-wiggle mr-6">🦜</span>
        <span className="emoji-3d text-6xl lg:text-7xl animate-bounce-gentle">🐊</span>
      </div>

      {/* Main 3D Cover Card */}
      <div className="card-3d rounded-[2.25rem] p-6 sm:p-10 w-full max-w-2xl text-center relative overflow-hidden">
        {/* Mobile Peeking Row */}
        <div className="flex md:hidden justify-center gap-3 mb-4" aria-hidden="true">
          <span className="emoji-3d text-5xl animate-wiggle">🦁</span>
          <span className="emoji-3d text-5xl animate-float">🐘</span>
          <span className="emoji-3d text-5xl animate-bounce-gentle">🦒</span>
          <span className="emoji-3d text-5xl animate-wiggle">🦜</span>
          <span className="emoji-3d text-5xl animate-float">🐸</span>
        </div>

        <p className="font-heading text-sm sm:text-base font-bold text-[#FF8A3D] tracking-wide mb-2">
          {language === 'en'
            ? 'Grade 6 English Adventure · Interactive Zoo Learning'
            : 'Petualangan Bahasa Inggris Kelas 6 SD · Belajar Interaktif'}
        </p>

        {/* Giant Bubbly 3D Title */}
        <h1
          className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold leading-tight text-slate-900 mb-4"
          style={{
            textShadow: '0 4px 0 rgba(255, 201, 60, 0.75)',
          }}
        >
          <span className="block text-[#1E8449]">A Trip to the Zoo:</span>
          <span className="block text-[#FF8A3D]">The Animal Kingdom</span>
        </h1>

        <p className="text-base sm:text-lg text-slate-700 font-semibold max-w-xl mx-auto mb-7">
          {language === 'en'
            ? 'Explore zoo animals, discover the 5 animal groups, read a fun story in past tense, and win stars!'
            : 'Kenali hewan kebun binatang, pelajari 5 kelompok hewan, baca cerita past tense, dan kumpulkan bintang!'}
        </p>

        {/* Name Input & Glowing Start Button */}
        <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col gap-4">
          <div className="text-left">
            <label
              htmlFor="student-name-input"
              className="block font-heading font-bold text-base text-slate-800 mb-1.5 pl-1"
            >
              {language === 'en' ? 'Your name' : 'Nama kamu'}
            </label>
            <input
              id="student-name-input"
              type="text"
              value={studentName}
              onChange={(e) => onNameChange(e.target.value)}
              placeholder={language === 'en' ? 'Type your name for your certificate...' : 'Ketik namamu untuk sertifikat...'}
              maxLength={40}
              className="w-full h-14 px-5 rounded-2xl bg-[#FFFBF0] border-3 border-[#4FC3F7] text-lg font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-[#4FC3F7]/40 shadow-inner"
            />
          </div>

          <button
            type="submit"
            className="btn-3d w-full h-16 rounded-3xl bg-[#2ECC71] text-white font-heading text-2xl sm:text-3xl font-bold tracking-wide flex items-center justify-center gap-3 focus-visible:outline-4 focus-visible:outline-amber-400"
            style={{
              '--btn-shadow': '#1E8449',
              boxShadow:
                '0 7px 0 #1E8449, 0 0 28px rgba(46, 204, 113, 0.55), 0 14px 24px rgba(15, 23, 42, 0.16)',
            } as React.CSSProperties}
          >
            <span>{language === 'en' ? 'START' : 'MULAI'}</span>
            <span aria-hidden="true">▶</span>
          </button>
        </form>
      </div>
    </section>
  );
};
