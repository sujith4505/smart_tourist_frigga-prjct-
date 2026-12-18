import { useEffect, useRef } from 'react';
export default function ParticleBg() {
  const ref = useRef();
  useEffect(() => {
    const c = ref.current, x = c.getContext('2d'); let w, h, raf; const colors = ['#94a3b8', '#3b82f6', '#ef4444', '#cbd5e1'];
    const size = () => { w = c.width = innerWidth; h = c.height = innerHeight; }; size(); addEventListener('resize', size);
    const pts = Array.from({ length: 45 }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .3, vy: (Math.random() - .5) * .3, c: colors[Math.floor(Math.random() * 4)] }));
    const draw = () => {
      x.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x = (p.x + p.vx + w) % w; p.y = (p.y + p.vy + h) % h;
        for (let j = i + 1; j < pts.length; j++) { const q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y); if (d < 170) { x.strokeStyle = `rgba(148,163,184,${.18 * (1 - d / 170)})`; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); } }
        x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, 2.5, 0, 7); x.fill();
      }); raf = requestAnimationFrame(draw);
    };
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
    return () => { cancelAnimationFrame(raf); removeEventListener('resize', size); };
  }, []);
  return <canvas ref={ref} className="bg" aria-hidden />;
}
