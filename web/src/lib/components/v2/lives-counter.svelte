<script lang="ts">
	import { dciConfig } from '$lib/config/site';
	import Term from './term.svelte';

	// Shows only a verified figure. Hidden until DCI enters one in site config.
	const { value, updated } = dciConfig.livesCounter;
</script>

{#if value !== null}
	<p class="mb-16 flex flex-wrap items-baseline gap-x-3 gap-y-1">
		<span class="font-serif text-4xl font-[420] tracking-[-0.02em] tracking-tight sm:text-5xl"
			>{value.toLocaleString('en-US')}</span
		>
		<span class="text-sm">
			lives meaningfully impacted (<Term k="connection-miles" />){#if updated}, verified {updated}{/if}
		</span>
	</p>
{/if}
