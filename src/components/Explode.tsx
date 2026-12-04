import { useRef, useState } from 'react';
import { X } from 'lucide-react';
import { inr, parts, type PartKey } from '../data';

// bottom → top order of the exploded stack
const stack: { key: PartKey; label: string; w: number; h: number }[] = [
  { key: 'case', label: 'Case', w: 400, h: 270 },
  { key: 'psu', label: 'Power supply', w: 170, h: 100 },
  { key: 'storage', label: 'Storage', w: 120, h: 70 },
  { key: 'mobo', label: 'Motherboard', w: 300, h: 220 },
  { key: 'ram', label: 'Memory', w: 190, h: 40 },
  { key: 'cpu', label: 'Processor', w: 70, h: 70 },
  { key: 'cooler', label: 'Cooler', w: 110, h: 110 },
  { key: 'gpu', label: 'Graphics card', w: 260, h: 64 },
];
const place: Partial<Record<PartKey, [number, number]>> = { psu: [-90, 60], storage: [95, 70], ram: [50, -40], cpu: [-20, -20], cooler: [-20, -20], gpu: [0, 50] };

export default function Explode({ sel, onClose }: { sel: Partial<Record<PartKey, string>>; onClose: () => void }) {
  const [p, setP] = useState(0);
  const [locked, setLocked] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const [hi, setHi] = useState<PartKey | null>(null);
  const at = (e: React.PointerEvent) => {
    const r = bar.current!.getBoundingClientRect();
    return Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
  };
  const shown = Math.round(p * (stack.length - 1)) + 1;

  return (
    <div className="explode" role="dialog" aria-label="Open up your PC">
      <button className="explode-close" onClick={onClose} aria-label="Close"><X size={26} /></button>
      <div className="explode-scene">
        <div className="xs-world" style={{ transform: `scale(.66) rotateX(62deg) rotateZ(-38deg) translateY(120px)` }}>
          {stack.map((s, i) => {
            const part = parts[s.key].find((x) => x.id === sel[s.key]);
            const off = place[s.key] || [0, 0];
            const z = i * 78 * p;
            const vis = i < shown;
            return (
              <div key={s.key} className={`xs-plate ${s.key} ${part ? 'has' : ''} ${hi === s.key ? 'hi' : ''}`}
                style={{ width: s.w, height: s.h, marginLeft: -s.w / 2 + off[0], marginTop: -s.h / 2 + off[1], transform: `translateZ(${z}px)`, opacity: vis ? 1 : 0 }}
                onMouseEnter={() => setHi(s.key)} onMouseLeave={() => setHi(null)}>
                {s.key === 'cooler' && <i className="fan" />}
                {s.key === 'ram' && <><b /><b /></>}
                {s.key === 'gpu' && <><i className="fan" /><i className="fan" /></>}
                {s.key === 'mobo' && <em />}
              </div>
            );
          })}
        </div>
        <ul className="xs-labels">
          {[...stack].reverse().map((s) => {
            const i = stack.indexOf(s);
            const part = parts[s.key].find((x) => x.id === sel[s.key]);
            return (
              <li key={s.key} className={`${i < shown ? 'on' : ''} ${hi === s.key ? 'hi' : ''}`} onMouseEnter={() => setHi(s.key)} onMouseLeave={() => setHi(null)}>
                <small>{s.label}</small><b>{part ? part.name : 'Not chosen'}</b>{part && <span>{inr(part.price)}</span>}
              </li>
            );
          })}
        </ul>
      </div>
      <div className="xs-bar-wrap">
        <span>Open up</span>
        <div ref={bar} className="xs-bar" onPointerMove={(e) => { if (!locked) setP(at(e)); else if (e.buttons) setP(at(e)); }}
          onPointerDown={(e) => { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); setP(at(e)); setLocked(true); }} onPointerLeave={() => !locked && setP(0)} onDoubleClick={() => { setLocked(false); setP(0); }}>
          <i style={{ width: `${p * 100}%` }} />
          <u style={{ left: `${p * 100}%` }} />
          {stack.map((s, k) => <s key={s.key} style={{ left: `${(k / (stack.length - 1)) * 100}%` }} className={k < shown ? 'on' : ''} />)}
        </div>
        <small>{locked ? 'Drag to adjust · double-click to reset' : 'Hover along the bar — the further you go, the more parts separate'}</small>
      </div>
    </div>
  );
}
