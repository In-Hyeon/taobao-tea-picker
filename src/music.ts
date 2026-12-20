// 배경 음악: 파일 없이 브라우저가 직접 연주하는 잔잔한 피아노 (Web Audio).
// 일본 앰비언트 피아노(haruka nakamura 풍)를 참고한 자작곡 여섯 개. 창 하늘과 같은 한국 시간대마다 곡이 다르다.
// 곡마다 박자·반주 짜임·음역·리듬을 다르게 해서 빠르기만 다른 같은 곡처럼 들리지 않게 한다.
//   새벽: 박 없이 화음을 하프처럼 굴려 치고 높은 음 몇 개, 뒤에 옅은 현 소리
//   아침: 오른손이 높은 음역에서 8분음표로 반짝이고 왼손은 2분음표 베이스
//   낮:   왼손이 쉬지 않고 굴러가는 펼친 화음 위에 노래하는 멜로디
//   황혼: 3박자 왈츠. 베이스 한 번, 화음 두 번, 길게 끄는 멜로디
//   저녁: 로파이처럼 살짝 끄는 리듬(스윙)과 엇박 화음, 재즈 9화음
//   밤:   마디마다 낮은 화음 한 번과 멜로디 한 음, 피아노만. 자장가
// 시간대가 바뀌면 8마디 악절이 끝날 때 다음 곡으로 넘어간다.
// 브라우저는 사용자가 화면을 누르기 전엔 소리를 막으므로, 막히면 처음 누르는 순간 시작한다.
import { kstMinutes, phaseAt, type Phase } from './sky.ts';

// 반주 한 마디: [8분음표 위치, 칠 음, 세기]. 음은 화음 [베이스, 아래→위 4음]의 번호,
// 'block' = 위 세 음을 함께, 'roll' = 다섯 음을 아래부터 굴려서. 세 번째 값 뒤의 +12는 한 옥타브 위
type Hit = [number, number | 'block' | 'roll', number, number?];
type Song = {
  bpm: number; beats: number; swing: number; bright: number; vol: number; pad: boolean;
  hits: Hit[];
  chords: number[][]; // 마디마다 [베이스, 4음]
  melody: [number, number][][]; // 마디마다 [8분음표 위치, 음]
  form: ('none' | 'full' | 'sparse')[]; // 8마디씩: 반주만 / 멜로디 / 멜로디 첫 음만
};
const FORM: Song['form'] = ['none', 'full', 'sparse', 'full'];
const SONGS: Record<Phase, Song> = {
  dawn: {
    bpm: 50, beats: 8, swing: 0, bright: .8, vol: .9, pad: true, form: FORM,
    hits: [[0, 'roll', .2]],
    chords: [[41, 48, 53, 57, 64], [40, 48, 55, 60, 64], [38, 45, 53, 57, 60], [34, 41, 50, 57, 60], [45, 48, 53, 57, 64], [46, 53, 57, 62, 65], [43, 50, 53, 58, 62], [36, 43, 53, 55, 60]],
    melody: [[[3, 81], [6, 79]], [[4, 79]], [[2, 77], [6, 81]], [[4, 84]], [[3, 81], [5, 84]], [[4, 82]], [[2, 82], [6, 79]], [[4, 77]]],
  },
  morning: {
    bpm: 80, beats: 8, swing: 0, bright: 1.15, vol: .95, pad: false, form: FORM,
    hits: [[0, 0, .36], [4, 1, .3], ...[2, 3, 4, 3, 2, 3, 4, 3].map((k, s): Hit => [s, k, s % 2 ? .13 : .17, 12])],
    chords: [[43, 50, 57, 59, 62], [42, 50, 54, 57, 62], [40, 47, 55, 59, 62], [36, 43, 52, 55, 59], [47, 50, 55, 59, 62], [48, 55, 62, 64, 67], [45, 52, 55, 60, 64], [38, 45, 55, 57, 62]],
    melody: [[[0, 83], [4, 81]], [[0, 78]], [[0, 79], [4, 78]], [[0, 76]], [[0, 83], [4, 86]], [[0, 84], [4, 83]], [[0, 81], [4, 79]], [[0, 79], [6, 78]]],
  },
  day: {
    bpm: 72, beats: 8, swing: 0, bright: 1, vol: 1, pad: false, form: FORM,
    hits: [0, 1, 2, 3, 4, 3, 2, 1].map((k, s): Hit => [s, k, s ? .26 - Math.abs(s - 4) * .008 : .42]),
    chords: [[38, 45, 52, 54, 57], [37, 45, 52, 57, 61], [35, 42, 47, 50, 54], [43, 50, 57, 59, 62], [42, 45, 50, 54, 57], [43, 50, 55, 58, 62], [40, 47, 52, 55, 59], [45, 52, 57, 62, 64]],
    melody: [[[0, 78], [4, 76], [6, 74]], [[0, 76], [6, 69]], [[0, 74], [4, 73], [6, 71]], [[0, 74]], [[0, 78], [4, 81], [6, 78]], [[0, 81], [4, 79], [6, 74]], [[0, 76], [2, 78], [4, 79], [6, 78]], [[0, 76], [6, 73]]],
  },
  dusk: {
    bpm: 58, beats: 6, swing: 0, bright: .9, vol: .95, pad: false, form: FORM,
    hits: [[0, 0, .4], [2, 'block', .17], [4, 'block', .13]],
    chords: [[39, 46, 51, 55, 62], [36, 43, 51, 55, 58], [44, 51, 55, 60, 63], [46, 53, 58, 63, 65], [43, 46, 51, 55, 58], [44, 51, 56, 59, 63], [41, 48, 51, 56, 60], [46, 53, 56, 60, 65]],
    melody: [[[0, 82]], [[0, 79], [4, 77]], [[0, 75]], [[0, 77], [4, 75]], [[0, 79], [2, 82], [4, 84]], [[0, 83]], [[0, 80], [4, 79]], [[0, 77]]],
  },
  evening: {
    bpm: 70, beats: 8, swing: .3, bright: .8, vol: .9, pad: false, form: FORM,
    hits: [[0, 0, .4], [5, 1, .28], [3, 'block', .2], [6, 'block', .15]],
    chords: [[45, 52, 60, 64, 67], [38, 45, 53, 57, 64], [43, 50, 59, 64, 69], [36, 43, 52, 59, 62], [41, 48, 57, 60, 64], [47, 53, 57, 62, 65], [40, 47, 57, 62, 64], [40, 47, 56, 59, 62]],
    melody: [[[1, 76], [3, 72], [4, 74]], [[0, 77], [3, 76]], [[1, 74], [3, 71]], [[0, 72], [4, 71]], [[1, 72], [3, 69], [4, 72]], [[0, 74], [3, 77]], [[1, 76], [4, 74]], [[0, 71], [3, 68]]],
  },
  night: {
    bpm: 50, beats: 8, swing: 0, bright: .7, vol: .8, pad: false, form: ['none', 'full', 'full', 'sparse'],
    hits: [[0, 0, .34], [.4, 'block', .14]],
    chords: [[36, 43, 52, 55, 59], [45, 52, 55, 60, 64], [41, 48, 52, 57, 60], [43, 50, 55, 60, 62], [40, 47, 50, 55, 59], [41, 48, 55, 57, 64], [38, 45, 53, 57, 60], [43, 50, 53, 60, 62]],
    melody: [[[4, 76]], [[2, 72], [5, 76]], [[4, 69]], [[4, 74]], [[2, 71], [5, 74]], [[4, 72]], [[2, 74], [5, 69]], [[4, 67]]],
  },
};

