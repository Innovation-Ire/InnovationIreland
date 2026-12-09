<script lang="ts">
	import type { Photo } from '$lib/data/photos';

	/* `sizes` should describe how wide the photo is drawn, so the browser can pick
	   the smallest file that still looks sharp. */
	let {
		photo,
		sizes,
		alt = undefined,
		position = undefined,
		priority = false
	}: {
		photo: Photo;
		sizes: string;
		/* override the photo's own alt text, e.g. "" for purely decorative copies */
		alt?: string;
		/* CSS object-position, for photos cropped by their frame */
		position?: string;
		/* the main photo at the top of a page: fetch it first instead of lazily */
		priority?: boolean;
	} = $props();
</script>

<enhanced:img
	src={photo.src}
	alt={alt ?? photo.alt}
	{sizes}
	loading={priority ? 'eager' : 'lazy'}
	fetchpriority={priority ? 'high' : 'auto'}
	decoding="async"
	style={position ? `object-position: ${position}` : undefined}
/>
