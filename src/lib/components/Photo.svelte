<script lang="ts">
	import type { Photo } from '$lib/data/photos';

	/* `sizes` should describe how wide the photo is drawn, so the browser can pick
	   the smallest file that still looks sharp. */
	let {
		photo,
		sizes,
		alt = undefined,
		eager = false
	}: {
		photo: Photo;
		sizes: string;
		/* override the photo's own alt text, e.g. "" for purely decorative copies */
		alt?: string;
		/* load straight away instead of when scrolled near */
		eager?: boolean;
	} = $props();
</script>

<enhanced:img
	src={photo.src}
	alt={alt ?? photo.alt}
	{sizes}
	loading={eager ? 'eager' : 'lazy'}
	decoding="async"
/>
