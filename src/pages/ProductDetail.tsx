import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, Star, ZoomIn, X, ShoppingBag } from 'lucide-react';
import { catBySlug, inr, productBySlug } from '../data';
import { Photo } from '../Photo';
import BoseShot from '../BoseShot';
import { useStore } from '../store';

function BoseImg() {
  const [bad, setBad] = useState(false);
  return bad ? <BoseShot /> : <img className="detail-img" src="/img/p8.jpg" alt="Bose QuietComfort headphones" onError={() => setBad(true)} />;
}

export default function ProductDetail() {
  const { slug } = useParams();
  const p = productBySlug(slug);
  const { wishlist, toggleWish, addToCart } = useStore();
  const [color, setColor] = useState(0);
  const [zoom, setZoom] = useState(false);
  if (!p) return <main className="page narrow"><h1 className="page-title">Product not found</h1><Link to="/products" className="cta-blue">Back to catalogue</Link></main>;
  const cat = catBySlug(p.category)!;
  const isBose = p.slug === 'bose-quietcomfort-45';
  const liked = wishlist.includes(p.id);
  const colors = p.colors;
  const Media = ({ big }: { big?: boolean }) => (
    <div className={`detail-art ${big ? 'big' : ''}`}>
      {isBose ? <BoseImg /> : <Photo src={p.img} alt={p.name} kind={p.kind} tone={p.tone} className="detail-img" />}
    </div>
  );
  return (
    <main className="page detail-page">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link><ChevronRight size={15} /><Link to="/products">Products</Link><ChevronRight size={15} />
        <Link to={`/products?category=${p.category}`}>{cat.name}</Link><ChevronRight size={15} /><span>{p.name}</span>
      </nav>
      <div className="detail">
        <div className="detail-media" data-cursor="Zoom" onClick={() => setZoom(true)}>
          <Media />
          <button className="zoom-btn" aria-label="Zoom image"><ZoomIn size={20} /></button>
        </div>
        <div className="detail-info">
          <button className={`heart big ${liked ? 'on' : ''}`} onClick={() => toggleWish(p.id)} aria-label="Toggle wishlist" aria-pressed={liked}><Heart size={22} fill={liked ? 'currentColor' : 'none'} /></button>
          <span className="brand-blue">{p.brand.toUpperCase()}</span>
          <h1 className="detail-title">{p.name}</h1>
          <div className="stars">
            {[1, 2, 3, 4, 5].map((i) => <Star key={i} size={22} fill={i <= Math.floor(p.rating) ? '#f5a524' : '#d9dbe3'} stroke="none" />)}
            <b>{p.rating}</b><span>({p.reviews} customer reviews)</span>
          </div>
          <hr />
          <div className="price-row">
            <b className="price">{inr(p.price)}</b>
            {p.mrp && <s>{inr(p.mrp)}</s>}
            <span className="gst">+ 18% GST at checkout</span>
          </div>
          <hr />
          <p className="detail-desc">{p.desc}</p>
          <p className="color-label">COLOR: <b>{colors[color].toUpperCase()}</b></p>
          <div className="colors">
            {colors.map((c, i) => <button key={c} className={`chip ${i === color ? 'on' : ''}`} onClick={() => setColor(i)} aria-pressed={i === color}>{c}</button>)}
          </div>
          <button className="cta-blue buy" onClick={() => addToCart(p.id)}><ShoppingBag size={15} /> Add to bag</button>
        </div>
      </div>
      {zoom && (
        <div className="lightbox" onClick={() => setZoom(false)}>
          <button aria-label="Close zoom"><X size={20} /></button>
          <div onClick={(e) => e.stopPropagation()}><Media big /></div>
        </div>
      )}
    </main>
  );
}
