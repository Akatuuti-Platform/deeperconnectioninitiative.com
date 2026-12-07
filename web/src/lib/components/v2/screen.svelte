<script lang="ts">
	import type { Snippet } from 'svelte';

	// One full-height screen: one idea, one action. Tones come from layout.css.
	let {
		tone = 'paper',
		photo,
		photoAlt = '',
		photoPosition = 'center',
		eager = false,
		full = true,
		id,
		label,
		class: className = '',
		children
	}: {
		tone?: 'paper' | 'teal' | 'deep' | 'night' | 'maroon';
		photo?: string;
		photoAlt?: string;
		photoPosition?: string;
		eager?: boolean;
		/** Full viewport height; false for content sections that run longer. */
		full?: boolean;
		id?: string;
		label?: string;
		class?: string;
		children: Snippet;
	} = $props();
</script>

<section
	{id}
	aria-label={label}
	data-tone={tone}
	class="v-screen relative isolate flex scroll-mt-20 overflow-hidden {full
		? 'min-h-[100svh] items-center'
		: ''} {className}"
>
	{#if photo}
		<img
			class="v-photo absolute inset-0 -z-20 h-full w-full object-cover"
			style:object-position={photoPosition}
			src={photo}
			alt={photoAlt}
			loading={eager ? 'eager' : 'lazy'}
			decoding="async"
		/>
		<div
			class="v-photo absolute inset-0 -z-10"
			style="background: linear-gradient(180deg, color-mix(in srgb, var(--s-bg) 62%, transparent) 0%, color-mix(in srgb, var(--s-bg) 80%, transparent) 55%, color-mix(in srgb, var(--s-bg) 96%, transparent) 100%);"
			aria-hidden="true"
		></div>
	{/if}
	<div class="mx-auto w-full max-w-6xl px-5 py-28 sm:px-8 lg:py-32">
		{@render children()}
	</div>
</section>
