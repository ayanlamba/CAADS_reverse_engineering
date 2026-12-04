export type CatSlug = 'smartphones' | 'laptops' | 'headphones' | 'smartwatches' | 'tablets' | 'accessories';
export type ArtKind = 'phone' | 'laptop' | 'headphones' | 'watch' | 'tablet' | 'charger' | 'console';

export interface Category {
  slug: CatSlug;
  img: string;
  name: string;
  desc: string;
  kind: ArtKind;
  tone: [string, string];
  accent: string;
  hero: { pre: string; em: string; post?: string; cta: string; sub: string };
}

export const categories: Category[] = [
  { slug: 'smartphones', img: '/img/p2.jpg', name: 'Smartphones', desc: 'Flagship cameras, titanium frames, all-day silicon.', kind: 'phone', tone: ['#2b9fd8', '#0b5fa8'], accent: '#6d6cf0',
    hero: { pre: 'Pocket-sized', em: 'flagships', cta: 'Shop smartphones', sub: 'Flagship cameras, titanium frames, all-day silicon.' } },
  { slug: 'laptops', img: '/img/p5.jpg', name: 'Laptops', desc: 'Workstation power that still fits in a backpack.', kind: 'laptop', tone: ['#7b5cf0', '#241a5c'], accent: '#7b5cf0',
    hero: { pre: 'Power that', em: 'travels', cta: 'Shop laptops', sub: 'Workstation power that still fits in a backpack.' } },
  { slug: 'headphones', img: '/img/p7.jpg', name: 'Headphones', desc: 'Quiet when you want it. Detail when you need it.', kind: 'headphones', tone: ['#3a3d4a', '#14151b'], accent: '#E65BA7',
    hero: { pre: 'Silence,', em: 'engineered', cta: 'Shop headphones', sub: 'Quiet when you want it. Detail when you need it.' } },
  { slug: 'smartwatches', img: '/img/p9.jpg', name: 'Smartwatches', desc: 'Health, steps and notifications, on your wrist.', kind: 'watch', tone: ['#f1b24a', '#c4572a'], accent: '#4058E8',
    hero: { pre: 'Time,', em: 're-imagined', cta: 'Shop smartwatches', sub: 'Health, steps and notifications, on your wrist.' } },
  { slug: 'tablets', img: '/img/p11.jpg', name: 'Tablets', desc: 'A sketchbook, a studio and a second screen.', kind: 'tablet', tone: ['#5b7bff', '#1d2a7a'], accent: '#4058E8',
    hero: { pre: 'Canvas', em: 'meets', post: 'compute', cta: 'Shop tablets', sub: 'A sketchbook, a studio and a second screen.' } },
  { slug: 'accessories', img: '/img/p13.jpg', name: 'Accessories', desc: 'Chargers, cables and everything in between.', kind: 'charger', tone: ['#e0412f', '#a21f1a'], accent: '#54B9D6',
    hero: { pre: 'The', em: 'details', post: 'that matter', cta: 'Shop accessories', sub: 'Chargers, cables and everything in between.' } },
];
export const catBySlug = (s: string) => categories.find((c) => c.slug === s);

export interface Product {
  id: string; img: string; slug: string; name: string; brand: string; category: CatSlug;
  price: number; mrp?: number; rating: number; reviews: number; isNew?: boolean;
  kind: ArtKind; tone: [string, string]; colors: string[]; desc: string;
}

