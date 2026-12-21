// 데이터 파일이 PLAN.md의 형식과 규칙을 지키는지 검사한다.
// 사용: node scripts/check-data.ts [파일...]   (기본: data/teas.json, data/sample.json)
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { TEA_TYPES, TIERS, pricePer100g, type Tea } from '../src/types.ts';

const URL_HOSTS = ['taobao.com', 'tmall.com'];
const STRING_FIELDS = ['id', 'url', 'brand', 'brand_ko', 'shop', 'title_zh', 'summary_ko', 'sku', 'sales', 'review_pros', 'review_cons', 'checked_at'] as const;

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

/** 오류 메시지 목록을 돌려준다. 비어 있으면 통과. */
export function validate(data: unknown): string[] {
  if (!Array.isArray(data)) return ['최상위가 배열이 아님'];
  const errs: string[] = [];
  const ids = new Set<string>();

  data.forEach((t: unknown, i) => {
    const at = (msg: string) => errs.push(`[${i}] ${isObj(t) && typeof t.id === 'string' ? t.id : '?'}: ${msg}`);
    if (!isObj(t)) return at('객체가 아님');

    for (const f of STRING_FIELDS) if (typeof t[f] !== 'string' || t[f] === '') at(`${f}: 빈 문자열이 아닌 문자열이어야 함`);

    if (typeof t.id === 'string') {
      if (ids.has(t.id)) at('id 중복');
      ids.add(t.id);
    }

    if (typeof t.url === 'string') {
      let host = '';
      try {
        const u = new URL(t.url);
        if (u.protocol === 'https:') host = u.hostname;
      } catch { /* 아래에서 오류 처리 */ }
      if (!URL_HOSTS.some((h) => host === h || host.endsWith('.' + h))) at('url: taobao.com·tmall.com의 https 주소만 허용');
    }

    if (!(TEA_TYPES as readonly unknown[]).includes(t.type)) at(`type: 대상 차 종류가 아님 (${String(t.type)})`);
    if (!(TIERS as readonly unknown[]).includes(t.tier)) at(`tier: 입문 또는 고급이어야 함`);
    if (typeof t.brand_ko === 'string' && /\p{Script=Han}/u.test(t.brand_ko)) at('brand_ko: 한자 없이 한글로');
    if (typeof t.shop === 'string' && !t.shop.includes('旗舰')) at('shop: 상점명에 旗舰(店)이 없음');

    for (const f of ['price_cny', 'weight_g'] as const)
      if (typeof t[f] !== 'number' || !Number.isFinite(t[f]) || t[f] <= 0) at(`${f}: 0보다 큰 숫자여야 함`);
    if (!Number.isInteger(t.reviews) || (t.reviews as number) < 0) at('reviews: 0 이상의 정수여야 함');

    const c = t.checks;
    if (!isObj(c)) at('checks: 객체가 아님');
    else {
      if (c.tmall !== true) at('checks.tmall: 필수 조건이라 true여야 함');
      if (c.flagship !== true) at('checks.flagship: 필수 조건이라 true여야 함');
      if (typeof c.laozihao !== 'boolean') at('checks.laozihao: true/false');
      if (typeof c.feiyi !== 'boolean') at('checks.feiyi: true/false');
    }

    if (!(typeof t.ships_abroad === 'boolean' || t.ships_abroad === null)) at('ships_abroad: true/false/null');

    if (typeof t.checked_at === 'string') {
      const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(t.checked_at);
      const d = m && new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
      if (!d || d.getUTCMonth() !== +m![2] - 1 || d.getUTCDate() !== +m![3]) at('checked_at: YYYY-MM-DD 형식의 실제 날짜여야 함');
    }
  });

  if (errs.length) return errs; // 아래 규칙은 각 항목이 형식을 지킬 때만 의미가 있다

  // 차 종류별 규칙: 브랜드 중복 금지, 100g당 가격이 가장 낮은 것만 입문
  const teas = data as Tea[];
  for (const type of new Set(teas.map((t) => t.type))) {
    const group = teas.filter((t) => t.type === type);
    const brands = group.map((t) => t.brand);
    const dup = brands.filter((b, i) => brands.indexOf(b) !== i);
    if (dup.length) errs.push(`${type}: 같은 브랜드 중복 (${[...new Set(dup)].join(', ')})`);

    const min = Math.min(...group.map(pricePer100g));
    for (const t of group) {
      const want = pricePer100g(t) === min ? '입문' : '고급';
      if (t.tier !== want) errs.push(`${type} / ${t.id}: tier가 ${t.tier}인데 100g당 가격 기준으로는 ${want}`);
    }
  }
  return errs;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2);
  const files = args.length ? args : ['data/teas.json', 'data/sample.json'];
  let failed = false;
  for (const f of files) {
    if (!existsSync(f)) {
      if (args.length) { console.error(`✗ ${f}: 파일 없음`); failed = true; }
      else console.log(`- ${f}: 없음, 건너뜀`);
      continue;
    }
    let data: unknown;
    try {
      data = JSON.parse(readFileSync(f, 'utf8'));
    } catch (e) {
      console.error(`✗ ${f}: JSON 파싱 실패 — ${(e as Error).message}`);
      failed = true;
      continue;
    }
    const errs = validate(data);
    if (errs.length) {
      failed = true;
      console.error(`✗ ${f}: 오류 ${errs.length}개`);
      for (const e of errs) console.error('  ' + e);
    } else console.log(`✓ ${f}: ${(data as unknown[]).length}개 통과`);
  }
  process.exit(failed ? 1 : 0);
}
