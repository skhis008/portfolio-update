import { useState, useRef, useCallback, useImperativeHandle, forwardRef } from 'react';
import { motion } from 'framer-motion';
import type { PanInfo } from 'framer-motion';
import type { DuckExpression } from './SwimmingDuck';

export interface HeroPhysicsStageHandle {
  handleDuckDrop: (clientX: number, clientY: number, velocity: number) => void;
  handleDuckSwim: (duckX: number, duckY: number) => void;
  duckExpression: DuckExpression;
}

interface LetterData {
  id: string;
  char: string;
  wordIdx: number;
  letterIdx: number;
  posX: number;
  posY: number;
  wobble: number;
}

const INITIAL_LETTERS: Omit<LetterData, 'posX' | 'posY' | 'wobble'>[] = [
  { id: 'a1', char: 'A', wordIdx: 0, letterIdx: 0 },
  { id: 'l1', char: 'L', wordIdx: 0, letterIdx: 1 },
  { id: 'i1', char: 'I', wordIdx: 0, letterIdx: 2 },
  { id: 'f1', char: 'F', wordIdx: 0, letterIdx: 3 },
  { id: 'f2', char: 'F', wordIdx: 1, letterIdx: 0 },
  { id: 'a2', char: 'A', wordIdx: 1, letterIdx: 1 },
  { id: 'h1', char: 'H', wordIdx: 1, letterIdx: 2 },
  { id: 'r1', char: 'R', wordIdx: 1, letterIdx: 3 },
  { id: 'i2', char: 'I', wordIdx: 1, letterIdx: 4 },
  { id: 'o1', char: 'O', wordIdx: 2, letterIdx: 0 },
  { id: 'c1', char: 'C', wordIdx: 2, letterIdx: 1 },
  { id: 't1', char: 'T', wordIdx: 2, letterIdx: 2 },
  { id: 'a3', char: 'A', wordIdx: 2, letterIdx: 3 },
  { id: 'v1', char: 'V', wordIdx: 2, letterIdx: 4 },
  { id: 'i3', char: 'I', wordIdx: 2, letterIdx: 5 },
  { id: 'a4', char: 'A', wordIdx: 2, letterIdx: 6 },
  { id: 'n1', char: 'N', wordIdx: 2, letterIdx: 7 },
  { id: 't2', char: 'T', wordIdx: 2, letterIdx: 8 },
  { id: 'o2', char: 'O', wordIdx: 2, letterIdx: 9 },
];

interface HeroPhysicsStageProps {
  onSplash: (clientX: number, clientY: number, intensity: number) => void;
  onRipple: (clientX: number, clientY: number, size?: number) => void;
  onDuckExpressionChange?: (expression: DuckExpression) => void;
}