const P = (p: Product) => p;
export const products: Product[] = [
  P({ id: 'p1', img: '/img/p1.jpg', slug: 'samsung-galaxy-z-fold-6', name: 'Samsung Galaxy Z Fold 6', brand: 'Samsung', category: 'smartphones', price: 164999, rating: 4.7, reviews: 412, isNew: true, kind: 'phone', tone: ['#7b6cf0', '#2a1f7a'], colors: ['Silver Shadow', 'Navy'], desc: 'A foldable flagship that opens into a tablet-sized canvas' }),
  P({ id: 'p2', img: '/img/p2.jpg', slug: 'apple-iphone-16', name: 'Apple iPhone 16', brand: 'Apple', category: 'smartphones', price: 79900, rating: 4.8, reviews: 1284, isNew: true, kind: 'phone', tone: ['#2b9fd8', '#0b5fa8'], colors: ['Ultramarine', 'Teal', 'Black'], desc: 'A18 chip, Camera Control and an all-day battery' }),
  P({ id: 'p3', img: '/img/p3.jpg', slug: 'oneplus-8t', name: 'OnePlus 8T 5G', brand: 'OnePlus', category: 'smartphones', price: 39999, mrp: 42999, rating: 4.5, reviews: 903, kind: 'phone', tone: ['#3fc1a5', '#0d6b5a'], colors: ['Flowy Emerald', 'Silky Black'], desc: 'Fluid AMOLED display with 65W Warp Charge' }),
  P({ id: 'p4', img: '/img/p4.jpg', slug: 'samsung-galaxy-s24-ultra', name: 'Samsung Galaxy S24 Ultra', brand: 'Samsung', category: 'smartphones', price: 129999, mrp: 134999, rating: 4.6, reviews: 756, kind: 'phone', tone: ['#d9b36a', '#6b4a1f'], colors: ['Titanium Gray', 'Titanium Violet'], desc: 'Titanium frame, built-in S Pen and a 200 MP camera' }),
  P({ id: 'p5', img: '/img/p5.jpg', slug: 'apple-macbook-air-m2', name: 'Apple MacBook Air 13" M2', brand: 'Apple', category: 'laptops', price: 99900, rating: 4.8, reviews: 640, isNew: true, kind: 'laptop', tone: ['#8f95ff', '#2c2f7a'], colors: ['Midnight', 'Starlight'], desc: 'Fanless, featherlight and fast enough for real work' }),
  P({ id: 'p6', img: '/img/p6.jpg', slug: 'asus-rog-zephyrus-g14', name: 'ASUS ROG Zephyrus G14', brand: 'ASUS', category: 'laptops', price: 164990, mrp: 179990, rating: 4.5, reviews: 215, kind: 'laptop', tone: ['#ff7a59', '#3a1450'], colors: ['Eclipse Gray'], desc: 'A 14-inch gaming laptop that still fits in a backpack' }),
  P({ id: 'p7', img: '/img/p7.jpg', slug: 'sony-wh-1000xm3', name: 'Sony WH-1000XM3', brand: 'Sony', category: 'headphones', price: 22990, rating: 4.7, reviews: 524, isNew: true, kind: 'headphones', tone: ['#d9c2a0', '#6b5a43'], colors: ['Black', 'Platinum Silver'], desc: 'Adaptive noise canceling with studio-grade detail' }),
  P({ id: 'p8', img: '/img/p8.jpg', slug: 'bose-quietcomfort-45', name: 'Bose QuietComfort 45', brand: 'Bose', category: 'headphones', price: 32990, mrp: 39990, rating: 4.6, reviews: 318, kind: 'headphones', tone: ['#6b5444', '#1d1612'], colors: ['Triple Black', 'White Smoke'], desc: 'Legendary noise canceling with premium comfort' }),
  P({ id: 'p9', img: '/img/p9.jpg', slug: 'apple-watch-series-9', name: 'Apple Watch Series 9', brand: 'Apple', category: 'smartwatches', price: 41900, rating: 4.7, reviews: 388, isNew: true, kind: 'watch', tone: ['#e8c9a0', '#8a5a3a'], colors: ['Jet Black', 'Rose Gold'], desc: 'The biggest display yet, in the thinnest Apple Watch' }),
  P({ id: 'p10', img: '/img/p10.jpg', slug: 'samsung-galaxy-watch', name: 'Samsung Galaxy Watch', brand: 'Samsung', category: 'smartwatches', price: 29999, mrp: 32999, rating: 4.4, reviews: 266, kind: 'watch', tone: ['#6fe0a4', '#10573b'], colors: ['Green', 'Cream'], desc: 'Health, steps and notifications, on your wrist' }),
  P({ id: 'p11', img: '/img/p11.jpg', slug: 'apple-ipad-air', name: 'Apple iPad Air', brand: 'Apple', category: 'tablets', price: 59900, rating: 4.8, reviews: 497, kind: 'tablet', tone: ['#5b7bff', '#1d2a7a'], colors: ['Blue', 'Space Gray'], desc: 'A sketchbook, a studio and a second screen' }),
  P({ id: 'p12', img: '/img/p12.jpg', slug: 'samsung-galaxy-tab-s9', name: 'Samsung Galaxy Tab S9', brand: 'Samsung', category: 'tablets', price: 72999, rating: 4.5, reviews: 183, kind: 'tablet', tone: ['#a07bff', '#2b1b6a'], colors: ['Graphite', 'Beige'], desc: 'An AMOLED canvas with S Pen included in the box' }),
  P({ id: 'p13', img: '/img/p13.jpg', slug: 'apple-magsafe-charger', name: 'Apple MagSafe Charger', brand: 'Apple', category: 'accessories', price: 4500, rating: 4.3, reviews: 842, kind: 'charger', tone: ['#e0412f', '#a21f1a'], colors: ['White'], desc: 'Snaps on, charges fast, stays put' }),
  P({ id: 'p14', img: '/img/p14.jpg', slug: 'lazos-30w-gan-charger', name: 'Lazos 30W GaN Charger', brand: 'Lazos', category: 'accessories', price: 2499, mrp: 2999, rating: 4.5, reviews: 611, kind: 'charger', tone: ['#54B9D6', '#16667f'], colors: ['Black', 'White'], desc: 'Pocketable GaN power for phone and tablet' }),
  P({ id: 'p15', img: '/img/p15.jpg', slug: 'sony-playstation-5', name: 'Sony PlayStation 5', brand: 'Sony', category: 'accessories', price: 109000, rating: 4.9, reviews: 1020, isNew: true, kind: 'console', tone: ['#6aa0ff', '#1b2a6a'], colors: ['White'], desc: 'Console gaming with an ultra-fast SSD' }),
];
export const productBySlug = (s?: string) => products.find((p) => p.slug === s);

