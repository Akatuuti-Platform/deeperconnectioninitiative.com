<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ArrowRightIcon } from 'phosphor-svelte';
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import MilesBadge from '$lib/components/v2/miles-badge.svelte';
	import CardOfTheDay from '$lib/components/v2/card-of-the-day.svelte';
	import ProofStrip from '$lib/components/v2/proof-strip.svelte';
	import Typewriter from '$lib/components/v2/typewriter.svelte';
	import { CLINIC_START, formatClinicDateShort, wednesdaysInMonth, clinicKey } from '$lib/clinics';
	import { PRICES, ugx, usd } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	let { data } = $props();
	const clinic = $derived(data.clinic);

	// The year of the next clinic as 52 (or 53) dots, this week lit.
	const yearDots = $derived.by(() => {
		const year = Number(clinic.iso.slice(0, 4));
		const all = Array.from({ length: 12 }, (_, m) => wednesdaysInMonth(year, m)).flat();
		return all.map((d) => ({ iso: clinicKey(d), past: clinicKey(d) < clinic.iso, now: clinicKey(d) === clinic.iso }));
	});

	const services = [
		'Programme design',
		'Guides and curricula',
		'Custom toolkits and card games',
		'Custom dashboards',
		'Champion training for teams',
		'Policy and validation'
	];

	const categories = [
		{ label: 'DCI Angel', href: '/champions#angel' },
		{ label: 'Community Champion', href: '/champions#community' },
		{ label: 'Mental Health Advocate', href: '/champions#advocate' },
		{ label: 'Venue Champion', href: '/champions#venue' },
		{ label: 'Professional Champion', href: '/champions#professional' }
	];

	// The old one-page site linked to /#about; that story now lives on Our story.
	onMount(() => {
		if (location.hash === '#about') goto('/our-story', { replaceState: true });
	});
</script>

<!-- 1. Hero -->
<Screen tone="deep" photo="/photos/events/event-1.jpg" photoAlt="A DCI Mood Tracker held in someone's hand" eager label="Own your healing">
	<a href="/wellness-wednesday" class="v-link inline-flex items-center gap-2 rounded-full text-sm text-[var(--s-muted)]">
		<span class="size-2 animate-pulse rounded-full bg-v-gold" aria-hidden="true"></span>
		#WellnessWednesday · {formatClinicDateShort(new Date(clinic.iso))} · {CLINIC_START}
	</a>
	<h1 class="v-h1 mt-6 max-w-4xl">Own your healing.</h1>
	<p class="mt-6 max-w-xl text-xl text-[var(--s-muted)] sm:text-2xl">One minute a day. Someone who notices.</p>
	<a href="/toolkit#mood-tracker" class="v-btn v-btn-primary mt-10 px-7 text-lg">
		Get the Mood Tracker <MilesBadge miles="1 Mile" />
	</a>
</Screen>

<!-- 2. The one habit -->
<Screen tone="paper" label="The one habit">
	<div class="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
		<div>
			<div class="relative overflow-hidden rounded-[2rem] bg-v-teal p-8 sm:p-12">
				<img
					src="/photos/product-mood-tracker.jpg"
					alt="The DCI Mood Tracker booklet"
					loading="lazy"
					class="mx-auto max-h-[46svh] w-auto rounded-xl shadow-dci-panel"
				/>
			</div>
		</div>
		<div>
			<h2 class="v-h2">One page a day. A pattern you can see.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">
				The <Term k="mood-tracker" /> is a year of colour, one shade a day. {ugx(PRICES.moodTracker.ugx)}, with
				10% to the <Term k="endowment-fund" />.
			</p>
			<div class="mt-8 flex flex-wrap gap-3">
				<a href="/checkout/mood-tracker" class="v-btn v-btn-primary px-6">Buy <MilesBadge miles="1 Mile" /></a>
				<a href="/checkout/mood-tracker?gift=1" class="v-btn v-btn-ghost px-6">Gift one</a>
			</div>
			<div class="mt-10"><CardOfTheDay /></div>
		</div>
	</div>
</Screen>

