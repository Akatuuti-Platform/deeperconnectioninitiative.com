<script lang="ts">
	import type { Snippet } from 'svelte';

	// One full-height screen: one idea, one action. Tones come from layout.css.
	// Photo screens anchor their words to the bottom, like a film still with a
	// caption; the photo stays rich and is only darkened where the text sits.
	let {
		tone = 'paper',
		photo,
		photoAlt = '',
		photoPosition = 'center',
		eager = false,
		full = true,
		align,
		shade = 'soft',
		id,
		label,
		class: className = '',
		inner = '',
		children
	}: {
		tone?: 'paper' | 'teal' | 'deep' | 'night' | 'maroon';
		photo?: string;
		photoAlt?: string;
		photoPosition?: string;
		eager?: boolean;
		/** Full viewport height; false for content sections that run longer. */
		full?: boolean;
		/** Where the content sits in a full screen. Photo screens default to bottom. */
		align?: 'center' | 'bottom';
		/** How much the photo is darkened: strong for busy photos. */
		shade?: 'soft' | 'strong';
		id?: string;
		label?: string;
		class?: string;
		/** Extra classes for the inner content column. */
		inner?: string;
		children: Snippet;
	} = $props();

	const mix = (pct: number) => `color-mix(in srgb, var(--s-bg) ${pct}%, transparent)`;
	const SHADES = {
		soft: `linear-gradient(0deg, ${mix(94)} 0%, ${mix(55)} 38%, ${mix(8)} 72%, ${mix(35)} 100%), linear-gradient(90deg, ${mix(45)} 0%, transparent 65%)`,
		strong: `linear-gradient(0deg, ${mix(96)} 0%, ${mix(82)} 50%, ${mix(62)} 100%)`
	};

	const where = $derived(align ?? (photo ? 'bottom' : 'center'));

	// Mark the screen once it is in view so its contents rise into place.
	function inView(node: HTMLElement) {
		if (!('IntersectionObserver' in window)) {
			node.classList.add('is-in');
			return;
		}
		const io = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					node.classList.add('is-in');
					io.disconnect();
				}
			},
			{ threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
		);
		io.observe(node);
		return { destroy: () => io.disconnect() };
	}
</script>

<section
	{id}
	aria-label={label}
	data-tone={tone}
	use:inView
	class="v-screen relative isolate flex scroll-mt-0 overflow-hidden {full ? 'min-h-[100svh]' : ''} {full &&
	where === 'center'
		? 'items-center'
		: ''} {full && where === 'bottom' ? 'items-end' : ''} {className}"
>
	{#if photo}
		<div class="v-photo absolute inset-0 -z-20 overflow-hidden">
			<img
				class="v-photo-img h-full w-full object-cover"
				style:object-position={photoPosition}
				src={photo}
				alt={photoAlt}
				loading={eager ? 'eager' : 'lazy'}
				fetchpriority={eager ? 'high' : undefined}
				decoding="async"
			/>
		</div>
		<div class="v-photo absolute inset-0 -z-10" style:background={SHADES[shade]} aria-hidden="true"></div>
	{/if}
	<div
		class="v-reveal relative mx-auto w-full max-w-[90rem] px-6 sm:px-10 lg:px-16 {full
			? 'pt-32 pb-16 sm:pb-20 lg:pb-24'
			: 'py-24 sm:py-32 lg:py-40'} {inner}"
	>
		{@render children()}
	</div>
</section>
