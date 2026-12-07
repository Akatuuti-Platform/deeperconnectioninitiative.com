<script lang="ts">
	import { page } from '$app/state';
	import { replaceState } from '$app/navigation';
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import MilesBadge from '$lib/components/v2/miles-badge.svelte';
	import MoodPreview from '$lib/components/v2/mood-preview.svelte';
	import CardOfTheDay from '$lib/components/v2/card-of-the-day.svelte';
	import EnquiryForm from '$lib/components/v2/enquiry-form.svelte';
	import { PRICES, ugx, usd } from '$lib/dci';

	// "For me / For someone else" changes every price button. /give opens the
	// page with "For someone else" already selected.
	let forSomeone = $state(page.url.searchParams.get('for') === 'someone');

	function setMode(someone: boolean) {
		forSomeone = someone;
		const url = new URL(page.url);
		if (someone) url.searchParams.set('for', 'someone');
		else url.searchParams.delete('for');
		replaceState(url, {});
	}

	type Tool = {
		slug: string;
		id: string;
		name: string;
		price: number;
		miles: string;
		line: string;
		photo: string;
		howTo: string[];
		sponsor?: { slug: string; usd: number };
	};

	const tools: Tool[] = [
		{
			slug: 'card-game',
			id: 'card-game',
			name: 'DCI Card Game',
			price: PRICES.cardGame.ugx,
			miles: '8 Miles',
			line: 'Sixty questions that open a conversation, with friends, family or a group.',
			photo: '/photos/product-card-game.jpg',
			howTo: [
				'Play with friends, or pick one card to reflect on alone while you journal.',
				'Choose cards that match your comfort level. Start with lighter topics.',
				'Take turns drawing cards and sharing responses.',
				'Listen without judgment and ask follow-up questions.',
				'Made for couples, families, friends and support groups.'
			]
		},
		{
			slug: 'journal',
			id: 'journal',
			name: 'Reflection Journal',
			price: PRICES.journal.ugx,
			miles: '1 Mile',
			line: 'A year of guided pages that trace where your patterns came from.',
			photo: '/photos/product-journal.jpg',
			howTo: [
				'Set aside 10 to 15 minutes a day.',
				'Follow the guided prompts and exercises.',
				'Be honest with yourself. This is your private space.',
				'Track patterns in your thoughts and emotions over time.',
				'Use it alongside your Mood Tracker for deeper insight.'
			]
		},
		{
			slug: 'toolkit',
			id: 'full-toolkit',
			name: 'Full toolkit',
			price: PRICES.toolkit.ugx,
			miles: '10 Miles',
			line: 'The Card Game, Reflection Journal and Mood Tracker together.',
			photo: '/photos/product-full-toolkit.jpg',
			howTo: [
				'Use all three tools together for the most benefit.',
				'Share your journey with supportive people.',
				'Celebrate small wins and progress.'
			],
			sponsor: { slug: 'sponsor-toolkit', usd: PRICES.toolkit.usd }
		}
	];
</script>

