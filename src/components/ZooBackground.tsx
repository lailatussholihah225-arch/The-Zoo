import React from 'react';

export const ZooBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none no-print"
      style={{
        background: 'linear-gradient(180deg, #B3E5FC 0%, #E1F5FE 36%, #FFFBF0 72%, #E8F8EE 100%)',
      }}
    >
      {/* Warm Cartoon Sun */}
      <div
        className="absolute top-6 right-8 sm:right-16 w-20 h-20 sm:w-28 sm:h-28 rounded-full animate-float opacity-90"
        style={{
          background: 'radial-gradient(circle at 35% 35%, #FFE57F 0%, #FFC93C 65%, #FFB300 100%)',
          boxShadow: '0 0 40px rgba(255, 201, 60, 0.55)',
        }}
      />

      {/* Fluffy Clouds */}
      <svg
        className="absolute top-10 left-[4%] w-32 sm:w-44 text-white/90 animate-cloud"
        viewBox="0 0 200 90"
        fill="currentColor"
      >
        <circle cx="55" cy="52" r="26" />
        <circle cx="92" cy="40" r="34" />
        <circle cx="136" cy="50" r="27" />
        <rect x="48" y="48" width="95" height="30" rx="15" />
      </svg>

      <svg
        className="absolute top-24 right-[22%] w-28 sm:w-40 text-white/80 animate-cloud"
        style={{ animationDelay: '-4s' }}
        viewBox="0 0 200 90"
        fill="currentColor"
      >
        <circle cx="55" cy="52" r="24" />
        <circle cx="95" cy="42" r="30" />
        <circle cx="136" cy="54" r="24" />
        <rect x="48" y="48" width="94" height="28" rx="14" />
      </svg>

      {/* Rolling Cartoon Jungle Hills */}
      <svg
        className="absolute bottom-0 left-0 w-full h-44 sm:h-64"
        viewBox="0 0 1440 320"
        preserveAspectRatio="none"
      >
        <path
          d="M0,224 C240,140 480,270 720,210 C960,150 1200,250 1440,185 L1440,320 L0,320 Z"
          fill="#A7F3D0"
          opacity="0.7"
        />
        <path
          d="M0,260 C320,190 620,295 960,235 C1200,195 1350,250 1440,240 L1440,320 L0,320 Z"
          fill="#6EE7B7"
          opacity="0.75"
        />
        <path
          d="M0,292 C360,250 760,315 1120,272 C1280,254 1380,280 1440,276 L1440,320 L0,320 Z"
          fill="#2ECC71"
          opacity="0.45"
        />
      </svg>

      {/* Cartoon Trees Left & Right */}
      <svg
        className="hidden sm:block absolute bottom-6 left-2 w-28 md:w-36 opacity-85"
        viewBox="0 0 120 180"
      >
        <rect x="50" y="95" width="20" height="80" rx="8" fill="#A0522D" />
        <circle cx="60" cy="70" r="38" fill="#2ECC71" />
        <circle cx="38" cy="84" r="26" fill="#27AE60" />
        <circle cx="82" cy="84" r="26" fill="#27AE60" />
        <circle cx="60" cy="52" r="28" fill="#58D68D" />
      </svg>

      <svg
        className="hidden sm:block absolute bottom-6 right-2 w-28 md:w-36 opacity-85"
        viewBox="0 0 120 180"
      >
        <rect x="50" y="95" width="20" height="80" rx="8" fill="#8D4925" />
        <circle cx="60" cy="72" r="36" fill="#27AE60" />
        <circle cx="38" cy="86" r="25" fill="#2ECC71" />
        <circle cx="82" cy="86" r="25" fill="#2ECC71" />
        <circle cx="60" cy="52" r="26" fill="#58D68D" />
      </svg>
    </div>
  );
};
