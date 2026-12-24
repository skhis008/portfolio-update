import { useState, useEffect, useRef, useImperativeHandle, forwardRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import { useAnimationActive } from '../../hooks/useAnimationActive';

export interface BeachCrabHandle {
  triggerStun: (knockbackDirection: 'left' | 'right') => void;
  getCrabRect: () => DOMRect | null;
  isStunned: () => boolean;
}

const CRAB_DIALOGUES = [
  '*Klik klak capit*',
  'Tak ada yang menandingi smash capit saya di lapangan volleyball pantai!',
  'Bebek, jangan ganggu—saya sedang pemanasan untuk servis volleyball pasir!',
  'Camar di atas sana, tolong jadi wasit volleyball yang adil!',
  'Smash capit! Tim kepiting menguasai lapangan volleyball pantai hari ini!',
  'Bebek, kalau bolanya jatuh ke air, tolong oper kembali ke sini!',
  'Jalan menyamping adalah gaya terbaik untuk volleyball pantai!',
  'Lapangan sudah siap untuk turnamen pantai hari ini!',
  'Hati-hati dengan capit perkasa saya!',
  'Pasir pantai hari ini hangat dan lembut ~',
  'Kode Alif bersih dan kokoh seperti batu!'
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

export const BeachCrab = forwardRef<BeachCrabHandle>((_props, ref) => {
  const screenInitialWidth = typeof window !== 'undefined' ? window.innerWidth + 80 : 1500;
  const x = useMotionValue(screenInitialWidth);
  const [currentQuip, setCurrentQuip] = useState<string | null>(null);
  const [isStunned, setIsStunned] = useState<boolean>(false);
  const [knockbackDir, setKnockbackDir] = useState<number>(0);
  const crabRef = useRef<HTMLDivElement | null>(null);
  const isStunnedRef = useRef<boolean>(false);
  const isActive = useAnimationActive(crabRef);

  const deckRef = useRef<string[]>(createShuffledDeck(CRAB_DIALOGUES));
  const lastQuipRef = useRef<string>('');

  useImperativeHandle(ref, () => ({
    triggerStun: (knockbackDirection: 'left' | 'right') => {
      if (isStunnedRef.current) return;
      isStunnedRef.current = true;
      setIsStunned(true);
      setKnockbackDir(knockbackDirection === 'left' ? -25 : 25);
      setCurrentQuip('Aduh! *Capit saya keseleo!* >_<');

      setTimeout(() => {
        setKnockbackDir(0);
      }, 900);

      setTimeout(() => {
        isStunnedRef.current = false;
        setIsStunned(false);
        setCurrentQuip(null);
      }, 2800);
    },
    getCrabRect: () => {
      return crabRef.current ? crabRef.current.getBoundingClientRect() : null;
    },
    isStunned: () => isStunnedRef.current
  }));

  useEffect(() => {
    if (!isActive) return;
    let animId: number;
    let lastTime = performance.now();

    const scuttleLoop = (currentTime: number) => {
      const delta = Math.min(0.05, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      if (!isStunnedRef.current) {
        const currX = x.get();
        const roverSpeed = 34;
        let nextX = currX - roverSpeed * delta;
        const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1400;

        if (nextX < -120) {
          nextX = screenWidth + 120;
        }

        x.set(nextX);
      }

      animId = requestAnimationFrame(scuttleLoop);
    };

    animId = requestAnimationFrame(scuttleLoop);
    return () => cancelAnimationFrame(animId);
  }, [x, isActive]);

  useEffect(() => {
    if (!isActive) return;
    const quipInterval = setInterval(() => {
      if (crabRef.current && !isStunnedRef.current) {
        const rect = crabRef.current.getBoundingClientRect();
        if (rect.right > 100 && rect.left < window.innerWidth - 100) {
          if (deckRef.current.length === 0) {
            deckRef.current = createShuffledDeck(CRAB_DIALOGUES, lastQuipRef.current);
          }

          const nextQuip = deckRef.current.pop() || CRAB_DIALOGUES[0];
          lastQuipRef.current = nextQuip;
          setCurrentQuip(nextQuip);

          setTimeout(() => {
            if (!isStunnedRef.current) setCurrentQuip(null);
          }, 3000);
        }
      }
    }, 8800);

    return () => clearInterval(quipInterval);
  }, [isActive]);

  return (
    <motion.div
      ref={crabRef}
      style={{
        x,
        position: 'absolute',
        pointerEvents: 'none'
      }}
      className="z-20 select-none bottom-28 sm:bottom-36 md:bottom-[185px] scale-[0.75] sm:scale-[0.85] md:scale-100 origin-bottom"
    >
      <motion.div
        animate={{
          x: knockbackDir,
          y: isStunned ? [0, -2, 0, 2, 0] : [0, -3, 0, -3, 0],
          rotate: isStunned ? [-5, 5, -5, 5, -5] : [-1, 1, -1, 1, -1]
        }}
        transition={{
          x: { duration: 0.8, ease: 'easeOut' },
          y: { repeat: Infinity, duration: isStunned ? 0.4 : 0.8, ease: 'easeInOut' },
          rotate: { repeat: Infinity, duration: isStunned ? 0.4 : 0.8, ease: 'easeInOut' }
        }}
        className="relative"
      >
        <div className="absolute -bottom-2 left-2 w-20 h-4 bg-[#38BDF8]/30 rounded-full blur-md" />

        {isStunned && (
          <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-20 h-9 pointer-events-none z-30">
            <motion.div
              animate={{
                x: [-18, 0, 18, 0, -18],
                y: [0, -5, 0, 5, 0],
                scale: [0.9, 1.15, 0.9, 0.75, 0.9],
                rotate: [0, 180, 360]
              }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              className="absolute text-base select-none"
            >
              ✦
            </motion.div>

            <motion.div
              animate={{
                x: [18, 0, -18, 0, 18],
                y: [0, 5, 0, -5, 0],
                scale: [0.9, 0.75, 0.9, 1.15, 0.9],
                rotate: [360, 180, 0]
              }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              className="absolute text-base select-none"
            >
              ✧
            </motion.div>

            <motion.div
              animate={{
                x: [0, 14, 0, -14, 0],
                y: [-5, 0, 5, 0, -5],
                scale: [1.1, 0.8, 1.1, 0.8, 1.1],
                rotate: [0, 360]
              }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
              className="absolute text-sm select-none"
            >
              ✺
            </motion.div>
          </div>
        )}

        <svg
          width="82"
          height="52"
          viewBox="0 0 82 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-md"
        >
          <defs>
            <linearGradient id="roverBody" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#94A3B8" />
            </linearGradient>
            <linearGradient id="solarPanel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>

          <path d="M20 36 L12 26" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M62 36 L70 26" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
          <path d="M12 26 C8 18 10 12 14 8" stroke="#CBD5E1" strokeWidth="2" strokeLinecap="round" />
          <circle cx="14" cy="7" r="3" fill="#7DD3FC" stroke="#7DD3FC" strokeWidth="1" />

          <rect x="24" y="12" width="34" height="10" rx="3" fill="url(#solarPanel)" stroke="#1E3A5F" strokeWidth="1.4" />
          <path d="M31 12 L31 22 M38 12 L38 22 M45 12 L45 22 M52 12 L52 22" stroke="#0B1120" strokeWidth="0.8" opacity="0.4" />

          <rect x="18" y="26" width="46" height="16" rx="6" fill="url(#roverBody)" stroke="#CBD5E1" strokeWidth="2" />
          <rect x="24" y="30" width="18" height="8" rx="2" fill="#131C2E" stroke="#38BDF8" strokeWidth="1.2" />
          <circle cx="29" cy="34" r="1.6" fill="#38BDF8" />
          <circle cx="37" cy="34" r="1.6" fill="#7DD3FC" />

          <circle cx="56" cy="33" r="4.5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.4" />
          {isStunned ? (
            <path d="M54 31 L58 35 M58 31 L54 35" stroke="#0B1120" strokeWidth="1.4" strokeLinecap="round" />
          ) : (
            <>
              <circle cx="56" cy="33" r="2" fill="#0B1120" />
              <circle cx="56.6" cy="32.4" r="0.6" fill="#FFFFFF" />
            </>
          )}

          <circle cx="27" cy="44" r="6" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="27" cy="44" r="2" fill="#94A3B8" />
          <circle cx="56" cy="44" r="6" fill="#CBD5E1" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="56" cy="44" r="2" fill="#94A3B8" />

          <path d="M64 20 L74 14" stroke="#7DD3FC" strokeWidth="2" strokeLinecap="round" />
          <circle cx="76" cy="12" r="2.5" fill="#38BDF8" />
        </svg>

        {currentQuip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 6 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#131C2E]/95 text-[#7DD3FC] text-sm font-bold shadow-lg border border-[#7DD3FC] whitespace-nowrap backdrop-blur-xs flex items-center gap-1"
          >
            <span>{currentQuip}</span>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
});

BeachCrab.displayName = 'BeachCrab';
