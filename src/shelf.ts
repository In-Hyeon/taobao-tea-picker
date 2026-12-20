// 메인 화면의 진열장·창문과 차 그림. guide.ts의 상수만 쓴다 (innerHTML에 넣어도 안전)
// 재질(주석, 원통 그늘, 포장지)의 그라데이션은 index.html 맨 위 <defs>에 있다
import type { TeaInfo } from './guide.ts';

// 병차(둥근 떡 모양으로 눌러 종이에 싼 차)와 벽돌차. 나머지는 주석 차통, 대만차는 청자색 칠 차통
const CAKE = new Set(['sheng', 'shou', 'laobai', 'yueguang']); // 푸딩 백차는 세 상품 모두 잎차라 차통으로
const BRICK = new Set(['anhua', 'fuzhuan', 'zangcha']);

const vtext = (x: number, y: number, size: number, fill: string, s: string) =>
  `<text x="${x}" y="${y}" writing-mode="vertical-rl" text-anchor="middle" dominant-baseline="central" font-family="Noto Serif SC, serif" font-weight="700" font-size="${size}" letter-spacing="1" fill="${fill}">${s}</text>`;

// 종이 라벨: 찻물 색 띠, 가는 인쇄 테두리, 세로 중국어 이름, 아래에 붉은 인장
const label = (i: TeaInfo, x: number, y: number, w: number, h: number) => `
  <rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#efe7d4"/>
  <rect x="${x}" y="${y}" width="${w}" height="7" fill="${i.color}"/>
  <rect x="${x + 2.5}" y="${y + 9.5}" width="${w - 5}" height="${h - 12}" fill="none" stroke="#8c7a5c" stroke-width=".6"/>
  ${vtext(x + w / 2, y + 7 + (h - 19) / 2, i.zh.length > 4 ? 9.6 : i.zh.length > 3 ? 11.5 : 13, '#2a2420', i.zh)}
  <rect x="${x + w / 2 - 3}" y="${y + h - 11}" width="6" height="6" fill="#a4372a"/>`;

