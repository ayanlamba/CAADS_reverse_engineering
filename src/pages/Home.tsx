import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ShieldCheck, Zap, RotateCcw, Headset, Copy } from 'lucide-react';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { categories, products } from '../data';
import { Photo, useReveal } from '../Photo';
import { useStore } from '../store';

const phrases = ['Free express delivery over ₹5,000', '7-day replacement', 'Genuine serial numbers', 'No-cost EMI on cards', 'Ships in 24 hours', 'Sealed manufacturer warranty'];
const Row = ({ rev }: { rev?: boolean }) => (
  <div className={`tick-row ${rev ? 'rev' : ''}`}>
    {[...phrases, ...phrases].map((t, i) => <span key={i}>{t}<i>+</i></span>)}
  </div>
);

const STORY = 'We carry fewer devices than a marketplace — on purpose. Every one is sourced from the brand, checked against its serial, and shipped sealed with the full warranty. Less scrolling. More certainty.';
function Story() {
  const ref = useRef<HTMLParagraphElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const r = ref.current?.getBoundingClientRect();
      if (!r) return;
      const vh = window.innerHeight;
      setP(Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.55))));
    };
    f();
    window.addEventListener('scroll', f, { passive: true });
    return () => window.removeEventListener('scroll', f);
  }, []);
  const words = STORY.split(' ');
  return (
    <p className="story-text" ref={ref}>
      {words.map((w, i) => <span key={i} style={{ opacity: 0.22 + 0.78 * Math.min(1, Math.max(0, p * (words.length + 4) - i) / 4) }}>{w} </span>)}
    </p>
  );
}

function Countdown() {
  const target = new Date('2027-01-10T00:00:00').getTime();
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const t = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(t); }, []);
  let s = Math.max(0, Math.floor((target - now) / 1000));
  const d = Math.floor(s / 86400); s %= 86400;
  const h = Math.floor(s / 3600); s %= 3600;
  const m = Math.floor(s / 60); s %= 60;
  const cell = (v: number, l: string) => <div><b>{String(v).padStart(2, '0')}</b><small>{l}</small></div>;
  return <div className="count">{cell(d, 'DAYS')}{cell(h, 'HRS')}{cell(m, 'MIN')}{cell(s, 'SEC')}</div>;
}

export default function Home() {
  useReveal();
  const rail = useRef<HTMLDivElement>(null);
  const { notify } = useStore();
  const scroll = (d: number) => rail.current?.scrollBy({ left: d * 320, behavior: 'smooth' });
  const buying = [...products].sort((a, b) => b.reviews - a.reviews);
  const count = (slug: string) => products.filter((p) => p.category === slug).length;
  const spans = ['s6', 's3', 's3', 's4', 's4', 's4'];

  return (
    <main className="home">
      <Hero />
      <div className="ticker"><Row /><Row rev /></div>

      <section className="story">
        <span className="eyebrow">— WHY NEXORA</span>
        <Story />
        <div className="stats reveal">
          {[['24', 'Flagship devices in stock'], ['6', 'Curated categories'], ['24h', 'Dispatch window'], ['7-day', 'Replacement guarantee']].map(([n, l]) => (
            <div key={l}><b>{n}</b><small>{l}</small></div>
          ))}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head reveal">
          <h2 className="h2">Six aisles. <em>Nothing filler.</em></h2>
          <p className="muted">Six departments, hand-picked. Tap an aisle to browse.</p>
        </div>
        <div className="tiles reveal">
          {categories.map((c, i) => {
            const prod = products.find((p) => p.category === c.slug)!;
            return (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className={`tile ${spans[i]}`} style={{ ['--tone' as string]: c.tone[1] }}>
                <Photo src={c.img} alt={c.name} kind={prod.kind} tone={c.tone} className="tile-art" />
                <span className="tile-count">{count(c.slug)}</span>
                <span className="tile-label">{c.name}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="sec">
        <div className="sec-head reveal">
          <h2 className="h2">What people are <em>actually</em> buying</h2>
          <div className="arrows"><button onClick={() => scroll(-1)} aria-label="Previous"><ChevronLeft size={20} /></button><button onClick={() => scroll(1)} aria-label="Next"><ChevronRight size={20} /></button></div>
        </div>
        <div className="rail reveal" ref={rail}>{buying.slice(0, 10).map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </section>

      <section className="sec">
        <div className="launch reveal">
          <div>
            <span className="eyebrow light">SPECIAL LAUNCH</span>
            <h2 className="h2 light">Make it <em>your first device.</em></h2>
            <p>Get 10% off on your first order. Minimum ₹5,000.</p>
            <div className="launch-code">
              <code>NEXORA10</code>
              <button onClick={() => { navigator.clipboard?.writeText('NEXORA10'); notify('Code copied'); }} aria-label="Copy code"><Copy size={17} /></button>
              <Link to="/products" className="cta-pill small">Start shopping</Link>
            </div>
          </div>
          <Countdown />
        </div>
        <div className="feats reveal">
          {[[ShieldCheck, 'Sealed & genuine', 'Sourced from the brand and checked against its serial.'], [Zap, 'Express by default', 'Ships in 24 hours, free over ₹5,000.'], [RotateCcw, '7-day replacement', 'Not right? We swap it, no arguments.'], [Headset, 'Humans on call', 'Real people on the line, not a script.']].map(([I, t, d]) => {
            const Ic = I as typeof ShieldCheck;
            return <div key={t as string}><Ic size={26} /><b>{t as string}</b><small>{d as string}</small></div>;
          })}
        </div>
      </section>

      <section className="sec partners">
        <span className="eyebrow">AUTHORISED PARTNERS</span>
        <div className="brands reveal">{['Samsung', 'Sony', 'OnePlus', 'BOSE', 'Apple'].map((b) => <span key={b}>{b}</span>)}</div>
      </section>

      <section className="sec reviews">
        <span className="eyebrow">CUSTOMER REVIEWS</span>
        <blockquote className="reveal">“Arrived sealed, serial matched, <em>and it was at my door the next day.</em>”<cite>— Verified buyer, Bengaluru</cite></blockquote>
        <div className="rev-row reveal">
          {['“Finally a store that carries fewer things and gets them right.”', '“The replacement window made me brave enough to try it.”', '“Support picked up on the second ring.”'].map((q) => <p key={q}>{q}</p>)}
        </div>
      </section>
    </main>
  );
}
