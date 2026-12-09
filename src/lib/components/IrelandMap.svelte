<script lang="ts">
	import { onMount } from 'svelte';
	import { grid, dots } from '$lib/data/ireland-dots';
	import { communities, origin } from '$lib/data/communities';

	let {
		/* mini: small static locator with one community highlighted, no labels */
		mini = false,
		highlight = null,
		class: className = ''
	}: {
		mini?: boolean;
		highlight?: string | null;
		class?: string;
	} = $props();

	let box: HTMLDivElement;
	let canvas: HTMLCanvasElement;

	const toGrid = (lat: number, lon: number): [number, number] => [
		((lon - grid.minLon) * grid.cosLat) / grid.step,
		(grid.maxLat - lat) / grid.step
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

	onMount(() => {
		const ctx = canvas.getContext('2d');
		if (!ctx) return;

		/* mini maps use every other dot so they stay legible when small */
		const raw = dots.split(' ').map((s) => s.split(',').map(Number) as [number, number]);
		const pts = mini ? raw.filter(([q, r]) => q % 2 === 0 && r % 2 === 0) : raw;
		const n = pts.length;
		/* per-dot spring state: offset, velocity and scale */
		const ox = new Float32Array(n);
		const oy = new Float32Array(n);
		const vx = new Float32Array(n);
		const vy = new Float32Array(n);
		const sc = new Float32Array(n).fill(1);
		const vs = new Float32Array(n);

		const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		let w = 0;
		let h = 0;
		let dpr = 1;
		let raf = 0;
		let mx = 0;
		let my = 0;
		let cx = 0;
		let cy = 0;
		let strength = 0;
		let target = 0;

		function layout() {
			const cell = Math.min(w / (grid.cols + 1), h / (grid.rows + 1));
			return { cell, x0: (w - grid.cols * cell) / 2, y0: (h - grid.rows * cell) / 2 };
		}

		function resize() {
			const r = box.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = r.width;
			h = r.height;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			draw();
		}

		/* advance the springs one frame; returns how much is still moving */
		function step() {
			strength += (target - strength) * 0.08;
			cx += (mx - cx) * 0.18;
			cy += (my - cy) * 0.18;

			const { cell, x0, y0 } = layout();
			const reach = cell * 9;
			const push = cell * 1.6;
			let energy = Math.abs(target - strength);

			for (let i = 0; i < n; i++) {
				const x = x0 + pts[i][0] * cell;
				const y = y0 + pts[i][1] * cell;
				const dx = x - cx;
				const dy = y - cy;
				const d = Math.hypot(dx, dy) || 1;
				const f = strength * Math.exp(-((d / reach) ** 2) * 2.2);
				const tx = (dx / d) * f * push;
				const ty = (dy / d) * f * push;

				vx[i] = (vx[i] + (tx - ox[i]) * 0.09) * 0.8;
				vy[i] = (vy[i] + (ty - oy[i]) * 0.09) * 0.8;
				vs[i] = (vs[i] + (1 + f * 0.9 - sc[i]) * 0.12) * 0.78;
				ox[i] += vx[i];
				oy[i] += vy[i];
				sc[i] += vs[i];
				energy += Math.abs(vx[i]) + Math.abs(vy[i]) + Math.abs(vs[i]) * 4;
			}
			return energy;
		}

		function draw() {
			if (!ctx || w === 0) return;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);

			const { cell, x0, y0 } = layout();
			const base = cell * (mini ? 0.62 : 0.3);

			for (let i = 0; i < n; i++) {
				const s = sc[i];
				ctx.fillStyle = `rgba(22, 155, 98, ${Math.min(1, (mini ? 0.55 : 0.4) + (s - 1) * 0.7)})`;
				ctx.beginPath();
				ctx.arc(x0 + pts[i][0] * cell + ox[i], y0 + pts[i][1] * cell + oy[i], base * s, 0, Math.PI * 2);
				ctx.fill();
			}

			const size = Math.round(Math.max(12, Math.min(15, cell * 1.6)));
			ctx.font = `700 ${size}px "Schibsted Grotesk", system-ui, sans-serif`;
			ctx.textBaseline = 'middle';
			ctx.lineJoin = 'round';

			for (const pin of pins) {
				if (mini && pin.id !== highlight) continue;
				const x = x0 + pin.q * cell;
				const y = y0 + pin.r * cell;
				const r = mini ? Math.max(4, cell * 1.3) : cell * (pin.origin ? 0.75 : 0.9);

				if (mini) {
					ctx.fillStyle = 'rgba(255, 136, 62, 0.25)';
					ctx.beginPath();
					ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
					ctx.fill();
				}

				ctx.fillStyle = pin.origin || mini ? '#ff883e' : '#111311';
				ctx.strokeStyle = '#ffffff';
				ctx.lineWidth = 2.5;
				ctx.beginPath();
				ctx.arc(x, y, r, 0, Math.PI * 2);
				ctx.fill();
				ctx.stroke();

				if (mini) continue;
				const lx = x + pin.side * (r + 7);
				ctx.textAlign = pin.side === 1 ? 'left' : 'right';
				ctx.lineWidth = 5;
				ctx.strokeStyle = '#ffffff';
				ctx.strokeText(pin.name, lx, y);
				ctx.fillStyle = '#111311';
				ctx.fillText(pin.name, lx, y);
			}
		}

		function loop() {
			const energy = step();
			draw();
			raf = energy > 0.02 ? requestAnimationFrame(loop) : 0;
		}

		function move(e: PointerEvent) {
			const r = canvas.getBoundingClientRect();
			mx = e.clientX - r.left;
			my = e.clientY - r.top;
			if (target === 0) {
				/* entering: start the smoothed cursor where the pointer is */
				cx = mx;
				cy = my;
			}
			target = 1;
			if (!raf) raf = requestAnimationFrame(loop);
		}

		function leave() {
			target = 0;
			if (!raf) raf = requestAnimationFrame(loop);
		}

		const ro = new ResizeObserver(resize);
		ro.observe(box);
		document.fonts?.ready.then(resize);

		if (!reduce && !mini) {
			box.addEventListener('pointermove', move);
			box.addEventListener('pointerleave', leave);
		}

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			box.removeEventListener('pointermove', move);
			box.removeEventListener('pointerleave', leave);
		};
	});
</script>

<div class="map {className}" class:mini bind:this={box} role="img" aria-label={description}>
	<canvas bind:this={canvas}></canvas>
</div>

<style>
	.map {
		position: relative;
		width: 100%;
		height: 100%;
		min-height: 320px;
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
