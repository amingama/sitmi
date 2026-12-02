import { useEffect, useRef, useState } from 'react';

const CELEBRATION_DURATION_MS = 10000;
const BENVINDU_DURATION_MS = 5000;
const SPAWN_CUTOFF_MS = 8200;

const CONFETTI_COLORS = [
  '#FFD700', // Gold
  '#38BDF8', // Blue
  '#EF4444', // Red
  '#10B981', // Green
  '#FFFFFF', // White
  '#CBD5E1', // Silver
];

const FIREWORK_COLORS = [
  '#FFD700', // Gold
  '#EF4444', // Red
  '#3B82F6', // Blue
  '#22C55E', // Green
  '#FFFFFF', // White
];

function randomRange(min, max) {
  return min + Math.random() * (max - min);
}

function pickColor(palette) {
  return palette[Math.floor(Math.random() * palette.length)];
}

/**
 * Full-screen transparent HTML5 Canvas celebration overlay (confetti, fireworks, sparkles)
 * running for exactly 10 seconds without blocking dashboard interactions.
 */
export default function CelebrationOverlay({ active, onComplete }) {
  const canvasRef = useRef(null);
  const [showBenvindu, setShowBenvindu] = useState(false);

  useEffect(() => {
    if (!active) {
      setShowBenvindu(false);
      return undefined;
    }

    setShowBenvindu(true);
    const benvinduTimer = window.setTimeout(() => {
      setShowBenvindu(false);
    }, BENVINDU_DURATION_MS);

    return () => window.clearTimeout(benvinduTimer);
  }, [active]);

  useEffect(() => {
    if (!active) return undefined;

    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const confetti = [];
    const rockets = [];
    const sparks = [];
    const glints = [];

    const createConfettiPiece = (startY = randomRange(-30, -5)) => ({
      x: randomRange(0, width),
      y: startY,
      w: randomRange(7, 13),
      h: randomRange(4, 8),
      vx: randomRange(-1.4, 1.4),
      vy: randomRange(2.4, 5.2),
      color: pickColor(CONFETTI_COLORS),
      rotation: randomRange(0, Math.PI * 2),
      rotationSpeed: randomRange(-0.14, 0.14),
      wobble: randomRange(0, Math.PI * 2),
      wobbleSpeed: randomRange(0.05, 0.12),
    });

    const createFireworkBurst = (bx, by) => {
      const primaryColor = pickColor(FIREWORK_COLORS);
      const secondaryColor = pickColor(FIREWORK_COLORS);
      const count = 58;

      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + randomRange(-0.08, 0.08);
        const speed = i % 2 === 0 ? randomRange(3.2, 6.8) : randomRange(1.8, 4.4);
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color: i % 3 === 0 ? secondaryColor : primaryColor,
          radius: randomRange(1.6, 3.1),
          alpha: 1,
          decay: randomRange(0.012, 0.022),
          gravity: 0.055,
          drag: 0.975,
        });
      }

      // Add extra sparkling glints around explosion center
      for (let j = 0; j < 14; j += 1) {
        glints.push({
          x: bx + randomRange(-45, 45),
          y: by + randomRange(-45, 45),
          vx: randomRange(-0.8, 0.8),
          vy: randomRange(-0.8, 0.8),
          size: randomRange(3, 6.5),
          color: j % 2 === 0 ? '#FFFFFF' : '#FFD700',
          alpha: 1,
          decay: randomRange(0.015, 0.03),
          twinklePhase: randomRange(0, Math.PI * 2),
        });
      }
    };

    const launchRocket = () => {
      const startX = randomRange(width * 0.12, width * 0.88);
      rockets.push({
        x: startX,
        y: height + 10,
        vx: randomRange(-1.2, 1.2),
        vy: randomRange(-12.5, -9.2),
        targetY: randomRange(height * 0.14, height * 0.48),
        color: pickColor(FIREWORK_COLORS),
        trail: [],
      });
    };

    // Initial celebratory burst immediately upon entering dashboard
    for (let i = 0; i < 90; i += 1) {
      confetti.push(createConfettiPiece(randomRange(-height * 0.25, 0)));
    }
    createFireworkBurst(width * 0.25, height * 0.28);
    createFireworkBurst(width * 0.75, height * 0.24);
    launchRocket();
    launchRocket();

    const startTime = performance.now();
    let lastRocketAt = startTime;
    let lastSparkleAt = startTime;
    let rafId = 0;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      window.cancelAnimationFrame(rafId);
      ctx.clearRect(0, 0, width, height);
      onComplete?.();
    };

    const hardStopTimer = window.setTimeout(finish, CELEBRATION_DURATION_MS);

    const drawSparkle = (x, y, size, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = Math.max(0, alpha);
      ctx.fillStyle = color;
      ctx.shadowBlur = 10;
      ctx.shadowColor = color;
      ctx.translate(x, y);
      ctx.beginPath();
      for (let i = 0; i < 4; i += 1) {
        const angle = (i * Math.PI) / 2;
        ctx.lineTo(Math.cos(angle) * size, Math.sin(angle) * size);
        ctx.lineTo(
          Math.cos(angle + Math.PI / 4) * (size * 0.28),
          Math.sin(angle + Math.PI / 4) * (size * 0.28)
        );
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const renderFrame = (now) => {
      const elapsed = now - startTime;
      if (elapsed >= CELEBRATION_DURATION_MS) {
        finish();
        return;
      }

      const canSpawn = elapsed < SPAWN_CUTOFF_MS;
      const fadeOutMultiplier =
        elapsed > 8600 ? Math.max(0, 1 - (elapsed - 8600) / (CELEBRATION_DURATION_MS - 8600)) : 1;

      ctx.clearRect(0, 0, width, height);

      // Spawn ongoing confetti
      if (canSpawn && confetti.length < 165) {
        for (let i = 0; i < 3; i += 1) {
          confetti.push(createConfettiPiece());
        }
      }

      // Launch periodic fireworks from different positions
      if (canSpawn && now - lastRocketAt > 520) {
        launchRocket();
        if (Math.random() > 0.45) {
          launchRocket();
        }
        lastRocketAt = now;
      }

      // Ambient festive sparkles
      if (canSpawn && now - lastSparkleAt > 140 && glints.length < 48) {
        glints.push({
          x: randomRange(width * 0.05, width * 0.95),
          y: randomRange(height * 0.08, height * 0.72),
          vx: randomRange(-0.4, 0.4),
          vy: randomRange(-0.6, 0.4),
          size: randomRange(3.5, 7),
          color: pickColor(['#FFFFFF', '#FFD700', '#38BDF8']),
          alpha: 0.95,
          decay: randomRange(0.018, 0.032),
          twinklePhase: randomRange(0, Math.PI * 2),
        });
        lastSparkleAt = now;
      }

      // Update & draw confetti
      for (let i = confetti.length - 1; i >= 0; i -= 1) {
        const p = confetti[i];
        p.wobble += p.wobbleSpeed;
        p.x += p.vx + Math.sin(p.wobble) * 0.85;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        if (p.y > height + 24) {
          confetti.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = 0.92 * fadeOutMultiplier;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(Math.cos(p.wobble) * 0.7 + 0.3, 1);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      }

      // Update & draw firework rockets
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 8) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;

        ctx.save();
        ctx.globalAlpha = 0.9 * fadeOutMultiplier;
        for (let t = 0; t < r.trail.length; t += 1) {
          const point = r.trail[t];
          ctx.fillStyle = r.color;
          ctx.globalAlpha = ((t + 1) / r.trail.length) * 0.65 * fadeOutMultiplier;
          ctx.beginPath();
          ctx.arc(point.x, point.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.globalAlpha = fadeOutMultiplier;
        ctx.fillStyle = '#FFFFFF';
        ctx.shadowBlur = 12;
        ctx.shadowColor = r.color;
        ctx.beginPath();
        ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        if (r.y <= r.targetY || r.vy >= -1.2) {
          createFireworkBurst(r.x, r.y);
          rockets.splice(i, 1);
        }
      }

      // Update & draw firework explosion sparks
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        s.vx *= s.drag;
        s.vy = s.vy * s.drag + s.gravity;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = s.alpha * fadeOutMultiplier;
        ctx.fillStyle = s.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Update & draw sparkling light glints
      for (let i = glints.length - 1; i >= 0; i -= 1) {
        const g = glints[i];
        g.x += g.vx;
        g.y += g.vy;
        g.twinklePhase += 0.25;
        g.alpha -= g.decay;

        if (g.alpha <= 0.02) {
          glints.splice(i, 1);
          continue;
        }

        const pulse = 0.65 + 0.35 * Math.sin(g.twinklePhase);
        drawSparkle(g.x, g.y, g.size * pulse, g.color, g.alpha * fadeOutMultiplier);
      }

      rafId = window.requestAnimationFrame(renderFrame);
    };

    rafId = window.requestAnimationFrame(renderFrame);

    return () => {
      window.clearTimeout(hardStopTimer);
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      ctx.clearRect(0, 0, width, height);
    };
  }, [active, onComplete]);

  if (!active) {
    return null;
  }

  return (
    <>
      <canvas
        ref={canvasRef}
        className="celebration-overlay"
        aria-hidden="true"
      />
      {showBenvindu && (
        <div className="benvindu-3d-stage" aria-hidden="true">
          <div className="benvindu-3d-text" data-text="Benvindu">
            Benvindu
          </div>
        </div>
      )}
    </>
  );
}
