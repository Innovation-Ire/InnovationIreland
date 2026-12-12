<script lang="ts">
	import { partners } from '$lib/data/partners';
</script>

<section class="supporters wrap" aria-label="Supporters">
	<a class="label" href="/partners">Supported by</a>
	<ul>
		{#each partners as partner (partner.name)}
			<li>
				<a href={partner.href ?? '/partners'}>
					{#if partner.logo}
						<img src={partner.logo} alt={partner.name} />
					{:else}
						{partner.name}
					{/if}
				</a>
			</li>
		{/each}
	</ul>
</section>

<style>
	.supporters, ul, li, li a {
		display: flex;
		align-items: center;
		justify-content: space-between;
	}

	.supporters {
		padding-block: 2rem;
		gap: 3vw;
	}

	.label {
		font-weight: 750;
		font-size: 0.76rem;
		color: #53625c;
		letter-spacing: 0.12em;
		text-decoration: none;
		text-transform: uppercase;
		white-space: nowrap;
	}

	ul {
		width: 100%;
		gap: 2vw;
	}

	img {
		max-width: min(9vw, 128px);
		height: 3.4rem;
		object-fit: contain;
		filter: grayscale(1);
		opacity: 0.73;
		transition: opacity 0.2s, filter 0.2s;
	}

	img[src$='patch.png'] {
		filter: invert(1);
		max-width: min(8vw, 100px);
	}

	img[src$='portershed.webp'] {
		max-width: min(11vw, 158px);
		height: auto;
		margin-block: -1rem;
	}

	img[src$='ideaslab.jpg'] {
		height: 2.7rem;
	}

	img[src$='ise.jpg'] {
		height: 5.5rem;
		margin-block: -1.2rem;
	}

	a:is(:hover, :focus-visible) img {
		opacity: 1;
		filter: none;
	}

	@media (max-width: 950px) {
		.supporters {
			flex-direction: column;
			gap: 1.5rem;
		}
	}

	@media (max-width: 720px) {
		ul {
			display: grid;
			grid-template-columns: repeat(4, 1fr);
			gap: 1.2rem 0.9rem;
		}

		li {
			min-width: 0;
			justify-content: center;
		}

		img, img[src$='patch.png'], img[src$='portershed.webp'] {
			max-width: min(20vw, 100px);
			height: 2.5rem;
			margin: 0;
		}

		img[src$='ise.jpg'] {
			height: 4.25rem;
		}
	}
</style>
