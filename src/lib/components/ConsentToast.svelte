<script lang="ts">
	import Button from './Button.svelte';
	import { getConsent, setConsent } from '$lib/analytics';

	/* A small corner prompt instead of a page-wide banner. Nothing is tracked
	   until "Allow" is pressed; ignoring it is the same as declining. */
	let visible = $state(false);

	$effect(() => {
		const timer = setTimeout(() => (visible = getConsent() === null), 1200);
		const reopen = () => (visible = true);
		window.addEventListener('ii:consent-open', reopen);
		return () => {
			clearTimeout(timer);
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
			<strong>Can we track cookies?</strong>
			It helps us figure out which pages people read and which ones we wrote at 2am.
			<a href="/privacy">Details</a>
		</p>
		<div class="actions">
			<Button size="sm" variant="outline" onclick={() => choose('declined')}>No thanks</Button>
			<Button size="sm" variant="secondary" onclick={() => choose('accepted')}>Sure</Button>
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
		max-width: min(34rem, calc(100vw - 2rem));
		padding: 0.75rem 0.75rem 0.75rem 1rem;
		background: var(--ink);
		color: var(--on-dark);
		border-radius: 16px;
		box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.35);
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
			right: 0.75rem;
			left: 0.75rem;
			bottom: 0.75rem;
			max-width: none;
			flex-direction: column;
			align-items: stretch;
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
