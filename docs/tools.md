# 제작 도구 설명 (초안)

> 상태: 초안, 2026-12-20. 이 프로젝트를 만드는 데 쓰는 도구와 각 도구의 역할을 설명한다.

## 1. 한눈에 보기

| 영역 | 도구 | 한 줄 설명 |
|---|---|---|
| 언어 | TypeScript | 자바스크립트에 타입을 붙인 언어. 데이터 형식 실수를 미리 잡는다 |
| 개발·빌드 | Vite | 개발 서버를 띄우고, 공유용 파일(`dist/`)을 만든다 |
| 실행 환경 | Node.js 24 | 데이터 검사 스크립트를 빌드 없이 바로 실행한다 |
| 화면 | HTML + CSS + TypeScript | UI 프레임워크(React 등) 없이 직접 만든다 |
| 글꼴 | 구글 폰트 | 외부에서 불러오는 것 중 유일하게 허용 |
| 그림 | 인라인 SVG | 차 그림을 코드로 그린다. 외부 이미지를 쓰지 않는다 |
| 데이터 | JSON 파일 | `data/teas.json` 하나에 상품 48개 |
| 공유 | Claude 아티팩트 | 빌드 결과를 올려 링크로 공유 (대안: GitHub Pages) |
| 버전 관리 | git + worktree | 세션마다 별도 작업 폴더·브랜치 |
| 작업자 | Claude Code 세션 여러 개 | 메인, 페이지, API 조사, 브랜드 검증, 데이터 검토 |

## 2. 각 도구 자세히

### TypeScript
- 상품 하나의 모양을 `src/types.ts`의 `Tea` 타입으로 정해 두고, 페이지와 검사 스크립트가 같은 타입을 쓴다.
- `npm run check`가 `tsc`로 타입 검사를 한다. 타입이 맞지 않으면 빌드가 멈춘다.

### Vite
- `npm run dev`: 코드를 고치면 브라우저가 바로 바뀌는 개발 서버.
- `npm run build`: 검사 후 `dist/` 폴더에 HTML·CSS·JS를 만든다. `vite.config.ts`의 `base: './'` 덕분에 어느 경로에 올려도 동작한다.
- 런타임 라이브러리가 아니라 만드는 도구라 친구들 화면에는 들어가지 않는다.

### Node.js
- `scripts/check-data.ts`: `teas.json`이 PLAN.md 형식(필수 칸, 주소, 숫자, `id` 중복 등)을 지키는지 검사한다.
- `scripts/check-data.test.ts`: 검사 규칙 자체가 맞는지 시험한다 (`npm test`).

### 브라우저 기본 기능 (라이브러리 대신)
| 필요한 것 | 쓰는 기능 |
|---|---|
| 접었다 펴기 ("자세히 보기", "상품 기준") | `<details>` |
| 휴대폰의 "차 고르기" 목록 열기 | `popover` 속성 |
| 다크 모드 | `prefers-color-scheme`, `light-dark()` |
| 종류별 주소 | 주소 끝 `#` (hash) |
| 색 섞기 (찻물 색 바탕) | `color-mix()` |

### Claude 아티팩트
- `dist/`를 그대로 올리면 링크가 생긴다. 친구들은 링크만 열면 된다.
- 제약: 외부 요청과 외부 이미지가 막힌다(구글 폰트만 허용). 이미지가 필요하면 파일을 함께 올려야 한다.
- 로그인 없이 안 열리면 GitHub Pages로 옮긴다.

## 3. Claude 쪽 도구

### 세션 (작업자)
| 세션 | 하는 일 | 담당 파일 |
|---|---|---|
| 메인 | 수집, 세션 결과 합치기, 설정 | `PLAN.md`, `CLAUDE.md`, `data/teas.json`, `scripts/` 등 |
| 페이지 | 화면 제작 | `index.html`, `src/` (`types.ts` 제외), `data/sample.json` |
| API 조사 | 淘宝联盟 API 조사 | `docs/api-research.md` |
| 브랜드 검증 | 老字号·非遗 확인 | `docs/brands-verified.md` |
| 데이터 검토 (서브에이전트) | 수집 묶음마다 점검, 읽기만 | 없음 |

### 스킬 (작업 방법 안내서)
| 스킬 | 위치 | 이 프로젝트에서 쓰는 곳 | 주의 |
|---|---|---|---|
| `ui-ux-pro-max` | 페이지 worktree `.claude/skills/` | 디자인 시스템 추천, 접근성·UX 점검 | 추천 색(보라·분홍)과 영문 글꼴은 맞지 않아 걸러 씀 |
| `design-system` | 같은 곳 | 색·간격·글자 크기 토큰 정리 | |
| `unslop` | 사용자 범위 플러그인 | 다 만든 화면에서 AI 티 나는 부분 다듬기 | |
| `ui-styling` | 같은 곳 | 쓰지 않음 | Tailwind·shadcn 기반이라 "런타임 라이브러리 금지"와 충돌 |
| `design`, `banner-design`, `slides`, `brand` | 같은 곳 | 쓰지 않음 | AI 이미지 생성(외부 서비스)이나 Chart.js가 필요 |
| `ponytail` | 사용자 범위 | 최소 코드 | |
| `built-in-browser` | 앱 기본 | 앱 안 브라우저로 수집·확인 | |

이전에 쓰다 그만둔 것: `frontend-design` 플러그인(사용자 결정), `design-taste-frontend`·`web-design-guidelines`·`agent-browser` 프로젝트 스킬(2026-12-20 삭제).

### 확인 도구
- 앱 안 브라우저: 개발 서버나 빌드 결과를 375px 휴대폰 폭과 데스크톱으로 확인한다.
- 크롬 헤드리스: 샘플 화면을 이미지로 찍는다 (`design-samples/`).

## 4. 쓰지 않는 도구와 이유

| 도구 | 이유 |
|---|---|
| React, Vue 등 UI 프레임워크 | 페이지 하나짜리 목록에 과함. 런타임 라이브러리 금지 |
| Tailwind, shadcn/ui | 런타임 라이브러리 금지 |
| GSAP 등 애니메이션 라이브러리 | 같은 이유. 움직임은 CSS로 최소한만 |
| 아이콘 패키지 | 같은 이유. 필요하면 인라인 SVG |
| 데이터베이스, 서버 | 등록은 Claude만 하고 친구들은 보기만 해서 필요 없음 ([backend.md](backend.md)) |
| 크롤러 | 약관 위반, 차단 우회 금지 |
| AI 이미지 생성 | 외부 서비스 필요, 실제 상품처럼 보일 위험 |