export const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export const offers = [
  { badge: 'Special Offer', title: 'NEXORA Launch Special', desc: 'Get 10% off on your first order', min: 'Minimum Order: ₹5,000', code: 'NEXORA10' },
  { badge: 'Flat Discount', title: 'Flat ₹2,000 Off', desc: 'Flat 2000 off on select electronics', min: '', code: 'FLAT2000' },
];

/* ───────── PC builder data ───────── */
export type PartKey = 'cpu' | 'mobo' | 'ram' | 'gpu' | 'cooler' | 'psu' | 'case' | 'storage';
export interface Part { id: string; brand: string; name: string; specs: string[]; price: number; stock: number; socket?: string; mem?: string }
export const partLabels: { key: PartKey; label: string }[] = [
  { key: 'cpu', label: 'Processor' }, { key: 'mobo', label: 'Motherboard' }, { key: 'ram', label: 'Memory' },
  { key: 'gpu', label: 'Graphics card' }, { key: 'cooler', label: 'Cooler' }, { key: 'psu', label: 'Power supply' },
  { key: 'case', label: 'Case' }, { key: 'storage', label: 'Storage' },
];
export const parts: Record<PartKey, Part[]> = {
  cpu: [
    { id: 'c1', brand: 'Vertex', name: 'Vertex V5 8600', specs: ['6 cores', 'Socket V7', '65 W'], price: 18900, stock: 60, socket: 'V7' },
    { id: 'c2', brand: 'Vertex', name: 'Vertex V9 9900X', specs: ['12 cores', 'Socket V7', '120 W'], price: 44900, stock: 24, socket: 'V7' },
    { id: 'c3', brand: 'Corex', name: 'Corex C5 14500', specs: ['14 cores', 'Socket C17', '80 W'], price: 21900, stock: 60, socket: 'C17' },
    { id: 'c4', brand: 'Corex', name: 'Corex C9 14900K', specs: ['24 cores', 'Socket C17', '125 W'], price: 52900, stock: 18, socket: 'C17' },
  ],
  mobo: [
    { id: 'm1', brand: 'Vertex', name: 'Vertex V650 Micro', specs: ['Socket V7', 'DDR4', 'Micro ATX'], price: 11900, stock: 40, socket: 'V7', mem: 'DDR4' },
    { id: 'm2', brand: 'Vertex', name: 'Vertex V790 ATX', specs: ['Socket V7', 'DDR5', 'ATX'], price: 21900, stock: 22, socket: 'V7', mem: 'DDR5' },
    { id: 'm3', brand: 'Corex', name: 'Corex C770 Micro', specs: ['Socket C17', 'DDR5', 'Micro ATX'], price: 13900, stock: 35, socket: 'C17', mem: 'DDR5' },
    { id: 'm4', brand: 'Corex', name: 'Corex C790 ATX', specs: ['Socket C17', 'DDR5', 'ATX'], price: 26900, stock: 15, socket: 'C17', mem: 'DDR5' },
  ],
  ram: [
    { id: 'r1', brand: 'Pulse', name: 'Pulse 16 GB (2×8)', specs: ['DDR5', '5600 MHz'], price: 4900, stock: 80, mem: 'DDR5' },
    { id: 'r2', brand: 'Pulse', name: 'Pulse 32 GB (2×16)', specs: ['DDR5', '6000 MHz'], price: 9400, stock: 52, mem: 'DDR5' },
    { id: 'r3', brand: 'Pulse', name: 'Pulse 16 GB (2×8) D4', specs: ['DDR4', '3200 MHz'], price: 3200, stock: 90, mem: 'DDR4' },
    { id: 'r4', brand: 'Pulse', name: 'Pulse 64 GB (2×32)', specs: ['DDR5', '6000 MHz'], price: 18900, stock: 12, mem: 'DDR5' },
  ],
  gpu: [
    { id: 'g1', brand: 'Vertex', name: 'Vertex G4060 8 GB', specs: ['8 GB GDDR6', '115 W'], price: 29900, stock: 30 },
    { id: 'g2', brand: 'Vertex', name: 'Vertex G4070 12 GB', specs: ['12 GB GDDR6X', '200 W'], price: 56900, stock: 16 },
    { id: 'g3', brand: 'Corex', name: 'Corex X7700 16 GB', specs: ['16 GB GDDR6', '263 W'], price: 48900, stock: 20 },
    { id: 'g4', brand: 'Corex', name: 'Corex X7900 24 GB', specs: ['24 GB GDDR6', '355 W'], price: 84900, stock: 8 },
  ],
  cooler: [
    { id: 'k1', brand: 'Pulse', name: 'Pulse Air 120', specs: ['Air', '120 mm'], price: 1900, stock: 70 },
    { id: 'k2', brand: 'Pulse', name: 'Pulse Tower 240', specs: ['Air', 'Dual tower'], price: 4200, stock: 44 },
    { id: 'k3', brand: 'Pulse', name: 'Pulse Liquid 240', specs: ['AIO', '240 mm'], price: 7900, stock: 26 },
    { id: 'k4', brand: 'Pulse', name: 'Pulse Liquid 360', specs: ['AIO', '360 mm'], price: 11900, stock: 14 },
  ],
  psu: [
    { id: 'u1', brand: 'Vertex', name: 'Vertex 550 W', specs: ['550 W', '80+ Bronze'], price: 3900, stock: 60 },
    { id: 'u2', brand: 'Vertex', name: 'Vertex 750 W', specs: ['750 W', '80+ Gold'], price: 7400, stock: 40 },
    { id: 'u3', brand: 'Corex', name: 'Corex 850 W', specs: ['850 W', '80+ Gold'], price: 9800, stock: 25 },
    { id: 'u4', brand: 'Corex', name: 'Corex 1000 W', specs: ['1000 W', '80+ Platinum'], price: 15900, stock: 10 },
  ],
  case: [
    { id: 'a1', brand: 'Pulse', name: 'Pulse Mini Cube', specs: ['Micro ATX', 'Mesh front'], price: 4500, stock: 33 },
    { id: 'a2', brand: 'Pulse', name: 'Pulse Mid Tower', specs: ['ATX', 'Tempered glass'], price: 6900, stock: 41 },
    { id: 'a3', brand: 'Corex', name: 'Corex Stealth', specs: ['ATX', 'Sound-damped'], price: 8900, stock: 19 },
    { id: 'a4', brand: 'Corex', name: 'Corex Full Tower', specs: ['E-ATX', '4 fans included'], price: 14900, stock: 9 },
  ],
  storage: [
    { id: 's1', brand: 'Pulse', name: 'Pulse NVMe 500 GB', specs: ['NVMe', '3500 MB/s'], price: 3300, stock: 90 },
    { id: 's2', brand: 'Pulse', name: 'Pulse NVMe 1 TB', specs: ['NVMe', '5000 MB/s'], price: 5900, stock: 70 },
    { id: 's3', brand: 'Pulse', name: 'Pulse NVMe 2 TB', specs: ['NVMe', '7000 MB/s'], price: 11400, stock: 28 },
    { id: 's4', brand: 'Pulse', name: 'Pulse SATA 2 TB', specs: ['SATA SSD', '550 MB/s'], price: 7200, stock: 36 },
  ],
};
