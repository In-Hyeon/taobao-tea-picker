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
// 진열장 위 대나무 차판에 놓인 자사 찻주전자와 품명배 둘. 주둥이와 잔에서 김이 은은하게 오른다 (움직임은 style.css)
const CUP = (x: number, tea: string) => `
  <g>
    <ellipse cx="${x}" cy="101" rx="7" ry="1.6" fill="#000" opacity=".35"/>
    <rect x="${x - 5}" y="96" width="10" height="5" rx="1.5" fill="#d9d0bb"/>
    <path d="M${x - 13} 82 H${x + 13} C${x + 12.5} 91 ${x + 7} 98 ${x} 98 C${x - 7} 98 ${x - 12.5} 91 ${x - 13} 82 Z" fill="url(#tp-porc)"/>
    <path d="M${x - 12} 85.5 C${x - 4} 87 ${x + 4} 87 ${x + 12} 85.5" fill="none" stroke="#3f7566" stroke-width=".8" opacity=".55"/>
    <ellipse cx="${x}" cy="82" rx="13" ry="3" fill="#eee8da"/>
    <ellipse cx="${x}" cy="82.6" rx="11" ry="2.2" fill="${tea}"/>
    <ellipse cx="${x - 3.5}" cy="82.2" rx="3.5" ry=".7" fill="#fff6dd" opacity=".55"/>
    <path d="M${x - 13} 82 A13 3 0 0 0 ${x + 13} 82" fill="none" stroke="#fffaf0" stroke-width=".7" opacity=".8"/>
    <path d="M${x + 8} 86 C${x + 9} 91 ${x + 6} 95 ${x + 3} 97" fill="none" stroke="#fffaf0" stroke-width="1.2" opacity=".5" stroke-linecap="round"/>
  </g>`;
