import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { Search, Heart, ShoppingBag, ChevronDown, X, Menu, Smartphone, Laptop, Headphones, Watch, Tablet, Plug, ArrowRight } from 'lucide-react';
import { categories, products, inr, type CatSlug } from '../data';
import { useStore } from '../store';
import { Photo } from '../Photo';

export const Logo = ({ size = 30 }: { size?: number }) => (
  <Link to="/" className="logo" aria-label="nexora home">
    <span className="logo-mark" style={{ width: size, height: size, fontSize: size * 0.55 }}>N</span>
    <span className="logo-word">nexora</span>
  </Link>
);

const catIcon: Record<CatSlug, JSX.Element> = {
  smartphones: <Smartphone size={20} />, laptops: <Laptop size={20} />, headphones: <Headphones size={20} />,
  smartwatches: <Watch size={20} />, tablets: <Tablet size={20} />, accessories: <Plug size={20} />,
};
const iconColor: Record<CatSlug, string> = {
  smartphones: '#4058E8', laptops: '#7b5cf0', headphones: '#E65BA7', smartwatches: '#17a673', tablets: '#e08a1e', accessories: '#54B9D6',
};

export default function Header() {
  const { pathname, search } = useLocation();
  const nav = useNavigate();
  const { wishlist, cart, user, signOut, setPanel } = useStore();
  const [umenu, setUmenu] = useState(false);
  const [shop, setShop] = useState(false);
  const [spot, setSpot] = useState<CatSlug>('smartphones');
  const [mobile, setMobile] = useState(false);
  const [q, setQ] = useState('');
  const [sfocus, setSfocus] = useState(false);
  const leave = useRef<number>();
  const dark = pathname === '/';
  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  useEffect(() => { setShop(false); setMobile(false); setSfocus(false); }, [pathname]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setShop(false);
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? products.filter((p) => (p.name + p.brand + p.category).toLowerCase().includes(s)).slice(0, 5) : [];
  }, [q]);
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (q.trim()) { nav(`/products?q=${encodeURIComponent(q.trim())}`); setSfocus(false); }
  };
  const open = () => { window.clearTimeout(leave.current); setShop(true); };
  const close = () => { leave.current = window.setTimeout(() => setShop(false), 180); };
  const spotCat = categories.find((c) => c.slug === spot)!;
  const spotProd = products.find((p) => p.category === spot)!;

  return (
    <header className={`hdr ${dark ? 'hdr-dark' : 'hdr-light'}`}>
      <div className="hdr-in">
        <Logo />
        <nav className="hdr-nav">
          <div onMouseEnter={open} onMouseLeave={close}>
            <button className={`nav-link ${shop ? 'on' : ''}`} onClick={() => setShop((s) => !s)} aria-expanded={shop}>
              Shop <ChevronDown size={16} className={shop ? 'flip' : ''} />
            </button>
          </div>
          <Link className={`nav-link ${pathname === '/products' && search.includes('new=1') ? 'active' : ''}`} to="/products?new=1">New in</Link>
          <NavLink className="nav-link" to="/pc-builder">PC Builder</NavLink>
          <NavLink className="nav-link" to="/offers">Offers</NavLink>
        </nav>

        <form className="search" onSubmit={submit}>
          <Search size={19} />
          <input value={q} onChange={(e) => setQ(e.target.value)} onFocus={() => setSfocus(true)} onBlur={() => setTimeout(() => setSfocus(false), 150)} placeholder="Search devices, brands..." aria-label="Search" />
          {sfocus && q.trim() && (
            <div className="search-pop">
              {hits.length ? hits.map((p) => (
                <Link key={p.id} to={`/products/${p.slug}`} className="search-hit"><b>{p.name}</b><span>{inr(p.price)}</span></Link>
              )) : <div className="search-empty">No devices match “{q}”</div>}
            </div>
          )}
        </form>

        <div className="hdr-actions">
          <button className="icon-btn" aria-label="Wishlist" onClick={() => setPanel('wishlist')}>
            <Heart size={26} />{wishlist.length > 0 && <i className="badge">{wishlist.length}</i>}
          </button>
          <button className="icon-btn" aria-label="Bag" onClick={() => setPanel('cart')}>
            <ShoppingBag size={26} />{cartCount > 0 && <i className="badge">{cartCount}</i>}
          </button>
          {user ? (
            <div className="user-wrap">
              <button className="user-btn" onClick={() => setUmenu((m) => !m)} aria-expanded={umenu}>
                <i>{user.name.charAt(0).toUpperCase()}</i><span>{user.name.split(' ')[0]}</span><ChevronDown size={18} />
              </button>
              {umenu && (
                <div className="user-menu" onMouseLeave={() => setUmenu(false)}>
                  <small>{user.email}</small>
                  <button onClick={() => { setPanel('wishlist'); setUmenu(false); }}>My wishlist</button>
                  <button onClick={() => { setPanel('cart'); setUmenu(false); }}>My bag</button>
                  <button onClick={() => { signOut(); setUmenu(false); }}>Sign out</button>
                </div>
              )}
            </div>
          ) : (
            <Link className="pill-sm" to="/login">Sign in</Link>
          )}
          <button className="icon-btn burger" aria-label="Menu" onClick={() => setMobile((m) => !m)}>{mobile ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>

      {shop && (
        <div className="shop-menu" onMouseEnter={open} onMouseLeave={close}>
          <div className="shop-list">
            <span className="eyebrow">CATEGORIES</span>
            {categories.map((c) => (
              <Link key={c.slug} to={`/products?category=${c.slug}`} className={`shop-row ${spot === c.slug ? 'on' : ''}`} onMouseEnter={() => setSpot(c.slug)}>
                <span className="shop-ico" style={{ color: iconColor[c.slug], borderColor: iconColor[c.slug] + '55' }}>{catIcon[c.slug]}</span>
                <span><b>{c.name}</b><small>{c.desc}</small></span>
              </Link>
            ))}
          </div>
          <Link to={`/products?category=${spot}`} className="shop-spot" style={{ background: `linear-gradient(145deg, ${spotCat.tone[0]}, ${spotCat.tone[1]})` }}>
            <Photo src={spotCat.img} alt={spotCat.name} kind={spotProd.kind} tone={spotCat.tone} className="shop-spot-art" />
            <span className="shop-spot-label"><small>{spotCat.name.toUpperCase()}</small><b>Shop {spotCat.name.toLowerCase()} <ArrowRight size={18} /></b></span>
          </Link>
          <button className="shop-close" onClick={() => setShop(false)} aria-label="Close menu"><X size={20} /></button>
        </div>
      )}

      {mobile && (
        <div className="mobile-menu">
          <Link to="/products">Shop all</Link>
          {categories.map((c) => <Link key={c.slug} to={`/products?category=${c.slug}`}>{c.name}</Link>)}
          <Link to="/products?new=1">New in</Link><Link to="/pc-builder">PC Builder</Link><Link to="/offers">Offers</Link>
        </div>
      )}
    </header>
  );
}
