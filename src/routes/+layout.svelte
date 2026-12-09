<script lang="ts">
	import { page } from '$app/state';
	import { afterNavigate } from '$app/navigation';
	import '../app.css';
	import Nav from '$lib/components/Nav.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import ConsentToast from '$lib/components/ConsentToast.svelte';
	import { trackPageviewIfConsented } from '$lib/analytics';

	let { children } = $props();

	// fires on the initial load too, so this alone covers every pageview,
	// and does nothing at all until the visitor has allowed analytics
	afterNavigate(() => {
		trackPageviewIfConsented(page.url.href);
	});
</script>

<a class="skip" href="#main">Skip to content</a>
<Nav />
<main id="main">
	{@render children()}
</main>
<Footer />
<ConsentToast />

<style>
	.skip {
		position: absolute;
		left: -9999px;
		top: 0;
		z-index: 100;
		background: var(--ink);
		color: #fff;
		padding: 0.7rem 1rem;
		border-radius: 8px;
		font-size: 0.85rem;
	}

	.skip:focus {
		left: 0.75rem;
		top: 0.75rem;
	}
</style>