let ctx: AudioContext | undefined, bus: GainNode, master: GainNode, wow: GainNode, noise: AudioBuffer;
let next = 0, bar = 0, sec = 0, phase: Phase | undefined, song = SONGS.day;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

// 펠트 업라이트 피아노 한 음: 기음은 두 줄(살짝 어긋나 맥놀이), 배음 셋, 처음엔 빨리 줄고 그 뒤로 길게 남는다
function play(m: number, t: number, v: number) {
  const c = ctx!, f = 440 * 2 ** ((m - 69) / 12), tau = Math.max(.8, 2.6 - (m - 40) * .04), end = t + .35 + tau * 3.5;
  v *= song.vol;
  const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = .2;
  lp.frequency.setValueAtTime(Math.min(3500, f * (3 + v * 4) * song.bright), t); lp.frequency.setTargetAtTime(f * 1.8 * song.bright, t, .3);
  const pan = c.createStereoPanner(); pan.pan.value = Math.max(-.4, Math.min(.4, (m - 60) / 40));
  lp.connect(pan).connect(bus);
  const parts: [number, number, number][] = [[1, .5, -.8], [1, .5, .8], [2, .4, 0], [3, .16, 0], [4, .07, 0]];
  for (const [n, amp, cents] of parts) {
    const o = c.createOscillator(), g = c.createGain(), peak = amp * v;
    o.frequency.value = f * n * Math.sqrt(1 + .0003 * n * n); o.detune.value = cents;
    if (n === 1) wow.connect(o.detune);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + .012);
    g.gain.setTargetAtTime(peak * .4, t + .012, .12 / n); g.gain.setTargetAtTime(0, t + .35, tau / n ** .6);
    o.connect(g).connect(lp); o.start(t); o.stop(end);
  }
  // 펠트 해머가 줄에 닿는 낮고 부드러운 소리
  const h = c.createBufferSource(), hp = c.createBiquadFilter(), hg = c.createGain();
  h.buffer = noise; hp.type = 'lowpass'; hp.frequency.value = Math.min(1200, f * 2);
  hg.gain.setValueAtTime(.08 * v, t); hg.gain.setTargetAtTime(0, t, .015);
  h.connect(hp).connect(hg).connect(lp); h.start(t); h.stop(t + .1);
}

// 옅은 현 소리: 화음 위 세 음을 천천히 부풀었다 사라지게 (새벽)
function pad(notes: number[], t: number, dur: number) {
  const c = ctx!, lp = c.createBiquadFilter(), g = c.createGain();
  lp.type = 'lowpass'; lp.frequency.value = 900; lp.connect(g).connect(bus);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.022 * song.vol, t + dur * .4); g.gain.setTargetAtTime(0, t + dur * .75, dur * .25);
  for (const m of notes) for (const cents of [-7, 7]) {
    const o = c.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 440 * 2 ** ((m - 69) / 12); o.detune.value = cents;
    o.connect(lp); o.start(t); o.stop(t + dur * 2);
  }
}

