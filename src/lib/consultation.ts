/**
 * The consultation form: fields, limits and validation, shared by the form
 * (src/lib/components/ConsultationForm.svelte) and the endpoint
 * (src/routes/api/consultation/+server.ts).
 *
 * Privacy (PLAN.md): ask only for what we need to reply. Nothing is stored;
 * the server emails the message to the firm and forgets it.
 */

export const limits = {
	name: 100,
	email: 200,
	phone: 40,
	message: 3000
} as const;

export type Field = 'name' | 'email' | 'phone' | 'message';
export type FieldError = 'required' | 'email' | 'phone' | 'length';
/** Problems that are not about one field. */
export type FormError = 'captcha' | 'rate' | 'send' | 'config' | 'invalid';

export type Consultation = {
	name: string;
	email: string;
	phone: string;
	message: string;
	/** Preferred language for the reply. */
	language: 'en' | 'he';
	/** Practice-area slug, or '' for "not sure". */
	caseType: string;
	/** Language of the page the form was sent from. */
	locale: 'en' | 'he';
};

export type FormResponse = { ok: true } | { ok: false; error?: FormError; fields?: Partial<Record<Field, FieldError>> };

const EMAIL = /^[^\s@<>()[\],;:"]+@[^\s@<>()[\],;:"]+\.[^\s@<>()[\],;:"]{2,}$/;
/** Digits with the usual separators and an optional leading +; at least 7 digits. */
const PHONE = /^\+?[\d\s().-]{7,}$/;

const text = (v: FormDataEntryValue | null) => (typeof v === 'string' ? v.trim() : '');
/** One line only: no line breaks or control characters (they end up in the email subject). */
const line = (v: FormDataEntryValue | null) => text(v).replace(/[\u0000-\u001f\u007f]+/g, ' ');
const lang = (v: string): 'en' | 'he' => (v === 'he' ? 'he' : 'en');

export function readForm(data: FormData): Consultation {
	return {
		name: line(data.get('name')),
		email: line(data.get('email')),
		phone: line(data.get('phone')),
		message: text(data.get('message')),
		language: lang(text(data.get('language'))),
		caseType: text(data.get('caseType')).slice(0, 80),
		locale: lang(text(data.get('locale')))
	};
}

export function validate(c: Consultation): Partial<Record<Field, FieldError>> {
	const errors: Partial<Record<Field, FieldError>> = {};
	for (const f of ['name', 'email', 'phone', 'message'] as const) {
		if (!c[f]) errors[f] = 'required';
		else if (c[f].length > limits[f]) errors[f] = 'length';
	}
	if (!errors.email && !EMAIL.test(c.email)) errors.email = 'email';
	if (!errors.phone && (!PHONE.test(c.phone) || c.phone.replace(/\D/g, '').length < 7)) errors.phone = 'phone';
	return errors;
}

/** Name of the hidden field that people never see and bots tend to fill in. */
export const honeypotField = 'website';
/** Hidden field holding when the form was shown (ms since epoch). */
export const startedField = 'started';
/** Real people take longer than this to fill in four fields. */
export const minFillMs = 3000;
