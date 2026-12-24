import React, { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import { useAnimationActive } from '../../hooks/useAnimationActive';

export type DuckExpression = 'normal' | 'lifted' | 'impact' | 'happy';

interface SwimmingDuckProps {
  expression?: DuckExpression;
  onDuckDrop: (clientX: number, clientY: number, velocity: number, duckRect?: DOMRect) => void;
  onDuckSwim: (clientX: number, clientY: number) => void;
  onDuckSplash?: (clientX: number, clientY: number) => void;
  onDuckWaddle?: (duckRect: DOMRect) => void;
}

const DUCK_DIALOGUES = [
  '♪ Kwek kwek, berenang di laut lepas itu menyenangkan sekali ~',
  'Air laut hari ini terasa segar!',
  'Baru saja saya melihat si kepiting pemanasan untuk servis di lapangan volleyball pasir!',
  'Saat bermain volleyball, si kepiting menyerang pakai capit—licik, tapi mengagumkan, kwek!',
  'Si camar memimpin pertandingan dari atas, tapi hati-hati—dia suka menyambar bola!',
  'Kepiting! Usai latihan volleyball pantai, jangan lupa menyelam dan berenang ke sini!',
  'Lapangan volleyball pasir sebelah ramai sekali dengan turnamen kepiting!',
  'Kwek! Kalau ada bug di kode, ceritakan saja pada bebek karet!',
  'Berenang santai sambil menemani Anda menjelajahi portofolio Alif ~',
  'Ombaknya tenang sekali, pas untuk bersantai di pantai!',
  'Hati-hati percikan air saat saya berenang cepat!'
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

export const SwimmingDuck: React.FC<SwimmingDuckProps> = ({
  expression = 'normal',
  onDuckDrop,
  onDuckSwim,
  onDuckSplash,
  onDuckWaddle
}) => {
  const [isGrabbed, setIsGrabbed] = useState(false);
  const [isWaddling, setIsWaddling] = useState(false);
  const [isBlinking, setIsBlinking] = useState(false);
  const [currentQuip, setCurrentQuip] = useState<string | null>(null);

  const deckRef = useRef<string[]>(createShuffledDeck(DUCK_DIALOGUES));
  const lastQuipRef = useRef<string>('');

  const x = useMotionValue(-120);
  const y = useMotionValue(0);

  const duckRef = useRef<HTMLDivElement | null>(null);
  const isActive = useAnimationActive(duckRef);

  const ORBIT_LINE_Y = 22;

  useEffect(() => {
    if (expression === 'impact') {
      const timer = setTimeout(() => {
        setIsGrabbed(false);
        if (y.get() > ORBIT_LINE_Y + 12) {
          setIsWaddling(true);
        }
      }, 0);
      return () => clearTimeout(timer);
    }
  }, [expression, y]);

  useEffect(() => {
    if (!isActive) return;
    const blinkInterval = setInterval(() => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
      }, 160);
    }, 4200);

    return () => clearInterval(blinkInterval);
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;
    if (isGrabbed || isWaddling) {
      const timer = setTimeout(() => {
        setCurrentQuip(null);
      }, 0);
      return () => clearTimeout(timer);
    }

    const quipInterval = setInterval(() => {
      if (duckRef.current) {
        const rect = duckRef.current.getBoundingClientRect();
        if (rect.right > 90 && rect.left < window.innerWidth - 90) {
          if (deckRef.current.length === 0) {
            deckRef.current = createShuffledDeck(DUCK_DIALOGUES, lastQuipRef.current);
          }

          const nextQuip = deckRef.current.pop() || DUCK_DIALOGUES[0];
          lastQuipRef.current = nextQuip;
          setCurrentQuip(nextQuip);

          setTimeout(() => {
            setCurrentQuip(null);
          }, 3200);
        }
      }
    }, 7200);

    return () => clearInterval(quipInterval);
  }, [isGrabbed, isWaddling, isActive]);

  useEffect(() => {
    if (!isActive || isGrabbed || isWaddling) return;

    let animId: number;
    let lastTime = performance.now();
    let lastCollisionCheck = 0;

    const driftLoop = (currentTime: number) => {
      const delta = Math.min(0.05, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      const currX = x.get();
      const speed = 40;
      let nextX = currX + speed * delta;
      const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 1400;

      if (nextX > screenWidth + 140) {
        nextX = -140;
      }

      x.set(nextX);

      if (currentTime - lastCollisionCheck > 50 && duckRef.current) {
        lastCollisionCheck = currentTime;
        const rect = duckRef.current.getBoundingClientRect();
        if (rect.right > 0 && rect.left < window.innerWidth) {
          onDuckSwim(rect.left + rect.width / 2, rect.top + rect.height * 0.75);
        }
      }

      animId = requestAnimationFrame(driftLoop);
    };

    animId = requestAnimationFrame(driftLoop);
    return () => cancelAnimationFrame(animId);
  }, [isGrabbed, isWaddling, onDuckSwim, x, isActive]);

  useEffect(() => {
    if (!isActive || !isWaddling || isGrabbed) return;

    let animId: number;
    let lastTime = performance.now();

    const reorbitStep = (currentTime: number) => {
      const delta = Math.min(0.05, (currentTime - lastTime) / 1000);
      lastTime = currentTime;

      const currY = y.get();
      const returnSpeed = 75;
      const nextY = currY - returnSpeed * delta;

      if (duckRef.current && onDuckWaddle) {
        onDuckWaddle(duckRef.current.getBoundingClientRect());
      }

      if (nextY <= ORBIT_LINE_Y) {
        y.set(0);
        setIsWaddling(false);
        if (duckRef.current) {
          const rect = duckRef.current.getBoundingClientRect();
          if (onDuckSplash) {
            onDuckSplash(rect.left + rect.width / 2, rect.top + rect.height * 0.75);
          }
        }
        return;
      }

      y.set(nextY);
      animId = requestAnimationFrame(reorbitStep);
    };

    animId = requestAnimationFrame(reorbitStep);
    return () => cancelAnimationFrame(animId);
  }, [isWaddling, isGrabbed, onDuckSplash, onDuckWaddle, y, isActive]);

  const handleDragStart = () => {
    setIsGrabbed(true);
    setIsWaddling(false);
    setCurrentQuip(null);
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsGrabbed(false);
    const speed = Math.sqrt(info.velocity.x ** 2 + info.velocity.y ** 2);
    const intensity = Math.min(2.8, Math.max(1.0, speed / 200));

    const currentY = y.get();
    const currentX = x.get();

    const heroEl = duckRef.current?.closest('section');
    const heroRect = heroEl ? heroEl.getBoundingClientRect() : null;
    const heroHeight = heroRect ? heroRect.height : (typeof window !== 'undefined' ? window.innerHeight : 800);
    const heroWidth = heroRect ? heroRect.width : (typeof window !== 'undefined' ? window.innerWidth : 1400);

    const topBaseline = heroHeight * (heroWidth < 640 ? 0.28 : 0.44);
    const minY = -topBaseline + 60;
    const maxY = heroHeight - topBaseline - 70;
    const minX = -40;
    const maxX = heroWidth - 60;

    const clampedX = Math.max(minX, Math.min(maxX, currentX));
    const clampedY = Math.max(minY, Math.min(maxY, currentY));

    x.set(clampedX);
    y.set(clampedY);

    const duckRect = duckRef.current ? duckRef.current.getBoundingClientRect() : undefined;
    onDuckDrop(info.point.x, info.point.y, intensity, duckRect);

    if (clampedY > ORBIT_LINE_Y + 12) {
      setIsWaddling(true);
    }
  };

  const currentExpression: DuckExpression = isGrabbed
    ? 'lifted'
    : expression === 'impact'
      ? 'impact'
      : isWaddling
        ? 'happy'
        : 'normal';

  return (
    <motion.div
      ref={duckRef}
      drag
      dragMomentum={false}
      dragElastic={0}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      style={{
        x,
        y,
        touchAction: 'none'
      }}
      animate={{
        scale: isGrabbed ? 1.3 : 1,
        zIndex: isGrabbed ? 70 : 30
      }}
      transition={{
        scale: { duration: 0.12 }
      }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 1.35 }}
      className="absolute top-[28%] sm:top-[44%] left-0 cursor-grab active:cursor-grabbing select-none pointer-events-auto p-4 -m-4"
    >
      <motion.div
        animate={
          isGrabbed
            ? { rotate: 10, y: 0 }
            : isWaddling
              ? {
                rotate: [-6, 6, -6],
                y: [0, -3, 0]
              }
              : currentExpression === 'impact'
                ? { rotate: -8, y: -4 }
                : {
                  y: [0, -7, 0, 5, 0],
                  rotate: [0, -2, 0, 2, 0]
                }
        }
        transition={{
          repeat: isGrabbed || currentExpression === 'impact' ? 0 : Infinity,
          duration: isWaddling ? 0.5 : 3.2,
          ease: 'easeInOut'
        }}
        className="relative group scale-[0.62] sm:scale-100 origin-center"
      >
        <div className="absolute -bottom-2 left-2 right-2 h-5 bg-[#38BDF8]/25 rounded-full blur-md" />
        <motion.div
          animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.9, 1.08, 0.9] }}
          transition={{ repeat: Infinity, duration: 3.0, ease: 'easeInOut' }}
          className="absolute -inset-3 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.25),transparent_65%)]"
        />

        <svg
          width="78"
          height="90"
          viewBox="0 0 78 90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="relative drop-shadow-2xl filter"
        >
          <defs>
            <linearGradient id="astroSuit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F1F5F9" />
              <stop offset="55%" stopColor="#CBD5E1" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="astroVisor" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#7DD3FC" />
            </linearGradient>
            <linearGradient id="jetFlame" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#7DD3FC" />
              <stop offset="50%" stopColor="#38BDF8" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
          </defs>

          <motion.path
            d="M22 76 C22 82 28 86 34 86 C40 86 46 82 46 76 L52 88 C48 94 30 94 26 88 Z"
            fill="url(#jetFlame)"
            animate={{ opacity: [0.55, 1, 0.55], scaleY: [0.9, 1.25, 0.9] }}
            transition={{ repeat: Infinity, duration: 0.45, ease: 'easeInOut' }}
            style={{ transformOrigin: '37px 80px' }}
          />

          <rect x="22" y="36" width="34" height="34" rx="14" fill="url(#astroSuit)" stroke="#94A3B8" strokeWidth="2" />
          <rect x="29" y="46" width="20" height="14" rx="5" fill="#18253D" stroke="#38BDF8" strokeWidth="1.6" />
          <circle cx="35" cy="53" r="2" fill="#38BDF8" />
          <circle cx="43" cy="53" r="2" fill="#7DD3FC" />

          <rect x="14" y="38" width="10" height="26" rx="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <rect x="54" y="38" width="10" height="26" rx="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <circle cx="19" cy="64" r="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.6" />
          <circle cx="59" cy="64" r="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1.6" />

          <rect x="24" y="68" width="12" height="18" rx="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />
          <rect x="42" y="68" width="12" height="18" rx="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="2" />

          <rect x="20" y="28" width="38" height="12" rx="6" fill="#38BDF8" stroke="#1E3A5F" strokeWidth="1.6" />

          <circle cx="39" cy="24" r="21" fill="url(#astroSuit)" stroke="#94A3B8" strokeWidth="2.4" />
          <circle cx="39" cy="24" r="15.5" fill="url(#astroVisor)" stroke="#1E3A5F" strokeWidth="1.6" />
          <path
            d="M28 18 C32 14 40 13 47 16"
            stroke="#FFFFFF"
            strokeWidth="2.4"
            strokeLinecap="round"
            opacity="0.8"
          />

          {currentExpression === 'lifted' ? (
            <>
              <circle cx="34" cy="24" r="3.4" fill="#FFFFFF" />
              <circle cx="45" cy="24" r="3.4" fill="#FFFFFF" />
              <circle cx="34" cy="24" r="1.6" fill="#0B1120" />
              <circle cx="45" cy="24" r="1.6" fill="#0B1120" />
            </>
          ) : currentExpression === 'impact' ? (
            <>
              <path d="M31 21 L37 27 M37 21 L31 27" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M42 21 L48 27 M48 21 L42 27" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
            </>
          ) : currentExpression === 'happy' ? (
            <>
              <path d="M31 25 Q34 21 37 25" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
              <path d="M42 25 Q45 21 48 25" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
            </>
          ) : isBlinking ? (
            <>
              <path d="M32 25 Q34.5 27 37 25" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
              <path d="M42 25 Q44.5 27 47 25" stroke="#FFFFFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            </>
          ) : (
            <>
              <circle cx="34" cy="24" r="2.4" fill="#FFFFFF" />
              <circle cx="45" cy="24" r="2.4" fill="#FFFFFF" />
              <circle cx="34.7" cy="23.4" r="0.8" fill="#0B1120" />
              <circle cx="45.7" cy="23.4" r="0.8" fill="#0B1120" />
            </>
          )}

          <path d="M34 31 Q39 34 44 31" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
        </svg>

        {currentExpression === 'lifted' && (
          <motion.div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#38BDF8] text-[#0B1120] text-xs font-extrabold shadow-lg border border-[#CBD5E1] whitespace-nowrap animate-bounce">
            KWEK!
          </motion.div>
        )}

        {currentExpression === 'impact' && (
          <motion.div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#7DD3FC] text-[#0B1120] text-xs font-extrabold shadow-lg border border-[#7DD3FC] whitespace-nowrap animate-pulse">
            &gt;_&lt; ADUH!
          </motion.div>
        )}

        {isWaddling && currentExpression !== 'impact' && (
          <motion.div className="absolute -top-7 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#38BDF8] text-[#0B1120] text-xs font-extrabold shadow-lg border border-[#7DD3FC] whitespace-nowrap">
            KEMBALI KE AIR!
          </motion.div>
        )}

        {!isGrabbed && !isWaddling && currentExpression !== 'impact' && currentQuip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.75, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.75, y: 6 }}
            className="absolute -top-10 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-2xl bg-[#131C2E]/95 text-[#CBD5E1] text-sm font-bold shadow-xl border border-[#38BDF8] whitespace-nowrap flex items-center gap-1.5 backdrop-blur-md"
          >
            <span className="drop-shadow-xs">{currentQuip}</span>
          </motion.div>
        )}
      </motion.div>
    </motion.div>
  );
};
