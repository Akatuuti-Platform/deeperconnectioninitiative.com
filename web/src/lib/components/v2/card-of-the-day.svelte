<script lang="ts">
	import { cardOfTheDay } from '$lib/dci';

	// One DCI Card Game question a day, the same for everyone that day.
	// Drawn like a real card: tilted on the table, it straightens when touched.
	let { class: className = '' }: { class?: string } = $props();
	const card = cardOfTheDay();
	const tones = { burgundy: 'bg-v-maroon', teal: 'bg-v-teal', clay: 'bg-v-deep' } as const;
</script>

<figure
	class="group relative flex aspect-[5/7] w-full max-w-[17rem] rotate-[-4deg] flex-col justify-between {tones[
		card.tone
	]} p-4 text-v-paper sm:p-6 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.45)] ring-1 ring-v-paper/10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:rotate-0 hover:-translate-y-2 motion-reduce:rotate-0 motion-reduce:transition-none {className}"
	aria-label="Card of the day"
>
	<p class="flex items-start justify-between gap-3 text-[0.6rem] leading-tight font-semibold tracking-[0.16em] uppercase opacity-80">
		<span>Card of<br />the day</span><span>No. {card.no}</span>
	</p>
	<blockquote class="font-serif text-[1.05rem] leading-[1.15] sm:text-[1.45rem] font-[400] tracking-[-0.02em] text-balance">
		{card.text}
	</blockquote>
	<figcaption class="flex items-end justify-between">
		<span class="v-type text-[0.65rem] opacity-80 sm:text-xs">Draw again tomorrow.</span>
		<span class="hidden text-[0.65rem] sm:inline font-semibold tracking-[0.18em] uppercase opacity-60">{card.theme}</span>
	</figcaption>
</figure>
