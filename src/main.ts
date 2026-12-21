import './style.css';
import data from '../data/teas.json'; // 예시 데이터: '../data/sample.json'
import { TEA_TYPES, pricePer100g, type Tea } from './types.ts';
import { FAMILIES } from './guide.ts';
import { skyAt, kstMinutes } from './sky.ts';
import { initMusic } from './music.ts';
import { teaArt, artWidth, windowArt, lanternArt, teapotArt, scrollArt, hanji, crumple, rodCap, rodCord } from './shelf.ts';

// 타오바오에서 온 글(상품명, 상점, 요약, 리뷰 등)은 모두 textContent로만 넣는다.
// innerHTML에는 guide.ts·shelf.ts의 상수만 들어간다.
const teas = data as Tea[];
const $ = (id: string) => document.getElementById(id)!;
const yuan = (n: number) => '¥' + n.toLocaleString('ko-KR', { maximumFractionDigits: 0 });
const num = (n: number) => n.toLocaleString('ko-KR');
// 원화 보기: 고정 환율로 어림한다 (아티팩트라 환율을 불러올 수 없다)
// ponytail: 고정 환율, 환율이 크게 바뀌면 이 숫자와 날짜만 고친다
const KRW_PER_CNY = 200.37, RATE_DATE = '2026년 12월';
const won = document.getElementById('won') as HTMLInputElement;
const money = (n: number) => won.checked ? `약 ${num(Math.round((n * KRW_PER_CNY) / 100) * 100)}원` : yuan(n);
const price = (n: number) => {
  const e = document.createElement('span');
  e.dataset.cny = String(n);
  e.textContent = money(n);
  return e;
};
document.getElementById('rate')!.textContent = `(1위안 ${KRW_PER_CNY}원, ${RATE_DATE} 기준)`;
won.addEventListener('change', () => {
  for (const e of document.querySelectorAll<HTMLElement>('[data-cny]')) e.textContent = money(Number(e.dataset.cny));
});
const TAIWAN = new Set(FAMILIES.flatMap((f) => f.types).filter((i) => i.taiwan).map((i) => i.type));
const taiwan = (t: Tea) => TAIWAN.has(t.type);
const ship = (s: boolean | null) => (s === null ? '상품 페이지에서 확인' : s ? '가능' : '불가');

console.assert(FAMILIES.flatMap((f) => f.types).length === TEA_TYPES.length, 'guide.ts에 빠진 차 종류가 있다');
// 상품이 있는 분류·종류만
const families = FAMILIES
  .map((f) => ({ ...f, types: f.types.filter((i) => teas.some((t) => t.type === i.type)) }))
  .filter((f) => f.types.length);

// 차 고르기: 분류별 목차 (휴대폰은 '차 고르기' 목록)
$('types').innerHTML = families.map((f) => `<section><h2>${f.name}</h2><ul>${f.types.map((i) =>
  `<li><a href="#${i.slug}">${i.type}</a></li>`).join('')}</ul></section>`).join('');

// 메인 화면: 분류마다 진열장 한 칸. 칸 너비는 놓인 차의 폭 합에 비례
// 바닥글: 개수와 가장 최근 확인 날짜
const kinds = families.reduce((n, f) => n + f.types.length, 0);
const lastChecked = teas.map((t) => t.checked_at).sort().at(-1);
$('foot-count').textContent = teas.length ? `${kinds}종, 상품 ${teas.length}개. ${lastChecked}에 확인한 정보입니다.` : '아직 등록된 상품이 없습니다.';
$('home-desc').textContent = families.length
  ? `티몰 공식 스토어에서 파는 ${teas.some(taiwan) ? '중국차와 대만차' : '중국차'} ${families.flatMap((f) => f.types).length}종을 진열장에 놓았습니다. 마음에 드는 차를 누르면 소개와 100g당 가격이 나옵니다.`
  : '아직 등록된 상품이 없습니다';
