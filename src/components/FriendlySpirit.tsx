import { useEffect, useRef } from 'react';

interface SpiritProps {
  speed?: number;
  size?: number;
  particleCount?: number;
  enabled?: boolean;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
}

export default function FriendlySpirit({
  speed = 0.08,
  size = 40,
  particleCount = 30,
  enabled = true,
}: SpiritProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!enabled) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let pos = { x: -100, y: -100 };
    let target = { x: -100, y: -100 };
    let opacity = 0;
    let targetOpacity = 0;
    let time = 0;
    let rafId: number;
    let timeoutId: number | null = null;

    const particles: Particle[] = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      targetOpacity = 1;

      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        targetOpacity = 0;
      }, 2000);
    };
    window.addEventListener('mousemove', handleMouseMove);

    const getThemeColors = () => {
      const theme = document.documentElement.getAttribute('data-theme');
      if (theme === 'light') {
        return {
          body: 'rgba(179, 119, 255, 0.5)',
          glow: '#B377FF',
          particle: 'rgba(179, 119, 255, 0.4)',
          eyeWhite: 'rgba(255, 255, 255, 0.9)',
          pupil: '#1e293b',
        };
      }
      return {
        body: 'rgba(206, 183, 255, 0.6)',
        glow: '#CEB7FF',
        particle: 'rgba(126, 241, 246, 0.4)',
        eyeWhite: 'rgba(255, 255, 255, 0.9)',
        pupil: '#1e293b',
      };
    };

    const spawnParticle = () => {
      if (particles.length >= particleCount) return;
      particles.push({
        x: pos.x + (Math.random() - 0.5) * size * 0.5,
        y: pos.y + size * 0.3,
        vx: (Math.random() - 0.5) * 0.5,
        vy: Math.random() * 0.5 + 0.2,
        life: 0,
        maxLife: 40 + Math.random() * 30,
        size: 2 + Math.random() * 3,
      });
    };

    const drawGhost = (colors: ReturnType<typeof getThemeColors>) => {
      const s = size;
      const floatY = Math.sin(time * 0.03) * 4;
      const x = pos.x;
      const y = pos.y + floatY;

      ctx.save();
      ctx.globalAlpha = opacity;

      ctx.shadowColor = colors.glow;
      ctx.shadowBlur = 20;

      ctx.beginPath();
      ctx.moveTo(x, y - s * 0.45);
      ctx.bezierCurveTo(
        x - s * 0.45, y - s * 0.45,
        x - s * 0.45, y - s * 0.1,
        x - s * 0.45, y + s * 0.1
      );

      const waveCount = 4;
      const waveWidth = (s * 0.9) / waveCount;
      for (let i = 0; i < waveCount; i++) {
        const wx = x - s * 0.45 + i * waveWidth;
        const waveOffset = Math.sin(time * 0.05 + i) * 3;
        ctx.quadraticCurveTo(
          wx + waveWidth * 0.5, y + s * 0.25 + waveOffset,
          wx + waveWidth, y + s * 0.1
        );
      }

      ctx.bezierCurveTo(
        x + s * 0.45, y - s * 0.1,
        x + s * 0.45, y - s * 0.45,
        x, y - s * 0.45
      );
      ctx.closePath();

      const gradient = ctx.createRadialGradient(x, y - s * 0.1, 0, x, y - s * 0.1, s * 0.5);
      gradient.addColorStop(0, colors.body);
      gradient.addColorStop(1, colors.glow + '33');
      ctx.fillStyle = gradient;
      ctx.fill();

      ctx.shadowBlur = 0;

      const eyeY = y - s * 0.15;
      const eyeSpacing = s * 0.15;
      const eyeRadius = s * 0.08;
      const pupilRadius = s * 0.04;

      ctx.fillStyle = colors.eyeWhite;
      ctx.beginPath();
      ctx.arc(x - eyeSpacing, eyeY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + eyeSpacing, eyeY, eyeRadius, 0, Math.PI * 2);
      ctx.fill();

      const dx = target.x - x;
      const dy = target.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const lookX = dist > 0 ? (dx / dist) * pupilRadius * 0.5 : 0;
      const lookY = dist > 0 ? (dy / dist) * pupilRadius * 0.5 : 0;

      ctx.fillStyle = colors.pupil;
      ctx.beginPath();
      ctx.arc(x - eyeSpacing + lookX, eyeY + lookY, pupilRadius, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(x + eyeSpacing + lookX, eyeY + lookY, pupilRadius, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawParticles = (colors: ReturnType<typeof getThemeColors>) => {
      ctx.save();
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.life >= p.maxLife) {
          particles.splice(i, 1);
          continue;
        }

        const lifeRatio = 1 - p.life / p.maxLife;
        ctx.globalAlpha = opacity * lifeRatio * 0.6;
        ctx.fillStyle = colors.particle;
        ctx.shadowColor = colors.glow;
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * lifeRatio, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const dx = target.x - pos.x;
      const dy = target.y - pos.y;
      pos.x += dx * speed;
      pos.y += dy * speed;

      opacity += (targetOpacity - opacity) * 0.05;

      time++;

      if (time % 3 === 0 && opacity > 0.1) {
        spawnParticle();
      }

      const colors = getThemeColors();

      drawParticles(colors);
      drawGhost(colors);

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafId);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [enabled, speed, size, particleCount]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="friendly-spirit-canvas"
      aria-hidden="true"
    />
  );
}