<!-- 3. How it works -->
<Screen tone="teal" label="How it works">
	<h2 class="v-h2 max-w-3xl">Spot. Steady. Connect. Refer.</h2>
	<p class="mt-5 max-w-2xl text-lg text-[var(--s-muted)]">
		How the <Term k="early-warning-system" /> works, in four plain steps.
	</p>
	<ol class="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
		{#each [['Spot', 'After a 90-day baseline of your own entries, rapid mood changes are flagged.'], ['Steady', 'A de-escalation checklist comes straight away.'], ['Connect', 'With your consent, your Champion is alerted.'], ['Refer', 'Your Champion refers you to a verified professional.']] as [step, text], i}
			<li class="border-t border-[var(--s-line)] pt-5">
				<p class="text-sm text-[var(--s-muted)]">0{i + 1}</p>
				<p class="mt-2 font-serif text-3xl font-semibold">{step}</p>
				<p class="mt-2 text-[var(--s-muted)]">{text}</p>
			</li>
		{/each}
	</ol>
	<p class="mt-12 max-w-2xl">
		Your entries stay yours. Organisations only ever see counts, never anyone's mood entries. It does not diagnose.
	</p>
	<a href="/organisations#ews" class="v-btn v-btn-primary mt-8 px-6">See how it works <ArrowRightIcon class="size-4" /></a>
</Screen>

<!-- 4. Conversation Clinics -->
<Screen tone="night" photo="/photos/events/event-6.jpg" photoAlt="People in conversation at a DCI clinic" label="Conversation Clinics">
	<h2 class="v-h2 max-w-3xl">Not therapy. Not a lecture.</h2>
	<p class="mt-5 max-w-2xl text-lg text-[var(--s-muted)]">
		A <Term k="conversation-clinic" /> is 150 minutes where people practise connection through structured conversation
		and play.
	</p>
	<ul class="mt-8 flex flex-wrap gap-2">
		<li class="v-chip"><Term k="play-connect" /></li>
		<li class="v-chip"><Term k="learn-connect" /></li>
		<li class="v-chip"><Term k="share-connect" /></li>
	</ul>
	<a href={`/checkout/clinic?date=${clinic.iso}`} class="v-btn v-btn-primary mt-10 px-6">
		Save your seat <MilesBadge miles="10 Miles" />
	</a>
</Screen>

<!-- 5. #WellnessWednesday -->
<Screen tone="deep" label="#WellnessWednesday">
	<h2 class="v-h2">52 Wednesdays. 5:30 PM.</h2>
	<p class="mt-5 max-w-2xl text-lg text-[var(--s-muted)]">
		Every Wednesday, a <Term k="wellness-wednesday" /> clinic. This week is lit.
	</p>
	<ol class="mt-10 grid max-w-3xl grid-cols-[repeat(13,minmax(0,1fr))] gap-2.5 sm:gap-3.5" aria-label="The year's Wednesdays">
		{#each yearDots as d}
			<li
				class="aspect-square rounded-full {d.now
					? 'scale-125 animate-pulse bg-v-gold'
					: d.past
						? 'bg-v-paper/25'
						: 'border border-v-paper/60'}"
				aria-label={d.now ? `This Wednesday, ${d.iso}` : undefined}
				aria-hidden={d.now ? undefined : 'true'}
			></li>
		{/each}
	</ol>
	{#if dciConfig.partners.presenting}
		<p class="mt-8 text-sm text-[var(--s-muted)]">#WellnessWednesday, presented by {dciConfig.partners.presenting}</p>
	{/if}
	<a href="/wellness-wednesday#this-wednesday" class="v-btn v-btn-primary mt-10 px-6">See this Wednesday <ArrowRightIcon class="size-4" /></a>
</Screen>

<!-- 6. Champions -->
<Screen tone="paper" label="Champions">
	<div class="grid items-center gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">One Champion. One hundred people.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">
				A <Term k="community-champion" /> supports up to 100 people, and every one of them gets a Mood Tracker.
			</p>
			<ul class="mt-8 flex flex-wrap gap-2">
				{#each categories as c}
					<li><a href={c.href} class="v-link v-chip hover:bg-v-ink/5">{c.label}</a></li>
				{/each}
			</ul>
			<a href="/champions" class="v-btn v-btn-primary mt-10 px-6">Become a Champion <MilesBadge miles="50 Miles" /></a>
		</div>
		<div class="flex items-start gap-4 sm:gap-6" role="img" aria-label="One red dot beside one hundred teal dots">
			<span class="mt-1 size-6 shrink-0 rounded-full bg-v-maroon sm:size-8"></span>
			<span class="grid flex-1 grid-cols-10 gap-2 sm:gap-2.5">
				{#each Array(100) as _}
					<span class="aspect-square rounded-full bg-v-teal"></span>
				{/each}
			</span>
		</div>
	</div>
</Screen>

<!-- 7. Connection House -->
<Screen tone="night" photo="/photos/section7-venue.jpg" photoPosition="center 30%" photoAlt="" label="Connection House">
	<p class="text-sm text-[var(--s-muted)]">Connection House by Utalii Creative</p>
	<h2 class="v-h1 mt-4">Fifty. By invitation.</h2>
	<Typewriter text="the list gets in first." class="mt-8 text-xl sm:text-2xl" />
	<a href="/connection-house#introduction" class="v-btn v-btn-primary mt-10 px-6">Request an introduction</a>
</Screen>

<!-- 8. For organisations -->
<Screen tone="teal" photo="/photos/partner-training-room.jpg" photoAlt="A DCI training session with a large group" label="For organisations">
	<h2 class="v-h2 max-w-3xl">We build mental health infrastructure.</h2>
	<ul class="mt-8 flex max-w-3xl flex-wrap gap-2">
		{#each services as s}<li class="v-chip">{s}</li>{/each}
	</ul>
	<div class="mt-8"><ProofStrip /></div>
	<a href="/organisations#consultation" class="v-btn v-btn-primary mt-10 px-6">Book a consultation <ArrowRightIcon class="size-4" /></a>
</Screen>

<!-- 9. Someone else -->
<Screen tone="maroon" photo="/photos/events/event-5.jpg" photoPosition="center 35%" photoAlt="Children playing the DCI Card Game" label="Put a tool in someone's hands">
	<h2 class="v-h2 max-w-3xl">Put a tool in someone's hands.</h2>
	<p class="mt-5 max-w-2xl text-lg text-[var(--s-muted)]">
		Sponsor a tool for someone DCI reaches through outreach. The Miles are credited to you.
	</p>
	<ul class="mt-10 grid max-w-4xl gap-3 sm:grid-cols-3">
		<li>
			<a href="/checkout/sponsor-mood-tracker" class="v-link flex h-full flex-col rounded-2xl border border-[var(--s-line)] p-5 hover:bg-v-paper/10">
				<span class="text-sm text-[var(--s-muted)]">Mood Tracker</span>
				<span class="mt-1 font-serif text-3xl font-semibold">{usd(PRICES.moodTracker.usd)}</span>
				<span class="mt-auto pt-4 text-sm">Sponsor <MilesBadge miles="1 Mile" /></span>
			</a>
		</li>
		<li>
			<a href="/checkout/sponsor-toolkit" class="v-link flex h-full flex-col rounded-2xl border border-[var(--s-line)] p-5 hover:bg-v-paper/10">
				<span class="text-sm text-[var(--s-muted)]">Full toolkit</span>
				<span class="mt-1 font-serif text-3xl font-semibold">{usd(PRICES.toolkit.usd)}</span>
				<span class="mt-auto pt-4 text-sm">Sponsor <MilesBadge miles="10 Miles" /></span>
			</a>
		</li>
		<li>
			<a href="/checkout/sponsor-scholarship" class="v-link flex h-full flex-col rounded-2xl border border-[var(--s-line)] p-5 hover:bg-v-paper/10">
				<span class="text-sm text-[var(--s-muted)]">Champion scholarship</span>
				<span class="mt-1 font-serif text-3xl font-semibold">{usd(PRICES.scholarship.usd)}</span>
				<span class="mt-auto pt-4 text-sm">Sponsor <MilesBadge miles="50 Miles" /></span>
			</a>
		</li>
	</ul>
	<p class="mt-6 text-sm text-[var(--s-muted)]">
		Charged in Ugandan shillings: {ugx(PRICES.moodTracker.ugx)}, {ugx(PRICES.toolkit.ugx)} and {ugx(PRICES.scholarship.ugx)}.
	</p>
</Screen>