<Screen tone="deep" eager label="Toolkit">
	<div class="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
		<div class="v-reveal">
			<p class="v-label">The DCI toolkit</p>
			<h1 class="v-display mt-6">The <em>toolkit.</em></h1>
			<p class="v-lede mt-8">
				Tools you hold in your hands. 10% of every sale goes to the <Term k="endowment-fund" />.
			</p>
			<div class="mt-10 flex gap-8 border-b border-[var(--s-line)]" role="group" aria-label="Who is it for?">
				{#each [[false, 'For me'], [true, 'For someone else']] as [value, text]}
					<button
						type="button"
						aria-pressed={forSomeone === value}
						onclick={() => setMode(value as boolean)}
						class="v-link relative -mb-px pb-4 text-[0.78rem] font-semibold tracking-[0.18em] uppercase transition-opacity duration-300 {forSomeone ===
						value
							? 'opacity-100'
							: 'opacity-55 hover:opacity-90'}"
					>
						{text}
						<span
							class="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-v-gold transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] {forSomeone ===
							value
								? 'scale-x-100'
								: 'scale-x-0'}"
						></span>
					</button>
				{/each}
			</div>
			{#if forSomeone}
				<p class="mt-6 max-w-xl text-[var(--s-muted)]">
					Gift a tool to someone you name, or sponsor one for someone DCI reaches through outreach. Every sponsorship
					credits you the Miles, and with your agreement adds you to the Endowment Fund leaderboard. One-off for now;
					monthly sponsorship is coming.
				</p>
			{/if}
		</div>
		<img
			src="/photos/product-full-toolkit.jpg"
			alt="The full DCI toolkit: Mood Tracker, Card Game and Reflection Journal"
			class="w-full shadow-[0_50px_90px_-40px_rgb(0_0_0/0.6)]"
		/>
	</div>
</Screen>

<!-- Mood Tracker first -->
<Screen tone="paper" id="mood-tracker" full={false} label="Mood Tracker">
	<div class="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
		<div>
			<h2 class="v-h2">Colour your feelings. See your pattern.</h2>
			<p class="v-lede mt-6">
				{ugx(PRICES.moodTracker.ugx)} ({usd(PRICES.moodTracker.usd)}) · 1 <Term k="connection-miles">Connection Mile</Term> ·
				10% to the Endowment Fund. The booklet lasts twelve months.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				{#if forSomeone}
					<a href="/checkout/mood-tracker?gift=1" class="v-btn v-btn-primary px-6">Gift it <MilesBadge miles="1 Mile" /></a>
					<a href="/checkout/sponsor-mood-tracker" class="v-btn v-btn-ghost px-6">
						Sponsor {usd(PRICES.moodTracker.usd)} <MilesBadge miles="1 Mile" />
					</a>
				{:else}
					<a href="/checkout/mood-tracker" class="v-btn v-btn-primary px-6">Buy {ugx(PRICES.moodTracker.ugx)} <MilesBadge miles="1 Mile" /></a>
				{/if}
			</div>

			<h3 class="mt-12 font-serif text-3xl font-[420] tracking-[-0.02em]">How to use it</h3>
			<ul class="mt-4 space-y-2.5">
				{#each ['Check in daily, at the same time if you can.', 'Mark your emotions honestly.', 'Look for patterns weekly or monthly.', 'Notice triggers and positive influences.', 'Share insights with people you trust, if you are comfortable.'] as tip}
					<li class="flex gap-3"><span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-v-maroon" aria-hidden="true"></span>{tip}</li>
				{/each}
			</ul>
			<p class="mt-6 text-[var(--s-muted)]">A missed day simply stays blank. Each January we remind buyers when it is time for a new booklet.</p>
		</div>
		<div>
			<MoodPreview />
			<div class="mt-8 bg-v-teal p-6 text-v-paper sm:p-8" data-tone="teal">
				<p class="font-serif text-3xl font-[420] tracking-[-0.02em]">Digital check-ins are coming.</p>
				<p class="mt-2 text-v-paper/85">
					Soon you can pair your tracker with the free <Term k="early-warning-system" /> for digital check-ins, with
					fuller insight after a 90-day baseline. Join the list.
				</p>
				<div class="v-screen mt-5 bg-transparent" data-tone="teal">
					<EnquiryForm
						topic="Digital check-ins list"
						submitLabel="Join the list"
						fixedMessage="Please add me to the digital check-ins list."
						successText="You are on the list. We will email you when digital check-ins open."
					/>
				</div>
			</div>
		</div>
	</div>
</Screen>

<!-- The other tools -->
{#each tools as tool, i}
	<Screen tone={i % 2 === 0 ? 'teal' : 'paper'} id={tool.id} full={false} label={tool.name}>
		<div class="grid items-center gap-12 lg:grid-cols-2">
			<img src={tool.photo} alt={tool.name} loading="lazy" class="w-full object-cover shadow-dci-panel {i % 2 ? 'lg:order-2' : ''}" />
			<div>
				<h2 class="v-h2">{tool.name}</h2>
				<p class="mt-4 text-lg text-[var(--s-muted)]">{tool.line}</p>
				<p class="mt-3 font-semibold">{ugx(tool.price)} · {tool.miles}</p>
				<div class="mt-7 flex flex-wrap gap-3">
					{#if forSomeone}
						<a href={`/checkout/${tool.slug}?gift=1`} class="v-btn v-btn-primary px-6">Gift it <MilesBadge miles={tool.miles} /></a>
						{#if tool.sponsor}
							<a href={`/checkout/${tool.sponsor.slug}`} class="v-btn v-btn-ghost px-6">
								Sponsor {usd(tool.sponsor.usd)} <MilesBadge miles={tool.miles} />
							</a>
						{/if}
					{:else}
						<a href={`/checkout/${tool.slug}`} class="v-btn v-btn-primary px-6">Buy <MilesBadge miles={tool.miles} /></a>
					{/if}
				</div>
				<h3 class="mt-10 font-serif text-xl font-[420] tracking-[-0.02em]">How to use it</h3>
				<ul class="mt-3 space-y-2">
					{#each tool.howTo as tip}
						<li class="flex gap-3"><span class="mt-2.5 size-1.5 shrink-0 rounded-full bg-[var(--s-accent)]" aria-hidden="true"></span>{tip}</li>
					{/each}
				</ul>
			</div>
		</div>
	</Screen>
{/each}

<Screen tone="paper" id="card-of-the-day" full={false} label="Card of the day">
	<div class="grid items-center gap-10 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">Card of the day.</h2>
			<p class="v-lede mt-6">
				One question from the DCI Card Game, the same for everyone today. Sit with it, share it, or write about it.
			</p>
		</div>
		<CardOfTheDay />
	</div>
</Screen>
