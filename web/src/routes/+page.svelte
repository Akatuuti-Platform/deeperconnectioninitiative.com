<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ArrowRightIcon, ArrowUpRightIcon } from 'phosphor-svelte';
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import MilesBadge from '$lib/components/v2/miles-badge.svelte';
	import CardOfTheDay from '$lib/components/v2/card-of-the-day.svelte';
	import ProofStrip from '$lib/components/v2/proof-strip.svelte';
	import Typewriter from '$lib/components/v2/typewriter.svelte';
	import { CLINIC_START, formatClinicDateShort, wednesdaysInMonth, clinicKey } from '$lib/clinics';
	import { MOOD_COLOURS, PRICES, ugx, usd } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	let { data } = $props();
	const clinic = $derived(data.clinic);

	// The year of the next clinic as 52 (or 53) dots, this week lit.
	const yearDots = $derived.by(() => {
		const year = Number(clinic.iso.slice(0, 4));
		const all = Array.from({ length: 12 }, (_, m) => wednesdaysInMonth(year, m)).flat();
		return all.map((d) => ({ iso: clinicKey(d), past: clinicKey(d) < clinic.iso, now: clinicKey(d) === clinic.iso }));
	});

	const steps = [
		{ word: 'Spot', text: 'After a 90-day baseline of your own entries, rapid mood changes are flagged.' },
		{ word: 'Steady', text: 'A de-escalation checklist comes straight away.' },
		{ word: 'Connect', text: 'With your consent, your Champion is alerted.' },
		{ word: 'Refer', text: 'Your Champion refers you to a verified professional.' }
	];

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

	const sponsor = [
		{ name: 'Mood Tracker', usd: PRICES.moodTracker.usd, ugx: PRICES.moodTracker.ugx, href: '/checkout/sponsor-mood-tracker', miles: '1 Mile' },
		{ name: 'Full toolkit', usd: PRICES.toolkit.usd, ugx: PRICES.toolkit.ugx, href: '/checkout/sponsor-toolkit', miles: '10 Miles' },
		{ name: 'Champion scholarship', usd: PRICES.scholarship.usd, ugx: PRICES.scholarship.ugx, href: '/checkout/sponsor-scholarship', miles: '50 Miles' }
	];

	// The hundred dots ripple out from the Champion: nearer dots appear first.
	const ripple = Array.from({ length: 100 }, (_, i) => Math.round(Math.hypot(i % 10, Math.floor(i / 10)) * 4));

	// The old one-page site linked to /#about; that story now lives on Our story.
	onMount(() => {
		if (location.hash === '#about') goto('/our-story', { replaceState: true });
	});
</script>

<!-- 1. Hero -->
<Screen tone="deep" photo="/photos/events/event-1.jpg" photoAlt="A DCI Mood Tracker held in someone's hand" photoPosition="center 40%" eager label="Own your healing">
	<a href="/wellness-wednesday" class="v-link v-label group inline-flex items-center gap-3 !text-v-paper/85 hover:!text-v-paper">
		<span class="v-glow size-1.5 rounded-full bg-v-gold" aria-hidden="true"></span>
		<span class="v-underline">#WellnessWednesday · {formatClinicDateShort(new Date(clinic.iso))} · {CLINIC_START}</span>
	</a>
	<h1 class="v-display mt-6 sm:mt-8">Own your<br class="sm:hidden" /> <em>healing.</em></h1>
	<div class="mt-10 flex flex-col gap-8 border-t border-[var(--s-line)] pt-8 sm:mt-14 md:flex-row md:items-end md:justify-between">
		<p class="v-lede !text-v-paper/85">One minute a day. Someone who notices.</p>
		<a href="/toolkit#mood-tracker" class="v-btn v-btn-primary self-start md:self-auto">
			Get the Mood Tracker <ArrowRightIcon class="size-4" /> <MilesBadge miles="1 Mile" />
		</a>
	</div>
</Screen>

