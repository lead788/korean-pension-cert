'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestNpsBundle: { path: "/rest/req_nps_bundle", method: "POST" },
	getNpsBundle: { path: "/rest/get_nps_bundle", method: "POST" },
	requestNpsJoinCert: { path: "/rest/req_nps_join_cert", method: "POST" },
	getNpsJoinCert: { path: "/rest/get_nps_join_cert", method: "POST" },
	requestNpsMemberCert: { path: "/rest/req_nps_member_cert", method: "POST" },
	getNpsMemberCert: { path: "/rest/get_nps_member_cert", method: "POST" },
	requestNpsPaidCert: { path: "/rest/req_nps_paid_cert", method: "POST" },
	getNpsPaidCert: { path: "/rest/get_nps_paid_cert", method: "POST" },
	requestNpsDeductionCert: { path: "/rest/req_nps_deduction_cert", method: "POST" },
	getNpsDeductionCert: { path: "/rest/get_nps_deduction_cert", method: "POST" },
	requestNpsContributionUnpaidCert: { path: "/rest/req_nps_contribution_unpaid_cert", method: "POST" },
	getNpsContributionUnpaidCert: { path: "/rest/get_nps_contribution_unpaid_cert", method: "POST" },
};

/** 연금 통합 조회 요청 */
function requestNpsBundle(input, options) {
	return request(OPS.requestNpsBundle, input, options);
}

/** 연금 통합 결과 조회 */
function getNpsBundle(input, options) {
	return request(OPS.getNpsBundle, input, options);
}

/** 연금 가입자 가입증명 조회 요청 */
function requestNpsJoinCert(input, options) {
	return request(OPS.requestNpsJoinCert, input, options);
}

/** 연금 가입자 가입증명 결과 조회 */
function getNpsJoinCert(input, options) {
	return request(OPS.getNpsJoinCert, input, options);
}

/** 연금 가입자증명서 조회 요청 */
function requestNpsMemberCert(input, options) {
	return request(OPS.requestNpsMemberCert, input, options);
}

/** 연금 가입자증명서 결과 조회 */
function getNpsMemberCert(input, options) {
	return request(OPS.getNpsMemberCert, input, options);
}

/** 연금보험료 납부확인서 조회 요청 */
function requestNpsPaidCert(input, options) {
	return request(OPS.requestNpsPaidCert, input, options);
}

/** 연금보험료 납부확인서 결과 조회 */
function getNpsPaidCert(input, options) {
	return request(OPS.getNpsPaidCert, input, options);
}

/** 연금 소득공제용 납부확인서 조회 요청 */
function requestNpsDeductionCert(input, options) {
	return request(OPS.requestNpsDeductionCert, input, options);
}

/** 연금 소득공제용 납부확인서 결과 조회 */
function getNpsDeductionCert(input, options) {
	return request(OPS.getNpsDeductionCert, input, options);
}

/** 연금보험료 미납증명 조회 요청 */
function requestNpsContributionUnpaidCert(input, options) {
	return request(OPS.requestNpsContributionUnpaidCert, input, options);
}

/** 연금보험료 미납증명 결과 조회 */
function getNpsContributionUnpaidCert(input, options) {
	return request(OPS.getNpsContributionUnpaidCert, input, options);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsBundle(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsBundle({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsJoinCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsJoinCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsMemberCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsMemberCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsPaidCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsPaidCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsDeductionCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsDeductionCert({ transactionId: id }, opts);
	}, opts);
}

/** 접수한 작업이 끝날 때까지 기다린 뒤 결과를 돌려줍니다. */
function waitForNpsContributionUnpaidCert(id, options) {
	const opts = options || {};
	return pollUntilDone(function () {
		return getNpsContributionUnpaidCert({ transactionId: id }, opts);
	}, opts);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestNpsBundle: bind(requestNpsBundle),
		getNpsBundle: bind(getNpsBundle),
		requestNpsJoinCert: bind(requestNpsJoinCert),
		getNpsJoinCert: bind(getNpsJoinCert),
		requestNpsMemberCert: bind(requestNpsMemberCert),
		getNpsMemberCert: bind(getNpsMemberCert),
		requestNpsPaidCert: bind(requestNpsPaidCert),
		getNpsPaidCert: bind(getNpsPaidCert),
		requestNpsDeductionCert: bind(requestNpsDeductionCert),
		getNpsDeductionCert: bind(getNpsDeductionCert),
		requestNpsContributionUnpaidCert: bind(requestNpsContributionUnpaidCert),
		getNpsContributionUnpaidCert: bind(getNpsContributionUnpaidCert),
		waitForNpsBundle: function (id, options) { return waitForNpsBundle(id, Object.assign({}, base, options)); },
		waitForNpsJoinCert: function (id, options) { return waitForNpsJoinCert(id, Object.assign({}, base, options)); },
		waitForNpsMemberCert: function (id, options) { return waitForNpsMemberCert(id, Object.assign({}, base, options)); },
		waitForNpsPaidCert: function (id, options) { return waitForNpsPaidCert(id, Object.assign({}, base, options)); },
		waitForNpsDeductionCert: function (id, options) { return waitForNpsDeductionCert(id, Object.assign({}, base, options)); },
		waitForNpsContributionUnpaidCert: function (id, options) { return waitForNpsContributionUnpaidCert(id, Object.assign({}, base, options)); },
	};
}

module.exports = requestNpsBundle;
module.exports.default = requestNpsBundle;
Object.assign(module.exports, { requestNpsBundle, getNpsBundle, requestNpsJoinCert, getNpsJoinCert, requestNpsMemberCert, getNpsMemberCert, requestNpsPaidCert, getNpsPaidCert, requestNpsDeductionCert, getNpsDeductionCert, requestNpsContributionUnpaidCert, getNpsContributionUnpaidCert, waitForNpsBundle, waitForNpsJoinCert, waitForNpsMemberCert, waitForNpsPaidCert, waitForNpsDeductionCert, waitForNpsContributionUnpaidCert, createClient, ApickError });
