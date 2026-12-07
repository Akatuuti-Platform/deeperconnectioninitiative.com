<script lang="ts">
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import MilesBadge from '$lib/components/v2/miles-badge.svelte';
	import ProfessionalList from '$lib/components/v2/professional-list.svelte';
	import EnquiryForm from '$lib/components/v2/enquiry-form.svelte';
	import { PRICES, ugx, usd } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	type Category = {
		id: string;
		name: string;
		for: string;
		entry: string;
		action: { label: string; href: string; miles?: string } | { form: string; label: string };
	};

	const categories: Category[] = [
		{
			id: 'angel',
			name: 'DCI Angel',
			for: 'Volunteers starting out, who run Share & Connect outreach.',
			entry: `DCI Angel starter kit, ${ugx(PRICES.angelKit.ugx)}: the Card Game and a DCI shirt. You join the DCI Angels WhatsApp group.`,
			action: { label: 'Get the starter kit', href: '/checkout/angel-kit', miles: '8 Miles' }
		},
		{
			id: 'community',
			name: 'Community Champion',
			for: 'Anyone ready to support up to 100 people.',
			entry: `Certification, or a ${ugx(PRICES.championDeposit.ugx)} deposit to reserve a seat. The balance of ${ugx(PRICES.championDeposit.balance)} is due before training.`,
			action: { label: 'Reserve a seat', href: '/checkout/champion-deposit', miles: '50 Miles' }
		},
		{
			id: 'advocate',
			name: 'Mental Health Advocate',
			for: 'People with lived experience.',
			entry: 'Champion scholarships, sponsored by supporters and the Endowment Fund.',
			action: { form: 'Champion scholarship application', label: 'Ask about a scholarship' }
		},
		{
			id: 'venue',
			name: 'Venue Champion',
			for: 'Cafés, restaurants and community spaces becoming Wellness Hubs: "the Airbnb of mental health".',
			entry: "A Wellness Hub package trains 2 of the venue's own Champions. Venues host Wednesday watch parties.",
			action: { form: 'Wellness Hub enquiry', label: 'Make your venue a Wellness Hub' }
		},
		{
			id: 'professional',
			name: 'Professional Champion',
			for: 'Counsellors and psychologists.',
			entry:
				'Apply to join the verified referral network and be listed in the professional search. Referrals are made by need, location and fit, never by payment.',
			action: { form: 'Professional Champion application', label: 'Apply to join the network' }
		}
	];

	const levels = [
		{
			name: 'Foundation: Community Champion Certification',
			covers: '3-day training, mental health first aid and de-escalation, full DCI toolkit, Early Warning System access, annual refresher.',
			price: `${ugx(PRICES.certFoundation.ugx)} (${usd(PRICES.certFoundation.usd)})`,
			href: '/checkout/cert-foundation'
		},
		{
			name: 'Advanced: Institutional Champion Certification',
			covers: 'Embedding DCI practice inside institutions.',
			price: ugx(PRICES.certAdvanced.ugx),
			href: '/checkout/cert-advanced'
		},
		{
			name: 'Master Trainer Certification',
			covers: 'Train and certify new Champions.',
			price: ugx(PRICES.certMaster.ugx),
			href: '/checkout/cert-master'
		}
	];

	const cohort = dciConfig.nextCohort;
	let openForm = $state<string | null>(null);
</script>

