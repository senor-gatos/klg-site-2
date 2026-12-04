/**
 * A small sliding-window rate limiter kept in memory.
 *
 * Netlify reuses a warm function instance for many requests, so this stops
 * a burst from one address. It resets when the instance restarts, so it is a
 * second line of defence: Cloudflare Turnstile is what keeps bots out.
 * IP addresses are hashed and never stored in the clear.
 */
import { createHash } from 'node:crypto';

type Rule = { limit: number; windowMs: number };

/** Per visitor: 5 messages an hour. */
export const perVisitor: Rule = { limit: 5, windowMs: 60 * 60 * 1000 };
/** For everyone on one instance together: a ceiling against email flooding. */
export const overall: Rule = { limit: 60, windowMs: 60 * 60 * 1000 };

const hits = new Map<string, number[]>();

function allow(key: string, rule: Rule, now: number): boolean {
	const recent = (hits.get(key) ?? []).filter((t) => now - t < rule.windowMs);
	if (recent.length >= rule.limit) {
		hits.set(key, recent);
		return false;
	}
	recent.push(now);
	hits.set(key, recent);
	return true;
}

/** Returns false when this address (or everyone together) has sent too many. */
export function takeToken(ip: string, now = Date.now()): boolean {
	// Drop old entries now and then so memory stays small.
	if (hits.size > 5000) {
		for (const [k, v] of hits) if (v.every((t) => now - t >= perVisitor.windowMs)) hits.delete(k);
	}
	const visitor = 'ip:' + createHash('sha256').update(ip).digest('hex').slice(0, 32);
	// Check the visitor first so one noisy address can't use up the overall budget.
	return allow(visitor, perVisitor, now) && allow('all', overall, now);
}

/** For tests. */
export function resetRateLimit() {
	hits.clear();
}
