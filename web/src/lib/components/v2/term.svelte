<script lang="ts">
	import type { Snippet } from 'svelte';
	import { GLOSSARY, type TermKey } from '$lib/dci';

	// Glossary tooltip: tap, hover or focus a DCI term to see its one-line definition.
	let { k, children }: { k: TermKey; children?: Snippet } = $props();
	const id = $props.id();
	let open = $state(false);
	const entry = $derived(GLOSSARY[k]);
</script>

<span class="relative inline">
	<button
		type="button"
		class="cursor-help [letter-spacing:inherit] [text-transform:inherit] underline decoration-dotted decoration-1 underline-offset-[5px] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
		aria-describedby={id}
		aria-expanded={open}
		onclick={() => (open = !open)}
		onmouseenter={() => (open = true)}
		onmouseleave={() => (open = false)}
		onfocus={() => (open = true)}
		onblur={() => (open = false)}
		onkeydown={(e) => e.key === 'Escape' && (open = false)}
		>{#if children}{@render children()}{:else}{entry.term}{/if}</button
	><span
		role="tooltip"
		{id}
		class="pointer-events-none absolute bottom-full left-1/2 z-40 mb-2 w-[min(18rem,80vw)] -translate-x-1/2 bg-v-ink px-4 py-3 text-left font-sans text-sm leading-snug font-normal tracking-normal normal-case text-v-paper shadow-dci-lift"
		class:hidden={!open}
	>
		<strong class="block font-semibold">{entry.term}</strong>{entry.definition}
	</span>
</span>
