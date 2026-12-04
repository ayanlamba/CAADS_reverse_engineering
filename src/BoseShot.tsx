/** Dark close-up of the Bose QuietComfort 45 over wood, used on the detail panel. */
export default function BoseShot() {
  const stripes = Array.from({ length: 60 }).map((_, i) => {
    const r = Math.sin(i * 12.9898) * 43758.5453;
    const f = r - Math.floor(r);
    return <rect key={i} x={i * 10} y="0" width={4 + f * 8} height="600" fill={f > 0.5 ? '#1c1411' : '#4a352b'} opacity={0.25 + f * 0.35} />;
  });
  return (
    <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" className="bose-shot" role="img" aria-label="Bose QuietComfort 45 headphones close-up">
      <defs>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#4a3a31" /><stop offset="1" stopColor="#2a1e18" /></linearGradient>
        <radialGradient id="cup" cx=".35" cy=".3" r=".9"><stop offset="0" stopColor="#3a3c44" /><stop offset="1" stopColor="#0a0a0c" /></radialGradient>
        <linearGradient id="band" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2b31" /><stop offset="1" stopColor="#0f1013" /></linearGradient>
      </defs>
      <rect width="600" height="600" fill="url(#wood)" />
      {stripes}
      <ellipse cx="120" cy="12" rx="60" ry="30" fill="#8a8d97" opacity=".65" />
      <ellipse cx="520" cy="8" rx="50" ry="26" fill="#8a8d97" opacity=".55" />
      <path d="M90 20 C140 260 150 360 190 470" fill="none" stroke="url(#band)" strokeWidth="70" strokeLinecap="round" />
      <path d="M500 20 C470 180 440 260 400 420" fill="none" stroke="#0e0f12" strokeWidth="60" strokeLinecap="round" />
      <ellipse cx="260" cy="560" rx="230" ry="190" fill="url(#cup)" />
      <ellipse cx="260" cy="560" rx="190" ry="152" fill="none" stroke="#20222a" strokeWidth="6" />
      <circle cx="170" cy="438" r="7" fill="#050506" />
      <text x="210" y="600" fill="#6c6f7a" fontFamily="Inter, Arial" fontWeight="800" fontSize="40" letterSpacing="6" transform="rotate(32 210 600)">BOSE</text>
    </svg>
  );
}
