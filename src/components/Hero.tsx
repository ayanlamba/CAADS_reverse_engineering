import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MousePointer2 } from 'lucide-react';
import { categories } from '../data';
import { Photo } from '../Photo';

const heroImg: Record<string, string> = { smartphones: '/img/hero-smartphones.jpg', laptops: '/img/hero-laptops.jpg', tablets: '/img/hero-tablets.jpg' };
const STEP = 360 / categories.length;
const cardBg: Record<string, string> = {
  smartphones: 'linear-gradient(160deg,#f4f6fa,#c9d1de)',
  laptops: 'linear-gradient(160deg,#3b2a8c,#14102e)',
  headphones: 'linear-gradient(160deg,#e9e2d8,#9a8a76)',
  smartwatches: 'linear-gradient(160deg,#cfd2d8,#7a7f8c)',
  tablets: 'linear-gradient(160deg,#eef1ff,#a8b4f0)',
  accessories: 'linear-gradient(160deg,#ef5a43,#b32a1e)',
};

export default function Hero() {
  const [angle, setAngle] = useState(0);
  const [drag, setDrag] = useState(false);
  const [hover, setHover] = useState(false);
  const start = useRef({ x: 0, a: 0 });
  const active = ((Math.round(-angle / STEP) % 6) + 6) % 6;
  const cat = categories[active];

  const goTo = useCallback((i: number) => {
    setAngle((a) => {
      const cur = Math.round(-a / STEP);
      let d = i - (((cur % 6) + 6) % 6);
      if (d > 3) d -= 6;
      if (d < -3) d += 6;
      return -(cur + d) * STEP;
    });
  }, []);

  useEffect(() => {
    if (drag || hover) return;
    const t = setInterval(() => setAngle((a) => a - STEP), 6500);
    return () => clearInterval(t);
  }, [drag, hover]);

  const down = (e: React.PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    start.current = { x: e.clientX, a: angle };
    setDrag(true);
  };
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const move = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    setTilt({ x: ((e.clientX - r.left) / r.width - 0.5) * 8, y: ((e.clientY - r.top) / r.height - 0.5) * -6 });
    if (drag) setAngle(start.current.a + (e.clientX - start.current.x) * 0.22);
  };
  const up = () => { if (drag) { setDrag(false); setAngle((a) => Math.round(a / STEP) * STEP); } };

  const h = cat.hero;
  return (
    <section className="hero" onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
      <div className="hero-glow" style={{ ['--accent' as string]: cat.accent }} />
      <div className="hero-top"><span className="hero-count">{String(active + 1).padStart(2, '0')} / 06</span><span className="hero-cat" style={{ color: cat.accent }}>{cat.name.toUpperCase()}</span></div>

      <div className="hero-stage" data-cursor="Drag" onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="hero-floor" />
        <div className="ring" style={{ transform: `rotateX(${-6 + tilt.y}deg) rotateY(${angle + tilt.x}deg)`, transition: drag ? 'none' : 'transform 1s cubic-bezier(.2,.8,.2,1)' }}>
          {categories.map((c, i) => (
            <div key={c.slug} className={`ring-card ${i === active ? 'on' : ''}`} style={{ transform: `rotateY(${i * STEP}deg) translateZ(var(--ringR))`, background: cardBg[c.slug], ['--accent' as string]: c.accent }}>
              <Photo src={heroImg[c.slug] || c.img} alt={c.name} kind={c.kind} tone={c.tone} className="ring-art" />
            </div>
          ))}
        </div>
      </div>

      <div className="hero-copy" key={cat.slug}>
        <h1 className="hero-title">
          {h.pre} <em>{h.em}</em>{h.post ? <> {h.post}</> : null}
        </h1>
        <p>{h.sub}</p>
        <div className="hero-cta">
          <Link to={`/products?category=${cat.slug}`} className="cta-pill">{h.cta}<span style={{ background: cat.accent }}><ArrowRight size={18} /></span></Link>
          <Link to="/products" className="cta-link">Browse all 6 categories</Link>
        </div>
      </div>

      <div className="hero-rail">
        {categories.map((c, i) => (
          <button key={c.slug} className={i === active ? 'on' : ''} onClick={() => goTo(i)}>
            <small>{String(i + 1).padStart(2, '0')}</small><span>{c.name}</span>
            <i key={i === active ? angle : 0} />
          </button>
        ))}
        <span className="rail-hint"><MousePointer2 size={16} /> DRAG THE RING</span>
        <span className="rail-scroll">SCROLL <i /></span>
      </div>
    </section>
  );
}
