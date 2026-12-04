import { useEffect } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { X, Trash2 } from 'lucide-react';
import { StoreProvider, useStore } from './store';
import { inr, products } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import Cursor from './components/Cursor';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import PCBuilder from './pages/PCBuilder';
import Offers from './pages/Offers';
import Login from './pages/Login';

function ScrollTop() {
  const { pathname, search } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname, search]);
  return null;
}

function Panel() {
  const { panel, setPanel, wishlist, cart, toggleWish, addToCart, removeFromCart } = useStore();
  if (!panel) return null;
  const isCart = panel === 'cart';
  const ids = isCart ? Object.keys(cart) : wishlist;
  const items = ids.map((id) => products.find((p) => p.id === id)!).filter(Boolean);
  const total = items.reduce((s, p) => s + p.price * (cart[p.id] || 0), 0);
  return (
    <>
      <div className="scrim" onClick={() => setPanel(null)} />
      <aside className="drawer" role="dialog" aria-label={isCart ? 'Bag' : 'Wishlist'}>
        <div className="drawer-head"><h3>{isCart ? 'Your bag' : 'Wishlist'}</h3><button onClick={() => setPanel(null)} aria-label="Close"><X size={18} /></button></div>
        {items.length === 0 && <p className="muted pad">{isCart ? 'Your bag is empty.' : 'Nothing saved yet.'}</p>}
        {items.map((p) => (
          <div className="drawer-row" key={p.id}>
            <Link to={`/products/${p.slug}`} onClick={() => setPanel(null)}><b>{p.name}</b><small>{inr(p.price)}{isCart ? ` × ${cart[p.id]}` : ''}</small></Link>
            {isCart ? <button onClick={() => removeFromCart(p.id)} aria-label="Remove"><Trash2 size={15} /></button>
              : <button className="mini" onClick={() => { addToCart(p.id); toggleWish(p.id); }}>Move to bag</button>}
          </div>
        ))}
        {isCart && items.length > 0 && <div className="drawer-total"><span>Subtotal</span><b>{inr(total)}</b></div>}
      </aside>
    </>
  );
}

function Info() {
  const { page } = useParams();
  return (
    <main className="page narrow">
      <span className="eyebrow">NEXORA</span>
      <h1 className="page-title" style={{ textTransform: 'capitalize' }}>{page}</h1>
      <p className="muted">This page was not part of the captured reference; it is a placeholder route.</p>
    </main>
  );
}

function Layout() {
  const { pathname } = useLocation();
  const { toast } = useStore();
  return (
    <>
      {pathname === '/' && <div className="announce"><i />Welcome to NEXORA - UI Reverse Engineering Challenge. Good luck!</div>}
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/pc-builder" element={<PCBuilder />} />
        <Route path="/offers" element={<Offers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/info/:page" element={<Info />} />
        <Route path="*" element={<main className="page narrow"><h1 className="page-title">Page not found</h1><Link to="/" className="cta-blue">Back home</Link></main>} />
      </Routes>
      {pathname !== '/login' && <Footer />}
      <Panel />
      <div className={`toast ${toast ? 'show' : ''}`} role="status">{toast}</div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <StoreProvider>
        <ScrollTop />
        <Layout />
        <Cursor />
      </StoreProvider>
    </BrowserRouter>
  );
}
