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

const card = (t: Tea, max: number) => {
  const p = pricePer100g(t);
  const seals = [t.checks.laozihao && '老字号', t.checks.feiyi && '非遗'].filter(Boolean);
  return `<li class="p">
  ${t.tier === '입문' ? '<p class="low">100g당 최저가</p>' : ''}
  <h3 lang="zh-CN">${esc(t.brand)}</h3>
  <p class="shop" lang="zh-CN">${esc(t.shop)}</p>
  ${seals.length ? `<p class="seals">${seals.map((s) => `<span class="seal" lang="zh-CN">${s}</span>`).join('')}</p>` : ''}
  <p class="sum">${esc(t.summary_ko)}</p>
  <p class="per"><strong>¥${num(p)}</strong> 100g당 정가</p>
  <div class="meter" title="이 종류 안에서 100g당 정가 비교"><i style="width:${((p / max) * 100).toFixed(1)}%"></i></div>
  <a class="go" href="${esc(t.url.startsWith('https://') ? t.url : '#')}" target="_blank" rel="noopener noreferrer">타오바오에서 보기<span class="sr"> (새 탭)</span></a>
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

// 보는 종류는 주소 끝(#longjing)으로 정한다. 카톡으로 특정 차를 보낼 수 있게
const show = () => {
  const fam = families.find((f) => f.types.some((i) => '#' + i.slug === location.hash)) ?? families[0];
  if (!fam) { $('famdesc').textContent = '아직 등록된 상품이 없습니다.'; return; }
  const cur = fam.types.find((i) => '#' + i.slug === location.hash) ?? fam.types[0];
  const rows = teas.filter((t) => t.type === cur.type).sort((a, b) => pricePer100g(a) - pricePer100g(b));
  const on = (b: boolean) => (b ? ' aria-current="true"' : '');

  $('fams').innerHTML = families.map((f) => `<a href="#${f.types[0].slug}"${on(f === fam)}>${f.name}</a>`).join('');
  $('famdesc').textContent = fam.desc;
  $('types').innerHTML = fam.types.map((i) =>
    `<a href="#${i.slug}" style="--c:${i.color}"${on(i === cur)}><b>${i.type}</b><span>${i.hint}</span></a>`).join('');
  $('about').style.setProperty('--c', cur.color);
  $('about').innerHTML = `<h2>${cur.type} <span lang="zh-CN">${cur.zh}</span></h2><p>${cur.desc}</p><p class="sub">상품 ${rows.length}개, 100g당 정가가 낮은 순</p>`;
  $('products').style.setProperty('--c', cur.color);
  $('products').innerHTML = rows.map((t) => card(t, pricePer100g(rows.at(-1)!))).join('');
  $('fams').querySelector('[aria-current]')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};

addEventListener('hashchange', () => {
  show();
  if ($('pick').getBoundingClientRect().top < 0) $('pick').scrollIntoView();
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
