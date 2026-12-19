import './style.css';
import data from '../data/teas.json'; // 예시 데이터: '../data/sample.json'
import { TEA_TYPES, pricePer100g, type Tea, type TeaType } from './types.ts';

const teas = data as Tea[];
const $ = (id: string) => document.getElementById(id)!;
// 타오바오에서 온 글은 HTML 문자열에 넣기 전에 반드시 거친다
const esc = (v: string | number) => String(v).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const num = (n: number) => n.toLocaleString('ko-KR', { maximumFractionDigits: 1 });

// 찻물이 연한 것부터 진한 것 순서. 색은 화면 표시용 근사값
const FAMILIES: [string, [TeaType, string, string][]][] = [
  ['녹차', [['벽라춘', '碧螺春', '#dfe39a'], ['서호용정', '西湖龙井', '#d8d77f'], ['황산모봉', '黄山毛峰', '#d6cf74'], ['태평후괴', '太平猴魁', '#c9cf6a'], ['육안과편', '六安瓜片', '#c2c95c']]],
  ['백차', [['백호은침', '白毫银针', '#efe7b5'], ['백차', '福鼎白茶', '#e5cc84']]],
  ['화차', [['자스민차', '茉莉花茶', '#e8d68a']]],
  ['우롱차', [['철관음', '铁观音', '#dcbf52'], ['봉황단총', '凤凰单丛', '#cf9a3a'], ['대홍포', '大红袍', '#b0601f']]],
  ['홍차', [['금준미', '金骏眉', '#c0602a'], ['기문홍차', '祁门红茶', '#a5361a'], ['정산소종', '正山小种', '#8c2c16']]],
  ['흑차', [['안화흑차', '安化黑茶', '#6b3216']]],
  ['보이차', [['보이차 생차', '普洱生茶', '#c99a34'], ['보이차 숙차', '普洱熟茶', '#451a0d']]],
];
console.assert(FAMILIES.flatMap(([, ts]) => ts).length === TEA_TYPES.length, 'FAMILIES에 빠진 차 종류가 있다');

const families = FAMILIES
  .map(([f, ts]) => [f, ts.filter(([ty]) => teas.some((t) => t.type === ty))] as const)
  .filter(([, ts]) => ts.length);
const sid = (ty: TeaType) => `t-${TEA_TYPES.indexOf(ty)}`;
const maxPer = new Map(TEA_TYPES.map((ty) => [ty, Math.max(...teas.filter((t) => t.type === ty).map(pricePer100g))]));
const ship = (s: boolean | null) => (s === null ? '상품 페이지에서 확인' : s ? '가능' : '불가');

const item = (t: Tea) => {
  const p = pricePer100g(t);
  const seals = [t.checks.laozihao && '老字号', t.checks.feiyi && '非遗'].filter(Boolean);
  return `<li class="item">
  <div class="who">
    <h3 lang="zh-CN">${esc(t.brand)}</h3>
    <p class="shop" lang="zh-CN">${esc(t.shop)}</p>
    ${seals.length ? `<p class="seals">${seals.map((s) => `<span class="seal" lang="zh-CN">${s}</span>`).join('')}</p>` : ''}
  </div>
  <div class="what">
    <p>${esc(t.summary_ko)}</p>
    <p class="zh" lang="zh-CN">${esc(t.title_zh)}</p>
    <dl class="rev"><dt>좋은 점</dt><dd>${esc(t.review_pros)}</dd><dt>불만</dt><dd>${esc(t.review_cons)}</dd></dl>
    <p class="meta"><span>리뷰 ${num(t.reviews)}개</span><span>판매 <span lang="zh-CN">${esc(t.sales)}</span></span><span>해외 배송: ${ship(t.ships_abroad)}</span><span>${esc(t.checked_at)} 확인</span></p>
  </div>
  <div class="cost">
    ${t.tier === '입문' ? '<p class="low">100g당 최저가</p>' : ''}
    <p class="per"><strong>¥${num(p)}</strong><span>100g당 정가</span></p>
    <div class="meter" title="같은 종류 안에서 100g당 정가 비교"><i style="width:${((p / maxPer.get(t.type)!) * 100).toFixed(1)}%"></i></div>
    <p class="list">정가(할인 전) ¥${num(t.price_cny)}, ${num(t.weight_g)}g<br>옵션 <span lang="zh-CN">${esc(t.sku)}</span></p>
    <a class="go" href="${esc(t.url.startsWith('https://') ? t.url : '#')}" target="_blank" rel="noopener noreferrer">타오바오에서 보기<span class="sr"> (새 탭)</span></a>
  </div>
</li>`;
};

const render = () => {
  const byReviews = ($('sort') as HTMLSelectElement).value === 'reviews';
  const cmp = (a: Tea, b: Tea) => (byReviews ? b.reviews - a.reviews : pricePer100g(a) - pricePer100g(b));
  $('list').innerHTML = families.flatMap(([, ts]) => ts).map(([ty, zh, c]) => {
    const rows = teas.filter((t) => t.type === ty).sort(cmp);
    return `<section id="${sid(ty)}" class="type" style="--c:${c}">
  <h2><span class="cup" aria-hidden="true"></span>${ty}<span class="zhname" lang="zh-CN">${zh}</span><span class="n">${rows.length}개</span><a class="up" href="#index">종류 목록</a></h2>
  <ol class="items">${rows.map(item).join('')}</ol>
</section>`;
  }).join('') || '<p class="empty">아직 등록된 상품이 없습니다.</p>';
};

$('cups').innerHTML = families.map(([f, ts]) => `<li class="fam"><ol>${ts.map(([ty, , c]) =>
  `<li><a href="#${sid(ty)}"><span class="cup" style="--c:${c}" aria-hidden="true"></span>${ty}</a></li>`).join('')}</ol><span class="famname">${f}</span></li>`).join('');

const dates = teas.map((t) => t.checked_at).sort();
$('count').textContent = teas.length
  ? `${families.reduce((n, [, ts]) => n + ts.length, 0)}종, 상품 ${teas.length}개. ${dates[0] === dates.at(-1) ? dates[0] : `${dates[0]} ~ ${dates.at(-1)}`}에 확인한 정보입니다.`
  : '';
$('sort').addEventListener('change', render);
// 예시 데이터일 때만 표시
$('note').hidden = !teas.length || !teas.every((t) => t.id.startsWith('sample-'));

// 아티팩트의 Markdown 내보내기가 화면 구성과 상관없이 전체 목록을 받게
addEventListener('claude:export', (e) => (e as CustomEvent).detail.setRows('#list', teas.map((t) => ({
  종류: t.type, '100g당 최저가': t.tier === '입문' ? 'O' : '', 브랜드: t.brand, 상점: t.shop, 상품명: t.title_zh, 설명: t.summary_ko,
  옵션: t.sku, '정가(위안, 할인 전)': t.price_cny, '무게(g)': t.weight_g, '100g당 정가(위안)': num(pricePer100g(t)),
  老字号: t.checks.laozihao ? 'O' : '', 非遗: t.checks.feiyi ? 'O' : '', 해외배송: ship(t.ships_abroad),
  리뷰수: t.reviews, 판매량: t.sales, 좋은점: t.review_pros, 불만: t.review_cons, 확인일: t.checked_at, 링크: t.url,
}))));

render();
