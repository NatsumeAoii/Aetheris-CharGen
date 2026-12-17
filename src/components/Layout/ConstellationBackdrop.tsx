import { useEffect, useRef } from 'react';

interface Star {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

function createStars(width: number, height: number): Star[] {
  const area = width * height;
  const count = Math.max(48, Math.min(96, Math.floor(area / 18000)));
  const stars: Star[] = [];

  for (let i = 0; i < count; i += 1) {
    const angle = (i * 137.508 * Math.PI) / 180;
    const radius = Math.sqrt((i + 1) / count);
    stars.push({
      x: ((Math.cos(angle) * radius * 0.48 + 0.5) * width + width) % width,
      y: ((Math.sin(angle) * radius * 0.48 + 0.5) * height + height) % height,
      vx: (Math.sin(i * 12.9898) * 0.18),
      vy: (Math.cos(i * 78.233) * 0.18),
      r: 1 + ((i % 5) * 0.35),
      phase: i * 0.7,
    });
  }

  return stars;
}

function readGold(): [number, number, number] {
  const value = getComputedStyle(document.documentElement).getPropertyValue('--rgb-gold').trim();
  const parts = value.split(/\s+/).map((part) => Number.parseFloat(part));
  if (parts.length === 3 && parts.every((part) => Number.isFinite(part))) {
    return [parts[0], parts[1], parts[2]];
  }
  return [200, 162, 74];
}

export function ConstellationBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const isReduced = () =>
      reduceMotion.matches || document.documentElement.dataset.motion === 'reduced';

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: Star[] = [];
    let frame = 0;
    let pointerX = -9999;
    let pointerY = -9999;
    let targetX = -9999;
    let targetY = -9999;
    let pointerActive = false;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
      pointerX = width / 2;
      pointerY = height / 2;
      targetX = pointerX;
      targetY = pointerY;
    };

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      pointerActive = true;
    };

    const onLeave = () => {
      pointerActive = false;
    };

    const draw = (time: number) => {
      const [r, g, b] = readGold();
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      context.clearRect(0, 0, width, height);

      if (!isReduced()) {
        pointerX += (targetX - pointerX) * 0.08;
        pointerY += (targetY - pointerY) * 0.08;
      } else {
        pointerX = width / 2;
        pointerY = height / 2;
      }

      const linkDistance = Math.min(170, Math.max(120, width * 0.12));
      const cursorDistance = 220;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i];

        if (!isReduced()) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.x < -20) star.x = width + 20;
          if (star.x > width + 20) star.x = -20;
          if (star.y < -20) star.y = height + 20;
          if (star.y > height + 20) star.y = -20;
        }

        const dxCursor = star.x - pointerX;
        const dyCursor = star.y - pointerY;
        const distCursor = Math.hypot(dxCursor, dyCursor);
        const cursorInfluence = pointerActive ? Math.max(0, 1 - distCursor / cursorDistance) : 0;

        if (!isReduced() && cursorInfluence > 0) {
          star.x += (dxCursor / (distCursor || 1)) * cursorInfluence * 0.35;
          star.y += (dyCursor / (distCursor || 1)) * cursorInfluence * 0.35;
        }

        const twinkle = isReduced()
          ? 0.75
          : 0.55 + ((Math.sin(time * 0.0012 + star.phase) + 1) / 2) * 0.45;
        const alpha = Math.min(1, (isLight ? 0.62 : 0.35) + twinkle * 0.45 + cursorInfluence * 0.35);
        const radius = star.r + cursorInfluence * 1.8;

        context.beginPath();
        context.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha})`;
        context.arc(star.x, star.y, radius, 0, Math.PI * 2);
        context.fill();

        if (cursorInfluence > 0.05) {
          context.beginPath();
          context.fillStyle = `rgba(${r}, ${g}, ${b}, ${cursorInfluence * (isLight ? 0.16 : 0.12)})`;
          context.arc(star.x, star.y, radius * 4.5, 0, Math.PI * 2);
          context.fill();
        }

        for (let j = i + 1; j < stars.length; j += 1) {
          const other = stars[j];
          const dx = star.x - other.x;
          const dy = star.y - other.y;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDistance) continue;

          const proximity = 1 - dist / linkDistance;
          const otherCursor = Math.hypot(other.x - pointerX, other.y - pointerY);
          const lineBoost = pointerActive && (distCursor < cursorDistance || otherCursor < cursorDistance) ? 0.12 : 0;
          const lineAlpha = proximity * ((isLight ? 0.3 : 0.12) + lineBoost);

          context.beginPath();
          context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha})`;
          context.lineWidth = isLight ? 1 : 0.8;
          context.moveTo(star.x, star.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }

        if (pointerActive && distCursor < cursorDistance) {
          const lineAlpha = (1 - distCursor / cursorDistance) * (isLight ? 0.46 : 0.28);
          context.beginPath();
          context.strokeStyle = `rgba(${r}, ${g}, ${b}, ${lineAlpha})`;
          context.lineWidth = isLight ? 1.2 : 1;
          context.moveTo(star.x, star.y);
          context.lineTo(pointerX, pointerY);
          context.stroke();
        }
      }

      if (pointerActive && !isReduced()) {
        const glow = context.createRadialGradient(pointerX, pointerY, 0, pointerX, pointerY, 180);
        glow.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${isLight ? 0.16 : 0.16})`);
        glow.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
        context.fillStyle = glow;
        context.fillRect(pointerX - 180, pointerY - 180, 360, 360);
      }

      frame = window.requestAnimationFrame(draw);
    };

    resize();
    frame = window.requestAnimationFrame(draw);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div className="cathedral-atmosphere__backdrop constellation-backdrop" aria-hidden="true">
      <canvas ref={canvasRef} className="constellation-bg-canvas" />
    </div>
  );
}
