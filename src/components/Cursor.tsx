import { useEffect, useRef, useState } from 'react';

/** Circular follow-cursor: small ring everywhere (grows on links/buttons), labelled disc on [data-cursor] elements. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState('');
  const [grow, setGrow] = useState(false);
  const [fine, setFine] = useState(false);

  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    setFine(true);
    let x = 0, y = 0, tx = 0, ty = 0, raf = 0;
    const loop = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      if (ref.current) ref.current.style.transform = `translate(${x}px,${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    const mv = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      const el = e.target as Element | null;
      const c = el?.closest?.('[data-cursor]');
      setLabel(c ? c.getAttribute('data-cursor') || '' : '');
      setGrow(!c && !!el?.closest?.('a,button,input,select,label'));
    };
    window.addEventListener('pointermove', mv);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', mv); };
  }, []);

  if (!fine) return null;
  return (
    <div ref={ref} className="cursor-wrap" aria-hidden="true">
      <div className={`cursor ${label ? 'label' : ''} ${grow ? 'grow' : ''}`}>{label}</div>
    </div>
  );
}
