import './style.css';
import data from '../data/teas.json'; // 예시 데이터: '../data/sample.json'
import { TEA_TYPES, pricePer100g, type Tea } from './types.ts';
import { FAMILIES } from './guide.ts';
import { art } from './art.ts';

// 타오바오에서 온 글(상품명, 상점, 요약, 리뷰 등)은 모두 textContent로만 넣는다.
// innerHTML에는 guide.ts·art.ts의 상수와 숫자만 들어간다.
const teas = data as Tea[];
const $ = (id: string) => document.getElementById(id)!;
const yuan = (n: number) => '¥' + n.toLocaleString('ko-KR', { maximumFractionDigits: 0 });
const ship = (s: boolean | null) => (s === null ? '상품 페이지에서 확인' : s ? '가능' : '불가');

console.assert(FAMILIES.flatMap((f) => f.types).length === TEA_TYPES.length, 'guide.ts에 빠진 차 종류가 있다');
// 상품이 있는 분류·종류만
const families = FAMILIES
  .map((f) => ({ ...f, types: f.types.filter((i) => teas.some((t) => t.type === i.type)) }))
  .filter((f) => f.types.length);
const count = (type: string) => teas.filter((t) => t.type === type).length;

// 7. 차 고르기: 사이드바(휴대폰은 '차 고르기' 목록)
$('types').innerHTML = families.map((f) => `<li><p class="f">${f.name}</p><ul>${f.types.map((i) =>
  `<li><a href="#${i.slug}"><i class="dot" style="--k:${i.color}"></i>${i.type}<small>${count(i.type)}</small></a></li>`).join('')}</ul></li>`).join('');

// 9. 상품 카드 하나
const card = (t: Tea, max: number) => {
  const c = (document.getElementById('card-tpl') as HTMLTemplateElement).content.cloneNode(true) as DocumentFragment;
  const q = (s: string) => c.querySelector<HTMLElement>(s)!;
  const p = pricePer100g(t);
  if (t.tier !== '입문') q('.low').remove();
  q('.brand').textContent = t.brand;
  q('.shop').textContent = t.shop;
  const certs = [t.checks.laozihao && '中华老字号', t.checks.feiyi && '非遗'].filter(Boolean).join(', ');
  if (certs) q('.certs').textContent = certs; else q('.certs').remove();
  q('.yuan span').textContent = yuan(p);
  q('.meter i').style.width = `${(p / max) * 100}%`;
  q('.sum').textContent = t.summary_ko;
  q('.spec').textContent = `정가 ${yuan(t.price_cny)}, ${t.weight_g.toLocaleString('ko-KR')}g, 리뷰 ${t.reviews.toLocaleString('ko-KR')}개`;
  const a = q('.btn') as HTMLAnchorElement;
  if (t.url.startsWith('https://')) a.href = t.url; else a.setAttribute('aria-disabled', 'true');
  const rows: [string, string, boolean?][] = [
    ['상품명', t.title_zh, true], ['옵션', t.sku, true],
    ['정가', `${yuan(t.price_cny)} (할인 전), ${t.weight_g.toLocaleString('ko-KR')}g`],
    ['좋은 점', t.review_pros], ['불만', t.review_cons],
    ['리뷰 수', `${t.reviews.toLocaleString('ko-KR')}개`], ['판매량', t.sales, true],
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
const show = () => {
  const fam = families.find((f) => f.types.some((i) => '#' + i.slug === location.hash)) ?? families[0];
  if (!fam) { $('name').textContent = '아직 등록된 상품이 없습니다.'; return; }
  const cur = fam.types.find((i) => '#' + i.slug === location.hash) ?? fam.types[0];
  const rows = teas.filter((t) => t.type === cur.type).sort((a, b) => pricePer100g(a) - pricePer100g(b));
  const lo = pricePer100g(rows[0]), hi = pricePer100g(rows.at(-1)!);

  for (const a of $('types').querySelectorAll('a')) {
    if (a.hash === '#' + cur.slug) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  }
  document.documentElement.style.setProperty('--c', cur.color);
  document.title = `${cur.type}: 타오바오 중국차 목록`;

  // 8. 종류 소개 (벤토)
  $('art').innerHTML = art(cur);
  $('name').textContent = cur.type;
  $('zh').textContent = cur.zh;
  $('family').textContent = fam.name;
  $('desc').textContent = cur.desc;
  $('hint').textContent = cur.hint;
  $('range').innerHTML = rows.length > 1 ? `${yuan(lo)}~<wbr>${yuan(hi)}` : yuan(lo);
  $('range-note').textContent = `상품 ${rows.length}개, 할인 전`;
  $('fam-title').textContent = `${fam.name}란`;
  $('fam-desc').textContent = fam.desc;
  const sibs = fam.types.filter((i) => i !== cur);
  $('sibs').parentElement!.hidden = !sibs.length;
  $('sibs-title').textContent = `다른 ${fam.name}`;
  $('sibs').innerHTML = sibs.map((i) => `<a href="#${i.slug}"><i class="dot" style="--k:${i.color}"></i>${i.type}</a>`).join('');

  // 9. 상품 비교 (카드)
  $('cmp-title').textContent = `${cur.type} 상품 ${rows.length}개, 100g당 정가가 낮은 순`;
  $('cards').replaceChildren(...rows.map((t) => card(t, hi)));
};

$('notice').textContent = '가격은 확인 날짜의 정가(할인 전)입니다. 행사·쿠폰으로 실제 가격은 더 낮은 경우가 많으니 링크에서 확인하세요.';

addEventListener('hashchange', () => {
  const nav = $('nav');
  const fromDrawer = nav.matches(':popover-open');
  show();
  if (fromDrawer) {
    // 휴대폰 목록에서 골랐으면 목록을 닫고, 숨겨진 링크 대신 종류 이름으로 초점을 옮긴다
    nav.hidePopover();
    scrollTo(0, 0);
    $('name').focus();
  } else if ($('intro').getBoundingClientRect().top < 0) {
    // 아래쪽 '다른 녹차' 등에서 골랐으면 소개가 보이게
    $('intro').scrollIntoView();
  }
});

// 아티팩트의 Markdown 내보내기가 보고 있는 종류와 상관없이 전체 목록을 받게
addEventListener('claude:export', (e) => (e as CustomEvent).detail.setRows('#cards', teas.map((t) => ({
  종류: t.type, '100g당 최저가': t.tier === '입문' ? 'O' : '', 브랜드: t.brand, 상점: t.shop, 상품명: t.title_zh, 설명: t.summary_ko,
  옵션: t.sku, '정가(위안, 할인 전)': t.price_cny, '무게(g)': t.weight_g, '100g당 정가(위안)': Math.round(pricePer100g(t)),
  老字号: t.checks.laozihao ? 'O' : '', 非遗: t.checks.feiyi ? 'O' : '', 해외배송: ship(t.ships_abroad),
  리뷰수: t.reviews, 판매량: t.sales, 좋은점: t.review_pros, 불만: t.review_cons, 확인일: t.checked_at, 링크: t.url,
}))));

show();
