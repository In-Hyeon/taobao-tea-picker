// 데이터 형식의 기준. PLAN.md "데이터 형식"과 같이 고친다.
// 메인 세션 담당 파일: 다른 세션은 고치지 않는다.

export const TEA_TYPES = [
  '보이차 생차', '보이차 숙차', '소청감', '대홍감', '노차두', '쇄은자',
  '서호용정', '벽라춘', '황산모봉', '태평후괴', '육안과편', '안길백차', '신양모첨',
  '철관음', '대홍포', '봉황단총', '장평수선', '무이육계',
  '기문홍차', '정산소종', '금준미', '전홍',
  '푸딩 백차', '백호은침', '정화 백차', '노백차', '월광백',
  '군산은침', '곽산황아', '몽정황아',
  '자스민차', '계화차', '장미 홍차',
  '안화흑차', '육보차', '경양 복전차', '아안 장차',
  '동정우롱', '아리산 고산차', '동방미인', '금선 우롱', '문산포종', '홍우롱', '일월담 홍차',
] as const;

export type TeaType = (typeof TEA_TYPES)[number];

export const TIERS = ['입문', '고급'] as const;
export type Tier = (typeof TIERS)[number];

export interface Tea {
  id: string;
  url: string;
  type: TeaType;
  brand: string;
  brand_ko: string; // 브랜드의 한국 한자음 (예: 大益 → 대익)
  shop: string;
  title_zh: string;
  summary_ko: string;
  sku: string;
  price_cny: number;
  weight_g: number;
  checks: { tmall: true; flagship: true; laozihao: boolean; feiyi: boolean };
  ships_abroad: boolean | null;
  sales: string;
  reviews: number;
  review_pros: string;
  review_cons: string;
  tier: Tier;
  checked_at: string;
}

export const pricePer100g = (t: Pick<Tea, 'price_cny' | 'weight_g'>) => (t.price_cny / t.weight_g) * 100;
