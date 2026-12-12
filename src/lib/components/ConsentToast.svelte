<script lang="ts">
	import { page } from '$app/state';
	import Button from './Button.svelte';
	import { getConsent, setConsent } from '$lib/analytics';

	/* A small corner prompt instead of a page-wide banner. Nothing is tracked
	   until "Allow" is pressed; ignoring it is the same as declining. */
	let visible = $state(false);

	$effect(() => {
		const prompt = () => (visible = getConsent() === null);
		const onHome = page.url.pathname === '/' && window.scrollY === 0;
		const timer = onHome ? undefined : setTimeout(prompt, 1200);
		if (onHome) window.addEventListener('scroll', prompt, { once: true });
		const reopen = () => (visible = true);
		window.addEventListener('ii:consent-open', reopen);
		return () => {
			clearTimeout(timer);
			window.removeEventListener('scroll', prompt);
			window.removeEventListener('ii:consent-open', reopen);
		};
	});

	function choose(choice: 'accepted' | 'declined') {
		setConsent(choice);
		visible = false;
	}
</script>

{#if visible}
	<div class="toast dark" role="region" aria-label="Analytics preference">
		<p>
			Allow analytics cookies to help us improve the site?
			<a href="/privacy">Privacy</a>
		</p>
		<div class="actions">
			<Button size="sm" variant="outline" onclick={() => choose('declined')}>No thanks</Button>
			<Button size="sm" variant="secondary" onclick={() => choose('accepted')}>Allow</Button>
		</div>
	</div>
{/if}

<style>
	.toast {
		position: fixed;
		left: 1rem;
		bottom: 1rem;
		z-index: 60;
		display: flex;
		align-items: center;
		gap: 0.9rem;
		max-width: min(29rem, calc(100vw - 2rem));
		padding: 0.75rem 0.75rem 0.75rem 1rem;
		background: var(--ink);
		color: var(--on-dark);
		border-radius: 16px;
		box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.35);
		font-family: var(--display);
		font-size: 0.85rem;
		animation: rise 0.5s var(--ease) both;
	}

	p {
		margin: 0;
		line-height: 1.35;
	}

	a {
		color: var(--on-dark-2);
	}

	.actions {
		display: flex;
		gap: 0.4rem;
		flex: none;
		padding-top: 3px;
	}

	@media (max-width: 520px) {
		.toast {
			right: auto;
			left: 0.75rem;
			bottom: 0.75rem;
			max-width: min(20rem, calc(100vw - 1.5rem));
			flex-direction: column;
			align-items: stretch;
			gap: 0.5rem;
		}

		.actions {
			justify-content: flex-end;
		}
	}

	@keyframes rise {
		from {
			opacity: 0;
			translate: 0 12px;
		}
	}
</style>
