<script lang="ts">
	import { onMount } from 'svelte';
	import { links } from '$lib/data/site';
	import { grid, dots } from '$lib/data/ireland-dots';
	import { communities, origin } from '$lib/data/communities';

	let {
		/* light: green pixels for white backgrounds. dark: white pixels for the green hero */
		tone = 'dark',
		/* mini: small static locator with one community highlighted, no labels */
		mini = false,
		highlight = $bindable(null),
		linked = false,
		class: className = ''
	}: {
		tone?: 'dark' | 'light';
		mini?: boolean;
		highlight?: string | null;
		linked?: boolean;
		class?: string;
	} = $props();

	let box: HTMLDivElement;
	let canvas: HTMLCanvasElement;
	let frame = $state({ cell: 0, x0: 0, y0: 0 });

	const toGrid = (lat: number, lon: number): [number, number] => [
		Math.round(((lon - grid.minLon) * grid.cosLat) / grid.step),
		Math.round((grid.maxLat - lat) / grid.step)
	];

	type Pin = { id: string; name: string; q: number; r: number; origin: boolean; side: 1 | -1 };
	const pins: Pin[] = [
		...communities.map((c) => {
			const [q, r] = toGrid(c.lat, c.lon);
			return { id: c.id, name: c.name, q, r, origin: false, side: 1 as const };
		}),
		(() => {
			const [q, r] = toGrid(origin.lat, origin.lon);
			return { id: 'origin', name: origin.name, q, r, origin: true, side: -1 as const };
		})()
	];

	const description = $derived(
		mini
			? `Map of Ireland marking ${pins.find((p) => p.id === highlight)?.name ?? 'a community'}.`
			: `Map of Ireland showing Innovation Ireland communities in ${communities
					.map((c) => c.name)
					.join(', ')}, and ${origin.name}, where it started.`
	);

	/* stable per-cell noise, so the shading texture is the same on every load */
	const hash = (q: number, r: number) => {
		const s = Math.sin(q * 127.1 + r * 311.7) * 43758.5453;
		return s - Math.floor(s);
	};

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		const light = tone === 'light';
		const raw = dots.split(' ').map((s) => s.split(',').map(Number) as [number, number]);
		/* mini maps use every other cell so the pixels stay legible when small */
		const pts = mini ? raw.filter(([q, r]) => q % 2 === 0 && r % 2 === 0) : raw;
		const n = pts.length;
		const shade = Float32Array.from(pts, ([q, r]) => {
			const h = hash(q, r);
			return h < 0.07 ? 0.35 : h < 0.2 ? 0.62 : 1;
		});
		/* per-cell "heat" from the cursor, on a damped spring so it glows and fades naturally */
		const heat = new Float32Array(n);
		const vel = new Float32Array(n);

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		const rgb = light ? '22, 155, 98' : '255, 255, 255';
		const hot = light ? [255, 136, 62] : [255, 210, 63];
		const base = light ? [22, 155, 98] : [255, 255, 255];

		let w = 0;
		let h = 0;
		let dpr = 1;
		let raf = 0;
		let mx = 0;
		let my = 0;
		let cx = 0;
		let cy = 0;
		let inside = false;
		let strength = 0;
		let intro = reduce || mini ? 1 : 0;

		function layout() {
			const cell = Math.floor(Math.min(w / (grid.cols + 2), h / (grid.rows + 2)) * 4) / 4;
			return {
				cell,
				x0: Math.round((w - grid.cols * cell) / 2),
				y0: Math.round((h - grid.rows * cell) / 2)
			};
		}

		function resize() {
			const r = box.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = r.width;
			h = r.height;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			if (linked) frame = layout();
			draw();
			kick();
		}

		function step() {
			strength += ((inside ? 1 : 0) - strength) * 0.1;
			cx += (mx - cx) * 0.22;
			cy += (my - cy) * 0.22;
			if (intro < 1) intro = Math.min(1, intro + 0.025);

			const { cell, x0, y0 } = layout();
			const reach = cell * 6;
			let energy = Math.abs((inside ? 1 : 0) - strength) + (intro < 1 ? 1 : 0);

			for (let i = 0; i < n; i++) {
				const dx = x0 + pts[i][0] * cell - cx;
				const dy = y0 + pts[i][1] * cell - cy;
				const target = strength * Math.exp(-(dx * dx + dy * dy) / (reach * reach));
				vel[i] = (vel[i] + (target - heat[i]) * 0.14) * 0.74;
				heat[i] += vel[i];
				energy += Math.abs(vel[i]);
			}
			return energy;
		}

		function draw() {
			if (!ctx || w === 0) return;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);

			const { cell, x0, y0 } = layout();
			const size = cell * (mini ? 0.78 : 0.72);
			/* the island scans in from the top on first paint */
			const edge = intro * (grid.rows + 12);

			for (let i = 0; i < n; i++) {
				const [q, r] = pts[i];
				const reveal = Math.min(1, Math.max(0, (edge - r - hash(r, q) * 10) / 3));
				if (reveal <= 0) continue;
				const t = Math.min(1, Math.max(0, heat[i]));
				const s = size * (1 + t * 0.28) * reveal;
				if (t > 0.04) {
					const c = base.map((b, k) => Math.round(b + (hot[k] - b) * t));
					ctx.fillStyle = `rgb(${c[0]}, ${c[1]}, ${c[2]})`;
				} else {
					ctx.fillStyle = `rgba(${rgb}, ${shade[i] * (light ? 0.75 : 0.92)})`;
				}
				ctx.fillRect(x0 + q * cell - s / 2, y0 + r * cell - s / 2, s, s);
			}

			if (linked) return;

			const font = Math.round(Math.max(12, Math.min(15, cell * 1.35)));
			ctx.font = `700 ${font}px "Schibsted Grotesk", system-ui, sans-serif`;
			ctx.textBaseline = 'middle';

			for (const pin of pins) {
				if (mini && pin.id !== highlight) continue;
				if (!mini && intro < 0.9) continue;
				const x = x0 + pin.q * cell;
				const y = y0 + pin.r * cell;
				const s = mini ? Math.max(7, cell * 2.6) : cell * 1.9;

				ctx.fillStyle = pin.origin ? '#ffd23f' : '#ff883e';
				ctx.fillRect(x - s / 2, y - s / 2, s, s);
				if (mini) continue;

				const pad = 6;
				const tw = ctx.measureText(pin.name).width;
				const bw = tw + pad * 2;
				const bh = font + 10;
				const bx = pin.side === 1 ? x + s / 2 + 4 : x - s / 2 - 4 - bw;
				ctx.fillStyle = light ? '#111311' : '#0b5e3a';
				ctx.fillRect(bx, y - bh / 2, bw, bh);
				ctx.fillStyle = '#ffffff';
				ctx.textAlign = 'left';
				ctx.fillText(pin.name, bx + pad, y + 0.5);
			}
		}

		function loop() {
			const energy = step();
			draw();
			raf = energy > 0.01 ? requestAnimationFrame(loop) : 0;
		}

		function kick() {
			// A zero-radius first frame would leave NaNs in the spring velocities.
			if (!raf && layout().cell > 0) raf = requestAnimationFrame(loop);
		}

		function point(e: PointerEvent) {
			const r = canvas.getBoundingClientRect();
			const was = inside;
			mx = e.clientX - r.left;
			my = e.clientY - r.top;
			inside = mx > -40 && my > -40 && mx < r.width + 40 && my < r.height + 40;
			if (inside && !was) {
				cx = mx;
				cy = my;
			}
			if (inside || was) kick();
		}

		function release() {
			inside = false;
			kick();
		}

		/* touch: let the glow fade once the finger lifts */
		function lift(e: PointerEvent) {
			if (e.pointerType !== 'mouse') release();
		}

		const ro = new ResizeObserver(resize);
		ro.observe(box);
		document.fonts?.ready.then(resize);

		/* browsers can throw away a canvas's pixels (backgrounded tab, GPU reset); paint it again */
		const repaint = () => {
			if (document.visibilityState === 'visible') resize();
		};
		canvas.addEventListener('contextrestored', repaint);
		document.addEventListener('visibilitychange', repaint);

		if (!reduce && !mini) {
			window.addEventListener('pointermove', point, { passive: true });
			window.addEventListener('pointerdown', point, { passive: true });
			window.addEventListener('pointerup', lift);
			window.addEventListener('pointercancel', release);
			document.documentElement.addEventListener('pointerleave', release);
		}

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			canvas.removeEventListener('contextrestored', repaint);
			document.removeEventListener('visibilitychange', repaint);
			window.removeEventListener('pointermove', point);
			window.removeEventListener('pointerdown', point);
			window.removeEventListener('pointerup', lift);
			window.removeEventListener('pointercancel', release);
			document.documentElement.removeEventListener('pointerleave', release);
		};
	});
