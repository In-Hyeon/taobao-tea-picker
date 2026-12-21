// check-data의 규칙이 실제로 잘못된 데이터를 잡는지 확인한다. 실행: npm test
import assert from 'node:assert/strict';
import { validate } from './check-data.ts';

const ok = {
  id: '1', url: 'https://detail.tmall.com/item.htm?id=1', type: '보이차 숙차', brand: '大益', brand_ko: '대익', shop: '大益官方旗舰店',
  title_zh: '大益 熟茶', summary_ko: '설명', sku: '357g 饼茶', price_cny: 100, weight_g: 357,
  checks: { tmall: true, flagship: true, laozihao: true, feiyi: true }, ships_abroad: null,
  sales: '已售 1万+', reviews: 1000, review_pros: '좋음', review_cons: '없음', tier: '입문', checked_at: '2026-12-19',
};
const pricier = { ...ok, id: '2', brand: '下关沱茶', brand_ko: '하관타차', shop: '下关沱茶旗舰店', price_cny: 300, tier: '고급' };

const fails = (data: unknown, part: string) =>
  assert.ok(validate(data).some((e) => e.includes(part)), `"${part}" 오류를 기대함: ${JSON.stringify(validate(data))}`);

assert.deepEqual(validate([]), [], '빈 배열은 통과');
assert.deepEqual(validate([ok, pricier]), [], '정상 데이터는 통과');

fails({}, '배열');
fails([ok, { ...pricier, id: '1' }], 'id 중복');
fails([{ ...ok, url: 'https://evil.example/taobao.com' }], 'url');
fails([{ ...ok, url: 'http://detail.tmall.com/x' }], 'url');
fails([{ ...ok, type: '홍차' }], 'type');
fails([{ ...ok, shop: '大益专营店' }], '旗舰');
fails([{ ...ok, checks: { ...ok.checks, tmall: false } }], 'checks.tmall');
fails([{ ...ok, weight_g: 0 }], 'weight_g');
fails([{ ...ok, reviews: 10.5 }], 'reviews');
fails([{ ...ok, ships_abroad: 'yes' }], 'ships_abroad');
fails([{ ...ok, checked_at: '2026-02-30' }], 'checked_at');
fails([{ ...ok, summary_ko: '' }], 'summary_ko');
fails([{ ...ok, brand_ko: '大益' }], 'brand_ko');
fails([ok, { ...pricier, brand: '大益' }], '브랜드 중복');
fails([{ ...ok, tier: '고급' }, pricier], 'tier');
fails([ok, { ...pricier, tier: '입문' }], 'tier');

console.log('✓ check-data 테스트 통과');