const STEAM = (x: number, y: number, h: number, delays: number[]) => delays.map((d, k) => {
  const w = k % 2 ? -7 : 7;
  return `<path style="animation-delay:${d}s" d="M${x} ${y} C${x - w} ${y - h * .25} ${x + w} ${y - h * .45} ${x} ${y - h * .65} C${x - w * .8} ${y - h * .8} ${x + w * .5} ${y - h * .9} ${x} ${y - h}"/>`;
}).join('');
export const teapotArt = `<svg class="teaset" viewBox="0 0 220 124" aria-hidden="true">
  <defs>
    <linearGradient id="tp-clay" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2e150e"/><stop offset=".18" stop-color="#6e3a2a"/><stop offset=".38" stop-color="#8a4c38"/><stop offset=".62" stop-color="#6a3424"/><stop offset=".88" stop-color="#3c1b11"/><stop offset="1" stop-color="#261009"/></linearGradient>
    <linearGradient id="tp-lid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4a2316"/><stop offset=".35" stop-color="#93533e"/><stop offset=".7" stop-color="#6a3424"/><stop offset="1" stop-color="#3a1a10"/></linearGradient>
    <linearGradient id="tp-spout" x1="0" y1="1" x2=".7" y2="0"><stop offset="0" stop-color="#3a1a10"/><stop offset=".55" stop-color="#7e4331"/><stop offset="1" stop-color="#5a2a1c"/></linearGradient>
    <linearGradient id="tp-porc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cfba"/><stop offset=".35" stop-color="#f6f1e6"/><stop offset=".7" stop-color="#ece5d5"/><stop offset="1" stop-color="#bdb39b"/></linearGradient>
    <linearGradient id="tp-tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a98451"/><stop offset="1" stop-color="#7d5c32"/></linearGradient>
    <filter id="tp-speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .12 0 0 0 0 .05 0 0 0 0 .03 0 0 0 1.6 -.9"/></filter>
    <filter id="tp-blur" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>
    <clipPath id="tp-body"><path d="M49 57 C45 62 31 77 25 88 C22.5 93 25.5 97.5 33 97.5 H99 C106.5 97.5 109.5 93 107 88 C101 77 87 62 83 57 Z"/></clipPath>
  </defs>
  <!-- 대나무 차판 -->
  <ellipse cx="110" cy="119" rx="106" ry="3.5" fill="#000" opacity=".45"/>
  <rect x="6" y="100" width="208" height="8" rx="2" fill="url(#tp-tray)"/>
  <path d="${Array.from({ length: 17 }, (_, k) => `M${18 + k * 12} 100.5V107.5`).join('')}" stroke="#5e4220" stroke-width=".8" opacity=".45"/>
  <rect x="6" y="100" width="208" height="1.2" fill="#d9b97f" opacity=".6"/>
  <rect x="6" y="108" width="208" height="8" rx="2" fill="#5a3d1f"/>
  <rect x="6" y="108" width="208" height="1" fill="#2e1d0d" opacity=".6"/>
  <rect x="14" y="116" width="10" height="3" rx="1" fill="#3a2612"/><rect x="196" y="116" width="10" height="3" rx="1" fill="#3a2612"/>
  <!-- 찻주전자: 석표(石瓢)형 자사호. 넓은 바닥에서 좁아지는 몸통, 곧은 주둥이, 다리 모양 꼭지, 짧은 발 셋 -->
  <ellipse cx="66" cy="100.6" rx="44" ry="2.2" fill="#000" opacity=".45"/>
  <path d="M45 63 C30 59 14 63 13 73 C12 82 20 88 33 89.5" fill="none" stroke="#3a1a11" stroke-width="6.5" stroke-linecap="round"/>
  <path d="M38 63.6 C27 62 17.5 65.5 16.5 73 C16 79 21 84 30 86" fill="none" stroke="#c48a6a" stroke-width="1" opacity=".35" stroke-linecap="round"/>
  <rect x="29" y="95.5" width="8" height="4.6" rx="1.6" fill="#2a120b"/><rect x="95" y="95.5" width="8" height="4.6" rx="1.6" fill="#2a120b"/><rect x="62" y="96" width="8" height="4.4" rx="1.6" fill="#341810"/>
  <path d="M49 57 C45 62 31 77 25 88 C22.5 93 25.5 97.5 33 97.5 H99 C106.5 97.5 109.5 93 107 88 C101 77 87 62 83 57 Z" fill="url(#tp-clay)"/>
  <rect x="20" y="54" width="92" height="46" filter="url(#tp-speck)" clip-path="url(#tp-body)" opacity=".35"/>
  <g clip-path="url(#tp-body)">
    <ellipse cx="66" cy="58.5" rx="20" ry="4.5" fill="#1a0905" opacity=".55" filter="url(#tp-blur)"/>
    <path d="M42 68 C36 75 32 83 30.5 91" fill="none" stroke="#f2c9a6" stroke-width="5" opacity=".2" filter="url(#tp-blur)" stroke-linecap="round"/>
    <path d="M47 63 C44 66 42 69 40.5 72" fill="none" stroke="#fff1e0" stroke-width="1.4" opacity=".45" stroke-linecap="round"/>
    <path d="M25 93 C40 97.5 92 97.5 107 93" fill="none" stroke="#150704" stroke-width="3" opacity=".45" filter="url(#tp-blur)"/>
  </g>
  <path d="M85 60 C95 69 103 79 106.6 89.5" fill="none" stroke="#f3d9a4" stroke-width="1.3" opacity=".4" stroke-linecap="round"/>
  <path d="M100 76 L127.5 58.8 C129.3 57.8 131.6 59.4 130.9 61.3 L106.5 91 C104 88 101.5 82 100 76 Z" fill="url(#tp-spout)"/>
  <path d="M102 77.5 L127.6 60.4" stroke="#f0c39f" stroke-width=".9" opacity=".45" stroke-linecap="round"/>
  <ellipse cx="129.6" cy="59.9" rx="2.5" ry="1.25" transform="rotate(48 129.6 59.9)" fill="#1a0905"/>
  <ellipse cx="66" cy="57" rx="17.5" ry="3.3" fill="#24100a"/>
  <path d="M49.5 57 C49.5 52.6 57 50.6 66 50.6 C75 50.6 82.5 52.6 82.5 57 Z" fill="url(#tp-lid)"/>
  <path d="M49.6 56.6 A16.4 2.8 0 0 0 82.4 56.6" fill="none" stroke="#e3a886" stroke-width=".7" opacity=".45"/>
  <path d="M59.6 51.2 C59.6 44.6 72.4 44.6 72.4 51.2" fill="none" stroke="#3f1d13" stroke-width="3.4" stroke-linecap="round"/>
  <path d="M60.6 49.6 C61.4 46.4 64 45.4 66 45.4" fill="none" stroke="#d9a07e" stroke-width=".9" opacity=".55" stroke-linecap="round"/>
  <path d="M54 53 C57 51.8 61 51.3 64 51.3" fill="none" stroke="#fff" stroke-width=".9" opacity=".25" stroke-linecap="round"/>
  ${CUP(156, '#b7802f')}${CUP(190, '#a8722a')}
  <!-- 김 -->
  <g class="steam" filter="url(#tp-blur)">${STEAM(130, 56, 42, [0, -3.2])}${STEAM(156, 78, 34, [-1.4, -4.6])}${STEAM(190, 78, 30, [-2.6, -5.8])}</g>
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
