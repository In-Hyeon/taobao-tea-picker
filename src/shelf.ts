// 메인 화면의 진열장·창문과 차 그림. guide.ts의 상수만 쓴다 (innerHTML에 넣어도 안전)
// 재질(주석, 원통 그늘, 포장지)의 그라데이션은 index.html 맨 위 <defs>에 있다
import type { TeaInfo } from './guide.ts';

// 병차(둥근 떡 모양으로 눌러 종이에 싼 차)와 벽돌차. 나머지는 주석 차통
const CAKE = new Set(['sheng', 'shou']); // 푸딩 백차는 세 상품 모두 잎차라 차통으로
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

// 간판 양옆에 거는 종이 등롱. 안에서 불이 비친다
export const lanternArt = `<svg viewBox="0 0 80 176" aria-hidden="true">
  <defs>
    <radialGradient id="lan-glow" cx=".5" cy=".45" r=".6"><stop offset="0" stop-color="#ffd49a"/><stop offset=".45" stop-color="#e9824f"/><stop offset="1" stop-color="#9c3424"/></radialGradient>
  </defs>
  <path d="M40 0V30" stroke="#1d120a" stroke-width="2"/>
  <rect x="26" y="28" width="28" height="9" rx="2" fill="#2b1a0f"/>
  <ellipse cx="40" cy="84" rx="34" ry="48" fill="url(#lan-glow)"/>
  <g fill="none" stroke="#7a2a1c" stroke-width="1" opacity=".45">
    <path d="M40 36V132"/><ellipse cx="40" cy="84" rx="20" ry="48"/><ellipse cx="40" cy="84" rx="31" ry="48"/>
  </g>
  <g stroke="#5c2016" stroke-width=".8" opacity=".35"><path d="M10 60H70M7 84H73M10 108H70"/></g>
  <rect x="26" y="130" width="28" height="9" rx="2" fill="#2b1a0f"/>
  <path d="M40 139V148" stroke="#2b1a0f" stroke-width="3"/>
  <g stroke="#a8372a" stroke-width="1.4"><path d="M35 148V174M38 148V176M40 148V176M42 148V176M45 148V174"/></g>
</svg>`;

// 진열장 윗면에 놓는 자사(紫砂) 찻주전자와 찻잔 둘
export const teapotArt = `<svg class="teaset" viewBox="0 0 170 70" aria-hidden="true">
  <defs>
    <radialGradient id="clay" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#9a5a44"/><stop offset=".6" stop-color="#6b3527"/><stop offset="1" stop-color="#3f1d14"/></radialGradient>
  </defs>
  <ellipse cx="80" cy="68" rx="78" ry="3" fill="#000" opacity=".45"/>
  <path d="M28 40 C14 36 8 26 6 18 C12 24 20 28 30 30 Z" fill="url(#clay)"/>
  <path d="M96 34 C112 30 116 50 98 56" fill="none" stroke="#56291d" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="62" cy="46" rx="38" ry="22" fill="url(#clay)"/>
  <rect x="34" y="62" width="56" height="5" rx="2" fill="#3f1d14"/>
  <ellipse cx="62" cy="26" rx="20" ry="4.5" fill="#56291d"/>
  <ellipse cx="62" cy="24" rx="16" ry="3.5" fill="url(#clay)"/>
  <circle cx="62" cy="18" r="4.5" fill="url(#clay)"/>
  <path d="M40 38 C48 32 60 30 70 31" fill="none" stroke="#fff" stroke-width="1.5" opacity=".18" stroke-linecap="round"/>
  <g>
    <path d="M118 52 H140 L136 66 H122 Z" fill="#e9e2d2"/><ellipse cx="129" cy="52" rx="11" ry="2.5" fill="#c9bfa8"/>
    <path d="M146 52 H168 L164 66 H150 Z" fill="#e9e2d2"/><ellipse cx="157" cy="52" rx="11" ry="2.5" fill="#c9bfa8"/>
    <path d="M120 54 H138" stroke="#2f6b5a" stroke-width="1" opacity=".7"/><path d="M148 54 H166" stroke="#2f6b5a" stroke-width="1" opacity=".7"/>
  </g>
</svg>`;

