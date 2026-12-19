// 차 종류 그림: 위에서 본 흰 찻잔(찻물 색) + 그 차의 마른 찻잎 모양. 인라인 SVG만 쓴다 (외부 이미지 없음).
// 빛은 왼쪽 위. 상품 사진처럼 보이지 않게 단순한 설명 그림으로 둔다.
// 찻잎 모양(ko)은 일반적인 외형이다. 메인 세션 사실 확인 대상.
import type { TeaInfo } from './guide.ts';

type Shape = 'flat' | 'long' | 'seed' | 'bud' | 'mixed' | 'curl' | 'needle' | 'ball' | 'twist' | 'brick' | 'cake';
type Tone = [light: string, base: string, dark: string];

// w: 꼬인 잎(twist) 굵기
export const LEAF: Record<string, { shape: Shape; tone: Tone; ko: string; gold?: boolean; w?: number }> = {
  longjing: { shape: 'flat', tone: ['#b3b765', '#8c9243', '#5f6a2b'], ko: '솥에 눌러 납작해진 잎' },
  biluochun: { shape: 'curl', tone: ['#8a9a5a', '#5d6e35', '#3a4720'], ko: '소라처럼 돌돌 말린 가는 잎, 흰 솜털' },
  maofeng: { shape: 'bud', tone: ['#a9ad62', '#7f8a3e', '#56602a'], ko: '솜털 덮인 싹과 어린잎' },
  houkui: { shape: 'long', tone: ['#7f9446', '#5c7030', '#3d4c1f'], ko: '길고 납작하게 눌린 큰 잎' },
  guapian: { shape: 'seed', tone: ['#93a052', '#6c7a37', '#475224'], ko: '싹 없이 잎만, 수박씨처럼 짧은 잎' },
  baicha: { shape: 'mixed', tone: ['#c8c7a8', '#9a9a74', '#6c6c4e'], ko: '싹과 잎이 섞인 회녹색 잎' },
  yinzhen: { shape: 'needle', tone: ['#f3f0e2', '#d8d3bb', '#a9a386'], ko: '흰 솜털 덮인 가는 싹' },
  jasmine: { shape: 'twist', tone: ['#a3a764', '#7a7f45', '#53582c'], ko: '꽃향을 입힌 녹차 잎', w: 3.2 },
  tieguanyin: { shape: 'ball', tone: ['#7e9152', '#536636', '#33431f'], ko: '둥글게 말린 잎' },
  dahongpao: { shape: 'twist', tone: ['#7a4a2c', '#553019', '#331a0c'], ko: '굵게 꼬인 짙은 갈색 잎', w: 5.5 },
  dancong: { shape: 'twist', tone: ['#8a6234', '#634221', '#3f2912'], ko: '길게 꼬인 갈색 잎' },
  keemun: { shape: 'twist', tone: ['#5a3a28', '#3d2418', '#22130b'], ko: '가늘게 꼬인 검은 잎', w: 2.8 },
  lapsang: { shape: 'twist', tone: ['#4a3022', '#311d13', '#1c0f09'], ko: '꼬인 검은 잎' },
  jinjunmei: { shape: 'bud', tone: ['#6a4a2a', '#3e2816', '#22140a'], ko: '금빛 솜털이 섞인 작은 싹', gold: true },
  anhua: { shape: 'brick', tone: ['#7a5a3c', '#5a3f27', '#3a2716'], ko: '눌러 굳힌 벽돌 모양(茯砖), 금빛 반점', gold: true },
  sheng: { shape: 'cake', tone: ['#8a8250', '#665f36', '#433d20'], ko: '눌러 굳힌 둥근 병차, 녹갈색' },
  shou: { shape: 'cake', tone: ['#6e4a30', '#4d311e', '#2e1c10'], ko: '눌러 굳힌 둥근 병차, 짙은 갈색' },
};

