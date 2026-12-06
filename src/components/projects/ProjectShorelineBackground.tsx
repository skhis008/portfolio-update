import React from 'react';

export const ProjectShorelineBackground: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
      <div className="absolute inset-0 bg-gradient-to-b from-[#121311] via-[#1B1814] to-[#121311]" />

      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[420px] rounded-full bg-[#38BDF8]/20 blur-3xl" />
      <div className="absolute top-1/4 left-1/3 w-[550px] h-[550px] rounded-full bg-[#38BDF8]/10 blur-3xl" />
      <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] rounded-full bg-[#7DD3FC]/10 blur-3xl" />

      <div className="absolute inset-0 opacity-70">
        <svg
          viewBox="0 0 1440 1200"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M-80,260 C300,150 620,340 980,220 C1180,150 1340,250 1520,180"
            stroke="rgba(56, 189, 248, 0.35)"
            strokeWidth="2"
          />
          <path
            d="M-80,480 C320,600 660,380 1020,520 C1220,600 1360,440 1520,500"
            stroke="rgba(56, 189, 248, 0.4)"
            strokeWidth="2.4"
          />
          <path
            d="M-80,760 C340,650 700,820 1060,700 C1240,640 1380,740 1520,700"
            stroke="rgba(125, 211, 252, 0.28)"
            strokeWidth="1.8"
          />
          <path
            d="M-80,1040 C360,1140 720,960 1080,1080 C1260,1140 1400,1000 1520,1040"
            stroke="rgba(56, 189, 248, 0.22)"
            strokeWidth="1.8"
          />
        </svg>
      </div>

      <div className="absolute top-0 inset-x-0 h-[220px] w-full z-10">
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="projectHorizon" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E3050" />
              <stop offset="60%" stopColor="#18253D" />
              <stop offset="100%" stopColor="#131C2E" />
            </linearGradient>
          </defs>
          <path
            d="M0,0 L1440,0 L1440,84 Q1060,150 720,98 T0,124 Z"
            fill="url(#projectHorizon)"
          />
          <path
            d="M0,124 Q720,98 1440,84"
            stroke="rgba(56, 189, 248, 0.65)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M0,104 Q720,78 1440,64"
            stroke="rgba(125, 211, 252, 0.35)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="absolute inset-0">
        {[...Array(26)].map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: `${1 + (i % 3) * 0.6}px`,
              height: `${1 + (i % 3) * 0.6}px`,
              left: `${(i * 37) % 100}%`,
              top: `${(i * 19) % 100}%`,
              opacity: 0.25 + (i % 4) * 0.12,
              boxShadow: i % 5 === 0 ? '0 0 8px rgba(186, 230, 253, 0.8)' : 'none'
            }}
          />
        ))}
      </div>
    </div>
  );
};
