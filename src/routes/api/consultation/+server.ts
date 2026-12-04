/**
 * POST /api/consultation: the only route that runs on the server (a Netlify
 * function). It checks the request, then emails it to the firm. Nothing is stored.
 *
 * Environment variables (Netlify > Site configuration > Environment variables):
 *   RESEND_API_KEY        Resend API key (required in production)
 *   TURNSTILE_SECRET_KEY  Cloudflare Turnstile secret key (required in production)
 *   CONTACT_TO_EMAIL      where requests go (default info@thekatzlawgroup.com)
 *   CONTACT_FROM_EMAIL    sender, on a domain verified in Resend
 *                         (default "The Katz Law Group website <website@thekatzlawgroup.com>")
 * Review and dev builds work without them: Turnstile uses Cloudflare's test
 * secret, and without a Resend key the email is printed to the server log.
 */
import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import { readForm, validate, honeypotField, startedField, minFillMs, type FormResponse } from '$lib/consultation';
import { practiceArea } from '$lib/content';
import { reviewMode, firm } from '$lib/site';
import { takeToken } from '$lib/server/rate-limit';
import { verifyTurnstile, TEST_SECRET } from '$lib/server/turnstile';
import { composeEmail, sendEmail } from '$lib/server/email';
import type { RequestHandler } from './$types';

export const prerender = false;

const reply = (body: FormResponse, status = 200) => json(body, { status });

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	if (Number(request.headers.get('content-length') ?? 0) > 20_000) return reply({ ok: false, error: 'invalid' }, 413);

	let data: FormData;
	try {
		data = await request.formData();
	} catch {
		return reply({ ok: false, error: 'invalid' }, 400);
	}

	// Bots: a filled-in hidden field, or a form sent faster than a person can type.
	// Answer as if it worked, so they learn nothing, and send nothing.
	const started = Number(data.get(startedField));
	if (data.get(honeypotField) || !started || Date.now() - started < minFillMs) {
		return reply({ ok: true });
	}

	let ip = '';
	try {
		ip = getClientAddress();
	} catch {
		/* not available in some local setups */
	}
	if (!takeToken(ip || 'unknown')) return reply({ ok: false, error: 'rate' }, 429);

	const form = readForm(data);
	const fields = validate(form);
	if (Object.keys(fields).length) return reply({ ok: false, fields }, 400);

	const secret = env.TURNSTILE_SECRET_KEY || (reviewMode ? TEST_SECRET : '');
	const apiKey = env.RESEND_API_KEY;
	if (!secret || (!apiKey && !reviewMode)) {
		console.error('Consultation form is not configured: set TURNSTILE_SECRET_KEY and RESEND_API_KEY.');
		return reply({ ok: false, error: 'config' }, 503);
	}

	const token = String(data.get('cf-turnstile-response') ?? '');
	if (!(await verifyTurnstile(token, secret, ip))) return reply({ ok: false, error: 'captcha' }, 400);

	const area = form.caseType ? practiceArea('en', form.caseType) : undefined;
	const email = composeEmail(form, {
		from: env.CONTACT_FROM_EMAIL || 'The Katz Law Group website <website@thekatzlawgroup.com>',
		to: env.CONTACT_TO_EMAIL || firm.email,
		caseTitle: area?.title ?? '',
		test: reviewMode
	});

	if (!apiKey) {
		// Review or dev without a Resend key. Print the email only on a developer's machine;
		// hosted logs never get the visitor's details.
		if (import.meta.env.DEV) console.info('[consultation] RESEND_API_KEY not set; would send:\n' + JSON.stringify(email, null, 2));
		else console.info(`[consultation] RESEND_API_KEY not set; a request to ${email.to} was not sent.`);
		return reply({ ok: true });
	}

	if (!(await sendEmail(email, apiKey))) return reply({ ok: false, error: 'send' }, 502);
	return reply({ ok: true });
};
