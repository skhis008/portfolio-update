import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { useAnimationActive } from '../../hooks/useAnimationActive';

const SEAGULL_DIALOGUES = [
  'Kyaaa! Ada kentang goreng di bawah sana?',
  'Dari atas sini, smash volleyball si kepiting terlihat sangat cepat!',
  'Peluit wasit sudah siap! Hati-hati—bolanya bisa saja nyangkut di pohon kelapa!',
  'Bebek di air, tolong oper kembali bola si kepiting kalau jatuh ke laut!',
  'Skor volleyball pantai: Tim Kepiting 10 - Angin Laut 8!',
  'Laporan wasit udara: pertandingan volleyball seru dan adil!',
  'Langitnya cerah sekali untuk terbang santai di atas pantai ~',
  'Arus angin hari ini pas sekali untuk meluncur!',
  'Portofolio Alif terlihat rapi dari atas sini, di atas awan!'
];

const createShuffledDeck = (items: string[], lastItem?: string): string[] => {
  const deck = [...items];
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  if (lastItem && deck[0] === lastItem && deck.length > 1) {
    [deck[0], deck[deck.length - 1]] = [deck[deck.length - 1], deck[0]];
  }
  return deck;
};

const ALTITUDE_ZONES = [
  { min: 10, max: 24 },
  { min: 28, max: 36 },
  { min: 58, max: 68 }
];

export const FlyingSeagull: React.FC = () => {
  const [direction, setDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [altitudePercent, setAltitudePercent] = useState<number>(14);
  const [currentQuip, setCurrentQuip] = useState<string | null>(null);

  const x = useMotionValue(-160);
  const seagullRef = useRef<HTMLDivElement | null>(null);
  const isActive = useAnimationActive(seagullRef);

  const deckRef = useRef<string[]>(createShuffledDeck(SEAGULL_DIALOGUES));
  const lastQuipRef = useRef<string>('');

  useEffect(() => {
    if (!isActive) return;
    let animId: number;
    let lastTime = performance.now();

    const flightLoop = (currentTime: number) => {
      const delta = Math.min(0.05, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      const currX = x.get();
      const flightSpeed = 72;
      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1400;

      if (direction === 'ltr') {
        const nextX = currX + flightSpeed * delta;
        if (nextX > screenWidth + 160) {
          const nextDir = Math.random() > 0.5 ? 'rtl' : 'ltr';
          const randomZone = ALTITUDE_ZONES[Math.floor(Math.random() * ALTITUDE_ZONES.length)];
          const nextAlt = randomZone.min + Math.random() * (randomZone.max - randomZone.min);

          setDirection(nextDir);
          setAltitudePercent(nextAlt);
          x.set(nextDir === 'rtl' ? screenWidth + 160 : -160);
        } else {
          x.set(nextX);
        }
      } else {
        const nextX = currX - flightSpeed * delta;
        if (nextX < -160) {
          const nextDir = Math.random() > 0.5 ? 'ltr' : 'rtl';
          const randomZone = ALTITUDE_ZONES[Math.floor(Math.random() * ALTITUDE_ZONES.length)];
          const nextAlt = randomZone.min + Math.random() * (randomZone.max - randomZone.min);

          setDirection(nextDir);
          setAltitudePercent(nextAlt);
          x.set(nextDir === 'ltr' ? -160 : screenWidth + 160);
        } else {
          x.set(nextX);
        }
      }

      animId = requestAnimationFrame(flightLoop);
    };

    animId = requestAnimationFrame(flightLoop);
    return () => cancelAnimationFrame(animId);
  }, [direction, x, isActive]);

  useEffect(() => {
    if (!isActive) return;
    const quipInterval = setInterval(() => {
      if (seagullRef.current) {
        const rect = seagullRef.current.getBoundingClientRect();
        if (rect.right > 100 && rect.left < window.innerWidth - 100) {
          if (deckRef.current.length === 0) {
            deckRef.current = createShuffledDeck(SEAGULL_DIALOGUES, lastQuipRef.current);
          }

          const nextQuip = deckRef.current.pop() || SEAGULL_DIALOGUES[0];
          lastQuipRef.current = nextQuip;
          setCurrentQuip(nextQuip);

          setTimeout(() => {
            setCurrentQuip(null);
          }, 3000);
        }
      }
    }, 8500);

    return () => clearInterval(quipInterval);
  }, [isActive]);

  return (
    <motion.div
      ref={seagullRef}
      style={{
        x,
        top: `${altitudePercent}%`,
        position: 'absolute',
        pointerEvents: 'none'
      }}
      className="z-20 select-none"
    >
      <div className={`relative ${direction === 'rtl' ? '-scale-x-100' : 'scale-x-100'}`}>
        <motion.div
          animate={{
            y: [0, -8, 2, -6, 0],
            rotate: direction === 'ltr' ? [-1, 2, -1, -2, -1] : [1, -2, 1, 2, 1]
          }}
          transition={{
            repeat: Infinity,
            duration: 2.6,
            ease: 'easeInOut'
          }}
          className="relative"
        >
          <div className="absolute top-10 left-2 w-16 h-3 bg-[#38BDF8]/20 rounded-full blur-md" />

          <svg
            width="66"
            height="48"
            viewBox="0 0 66 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-md"
          >
            <defs>
              <linearGradient id="ufoDome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="60%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="ufoBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
            </defs>

            <ellipse cx="33" cy="30" rx="26" ry="9" fill="url(#ufoBody)" stroke="#CBD5E1" strokeWidth="1.8" />
            <path d="M12 30 Q33 16 54 30" fill="url(#ufoDome)" stroke="#1E3A5F" strokeWidth="1.6" />
            <path d="M20 27 Q33 20 46 27" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" opacity="0.7" />

            <circle cx="17" cy="32" r="2.4" fill="#7DD3FC" />
            <circle cx="27" cy="34" r="2.4" fill="#38BDF8" />
            <circle cx="39" cy="34" r="2.4" fill="#38BDF8" />
            <circle cx="49" cy="32" r="2.4" fill="#7DD3FC" />

            <path d="M22 38 C26 46 40 46 44 38" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
            <path d="M26 40 C29 45 37 45 40 40" stroke="#38BDF8" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />
          </svg>

          {currentQuip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.75, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.75, y: 6 }}
              className={`absolute -top-9 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#131C2E]/95 text-[#CBD5E1] text-sm font-bold shadow-lg border border-[#38BDF8] whitespace-nowrap backdrop-blur-xs flex items-center gap-1 ${
                direction === 'rtl' ? '-scale-x-100' : 'scale-x-100'
              }`}
            >
              <span>{currentQuip}</span>
            </motion.div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};
