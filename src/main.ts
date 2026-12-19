import './style.css';
import data from '../data/teas.json'; // 예시 데이터: '../data/sample.json'
import { TEA_TYPES, pricePer100g, type Tea } from './types.ts';
import { FAMILIES } from './guide.ts';

const teas = data as Tea[];
const $ = (id: string) => document.getElementById(id)!;
// 타오바오에서 온 글은 HTML 문자열에 넣기 전에 반드시 거친다
const esc = (v: string | number) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (n: number) => n.toLocaleString('ko-KR', { maximumFractionDigits: 1 });
const ship = (s: boolean | null) => (s === null ? '상품 페이지에서 확인' : s ? '가능' : '불가');

console.assert(FAMILIES.flatMap((f) => f.types).length === TEA_TYPES.length, 'guide.ts에 빠진 차 종류가 있다');
// 상품이 있는 분류·종류만
const families = FAMILIES
  .map((f) => ({ ...f, types: f.types.filter((i) => teas.some((t) => t.type === i.type)) }))
  .filter((f) => f.types.length);

const row = (t: Tea, max: number) => {
  const p = pricePer100g(t);
  const certs = [t.checks.laozihao && '老字号', t.checks.feiyi && '非遗'].filter(Boolean);
  return `<li class="p">
  <div class="who"><h3 lang="zh-CN" translate="no">${esc(t.brand)}</h3><p class="shop" lang="zh-CN" translate="no">${esc(t.shop)}</p></div>
  <p class="per"><span class="yuan">¥${num(p)}</span> <span class="unit">100g당 정가</span>${t.tier === '입문' ? ' <span class="low">100g당 최저가</span>' : ''}</p>
  <div class="meter" aria-hidden="true"><i style="width:${((p / max) * 100).toFixed(1)}%"></i></div>
  <p class="sum">${esc(t.summary_ko)}</p>
  ${certs.length ? `<p class="cert">인증 ${certs.map((c) => `<b lang="zh-CN">${c}</b>`).join(', ')}</p>` : ''}
  <a class="ts-button go" href="${esc(t.url.startsWith('https://') ? t.url : '#')}" target="_blank" rel="noopener noreferrer">타오바오에서 보기<span class="sr"> (새 탭)</span></a>
  <details class="more">
    <summary>자세히 보기</summary>
    <dl>
      <dt>상품명</dt><dd lang="zh-CN">${esc(t.title_zh)}</dd>
      <dt>옵션</dt><dd lang="zh-CN">${esc(t.sku)}</dd>
      <dt>정가</dt><dd>¥${num(t.price_cny)} (할인 전), ${num(t.weight_g)}g</dd>
      <dt>좋은 점</dt><dd>${esc(t.review_pros)}</dd>
      <dt>불만</dt><dd>${esc(t.review_cons)}</dd>
      <dt>리뷰</dt><dd>${num(t.reviews)}개</dd>
      <dt>판매량</dt><dd lang="zh-CN">${esc(t.sales)}</dd>
      <dt>해외 배송</dt><dd>${ship(t.ships_abroad)}</dd>
      <dt>확인 날짜</dt><dd>${esc(t.checked_at)}</dd>
    </dl>
  </details>
</li>`;
};

// 고르는 목록은 한 번만 그리고, 고를 때는 표시만 바꾼다 (누른 링크의 초점이 남게)
$('fams').innerHTML = families.map((f, n) => `<a href="#${f.types[0].slug}" data-f="${n}">${esc(f.name)}</a>`).join('');
$('types').innerHTML = families.map((f, n) => f.types.map((i) =>
  `<a href="#${i.slug}" data-f="${n}" style="--c:${i.color}"><b>${esc(i.type)}</b><span>${esc(i.hint)}</span></a>`).join('')).join('');

// 보는 종류는 주소 끝(#longjing)으로 정한다. 카톡으로 특정 차를 보낼 수 있게
const show = () => {
  const fam = families.find((f) => f.types.some((i) => '#' + i.slug === location.hash)) ?? families[0];
  if (!fam) { $('name').textContent = '아직 등록된 상품이 없습니다.'; return; }
  const cur = fam.types.find((i) => '#' + i.slug === location.hash) ?? fam.types[0];
  const rows = teas.filter((t) => t.type === cur.type).sort((a, b) => pricePer100g(a) - pricePer100g(b));
  const f = String(families.indexOf(fam));

  for (const a of $('pick').querySelectorAll<HTMLAnchorElement>('a')) {
    const now = a.parentElement!.id === 'fams' ? a.dataset.f === f : a.hash === '#' + cur.slug;
    if (now) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    if (a.parentElement!.id === 'types') a.hidden = a.dataset.f !== f;
  }
  $('spot').style.setProperty('--c', cur.color);
  $('name').textContent = cur.type;
  $('fam').innerHTML = `<span lang="zh-CN">${esc(cur.zh)}</span> ${esc(fam.name)}`;
  $('desc').textContent = cur.desc;
  $('famdesc').textContent = fam.desc;
  $('cmp').textContent = `상품 ${rows.length}개, 100g당 정가가 낮은 순`;
  $('products').innerHTML = rows.map((t) => row(t, pricePer100g(rows.at(-1)!))).join('');
  $('fams').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};

addEventListener('hashchange', () => {
  show();
  // 아래에서 분류 탭을 눌렀으면 종류 목록이 보이게
  if ($('types').getBoundingClientRect().top < 0) $('pick').scrollIntoView();
});

const dates = teas.map((t) => t.checked_at).sort();
if (teas.length) $('count').textContent = `${families.reduce((n, f) => n + f.types.length, 0)}종, 상품 ${teas.length}개. ${dates[0] === dates.at(-1) ? dates[0] : `${dates[0]} ~ ${dates.at(-1)}`}에 확인한 정보입니다.`;
// 예시 데이터일 때만 표시
$('note').hidden = !teas.length || !teas.every((t) => t.id.startsWith('sample-'));

// 아티팩트의 Markdown 내보내기가 보고 있는 종류와 상관없이 전체 목록을 받게
addEventListener('claude:export', (e) => (e as CustomEvent).detail.setRows('#products', teas.map((t) => ({
  종류: t.type, '100g당 최저가': t.tier === '입문' ? 'O' : '', 브랜드: t.brand, 상점: t.shop, 상품명: t.title_zh, 설명: t.summary_ko,
  옵션: t.sku, '정가(위안, 할인 전)': t.price_cny, '무게(g)': t.weight_g, '100g당 정가(위안)': num(pricePer100g(t)),
  老字号: t.checks.laozihao ? 'O' : '', 非遗: t.checks.feiyi ? 'O' : '', 해외배송: ship(t.ships_abroad),
  리뷰수: t.reviews, 판매량: t.sales, 좋은점: t.review_pros, 불만: t.review_cons, 확인일: t.checked_at, 링크: t.url,
}))));

show();