<!-- 2. The one habit -->
<Screen tone="paper" label="The one habit">
	<div class="grid items-center gap-14 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
		<div class="relative">
			<div class="relative flex aspect-[4/5] items-center justify-center overflow-hidden bg-v-teal sm:aspect-[5/5]">
				<img
					src="/photos/product-mood-tracker.jpg"
					alt="The DCI Mood Tracker booklet"
					loading="lazy"
					class="habit-float w-[62%] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.55)]"
				/>
				<!-- A year of colour: the nine moods, drawn in as the screen arrives. -->
				<ul class="absolute inset-x-0 bottom-0 flex h-2.5" aria-label="The nine Mood Tracker colours">
					{#each MOOD_COLOURS as c, i}
						<li class="mood-band flex-1" style:background-color={c.hex} style:--i={i} title={c.name}>
							<span class="sr-only">{c.name}</span>
						</li>
					{/each}
				</ul>
			</div>
			<div class="absolute -right-3 -bottom-14 w-40 sm:-right-10 sm:w-52 lg:-right-16">
				<CardOfTheDay />
			</div>
		</div>
		<div class="v-reveal pt-10 lg:pt-0">
			<p class="v-label">02 · The one habit</p>
			<h2 class="v-h2 mt-6">One page a day. <em>A pattern you can see.</em></h2>
			<p class="v-lede mt-8">
				The <Term k="mood-tracker" /> is a year of colour, one shade a day. {ugx(PRICES.moodTracker.ugx)}, with 10% to the
				<Term k="endowment-fund" />.
			</p>
			<div class="mt-10 flex flex-wrap gap-3">
				<a href="/checkout/mood-tracker" class="v-btn v-btn-primary">Buy <ArrowRightIcon class="size-4" /> <MilesBadge miles="1 Mile" /></a>
				<a href="/checkout/mood-tracker?gift=1" class="v-btn v-btn-ghost">Gift one</a>
			</div>
		</div>
	</div>
</Screen>

<!-- 3. How it works -->
<Screen tone="teal" label="How it works">
	<div class="flex flex-wrap items-end justify-between gap-6">
		<p class="v-label">03 · How the <Term k="early-warning-system" /> works</p>
		<p class="v-label">Four plain steps</p>
	</div>
	<h2 class="sr-only">Spot. Steady. Connect. Refer.</h2>
	<ol class="mt-10 border-t border-[var(--s-line)]">
		{#each steps as s, i}
			<li class="step group grid grid-cols-[2.5rem_1fr] items-baseline gap-x-4 border-b border-[var(--s-line)] py-5 sm:grid-cols-[4rem_1fr_minmax(0,22rem)] sm:py-7">
				<span class="v-label">0{i + 1}</span>
				<span class="font-serif text-[clamp(2.8rem,8vw,7rem)] leading-[0.9] font-[380] tracking-[-0.04em] transition-[color,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 group-hover:text-v-gold group-hover:italic">
					{s.word}.
				</span>
				<span class="col-start-2 mt-3 text-[var(--s-muted)] sm:col-start-3 sm:mt-0">{s.text}</span>
			</li>
		{/each}
	</ol>
	<div class="mt-10 flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
		<p class="max-w-xl text-[var(--s-muted)]">
			Your entries stay yours. Organisations only ever see counts, never anyone's mood entries. It does not diagnose.
		</p>
		<a href="/organisations#ews" class="v-btn v-btn-ghost self-start md:self-auto">See how it works <ArrowRightIcon class="size-4" /></a>
	</div>
</Screen>

<!-- 4. Conversation Clinics -->
<Screen tone="night" photo="/photos/events/event-6.jpg" photoAlt="People in conversation at a DCI clinic" label="Conversation Clinics">
	<p class="v-label">04 · <Term k="conversation-clinic">Conversation Clinics</Term></p>
	<h2 class="v-h1 mt-6 max-w-5xl">Not therapy. <em>Not a lecture.</em></h2>
	<div class="mt-10 grid gap-8 border-t border-[var(--s-line)] pt-8 md:grid-cols-[1fr_auto_auto] md:items-end md:gap-14">
		<p class="v-lede !text-v-paper/85">
			150 minutes where people practise connection through structured conversation and play.
		</p>
		<ul class="flex flex-wrap gap-x-6 gap-y-2 text-[0.72rem] font-medium tracking-[0.16em] uppercase">
			<li><Term k="play-connect" /></li>
			<li><Term k="learn-connect" /></li>
			<li><Term k="share-connect" /></li>
		</ul>
		<a href={`/checkout/clinic?date=${clinic.iso}`} class="v-btn v-btn-primary self-start md:self-auto">
			Save your seat <ArrowRightIcon class="size-4" /> <MilesBadge miles="10 Miles" />
		</a>
	</div>
</Screen>

<!-- 5. #WellnessWednesday -->
<Screen tone="deep" label="#WellnessWednesday">
	<div class="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
		<div class="v-reveal">
			<p class="v-label">05 · <Term k="wellness-wednesday" /></p>
			<h2 class="v-h1 mt-6">52 Wednesdays. <em>5:30 PM.</em></h2>
			<p class="v-lede mt-8">Every Wednesday, a clinic. This week is lit.</p>
			{#if dciConfig.partners.presenting}
				<p class="v-label mt-6">Presented by {dciConfig.partners.presenting}</p>
			{/if}
			<a href="/wellness-wednesday#this-wednesday" class="v-btn v-btn-primary mt-10">See this Wednesday <ArrowRightIcon class="size-4" /></a>
		</div>
		<ol class="v-dots grid grid-cols-[repeat(13,minmax(0,1fr))] gap-2 sm:gap-3" aria-label="The year's Wednesdays">
			{#each yearDots as d, i}
				<li
					style:--i={i}
					class="aspect-square rounded-full {d.now
						? 'v-glow bg-v-gold'
						: d.past
							? 'bg-v-paper/20'
							: 'border border-v-paper/45'}"
					aria-label={d.now ? `This Wednesday, ${d.iso}` : undefined}
					aria-hidden={d.now ? undefined : 'true'}
				></li>
			{/each}
		</ol>
	</div>
</Screen>

<!-- 6. Champions -->
<Screen tone="paper" label="Champions">
	<div class="grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
		<div class="v-reveal">
			<p class="v-label">06 · <Term k="community-champion">Champions</Term></p>
			<h2 class="v-h2 mt-6">One Champion. <em>One hundred people.</em></h2>
			<p class="v-lede mt-8">A Champion supports up to 100 people, and every one of them gets a Mood Tracker.</p>
			<ul class="mt-10 border-t border-[var(--s-line)]">
				{#each categories as c}
					<li class="border-b border-[var(--s-line)]">
						<a href={c.href} class="v-link group flex items-center justify-between py-3.5 text-[0.95rem]">
							<span class="transition-transform duration-500 group-hover:translate-x-2">{c.label}</span>
							<ArrowUpRightIcon class="size-4 opacity-50 transition-[opacity,transform] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
						</a>
					</li>
				{/each}
			</ul>
			<a href="/champions" class="v-btn v-btn-primary mt-10">Become a Champion <ArrowRightIcon class="size-4" /> <MilesBadge miles="50 Miles" /></a>
		</div>
		<div class="flex items-start gap-5 sm:gap-8" role="img" aria-label="One red dot beside one hundred teal dots">
			<span class="v-glow mt-0.5 size-7 shrink-0 rounded-full bg-v-maroon sm:size-9"></span>
			<span class="v-dots grid flex-1 grid-cols-10 gap-2 sm:gap-3">
				{#each ripple as r}
					<span class="aspect-square rounded-full bg-v-teal" style:--i={r}></span>
				{/each}
			</span>
		</div>
	</div>
</Screen>

<!-- 7. Connection House -->
<Screen tone="night" photo="/photos/section7-venue.jpg" photoPosition="center 30%" photoAlt="" label="Connection House">
	<p class="v-label">07 · Connection House by Utalii Creative</p>
	<h2 class="v-display mt-6">Fifty. <em>By invitation.</em></h2>
	<div class="mt-10 flex flex-col gap-8 border-t border-[var(--s-line)] pt-8 md:flex-row md:items-end md:justify-between">
		<Typewriter text="the list gets in first." class="text-lg sm:text-xl" />
		<a href="/connection-house#introduction" class="v-btn v-btn-ghost self-start md:self-auto">Request an introduction <ArrowRightIcon class="size-4" /></a>
	</div>
</Screen>

<!-- 8. For organisations -->
<Screen tone="teal" photo="/photos/partner-training-room.jpg" photoAlt="A DCI training session with a large group" shade="strong" label="For organisations">
	<p class="v-label">08 · For organisations</p>
	<h2 class="v-h1 mt-6 max-w-5xl">We build mental health <em>infrastructure.</em></h2>
	<div class="mt-10 grid gap-10 border-t border-[var(--s-line)] pt-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
		<ol class="grid gap-x-10 gap-y-2.5 sm:grid-cols-2">
			{#each services as s, i}
				<li class="flex gap-4 text-[0.95rem]"><span class="v-label w-6 pt-1">0{i + 1}</span>{s}</li>
			{/each}
		</ol>
		<a href="/organisations#consultation" class="v-btn v-btn-primary self-start lg:self-end lg:justify-self-end">Book a consultation <ArrowRightIcon class="size-4" /></a>
	</div>
	<div class="mt-10"><ProofStrip /></div>
</Screen>

<!-- 9. Someone else -->
<Screen tone="maroon" photo="/photos/events/event-5.jpg" photoPosition="center 35%" photoAlt="Children playing the DCI Card Game" label="Put a tool in someone's hands">
	<p class="v-label">09 · Sponsor</p>
	<h2 class="v-h1 mt-6 max-w-5xl">Put a tool in <em>someone's hands.</em></h2>
	<p class="v-lede mt-8 !text-v-paper/85">Sponsor a tool for someone DCI reaches through outreach. The Miles are credited to you.</p>
	<ul class="mt-12 grid border-t border-[var(--s-line)] sm:grid-cols-3">
		{#each sponsor as s}
			<li class="border-b border-[var(--s-line)] sm:border-b-0 sm:border-r sm:last:border-r-0">
				<a href={s.href} class="v-link group relative flex h-full flex-col gap-3 overflow-hidden px-1 py-7 sm:px-7 sm:first:pl-0">
					<span class="v-label !text-v-paper/75">{s.name}</span>
					<span class="font-serif text-[clamp(3rem,6vw,5.5rem)] leading-none font-[380] tracking-[-0.04em] transition-colors duration-500 group-hover:text-v-gold">
						{usd(s.usd)}
					</span>
					<span class="text-sm text-v-paper/70">{ugx(s.ugx)}</span>
					<span class="mt-2 flex items-center gap-3 text-[0.75rem] font-semibold tracking-[0.16em] uppercase">
						Sponsor <ArrowRightIcon class="size-4 transition-transform duration-500 group-hover:translate-x-1.5" />
						<MilesBadge miles={s.miles} />
					</span>
				</a>
			</li>
		{/each}
	</ul>
	<p class="mt-6 text-sm text-v-paper/70">Charged in Ugandan shillings.</p>
</Screen>

<style>
	.habit-float {
		animation: habit-float 7s ease-in-out infinite;
	}
	@keyframes habit-float {
		0%,
		100% {
			transform: translateY(0) rotate(-2deg);
		}
		50% {
			transform: translateY(-14px) rotate(-0.5deg);
		}
	}
	:global(:root.js) .mood-band {
		transform: scaleY(0);
		transform-origin: bottom;
		transition: transform 800ms cubic-bezier(0.16, 1, 0.3, 1);
		transition-delay: calc(var(--i) * 70ms + 300ms);
	}
	:global(:root.js .is-in) .mood-band {
		transform: none;
	}
	@media (prefers-reduced-motion: reduce) {
		.habit-float {
			animation: none;
		}
		:global(:root.js) .mood-band {
			transform: none;
			transition: none;
		}
	}
</style>
