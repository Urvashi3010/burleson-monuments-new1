import { useEffect, useRef } from 'react';

/**
 * Slow drifting motes, like dust caught in late afternoon light.
 * Canvas is paused whenever it scrolls out of view, and never runs at all
 * for visitors who prefer reduced motion.
 */
export default function Motes() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    const ctx = canvas.getContext('2d');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = null;
    let time = 0;

    function size() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function makeParticle(seeded) {
      return {
        x: Math.random() * width,
        y: seeded ? Math.random() * height : height + Math.random() * 80,
        r: 0.5 + Math.random() * 1.7,
        speed: 0.08 + Math.random() * 0.26,
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.12 + Math.random() * 0.42,
      };
    }

    function build() {
      size();
      const count = Math.min(70, Math.round(width / 22));
      particles = Array.from({ length: count }, () => makeParticle(true));
    }

    function draw() {
      time += 0.006;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        p.y -= p.speed;
        p.x += Math.sin(time + p.phase) * p.sway * 0.16;

        if (p.y < -20) {
          particles[i] = makeParticle(false);
          continue;
        }

        const glow = 0.55 + 0.45 * Math.sin(time * 2 + p.phase);
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226,205,168,${(p.alpha * glow).toFixed(3)})`;
        ctx.fill();
      }

      frameId = requestAnimationFrame(draw);
    }

    build();
    draw();

    const onResize = () => build();
    window.addEventListener('resize', onResize);

    let observer;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            if (frameId === null) draw();
          } else if (frameId !== null) {
            cancelAnimationFrame(frameId);
            frameId = null;
          }
        },
        { threshold: 0 }
      );
      observer.observe(canvas);
    }

    return () => {
      if (frameId !== null) cancelAnimationFrame(frameId);
      window.removeEventListener('resize', onResize);
      if (observer) observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="motes" aria-hidden="true" />;
}