function playBar(t0: number) {
  // 8마디마다 지금 시간대를 보고, 바뀌었으면 새 곡을 처음(반주만)부터
  const k = bar % 8;
  if (k === 0) {
    const p = phaseAt(kstMinutes());
    if (p !== phase) { phase = p; song = SONGS[p]; sec = 0; } else sec++;
  }
  bar++;
  const part = song.form[sec % song.form.length], ch = song.chords[k];
  // 박자를 조금씩 흔들고, 여덟째 마디 끝은 늦춰서 숨을 쉰다. 스윙이면 홀수 8분음표를 뒤로 민다
  const e = 30 / song.bpm * rand(.98, 1.02) * (k === 7 ? 1.08 : 1);
  const at = (slot: number) => t0 + (slot + (slot % 2 === 1 ? song.swing : 0)) * e + rand(-.008, .008);
  for (const [slot, what, v, up = 0] of song.hits) {
    const t = at(slot), vel = v * rand(.9, 1.05);
    if (what === 'block') ch.slice(2).forEach((m, i) => play(m + up, t + i * .012, vel));
    else if (what === 'roll') ch.forEach((m, i) => play(m + up, t + i * .11, vel * (i ? 1 : 1.6)));
    else play(ch[what] + up, t, vel);
  }
  if (song.pad) pad(ch.slice(2), t0, song.beats * e);
  if (part === 'full') for (const [s, m] of song.melody[k]) play(m, at(s) + .015, rand(.4, .48));
  if (part === 'sparse') play(song.melody[k][0][1], at(song.melody[k][0][0]) + .03, .36);
  return song.beats * e;
}

function tick() {
  if (!ctx || ctx.state !== 'running') return;
  if (next < ctx.currentTime + .05) next = ctx.currentTime + .1;
  while (next < ctx.currentTime + 1.2) next += playBar(next);
}

function setup() {
  const c = ctx = new AudioContext(), sr = c.sampleRate;
  noise = c.createBuffer(1, sr * 2, sr);
  noise.getChannelData(0).forEach((_, i, d) => (d[i] = Math.random() * 2 - 1));
  // 작은 방 울림: 어둡게 다듬은 잡음이 2초쯤 사그라든다
  const len = sr * 2, ir = c.createBuffer(2, len, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch); let lo = 0;
    for (let i = 0; i < len; i++) { lo += (Math.random() * 2 - 1 - lo) * .25; d[i] = lo * Math.exp(-i / sr * 3); }
  }
  const verb = c.createConvolver(), wet = c.createGain(), tone = c.createBiquadFilter(), comp = c.createDynamicsCompressor();
  verb.buffer = ir; wet.gain.value = .3; tone.type = 'lowpass'; tone.frequency.value = 5500;
  bus = c.createGain(); master = c.createGain(); master.gain.value = 0;
  bus.connect(master); bus.connect(verb).connect(wet).connect(master);
  master.connect(tone).connect(comp).connect(c.destination);
  // 테이프처럼 천천히 흔들리는 음정 (±3센트)
  const lfo = c.createOscillator(); wow = c.createGain(); lfo.frequency.value = .35; wow.gain.value = 3; lfo.connect(wow); lfo.start();
  // 아주 옅은 테이프 잡음
  const hiss = c.createBufferSource(), hf = c.createBiquadFilter(), hg = c.createGain();
  hiss.buffer = noise; hiss.loop = true; hf.type = 'bandpass'; hf.frequency.value = 4000; hf.Q.value = .4; hg.gain.value = .012;
  hiss.connect(hf).connect(hg).connect(master); hiss.start();
  setInterval(tick, 300);
}

export function initMusic(btn: HTMLButtonElement) {
  let on = localStorage.getItem('music') !== 'off';
  const start = () => {
    if (!on || document.hidden) return;
    if (!ctx) setup();
    ctx!.resume().then(() => { master.gain.setTargetAtTime(.14, ctx!.currentTime, .8); tick(); }, () => {});
  };
  const stop = () => {
    if (!ctx) return;
    master.gain.setTargetAtTime(0, ctx.currentTime, .15);
    setTimeout(() => { if (!on || document.hidden) ctx!.suspend(); }, 600);
  };
  const show = () => { btn.setAttribute('aria-pressed', String(on)); btn.title = on ? '음악 끄기' : '음악 켜기'; };
  btn.addEventListener('click', () => {
    on = !on; localStorage.setItem('music', on ? 'on' : 'off'); show();
    if (on) start(); else stop();
  });
  // 바로 틀어 보고, 막히면 화면을 처음 누를 때 시작
  start();
  for (const ev of ['pointerdown', 'keydown']) addEventListener(ev, start, { capture: true });
  // 다른 앱·탭으로 가면 멈추고 돌아오면 이어서
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  show();
}
