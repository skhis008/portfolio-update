import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef } from 'react';
import { useAnimationActive } from '../../hooks/useAnimationActive';

export interface OceanHeroHandle {
  triggerSplash: (x: number, y: number, intensity?: number) => void;
  triggerRipple: (x: number, y: number, size?: number) => void;
}

interface Star {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  speed: number;
  phase: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  decay: number;
  hue: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  speed: number;
}

export const OceanHeroCanvas = forwardRef<OceanHeroHandle, { className?: string }>(
  ({ className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const starsRef = useRef<Star[]>([]);
    const particlesRef = useRef<Particle[]>([]);
    const ripplesRef = useRef<Ripple[]>([]);
    const animRef = useRef<number | null>(null);
    const timeRef = useRef(0);
    const isActive = useAnimationActive(canvasRef);

    const seedStars = useCallback((width: number, height: number) => {
      const count = Math.min(320, Math.floor((width * height) / 5200));
      starsRef.current = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 1.35 + 0.25,
        alpha: Math.random() * 0.65 + 0.25,
        speed: Math.random() * 0.35 + 0.08,
        phase: Math.random() * Math.PI * 2
      }));
    }, []);

    const resize = useCallback(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(1.5, window.devicePixelRatio || 1);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars(rect.width, rect.height);
    }, [seedStars]);

    const triggerSplash = (clientX: number, clientY: number, intensity = 1) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ripplesRef.current.push({
        x,
        y,
        radius: 4,
        maxRadius: Math.min(260, rect.width * 0.42) * Math.max(0.7, intensity),
        alpha: 0.95,
        speed: 4.2 * Math.max(0.6, intensity)
      });

      const count = Math.floor(18 * Math.max(0.7, intensity));
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.3;
        const speed = (1.6 + Math.random() * 3.4) * Math.max(0.7, intensity);
        particlesRef.current.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          radius: Math.random() * 2.1 + 0.8,
          alpha: 1,
          decay: 0.015 + Math.random() * 0.014,
          hue: Math.random() > 0.5 ? 212 : 26
        });
      }
    };

    const triggerRipple = (clientX: number, clientY: number, size = 90) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      ripplesRef.current.push({
        x: clientX - rect.left,
        y: clientY - rect.top,
        radius: 2,
        maxRadius: Math.max(30, size),
        alpha: 0.7,
        speed: 2.6
      });
    };

    useImperativeHandle(ref, () => ({ triggerSplash, triggerRipple }));

    useEffect(() => {
      if (!isActive) return;
      resize();
      window.addEventListener('resize', resize);

      const render = (now: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext('2d');
        if (!canvas || !ctx) return;

        const rect = canvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const delta = Math.min(2, (now - timeRef.current) / 16.67 || 1);
        timeRef.current = now;

        ctx.clearRect(0, 0, width, height);

        for (const star of starsRef.current) {
          star.y += star.speed * delta;
          if (star.y > height + 2) {
            star.y = -2;
            star.x = Math.random() * width;
          }
          const twinkle = 0.55 + 0.45 * Math.sin(now / 780 + star.phase);
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(226, 232, 240, ${star.alpha * twinkle})`;
          ctx.fill();
        }

        ripplesRef.current = ripplesRef.current.filter((ripple) => {
          ripple.radius += ripple.speed * delta;
          ripple.alpha -= 0.008 * delta;
          if (ripple.alpha <= 0 || ripple.radius >= ripple.maxRadius) return false;
          ctx.beginPath();
          ctx.arc(ripple.x, ripple.y, ripple.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(56, 189, 248, ${ripple.alpha})`;
          ctx.lineWidth = 1.4;
          ctx.stroke();
          return true;
        });

        particlesRef.current = particlesRef.current.filter((particle) => {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          particle.vx *= 0.985;
          particle.vy *= 0.985;
          particle.alpha -= particle.decay * delta;
          if (particle.alpha <= 0) return false;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${particle.hue}, 95%, 72%, ${particle.alpha})`;
          ctx.fill();
          return true;
        });

        animRef.current = requestAnimationFrame(render);
      };

      animRef.current = requestAnimationFrame(render);
      return () => {
        window.removeEventListener('resize', resize);
        if (animRef.current !== null) cancelAnimationFrame(animRef.current);
      };
    }, [isActive, resize]);

    return (
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full ${className}`}
        style={{
          background:
            'radial-gradient(circle at 22% 28%, rgba(56,189,248,0.20) 0%, rgba(56,189,248,0) 55%), radial-gradient(circle at 82% 62%, rgba(56,189,248,0.14) 0%, rgba(56,189,248,0) 48%)'
        }}
      />
    );
  }
);
