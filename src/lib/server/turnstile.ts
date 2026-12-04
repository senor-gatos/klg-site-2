/**
 * Cloudflare Turnstile: checks that the form was sent by a person.
 * https://developers.cloudflare.com/turnstile/get-started/server-side-validation/
 */

/** Cloudflare's documented test secret: every token passes. Review and dev builds only. */
export const TEST_SECRET = '1x0000000000000000000000000000000AA';

export async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
	if (!token) return false;
	const body = new FormData();
	body.append('secret', secret);
	body.append('response', token);
	if (ip) body.append('remoteip', ip);
	try {
		const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
			method: 'POST',
			body,
			signal: AbortSignal.timeout(8000)
		});
		const data = (await res.json()) as { success?: boolean };
		return data.success === true;
	} catch (e) {
		console.error('Turnstile check failed', e);
		return false;
	}
}
