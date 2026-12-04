import { Link } from 'react-router-dom';
import { Heart, Plus, Star } from 'lucide-react';
import { inr, type Product } from '../data';
import { useStore } from '../store';
import { Photo } from '../Photo';

export default function ProductCard({ p }: { p: Product }) {
  const { wishlist, toggleWish, addToCart } = useStore();
  const liked = wishlist.includes(p.id);
  return (
    <article className="pcard">
      <Link to={`/products/${p.slug}`} className="pcard-img" >
        {p.isNew && <span className="tag-new">NEW</span>}
        <Photo src={p.img} alt={p.name} kind={p.kind} tone={p.tone} className="pcard-art" />
      </Link>
      <button className={`heart ${liked ? 'on' : ''}`} onClick={() => toggleWish(p.id)} aria-label={liked ? 'Remove from wishlist' : 'Add to wishlist'} aria-pressed={liked}>
        <Heart size={18} fill={liked ? 'currentColor' : 'none'} />
      </button>
      <div className="pcard-meta">
        <span className="brand">{p.brand}</span>
        <span className="rate"><Star size={14} fill="#f5a524" stroke="#f5a524" /> {p.rating} <em>({p.reviews})</em></span>
      </div>
      <Link to={`/products/${p.slug}`} className="pcard-name">{p.name}</Link>
      <div className="pcard-buy">
        <b>{inr(p.price)}</b>
        <button className="add-btn" onClick={() => addToCart(p.id)} aria-label={`Add ${p.name} to bag`}><Plus size={18} /></button>
      </div>
    </article>
  );
}
