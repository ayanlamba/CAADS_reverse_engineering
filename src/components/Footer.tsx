import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import { categories } from '../data';

const Svg = ({ d, children }: { d?: string; children?: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{d ? <path d={d} /> : children}</svg>
);
const socials = [
  { n: 'Instagram', i: <Svg><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r=".6" /></Svg> },
  { n: 'X', i: <Svg d="M4 4l16 16M20 4L4 20" /> },
  { n: 'YouTube', i: <Svg><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5l5 2.5-5 2.5z" /></Svg> },
  { n: 'LinkedIn', i: <Svg><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M8 11v5M8 8v.01M12 16v-5M12 13a2.5 2.5 0 0 1 5 0v3" /></Svg> },
];

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  return (
    <footer className="ftr">
      <div className="ftr-top">
        <h2 className="ftr-news">One email a week.<br /><em>Only when it's worth it.</em></h2>
        <form className="news-form" onSubmit={(e) => { e.preventDefault(); if (/\S+@\S+\.\S+/.test(email)) setDone(true); }}>
          {done ? <p className="news-done">Thanks — you're on the list.</p> : (
            <>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" aria-label="Email for newsletter" />
              <button aria-label="Subscribe"><ArrowRight size={16} /></button>
            </>
          )}
        </form>
      </div>
      <div className="ftr-cols">
        <div className="ftr-contact">
          <p><MapPin size={14} /> NEXORA HQ, Koramangala, Bangalore 560034</p>
          <p><Phone size={14} /> +91 1800-NEXORA</p>
          <p><Mail size={14} /> support@nexora.com</p>
          <div className="socials">{socials.map((s) => <a key={s.n} href="#" onClick={(e) => e.preventDefault()} aria-label={s.n}>{s.i}</a>)}</div>
        </div>
        <div><h4>SHOP</h4>{categories.map((c) => <Link key={c.slug} to={`/products?category=${c.slug}`}>{c.name}</Link>)}</div>
        <div><h4>ACCOUNT</h4>
          <Link to="/login">Profile</Link><Link to="/login">Orders</Link><Link to="/products">Wishlist</Link><Link to="/products">Cart</Link><Link to="/login">Sign in</Link><Link to="/login">Create account</Link>
        </div>
        <div><h4>COMPANY</h4><Link to="/info/about">About</Link><Link to="/info/contact">Contact</Link><Link to="/info/faq">FAQ</Link><Link to="/offers">Offers</Link></div>
      </div>
      <div className="wordmark" aria-hidden="true">nexora</div>
      <div className="ftr-bar"><span>© 2026 NEXORA</span><span>BANGALORE, IN</span></div>
    </footer>
  );
}