const at = (x: number, y: number, a = 0, s = 1, sy = s) => `transform="translate(${x} ${y}) rotate(${a}) scale(${s} ${sy})"`;
const fuzz = (pts: [number, number][], c = '#f4f1e4') =>
  `<g fill="${c}" opacity=".8">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r=".9"/>`).join('')}</g>`;

const flat = (t: Tone, x: number, y: number, a: number, s: number, sy = s) =>
  `<g ${at(x, y, a, s, sy)}><path d="M0 0C10-6 34-7 52 0C34 7 10 6 0 0Z" fill="${t[1]}"/><path d="M0 0C10-6 34-7 52 0C34-2 12-2 0 0Z" fill="${t[0]}"/><path d="M2 0H48" stroke="${t[2]}" stroke-width=".8" opacity=".6"/></g>`;
const seed = (t: Tone, x: number, y: number, a: number) =>
  `<g ${at(x, y, a, 1.2)}><path d="M0 0C5-9 25-9 32 0C25 9 5 9 0 0Z" fill="${t[1]}"/><path d="M2-1C8-7 24-7 30-1" fill="none" stroke="${t[0]}" stroke-width="2.2" stroke-linecap="round"/><path d="M3 2C9 6 23 6 29 2" fill="none" stroke="${t[2]}" stroke-width="1" opacity=".7"/></g>`;
const bud = (t: Tone, x: number, y: number, a: number, gold?: boolean) =>
  `<g ${at(x, y, a, 1.25)}><path d="M0 0C6-7 20-8 28-3C20 2 8 5 0 0Z" fill="${t[1]}"/><path d="M0 0C6-7 20-8 28-3C20-4 8-3 0 0Z" fill="${t[0]}"/><path d="M4 3C10 9 20 8 24 4" fill="none" stroke="${t[2]}" stroke-width="2.4" stroke-linecap="round"/>${fuzz([[6, -4], [14, -6], [22, -5], [12, 4]], gold ? '#d9a441' : undefined)}</g>`;
const curl = (t: Tone, x: number, y: number, s: number) =>
  `<g ${at(x, y, 0, s)}><path d="M0 0c0-6 7-8 10-4s-1 10-7 9-9-9-2-14 17-2 16 8" fill="none" stroke="${t[1]}" stroke-width="4.5" stroke-linecap="round"/><path d="M0 0c0-6 7-8 10-4" fill="none" stroke="${t[0]}" stroke-width="1.6" stroke-linecap="round"/>${fuzz([[-6, 3], [8, -8], [14, 4]])}</g>`;
const needle = (t: Tone, x: number, y: number, a: number, s: number) =>
  `<g ${at(x, y, a, s)}><rect y="-3.2" width="44" height="6.4" rx="3.2" fill="${t[1]}"/><rect x="2" y="-3" width="40" height="2.6" rx="1.3" fill="${t[0]}"/><path d="M4 3.2H40" stroke="${t[2]}" stroke-width=".6" opacity=".7"/></g>`;
const ball = (t: Tone, x: number, y: number, r: number) =>
  `<g ${at(x, y)}><circle r="${r}" fill="${t[1]}"/><path d="M${-r * .7} ${-r * .2}A${r} ${r} 0 0 1 ${r * .3} ${-r * .85}" fill="none" stroke="${t[0]}" stroke-width="${r * .35}" stroke-linecap="round"/><path d="M${-r * .5} ${r * .4}q${r * .5}-${r * .4} ${r} 0" fill="none" stroke="${t[2]}" stroke-width="1" opacity=".7"/></g>`;
const twist = (t: Tone, x: number, y: number, a: number, s: number, w = 4) =>
  `<g ${at(x, y, a, s)}><path d="M0 0c8-5 14 4 22-1s12 3 20-1" fill="none" stroke="${t[1]}" stroke-width="${w}" stroke-linecap="round"/><path d="M1-1c8-5 13 2 21-2" fill="none" stroke="${t[0]}" stroke-width="${w / 3}" stroke-linecap="round"/></g>`;
// 고정된 흩뿌리기 (매번 같은 그림이 나오게 Math.random 대신)
const rnd = (i: number) => { const v = Math.sin(i * 12.9898) * 43758.5453; return v - Math.floor(v); };
const specks = (t: Tone, n: number, w: number, h: number, gold?: boolean) =>
  Array.from({ length: n }, (_, i) => {
    const x = (rnd(i) - .5) * w, y = (rnd(i + 99) - .5) * h, a = rnd(i + 7) * 6.28;
    return gold && i % 4 === 0
      ? `<circle cx="${x}" cy="${y}" r="1.4" fill="#d9a441"/>`
      : `<path d="M${x} ${y}l${(Math.cos(a) * 6).toFixed(1)} ${(Math.sin(a) * 6).toFixed(1)}" stroke="${i % 3 ? t[0] : t[2]}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>`;
  }).join('');

