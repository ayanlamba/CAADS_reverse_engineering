import { useId } from 'react';
import type { ArtKind } from './data';

const appColors = ['#ff5f57', '#febc2e', '#28c840', '#4a8cff', '#a66bff', '#ff7ac6', '#ffffff', '#34d1bf', '#ff9f43', '#5b6cff', '#eaeaea', '#2fb36d'];

/** Local SVG product illustrations — keeps the project free of remote / copyrighted images. */
export function Art({ kind, tone, className }: { kind: ArtKind; tone: [string, string]; className?: string }) {
  const id = useId().replace(/:/g, '');
  const grad = (
    <defs>
      <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor={tone[0]} />
        <stop offset="1" stopColor={tone[1]} />
      </linearGradient>
      <linearGradient id={`m${id}`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f4f4f6" />
        <stop offset="1" stopColor="#b9bcc6" />
      </linearGradient>
      <radialGradient id={`r${id}`} cx=".35" cy=".3" r=".9">
        <stop offset="0" stopColor="#4a4e5c" />
        <stop offset="1" stopColor="#0d0e12" />
      </radialGradient>
      <filter id={`s${id}`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="7" floodOpacity=".35" /></filter>
    </defs>
  );
  let body: JSX.Element;
  switch (kind) {
    case 'phone':
      body = (
        <g transform="rotate(-16 100 100)" filter={`url(#s${id})`}>
          <rect x="60" y="18" width="80" height="164" rx="16" fill={`url(#m${id})`} />
          <rect x="63.5" y="21.5" width="73" height="157" rx="13" fill="#0c0d11" />
          <rect x="66" y="24" width="68" height="152" rx="11" fill={`url(#g${id})`} />
          <rect x="88" y="28" width="24" height="7" rx="3.5" fill="#0c0d11" />
          {Array.from({ length: 20 }).map((_, i) => (
            <rect key={i} x={72 + (i % 4) * 14} y={48 + Math.floor(i / 4) * 17} width="11" height="11" rx="3" fill={appColors[i % appColors.length]} opacity=".92" />
          ))}
        </g>
      );
      break;
    case 'laptop':
      body = (
        <g filter={`url(#s${id})`}>
          <rect x="34" y="40" width="132" height="86" rx="7" fill="#15161b" />
          <rect x="38" y="44" width="124" height="78" rx="4" fill={`url(#g${id})`} />
          <circle cx="120" cy="80" r="26" fill="#fff" opacity=".15" />
          <circle cx="82" cy="92" r="18" fill="#fff" opacity=".1" />
          <path d="M18 132 H182 L172 146 H28 Z" fill={`url(#m${id})`} />
          <rect x="84" y="132" width="32" height="4" rx="2" fill="#8e92a0" />
        </g>
      );
      break;
    case 'headphones':
      body = (
        <g filter={`url(#s${id})`}>
          <path d="M44 120 V92 a56 56 0 0 1 112 0 V120" fill="none" stroke="#14151b" strokeWidth="11" strokeLinecap="round" />
          <path d="M44 120 V92 a56 56 0 0 1 112 0 V120" fill="none" stroke={`url(#g${id})`} strokeWidth="4" strokeLinecap="round" opacity=".9" />
          <rect x="30" y="104" width="32" height="56" rx="15" fill={`url(#r${id})`} />
          <rect x="138" y="104" width="32" height="56" rx="15" fill={`url(#r${id})`} />
          <ellipse cx="46" cy="132" rx="6" ry="14" fill="#fff" opacity=".08" />
          <ellipse cx="154" cy="132" rx="6" ry="14" fill="#fff" opacity=".08" />
        </g>
      );
      break;
    case 'watch':
      body = (
        <g filter={`url(#s${id})`}>
          <rect x="76" y="14" width="48" height="52" rx="12" fill="#1a1b21" />
          <rect x="76" y="134" width="48" height="52" rx="12" fill="#1a1b21" />
          <rect x="58" y="52" width="84" height="96" rx="24" fill={`url(#m${id})`} />
          <rect x="63" y="57" width="74" height="86" rx="20" fill="#0a0a0d" />
          <circle cx="100" cy="100" r="30" fill={`url(#g${id})`} opacity=".9" />
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x="99" y="72" width="2" height={i % 3 === 0 ? 7 : 4} fill="#fff" opacity=".85" transform={`rotate(${i * 30} 100 100)`} />
          ))}
          <path d="M100 100 L100 82 M100 100 L114 106" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="142" y="82" width="5" height="16" rx="2.5" fill="#8e92a0" />
        </g>
      );
      break;
    case 'tablet':
      body = (
        <g transform="rotate(-8 100 100)" filter={`url(#s${id})`}>
          <rect x="30" y="38" width="140" height="106" rx="12" fill={`url(#m${id})`} />
          <rect x="33" y="41" width="134" height="100" rx="10" fill="#0c0d11" />
          <rect x="36" y="44" width="128" height="94" rx="8" fill={`url(#g${id})`} />
          <path d="M52 118 C72 70 96 130 118 84 S146 64 152 74" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".85" />
          <rect x="10" y="150" width="150" height="5" rx="2.5" fill="#d9dbe3" transform="rotate(-4 10 150)" />
        </g>
      );
      break;
    case 'charger':
      body = (
        <g filter={`url(#s${id})`}>
          <circle cx="100" cy="82" r="42" fill="#f6f6f8" />
          <circle cx="100" cy="82" r="30" fill="none" stroke="#d3d5dc" strokeWidth="3" />
          <circle cx="100" cy="82" r="13" fill="#e9eaee" />
          <path d="M100 124 C100 150 130 150 130 176" fill="none" stroke="#f6f6f8" strokeWidth="7" strokeLinecap="round" />
          <rect x="122" y="170" width="16" height="22" rx="4" fill="#f6f6f8" />
        </g>
      );
      break;
    default:
      body = (
        <g filter={`url(#s${id})`}>
          <path d="M70 24 Q100 4 130 24 V176 Q100 196 70 176 Z" fill="#f4f4f6" />
          <path d="M92 20 Q100 14 108 20 V180 Q100 186 92 180 Z" fill="#14151b" />
          <path d="M70 24 Q60 100 70 176" fill="none" stroke="#d3d5dc" strokeWidth="3" />
          <circle cx="100" cy="150" r="3" fill="#6aa0ff" />
        </g>
      );
  }
  return (
    <svg className={className} viewBox="0 0 200 200" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
      {grad}
      {body}
    </svg>
  );
}

