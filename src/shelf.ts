// 메인 화면의 진열장·창문과 차 그림. guide.ts의 상수만 쓴다 (innerHTML에 넣어도 안전)
// 재질(주석, 원통 그늘, 포장지)의 그라데이션은 index.html 맨 위 <defs>에 있다
import type { TeaInfo } from './guide.ts';

// 병차(둥근 떡 모양으로 눌러 종이에 싼 차)와 벽돌차. 나머지는 주석 차통
const CAKE = new Set(['baicha', 'sheng', 'shou']);
const BRICK = new Set(['anhua']);

const vtext = (x: number, y: number, size: number, fill: string, s: string) =>
  `<text x="${x}" y="${y}" writing-mode="vertical-rl" text-anchor="middle" dominant-baseline="central" font-family="Noto Serif SC, serif" font-weight="700" font-size="${size}" letter-spacing="1" fill="${fill}">${s}</text>`;

// 종이 라벨: 찻물 색 띠, 가는 인쇄 테두리, 세로 중국어 이름, 아래에 붉은 인장
const label = (i: TeaInfo, x: number, y: number, w: number, h: number) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#efe7d4"/>
  <rect x="${x}" y="${y}" width="${w}" height="7" fill="${i.color}"/>
  <rect x="${x + 2.5}" y="${y + 9.5}" width="${w - 5}" height="${h - 12}" fill="none" stroke="#8c7a5c" stroke-width=".6"/>
  ${vtext(x + w / 2, y + 7 + (h - 19) / 2, i.zh.length > 3 ? 11.5 : 13, '#2a2420', i.zh)}
  <rect x="${x + w / 2 - 3}" y="${y + h - 11}" width="6" height="6" fill="#a4372a"/>`;

const tin = (i: TeaInfo) => `<svg viewBox="0 0 64 108" width="64" height="108" aria-hidden="true">
  <ellipse cx="32" cy="104.5" rx="30" ry="3.5" fill="#000" opacity=".5"/>
  <rect x="4" y="18" width="56" height="86" rx="2.5" fill="url(#pewter)"/>
  <rect x="4" y="99" width="56" height="5" rx="2" fill="#000" opacity=".22"/>
  <rect x="3" y="5" width="58" height="15" rx="3" fill="url(#pewter)"/>
  <rect x="3" y="5" width="58" height="1.5" rx=".75" fill="#fff" opacity=".55"/>
  <rect x="3" y="18.5" width="58" height="2.5" fill="#000" opacity=".35"/>
  ${label(i, 16, 30, 32, 64)}
  <rect x="16" y="30" width="32" height="64" fill="url(#round)"/>
</svg>`;

const cake = (i: TeaInfo) => `<svg viewBox="0 0 96 108" width="96" height="108" aria-hidden="true">
  <ellipse cx="48" cy="104.5" rx="34" ry="3.5" fill="#000" opacity=".5"/>
  <path d="M26 104 L32 90 H64 L70 104 Z" fill="#2b1a0f"/>
  <path d="M32 90 H64 L65 92 H31 Z" fill="#fff" opacity=".14"/>
  <circle cx="48" cy="49" r="44" fill="url(#paper)"/>
  <g stroke="#9d8c6c" stroke-width=".7" opacity=".5" fill="none">
    <path d="M48 49 C40 34 26 24 16 21 M48 49 C58 34 70 25 80 21 M48 49 C34 50 20 54 7 58 M48 49 C62 47 76 44 89 42 M48 49 C40 62 32 74 24 84 M48 49 C58 63 66 76 72 86"/>
  </g>
  <circle cx="48" cy="49" r="35" fill="none" stroke="#a4372a" stroke-width=".9" opacity=".75"/>
  ${vtext(48, 46, 13, '#8e3324', i.zh)}
  <rect x="61" y="66" width="8" height="8" fill="#a4372a" opacity=".85"/>
  <circle cx="48" cy="49" r="44" fill="none" stroke="${i.color}" stroke-width="2.5" opacity=".85"/>
