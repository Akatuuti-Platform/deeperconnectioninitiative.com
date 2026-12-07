<script lang="ts">
	import { cardOfTheDay } from '$lib/dci';

	// One DCI Card Game question a day, the same for everyone that day.
	const card = cardOfTheDay();
	const tones = { burgundy: 'bg-v-maroon', teal: 'bg-v-teal', clay: 'bg-v-deep' } as const;
</script>

<figure
	class="relative w-full max-w-sm rounded-[1.75rem] {tones[card.tone]} p-7 text-v-paper shadow-dci-lift"
	aria-label="Card of the day"
>
	<p class="flex items-center justify-between text-sm opacity-85">
		<span>Card of the day</span><span>No. {card.no} · {card.theme}</span>
	</p>
	<blockquote class="mt-8 font-serif text-2xl leading-snug font-semibold tracking-tight text-balance">
		{card.text}
	</blockquote>
	<figcaption class="v-type mt-8 text-sm opacity-85">Draw again tomorrow.</figcaption>
</figure>
