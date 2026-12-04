/**
 * Sends the consultation request to the firm through Resend.
 * https://resend.com/docs/api-reference/emails/send-email
 *
 * To switch providers, replace sendEmail(); nothing else depends on Resend.
 */
import type { Consultation } from '$lib/consultation';

export type Email = { from: string; to: string; replyTo: string; subject: string; text: string };

export function composeEmail(c: Consultation, opts: { from: string; to: string; caseTitle: string; test: boolean }): Email {
	const languageName = c.language === 'he' ? 'Hebrew' : 'English';
	const lines = [
		'New consultation request from the website.',
		'',
		`Name: ${c.name}`,
		`Email: ${c.email}`,
		`Phone: ${c.phone}`,
		`Preferred language: ${languageName}`,
		`Needs help with: ${opts.caseTitle || 'Not sure / other'}`,
		`Sent from: the ${c.locale === 'he' ? 'Hebrew' : 'English'} site`,
		'',
		'Message:',
		c.message,
		'',
		'---',
		'Reply to this email to answer the sender directly.'
	];
	return {
		from: opts.from,
		to: opts.to,
		replyTo: c.email,
		subject: `${opts.test ? '[TEST from review site] ' : ''}Consultation request: ${c.name}`,
		text: lines.join('\n')
	};
}

export async function sendEmail(email: Email, apiKey: string): Promise<boolean> {
	try {
		const res = await fetch('https://api.resend.com/emails', {
			method: 'POST',
			headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
			body: JSON.stringify({
				from: email.from,
				to: [email.to],
				reply_to: email.replyTo,
				subject: email.subject,
				text: email.text
			}),
			signal: AbortSignal.timeout(10000)
		});
		if (!res.ok) console.error('Resend error', res.status, await res.text());
		return res.ok;
	} catch (e) {
		console.error('Resend request failed', e);
		return false;
	}
}
