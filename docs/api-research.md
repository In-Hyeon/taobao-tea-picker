# 淘宝联盟 API, 우리 목록의 자동 갱신에는 맞지 않는다

## 결론: 불확실

한국에 사는 개인이 가입할 수 있는지는 **불확실**합니다. 읽은 약관에 외국인 금지 조항은 없지만, 여권으로 실명 인증한 계정이 실제로 통과한 공식 안내나 사례를 찾지 못했습니다.
설령 통과해도 우리 용도(판매 없이 가격·품절만 확인)는 권한이 회수될 가능성이 높고(추정), 기본 권한으로는 지금 목록의 상품을 번호로 조회할 수 없으며, 옵션별 가격과 품절 항목이 문서에 없습니다.

- **불확실을 푸는 방법:** 여권 인증 알리페이로 실제 가입 화면을 끝까지 진행해 보거나 阿里妈妈(알리마마, 淘宝联盟의 운영 플랫폼) 고객센터에 문의합니다.
- **권장:** 지금은 가입을 시도하지 말고, 지금처럼 한두 달에 한 번 사람이 확인합니다.

모든 출처는 2026-12-19에 확인했습니다. 링크 안의 날짜는 문서의 게시·갱신일입니다. "제3자"는 공식이 아닌 글, "추정"은 조사자의 판단, "미확인"은 근거를 찾지 못한 항목입니다.

## 1. 가입은 알리페이 실명 인증이 관문이다