<Screen tone="deep" photo="/photos/champion-training-hero.jpg" photoAlt="Two DCI Champions leading a session" eager label="Champions">
	<h1 class="v-h1 max-w-4xl">One Champion. One hundred people.</h1>
	<p class="v-lede mt-8">
		A <Term k="community-champion">Champion</Term> is a trained person who supports up to 100 people: encouraging, connecting
		and referring early. Every person a Champion supports gets a Mood Tracker.
	</p>
	{#if cohort.date}
		<p class="mt-6 text-lg">
			Next cohort: <strong>{cohort.date}</strong>{#if cohort.seats !== null} · {cohort.seats} seats{/if}
		</p>
	{:else}
		<p class="mt-6 text-[var(--s-muted)]">Next cohort dates are announced at #WellnessWednesday.</p>
	{/if}
	<a href="#community" class="v-btn v-btn-primary mt-10 px-6">Reserve a seat <MilesBadge miles="50 Miles" /></a>
</Screen>

<nav aria-label="Champion categories" class="sticky top-0 z-30 border-b border-v-ink/10 bg-v-paper/90 text-v-ink backdrop-blur-xl" data-tone="paper">
	<ul class="mx-auto flex max-w-[90rem] gap-8 overflow-x-auto px-6 sm:px-10 lg:px-16">
		{#each categories as c, i}
			<li class="shrink-0">
				<a href={`#${c.id}`} class="v-link v-underline inline-flex min-h-14 items-center gap-2 text-[0.72rem] font-semibold tracking-[0.16em] uppercase">
					<span class="opacity-45">0{i + 1}</span>{c.name}
				</a>
			</li>
		{/each}
	</ul>
</nav>

{#each categories as c, i}
	<Screen tone={i % 2 === 0 ? 'paper' : 'teal'} id={c.id} full={false} label={c.name}>
		<div class="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
			<div>
				<p class="v-label">0{i + 1} of 05</p>
				<h2 class="v-h2 mt-2">{c.name}</h2>
			</div>
			<div>
				<p class="text-xl">{c.for}</p>
				<p class="mt-4 text-[var(--s-muted)]">{c.entry}</p>
				{#if 'href' in c.action}
					<a href={c.action.href} class="v-btn v-btn-primary mt-8 px-6">
						{c.action.label}{#if c.action.miles} <MilesBadge miles={c.action.miles} />{/if}
					</a>
				{:else if openForm === c.id}
					<div class="mt-8">
						<EnquiryForm topic={c.action.form} submitLabel="Send" phone messageLabel="Tell us a little about you" />
					</div>
				{:else}
					<button type="button" class="v-btn v-btn-primary mt-8 px-6" onclick={() => (openForm = c.id)}>{c.action.label}</button>
				{/if}
				{#if c.id === 'professional'}
					<h3 class="mt-10 font-serif text-xl font-[420] tracking-[-0.02em]">The verified network</h3>
					<div class="mt-3"><ProfessionalList /></div>
				{/if}
			</div>
		</div>
	</Screen>
{/each}

<Screen tone="night" id="levels" full={false} label="Three levels">
	<h2 class="v-h2">Three levels, across all categories.</h2>
	<ul class="mt-10 divide-y divide-[var(--s-line)] border-y border-[var(--s-line)]">
		{#each levels as l}
			<li class="grid gap-4 py-6 md:grid-cols-[1.2fr_1.4fr_auto] md:items-center">
				<p class="font-serif text-3xl font-[420] tracking-[-0.02em]">{l.name}</p>
				<p class="text-[var(--s-muted)]">{l.covers}</p>
				<div class="flex flex-wrap items-center gap-4">
					<span class="font-semibold">{l.price}</span>
					<a href={l.href} class="v-btn v-btn-primary min-h-10 px-5 text-sm">Enrol</a>
				</div>
			</li>
		{/each}
	</ul>
	<p class="mt-6 text-[var(--s-muted)]">
		A certified Community Champion counts 50 Miles, plus 1 for every Mood Tracker they monitor.
	</p>
</Screen>

<Screen tone="maroon" id="scholarship" full={false} label="Sponsor a scholarship">
	<div class="grid items-center gap-10 lg:grid-cols-2">
		<h2 class="v-h2">Sponsor a scholarship.</h2>
		<div>
			<p class="text-xl">
				{usd(PRICES.scholarship.usd)} ({ugx(PRICES.scholarship.ugx)}) funds a full certification for a mental health advocate who
				cannot pay. It credits you 50 Miles.
			</p>
			<a href="/checkout/sponsor-scholarship" class="v-btn v-btn-primary mt-8 px-6">Sponsor <MilesBadge miles="50 Miles" /></a>
		</div>
	</div>
</Screen>
