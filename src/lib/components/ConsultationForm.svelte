<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { m } from '$lib/paraglide/messages';
	import { getLocale } from '$lib/paraglide/runtime';
	import { pathFor } from '$lib/i18n';
	import { track } from '$lib/analytics';
	import { firm, turnstileSiteKey } from '$lib/site';
	import { practiceAreas } from '$lib/content';
	import {
		limits,
		validate,
		readForm,
		honeypotField,
		startedField,
		type Field,
		type FieldError,
		type FormError,
		type FormResponse
	} from '$lib/consultation';
	import Send from '@lucide/svelte/icons/send';
	import CircleCheck from '@lucide/svelte/icons/circle-check';

	const locale = getLocale();
	const areas = practiceAreas(locale).filter((a) => !a.href);

	type Status = 'idle' | 'sending' | 'sent' | 'error';
	let status: Status = $state('idle');
	let fieldErrors: Partial<Record<Field, FieldError>> = $state({});
	let formError: FormError | 'fields' | null = $state(null);
	let started = $state('');

	let form: HTMLFormElement | undefined = $state();
	let widget: HTMLDivElement | undefined = $state();
	let sentHeading: HTMLHeadingElement | undefined = $state();
	let widgetId: string | undefined;

	const fieldMessage: Record<FieldError, () => string> = {
		required: m.form_err_required,
		email: m.form_err_email,
		phone: m.form_err_phone,
		length: m.form_err_length
	};
	const formMessage: Record<FormError | 'fields', () => string> = {
		fields: m.form_err_summary,
		captcha: m.form_err_captcha,
		rate: m.form_err_rate,
		send: m.form_err_send,
		config: m.form_err_send,
		invalid: m.form_err_send
	};

	/* ---- Cloudflare Turnstile, rendered explicitly so it also works after client-side navigation ---- */
	type Turnstile = {
		render: (el: HTMLElement, opts: Record<string, unknown>) => string;
		reset: (id?: string) => void;
		remove: (id: string) => void;
	};
	const win = () => window as unknown as { turnstile?: Turnstile };

	function loadTurnstile(): Promise<Turnstile> {
		if (win().turnstile) return Promise.resolve(win().turnstile!);
		return new Promise((resolve, reject) => {
			let s = document.querySelector<HTMLScriptElement>('script[data-turnstile]');
			if (!s) {
				s = document.createElement('script');
				s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
				s.async = true;
				s.dataset.turnstile = '';
				document.head.append(s);
			}
			s.addEventListener('load', () => resolve(win().turnstile!));
			s.addEventListener('error', reject);
		});
	}

	onMount(() => {
		started = String(Date.now());
		let alive = true;
		if (turnstileSiteKey) {
			loadTurnstile()
				.then((t) => {
					if (!alive || !widget) return;
					widgetId = t.render(widget, {
						sitekey: turnstileSiteKey,
						language: locale,
						size: 'flexible',
						theme: 'light',
						action: 'consultation'
					});
				})
				.catch(() => console.error('Could not load the security check'));
		}
		return () => {
			alive = false;
			if (widgetId) win().turnstile?.remove(widgetId);
		};
	});

	async function focusFirstProblem() {
		await tick();
		if (!form) return;
		const first = form.querySelector<HTMLElement>('[aria-invalid="true"]') ?? form.querySelector<HTMLElement>('.form-error');
		first?.focus();
	}

	async function submit(e: SubmitEvent) {
		e.preventDefault();
		if (status === 'sending') return;

		if (!form) return;
		const data = new FormData(form);
		fieldErrors = validate(readForm(data));
		if (Object.keys(fieldErrors).length) {
			formError = 'fields';
			status = 'error';
			return focusFirstProblem();
		}

		status = 'sending';
		formError = null;
		let result: FormResponse;
		try {
			const res = await fetch('/api/consultation', { method: 'POST', body: data, headers: { accept: 'application/json' } });
			result = await res.json();
		} catch {
			result = { ok: false, error: 'send' };
		}

		if (result.ok) {
			// The widget's element is about to leave the page; remove the widget first.
			if (widgetId) win().turnstile?.remove(widgetId);
			widgetId = undefined;
			status = 'sent';
			track('Contact form sent', { locale: getLocale() });
			await tick();
			sentHeading?.focus();
			return;
		}
		fieldErrors = result.fields ?? {};
		formError = result.fields ? 'fields' : (result.error ?? 'send');
		status = 'error';
		// A Turnstile token works once; get a fresh one for the next try.
		if (widgetId) win().turnstile?.reset(widgetId);
		focusFirstProblem();
	}

	/** Clear a field's error as soon as the person edits it. */
	function edited(field: Field) {
		if (fieldErrors[field]) fieldErrors = { ...fieldErrors, [field]: undefined };
	}

	const described = (field: Field, hint?: boolean) =>
		[hint ? `${field}-hint` : '', fieldErrors[field] ? `${field}-error` : ''].filter(Boolean).join(' ') || undefined;
