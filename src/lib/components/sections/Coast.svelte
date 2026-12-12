<script lang="ts">
	let { night = $bindable(false), openAlbum }: { night: boolean; openAlbum: () => void } = $props();

	function hop(event: MouseEvent) {
		const sheep = event.currentTarget as HTMLButtonElement;
		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!still) {
			sheep.animate(
				[{ translate: '0 0' }, { translate: '0 -70%' }, { translate: '0 0' }],
				{ duration: 420, easing: 'ease-in-out' }
			);
		}
		sheep.querySelector('svg')?.animate(
			[{ opacity: 1 }, { opacity: 1, offset: 0.7 }, { opacity: 0 }],
			{ duration: 1100 }
		);
	}
</script>

<div class="scene" class:night>
	<button class="orb" aria-label={night ? 'Switch to daylight' : 'Switch to night'} onclick={() => (night = !night)}>
		<img src="/img/coast/{night ? 'moon' : 'sun'}.png" alt="" />
	</button>
	<div class="sky" aria-hidden="true">
		<img class="west" src="/img/coast/cloud-1.png" alt="" />
		<img class="east" src="/img/coast/cloud-2.png" alt="" />
		<img class="wisp" src="/img/coast/cloud-3.png" alt="" />
		<img class="low" src="/img/coast/cloud-2.png" alt="" />
		<div class="birds">
			<img src="/img/coast/gull.png" alt="" />
			<img src="/img/coast/gull.png" alt="" />
			<img src="/img/coast/gull.png" alt="" />
		</div>
	</div>
	<button class="balloon" aria-label="Open community photo album" aria-haspopup="dialog" onclick={openAlbum}>
		<img src="/img/coast/balloon.png" alt="" />
		<span>Photo album</span>
	</button>
	<div class="shore">
		<div class="land"></div>
		<div class="lights"></div>
		<div class="pole"></div>
		<div class="glints" aria-hidden="true">
			{#each [[39, 75], [53, 63], [61, 80], [45, 90], [57, 85], [46, 68]] as [x, y], i}
				<span style:left="{x}%" style:top="{y}%" style:animation-delay="{-0.67 * i}s"></span>
			{/each}
		</div>
		<img class="boat" src="/img/coast/boat.png" alt="" />
		<button class="beacon" aria-label="Night on the coast" aria-pressed={night} onclick={() => (night = !night)}>
			<span>{night ? 'Back to daylight' : 'Light up the coast'}</span>
		</button>
		{#each ['west', 'east', 'lamb'] as position}
			<button class="sheep {position}" onclick={hop} aria-label={position === 'lamb' ? 'Pet the lamb' : 'Pet the sheep'}>
				<svg aria-hidden="true" viewBox="0 0 11 9" fill="#fa4740">
					<path d="M1 0h3v1h1v1h1V1h1V0h3v1h1v4h-1v1H9v1H8v1H7v1H4V8H3V7H2V6H1V5H0V1h1z" />
				</svg>
			</button>
		{/each}
	</div>
</div>

<style>
	.scene, .sky, .shore, .land, .lights {
		position: absolute;
		inset: 0;
		pointer-events: none;
	}

	.scene {
		z-index: -1;
		image-rendering: pixelated;
	}

	.sky {
		transform: translate(calc((50% - var(--mx, 50%)) * 0.022), calc((50% - var(--my, 50%)) * 0.016));
		transition: transform 0.7s ease-out;
	}

	.sky > img, .birds {
		position: absolute;
		animation: drift 20s ease-in-out infinite alternate;
	}

	.sky .west {
		width: min(24%, 440px);
		top: 18%;
		left: -4%;
	}

	.sky .east {
		width: min(17%, 340px);
		top: 20%;
		right: -3%;
		animation-delay: -14s;
	}

	.wisp {
		width: 10%;
		top: 45%;
		left: 6%;
		animation-delay: -8s;
	}

	.low {
		width: 20%;
		top: 42%;
		right: -4%;
	}

	.birds {
		width: 8%;
		height: 8%;
		top: 36%;
		right: 13%;
		animation-duration: 9s;
	}

	.birds img {
		position: absolute;
		width: 23%;
	}

	.birds img:nth-child(2) {
		top: 29%;
		right: 34%;
		width: 32%;
	}

	.birds img:last-child {
		top: 3%;
		right: 0;
		width: 17%;
	}

	@keyframes drift {
		from { translate: -1.1vw; }
		to { translate: 1.1vw; }
	}

	/* All the sprites share the panorama's 576 × 154 pixel coordinate space. */
	.shore {
		top: auto;
		aspect-ratio: 576 / 154;
		max-height: 480px;
		width: 100%;
	}

	.land {
		background: url('/img/coast/atlantic.png') center / 100% 100%;
	}

	.pole {
		position: absolute;
		left: 91.8%;
		top: 9%;
		width: 0.48%;
		height: 40%;
		background: linear-gradient(to right, #ffe8ab 33%, #574533 33%);
	}

	.pole::before {
		content: '';
		position: absolute;
		width: 160%;
		left: -30%;
		top: -2%;
		aspect-ratio: 1;
		background: #6b4934;
	}

	.pole::after {
		content: '';
		position: absolute;
		left: 96%;
		width: 1300%;
		aspect-ratio: 36 / 25;
		background: url('/img/coast/flag.png') 0 0 / 800% 100%;
		animation: wave 1.2s steps(8) infinite;
	}

	@keyframes wave {
		to { background-position: 114.2857% 0; }
	}

	.boat {
		position: absolute;
		left: 45%;
		bottom: 23%;
		width: 4.3%;
		animation: sail 12s ease-in-out alternate infinite;
	}

	@keyframes sail {
		from { translate: -50% 0; }
		to { translate: 50% -5%; }
	}

	button {
		position: absolute;
		background: none;
		padding: 0;
		border: 0;
		pointer-events: auto;
		cursor: pointer;
	}

	.orb {
		top: 13.5%;
		right: 10%;
		width: clamp(72px, 7.8vw, 142px);
	}

	.orb img, .balloon img {
		width: 100%;
		transition: scale 0.4s var(--ease), rotate 0.4s var(--ease);
	}

	.orb:is(:hover, :focus-visible) img {
		scale: 1.12;
		rotate: 18deg;
	}

	.balloon {
		left: 13.6%;
		top: 28%;
		width: min(7.6vw, 8rem);
		animation: float 6s ease-in-out infinite alternate;
	}

	@keyframes float {
		from { translate: -6% 0; rotate: -3deg; }
		to { translate: 5% -10%; rotate: 3deg; }
	}

	.balloon:is(:hover, :focus-visible) {
		animation-play-state: paused;
	}

	.balloon:is(:hover, :focus-visible) img {
		scale: 1.08;
	}

	.glints span {
		position: absolute;
		width: 1%;
		aspect-ratio: 1;
		clip-path: polygon(40% 0, 60% 0, 60% 40%, 100% 40%, 100% 60%, 60% 60%, 60% 100%, 40% 100%, 40% 60%, 0 60%, 0 40%, 40% 40%);
		background: #fff;
		animation: glint 3.1s ease-in-out infinite;
	}

	@keyframes glint {
		0%, 45%, 100% { opacity: 0; scale: 0.5; }
		22% { opacity: 1; scale: 1.25; }
	}

	.beacon {
		bottom: 52%;
		left: 8.7%;
		height: 47%;
		width: 5.3%;
	}

	.beacon span, .balloon span {
		position: absolute;
		top: 10%;
		left: 95%;
		opacity: 0;
		border-radius: 8px;
		padding: 0.4rem 0.7rem;
		background: #0c2e25;
		color: white;
		font-size: 0.83rem;
		white-space: nowrap;
		font-weight: 700;
		transition: opacity 0.2s;
		pointer-events: none;
	}

	.balloon span {
		top: 106%;
		left: 50%;
		translate: -50%;
	}

	:is(.beacon, .balloon):is(:hover, :focus-visible) span {
		opacity: 1;
	}

	.beacon::before {
		content: '';
		position: absolute;
		width: 180%;
		aspect-ratio: 1;
		top: 17%;
		left: 50%;
		translate: -50% -50%;
		background: radial-gradient(#ffffab91, #ffdf5954 20%, transparent 65%);
		opacity: 0;
	}

	.beacon:is(:hover, :focus-visible)::before,
	.night .beacon::before {
		opacity: 1;
	}

	.sheep {
		width: 5%;
		aspect-ratio: 26 / 19;
		background: url('/img/coast/sheep.png') center / contain no-repeat;
	}

	.sheep::before {
		content: '';
		position: absolute;
		inset: -20%;
	}

	.sheep svg {
		position: absolute;
		width: 45%;
		bottom: 110%;
		left: 30%;
		opacity: 0;
	}

	.sheep.west {
		left: 8%;
		bottom: 18%;
	}

	.sheep.east {
		right: 8%;
		bottom: 14%;
		scale: -1 1;
	}

	.sheep.lamb {
		width: 3.55%;
		right: 15%;
		bottom: 19%;
	}

	.night .beacon::after {
		content: '';
		position: absolute;
		top: 17%;
		left: 50%;
		width: 320%;
		height: 32%;
		transform-origin: 0 50%;
		translate: 0 -50%;
		clip-path: polygon(0 46%, 100% 0, 100% 100%, 0 54%);
		background: linear-gradient(90deg, #fff8acb0, transparent);
		animation: sweep 6s ease-in-out infinite alternate;
		pointer-events: none;
	}

	@keyframes sweep {
		from { rotate: -17deg; }
		to { rotate: 18deg; }
	}

	.night .balloon img {
		filter: brightness(0.85) drop-shadow(0 0 12px #ffc76c33);
	}

	.night .sky::before {
		content: '';
		position: absolute;
		inset: 0;
		mask-image: radial-gradient(ellipse at 50% 43%, transparent 30%, #000 65%);
		background: url('/img/coast/stars.png') repeat;
		background-size: 640px;
	}

	.night .sky > img {
		opacity: 0.14;
	}

	.night .birds {
		display: none;
	}

	.night :is(.land, .sheep, .pole, .boat) {
		filter: brightness(0.5) saturate(0.72);
	}

	.night .lights {
		background: url('/img/coast/lights.png') center / 100% 100%;
		filter: drop-shadow(0 0 6px #ffe234);
	}

	@media (max-width: 900px) {
		.sky .west {
			left: -9%;
		}

		.sky .east {
			top: 21%;
			right: -5%;
		}

		.balloon {
			left: 9%;
			top: 29%;
		}

		.orb {
			top: 15%;
			right: 7%;
		}

		.sky .wisp {
			left: 3%;
			top: 50%;
		}

		.birds {
			right: 7%;
			top: 36%;
		}
	}

	@media (max-width: 680px) {
		.orb {
			right: 16%;
			top: 4.35rem;
			width: 3.65rem;
		}

		.balloon {
			left: 28%;
			top: auto;
			bottom: 37vw;
			width: clamp(38px, 10vw, 60px);
		}

		.balloon span {
			top: 32%;
			left: 110%;
			translate: none;
		}

		.shore {
			aspect-ratio: 340 / 154;
		}

		.land {
			background-image: url('/img/coast/bay.png');
		}

		.night .lights {
			background-image: url('/img/coast/bay-lights.png');
		}

		.pole {
			left: 87.6%;
			width: 0.75%;
		}

		.beacon {
			left: 12.4%;
			width: 10%;
		}

		.beacon span {
			top: 48%;
		}

		.boat {
			width: 6%;
			left: 47%;
		}

		.sheep {
			width: 8%;
		}

		.sheep.west {
			left: 12%;
		}

		.sheep.east {
			right: 12%;
		}

		.sheep.lamb {
			right: 23%;
			width: 6%;
		}

		.sky .west {
			top: 4.5rem;
			left: -8%;
			width: min(32%, 146px);
		}

		.sky .east {
			top: 5.3rem;
			right: 1%;
			width: min(23%, 104px);
		}

		.sky .wisp {
			top: auto;
			left: -4%;
			bottom: 31vw;
			width: 18%;
		}

		.sky .low {
			top: auto;
			bottom: 29vw;
			width: 23%;
		}

		.birds {
			top: auto;
			bottom: 26vw;
			right: 32%;
			width: 13%;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.sky {
			transform: none;
		}

		.scene *, .pole::after, .night .beacon::after {
			animation: none;
		}
	}
</style>
