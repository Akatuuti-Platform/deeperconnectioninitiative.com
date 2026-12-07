<script lang="ts">
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import ProofStrip from '$lib/components/v2/proof-strip.svelte';
	import EnquiryForm from '$lib/components/v2/enquiry-form.svelte';
	import VideoEmbed from '$lib/components/video-embed.svelte';
	import { AIRBNB_VIDEO_ID } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	const services = [
		{
			name: 'Programme design',
			gets: 'A mental health programme built around people, a calendar and measurement.',
			proof: 'The Connection House anchor partnership model'
		},
		{
			name: 'Guides and curricula',
			gets: 'Learner and facilitator guides written for a specific audience.',
			proof: 'A youth mental health learning guide for an international youth organisation'
		},
		{
			name: 'Custom toolkits and card games',
			gets: "Co-branded tools on DCI's licensed IP.",
			proof: 'The DCI toolkit, piloted at Ekisaakaate Kya Nnaabagereka'
		},
		{
			name: 'Custom dashboards',
			gets: "An organisation's own view of the Early Warning System, anonymised.",
			proof: 'Anchor partner dashboards'
		},
		{
			name: 'Champion training for teams',
			gets: 'Certified Community Champions inside the organisation.',
			proof: 'One Champion to 100 people'
		},
		{
			name: 'Policy and validation',
			gets: 'Review and input on mental health policy and practice.',
			proof: "Consulted on validating amendments to Uganda's Mental Health Act"
		}
	];

	const anchors = dciConfig.partners.anchors;
</script>

<Screen tone="teal" photo="/photos/partner-training-room.jpg" photoAlt="A DCI training session with a large group" eager label="Organisations">
	<h1 class="v-h1 max-w-4xl">We build mental health infrastructure.</h1>
	<p class="mt-6 max-w-2xl text-xl text-[var(--s-muted)]">
		For HR teams, insurers, banks, NGOs, schools and government: consultancy, custom dashboards, Champion training and
		anchor partnerships.
	</p>
	<div class="mt-8"><ProofStrip /></div>
	<a href="#consultation" class="v-btn v-btn-primary mt-10 px-6">Book a consultation</a>
</Screen>

<Screen tone="paper" id="services" full={false} label="Consultancy">
	<h2 class="v-h2">Six services.</h2>
	<ul class="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
		{#each services as s, i}
			<li class="border-t border-[var(--s-line)] pt-5">
				<p class="text-sm text-[var(--s-muted)]">0{i + 1}</p>
				<h3 class="mt-2 font-serif text-2xl font-semibold">{s.name}</h3>
				<p class="mt-2">{s.gets}</p>
				<p class="mt-3 text-sm text-[var(--s-muted)]">Proof: {s.proof}</p>
			</li>
		{/each}
	</ul>
	<p class="mt-12 max-w-2xl text-lg">
		Every engagement starts with a core scope, priced options, then anything else agreed separately.
	</p>
</Screen>

<Screen tone="night" id="ews" full={false} label="Early Warning System">
	<div class="grid gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">Spot. Steady. Connect. Refer.</h2>
			<p class="mt-6 text-lg text-[var(--s-muted)]">
				The <Term k="early-warning-system" />. After a 90-day baseline of a person's own entries, rapid mood changes are
				flagged. A de-escalation checklist comes straight away. With consent, their Champion is alerted, and the Champion
				refers to a verified professional. It does not diagnose.
			</p>
		</div>
		<div class="rounded-[2rem] border border-[var(--s-line)] p-6 sm:p-8">
			<h3 class="font-serif text-2xl font-semibold">Your custom dashboard</h3>
			<p class="mt-3">Anonymised participation, flags and referrals, as counts.</p>
			<p class="mt-5 text-sm font-semibold">You never see</p>
			<ul class="mt-2 space-y-1.5 text-[var(--s-muted)]">
				<li>Anyone's mood entries</li>
				<li>Who raised a flag</li>
				<li>Clinical details</li>
			</ul>
		</div>
	</div>
</Screen>

<Screen tone="paper" id="anchors" full={false} label="Anchor partnerships">
	<div class="grid gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">Anchor partnerships.</h2>
			<p class="mt-6 text-lg text-[var(--s-muted)]">
				An anchor brings three things together: <Term k="connection-house" /> as the home for clinics and training, your
				people trained as Champions, and a dashboard on the Early Warning System. #WellnessWednesday roles are licensed one
				partner at a time, so no anchor overlaps another.
			</p>
			<p class="mt-6">
				For leaders: <a class="v-link font-semibold underline underline-offset-4" href="/performance">Performance Blueprint</a>, coaching by
				application.
			</p>
		</div>
		<ul class="grid grid-cols-2 gap-4 self-start" aria-label="Anchor partners">
			{#if anchors.length > 0}
				{#each anchors as a}
					<li class="flex aspect-[3/2] items-center justify-center rounded-2xl border border-[var(--s-line)] p-4">
						<img src={a.logo} alt={a.name} class="max-h-full max-w-full object-contain" />
					</li>
				{/each}
			{:else}
				{#each Array(4) as _}
					<li class="flex aspect-[3/2] items-center justify-center rounded-2xl border border-dashed border-[var(--s-line)] text-sm text-[var(--s-muted)]">
						Anchor partner
					</li>
				{/each}
			{/if}
		</ul>
	</div>
	<div class="mt-16 max-w-3xl">
		<VideoEmbed videoId={AIRBNB_VIDEO_ID} title="The Airbnb of Mental Health" />
	</div>
</Screen>

<Screen tone="teal" id="consultation" full={false} label="Book a consultation">
	<div class="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
		<div>
			<h2 class="v-h2">Book a consultation.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">Tell us about your people. We reply within two working days.</p>
		</div>
		<EnquiryForm topic="Organisation" submitLabel="Book a consultation" phone organisation messageLabel="What would you like to build?" />
	</div>
</Screen>