export const HeroPhysicsStage = forwardRef<HeroPhysicsStageHandle, HeroPhysicsStageProps>(
  ({ onSplash, onRipple, onDuckExpressionChange }, ref) => {
    const [letters, setLetters] = useState<LetterData[]>(() =>
      INITIAL_LETTERS.map((item) => ({
        ...item,
        posX: 0,
        posY: 0,
        wobble: 0
      }))
    );
    const [activeGrabbedId, setActiveGrabbedId] = useState<string | null>(null);
    const [duckExpression, setDuckExpression] = useState<DuckExpression>('normal');
    const duckImpactTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastRippleTimeRef = useRef<number>(0);
    const returnTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastLetterHitTimeRef = useRef<Record<string, number>>({});

    const updateDuckExpression = useCallback((expr: DuckExpression) => {
      setDuckExpression(expr);
      if (onDuckExpressionChange) {
        onDuckExpressionChange(expr);
      }
    }, [onDuckExpressionChange]);

    const resolveCollisions = useCallback(
      (sourceId: string, centerX: number, centerY: number, intensity: number = 1): boolean => {
        let didHitAny = false;
        const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;
        const minThreshold = isMobile ? 65 : 130;
        const maxStageX = typeof window !== 'undefined' ? Math.max(160, window.innerWidth * 0.44) : 400;
        const maxStageY = typeof window !== 'undefined' ? Math.max(140, window.innerHeight * 0.32) : 220;

        setLetters((prev) => {
          return prev.map((other) => {
            if (other.id === sourceId) return other;

            const otherEl = document.getElementById(`letter-${other.id}`);
            if (!otherEl) return other;

            const otherRect = otherEl.getBoundingClientRect();
            const otherCenterX = otherRect.left + otherRect.width / 2;
            const otherCenterY = otherRect.top + otherRect.height / 2;

            let dx = otherCenterX - centerX;
            let dy = otherCenterY - centerY;
            let dist = Math.sqrt(dx ** 2 + dy ** 2);

            if (dist < 1) {
              dx = (Math.random() - 0.5) * 50 || 30;
              dy = (Math.random() - 0.5) * 50 || 30;
              dist = Math.sqrt(dx ** 2 + dy ** 2);
            }

            if (dist < minThreshold) {
              didHitAny = true;
              const overlap = (minThreshold - dist) / minThreshold;
              const force = overlap * (isMobile ? 35 : 70) * Math.max(0.8, intensity);

              const pushX = (dx / dist) * force;
              const pushY = (dy / dist) * (force * 0.85);
              const wobbleAngle = (dx > 0 ? 10 : -10) * overlap * Math.max(0.8, intensity);

              onRipple(otherCenterX, otherCenterY, 55);

              return {
                ...other,
                posX: Math.max(-maxStageX, Math.min(maxStageX, other.posX + pushX)),
                posY: Math.max(-maxStageY, Math.min(maxStageY, other.posY + pushY)),
                wobble: wobbleAngle
              };
            }

            return other;
          });
        });

        // settle wobble rotation back to 0 without resetting posX and posY
        if (returnTimeoutRef.current) clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = setTimeout(() => {
          setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
        }, 700);

        return didHitAny;
      },
      [onRipple]
    );

    const handleLetterDragStart = (id: string) => {
      setActiveGrabbedId(id);
    };

    const handleLetterDragEnd = (
      id: string,
      _e: MouseEvent | TouchEvent | PointerEvent,
      info: PanInfo
    ) => {
      setActiveGrabbedId(null);
      const speed = Math.sqrt(info.velocity.x ** 2 + info.velocity.y ** 2);
      const intensity = Math.min(2.8, Math.max(0.9, speed / 200));

      onSplash(info.point.x, info.point.y, intensity);

      const droppedEl = document.getElementById(`letter-${id}`);
      if (!droppedEl) return;
      const droppedRect = droppedEl.getBoundingClientRect();
      const droppedCenterX = droppedRect.left + droppedRect.width / 2;
      const droppedCenterY = droppedRect.top + droppedRect.height / 2;

      const maxStageX = typeof window !== 'undefined' ? Math.max(160, window.innerWidth * 0.44) : 400;
      const maxStageY = typeof window !== 'undefined' ? Math.max(140, window.innerHeight * 0.32) : 220;

      setLetters((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            const nextX = Math.max(-maxStageX, Math.min(maxStageX, item.posX + info.offset.x));
            const nextY = Math.max(-maxStageY, Math.min(maxStageY, item.posY + info.offset.y));
            return {
              ...item,
              posX: nextX,
              posY: nextY,
              wobble: 0
            };
          }
          return item;
        })
      );

      resolveCollisions(id, droppedCenterX, droppedCenterY, intensity);

      setTimeout(() => {
        setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
      }, 600);
    };

    const handleLetterDoubleClick = (id: string) => {
      setLetters((prev) =>
        prev.map((item) => {
          if (item.id === id) {
            return {
              ...item,
              posX: 0,
              posY: 0,
              wobble: 0
            };
          }
          return item;
        })
      );
    };

    const handleDuckDrop = (clientX: number, clientY: number, velocity: number) => {
      onSplash(clientX, clientY, velocity);

      const didHit = resolveCollisions('duck', clientX, clientY, velocity * 1.3);

      if (didHit) {
        updateDuckExpression('impact');
        if (duckImpactTimeoutRef.current) clearTimeout(duckImpactTimeoutRef.current);
        duckImpactTimeoutRef.current = setTimeout(() => {
          updateDuckExpression('normal');
        }, 1100);
      } else {
        updateDuckExpression('normal');
      }

      setTimeout(() => {
        setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
      }, 600);
    };

    const handleDuckSwim = (duckX: number, duckY: number) => {
      // ripple rate
      const now = performance.now();
      if (now - lastRippleTimeRef.current > 380) {
        lastRippleTimeRef.current = now;
        onRipple(duckX, duckY, 45);
      }

      let didHitLetter = false;

      // letter collision check with per-letter hit cooldown to prevent runaway acceleration
      setLetters((prev) => {
        let moved = false;
        const isMobile = typeof window !== 'undefined' ? window.innerWidth < 640 : false;
        const hitThreshold = isMobile ? 60 : 110;
        const maxStageX = typeof window !== 'undefined' ? Math.max(160, window.innerWidth * 0.44) : 400;
        const maxStageY = typeof window !== 'undefined' ? Math.max(140, window.innerHeight * 0.32) : 220;

        const updated = prev.map((letter) => {
          const lastHit = lastLetterHitTimeRef.current[letter.id] || 0;
          if (now - lastHit < 1100) return letter;

          const el = document.getElementById(`letter-${letter.id}`);
          if (!el) return letter;

          const rect = el.getBoundingClientRect();
          const letterCenterX = rect.left + rect.width / 2;
          const letterCenterY = rect.top + rect.height / 2;

          const dx = letterCenterX - duckX;
          const dy = letterCenterY - duckY;
          const dist = Math.sqrt(dx ** 2 + dy ** 2);

          if (dist < hitThreshold && dist > 0) {
            moved = true;
            didHitLetter = true;
            lastLetterHitTimeRef.current[letter.id] = now;

            const pushY = dy >= 0 ? (isMobile ? 14 : 26) : (isMobile ? -14 : -26);
            const pushX = dx >= 0 ? (isMobile ? 12 : 22) : (isMobile ? -8 : -14);
            const wobble = dy >= 0 ? 9 : -9;

            onRipple(letterCenterX, letterCenterY, 55);

            return {
              ...letter,
              posX: Math.max(-maxStageX, Math.min(maxStageX, letter.posX + pushX)),
              posY: Math.max(-maxStageY, Math.min(maxStageY, letter.posY + pushY)),
              wobble
            };
          }

          return letter;
        });

        return moved ? updated : prev;
      });

      if (didHitLetter) {
        updateDuckExpression('impact');
        if (duckImpactTimeoutRef.current) clearTimeout(duckImpactTimeoutRef.current);
        duckImpactTimeoutRef.current = setTimeout(() => {
          updateDuckExpression('normal');
        }, 900);

        if (returnTimeoutRef.current) clearTimeout(returnTimeoutRef.current);
        returnTimeoutRef.current = setTimeout(() => {
          setLetters((prev) => prev.map((l) => ({ ...l, wobble: 0 })));
        }, 800);
      }
    };

    useImperativeHandle(ref, () => ({
      handleDuckDrop,
      handleDuckSwim,
      resetLetters: () => {
        setLetters(INITIAL_LETTERS.map((item) => ({ ...item, posX: 0, posY: 0, wobble: 0 })));
      },
      duckExpression
    }));

    const word1 = letters.filter((l) => l.wordIdx === 0);
    const word2 = letters.filter((l) => l.wordIdx === 1);
    const word3 = letters.filter((l) => l.wordIdx === 2);

    const renderLetter = (letter: LetterData) => {
      const isGrabbed = activeGrabbedId === letter.id;
      const floatDelay = (letter.wordIdx * 3 + letter.letterIdx) * 0.14;
      return (
        <motion.div
          key={letter.id}
          id={`letter-${letter.id}`}
          drag
          dragMomentum={false}
          dragElastic={0}
          onDragStart={() => handleLetterDragStart(letter.id)}
          onDragEnd={(e, info) => handleLetterDragEnd(letter.id, e, info)}
          onDoubleClick={() => handleLetterDoubleClick(letter.id)}
          style={{ touchAction: 'none' }}
          animate={{
            x: letter.posX,
            y: letter.posY,
            rotate: isGrabbed ? (letter.letterIdx % 2 === 0 ? 5 : -5) : letter.wobble,
            scale: isGrabbed ? 1.2 : 1,
            zIndex: isGrabbed ? 60 : 20
          }}
          transition={{
            type: 'spring',
            stiffness: 130,
            damping: 28,
            mass: 0.8
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 1.08 }}
          className="relative inline-block cursor-grab active:cursor-grabbing select-none p-0.5 min-[390px]:p-1 sm:p-1.5 md:p-2 mx-0 min-[390px]:mx-0.5 sm:mx-1 md:mx-1.5 pointer-events-auto"
        >
          <motion.div
            animate={isGrabbed ? { y: -12 } : { y: [0, -8, 0] }}
            transition={
              isGrabbed
                ? { type: 'spring', stiffness: 280, damping: 30 }
                : {
                  repeat: Infinity,
                  duration: 7.2,
                  delay: floatDelay,
                  ease: 'easeInOut'
                }
            }
            className="relative"
          >
            <span className="relative z-10 block text-[clamp(2rem,7.5vw,6rem)] leading-none font-black text-[#F8FAFC] tracking-tight">
              {letter.char}
            </span>
          </motion.div>
        </motion.div>
      );
    };

    return (
      <div className="relative z-20 w-full flex flex-col items-center justify-center">
        <div className="flex max-w-full flex-col items-center justify-center gap-y-0.5 sm:gap-y-1 py-1 sm:py-5 px-1">
          <div className="flex max-w-full flex-wrap items-center justify-center gap-x-2 sm:gap-x-5 md:gap-x-8 lg:gap-x-10">
            <div className="flex items-center justify-center">
              {word1.map(renderLetter)}
            </div>
            <div className="flex items-center justify-center">
              {word2.map(renderLetter)}
            </div>
          </div>
          <div className="flex items-center justify-center">
            {word3.map(renderLetter)}
          </div>
        </div>
      </div>
    );
  }
);

HeroPhysicsStage.displayName = 'HeroPhysicsStage';
