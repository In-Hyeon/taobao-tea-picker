// 데이터 형식의 기준. PLAN.md "데이터 형식"과 같이 고친다.
// 메인 세션 담당 파일: 다른 세션은 고치지 않는다.

export const TEA_TYPES = [
  '보이차 생차', '보이차 숙차',
  '서호용정', '벽라춘', '황산모봉', '태평후괴', '육안과편',
  '철관음', '대홍포', '봉황단총',
  '기문홍차', '정산소종', '금준미',
  '푸딩 백차', '백호은침',
  '자스민차',
  '안화흑차',
] as const;

export type TeaType = (typeof TEA_TYPES)[number];

export const TIERS = ['입문', '고급'] as const;
export type Tier = (typeof TIERS)[number];

export interface Tea {
  id: string;
  url: string;
  type: TeaType;
  brand: string;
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
