import { useEffect, useRef } from 'react';

interface GoldenConfettiProps {
  burstKey: number;
}

interface ConfettiParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  rotation: number;
  rotationSpeed: number;
  tiltPhase: number;
  tiltSpeed: number;
  swayPhase: number;
  swaySpeed: number;
  color: string;
  highlight: string;
  shape: 'ribbon' | 'diamond' | 'spark';
  alpha: number;
}

const GOLD_PALETTE: ReadonlyArray<{ color: string; highlight: string }> = [
  { color: '#C9A353', highlight: '#FFF3C4' },
  { color: '#EBD397', highlight: '#FFFDF2' },
  { color: '#D9B45F', highlight: '#F8E7B2' },
  { color: '#B58932', highlight: '#F0D388' },
  { color: '#F5E2AD', highlight: '#FFFFFF' },
  { color: '#FAF7F0', highlight: '#EBD397' },
];

export function GoldenConfetti({ burstKey }: GoldenConfettiProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (burstKey <= 0) return;
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const originX = width * 0.5;
    const originY = height * 0.52;
    const particleCount = width < 640 ? 95 : 135;

    const particles: ConfettiParticle[] = Array.from({ length: particleCount }, (_, i) => {
      const palette = GOLD_PALETTE[i % GOLD_PALETTE.length];
      // Two cohesive layers: central celebratory burst from the envelope + gentle upper golden rain
      const isBurst = i < particleCount * 0.68;
      const angle = isBurst
        ? -Math.PI / 2 + (Math.random() - 0.5) * 1.95
        : Math.PI / 2 + (Math.random() - 0.5) * 0.4;
      const speed = isBurst ? 4.8 + Math.random() * 7.8 : 1.2 + Math.random() * 2.2;

      const shapeRoll = Math.random();
      const shape: ConfettiParticle['shape'] =
        shapeRoll < 0.62 ? 'ribbon' : shapeRoll < 0.86 ? 'diamond' : 'spark';

      return {
        x: isBurst ? originX + (Math.random() - 0.5) * 110 : Math.random() * width,
        y: isBurst ? originY + (Math.random() - 0.5) * 40 : -20 - Math.random() * height * 0.35,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isBurst ? 2.4 : 0),
        width: shape === 'spark' ? 3.5 + Math.random() * 2.5 : 6 + Math.random() * 6,
        height: shape === 'ribbon' ? 10 + Math.random() * 8 : 6 + Math.random() * 6,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.14,
        tiltPhase: Math.random() * Math.PI * 2,
        tiltSpeed: 0.08 + Math.random() * 0.12,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.025 + Math.random() * 0.035,
        color: palette.color,
        highlight: palette.highlight,
        shape,
        alpha: 1,
      };
    });

    const durationMs = 4600;
    const startTime = performance.now();
    let rafId = 0;

    const renderFrame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);

      ctx.clearRect(0, 0, width, height);

      const globalFade = progress > 0.72 ? Math.max(0, 1 - (progress - 0.72) / 0.28) : 1;
      let anyVisible = false;

      for (const p of particles) {
        // Gentle air resistance and graceful gravity
        p.vx *= 0.985;
        p.vy = Math.min(p.vy + 0.135, 5.2);
        p.swayPhase += p.swaySpeed;
        p.tiltPhase += p.tiltSpeed;
        p.rotation += p.rotationSpeed;

        p.x += p.vx + Math.sin(p.swayPhase) * 0.75;
        p.y += p.vy;

        if (p.y < height + 40 && globalFade > 0.01) {
          anyVisible = true;
        }

        const tiltScale = Math.cos(p.tiltPhase);
        const shimmer = Math.abs(tiltScale) > 0.72;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(1, Math.max(0.18, Math.abs(tiltScale)));
        ctx.globalAlpha = p.alpha * globalFade;
        ctx.fillStyle = shimmer ? p.highlight : p.color;

        if (p.shape === 'ribbon') {
          ctx.fillRect(-p.width / 2, -p.height / 2, p.width, p.height);
        } else if (p.shape === 'diamond') {
          ctx.beginPath();
          ctx.moveTo(0, -p.height / 2);
          ctx.lineTo(p.width / 2, 0);
          ctx.lineTo(0, p.height / 2);
          ctx.lineTo(-p.width / 2, 0);
          ctx.closePath();
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, p.width * 0.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.restore();
      }

      if (progress < 1 && anyVisible) {
        rafId = window.requestAnimationFrame(renderFrame);
      } else {
        ctx.clearRect(0, 0, width, height);
      }
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      ctx.clearRect(0, 0, width, height);
    };
  }, [burstKey]);

  if (burstKey <= 0) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[60] pointer-events-none"
    />
  );
}