</script>

<section class="card" aria-labelledby="form-title">
	{#if status === 'sent'}
		<div class="sent" role="status">
			<CircleCheck size={40} aria-hidden="true" />
			<h2 id="form-title" tabindex="-1" bind:this={sentHeading}>{m.form_sent_title()}</h2>
			<p>
				{#each m.form_sent_body({ phone: '\u0000' }).split('\u0000') as part, i (i)}
					{part}{#if i === 0}<a href={firm.phone.href}><bdi dir="ltr">{firm.phone.display}</bdi></a>{/if}
				{/each}
			</p>
		</div>
	{:else}
		<h2 id="form-title">{m.form_title()}</h2>
		<p class="lede">{m.form_lede()}</p>

		<noscript><p class="form-error">{m.form_noscript()}</p></noscript>

		<form bind:this={form} method="POST" action="/api/consultation" novalidate onsubmit={submit}>
			{#if formError}
				<p class="form-error" role="alert" tabindex="-1">{formMessage[formError]()}</p>
			{/if}

			<div class="row">
				<div class="field">
					<label for="name">{m.form_name()}</label>
					<input
						id="name"
						name="name"
						autocomplete="name"
						required
						maxlength={limits.name}
						aria-invalid={!!fieldErrors.name}
						aria-describedby={described('name')}
						oninput={() => edited('name')}
					/>
					{#if fieldErrors.name}<p class="error" id="name-error">{fieldMessage[fieldErrors.name]()}</p>{/if}
				</div>
				<div class="field">
					<label for="email">{m.form_email()}</label>
					<input
						id="email"
						name="email"
						type="email"
						dir="ltr"
						autocomplete="email"
						required
						maxlength={limits.email}
						aria-invalid={!!fieldErrors.email}
						aria-describedby={described('email')}
						oninput={() => edited('email')}
					/>
					{#if fieldErrors.email}<p class="error" id="email-error">{fieldMessage[fieldErrors.email]()}</p>{/if}
				</div>
			</div>

			<div class="row">
				<div class="field">
					<label for="phone">{m.form_phone()}</label>
					<input
						id="phone"
						name="phone"
						type="tel"
						dir="ltr"
						autocomplete="tel"
						required
						maxlength={limits.phone}
						aria-invalid={!!fieldErrors.phone}
						aria-describedby={described('phone', true)}
						oninput={() => edited('phone')}
					/>
					<p class="hint" id="phone-hint">{m.form_phone_hint()}</p>
					{#if fieldErrors.phone}<p class="error" id="phone-error">{fieldMessage[fieldErrors.phone]()}</p>{/if}
				</div>
				<fieldset class="field">
					<legend>{m.form_language()}</legend>
					<div class="choices">
						<label><input type="radio" name="language" value="en" checked={locale === 'en'} /> English</label>
						<label><input type="radio" name="language" value="he" checked={locale === 'he'} /> עברית</label>
					</div>
				</fieldset>
			</div>

			<div class="field">
				<label for="caseType">{m.form_case()} <span class="optional">({m.form_optional()})</span></label>
				<select id="caseType" name="caseType">
					<option value="">{m.form_case_unsure()}</option>
					{#each areas as a (a.slug)}<option value={a.slug}>{a.title}</option>{/each}
				</select>
			</div>

			<div class="field">
				<label for="message">{m.form_message()}</label>
				<textarea
					id="message"
					name="message"
					rows="5"
					required
					maxlength={limits.message}
					aria-invalid={!!fieldErrors.message}
					aria-describedby={described('message', true)}
					oninput={() => edited('message')}
				></textarea>
				<p class="hint" id="message-hint">{m.form_message_hint()}</p>
				{#if fieldErrors.message}<p class="error" id="message-error">{fieldMessage[fieldErrors.message]()}</p>{/if}
			</div>

			<!-- Spam traps: hidden from people and screen readers. -->
			<div class="trap" aria-hidden="true">
				<label for={honeypotField}>Leave this empty</label>
				<input id={honeypotField} name={honeypotField} tabindex="-1" autocomplete="off" />
			</div>
			<input type="hidden" name={startedField} value={started} />
			<input type="hidden" name="locale" value={locale} />

			<div class="turnstile" bind:this={widget}></div>

			<div class="submit">
				<button class="btn btn-primary" type="submit" disabled={status === 'sending'}>
					{#if status === 'sending'}{m.form_sending()}{:else}{m.form_submit()}<Send size={18} class="flip-rtl" aria-hidden="true" />{/if}
				</button>
				<p class="privacy">
					{m.form_privacy()} <a href={pathFor('/privacy', locale)}>{m.footer_privacy()}</a>
				</p>
			</div>
		</form>
	{/if}
</section>

<style>
	.card {
		display: grid;
		gap: var(--space-4);
		padding: clamp(1.25rem, 0.5rem + 3vw, 2.5rem);
		background: var(--color-bg);
		border: 1px solid var(--card-border, var(--color-line));
		border-radius: var(--radius-lg);
		box-shadow: 0 10px 30px rgb(15 20 40 / 0.06);
	}
	h2 {
		font-size: var(--text-2xl);
		color: var(--color-heading);
	}
	.lede {
		color: var(--color-ink-muted);
	}
	form {
		display: grid;
		gap: var(--space-5);
		margin-block-start: var(--space-2);
	}
	.row {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
		gap: var(--space-5);
	}
	.field {
		display: grid;
		gap: var(--space-2);
		align-content: start;
		min-inline-size: 0;
		margin: 0;
		padding: 0;
		border: 0;
	}
	label,
	legend {
		font-size: var(--text-sm);
		font-weight: 600;
		color: var(--color-heading);
	}
	legend {
		padding: 0;
		margin-block-end: var(--space-2);
	}
	.optional {
		font-weight: 400;
		color: var(--color-ink-muted);
	}
	input:not([type='radio']),
	select,
	textarea {
		inline-size: 100%;
		padding: 0.75rem 0.9rem;
		border: 1px solid #c9ccd3;
		border-radius: 8px;
		background: #fff;
		color: var(--color-ink);
		font: inherit;
		font-size: 1rem;
	}
	/* Email and phone are typed left to right; keep them aligned with the page in Hebrew. */
	input[dir='ltr'] {
		text-align: start;
	}
	:global([dir='rtl']) input[dir='ltr'] {
		text-align: right;
	}
	textarea {
		resize: vertical;
		min-block-size: 8rem;
	}
	input:focus-visible,
	select:focus-visible,
	textarea:focus-visible {
		outline: 3px solid var(--color-focus, #2563eb);
		outline-offset: 1px;
		border-color: transparent;
	}
	[aria-invalid='true'] {
		border-color: #b42318 !important;
	}
	.choices {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-5);
		min-block-size: 2.9rem;
		align-items: center;
	}
	.choices label {
		display: inline-flex;
		gap: var(--space-2);
		align-items: center;
		font-weight: 400;
		color: var(--color-ink);
		font-size: 1rem;
		cursor: pointer;
	}
	.choices input {
		inline-size: 1.15rem;
		block-size: 1.15rem;
		accent-color: var(--btn-bg);
		margin: 0;
	}
	.hint {
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}
	.error {
		font-size: var(--text-sm);
		font-weight: 600;
		color: #b42318;
	}
	.form-error {
		padding: var(--space-3) var(--space-4);
		border-inline-start: 4px solid #b42318;
		border-radius: 6px;
		background: #fef3f2;
		color: #912018;
		font-weight: 600;
	}
	.trap {
		position: absolute;
		inline-size: 1px;
		block-size: 1px;
		overflow: hidden;
		clip-path: inset(50%);
		white-space: nowrap;
	}
	.turnstile:empty {
		display: none;
	}
	.submit {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-4);
		align-items: center;
	}
	.submit .btn {
		gap: var(--space-2);
	}
	.submit .btn:disabled {
		opacity: 0.7;
		cursor: progress;
	}
	.privacy {
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}
	.sent {
		display: grid;
		gap: var(--space-3);
		justify-items: start;
		padding-block: var(--space-4);
	}
	.sent :global(svg) {
		color: var(--color-proof);
	}
	.sent h2:focus {
		outline: none;
	}
</style>
