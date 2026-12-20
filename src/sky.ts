// 격자창 하늘: 한국 시간(UTC+9, 서머타임 없음)에 맞춰 새벽·아침·낮·황혼·저녁·밤으로 서서히 바뀐다.
// 아래 시각마다 색을 정해 두고, 그 사이는 분 단위로 섞는다. 지점 사이 = 단계가 넘어가는 구간.
// dawn·morning·evening: 새벽·저녁 세로 그라데이션(#win-dawn·#win-evening, 사용자가 준 사진 색)과
// 아침 위쪽 하늘색(#win-morning, 번루색 #70B3DC)을 얼마나 덮을지
type Look = { sky: [string, string, string]; bamboo: string; bambooA: number; glow: string; glowA: number; dawn?: number; morning?: number; evening?: number };
const NIGHT: Look = { sky: ['#2b3a5e', '#1a2442', '#0d1226'], bamboo: '#04060c', bambooA: .55, glow: '#7896d2', glowA: .12 };
const DAWN: Look = { sky: ['#b09397', '#756983', '#404366'], bamboo: '#2e2a44', bambooA: .4, glow: '#f2c0a0', glowA: .55, dawn: 1 };
const MORNING: Look = { sky: ['#fffdf4', '#f7ecd0', '#e2cc9a'], bamboo: '#5a6a4c', bambooA: .45, glow: '#ffecc8', glowA: .85, morning: 1 };
const DAY: Look = { sky: ['#fff7e6', '#f3e0bb', '#d4b483'], bamboo: '#56664a', bambooA: .5, glow: '#ffdaa8', glowA: 1 };
const DUSK: Look = { sky: ['#ffd9a8', '#f0a170', '#b8605a'], bamboo: '#4a2e2a', bambooA: .5, glow: '#ffb078', glowA: .9 };
const EVENING: Look = { sky: ['#b78bad', '#6d64a5', '#1f295b'], bamboo: '#120f22', bambooA: .55, glow: '#c08cb0', glowA: .4, evening: 1 };
// [하루 중 분, 색]. 밤 04:30까지 → 새벽 05:40 → 아침 07:00 → 낮 09:00~17:00 → 황혼 18:00 → 저녁 19:45 → 밤 20:30부터
const STOPS: [number, Look][] = [[270, NIGHT], [340, DAWN], [420, MORNING], [540, DAY], [1020, DAY], [1080, DUSK], [1185, EVENING], [1230, NIGHT]];

const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const hex = (c: number[]) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const mix = (a: string, b: string, t: number) => hex(rgb(a).map((v, i) => v + (rgb(b)[i] - v) * t));
const lerp = (a: number, b: number, t: number) => +(a + (b - a) * t).toFixed(3);

/** 하루 중 분(0–1439) → CSS 변수 */
export function skyAt(min: number): Record<string, string> {
  const m = ((min % 1440) + 1440) % 1440;
  // m 바로 앞뒤 지점. 20:30 이후와 04:30 이전은 자정을 넘겨 밤끼리 잇는다
  const i = STOPS.findIndex(([at]) => at > m);
  const [a0, A] = i <= 0 ? STOPS[STOPS.length - 1] : STOPS[i - 1];
  const [b0, B] = i <= 0 ? STOPS[0] : STOPS[i];
  const span = (b0 - a0 + 1440) % 1440, t = span ? ((m - a0 + 1440) % 1440) / span : 0;
  return {
    '--sky-1': mix(A.sky[0], B.sky[0], t), '--sky-2': mix(A.sky[1], B.sky[1], t), '--sky-3': mix(A.sky[2], B.sky[2], t),
    '--bamboo': mix(A.bamboo, B.bamboo, t), '--bamboo-a': String(lerp(A.bambooA, B.bambooA, t)),
    '--glow': rgb(mix(A.glow, B.glow, t)).join(' '), '--glow-a': String(lerp(A.glowA, B.glowA, t)),
    '--dawn': String(lerp(A.dawn ?? 0, B.dawn ?? 0, t)),
    '--morning': String(lerp(A.morning ?? 0, B.morning ?? 0, t)),
    '--evening': String(lerp(A.evening ?? 0, B.evening ?? 0, t)),
  };
}

/** 지금 한국 시각을 하루 중 분으로. 주소에 ?t=18:30 이 있으면 그 시각 */
export function kstMinutes(now = new Date(), search = location.search): number {
  const t = /^(\d{1,2}):(\d{2})$/.exec(new URLSearchParams(search).get('t') ?? '');
  if (t) return (+t[1] * 60 + +t[2]) % 1440;
  return (now.getUTCHours() * 60 + now.getUTCMinutes() + 540) % 1440;
}

export type Phase = 'dawn' | 'morning' | 'day' | 'dusk' | 'evening' | 'night';
/** 하루 중 분 → 시간대 (배경 음악이 고를 곡). 새벽 04:30, 아침 06:00, 낮 09:00, 황혼 17:00, 저녁 19:00, 밤 20:30 */
export function phaseAt(m: number): Phase {
  return m < 270 ? 'night' : m < 360 ? 'dawn' : m < 540 ? 'morning' : m < 1020 ? 'day' : m < 1140 ? 'dusk' : m < 1230 ? 'evening' : 'night';
}
