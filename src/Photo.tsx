import { useEffect, useRef, useState } from 'react';
import { Art } from './Art';
import type { ArtKind } from './data';

/** Real product photo (served from /public/img) with SVG fallback if the file is missing. */
export function Photo({ src, alt, kind, tone, className }: { src: string; alt: string; kind: ArtKind; tone: [string, string]; className?: string }) {
  const [bad, setBad] = useState(false);
  if (bad) return <Art kind={kind} tone={tone} className={className} />;
  return <img className={className} src={src} alt={alt} loading="lazy" draggable={false} onError={() => setBad(true)} />;
}

/** Adds `.in` to elements with `.reveal` as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  });
}
