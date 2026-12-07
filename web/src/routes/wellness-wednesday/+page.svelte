<script lang="ts">
	import { ArrowRightIcon } from 'phosphor-svelte';
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import MilesBadge from '$lib/components/v2/miles-badge.svelte';
	import WednesdayCard from '$lib/components/v2/wednesday-card.svelte';
	import EnquiryForm from '$lib/components/v2/enquiry-form.svelte';
	import {
		CLINIC_TIME,
		formatClinicDate,
		formatClinicDateShort,
		type Clinic,
		type WeekLabel
	} from '$lib/clinics';
	import { PRICES, ugx } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	let { data } = $props();
	const next = $derived(data.clinic);

	const formats = [
		{
			name: 'Play & Connect',
			k: 'play-connect' as const,
			when: 'Every Wednesday except the last of the month',
			what: 'Teams compete in the Puzzle Relay, celebrate the winners, then break into DCI Card Game groups.',
			builds: 'Connection through play'
		},
		{
			name: 'Learn & Connect',
			k: 'learn-connect' as const,
			when: 'Last Wednesday of the month',
			what: "Led by Ann Banya, DCI's mental health specialist, with invited experts. Live questions, then Card Game groups. Topics rotate monthly.",
			builds: 'Understanding'
		},
		{
			name: 'Share & Connect',
			k: 'share-connect' as const,
			when: 'Monthly community outreach, last Saturday, 12:00 to 5:00 PM',
			what: 'DCI Angels take clinics, toolkits and scholarships to schools and communities: an advocate shares their story, then a facilitated Card Game session.',
			builds: 'Connection through lived stories'
		}
	];

	const runOfShow = [
		['5:30', 'Icebreaker and introductions', '30 min'],
		['6:00', 'Main experience: Puzzle Relay, specialist or story', '60 min'],
		['7:00', 'DCI Card Game breakouts', '45 min'],
		['7:45', 'Group reflections and highlights', '15 min']
	];

	const ROWS: WeekLabel[] = ['1st', '2nd', '3rd', '4th', 'Last'];

	type Selection =
		| { kind: 'clinic'; clinic: Clinic }
		| { kind: 'share'; iso: string }
		| { kind: 'event'; name: string; month: string };
	let selected = $state<Selection | null>(null);

	const library = dciConfig.contentLibrary;
	const partners = dciConfig.partners;
</script>

