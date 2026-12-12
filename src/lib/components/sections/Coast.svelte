<script lang="ts">
	let { night = $bindable(false) }: { night: boolean } = $props();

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
	<div class="shore">
		<div class="land"></div>
		<div class="lights"></div>
		<div class="pole"></div>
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
		top: 15%;
		right: 0;
		animation-delay: -14s;
	}

	.wisp {
		width: 10%;
		top: 42%;
		left: 13%;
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

	.beacon {
		bottom: 52%;
		left: 8.7%;
		height: 47%;
		width: 5.3%;
	}

	.beacon span {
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

	.beacon:is(:hover, :focus-visible) span {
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
			top: 12%;
			right: -3%;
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
			top: 10%;
			left: -8%;
			width: min(32%, 146px);
		}

		.sky .east {
			top: 10%;
			width: min(24%, 122px);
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
		.scene *, .pole::after {
			animation: none;
		}
	}
</style>
