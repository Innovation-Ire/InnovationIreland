<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import PageHero from '$lib/components/PageHero.svelte';
	import Button from '$lib/components/Button.svelte';
	import { communities } from '$lib/data/communities';
	import { links } from '$lib/data/site';

	let { form } = $props();

	let sending = $state(false);
	let age = $state('');

	const values = $derived(form && 'values' in form ? form.values : undefined);
	const errors = $derived(form && 'errors' in form ? (form.errors as Record<string, string>) : {});
	const done = $derived(form && 'sent' in form ? form : undefined);
	const preselect = $derived(values?.community ?? page.url.searchParams.get('community') ?? '');
	const under16 = $derived(Number(age || values?.age) > 0 && Number(age || values?.age) < 16);
</script>

<svelte:head>
	<title>Join a community - Innovation Ireland</title>
	<meta
		name="description"
		content="Join an Innovation Ireland community near you. Free, run by young people, no experience needed."
	/>
</svelte:head>

<PageHero
	title="Join a community."
	lede="Free to join and run by young people. No experience needed. Fill in the form and the team will reply by email."
/>

<section class="section">
	<div class="wrap grid">
		<div class="panel">
			{#if done?.sent}
				<div class="result" role="status">
					<h2>Thanks{done.name ? `, ${done.name}` : ''}.</h2>
					<p>
						We've received your sign-up. The team will email you soon.
					</p>
					<Button href="/events" variant="outline">See what's on</Button>
				</div>
			{:else if done && done.fallback}
				<div class="result" role="status">
					<h2>Send your details by email.</h2>
					<p>
						Open the prefilled email, check your details and press send.
					</p>
					<Button href={done.fallback}>Open email</Button>
					<p class="small">
						Nothing opened? Email <a href={links.contact}>{links.contactEmail}</a> and tell us your
						name, age and where you're based.
					</p>
				</div>
			{:else}
				<form
					method="POST"
					novalidate
					use:enhance={() => {
						sending = true;
						return async ({ update }) => {
							await update({ reset: false });
							sending = false;
							// the form is swapped for a message (or shows errors); bring it into view
							document.querySelector('.result, [aria-invalid="true"]')?.scrollIntoView({ block: 'center' });
						};
					}}
				>
					<div class="row two">
						<label class="field">
							<span>First name</span>
							<input name="name" autocomplete="given-name" maxlength="80" required value={values?.name ?? ''} aria-invalid={!!errors.name} />
							{#if errors.name}<small class="err">{errors.name}</small>{/if}
						</label>
						<label class="field">
							<span>Age</span>
							<input
								name="age"
								type="number"
								inputmode="numeric"
								min="10"
								max="25"
								required
								value={values?.age ?? ''}
								oninput={(e) => (age = e.currentTarget.value)}
								aria-invalid={!!errors.age}
							/>
							{#if errors.age}<small class="err">{errors.age}</small>{/if}
						</label>
					</div>

					<label class="field">
						<span>Email</span>
						<input name="email" type="email" autocomplete="email" maxlength="160" required value={values?.email ?? ''} aria-invalid={!!errors.email} />
						{#if errors.email}<small class="err">{errors.email}</small>{/if}
					</label>

					<div class="row two">
						<label class="field">
							<span>Where are you based?</span>
							<input name="location" placeholder="Town or county" maxlength="80" required value={values?.location ?? ''} aria-invalid={!!errors.location} />
							{#if errors.location}<small class="err">{errors.location}</small>{/if}
						</label>
						<label class="field">
							<span>Which community?</span>
							<span class="select-control">
							<select name="community" required aria-invalid={!!errors.community}>
								<option value="" disabled selected={!preselect}>Pick one</option>
								{#each communities as c (c.id)}
									<option value={c.id} selected={preselect === c.id}>{c.name}, {c.county}</option>
								{/each}
								<option value="none" selected={preselect === 'none'}>None near me yet</option>
							</select>
								<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m5 7.5 5 5 5-5" /></svg>
							</span>
							{#if errors.community}<small class="err">{errors.community}</small>{/if}
						</label>
					</div>

					<label class="field">
						<span>School <span class="opt">optional</span></span>
						<input name="school" autocomplete="organization" maxlength="120" value={values?.school ?? ''} />
					</label>

					<label class="field">
						<span>What would you like to build? <span class="opt">optional</span></span>
						<textarea name="message" rows="4" maxlength="1500" aria-invalid={!!errors.message} placeholder="Robots, apps, games, no idea yet...">{values?.message ?? ''}</textarea>
						{#if errors.message}<small class="err">{errors.message}</small>{/if}
					</label>

					{#if under16 || errors.guardian}
						<label class="check">
							<input type="checkbox" name="guardian" checked={values?.guardian ?? false} />
							<span>I'm under 16 and a parent or guardian knows I'm signing up.</span>
						</label>
						{#if errors.guardian}<small class="err">{errors.guardian}</small>{/if}
					{/if}

					<!-- honeypot: hidden from people, tempting for bots -->
					<div class="hp" aria-hidden="true">
						<label>Website <input name="website" tabindex="-1" autocomplete="off" /></label>
					</div>

					<div class="submit">
						<Button type="submit" size="lg" disabled={sending}>{sending ? 'Sending...' : 'Join'}</Button>
						<p class="small">
							We only use this to get in touch about Innovation Ireland. <a href="/privacy">Privacy</a>
						</p>
					</div>
				</form>
			{/if}
		</div>

		<aside class="side">
			<h2>What happens next</h2>
			<ol>
				<li><strong>The team reads your sign-up.</strong></li>
				<li><strong>We email you</strong> with meeting details.</li>
				<li><strong>Come along.</strong> Bring a laptop if you have one.</li>
			</ol>
			<div class="start">
				<h3>Nothing near you?</h3>
				<p>Get in touch about starting a group in your town.</p>
				<Button href={links.startCommunity} variant="outline">Start a community</Button>
			</div>
		</aside>
	</div>
</section>

<style>
	.grid {
		display: grid;
		grid-template-columns: minmax(0, 1.5fr) minmax(0, 1fr);
		gap: clamp(2rem, 6vw, 5rem);
		align-items: start;
	}

	form {
		display: grid;
		gap: 1.25rem;
	}

	.row.two {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
		gap: 1.25rem;
	}

	.field {
		display: grid;
		gap: 0.4rem;
	}

	.field > span:not(.select-control) {
		font-weight: 700;
		font-size: 0.95rem;
	}

	.opt {
		font-weight: 500;
		color: var(--ink-3);
		margin-left: 0.25rem;
	}

	input:not([type='checkbox']),
	select,
	textarea {
		width: 100%;
		min-width: 0;
		min-height: 48px;
		padding: 0.75rem 1rem;
		border: 1.5px solid var(--ink-2);
		border-bottom-width: 3px;
		border-radius: var(--radius);
		background: var(--surface);
		font: inherit;
		color: var(--ink);
		caret-color: var(--green-ink);
		color-scheme: light;
		transition: border-color 0.15s, background-color 0.15s;
	}

	input::placeholder,
	textarea::placeholder {
		color: var(--ink-3);
		opacity: 1;
	}

	input:not([type='checkbox']):hover,
	select:hover,
	textarea:hover {
		background: var(--bg);
		border-color: var(--ink);
	}

	textarea {
		resize: vertical;
		min-height: 144px;
		line-height: 1.6;
	}

	input:focus,
	select:focus,
	textarea:focus {
		outline: 2px solid var(--green-ink);
		outline-offset: 3px;
		border-color: var(--green-ink);
		background: var(--bg);
	}

	.select-control {
		position: relative;
		min-width: 0;
	}

	select {
		appearance: none;
		padding-right: 3rem;
		cursor: pointer;
	}

	select:invalid {
		color: var(--ink-2);
	}

	.select-control svg {
		position: absolute;
		top: 50%;
		right: 1rem;
		width: 20px;
		height: 20px;
		margin-top: -10px;
		stroke: var(--green-ink);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
		pointer-events: none;
	}

	@supports (appearance: base-select) {
		select,
		select::picker(select) {
			appearance: base-select;
		}

		select::picker-icon {
			display: none;
		}

		select::picker(select) {
			margin-top: 8px;
			padding: 4px;
			border: 1.5px solid var(--ink);
			border-bottom-width: 3px;
			border-radius: var(--radius);
			background: var(--bg);
			color: var(--ink);
			font: inherit;
		}

		option {
			min-height: 44px;
			padding: 0.75rem;
			border-radius: 4px;
			cursor: pointer;
		}

		option:disabled {
			display: none;
		}

		option:hover,
		option:focus {
			background: var(--surface);
			outline: none;
		}

		option:checked {
			background: var(--green-deep);
			color: #fff;
		}
	}

	[aria-invalid='true'],
	[aria-invalid='true']:hover,
	[aria-invalid='true']:focus {
		border-color: #b53a1f;
		outline-color: #b53a1f;
	}

	.err {
		color: #b53a1f;
		font-size: 0.875rem;
		font-weight: 600;
	}

	.check {
		display: flex;
		gap: 0.65rem;
		align-items: flex-start;
		font-weight: 600;
		font-size: 0.95rem;
	}

	.check input {
		width: 1.15rem;
		height: 1.15rem;
		margin-top: 0.15rem;
		accent-color: var(--green);
	}

	.hp {
		position: absolute;
		left: -9999px;
		width: 1px;
		height: 1px;
		overflow: hidden;
	}

	.submit {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.75rem 1.25rem;
		margin-top: 0.5rem;
	}

	.small {
		margin: 0;
		font-size: 0.875rem;
		color: var(--ink-3);
	}

	.small a {
		color: var(--green-ink);
		font-weight: 600;
	}

	.result {
		padding: 2rem;
		border: 1.5px solid var(--line);
		border-radius: 16px;
	}

	.result h2 {
		margin-bottom: 1rem;
	}

	.result p {
		color: var(--ink-2);
		max-width: 46ch;
	}

	.result .small {
		margin-top: 1.25rem;
	}

	.side h2 {
		font-size: var(--fs-h3);
		margin-bottom: 1.25rem;
	}

	.side ol {
		display: grid;
		gap: 1rem;
		counter-reset: step;
	}

	.side li {
		position: relative;
		padding-left: 2.6rem;
		color: var(--ink-2);
		counter-increment: step;
	}

	.side li::before {
		content: counter(step);
		position: absolute;
		left: 0;
		top: -0.1rem;
		display: grid;
		place-items: center;
		width: 1.8rem;
		height: 1.8rem;
		border-radius: 8px;
		background: var(--green);
		color: #fff;
		font-weight: 800;
		font-size: 0.9rem;
	}

	.side strong {
		color: var(--ink);
	}

	.start {
		margin-top: 2.5rem;
		padding: 1.5rem;
		border: 1.5px dashed #bfc5c0;
		border-radius: 16px;
	}

	.start h3 {
		margin-bottom: 0.5rem;
	}

	.start p {
		color: var(--ink-2);
		font-size: 0.95rem;
	}

	@media (max-width: 860px) {
		.grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 520px) {
		.row.two {
			grid-template-columns: 1fr;
		}

		.submit :global(.btn) {
			width: 100%;
		}
	}
</style>
