# taobao-tea-picker

타오바오·티몰에서 믿을 만한 중국차를 골라 한국어 추천 목록 웹 페이지로 공유하는 프로젝트. 계획, 선별 기준, 데이터 형식은 모두 [PLAN.md](PLAN.md)를 따른다. PLAN.md와 이 파일이 다르면 사용자에게 묻는다.

사용자와는 한국어로 대화한다.

## 절대 하지 않는 것

- 타오바오 크롤링·스크래핑, 캡차 풀기, 프록시·지문 위장 같은 차단 우회
- 타오바오 구매, 장바구니 담기, 계정 설정 변경
- 타오바오 상품 이미지 복사·사용
- 담당이 아닌 파일 수정 (아래 표)

## 파일 담당

여러 세션이 동시에 일한다. 자기 담당 파일만 고친다. 담당 밖 파일을 바꿔야 하면 고치지 말고 메인 세션(또는 사용자)에게 요청한다.

| 담당 | 파일 |
|---|---|
| 메인 (수집·합치기) | `CLAUDE.md`, `PLAN.md`, `package.json`, `package-lock.json`, `tsconfig.json`, `vite.config.ts`, `.gitignore`, `src/types.ts`, `data/teas.json`, `data/collection-log.md`, `scripts/`, `.claude/` |
| 페이지 | `index.html`, `src/` (`src/types.ts` 제외), `data/sample.json` |
| API 조사 | `docs/api-research.md` |
| 브랜드 검증 | `docs/brands-verified.md` |
| 데이터 검토 에이전트 | 없음 (읽고 보고만) |

`index.html`과 `src/main.ts`는 0단계에서 만든 자리표시다. 페이지 세션이 교체한다.

## 명령어

- `npm install`: 새 작업 공간(worktree)에서 처음 한 번. `node_modules`는 git에 없다
- `npm run dev`: 개발 서버
- `npm test`: 데이터 검사 규칙 자체의 테스트
- `npm run check`: `data/teas.json`, `data/sample.json` 형식 검사 + `tsc` 타입 검사
- `npm run build`: check 통과 후 `dist/`로 빌드

작업을 끝냈다고 보고하기 전에 `npm run check`가 통과해야 한다.

## 코드 규칙

- 데이터 형식은 `src/types.ts`의 `Tea` 타입 하나가 기준이다. 다른 곳에서 새로 정의하지 않는다
- JSON은 `import data from '../data/teas.json'` 후 `data as Tea[]`로 쓴다 (실제 내용은 `check-data`가 보장)
- 상품명·리뷰 등 타오바오에서 가져온 글은 화면에 넣을 때 `textContent`를 쓰거나 이스케이프한다. `innerHTML`에 그대로 넣지 않는다
- 런타임 라이브러리를 추가하지 않는다 (구글 폰트만 허용)
- 아티팩트로 공유하므로 외부 요청·외부 이미지는 막힌다

## 수집 규칙 (메인 세션)

- 앱 안 브라우저 창에서 사용자가 직접 로그인한 계정으로, 사람 속도로 천천히 본다
- 캡차가 뜨면 멈추고 사용자에게 알린다
- 차 종류마다 `data/collection-log.md`에 한 줄 남긴다
- 한 묶음이 끝나면 `npm run check` 후 `data-reviewer` 에이전트로 점검한다