// 종이·막대 질감은 CSS 변수로 넘긴다
for (const [k, v] of Object.entries({
  '--hanji': hanji(), '--crumple': crumple(), '--cord': rodCord(),
  '--cap-l': rodCap('l', 18), '--cap-r': rodCap('r', 18), '--cap-bl': rodCap('l', 24), '--cap-br': rodCap('r', 24),
})) document.documentElement.style.setProperty(k, v);
$('window').innerHTML = windowArt;
// 창 하늘을 한국 시간에 맞춘다. 1분마다 다시 섞어 계단 없이 바뀐다
const paintSky = () => { for (const [k, v] of Object.entries(skyAt(kstMinutes()))) document.documentElement.style.setProperty(k, v); };
paintSky(); setInterval(paintSky, 60_000);
initMusic($('music') as HTMLButtonElement, $('volume') as HTMLInputElement);
$('lantern-l').innerHTML = $('lantern-r').innerHTML = lanternArt;
$('scroll-l').innerHTML = scrollArt('茶');
$('scroll-r').innerHTML = scrollArt('香');
// --cols: 휴대폰에서 한 줄에 놓을 개수. 6개까지는 한 줄, 넘으면 줄마다 고르게 (7 → 4+3, 11 → 6+5)
const cubby = (f: (typeof families)[number]) => `<section class="cubby" style="--n:${f.types.reduce((n, i) => n + artWidth(i), 0)};--cols:${Math.ceil(f.types.length / Math.ceil(f.types.length / 6))}"><h2>${f.name}</h2><ul>${f.types.map((i) =>
  `<li><a href="#${i.slug}"${i.taiwan ? ` aria-label="${i.type}, 대만차"` : ''}>${teaArt(i)}<span>${i.type}</span></a></li>`).join('')}</ul></section>`;
// 진열장 줄 배치 (사용자 지정). 여기 없는 분류는 맨 아래 한 줄씩
const ROWS = [['녹차'], ['백차'], ['황차', '화차'], ['우롱차'], ['홍차', '흑차'], ['보이차']];
const shelfRows = [...ROWS.map((r) => families.filter((f) => r.includes(f.name))), ...families.filter((f) => !ROWS.flat().includes(f.name)).map((f) => [f])].filter((r) => r.length);
$('cabinet').innerHTML = shelfRows.map((r) =>
  `<div class="shelf-row">${r.map(cubby).join('')}</div>`).join('') + teapotArt;
$('tw-note').hidden = !teas.some(taiwan);

// 차림표 한 줄
const item = (t: Tea) => {
  const c = (document.getElementById('card-tpl') as HTMLTemplateElement).content.cloneNode(true) as DocumentFragment;
  const q = (s: string) => c.querySelector<HTMLElement>(s)!;
  q('.brand [lang="zh-CN"]').textContent = t.brand;
  q('.brand .ko').textContent = t.brand_ko;
  q('.p span').replaceWith(price(pricePer100g(t)));
  q('.shop').textContent = t.shop;
  if (t.tier !== '입문') q('.low').remove();
  // 대만 브랜드는 중국 인증(老字号·非遗) 대상이 아니다: '없음'이 아니라 '해당 없음'
  const certs = taiwan(t) ? '老字号·非遗 해당 없음 (대만 브랜드)'
    : [t.checks.laozihao && '老字号 (오래된 상호 인증)', t.checks.feiyi && '非遗 (무형문화유산)'].filter(Boolean).join(', ');
  if (certs) q('.certs').textContent = certs; else q('.certs').remove();
  q('.spec').replaceChildren('평소 가격 ', price(t.price_cny), `, ${num(t.weight_g)}g`);
  q('.sum').textContent = t.summary_ko;
  const a = q('.go') as HTMLAnchorElement;
  if (t.url.startsWith('https://')) a.href = t.url; else a.setAttribute('aria-disabled', 'true');
  const rows: [string, string, boolean?][] = [
    ['상품명', t.title_zh, true], ['옵션', t.sku, true],
    ['좋은 점', t.review_pros], ['불만', t.review_cons],
    ['리뷰 수', `${num(t.reviews)}개`], ['판매량', t.sales, true],
    ['해외 배송', ship(t.ships_abroad)], ['확인 날짜', t.checked_at],
  ];
  q('dl').append(...rows.flatMap(([k, v, zh]) => {
    const dt = document.createElement('dt'), dd = document.createElement('dd');
    dt.textContent = k;
    dd.textContent = v;
    if (zh) dd.lang = 'zh-CN';
    return [dt, dd];
  }));
  return c;
};