const leaves = (slug: string) => {
  const { shape, tone: t, gold, w } = LEAF[slug];
  switch (shape) {
    case 'flat': return flat(t, 196, 78, -18, 1.1) + flat(t, 214, 112, 8, 1.15) + flat(t, 200, 140, -4, 1.05) + flat(t, 238, 92, 28, .95) + flat(t, 232, 150, -22, 1);
    case 'long': return flat(t, 190, 84, -10, 1.75, 1.3) + flat(t, 194, 118, 4, 1.8, 1.35) + flat(t, 192, 152, -4, 1.7, 1.3);
    case 'seed': return [[200, 84, -14], [236, 96, 18], [204, 120, 6], [240, 134, -10], [210, 156, 12]].map(([x, y, a]) => seed(t, x, y, a)).join('');
    case 'bud': return [[200, 84, -14], [236, 98, 20], [202, 122, 4], [238, 138, -12], [212, 158, 10]].map(([x, y, a]) => bud(t, x, y, a, gold)).join('');
    case 'mixed': return flat(t, 196, 86, -16, 1) + flat(t, 222, 124, 14, 1.05) + flat(t, 200, 150, -6, .95) + needle(LEAF.yinzhen.tone, 214, 102, 6, .9);
    case 'curl': return curl(t, 214, 86, 1.25) + curl(t, 250, 104, 1.15) + curl(t, 212, 128, 1.2) + curl(t, 252, 146, 1.1) + curl(t, 232, 120, 1);
    case 'needle': return needle(t, 198, 82, -10, 1.15) + needle(t, 206, 106, 4, 1.2) + needle(t, 196, 130, -6, 1.1) + needle(t, 214, 152, 10, 1.05);
    case 'ball': return ball(t, 220, 92, 11) + ball(t, 250, 108, 10) + ball(t, 222, 124, 12) + ball(t, 254, 140, 10) + ball(t, 230, 154, 9);
    case 'twist': return twist(t, 196, 84, -12, 1.25, w) + twist(t, 204, 110, 6, 1.3, w) + twist(t, 198, 136, -4, 1.2, w) + twist(t, 214, 156, 12, 1.15, w);
    case 'brick': return `<g ${at(236, 118, -6)}><rect x="-44" y="-30" width="88" height="60" rx="5" fill="${t[2]}"/><rect x="-42" y="-28" width="84" height="56" rx="4" fill="${t[1]}"/><path d="M-38-24H34" stroke="${t[0]}" stroke-width="4" stroke-linecap="round" opacity=".7"/>${specks(t, 24, 76, 48, gold)}</g>`;
    case 'cake': return `<g ${at(236, 118)}><circle r="46" fill="${t[2]}"/><circle r="44" fill="${t[1]}"/><path d="M-30-20a40 40 0 0 1 44-16" fill="none" stroke="${t[0]}" stroke-width="7" stroke-linecap="round" opacity=".8"/>${specks(t, 22, 56, 56)}<circle r="5" fill="${t[2]}"/></g>`;
  }
};

let n = 0;
/** 찻잔 + 찻잎 그림. guide.ts의 상수만 들어가므로 이스케이프가 필요 없다. */
export const art = (info: TeaInfo) => {
  const id = `tea-art-${n++}`;
  return `<svg viewBox="0 0 320 220" role="img" aria-label="${info.type} 찻물 색과 마른 찻잎: ${LEAF[info.slug].ko}">
<defs>
  <radialGradient id="${id}p" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e4e0d4"/></radialGradient>
  <radialGradient id="${id}l" cx=".4" cy=".35" r=".75"><stop offset="0" style="stop-color:color-mix(in srgb, ${info.color} 70%, #fff)"/><stop offset=".7" stop-color="${info.color}"/><stop offset="1" style="stop-color:color-mix(in srgb, ${info.color} 78%, #000)"/></radialGradient>
  <filter id="${id}s" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6"/></filter>
</defs>
<ellipse cx="112" cy="124" rx="76" ry="72" fill="#3b2a1a" opacity=".18" filter="url(#${id}s)"/>
<circle cx="106" cy="114" r="74" fill="url(#${id}p)" stroke="#0000001a"/>
<circle cx="106" cy="114" r="60" fill="url(#${id}l)" stroke="#00000026" stroke-width="1.5"/>
<path d="M66 88a48 48 0 0 1 34-26" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".55"/>
<ellipse cx="136" cy="146" rx="9" ry="4" fill="#fff" opacity=".22" transform="rotate(-30 136 146)"/>
<g filter="drop-shadow(1px 2px 1.5px #3b2a1a55)" transform="translate(232 118) scale(1.3) translate(-232 -118)">${leaves(info.slug)}</g>
</svg>`;
};
