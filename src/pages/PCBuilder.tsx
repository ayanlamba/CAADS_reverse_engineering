import { useState } from 'react';
import { AlertTriangle, Layers } from 'lucide-react';
import Explode from '../components/Explode';
import { inr, parts, partLabels, type PartKey } from '../data';

type Sel = Partial<Record<PartKey, string>>;

export default function PCBuilder() {
  const [sel, setSel] = useState<Sel>({ cpu: 'c3', mobo: 'm1', ram: 'r1' });
  const [active, setActive] = useState<PartKey>('cpu');
  const [open, setOpen] = useState(false);
  const get = (k: PartKey) => parts[k].find((p) => p.id === sel[k]);

  // Conservative checks derived from the data itself: CPU socket ↔ board socket, board memory type ↔ RAM type.
  const warn: Partial<Record<PartKey, string>> = {};
  const cpu = get('cpu'), mobo = get('mobo'), ram = get('ram');
  if (cpu && mobo && cpu.socket !== mobo.socket) {
    warn.cpu = warn.mobo = `Socket mismatch: ${cpu.name} is ${cpu.socket}, ${mobo.name} is ${mobo.socket}`;
  }
  if (mobo && ram && mobo.mem !== ram.mem) {
    warn.mobo = (warn.mobo ? warn.mobo + '. ' : '') + `Memory mismatch: board takes ${mobo.mem}`;
    warn.ram = `Memory mismatch: ${ram.name} is ${ram.mem}, board takes ${mobo.mem}`;
  }
  const total = (Object.keys(sel) as PartKey[]).reduce((s, k) => s + (get(k)?.price || 0), 0);
  const chosen = Object.values(sel).filter(Boolean).length;

  return (
    <main className="page builder-page">
      <div className="builder-head"><h1 className="page-title">Build your PC</h1><button className="open-up" onClick={() => setOpen(true)}><Layers size={24} /> Open up</button></div>
      <div className="builder">
        <aside className="b-list">
          {partLabels.map(({ key, label }) => {
            const part = get(key);
            return (
              <button key={key} className={`b-row ${active === key ? 'on' : ''}`} onClick={() => setActive(key)}>
                <span><b>{label}</b><small>{part ? part.name : 'Not chosen'}</small></span>
                {warn[key] && <span className="warn" title={warn[key]}><AlertTriangle size={13} /></span>}
              </button>
            );
          })}
        </aside>

        <section className="b-options">
          {parts[active].map((p) => (
            <button key={p.id} className={`opt ${sel[active] === p.id ? 'on' : ''}`} onClick={() => setSel((s) => ({ ...s, [active]: p.id }))} aria-pressed={sel[active] === p.id}>
              <span className="brand-blue">{p.brand.toUpperCase()}</span>
              <b>{p.name}</b>
              <span className="specs">{p.specs.map((s) => <em key={s}>{s}</em>)}</span>
              <span className="opt-foot"><b>{inr(p.price)}</b><small>{p.stock} left</small></span>
            </button>
          ))}
        </section>

        <aside className="b-preview">
          <svg viewBox="0 0 120 200" className="tower" aria-hidden="true">
            <rect x="22" y="8" width="76" height="184" rx="8" fill="#2a2c34" /><rect x="30" y="16" width="60" height="168" rx="4" fill="#15161b" />
            <circle cx="60" cy="52" r="14" fill="none" stroke={sel.cooler ? '#4058E8' : '#3a3d4a'} strokeWidth="3" />
            <rect x="38" y="90" width="44" height="14" rx="3" fill={sel.gpu ? '#4058E8' : '#3a3d4a'} />
            <rect x="38" y="116" width="44" height="6" rx="2" fill={sel.ram ? '#7b5cf0' : '#3a3d4a'} />
            <rect x="38" y="160" width="44" height="12" rx="3" fill={sel.psu ? '#54B9D6' : '#3a3d4a'} />
          </svg>
          <button className="open-up small" onClick={() => setOpen(true)}><Layers size={20} /> Open up</button>
          <div className="b-total"><small>{chosen} of {partLabels.length} chosen</small><b>{inr(total)}</b></div>
        </aside>
      </div>
      {open && <Explode sel={sel} onClose={() => setOpen(false)} />}
    </main>
  );
}
