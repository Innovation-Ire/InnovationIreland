<script lang="ts">
	import Arrow from '../Arrow.svelte';
	import Photo from '../Photo.svelte';
	import { photos } from '$lib/data/photos';
	import { tilt } from '$lib/motion';

	const prints = [
		{ photo: photos.teamAtLaptop, caption: 'It works!', angle: -5 },
		{ photo: photos.futurehackRoom, caption: 'Ideas at FutureHack', angle: 3 },
		{ photo: photos.stripeYoungScientist, caption: 'Stripe Young Scientist', angle: -2 },
		{ photo: photos.vexCompetition, caption: 'VEX Robotics', angle: 4 },
		{ photo: photos.futurehackGroup, caption: 'The FutureHack crew', angle: -3 },
		{ photo: photos.galwayOpeningDay, caption: 'Opening day in Galway', angle: 5 }
	];

	let viewer: HTMLDialogElement;
	let active = $state(0);
	let current = $derived(prints[active]);
	let startX = 0;

	export function open(index = 0) {
		active = index;
		viewer.showModal();
	}

	function turn(by: number) {
		active = (active + by + prints.length) % prints.length;
	}

	function onKey(event: KeyboardEvent) {
		if (!viewer.open) return;
		if (event.key === 'ArrowLeft') turn(-1);
		if (event.key === 'ArrowRight') turn(1);
	}

	function swipe(event: TouchEvent) {
		const dx = event.changedTouches[0].clientX - startX;
		if (Math.abs(dx) > 50) turn(dx > 0 ? -1 : 1);
	}
</script>

<svelte:window onkeydown={onKey} />

<section aria-label="Community photo album" class="prints">
	{#each prints as print, i (print.caption)}
		<button
			type="button"
			class="print"
			use:tilt={12}
			aria-haspopup="dialog"
			aria-label="View photo: {print.caption}"
			style:--angle="{print.angle}deg"
			onclick={() => open(i)}
		>
			<Photo photo={print.photo} sizes="(max-width: 760px) 60vw, 20vw" />
			<span>{print.caption}</span>
		</button>
	{/each}
</section>

<dialog
	bind:this={viewer}
	aria-label="Community photos"
	ontouchstart={(event) => (startX = event.touches[0].clientX)}
	ontouchend={swipe}
	onpointerdown={(event) => {
		if (event.target === viewer) viewer.close();
	}}
>
	<div class="sheet">
		<button type="button" class="close" aria-label="Close album" onclick={() => viewer.close()}>
			<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
				<path d="M4 4l12 12m0-12L4 16" />
			</svg>
		</button>
		<div class="full">
			{#key active}
				<Photo photo={current.photo} sizes="(max-width: 960px) 95vw, 900px" />
			{/key}
		</div>
		<div class="controls">
			<button type="button" class="prev" aria-label="Previous photo" onclick={() => turn(-1)}><Arrow /></button>
			<p aria-live="polite" aria-atomic="true">
				{current.caption}
				<span>{active + 1} / {prints.length}</span>
			</p>
			<button type="button" aria-label="Next photo" onclick={() => turn(1)}><Arrow /></button>
		</div>
	</div>
</dialog>

<style>
	.prints {
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 3rem 0 3.5rem;
		overflow: clip;
	}

	button {
		background: white;
		border: none;
		cursor: pointer;
		padding: 0;
	}

	.print {
		position: relative;
		flex: 0 0 min(19vw, 24rem);
		padding: clamp(0.45rem, 0.66vw, 0.9rem);
		rotate: var(--angle);
		border-radius: 4px;
		box-shadow: 0 6px 20px #0b332927, 0 0 0 1px #09271e15;
		transition: rotate 0.35s var(--ease), transform 0.35s var(--ease);
		cursor: zoom-in;
	}

	.print + .print {
		margin-left: min(-1.8vw, -0.5rem);
	}

	.print:nth-child(odd) {
		top: -0.5rem;
	}

	.print:is(:hover, :focus-visible) {
		z-index: 1;
		rotate: 0deg;
		transform: perspective(700px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg)) translateY(-0.7rem) scale(1.07);
	}

	.print :global(img) {
		width: 100%;
		aspect-ratio: 4 / 3;
		object-fit: cover;
	}

	.print span {
		display: block;
		margin-top: 0.55rem;
		font-size: clamp(0.72rem, 1.05vw, 1rem);
		font-weight: 650;
		letter-spacing: -0.025em;
	}

	:global(html:has(dialog[open])) {
		overflow: hidden;
	}

	dialog {
		border: 0;
		padding: 0;
		border-radius: 12px;
		color: var(--ink);
		max-width: 94vw;
		max-height: 94dvh;
	}

	dialog::backdrop {
		background: #041b19de;
	}

	.sheet {
		padding: clamp(0.5rem, 1.4vw, 1rem);
	}

	dialog button {
		display: grid;
		place-items: center;
		width: 44px;
		height: 44px;
		border-radius: 50%;
		background: #e7f6ec;
	}

	dialog button:hover {
		color: white;
		background: var(--green);
	}

	.close {
		position: absolute;
		z-index: 1;
		right: 1.35rem;
		top: 1.35rem;
		background: #fff;
		box-shadow: 0 2px 8px #0002;
	}

	.full {
		touch-action: pan-y pinch-zoom;
	}

	.full :global(img) {
		width: min(88vw, 56rem);
		height: min(66vw, 68dvh, 42rem);
		object-fit: contain;
		background: #f1f5f3;
	}

	.controls {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0.9rem 0.5rem 0;
		gap: 0.6rem;
	}

	.prev :global(svg) {
		rotate: 180deg;
	}

	p {
		text-align: center;
		font-size: clamp(1rem, 2.5vw, 1.3rem);
		font-weight: 750;
		letter-spacing: -0.035em;
		line-height: 1.25;
		margin: 0;
	}

	p span {
		display: block;
		letter-spacing: 0.02em;
		font-size: 0.82rem;
		color: var(--ink-2);
		margin-top: 0.25rem;
	}

	@media (max-width: 760px) {
		.prints {
			overflow-x: auto;
			scroll-snap-type: x proximity;
			justify-content: start;
			padding: 2rem 1.25rem 2.75rem;
			scroll-padding: 1.25rem;
		}

		.print {
			flex-basis: min(56vw, 15rem);
			scroll-snap-align: start;
		}
	}
</style>
