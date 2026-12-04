import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Radio, X } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { categories, products, inr } from '../data';

const MAX = 200000;
interface F { category: string; brand: string; price: number; rating: number }
const blank: F = { category: 'all', brand: 'all', price: MAX, rating: 0 };
const brands = [...new Set(products.map((p) => p.brand))].sort();

export default function Products() {
  const [sp, setSp] = useSearchParams();
  const q = (sp.get('q') || '').toLowerCase();
  const onlyNew = sp.get('new') === '1';
  const catParam = sp.get('category') || 'all';

  const [applied, setApplied] = useState<F>({ ...blank, category: catParam });
  const [draft, setDraft] = useState<F>({ ...blank, category: catParam });
  const [drawer, setDrawer] = useState(false);

  // category chosen from the header / hero / footer links
  useEffect(() => {
    setApplied((a) => ({ ...a, category: catParam }));
    setDraft((d) => ({ ...d, category: catParam }));
  }, [catParam]);

  const scope = useMemo(() => products.filter((p) => (onlyNew ? p.isNew : true) && (!q || (p.name + p.brand + p.category).toLowerCase().includes(q))), [q, onlyNew]);
  const list = scope.filter((p) =>
    (applied.category === 'all' || p.category === applied.category) &&
    (applied.brand === 'all' || p.brand === applied.brand) &&
    p.price <= applied.price && p.rating >= applied.rating);

  const apply = () => {
    setApplied(draft); setDrawer(false);
    const n = new URLSearchParams(sp);
    if (draft.category === 'all') n.delete('category'); else n.set('category', draft.category);
    setSp(n, { replace: true });
  };
  const reset = () => { setDraft(blank); setApplied(blank); const n = new URLSearchParams(sp); n.delete('category'); setSp(n, { replace: true }); };
  const set = (k: Partial<F>) => setDraft((d) => ({ ...d, ...k }));

  const Radio_ = ({ on, label, onClick }: { on: boolean; label: string; onClick: () => void }) => (
    <button type="button" className={`radio ${on ? 'on' : ''}`} onClick={onClick} role="radio" aria-checked={on}><i />{label}</button>
  );

  return (
    <main className="page">
      <span className="eyebrow">ALL COLLECTIONS</span>
      <h1 className="page-title">Explore Catalogue</h1>
      <p className="muted">Showing {list.length} of {scope.length} premium electronics{q ? ` for “${q}”` : ''}{onlyNew ? ' · New in' : ''}</p>

      <button className="filter-toggle" onClick={() => setDrawer(true)}><SlidersHorizontal size={14} /> Filters</button>
      <div className="cat-layout">
        <aside className={`filters ${drawer ? 'open' : ''}`}>
          <div className="filters-head">
            <b><SlidersHorizontal size={14} /> Filters</b>
            <button onClick={reset}>Reset</button>
            <button className="close-f" onClick={() => setDrawer(false)} aria-label="Close filters"><X size={16} /></button>
          </div>
          <h5>CATEGORY</h5>
          <Radio_ on={draft.category === 'all'} label="All Categories" onClick={() => set({ category: 'all' })} />
          {[...categories].sort((a, b) => a.name.localeCompare(b.name)).map((c) => <Radio_ key={c.slug} on={draft.category === c.slug} label={c.name} onClick={() => set({ category: c.slug })} />)}
          <h5>BRAND</h5>
          <Radio_ on={draft.brand === 'all'} label="All Brands" onClick={() => set({ brand: 'all' })} />
          {brands.map((b) => <Radio_ key={b} on={draft.brand === b} label={b} onClick={() => set({ brand: b })} />)}
          <h5>PRICE RANGE</h5>
          <input type="range" min={1000} max={MAX} step={1000} value={draft.price} onChange={(e) => set({ price: +e.target.value })} aria-label="Maximum price" />
          <div className="range-lab"><span>₹1,000</span><span>Up to {inr(draft.price)}</span></div>
          <h5>CUSTOMER RATING</h5>
          {[4, 3, 2].map((r) => <Radio_ key={r} on={draft.rating === r} label={`${r} Stars & Above`} onClick={() => set({ rating: r })} />)}
          <button className="cta-blue wide" onClick={apply}>Apply Filters</button>
        </aside>

        <section className="grid">
          {list.length ? list.map((p) => <ProductCard key={p.id} p={p} />) : <p className="muted empty">No devices match these filters. <button className="link" onClick={reset}>Reset</button></p>}
        </section>
      </div>
    </main>
  );
}