<Screen tone="night" photo="/photos/events/event-4.jpg" photoAlt="People talking at a DCI Conversation Clinic" eager label="#WellnessWednesday">
	<h1 class="v-h1">#WellnessWednesday</h1>
	<p class="v-lede mt-8">
		Every Wednesday, 5:30 to 8:00 PM: a DCI <Term k="conversation-clinic" />, a facilitated 150-minute experience where
		people practise connection through structured conversation and play. Not therapy, and not a lecture.
	</p>
	{#if partners.presenting}
		<p class="mt-6 text-sm text-[var(--s-muted)]">#WellnessWednesday, presented by {partners.presenting}</p>
	{/if}
	<a href={`/checkout/clinic?date=${next.iso}`} class="v-btn v-btn-primary mt-10 px-6">
		Save your seat <MilesBadge miles="10 Miles" />
	</a>
</Screen>

<Screen tone="paper" id="this-wednesday" full={false} label="This Wednesday">
	<div class="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
		<div>
			<h2 class="v-h2">This Wednesday.</h2>
			<div class="mt-8"><WednesdayCard clinic={next} /></div>
			<p class="mt-6 text-[var(--s-muted)]">
				Seats are {ugx(PRICES.clinicSeat.ugx)}. Booking checks you in and counts your Connection Miles: 10 Miles, plus 1 per
				verified check-in. Partner organisations: ask about free seats for your people.
			</p>
		</div>
		<div>
			<h3 class="font-serif text-3xl font-[420] tracking-[-0.02em]">Coming up</h3>
			<ul class="mt-4 divide-y divide-[var(--s-line)] border-y border-[var(--s-line)]">
				{#each data.upcoming as c}
					<li class="flex flex-wrap items-center justify-between gap-3 py-4">
						<span>
							<span class="font-semibold">{formatClinicDateShort(new Date(c.iso))}</span>
							<span class="text-[var(--s-muted)]"> · {c.format}{#if c.topic}: {c.topic}{/if}</span>
						</span>
						<a href={`/checkout/clinic?date=${c.iso}`} class="v-btn v-btn-ghost min-h-10 px-4 text-sm">Save your seat</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>
</Screen>

<Screen tone="teal" id="formats" full={false} label="Three formats">
	<h2 class="v-h2">Three formats.</h2>
	<ul class="mt-12 grid gap-10 lg:grid-cols-3">
		{#each formats as f}
			<li class="border-t border-[var(--s-line)] pt-6">
				<h3 class="font-serif text-3xl font-[420] tracking-[-0.02em]"><Term k={f.k}>{f.name}</Term></h3>
				<p class="mt-2 text-sm text-[var(--s-muted)]">{f.when}</p>
				<p class="mt-4">{f.what}</p>
				<p class="mt-4 text-sm text-[var(--s-muted)]">Builds: {f.builds}</p>
			</li>
		{/each}
	</ul>
</Screen>

<Screen tone="paper" id="run-of-show" full={false} label="Run of show">
	<div class="grid gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">The evening.</h2>
			<ol class="mt-8 divide-y divide-[var(--s-line)] border-y border-[var(--s-line)]">
				{#each runOfShow as [time, what, len]}
					<li class="grid grid-cols-[4rem_1fr_auto] gap-4 py-4">
						<span class="font-semibold">{time}</span><span>{what}</span><span class="text-[var(--s-muted)]">{len}</span>
					</li>
				{/each}
			</ol>
			<p class="mt-6 text-[var(--s-muted)]">
				The group's promise: themes are shared, never anyone's personal contributions without permission.
			</p>
		</div>
		<div>
			<h3 class="font-serif text-3xl font-[420] tracking-[-0.02em]">Your first clinic, in five steps.</h3>
			<ol class="mt-6 space-y-4">
				{#each ['Check in', 'Icebreaker', 'Main experience', 'Card Game', 'Reflect'] as step, i}
					<li class="flex items-center gap-4">
						<span class="flex size-10 shrink-0 items-center justify-center rounded-full bg-v-teal font-semibold text-v-paper">{i + 1}</span>
						<span class="text-lg">{step}</span>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</Screen>

<Screen tone="deep" id="calendar" full={false} label="The 52-Wednesday calendar">
	<h2 class="v-h2">52 Wednesdays in {data.year}.</h2>
	<p class="mt-4 max-w-2xl text-[var(--s-muted)]">Tap a dot to see the date, format, topic and venue.</p>

	<div class="mt-10 overflow-x-auto pb-2">
		<table class="w-full min-w-[46rem] border-collapse text-sm">
			<caption class="sr-only">#WellnessWednesday calendar for {data.year}</caption>
			<thead>
				<tr>
					<th scope="col" class="w-36 py-2 text-left font-normal text-[var(--s-muted)]"><span class="sr-only">Row</span></th>
					{#each data.calendar as m}<th scope="col" class="py-2 font-semibold">{m.label}</th>{/each}
				</tr>
			</thead>
			<tbody>
				{#each ROWS as row}
					<tr>
						<th scope="row" class="py-2 text-left font-normal text-[var(--s-muted)]">{row} Wednesday</th>
						{#each data.calendar as m}
							{@const c = m.rows[row]}
							<td class="py-2 text-center">
								{#if c}
									<button
										type="button"
										class="v-link mx-auto block size-6 rounded-full {c.format === 'Learn & Connect' ? 'bg-v-gold' : 'bg-v-paper'} {selected?.kind === 'clinic' && selected.clinic.iso === c.iso ? 'ring-2 ring-v-coral ring-offset-2 ring-offset-v-deep' : ''}"
										aria-label={`${formatClinicDate(new Date(c.iso))}, ${c.format}${c.topic ? `: ${c.topic}` : ''}`}
										onclick={() => (selected = { kind: 'clinic', clinic: c })}
									></button>
								{:else}
									<span class="mx-auto block size-6 rounded-full border border-dashed border-v-paper/25" aria-hidden="true"></span>
								{/if}
							</td>
						{/each}
					</tr>
				{/each}
				<tr>
					<th scope="row" class="py-2 text-left font-normal text-[var(--s-muted)]">Learn & Connect topic</th>
					{#each data.calendar as m}<td class="px-1 py-2 text-center text-xs leading-tight">{m.topic ?? ''}</td>{/each}
				</tr>
				<tr>
					<th scope="row" class="py-2 text-left font-normal text-[var(--s-muted)]">Share & Connect</th>
					{#each data.calendar as m}
						<td class="py-2 text-center">
							<button
								type="button"
								class="v-link mx-auto block size-6 rounded-full bg-v-coral"
								aria-label={`Share & Connect outreach, ${formatClinicDate(new Date(m.shareAndConnect))}`}
								onclick={() => (selected = { kind: 'share', iso: m.shareAndConnect })}
							></button>
						</td>
					{/each}
				</tr>
				<tr>
					<th scope="row" class="py-2 text-left font-normal text-[var(--s-muted)]">Events</th>
					{#each data.calendar as m}
						<td class="py-2 text-center">
							{#if m.event}
								<button
									type="button"
									class="v-link mx-auto block size-6 rotate-45 rounded-sm bg-v-paper"
									aria-label={`${m.event}, ${m.label}`}
									onclick={() => (selected = { kind: 'event', name: m.event!, month: m.label })}
								></button>
							{/if}
						</td>
					{/each}
				</tr>
			</tbody>
		</table>
	</div>

	<ul class="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--s-muted)]">
		<li class="flex items-center gap-2"><span class="size-3 rounded-full bg-v-paper"></span> Play & Connect</li>
		<li class="flex items-center gap-2"><span class="size-3 rounded-full bg-v-gold"></span> Learn & Connect</li>
		<li class="flex items-center gap-2"><span class="size-3 rounded-full bg-v-coral"></span> Share & Connect</li>
		<li class="flex items-center gap-2"><span class="size-3 rotate-45 rounded-sm bg-v-paper"></span> Event</li>
	</ul>

	<div class="mt-8 min-h-28 border border-[var(--s-line)] p-5" aria-live="polite">
		{#if !selected}
			<p class="text-[var(--s-muted)]">Tap a dot to see its details.</p>
		{:else if selected.kind === 'clinic'}
			<p class="font-serif text-3xl font-[420] tracking-[-0.02em]">{formatClinicDate(new Date(selected.clinic.iso))}</p>
			<p class="mt-1">
				{selected.clinic.format}{#if selected.clinic.topic}: {selected.clinic.topic}{/if} · {CLINIC_TIME} · {selected.clinic.venue}
			</p>
			<p class="mt-1 text-sm text-[var(--s-muted)]">Venue watch parties at Wellness Hubs, announced as venues join.</p>
			{#if data.bookable.includes(selected.clinic.iso)}
				<a href={`/checkout/clinic?date=${selected.clinic.iso}`} class="v-btn v-btn-primary mt-4 min-h-10 px-5 text-sm">Save your seat</a>
			{/if}
		{:else if selected.kind === 'share'}
			<p class="font-serif text-3xl font-[420] tracking-[-0.02em]">Share & Connect · {formatClinicDate(new Date(selected.iso))}</p>
			<p class="mt-1">Community outreach, 12:00 to 5:00 PM, run by <Term k="dci-angels" />.</p>
			<a href="/champions#angel" class="v-btn v-btn-primary mt-4 min-h-10 px-5 text-sm">Join the DCI Angels</a>
		{:else}
			<p class="font-serif text-3xl font-[420] tracking-[-0.02em]">{selected.name} · {selected.month} {data.year}</p>
			<p class="mt-1 text-[var(--s-muted)]">Date and venue are announced to the list first.</p>
		{/if}
	</div>
</Screen>

<Screen tone="paper" id="events" full={false} label="Events">
	<div class="grid gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">Events.</h2>
			<p class="v-lede mt-6">
				Endowment Fund Luncheons in January, April and July. The fourth gathering is the Mental Health Gala in October,
				around World Mental Health Day.
			</p>
		</div>
		<div>
			<h3 class="font-serif text-3xl font-[420] tracking-[-0.02em]">Also every weekday: <Term k="morning-movement" /></h3>
			<p class="mt-4 text-lg text-[var(--s-muted)]">
				7:00 to 8:00 AM, Monday to Friday. Dancing and meditation at Connection House, live-streamed.
			</p>
		</div>
	</div>
</Screen>

<Screen tone="teal" id="library" full={false} label="Content library">
	<h2 class="v-h2">Every past Wednesday, kept.</h2>
	{#if library.length > 0}
		<ul class="mt-10 divide-y divide-[var(--s-line)] border-y border-[var(--s-line)]">
			{#each library as item}
				<li class="flex flex-wrap items-center justify-between gap-3 py-4">
					<span><span class="font-semibold">{item.title}</span> <span class="text-[var(--s-muted)]">· {item.topic} · {item.date}</span></span>
					<a href={item.url} class="v-link inline-flex items-center gap-1 underline underline-offset-4" rel="noopener" target="_blank">Watch <ArrowRightIcon class="size-4" /></a>
				</li>
			{/each}
		</ul>
	{:else}
		<p class="v-lede mt-6">
			Sessions are recorded and will be listed here by topic as they happen. Join the list to hear when the first ones
			are up.
		</p>
	{/if}
	<div class="mt-10 max-w-2xl">
		<EnquiryForm
			topic="#WellnessWednesday reminders"
			submitLabel="Remind me each week"
			fixedMessage="Please send me the weekly #WellnessWednesday reminder."
			successText="Done. We will remind you each Tuesday."
		/>
	</div>
</Screen>
