import { useState } from 'react';
import { Copy, Check, Tag } from 'lucide-react';
import { offers } from '../data';

export default function Offers() {
  const [copied, setCopied] = useState('');
  const copy = async (code: string) => {
    try { await navigator.clipboard.writeText(code); } catch { /* clipboard may be unavailable */ }
    setCopied(code);
    setTimeout(() => setCopied(''), 1600);
  };
  return (
    <main className="page">
      <h1 className="page-title">Deals &amp; Promotions</h1>
      <p className="muted">Unlock promotional codes and more discounts on your favourite electronics.</p>
      <div className="offers">
        {offers.map((o) => (
          <article key={o.code} className="offer">
            <span className="offer-badge"><Tag size={11} /> {o.badge}</span>
            <h3>{o.title}</h3>
            <p>{o.desc}</p>
            {o.min && <small>{o.min}</small>}
            <div className="offer-foot">
              <code>{o.code}</code>
              <button className="cta-blue sm" onClick={() => copy(o.code)}>{copied === o.code ? <><Check size={13} /> Copied</> : <><Copy size={13} /> Copy Code</>}</button>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
