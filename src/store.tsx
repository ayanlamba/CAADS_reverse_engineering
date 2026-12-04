import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

export interface User { name: string; email: string }
interface Account extends User { pw: string }
interface Store {
  wishlist: string[]; cart: Record<string, number>; user: User | null;
  panel: 'wishlist' | 'cart' | null; toast: string;
  toggleWish: (id: string) => void; addToCart: (id: string) => void; removeFromCart: (id: string) => void;
  setPanel: (p: Store['panel']) => void; notify: (m: string) => void;
  signIn: (email: string, pw: string) => string | null; register: (name: string, email: string, pw: string) => string | null; signOut: () => void;
}
const Ctx = createContext<Store>(null as unknown as Store);
export const useStore = () => useContext(Ctx);

const load = <T,>(k: string, d: T): T => { try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : d; } catch { return d; } };
const save = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));
const demo: Account = { name: 'Arjun', email: 'arjun@example.com', pw: 'User@123' };
const accounts = (): Account[] => { const a = load<Account[]>('nx-accounts', []); return a.some((x) => x.email === demo.email) ? a : [demo, ...a]; };

export function StoreProvider({ children }: { children: ReactNode }) {
  const nav = useNavigate();
  const [user, setUser] = useState<User | null>(() => load('nx-user', null));
  const key = (s: string) => `nx-${s}-${user?.email ?? 'guest'}`;
  const [wishlist, setWishlist] = useState<string[]>(() => load(`nx-wish-${load<User | null>('nx-user', null)?.email ?? 'guest'}`, []));
  const [cart, setCart] = useState<Record<string, number>>(() => load(`nx-cart-${load<User | null>('nx-user', null)?.email ?? 'guest'}`, {}));
  const [panel, setPanel] = useState<Store['panel']>(null);
  const [toast, setToast] = useState('');

  useEffect(() => { save('nx-user', user); }, [user]);
  useEffect(() => { if (user) save(key('wish'), wishlist); }, [wishlist]); // eslint-disable-line
  useEffect(() => { if (user) save(key('cart'), cart); }, [cart]); // eslint-disable-line
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(''), 2200); return () => clearTimeout(t); }, [toast]);

  const notify = useCallback((m: string) => setToast(m), []);
  const needLogin = () => { setToast('Please sign in to use your wishlist & bag'); nav('/login'); };
  const enter = (u: User) => {
    setUser(u);
    setWishlist(load(`nx-wish-${u.email}`, [])); setCart(load(`nx-cart-${u.email}`, {}));
  };

  const value = useMemo<Store>(() => ({
    wishlist, cart, user, panel, toast, notify, setPanel,
    toggleWish: (id) => { if (!user) return needLogin(); setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id])); },
    addToCart: (id) => { if (!user) return needLogin(); setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 })); setToast('Added to bag'); },
    removeFromCart: (id) => setCart((c) => { const n = { ...c }; delete n[id]; return n; }),
    signIn: (email, pw) => {
      const a = accounts().find((x) => x.email === email.trim().toLowerCase() && x.pw === pw);
      if (!a) return 'Invalid email or password.';
      enter({ name: a.name, email: a.email }); return null;
    },
    register: (name, email, pw) => {
      const list = accounts(); const e = email.trim().toLowerCase();
      if (list.some((x) => x.email === e)) return 'An account with this email already exists.';
      save('nx-accounts', [...list, { name: name.trim(), email: e, pw }]);
      enter({ name: name.trim(), email: e }); return null;
    },
    signOut: () => { setUser(null); setWishlist([]); setCart({}); setPanel(null); setToast('Signed out'); },
  }), [wishlist, cart, user, panel, toast, notify]); // eslint-disable-line
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
