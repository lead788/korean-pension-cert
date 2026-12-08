# korean-pension-cert — 연금 가입·납부 증명서 발급 (Korean pension enrollment and payment certificates)

[![npm](https://img.shields.io/npm/v/korean-pension-cert.svg)](https://www.npmjs.com/package/korean-pension-cert) [![license](https://img.shields.io/npm/l/korean-pension-cert.svg)](LICENSE)

**연금 가입증명·납부확인서·미납증명을 본인 승인으로 받아오는 Node.js 라이브러리.** Fetch Korean pension enrollment, payment and unpaid certificates with the user's own approval.

의존성 없음 · Node.js 18+ · TypeScript 타입 포함 · ESM/CommonJS 지원

[에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert) · [인증키 발급](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert) · [개발가이드](https://apick.app/dev_guide/data_nps_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert) · [REST 연동 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert) · [전체 API](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)

> 이 기능은 [에이픽(APICK)](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)의 일부입니다. **인증키 하나로 계좌·신분증·사업자·등기·차량·부동산·택배·OCR·AI 생성까지 에이픽의 모든 API를 그대로 쓸 수 있습니다.**

## 30초 시작

```bash
npm install korean-pension-cert
```

```js
const { requestNpsBundle } = require('korean-pension-cert');

// 인증키는 APICK_API_KEY 환경변수 또는 { apiKey } 옵션으로 전달합니다.
const result = await requestNpsBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result.data);
```

## 에이픽 인증키 발급받기

1. [에이픽 사이트](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)에서 회원가입합니다. 승인·심사·계약은 없고, 가입하면 무료 포인트가 지급됩니다.
2. 로그인한 뒤 [마이페이지](https://apick.app/my_page?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)의 내 정보에서 API 인증키를 발급받아 복사합니다.
3. 터미널에서 환경변수로 등록합니다. 코드에는 키를 직접 적지 않는 것을 권장합니다.

```bash
# macOS / Linux
export APICK_API_KEY=YOUR_API_KEY

# Windows PowerShell
$env:APICK_API_KEY = "YOUR_API_KEY"
```

같은 인증키로 이 패키지뿐 아니라 에이픽의 모든 API를 쓸 수 있습니다. 시작 방법은 [시작하기 가이드](https://apick.app/dev_guide/start?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)에서 자세히 볼 수 있습니다.

## 먼저 요금 없이 체험하기

1. [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)에 가입하고 인증키를 발급받습니다. 가입하면 무료 포인트가 지급됩니다.
2. `{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 연동을 확인할 수 있습니다. 응답 값은 형식 확인용 예시이며 실제 조회 결과가 아닙니다.

```js
await requestNpsBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' }, { test: true });
```

## REST API 로 직접 호출하기 (RESTful 연동 가이드)

라이브러리 없이 어떤 언어에서든 HTTP 로 호출할 수 있습니다. 요청 주소는 `https://apick.app` 이고, 인증은 `Authorization: Bearer <인증키>` 헤더로 합니다. 주소 끝에 `/test` 를 붙이면 요금 없이 응답 형식을 확인할 수 있습니다.

**연금 통합 조회 요청** — 요금 없이 먼저 확인(`/test`):

```bash
curl -X POST https://apick.app/rest/req_nps_bundle/test \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

실제 호출은 같은 요청에서 주소의 `/test` 만 빼면 됩니다:

```bash
curl -X POST https://apick.app/rest/req_nps_bundle \
  -H "Authorization: Bearer YOUR_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"sample-name","birthDate":"sample-birthDate","phone":"sample-phone","authProvider":"sample-authProvider","telco":"sample-telco"}'
```

- 성공하면 JSON(또는 PDF 파일)이 오고, 오류는 HTTP 상태와 `error` 정보로 옵니다. 오류 응답은 요금이 차감되지 않습니다.
- 모든 입력값·응답 예시·오류 코드는 [연금 통합 조회 요청 개발가이드](https://apick.app/dev_guide/data_nps_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)에 있습니다.

## 라이브러리로 바로 호출하기

먼저 `npm install korean-pension-cert` 를 한 뒤 한 줄로 응답을 확인해 볼 수 있습니다(Node.js 18+).

```bash
node -e "require('korean-pension-cert').requestNpsBundle({'name':'sample-name','birthDate':'sample-birthDate','phone':'sample-phone','authProvider':'sample-authProvider','telco':'sample-telco'}, { test: true }).then(console.log)"
```

코드에서는 인증키를 환경변수(`APICK_API_KEY`)로 두면 옵션 없이 바로 호출됩니다.

```js
const { requestNpsBundle } = require('korean-pension-cert');

const result = await requestNpsBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
console.log(result);
```

## 제공 함수

| 함수 | 설명 | 판매가 |
| --- | --- | --- |
| `requestNpsBundle()` | 연금 통합 조회 요청 | 20P |
| `getNpsBundle()` | 연금 통합 결과 조회 | 개발가이드 참고 |
| `requestNpsJoinCert()` | 연금 가입자 가입증명 조회 요청 | 20P |
| `getNpsJoinCert()` | 연금 가입자 가입증명 결과 조회 | 개발가이드 참고 |
| `requestNpsMemberCert()` | 연금 가입자증명서 조회 요청 | 20P |
| `getNpsMemberCert()` | 연금 가입자증명서 결과 조회 | 개발가이드 참고 |
| `requestNpsPaidCert()` | 연금보험료 납부확인서 조회 요청 | 20P |
| `getNpsPaidCert()` | 연금보험료 납부확인서 결과 조회 | 개발가이드 참고 |
| `requestNpsDeductionCert()` | 연금 소득공제용 납부확인서 조회 요청 | 20P |
| `getNpsDeductionCert()` | 연금 소득공제용 납부확인서 결과 조회 | 개발가이드 참고 |
| `requestNpsContributionUnpaidCert()` | 연금보험료 미납증명 조회 요청 | 20P |
| `getNpsContributionUnpaidCert()` | 연금보험료 미납증명 결과 조회 | 개발가이드 참고 |
| `waitForNpsBundle(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNpsJoinCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNpsMemberCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNpsPaidCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNpsDeductionCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |
| `waitForNpsContributionUnpaidCert(id)` | 휴대폰 승인과 결과 준비가 끝날 때까지 기다려 결과를 돌려줍니다 | - |

요금은 실제 호출 기준으로 차감되며 오류 응답은 차감되지 않습니다. 자세한 단가와 규칙은 개발가이드를 확인하세요.

### `requestNpsBundle(input, options?)` — 연금 통합 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `from` | string | 선택 | 조회 시작 연월(YYYY-MM). 기본 1988-01 |
| `to` | string | 선택 | 조회 종료 연월(YYYY-MM). 기본 이번 달 |
| `years` | string | 선택 | 조회 연수(1~5). 기본 1 |

### `getNpsBundle(input, options?)` — 연금 통합 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNpsJoinCert(input, options?)` — 연금 가입자 가입증명 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `lang` | string | 선택 | 발급 언어. K 국문(기본) · E 영문 |
| `purpose` | string | 선택 | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) |
| `format` | string | 선택 | 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 |

### `getNpsJoinCert(input, options?)` — 연금 가입자 가입증명 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNpsMemberCert(input, options?)` — 연금 가입자증명서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `purpose` | string | 선택 | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `maskRrn` | boolean | 선택 | 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) |
| `format` | string | 선택 | 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 |

### `getNpsMemberCert(input, options?)` — 연금 가입자증명서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNpsPaidCert(input, options?)` — 연금보험료 납부확인서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `workplaceNo` | string | 선택 | 사업장관리번호. 생략하면 가장 최근 사업장으로 발급합니다. |
| `fromYear` | string | 선택 | 조회 시작 연도 4자리. 기본 1988 |
| `toYear` | string | 선택 | 조회 끝 연도 4자리. 기본 올해 |
| `purpose` | string | 선택 | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) |
| `format` | string | 선택 | 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 |

### `getNpsPaidCert(input, options?)` — 연금보험료 납부확인서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNpsDeductionCert(input, options?)` — 연금 소득공제용 납부확인서 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |

### `getNpsDeductionCert(input, options?)` — 연금 소득공제용 납부확인서 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

### `requestNpsContributionUnpaidCert(input, options?)` — 연금보험료 미납증명 조회 요청

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `name` | string | 필수 | 이름 |
| `birthDate` | string | 필수 | 생년월일 YYYYMMDD |
| `phone` | string | 필수 | 본인 명의 휴대폰 번호(숫자만) |
| `authProvider` | string | 필수 | 간편인증 방식 |
| `telco` | string | 조건부 | 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) |
| `purpose` | string | 선택 | 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 |
| `pdf` | boolean | 선택 | true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) |
| `format` | string | 선택 | 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 |

### `getNpsContributionUnpaidCert(input, options?)` — 연금보험료 미납증명 결과 조회

| 파라미터 | 타입 | 필수 | 설명 |
| --- | --- | --- | --- |
| `transactionId` | string | 필수 | 접수 응답의 transactionId 입니다. |

## 옵션

```js
{ apiKey, test, baseUrl, timeoutMs }
```

- `apiKey` — 생략하면 `APICK_API_KEY` 환경변수를 사용합니다.
- `test` — `true` 이면 요금 없는 고정 응답으로 호출합니다.
- 실패하면 `ApickError`(`status`, `code`, `message`, `response`)를 던집니다.

## 승인 후 결과 받기 — `waitForNpsBundle`

```js
const { requestNpsBundle, waitForNpsBundle } = require('korean-pension-cert');
const accepted = await requestNpsBundle({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsBundle(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNpsJoinCert`

```js
const { requestNpsJoinCert, waitForNpsJoinCert } = require('korean-pension-cert');
const accepted = await requestNpsJoinCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsJoinCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNpsMemberCert`

```js
const { requestNpsMemberCert, waitForNpsMemberCert } = require('korean-pension-cert');
const accepted = await requestNpsMemberCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsMemberCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNpsPaidCert`

```js
const { requestNpsPaidCert, waitForNpsPaidCert } = require('korean-pension-cert');
const accepted = await requestNpsPaidCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsPaidCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNpsDeductionCert`

```js
const { requestNpsDeductionCert, waitForNpsDeductionCert } = require('korean-pension-cert');
const accepted = await requestNpsDeductionCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsDeductionCert(accepted.data.transactionId);
```

## 승인 후 결과 받기 — `waitForNpsContributionUnpaidCert`

```js
const { requestNpsContributionUnpaidCert, waitForNpsContributionUnpaidCert } = require('korean-pension-cert');
const accepted = await requestNpsContributionUnpaidCert({ name: 'sample-name', birthDate: 'sample-birthDate', phone: 'sample-phone', authProvider: 'sample-authProvider', telco: 'sample-telco' });
// 사용자가 휴대폰에서 승인할 때까지 기다린 뒤 결과를 돌려줍니다.
const result = await waitForNpsContributionUnpaidCert(accepted.data.transactionId);
```

## AI 에이전트로 쓰기

Claude·Cursor 같은 MCP 클라이언트에서는 [`apick-mcp`](https://www.npmjs.com/package/apick-mcp)로 에이픽 도구를 바로 쓸 수 있습니다.

## 에이픽 하나로 모든 API

이 패키지는 에이픽이 제공하는 수많은 API 중 하나입니다. 같은 인증키로 다른 기능을 추가해도 새 계약·새 심사·새 연동 방식이 필요 없습니다.

- **가입 한 번으로 시작** — 승인·심사·계약 없이 회원가입만으로 바로 연동합니다.
- **필요한 기능을 그때그때 추가** — 계좌·본인 확인, 사업자·기업 정보, 등기부등본, 차량·부동산, 택배, 주소, 문서 OCR, 음성·이미지·영상 생성까지 모두 같은 인증키와 같은 요청 형식입니다.
- **쓴 만큼만, 가격은 모두 공개** — 월 고정비 없이 건당 판매가를 먼저 확인하고, 정상 처리된 요청에만 포인트가 차감됩니다.
- **체험부터 무료로** — `test: true` 옵션은 요금 없이 응답 형식을 확인합니다.
- **개발자도, 비개발자도** — REST·npm 라이브러리·AI 도구(MCP)로 같은 요금에 연결하고, 개발 없이 사이트에서 바로 쓰는 업무도 있습니다.

[에이픽에서 전체 API 보기](https://apick.app/all_products_list?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert) · [다른 기능별 패키지 모음](https://github.com/lead788/awesome-korean-api)

## 자주 묻는 질문

**어떻게 동작하나요?**

접수 함수로 인증 요청을 보내면 사용자가 휴대폰에서 승인합니다. 승인과 결과 준비가 끝날 때까지 wait 함수가 기다린 뒤 결과를 돌려줍니다. 승인 유효시간은 5분입니다.

**본인 명의가 아니어도 되나요?**

아니요. 조회 대상 본인이 본인 명의 휴대폰으로 승인해야 결과를 받을 수 있습니다.

**오류 응답은 요금이 차감되나요?**

아니요. 오류 응답은 요금이 차감되지 않고, 정상 처리된 요청에만 포인트가 차감됩니다.

**먼저 요금 없이 연동을 확인할 수 있나요?**

`{ test: true }` 옵션을 주면 요금이 차감되지 않는 고정 응답으로 요청·응답 형식을 확인할 수 있습니다.

## 함께 쓰는 라이브러리

| 패키지 | npm | GitHub |
| --- | --- | --- |
| korean-pension-history | [npm](https://www.npmjs.com/package/korean-pension-history) | [GitHub](https://github.com/lead788/korean-pension-history) |
| korean-employment-cert | [npm](https://www.npmjs.com/package/korean-employment-cert) | [GitHub](https://github.com/lead788/korean-employment-cert) |

## 링크

- [개발가이드](https://apick.app/dev_guide/data_nps_bundle?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)
- [에이픽](https://apick.app/?utm_source=github&utm_medium=lib&utm_campaign=korean-pension-cert)
- 통합 SDK: [`apick-api`](https://www.npmjs.com/package/apick-api)

## 라이선스

MIT