</script>

<div class="map {className}" class:mini bind:this={box} role={linked ? 'group' : 'img'} aria-label={description}>
	<canvas bind:this={canvas}></canvas>
	{#if linked && frame.cell}
		{#each pins as pin (pin.id)}
			<a
				class="pin"
				class:left={pin.origin || pin.id === 'ennis'}
				class:origin={pin.origin}
				class:galway={pin.id === 'galway-city'}
				class:active={pin.id === highlight}
				href={pin.origin ? '/about' : `${links.join}?community=${pin.id}`}
				aria-label={pin.origin ? 'How we started in Headford' : `Join ${pin.name}`}
				style:left="{frame.x0 + pin.q * frame.cell}px"
				style:top="{frame.y0 + pin.r * frame.cell}px"
				onpointerenter={() => (highlight = pin.id)}
				onpointerleave={() => (highlight = null)}
				onfocus={() => (highlight = pin.id)}
				onblur={() => (highlight = null)}
			>
				<span>{pin.name}{#if pin.origin}<small>Our story</small>{/if}</span>
			</a>
		{/each}
	{/if}
</div>

<style>
	.map {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 320px;
	}

	.pin {
		position: absolute;
		display: flex;
		align-items: center;
		gap: 4px;
		translate: -7px -50%;
		text-decoration: none;
		font-size: clamp(0.7rem, 1.1vw, 0.95rem);
		white-space: nowrap;
		font-weight: 750;
	}

	.left {
		translate: calc(-100% + 7px) -50%;
		flex-direction: row-reverse;
	}

	.pin::before {
		content: '';
		width: 14px;
		height: 14px;
		background: #ff752c;
		box-shadow: 0 0 0 2px #fff;
	}

	.origin::before {
		background: #ffcf29;
	}

	.pin span {
		color: #fff;
		background: #093529;
		border-radius: 6px;
		padding: 0.3em 0.65em;
		box-shadow: 0 2px #06271e;
		transition: transform 0.25s var(--ease);
	}

	.origin span {
		background: #fff9dd;
		color: #093529;
		text-align: center;
		border: 1px solid #193829;
	}

	small {
		display: block;
		font-weight: 550;
		line-height: 1.1;
	}

	@media (max-width: 370px) {
		.galway span {
			position: relative;
			bottom: 8px;
		}
	}

	.active {
		z-index: 1;
	}

	.active span {
		transform: translateY(-3px) rotate(-3deg);
		background: #ffdb56;
		color: #112820;
	}

	.active::before {
		box-shadow: 0 0 0 3px white, 0 0 0 8px #ff752c55;
	}

	.mini {
		min-height: 0;
	}

	canvas {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
	}
</style>
