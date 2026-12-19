import './style.css';
import data from '../data/sample.json'; // 실제 데이터: '../data/teas.json'
import { TEA_TYPES, pricePer100g, type Tea } from './types.ts';

const teas = data as Tea[];
const $ = (id: string) => document.getElementById(id)!;
// 타오바오에서 온 글은 HTML 문자열에 넣기 전에 반드시 거친다
const esc = (v: string | number) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (n: number) => n.toLocaleString('ko-KR', { maximumFractionDigits: 1 });

const types = TEA_TYPES.filter((ty) => teas.some((t) => t.type === ty));
const maxPer = new Map(types.map((ty) => [ty, Math.max(...teas.filter((t) => t.type === ty).map(pricePer100g))]));
const SEALS = [['tmall', '天猫'], ['flagship', '旗舰店'], ['laozihao', '老字号'], ['feiyi', '非遗']] as const;
const ship = (s: boolean | null) => (s === null ? ['unk', '상품 페이지에서 확인'] : s ? ['yes', '가능'] : ['no', '불가']);
let type = ''; // '' = 전체

const card = (t: Tea) => {
  const p = pricePer100g(t);
  const [shipCls, shipTxt] = ship(t.ships_abroad);
  return `<li class="card">
  <div class="row"><span class="type">${esc(t.type)}</span>${t.tier === '입문' ? '<span class="tier">100g당 최저가</span>' : ''}</div>
  <h2 lang="zh-CN">${esc(t.brand)}</h2>
  <p class="shop" lang="zh-CN">${esc(t.shop)}</p>
  <p>${esc(t.summary_ko)}</p>
  <p class="zh" lang="zh-CN">${esc(t.title_zh)}</p>
  <div class="price"><strong>¥${num(p)}</strong> <span>100g당 · 정가 기준</span></div>
  <div class="meter" title="같은 종류 안에서 100g당 가격 비교"><i style="width:${((p / maxPer.get(t.type)!) * 100).toFixed(1)}%"></i></div>
  <p class="sku">정가(할인 전) ¥${num(t.price_cny)} · <span lang="zh-CN">${esc(t.sku)}</span> · ${num(t.weight_g)}g 기준</p>
  <ul class="seals">${SEALS.map(([k, zh]) => `<li class="seal${t.checks[k] ? '' : ' off'}" lang="zh-CN">${zh}${t.checks[k] ? '' : '<span class="sr"> 아님</span>'}</li>`).join('')}</ul>
  <p class="ship ${shipCls}">해외 배송: ${shipTxt}</p>
  <dl class="rev"><dt>좋은 점</dt><dd>${esc(t.review_pros)}</dd><dt>불만</dt><dd>${esc(t.review_cons)}</dd></dl>
  <p class="meta">리뷰 ${num(t.reviews)}개 · 판매 <span lang="zh-CN">${esc(t.sales)}</span> · ${esc(t.checked_at)} 확인</p>
  <a class="go" href="${esc(t.url.startsWith('https://') ? t.url : '#')}" target="_blank" rel="noopener noreferrer">타오바오에서 보기 ↗</a>
</li>`;
};

const render = () => {
  const byReviews = ($('sort') as HTMLSelectElement).value === 'reviews';
  const rows = teas
    .filter((t) => !type || t.type === type)
    .sort((a, b) => (byReviews ? b.reviews - a.reviews : pricePer100g(a) - pricePer100g(b)));
  $('list').innerHTML = rows.map(card).join('');
  $('count').textContent = rows.length ? `${rows.length}개` : '아직 등록된 차가 없습니다.';
  for (const b of $('types').querySelectorAll<HTMLButtonElement>('button')) b.ariaPressed = String(b.dataset.type === type);
};

$('types').innerHTML = ['', ...types].map((ty) => `<button type="button" data-type="${esc(ty)}">${ty ? esc(ty) : '전체'}</button>`).join('');
$('types').addEventListener('click', (e) => {
  const b = (e.target as Element).closest('button');
  if (b) { type = b.dataset.type!; render(); }
});
$('sort').addEventListener('change', render);
// 예시 데이터일 때만 표시. teas.json으로 바꾸면 저절로 사라진다
$('note').hidden = !teas.length || !teas.every((t) => t.id.startsWith('sample-'));

// 아티팩트의 Markdown 내보내기가 필터와 상관없이 전체 목록을 받게
addEventListener('claude:export', (e) => (e as CustomEvent).detail.setRows('#list', teas.map((t) => ({
  종류: t.type, '100g당 최저가': t.tier === '입문' ? 'O' : '', 브랜드: t.brand, 상점: t.shop, 상품명: t.title_zh, 설명: t.summary_ko,
  옵션: t.sku, '정가(위안, 할인 전)': t.price_cny, '무게(g)': t.weight_g, '100g당 정가(위안)': num(pricePer100g(t)),
  老字号: t.checks.laozihao ? 'O' : '', 非遗: t.checks.feiyi ? 'O' : '', 해외배송: ship(t.ships_abroad)[1],
  리뷰수: t.reviews, 판매량: t.sales, 좋은점: t.review_pros, 불만: t.review_cons, 확인일: t.checked_at, 링크: t.url,
}))));

render();
