// 메인 화면 진열장에 놓을 차 그림. guide.ts의 상수만 쓴다 (innerHTML에 넣어도 안전)
import type { TeaInfo } from './guide.ts';

// 병차(둥근 떡 모양으로 눌러 종이에 싼 차)와 벽돌차. 나머지는 주석 차통
const CAKE = new Set(['baicha', 'sheng', 'shou']);
const BRICK = new Set(['anhua']);

// 라벨: 찻물 색 띠 + 세로로 쓴 중국어 이름
const label = (i: TeaInfo, x: number, y: number, w: number, h: number) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#eee6d2"/>
  <rect x="${x}" y="${y}" width="${w}" height="7" fill="${i.color}"/>
  <text x="${x + w / 2}" y="${y + 7 + (h - 7) / 2}" writing-mode="vertical-rl" text-anchor="middle" dominant-baseline="central"
    font-family="Noto Serif SC, serif" font-weight="700" font-size="${i.zh.length > 3 ? 12 : 13}" letter-spacing="1" fill="#2a2420">${i.zh}</text>`;

const tin = (i: TeaInfo) => `<svg viewBox="0 0 64 108" width="64" height="108" aria-hidden="true">
  <ellipse cx="32" cy="104" rx="29" ry="3.5" fill="#000" opacity=".45"/>
  <rect x="4" y="18" width="56" height="86" rx="3" fill="url(#pewter)"/>
  <rect x="3" y="6" width="58" height="14" rx="3" fill="url(#pewter)"/>
  <rect x="3" y="19" width="58" height="2" fill="#000" opacity=".3"/>
  ${label(i, 16, 30, 32, 64)}
  <rect x="16" y="30" width="32" height="64" fill="url(#round)"/>
</svg>`;

const cake = (i: TeaInfo) => `<svg viewBox="0 0 96 108" width="96" height="108" aria-hidden="true">
  <ellipse cx="48" cy="104" rx="34" ry="3.5" fill="#000" opacity=".45"/>
  <rect x="22" y="92" width="52" height="12" rx="2" fill="#2b1a0f"/>
  <rect x="22" y="92" width="52" height="2" fill="#fff" opacity=".12"/>
  <circle cx="48" cy="50" r="44" fill="url(#paper)"/>
  <g stroke="#a8987a" stroke-width=".8" opacity=".55">
    <path d="M48 50 L18 20 M48 50 L78 20 M48 50 L10 56 M48 50 L86 46 M48 50 L24 84 M48 50 L74 86"/>
  </g>
  <rect x="38" y="16" width="20" height="68" fill="#f3ecdb" opacity=".9"/>
  <text x="48" y="50" writing-mode="vertical-rl" text-anchor="middle" dominant-baseline="central"
    font-family="Noto Serif SC, serif" font-weight="700" font-size="13" letter-spacing="1" fill="#8e3324">${i.zh}</text>
  <circle cx="48" cy="50" r="44" fill="none" stroke="${i.color}" stroke-width="3" opacity=".8"/>
</svg>`;

const brick = (i: TeaInfo) => `<svg viewBox="0 0 76 108" width="76" height="108" aria-hidden="true">
  <ellipse cx="38" cy="104" rx="34" ry="3.5" fill="#000" opacity=".45"/>
  <rect x="4" y="12" width="68" height="92" rx="2" fill="#9c6f45"/>
  <rect x="4" y="12" width="68" height="92" rx="2" fill="url(#round)" opacity=".6"/>
  ${label(i, 24, 24, 28, 68)}
</svg>`;

// 진열장 칸 너비 계산용: 차통 1칸 기준, 병차는 더 넓다
export const artWidth = (i: TeaInfo) => (CAKE.has(i.slug) ? 1.3 : 1);

export const teaArt = (i: TeaInfo) => (CAKE.has(i.slug) ? cake(i) : BRICK.has(i.slug) ? brick(i) : tin(i));
