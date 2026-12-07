<script lang="ts">
	import { MOOD_COLOURS } from '$lib/dci';

	// Interactive preview of the printed Mood Tracker: pick a colour, tap a day.
	// Nothing is saved. Phase 2 moves check-ins into the Early Warning System.
	let selected = $state(0);
	let days = $state<(number | null)[]>(Array(31).fill(null));

	function colourDay(i: number) {
		days[i] = days[i] === selected ? null : selected;
	}

	function colourNext() {
		const i = days.findIndex((d) => d === null);
		if (i !== -1) days[i] = selected;
	}

	const filled = $derived(days.filter((d) => d !== null).length);
</script>

<div class="rounded-[2rem] border border-[var(--s-line)] p-5 sm:p-8">
	<p class="font-serif text-2xl font-semibold">How was your day?</p>
	<div class="mt-4 flex flex-wrap gap-2" role="radiogroup" aria-label="Pick a colour">
		{#each MOOD_COLOURS as c, i}
			<button
				type="button"
				role="radio"
				aria-checked={selected === i}
				onclick={() => (selected = i)}
				class="v-link flex min-h-10 items-center gap-2 rounded-full border px-3 py-1.5 text-sm {selected === i
					? 'border-[var(--s-fg)] font-semibold'
					: 'border-[var(--s-line)]'}"
			>
				<span class="size-4 rounded-full ring-1 ring-black/15" style:background-color={c.hex}></span>
				{c.name}
			</button>
		{/each}
	</div>

	<ol class="mt-6 grid grid-cols-7 gap-1.5 sm:gap-2" aria-label="A month of days">
		{#each days as d, i}
			<li>
				<button
					type="button"
					onclick={() => colourDay(i)}
					aria-label={`Day ${i + 1}${d !== null ? `, ${MOOD_COLOURS[d].name}` : ''}`}
					class="v-link flex aspect-square w-full items-center justify-center rounded-lg border border-[var(--s-line)] text-sm font-semibold transition-colors"
					style:background-color={d !== null ? MOOD_COLOURS[d].hex : 'transparent'}
					style:color={d !== null && ['Sick', 'Angry', 'Bored', 'Sad', 'Depressed'].includes(MOOD_COLOURS[d].name) ? '#fff' : undefined}
				>
					{i + 1}
				</button>
			</li>
		{/each}
	</ol>

	<div class="mt-5 flex flex-wrap items-center gap-3">
		<button type="button" class="v-btn v-btn-ghost px-5 text-sm" onclick={colourNext} disabled={filled === 31}>
			Colour the next day
		</button>
		<button type="button" class="v-link text-sm underline underline-offset-4" onclick={() => (days = Array(31).fill(null))}>
			Clear
		</button>
		<p class="text-sm text-[var(--s-muted)]" aria-live="polite">{filled} of 31 days coloured. Nothing is saved.</p>
	</div>
</div>
