# 백엔드 구조 (초안)

> 상태: 초안, 2026-12-20.

## 1. 요약: 서버가 없다

이 사이트에는 서버, 데이터베이스, 로그인이 없다. 상품 데이터는 JSON 파일 하나이고, 빌드할 때 페이지 안에 함께 묶인다. 친구들의 브라우저는 미리 만들어진 파일을 받아 보기만 한다.

이유:
- 데이터를 넣는 사람은 Claude(메인 세션) 하나뿐이다.
- 친구들은 보기만 하고, 쓰거나 저장하는 기능이 없다.
- 갱신은 한두 달에 한 번이라 실시간 조회가 필요 없다.

"백엔드" 역할은 아래 **데이터 준비 과정**이 대신한다.

## 2. 데이터가 화면까지 가는 길

```mermaid
flowchart LR
  A[타오바오·티몰<br/>사용자 계정으로 로그인] -->|메인 세션이 앱 안 브라우저로<br/>사람 속도로 확인| B[data/teas.json<br/>상품 48개]
  A2[docs/brands-verified.md<br/>老字号·非遗 근거] --> B
  B --> C[scripts/check-data.ts<br/>형식 검사]
  C --> D[tsc<br/>타입 검사]
  D --> E[vite build<br/>JSON을 JS 안에 포함]
  E --> F[dist/<br/>index.html, assets/*.js, *.css]
  F -->|파일째 올림, replace 모드| G[Claude 아티팩트 링크]
  F -.->|대안| H[GitHub Pages]
  G --> I[친구 휴대폰 브라우저]
  I -->|타오바오에서 보기| A
```

| 단계 | 누가 | 도구 | 결과 |
|---|---|---|---|
| 수집 | 메인 세션 (사용자가 로그인·캡차) | 앱 안 브라우저 | `data/teas.json`, `data/collection-log.md` |
| 기준 근거 | 브랜드 검증 세션 | 웹 검색 | `docs/brands-verified.md` |
| 점검 | 데이터 검토 서브에이전트 | 파일 읽기만 | 보고 (파일 수정 없음) |
| 검사 | `npm run check` | Node, tsc | 통과/실패 |
| 빌드 | `npm run build` | Vite | `dist/` |
| 공유 | 메인 세션 | 아티팩트 | 링크 |

## 3. 데이터 모델

기준은 `src/types.ts`의 `Tea` 타입과 [PLAN.md](../PLAN.md) "데이터 형식"이다. 여기서는 구조만 요약한다.

```
Tea (상품 하나)
├─ 식별: id, url (taobao.com / tmall.com만)
├─ 분류: type (17종 중 하나), tier (입문 | 고급)
├─ 상점: brand, shop
├─ 글: title_zh (중국어 원문), summary_ko, review_pros, review_cons, sales
├─ 가격: sku, price_cny, weight_g  → 100g당 가격 = price_cny / weight_g × 100 (pricePer100g)
├─ 확인: checks { tmall, flagship, laozihao, feiyi }, ships_abroad (true | false | null)
└─ 시점: reviews (숫자), checked_at (YYYY-MM-DD)
```

### 화면 전용 데이터 (페이지 세션 담당)

| 데이터 | 위치 | 내용 |
|---|---|---|
| 분류·종류 소개 | `src/guide.ts` (다시 만들 예정) | 분류 7개, 종류 17개: 중국어 이름, 주소용 이름(slug), 찻물 색, 맛 한 줄, 소개 |
| 차 그림 | 없음 (방향 B에서 뺌) | 찻물 색은 `src/guide.ts`의 `color` |
| 사진 (미정) | `src/assets/` (예정) | 자유 라이선스 사진 파일 + 출처 |

상품 데이터(`teas.json`)와 화면용 소개 글을 나눠 두는 이유: 수집(메인)과 화면(페이지)이 서로 기다리지 않고 따로 고칠 수 있다.

## 4. 페이지 안에서의 처리

서버 대신 브라우저에서 한다.

| 처리 | 방법 |
|---|---|
| 데이터 읽기 | `import data from '../data/teas.json'` 후 `as Tea[]` (빌드 때 포함) |
| 종류 고르기 | 주소 끝 `#slug`를 읽어 해당 종류 상품만 거름 |
| 정렬 | 100g당 가격 오름차순 |
| 가격 막대 길이 | 그 종류 최고 100g당 가격 대비 비율 |
| 화면에 넣기 | 타오바오에서 온 글은 `esc()`로 이스케이프하거나 `textContent` |
| 링크 | `https://`로 시작할 때만, 새 탭, `rel="noopener noreferrer"` |
| 내보내기 | `claude:export` 이벤트에 48개 전체를 넘김 |

## 5. 안전 장치

- 크롤링, 캡차 풀기, 차단 우회를 하지 않는다. 수집은 사람 속도로 사용자 계정에서만.
- 구매, 장바구니, 계정 설정 변경을 하지 않는다.
- 외부로 나가는 요청은 구글 폰트뿐이다. 친구들의 정보를 어디에도 보내지 않는다.
- 타오바오 글을 HTML로 그대로 넣지 않는다.

## 6. 나중에 바뀔 수 있는 것

| 상황 | 바뀌는 점 |
|---|---|
| 淘宝联盟 API를 쓸 수 있게 됨 | 갱신 스크립트 추가를 검토. 지금은 "불확실"이고 우리 용도에 맞지 않음 ([api-research.md](api-research.md)) |
| GitHub Pages로 옮김 | 서비스 워커로 오프라인 보기(PWA) 가능. 여전히 서버 없음 |
| 친구들이 직접 상품을 올리고 싶어함 | 그때 처음으로 저장소(아티팩트 데이터 기능 등)가 필요. 지금은 보류 (PLAN.md) |