const tin = (i: TeaInfo) => `<svg viewBox="0 0 64 108" width="64" height="108" aria-hidden="true">
  <ellipse cx="32" cy="104.5" rx="30" ry="3.5" fill="#000" opacity=".5"/>
  <rect x="4" y="18" width="56" height="86" rx="2.5" fill="url(#${i.taiwan ? 'celadon' : 'pewter'})"/>
  <rect x="4" y="99" width="56" height="5" rx="2" fill="#000" opacity=".22"/>
  <rect x="3" y="5" width="58" height="15" rx="3" fill="url(#${i.taiwan ? 'celadon' : 'pewter'})"/>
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
    <radialGradient id="win-light" cx=".45" cy=".4" r=".65"><stop offset="0" style="stop-color:var(--sky-1)"/><stop offset=".55" style="stop-color:var(--sky-2)"/><stop offset="1" style="stop-color:var(--sky-3)"/></radialGradient>
    <!-- 새벽 하늘: 진열장에 가리지 않는 창 윗부분(y 43–228)에 사진 그라데이션이 다 보이게 -->
    <linearGradient id="win-dawn" gradientUnits="userSpaceOnUse" x1="0" y1="43" x2="0" y2="228"><stop offset="0" stop-color="#404366"/><stop offset="0.2" stop-color="#585374"/><stop offset="0.4" stop-color="#756983"/><stop offset="0.55" stop-color="#8f7c8f"/><stop offset="0.7" stop-color="#b09397"/><stop offset="0.85" stop-color="#d6ad9e"/><stop offset="1" stop-color="#f8c38c"/></linearGradient>
    <!-- 아침 하늘: 위쪽은 번루색(#70B3DC), 아래로 갈수록 투명해져 원래 흰금색이 드러난다 -->
    <linearGradient id="win-morning" gradientUnits="userSpaceOnUse" x1="0" y1="43" x2="0" y2="228"><stop offset="0" stop-color="#70b3dc"/><stop offset=".3" stop-color="#70b3dc" stop-opacity=".8"/><stop offset=".65" stop-color="#70b3dc" stop-opacity=".3"/><stop offset="1" stop-color="#70b3dc" stop-opacity="0"/></linearGradient>
    <!-- 저녁 하늘: 사용자가 준 사진 색, 새벽과 같은 범위 -->
    <linearGradient id="win-evening" gradientUnits="userSpaceOnUse" x1="0" y1="43" x2="0" y2="228"><stop offset="0" stop-color="#1f295b"/><stop offset="0.2" stop-color="#424684"/><stop offset="0.4" stop-color="#6d64a5"/><stop offset="0.55" stop-color="#9379b0"/><stop offset="0.7" stop-color="#b78bad"/><stop offset="0.85" stop-color="#ce9695"/><stop offset="1" stop-color="#d57f51"/></linearGradient>
    <linearGradient id="win-frame" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6e472b"/><stop offset="1" stop-color="#3c2414"/></linearGradient>
    <filter id="win-blur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5"/></filter>
  </defs>
  <g clip-path="url(#win-in)">
    <rect width="400" height="400" fill="url(#win-light)"/>
    <rect width="400" height="400" fill="url(#win-dawn)" style="opacity:var(--dawn)"/>
    <rect width="400" height="400" fill="url(#win-morning)" style="opacity:var(--morning)"/>
    <rect width="400" height="400" fill="url(#win-evening)" style="opacity:var(--evening)"/>
    <g filter="url(#win-blur)" style="fill:var(--bamboo);opacity:var(--bamboo-a)">
      <path d="M318 400 C322 300 326 200 336 40" style="stroke:var(--bamboo)" stroke-width="7" fill="none"/>
      <path d="M296 400 C300 310 302 240 300 150" style="stroke:var(--bamboo)" stroke-width="5" fill="none"/>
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
  const w = k % 2 ? -10 : 10;
  return `<path style="animation-delay:${d}s" d="M${x} ${y} C${x - w} ${y - h * .25} ${x + w} ${y - h * .45} ${x} ${y - h * .65} C${x - w * .8} ${y - h * .8} ${x + w * .5} ${y - h * .9} ${x} ${y - h}"/>`;
}).join('');
export const teapotArt = `<svg class="teaset" viewBox="0 0 220 124" aria-hidden="true">
  <defs>
    <radialGradient id="tp-clay" cx=".4" cy=".34" r=".72"><stop offset="0" stop-color="#94533e"/><stop offset=".45" stop-color="#743c2b"/><stop offset=".8" stop-color="#4a2217"/><stop offset="1" stop-color="#2c130c"/></radialGradient>
    <radialGradient id="tp-lid" cx=".38" cy=".25" r=".85"><stop offset="0" stop-color="#9c5a44"/><stop offset=".55" stop-color="#6e3727"/><stop offset="1" stop-color="#3a1a10"/></radialGradient>
    <radialGradient id="tp-knob" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#a8634a"/><stop offset="1" stop-color="#40190f"/></radialGradient>
    <linearGradient id="tp-spout" x1="0" y1="1" x2=".7" y2="0"><stop offset="0" stop-color="#3a1a10"/><stop offset=".55" stop-color="#7e4331"/><stop offset="1" stop-color="#5a2a1c"/></linearGradient>
    <linearGradient id="tp-porc" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8cfba"/><stop offset=".35" stop-color="#f6f1e6"/><stop offset=".7" stop-color="#ece5d5"/><stop offset="1" stop-color="#bdb39b"/></linearGradient>
    <linearGradient id="tp-tray" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a98451"/><stop offset="1" stop-color="#7d5c32"/></linearGradient>
    <filter id="tp-speck" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.3" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 .12 0 0 0 0 .05 0 0 0 0 .03 0 0 0 1.6 -.9"/></filter>
    <filter id="tp-blur" x="-50%" y="-20%" width="200%" height="140%"><feGaussianBlur stdDeviation="1.4"/></filter>
    <clipPath id="tp-body"><path d="M66 50 C88 50 102 60 102 76 C102 90 88 98 66 98 C44 98 30 90 30 76 C30 60 44 50 66 50 Z"/></clipPath>
  </defs>
  <!-- 대나무 차판 -->
  <ellipse cx="110" cy="119" rx="106" ry="3.5" fill="#000" opacity=".45"/>
  <rect x="6" y="100" width="208" height="8" rx="2" fill="url(#tp-tray)"/>
  <path d="${Array.from({ length: 17 }, (_, k) => `M${18 + k * 12} 100.5V107.5`).join('')}" stroke="#5e4220" stroke-width=".8" opacity=".45"/>
  <rect x="6" y="100" width="208" height="1.2" fill="#d9b97f" opacity=".6"/>
  <rect x="6" y="108" width="208" height="8" rx="2" fill="#5a3d1f"/>
  <rect x="6" y="108" width="208" height="1" fill="#2e1d0d" opacity=".6"/>
  <rect x="14" y="116" width="10" height="3" rx="1" fill="#3a2612"/><rect x="196" y="116" width="10" height="3" rx="1" fill="#3a2612"/>
  <!-- 찻주전자: 둥근 몸통의 자사호. 짧게 휜 주둥이, 둥근 고리 손잡이, 테가 있는 둥근 뚜껑과 구슬 꼭지 -->
  <ellipse cx="66" cy="100.6" rx="32" ry="2.2" fill="#000" opacity=".45"/>
  <path d="M38 60 C20 52 8 64 10 76 C12 88 24 92 34 87" fill="none" stroke="#3a1a11" stroke-width="6.4" stroke-linecap="round"/>
  <path d="M32 57.4 C19.5 54.6 12 65 13.4 75.6" fill="none" stroke="#c48a6a" stroke-width=".9" opacity=".4" stroke-linecap="round"/>
  <rect x="52" y="95" width="28" height="5" rx="2" fill="#2a120b"/>
  <path d="M97.5 64.5 C105.5 65.5 110.5 62.5 114.5 57.6 C115.6 56 116.9 54.5 118.7 54.2 L121.3 58.9 C119.9 59.1 119 59.9 118.7 61 C115.2 70 110 79.5 101.2 84.6 Z" fill="url(#tp-spout)"/>
  <path d="M101 66.6 C107 66.8 111.4 63.8 114.8 59.4" fill="none" stroke="#f0c39f" stroke-width=".9" opacity=".45" stroke-linecap="round"/>
  <ellipse cx="120" cy="56.55" rx="2.6" ry="1.05" transform="rotate(61 120 56.55)" fill="#1a0905"/>
  <path d="M66 50 C88 50 102 60 102 76 C102 90 88 98 66 98 C44 98 30 90 30 76 C30 60 44 50 66 50 Z" fill="url(#tp-clay)"/>
  <rect x="26" y="46" width="80" height="54" filter="url(#tp-speck)" clip-path="url(#tp-body)" opacity=".3"/>
  <g clip-path="url(#tp-body)">
    <ellipse cx="66" cy="53" rx="22" ry="5" fill="#1a0905" opacity=".5" filter="url(#tp-blur)"/>
    <ellipse cx="66" cy="99" rx="34" ry="7" fill="#120603" opacity=".55" filter="url(#tp-blur)"/>
    <ellipse cx="50" cy="66" rx="10" ry="7" fill="#f6d2b4" opacity=".22" filter="url(#tp-blur)"/>
    <ellipse cx="47" cy="64.5" rx="3.4" ry="2.1" fill="#fff3e6" opacity=".55" transform="rotate(-32 47 64.5)"/>
    <path d="M92 57 C100 63 103 71 102 79 C101 86 98 91 93 94" fill="none" stroke="#f3d9a4" stroke-width="3" opacity=".3" filter="url(#tp-blur)"/>
  </g>
  <ellipse cx="66" cy="52" rx="20" ry="3.6" fill="#24100a"/>
  <path d="M47 52 C47 44 56 40 66 40 C76 40 85 44 85 52 Z" fill="url(#tp-lid)"/>
  <path d="M47.4 51.3 A18.6 3.1 0 0 0 84.6 51.3" fill="none" stroke="#24100a" stroke-width="1.5" opacity=".75"/>
  <path d="M48.4 48.8 A17.6 3.1 0 0 0 83.6 48.8" fill="none" stroke="#e3a886" stroke-width=".7" opacity=".4"/>
  <path d="M52 45 C55.5 42.6 60 41.6 63 41.4" fill="none" stroke="#fff" stroke-width="1.1" opacity=".28" stroke-linecap="round"/>
  <rect x="63.5" y="36.6" width="5" height="4.2" rx="1.6" fill="#3a1a11"/>
  <circle cx="66" cy="34.8" r="4.2" fill="url(#tp-knob)"/>
  <ellipse cx="64.7" cy="33.5" rx="1.4" ry=".9" fill="#fff" opacity=".45"/>
  ${CUP(156, '#b7802f')}${CUP(190, '#a8722a')}
  <!-- 김 -->
  <g class="steam" filter="url(#tp-blur)">${STEAM(119.8, 52.5, 44, [0, -2.1])}${STEAM(156, 78, 36, [-0.9, -3])}${STEAM(190, 78, 32, [-1.7, -3.8])}</g>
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