</svg>`;

const brick = (i: TeaInfo) => `<svg viewBox="0 0 76 108" width="76" height="108" aria-hidden="true">
  <ellipse cx="38" cy="104.5" rx="35" ry="3.5" fill="#000" opacity=".5"/>
  <rect x="4" y="12" width="68" height="92" rx="2" fill="#9a6c43"/>
  <rect x="4" y="12" width="68" height="92" rx="2" fill="url(#round)" opacity=".55"/>
  <rect x="4" y="12" width="68" height="1.5" fill="#fff" opacity=".25"/>
  ${label(i, 24, 24, 28, 68)}
  <path d="M4 58 H72" stroke="#d9c49a" stroke-width="1.2" opacity=".8"/>
</svg>`;

// 진열장 칸 너비 계산용: 차통 1칸 기준, 병차는 더 넓다
export const artWidth = (i: TeaInfo) => (CAKE.has(i.slug) ? 1.4 : BRICK.has(i.slug) ? 1.15 : 1);

export const teaArt = (i: TeaInfo) => (CAKE.has(i.slug) ? cake(i) : BRICK.has(i.slug) ? brick(i) : tin(i));

// 진열장 뒤 벽의 팔각 격자창. 창 너머 빛과 흐린 대나무 그림자, 역광으로 어두운 창살(步步锦 무늬)
const OUT = '275,19 381,125 381,275 275,381 125,381 19,275 19,125 125,19';
const IN = '265,43 357,135 357,265 265,357 135,357 43,265 43,135 135,43';
const BARS = [
  'M92 92H308V308H92Z', 'M122 148H278V252H122Z', 'M148 122H252V278H148Z', 'M172 172H228V228H172Z',
  'M150 30V92M250 30V92M150 308V370M250 308V370M30 150H92M30 250H92M308 150H370M308 250H370',
  'M92 200H122M278 200H308M200 92V122M200 278V308M148 200H172M228 200H252M200 148V172M200 228V252',
].join(' ');
export const windowArt = `<svg viewBox="0 0 400 400" aria-hidden="true">
  <defs>
    <clipPath id="win-in"><polygon points="${IN}"/></clipPath>
    <radialGradient id="win-light" cx=".45" cy=".4" r=".65"><stop offset="0" stop-color="#fff7e6"/><stop offset=".55" stop-color="#f3e0bb"/><stop offset="1" stop-color="#d4b483"/></radialGradient>
    <linearGradient id="win-frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6e472b"/><stop offset="1" stop-color="#3c2414"/></linearGradient>
    <filter id="win-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5"/></filter>
  </defs>
  <g clip-path="url(#win-in)">
    <rect width="400" height="400" fill="url(#win-light)"/>
    <g filter="url(#win-blur)" fill="#56664a" opacity=".5">
      <path d="M318 400 C322 300 326 200 336 40" stroke="#5d6b4f" stroke-width="7" fill="none"/>
      <path d="M296 400 C300 310 302 240 300 150" stroke="#5d6b4f" stroke-width="5" fill="none"/>
      <ellipse cx="292" cy="96" rx="34" ry="7" transform="rotate(-28 292 96)"/>
      <ellipse cx="356" cy="120" rx="30" ry="6" transform="rotate(22 356 120)"/>
      <ellipse cx="270" cy="150" rx="28" ry="6" transform="rotate(-12 270 150)"/>
      <ellipse cx="348" cy="196" rx="32" ry="6.5" transform="rotate(30 348 196)"/>
      <ellipse cx="278" cy="226" rx="30" ry="6" transform="rotate(-36 278 226)"/>
      <ellipse cx="330" cy="60" rx="26" ry="5.5" transform="rotate(-50 330 60)"/>
    </g>
    <path d="${BARS}" fill="none" stroke="#2a1a0f" stroke-width="6.5" stroke-linecap="square"/>
    <path d="${BARS}" fill="none" stroke="#a87449" stroke-width="1" opacity=".45" transform="translate(-1.5 -1.5)"/>
  </g>
  <path d="M${OUT.replaceAll(' ', ' L')}Z M${IN.replaceAll(' ', ' L')}Z" fill="url(#win-frame)" fill-rule="evenodd"/>
  <polygon points="${IN}" fill="none" stroke="#2a1a0f" stroke-width="14"/>
  <polygon points="${IN}" fill="none" stroke="#d6a26a" stroke-width="1.5" opacity=".55"/>
  <polygon points="${OUT}" fill="none" stroke="#1d1209" stroke-width="2"/>
</svg>`;
