<script lang="ts">
	import { page } from '$app/state';
	import Button from './Button.svelte';
	import { nav, links } from '$lib/data/site';

	let open = $state(false);
	$effect(() => {
		page.url.pathname;
		open = false;
	});
</script>

<header class="nav">
	<div class="wrap bar">
		<a class="brand" href="/">
			<enhanced:img src="$lib/assets/brand/mark.png?w=84;56;28" sizes="28px" alt="" />
			<span>Innovation Ireland</span>
		</a>

		<nav class="links" aria-label="Main">
			{#each nav as link (link.href)}
				<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="cta">
			<a class="donate" href={links.donate} target="_blank" rel="noreferrer">Donate</a>
			<Button href={links.join} size="sm">Join us</Button>
		</div>

		<button
			type="button"
			class="burger"
			aria-expanded={open}
			aria-controls="mobile-nav"
			aria-label={open ? 'Close menu' : 'Open menu'}
			onclick={() => (open = !open)}
		>
			<span></span>
			<span></span>
		</button>
	</div>

	<div id="mobile-nav" class="panel" class:open inert={!open}>
		<div class="wrap">
			{#each nav as link (link.href)}
				<a href={link.href} aria-current={page.url.pathname === link.href ? 'page' : undefined}>
					{link.label}
				</a>
			{/each}
			<a href={links.donate} target="_blank" rel="noreferrer">Donate</a>
			<div class="panel-cta"><Button href={links.join}>Join us</Button></div>
		</div>
	</div>
</header>

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto;
		z-index: 50;
		background: #fff;
		color: var(--ink);
		border-bottom: 1px solid var(--line);
	}

	.bar {
		display: flex;
		align-items: center;
		gap: 2rem;
		height: 68px;
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		font-weight: 800;
		font-size: 1.05rem;
		letter-spacing: -0.03em;
		text-decoration: none;
		white-space: nowrap;
	}

	.brand :global(img) {
		width: 28px;
		height: 28px;
		object-fit: contain;
		border-radius: 7px;
	}

	.links {
		display: flex;
		gap: 0.25rem;
		margin-left: auto;
	}

	.links a {
		padding: 0.45rem 0.75rem;
		font-size: 0.95rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--ink-2);
		transition: color 0.15s;
	}

	.links a:hover {
		color: var(--ink);
	}

	.links a[aria-current='page'] {
		color: var(--green-ink);
		font-weight: 600;
	}

	.cta {
		display: flex;
		align-items: center;
		gap: 1rem;
	}

	.donate {
		font-size: 0.95rem;
		font-weight: 500;
		text-decoration: none;
		color: var(--ink-2);
	}

	.donate:hover {
		color: var(--ink);
	}

	.burger {
		display: none;
		margin-left: auto;
		width: 44px;
		height: 44px;
		border: 0;
		background: none;
		cursor: pointer;
		position: relative;
	}

	.burger span {
		position: absolute;
		left: 12px;
		right: 12px;
		height: 1.5px;
		background: currentColor;
		transition:
			transform 0.3s var(--ease),
			top 0.3s var(--ease);
	}

	.burger span:first-child {
		top: 18px;
	}

	.burger span:last-child {
		top: 25px;
	}

	.burger[aria-expanded='true'] span:first-child {
		top: 21.5px;
		transform: rotate(45deg);
	}

	.burger[aria-expanded='true'] span:last-child {
		top: 21.5px;
		transform: rotate(-45deg);
	}

	.panel {
		display: none;
	}

	@media (max-width: 920px) {
		.links,
		.cta {
			display: none;
		}

		.burger {
			display: block;
		}

		.panel {
			display: grid;
			grid-template-rows: 0fr;
			background: #fff;
			color: var(--ink);
			transition: grid-template-rows 0.35s var(--ease);
		}

		.panel.open {
			grid-template-rows: 1fr;
			border-top: 1px solid var(--line);
		}

		.panel > .wrap {
			overflow: hidden;
		}

		.panel a:not(:global(.btn)) {
			display: block;
			padding: 0.9rem 0;
			border-bottom: 1px solid var(--line);
			font-size: 1.15rem;
			font-weight: 600;
			letter-spacing: -0.02em;
			text-decoration: none;
		}

		.panel-cta {
			padding: 1.25rem 0 1.5rem;
		}
	}
</style>
