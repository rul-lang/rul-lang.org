import * as m from '#lib/paraglide/messages.js';

/** Single source of the FAQ: page, JSON-LD and llms-full.txt all read the message catalogs. */
export function getFaqs(version: string, locale?: 'en') {
	const options = locale ? { locale } : {};
	const params = { version };
	return [
		{ id: 'production-ready', question: m.faq_1_q({}, options), answer: m.faq_1_a(params, options) },
		{ id: 'compare-rust-go-cpp', question: m.faq_2_q({}, options), answer: m.faq_2_a({}, options) },
		{ id: 'memory-safety-sandbox', question: m.faq_3_q({}, options), answer: m.faq_3_a({}, options) },
		{ id: 'ai-and-human-audit', question: m.faq_4_q({}, options), answer: m.faq_4_a(params, options) },
		{ id: 'platforms-ffi-stdlib', question: m.faq_5_q(params, options), answer: m.faq_5_a(params, options) },
		{ id: 'why-bootstrap-rust', question: m.faq_6_q({}, options), answer: m.faq_6_a(params, options) },
		{ id: 'limitations', question: m.faq_7_q({}, options), answer: m.faq_7_a({}, options) }
	];
}

export function getEnglishFaqs(version: string) {
	return getFaqs(version, 'en');
}