// 창 양옆 벽에 거는 족자: 비단 테두리, 종이에 큰 글자 하나와 붉은 인장
export const scrollArt = (ch: string) => `<svg viewBox="0 0 92 196" aria-hidden="true">
  <path d="M46 0 L20 16 M46 0 L72 16" stroke="#120b06" stroke-width="1.5" fill="none"/>
  <circle cx="46" cy="1.5" r="2" fill="#6b5a3a"/>
  <rect x="10" y="14" width="72" height="6" rx="3" fill="#3b2516"/>
  <rect x="12" y="20" width="68" height="164" fill="#4b4336"/>
  <rect x="12" y="20" width="68" height="164" fill="url(#round)" opacity=".35"/>
  <rect x="20" y="40" width="52" height="124" fill="#e6dcc6"/>
  <rect x="20" y="40" width="52" height="124" fill="url(#round)" opacity=".25"/>
  <text x="46" y="98" text-anchor="middle" dominant-baseline="central" font-family="Noto Serif SC, serif" font-weight="700" font-size="44" fill="#1f1a16">${ch}</text>
  <rect x="52" y="140" width="9" height="9" fill="#a4372a"/>
  <rect x="6" y="184" width="80" height="7" rx="3.5" fill="#3b2516"/>
  <rect x="2" y="184" width="8" height="7" rx="2" fill="#24150c"/><rect x="82" y="184" width="8" height="7" rx="2" fill="#24150c"/>
</svg>`;

// 한지 질감: 은은한 얼룩 + 고운 결 + 섬유 가닥. 600px 조각을 반복한다 (외부 이미지 없음)
export const hanji = () => {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fibers = Array.from({ length: 220 }, (_, k) => {
    const x = rnd() * 600, y = rnd() * 600, a = rnd() * Math.PI * 2, l = 14 + rnd() * 50, b = (rnd() - 0.5) * 18;
    const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
    const light = k % 4 === 0; // 네 가닥 중 하나는 종이보다 밝은 섬유
    return `<path d="M${x.toFixed(1)} ${y.toFixed(1)}Q${((x + x2) / 2 + b).toFixed(1)} ${((y + y2) / 2 - b).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" stroke="${light ? '#fffaf0' : '#8a7454'}" stroke-opacity="${light ? 0.75 : (0.08 + rnd() * 0.14).toFixed(2)}" stroke-width="${(0.5 + rnd() * 0.8).toFixed(1)}" fill="none"/>`;
  }).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
    <filter id="m"><feTurbulence type="fractalNoise" baseFrequency=".008" numOctaves="3" seed="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .36 0 0 0 0 .22 0 0 0 .32 -.11"/></filter>
    <filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .3 0 0 0 0 .25 0 0 0 0 .18 0 0 0 .14 0"/></filter>
    <rect width="600" height="600" filter="url(#m)"/><rect width="600" height="600" filter="url(#g)"/>${fibers}</svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const dataUrl = (svg: string) => `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;

// 종이 가장자리 구김: 주름 잡음에 빛을 비춰 그늘과 밝은 면을 만든다. 평평한 곳은 회색 50%라 soft-light로 얹으면 티가 안 난다
export const crumple = () => dataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600">
  <filter id="c" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="turbulence" baseFrequency=".007 .009" numOctaves="4" seed="9" stitchTiles="stitch"/>
    <feDiffuseLighting surfaceScale="5" lighting-color="#fff"><feDistantLight azimuth="235" elevation="50"/></feDiffuseLighting>
    <feComponentTransfer><feFuncR type="linear" slope=".65"/><feFuncG type="linear" slope=".65"/><feFuncB type="linear" slope=".65"/></feComponentTransfer>
  </filter>
  <rect width="600" height="600" filter="url(#c)"/></svg>`);

// 족자 막대 끝 마개(軸頭): 흑단에 놋쇠 고리. side는 막대의 어느 쪽 끝인지
export const rodCap = (side: 'l' | 'r', h: number) => {
  const w = 30, ring = side === 'l' ? w - 6 : 3;
  return dataUrl(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4434"/><stop offset=".22" stop-color="#8a705c"/><stop offset=".45" stop-color="#2c1d14"/><stop offset="1" stop-color="#120a06"/></linearGradient>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8c6a34"/><stop offset=".25" stop-color="#f0d79a"/><stop offset=".55" stop-color="#b38a48"/><stop offset="1" stop-color="#5e4520"/></linearGradient>
  </defs>
  <rect x="${side === 'l' ? 0 : 0}" y="0" width="${w}" height="${h}" rx="${h / 2.6}" fill="url(#e)"/>
  <rect x="${ring}" y="0" width="3" height="${h}" fill="url(#b)"/></svg>`);
};

// 위 막대를 벽 못에 거는 끈 (가로로 늘려도 선 굵기는 그대로)
export const rodCord = () => dataUrl(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 40" preserveAspectRatio="none">
  <path d="M18 40 L50 2 L82 40" fill="none" stroke="#1a110a" stroke-width="1.6" vector-effect="non-scaling-stroke"/></svg>`);