// 보는 종류는 주소 끝(#longjing)으로 정한다. 카톡으로 특정 차를 보낼 수 있고 뒤로 가기도 된다
// 주소 끝이 없거나 모르는 값이면 메인 화면(진열장)
const show = () => {
  const fam = families.find((f) => f.types.some((i) => '#' + i.slug === location.hash));
  const cur = fam?.types.find((i) => '#' + i.slug === location.hash);
  document.body.dataset.view = cur ? 'tea' : 'shelf';
  // 폰 브라우저 윗줄 색: 종류 화면(폰)은 한지 상단 바, 나머지는 회벽
  $('theme').setAttribute('content', cur && matchMedia('(max-width: 760px)').matches ? '#f0e8d6' : '#2e2a25');
  if (!fam || !cur) { document.title = '타오바오 중국차 차림표'; return; }
  const rows = teas.filter((t) => t.type === cur.type).sort((a, b) => pricePer100g(a) - pricePer100g(b));

  for (const a of $('types').querySelectorAll('a')) {
    if (a.hash === '#' + cur.slug) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  document.documentElement.style.setProperty('--c', cur.color);
  document.title = `${cur.type}: 타오바오 중국차 차림표`;

  $('pick').innerHTML = teaArt(cur);
  $('zh').textContent = cur.zh;
  $('name').textContent = cur.type;
  $('kind').textContent = `${fam.name}${cur.taiwan ? ' (대만차)' : ''}, ${cur.hint}`;
  $('desc').textContent = cur.desc;
  $('fam-title').textContent = `${fam.name}란`;
  $('fam-desc').textContent = fam.desc;
  const sibs = fam.types.filter((i) => i !== cur);
  $('sibs').hidden = $('sibs-title').hidden = !sibs.length;
  $('sibs-title').textContent = `같은 ${fam.name}`;
  $('sibs').innerHTML = sibs.map((i) => `<a href="#${i.slug}">${i.type}</a>`).join('');

  $('cmp-title').textContent = `${cur.type} ${rows.length}개, 100g당 평소 가격이 낮은 순`;
  $('cards').replaceChildren(...rows.map(item));
};

addEventListener('hashchange', (e) => {
  const nav = $('nav');
  const fromDrawer = nav.matches(':popover-open');
  const before = document.body.dataset.view;
  show();
  if (fromDrawer) nav.hidePopover();
  if (document.body.dataset.view === 'shelf') {
    // 진열장으로 돌아오면 방금 보던 차에 초점을 둔다
    scrollTo(0, 0);
    const back = $('cabinet').querySelector<HTMLElement>(`a[href="#${new URL(e.oldURL).hash.slice(1)}"]`);
    (back ?? $('home-title')).focus({ preventScroll: !back });
  } else if (fromDrawer || before === 'shelf') {
    // 진열장이나 휴대폰 목록에서 골랐으면 맨 위로 가서 종류 이름에 초점
    scrollTo(0, 0);
    $('name').focus();
  } else if ($('intro').getBoundingClientRect().top < 0) {
    // 아래쪽 '같은 녹차' 등에서 골랐으면 소개가 보이게
    $('intro').scrollIntoView();
  }
});

// 아티팩트의 Markdown 내보내기가 보고 있는 종류와 상관없이 전체 목록을 받게
addEventListener('claude:export', (e) => (e as CustomEvent).detail.setRows('#cards', teas.map((t) => ({
  종류: t.type, '100g당 최저가': t.tier === '입문' ? 'O' : '', 브랜드: t.brand, '브랜드(한국어)': t.brand_ko, 상점: t.shop, 상품명: t.title_zh, 설명: t.summary_ko,
  옵션: t.sku, '평소 가격(위안, 할인 전)': t.price_cny, '무게(g)': t.weight_g, '100g당 평소 가격(위안)': Math.round(pricePer100g(t)),
  老字号: taiwan(t) ? '해당 없음' : t.checks.laozihao ? 'O' : '', 非遗: taiwan(t) ? '해당 없음' : t.checks.feiyi ? 'O' : '', 해외배송: ship(t.ships_abroad),
  리뷰수: t.reviews, 판매량: t.sales, 좋은점: t.review_pros, 불만: t.review_cons, 확인일: t.checked_at, 링크: t.url,
}))));

show();