淘宝联盟(타오바오 제휴 마케팅 플랫폼)은 **타오바오 계정에 연결된 支付宝(알리페이)의 实名认证(실명 인증) 결과**로 본인을 확인하고, 한 사람당 계정 하나만 허용합니다. 증명서 종류는 지정하지 않았습니다 ([공식: 계정 정보 授权说明, 2022-04-26](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_ali_mama_division/suit_bu1_ali_mama_division202203311740_17317.html)). 阿里妈妈服务协议의 자격 요건은 중국 법상 행위 능력이며, 국적·거주지·여권 조항은 없습니다 ([공식: 服务协议, 2023-05-01](https://terms.alicdn.com/legal-agreement/terms/TD/TD201608231542_37853.html)). 다만 홍보자 규정 본문(推广者规范)은 읽지 못해, 제한이 없다고 단정할 수 없습니다.

알리페이의 해외 사용자 안내에는 **여권 정보면과 중국 입국 도장면**을 올리는 절차가 있습니다. 인증은 중국 본토 발급 은행카드 또는 얼굴 인식 방식입니다 ([공식: 알리페이 도움말, 날짜 없음, 오래된 화면](https://help.alipay.com/lab/help_detail.htm?help_id=215132)). 중국에 간 적이 없으면 이 절차를 마치기 어려울 수 있습니다(추정). 여권과 얼굴 인식만으로 인증했다는 후기가 있지만, 나중에 본토 카드나 신분증을 요구받았다는 댓글도 있습니다 ([제3자: howtotao, 2021-06-10](https://www.howtotao.com/alipay-personal-account-for-foreign-users/)). 이 인증을 淘宝联盟가 받아 주는지는 **미확인**입니다.

한국 전화번호 사용 가능 여부와 수수료 출금 방법도 **미확인**입니다. 세금은 본인 부담이고 ([공식: 服务协议, 2023-05-01](https://terms.alicdn.com/legal-agreement/terms/TD/TD201608231542_37853.html)), 개인 소득세 정보는 세무 당국에 신고됩니다 ([공식: 授权说明, 2022-04-26](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_ali_mama_division/suit_bu1_ali_mama_division202203311740_17317.html)).

## 2. API 권한은 홍보 채널 심사를 거치고, 안 팔리면 회수된다

순서는 淘宝客(타오커, 제휴 홍보자) 가입, 媒体备案(홍보할 웹사이트·앱 등록 심사), AppKey(API 사용 열쇠) 발급, 권한 묶음 신청입니다. 기본 권한은 직접 신청해 심사를 받고, 고급 권한은 초대제입니다 ([공식: 新手指南, 2023-02-01](https://developer.alibaba.com/docs/doc.htm?treeId=713&articleId=118970&docType=1)). 회사여야 한다는 말은 이 안내에 없지만, 개인·외국인이 된다고 명시한 것도 아닙니다.

웹사이트 심사에는 중국의 ICP备案(사이트 정부 등록)이 필요하다는 글이 있습니다 ([제3자: west.cn, 2020-01-03](https://www.west.cn/docs/65986.html)). 현재 공식 규정으로는 **미확인**입니다. 사실이라면 Claude 아티팩트나 GitHub Pages는 통과할 수 없습니다(추정).

더 큰 문제는 회수 규정입니다.

| 규정 | 내용 |
|---|---|
| [공식: API推广管理规范, 2020-06-12 갱신](https://developer.alibaba.com/docs/doc.htm?treeId=713&articleId=118972&docType=1) | **연속 30일 호출이 없거나 거래가 없으면** API를 차단·종료할 수 있음 |
| [공식: 开放平台运营规则, 2024-07-01](https://developer.alibaba.com/docs/doc.htm?treeId=787&articleId=121325&docType=1) | 90일간 유효 호출이 없으면 권한 회수, 180일간 재신청 불가 |
| [제3자 재게시: 정리 공지, 2025-01-06](https://www.taokeshow.com/64451.html) | 호출만 하고 거래가 없던 AppKey의 기본·초대 권한을 2025-02에 회수. 정당한 사유는 소명 가능 |

친구끼리 보는 비상업 페이지는 거래가 거의 없으므로 회수 대상이 될 가능성이 높습니다(추정). 권한 발급 자체는 계속되고 있어, 2026-11에 상품 검색 권한을 승인받았다는 개발 기록이 있습니다. 신청자가 개인인지는 알 수 없습니다 ([제3자: GitHub PR, 2026-11-02](https://github.com/zora4523-bot/couli/pull/258)).

## 3. 검색 API는 있지만 지금 가진 상품 번호는 못 쓴다

| API (개인 홍보자용) | 하는 일 |
|---|---|
| [`taobao.tbk.dg.material.optional.upgrade`](https://developer.alibaba.com/docs/api.htm?apiId=64759) (공식, 날짜 없음) | 키워드 검색. 티몰만 거르는 `is_tmall` 지원 |
| [`taobao.tbk.dg.material.recommend`](https://developer.alibaba.com/docs/api.htm?apiId=62201) (공식, 날짜 없음) | 추천 상품 묶음 |
| [`taobao.tbk.item.info.upgrade.get`](https://developer.alibaba.com/docs/api.htm?apiId=64763) (공식, 날짜 없음) | 상세 조회, 한 번에 최대 20개 |

예전 검색 API `taobao.tbk.dg.material.optional`은 문서가 남아 있지만, 구형 物料(홍보 상품 데이터) API를 2024년에 내린다는 공지가 있었습니다 ([제3자 재게시, 2024-02-02](https://www.taokeshow.com/54063.html)).

받을 수 있는 주요 값은 다음과 같습니다 ([공식 검색 API 문서, 날짜 없음](https://developer.alibaba.com/docs/api.htm?apiId=64759)).

| 원하는 값 | 필드 |
|---|---|
| 정가 / 판매가 | `reserve_price` / `zk_final_price` |
| 쿠폰 등 적용 예상가 | `final_promotion_price` |
| 연간 판매량(구간, 예: "1万+") | `annual_vol` |
| 상점명 / 상점 유형(1이면 티몰) | `shop_title` / `user_type` |
| 상품 ID / 링크 | `item_id` / `click_url`(제휴 링크), 상세 API의 `item_url` |

월 판매량 `volume`은 문서에 "30일 판매량"으로 남아 있지만, 2024-04-28부터 0을 돌려준다는 공지가 있습니다 ([제3자 재게시, 2024-04-26](https://www.taokeshow.com/56199.html)).

**상품 ID가 핵심 제약입니다.** API의 상품 ID는 숫자가 아니라 `앞부분-뒷부분` 형태의 문자열이고 앞부분은 호출 때마다 바뀝니다. 공식 문서가 연결한 백서에 따르면 `detail.tmall.com` 주소의 **숫자 ID 조회에는 "소비자 가격비교" 场景ID(이용 장면 번호) 2번 권한**이 필요합니다. 이 권한은 구매자에게 환급해 주는 서비스용이며 설문을 내고 승인받아야 합니다 ([공식: 새 상품 ID 백서, 2023-08-15](https://www.yuque.com/taobaolianmengguanfangxiaoer/zmig94/tfyt0pahmlpzu2ud)). 승인 조건은 **미확인**입니다.

기본 권한으로는 API가 돌려준 새 ID 전체를 저장해 두고 다시 조회하는 방법만 있습니다(같은 백서). 그러려면 키워드 검색으로 상품을 다시 찾아 사람이 짝을 맞춰야 합니다. 저장한 ID가 몇 달 뒤에도 유효한지는 **미확인**입니다.

## 4. 호출 한도와 비용은 문제가 아니다

하루 기본 한도는 웹사이트 앱 **100만 회**, 모바일 앱 10만 회, 출시 전 테스트 5,000회입니다 ([공식: 常见问题, 2020-07-09](https://developer.alibaba.com/docs/doc.htm?treeId=713&articleId=118971&docType=1)). 현재 값이 같은지는 미확인이지만 우리 규모에는 넉넉합니다.

검색·상세 API 문서에는 "무료"로 표시돼 있습니다 ([공식](https://developer.alibaba.com/docs/api.htm?apiId=64763), 날짜 없음). 플랫폼 일반 요금 규정에는 기본 API 100회당 0.2위안과 AppKey당 하루 50위안 감면이 있어, 과금되더라도 실부담은 0으로 봅니다(추정) ([공식: 技术服务费规则, 2026-07-17](https://open.alitrip.com/docs/doc.htm?treeId=782&articleId=104559&docType=1)). 판매 수수료에서는 10%가 서비스료로 빠집니다 ([제3자, 2021-02-20](https://www.taokeshow.com/18992.html)). 가입 보증금 규정은 찾지 못했습니다.

## 5. 약관은 "홍보에만 쓰라"는 쪽이다

淘宝客推广软件(제휴 홍보 소프트웨어) 이용 약관 5.3조는 소프트웨어로 얻은 상품·거래 정보를 **본인의 제휴 홍보에만** 쓰게 하고, 그 밖의 복사·저장·게시를 제한합니다 ([공식: 许可协议, 2026-03-12 시행](https://terms.alicdn.com/legal-agreement/terms/TD/TD201608241350_69155.html)). API 데이터에도 적용된다는 것은 추정이지만, API로 받은 값을 `teas.json`에 저장해 비홍보 페이지에 싣는 것은 위험합니다.

- **제휴 링크 의무:** 모든 링크가 제휴 링크여야 한다는 조항은 찾지 못했습니다(미확인). 손으로 모은 일반 링크는 API를 쓰지 않는 한 이 약관과 무관해 보입니다(추정).
- **중국 밖 사이트 게시:** 해외 게시를 금지하는 조항은 찾지 못했습니다(미확인). 다만 **신청 때 등록한 사이트·앱 밖에서 API를 쓰면** 차단 사유입니다 ([공식: API推广管理规范, 2020-06-12](https://developer.alibaba.com/docs/doc.htm?treeId=713&articleId=118972&docType=1)). 해외 사이트를 등록하지 못하면 여기에 걸립니다(추정).
- **저장 기간·갱신 주기·가격 안내 문구·이미지 재사용:** 규정을 찾지 못했습니다(미확인). 우리는 원래 상품 이미지를 쓰지 않습니다.

## 6. 대신 쓸 만한 공식 API는 찾지 못했다

| 대안 | 판단 |
|---|---|
| AliExpress 제휴 API | AliExpress 상품용. `TMALL` 옵션이 있으나 중국 티몰인지는 미확인. 확인한 문서 사본은 "폐기됨" 표시 ([공식, 날짜 없음](https://developer.alibaba.com/docs/doc.htm?treeId=674&articleId=45803&docType=2)) |
| 淘宝全球开放平台(타오바오 글로벌 개방 플랫폼) | 가입 승인은 운영사 재량. 개인 가능 여부와 상품 조회 API는 약관에 없음 ([공식, 2021-01-01](https://terms.alicdn.com/legal-agreement/terms/suit_bu1_tmall/suit_bu1_tmall202101031206_47030.html)) |
| 1688 개방 API | 기업 인증 필요, 도매 상품 ([제3자: 대체 수집 도구 판매사, 2026-11-04](https://quarralabs.com/guides/1688-api-alternative/)) |
| 타오바오 PC 앱의 AI 연동(MCP) | 2.5 버전부터 사용자가 허용하면 같은 PC의 AI가 검색·상세 화면의 가격·규격을 읽음. 테스트상 리뷰는 못 읽음. 주소·주문·채팅 기록까지 노출되고 장바구니 조작도 가능 ([언론: 新浪财经, 2026-03-13](https://finance.sina.com.cn/stock/t/2026-03-13/doc-inhqvhtt4203464.shtml)). 읽은 내용을 게시해도 되는지는 미확인 |

한국 거주자용 타오바오 공식 제휴 프로그램은 찾지 못했습니다(미확인).

## 우리 데이터 항목별: API가 채우는 것은 잘 안 바뀌는 값뿐이다

**아래 표는 가입과 기본 권한이 모두 통과됐다는 가정**입니다. 먼저 자동 갱신의 쓸모를 가르는 세 가지입니다.

- **선택한 옵션의 가격 갱신: 안 됩니다.** 확인한 응답 필드에 SKU(옵션)가 없고 가격은 상품당 하나입니다. `zk_final_price`는 행사 중이면 행사가라서 우리 기준(기간 할인 제외)과도 다릅니다 ([검색](https://developer.alibaba.com/docs/api.htm?apiId=64759)·[상세 API 문서](https://developer.alibaba.com/docs/api.htm?apiId=64763), 날짜 없음).
- **품절 확인: 방법이 문서에 없습니다.** 판매 상태·품절·일반 재고 필드가 없습니다(같은 두 문서). 내려간 상품을 조회하면 어떻게 되는지는 미확인입니다.
- **기존 숫자 ID 조회: 기본 권한으로는 안 됩니다** ([공식 백서, 2023-08-15](https://www.yuque.com/taobaolianmengguanfangxiaoer/zmig94/tfyt0pahmlpzu2ud)).

필드 출처는 위의 검색·상세 API 문서입니다. 실제 호출로 검증하지 않았습니다.

| 우리 항목 | 채우는 쪽 | API 필드 | 주의 |
|---|---|---|---|
| `id` | 사람이 확인 | `item_id` | 숫자 ID와 형식이 다름 |
| `url` | 사람이 확인 | `item_url`, `click_url` | `click_url`은 제휴 추적 링크. `item_url` 형태는 미확인 |
| `type` | 사람이 확인 | `category_name` 참고 | 우리 분류와 다름 |
| `brand` | API로 채움 | `brand_name` | 표기 대조 필요 |
| `shop` | API로 채움 | `shop_title` | |
| `title_zh` | API로 채움 | `title` | |
| `summary_ko` | 사람이 확인 | 없음 | 직접 작성 |
| `sku` | 사람이 확인 | 없음 | |
| `price_cny` | 사람이 확인 | `zk_final_price` 참고 | 옵션 구분 없음, 행사가 포함 |
| `weight_g` | 사람이 확인 | 없음 | |
| `checks.tmall` | API로 채움 | `user_type` = 1 | |
| `checks.flagship` | API로 채움 | `shop_title` | "旗舰店" 글자 포함 여부로 판단(추정) |
| `checks.laozihao` | 사람이 확인 | 없음 | 상세페이지 로고 |
| `checks.feiyi` | 사람이 확인 | 없음 | 상세페이지 표기 |
| `ships_abroad` | 사람이 확인 | 없음 | `is_overseas`는 "해외 상품"이라는 뜻, 해외 배송이 아님 |
| `sales` | 사람이 확인 | `annual_vol` 참고 | 연간 구간값이라 화면 표기와 다름 |
| `reviews` | 사람이 확인 | 없음 | |
| `review_pros` | 사람이 확인 | 없음 | |
| `review_cons` | 사람이 확인 | 없음 | |
| `tier` | 사람이 확인 | 없음 | 확인한 가격으로 계산 |
| `checked_at` | 사람이 확인 | 없음 | 상품 페이지를 본 날짜 |
