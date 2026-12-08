export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface RequestNpsBundleInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 조회 시작 연월(YYYY-MM). 기본 1988-01 */
	from?: string;
	/** 조회 종료 연월(YYYY-MM). 기본 이번 달 */
	to?: string;
	/** 조회 연수(1~5). 기본 1 */
	years?: string;
}
/** 연금 통합 조회 요청 */
export function requestNpsBundle(input: RequestNpsBundleInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsBundleInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 통합 결과 조회 */
export function getNpsBundle(input: GetNpsBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsJoinCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 언어. K 국문(기본) · E 영문 */
	lang?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 가입자 가입증명 조회 요청 */
export function requestNpsJoinCert(input: RequestNpsJoinCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsJoinCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 가입자 가입증명 결과 조회 */
export function getNpsJoinCert(input: GetNpsJoinCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsMemberCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** 주민등록번호 뒤 6자리 가림. 기본 true(부분표출) */
	maskRrn?: boolean;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금 가입자증명서 조회 요청 */
export function requestNpsMemberCert(input: RequestNpsMemberCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsMemberCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 가입자증명서 결과 조회 */
export function getNpsMemberCert(input: GetNpsMemberCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsPaidCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 사업장관리번호. 생략하면 가장 최근 사업장으로 발급합니다. */
	workplaceNo?: string;
	/** 조회 시작 연도 4자리. 기본 1988 */
	fromYear?: string;
	/** 조회 끝 연도 4자리. 기본 올해 */
	toYear?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금보험료 납부확인서 조회 요청 */
export function requestNpsPaidCert(input: RequestNpsPaidCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsPaidCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금보험료 납부확인서 결과 조회 */
export function getNpsPaidCert(input: GetNpsPaidCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsDeductionCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
}
/** 연금 소득공제용 납부확인서 조회 요청 */
export function requestNpsDeductionCert(input: RequestNpsDeductionCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsDeductionCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금 소득공제용 납부확인서 결과 조회 */
export function getNpsDeductionCert(input: GetNpsDeductionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export interface RequestNpsContributionUnpaidCertInput {
	/** 이름 */
	name: string;
	/** 생년월일 YYYYMMDD */
	birthDate: string;
	/** 본인 명의 휴대폰 번호(숫자만) */
	phone: string;
	/** 간편인증 방식 */
	authProvider: string;
	/** 통신사(authProvider 가 pass 일 때 필수: S, K, L, SA, KA, LA) */
	telco?: string;
	/** 발급 용도. 01 개인 확인용(기본) · 02 공공기관 제출용 · 03 금융기관 제출용 · 04 기타 */
	purpose?: string;
	/** true 이면 증명서 PDF를 함께 발급합니다. 기본 fal e(조회만) */
	pdf?: boolean;
	/** 발급 형식. j on 조회값만(기본) · pdf PDF만 · both 둘 다 */
	format?: string;
}
/** 연금보험료 미납증명 조회 요청 */
export function requestNpsContributionUnpaidCert(input: RequestNpsContributionUnpaidCertInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetNpsContributionUnpaidCertInput {
	/** 접수 응답의 transactionId 입니다. */
	transactionId: string;
}
/** 연금보험료 미납증명 결과 조회 */
export function getNpsContributionUnpaidCert(input: GetNpsContributionUnpaidCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;

export function waitForNpsBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsJoinCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsMemberCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsPaidCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsDeductionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export function waitForNpsContributionUnpaidCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;

export interface ApickClient {
	requestNpsBundle(input: RequestNpsBundleInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsBundle(input: GetNpsBundleInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsJoinCert(input: RequestNpsJoinCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsJoinCert(input: GetNpsJoinCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsMemberCert(input: RequestNpsMemberCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsMemberCert(input: GetNpsMemberCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsPaidCert(input: RequestNpsPaidCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsPaidCert(input: GetNpsPaidCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsDeductionCert(input: RequestNpsDeductionCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsDeductionCert(input: GetNpsDeductionCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	requestNpsContributionUnpaidCert(input: RequestNpsContributionUnpaidCertInput, options?: ApickOptions): Promise<ApickResponse>;
	getNpsContributionUnpaidCert(input: GetNpsContributionUnpaidCertInput, options?: ApickOptions): Promise<ApickPdfResult | ApickWaiting | ApickResponse>;
	waitForNpsBundle(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsJoinCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsMemberCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsPaidCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsDeductionCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
	waitForNpsContributionUnpaidCert(id: string, options?: PollOptions): Promise<ApickPdfResult | ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof requestNpsBundle;
export default main;
