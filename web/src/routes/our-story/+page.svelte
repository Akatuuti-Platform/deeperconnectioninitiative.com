<script lang="ts">
	import Screen from '$lib/components/v2/screen.svelte';
	import Term from '$lib/components/v2/term.svelte';
	import ProofStrip from '$lib/components/v2/proof-strip.svelte';
	import LivesCounter from '$lib/components/v2/lives-counter.svelte';
	import VideoEmbed from '$lib/components/video-embed.svelte';
	import { AIRBNB_VIDEO_ID, MILES_TABLE } from '$lib/dci';
	import { dciConfig } from '$lib/config/site';

	const leaderboard = dciConfig.leaderboard;
</script>

<Screen tone="paper" eager label="Our story">
	<div class="grid items-center gap-12 lg:grid-cols-[1.2fr_1fr]">
		<div>
			<h1 class="v-h1">The quality of your relationships determines the quality of your life.</h1>
			<p class="mt-8 max-w-xl text-xl text-[var(--s-muted)]">
				Stress has an origin story. When people can see where theirs began, they stop believing they are broken.
			</p>
		</div>
		<figure>
			<img src="/photos/ann-banya.jpg" alt="Ann Banya" class="aspect-[4/5] w-full rounded-[2rem] object-cover object-top" />
			<figcaption class="mt-3 text-sm text-[var(--s-muted)]">
				Ann Banya, DCI's mental health specialist, with more than 40 years in early child development.
			</figcaption>
		</figure>
	</div>
</Screen>

<Screen tone="teal" full={false} label="Africa first">
	<div class="grid gap-12 lg:grid-cols-2">
		<h2 class="v-h2">Built in Africa, for Africa first.</h2>
		<div class="space-y-5 text-lg">
			<p>
				There was a gap between the people who can help and the people who need help. DCI builds the infrastructure that
				closes it: tools people hold in their hands, a weekly place to practise connection, trained Champions, and an Early
				Warning System that helps someone notice early.
			</p>
			<p class="text-[var(--s-muted)]">
				DCI is to mental health what Airbnb is to hospitality: we don't provide the support, we build the infrastructure that
				lets communities own it.
			</p>
		</div>
	</div>
	<div class="mt-14 max-w-3xl">
		<VideoEmbed videoId={AIRBNB_VIDEO_ID} title="The Airbnb of Mental Health" />
	</div>
</Screen>

<Screen tone="paper" id="miles" full={false} label="Connection Miles">
	<div class="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
		<div>
			<h2 class="v-h2">Connection Miles.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">
				1 <Term k="connection-miles">Connection Mile</Term> = 1 life meaningfully impacted, verified by check-ins. Every
				action on this site shows the lives it reaches.
			</p>
			<div class="mt-8"><LivesCounter /></div>
			<p class="mt-6 text-sm text-[var(--s-muted)]">The Early Warning System itself carries no Miles value.</p>
		</div>
		<table class="w-full self-start text-left">
			<caption class="sr-only">How Connection Miles are earned</caption>
			<thead>
				<tr class="border-b border-[var(--s-line)] text-sm text-[var(--s-muted)]">
					<th scope="col" class="py-3 font-normal">Action</th>
					<th scope="col" class="py-3 font-normal">Connection Miles</th>
				</tr>
			</thead>
			<tbody>
				{#each MILES_TABLE as row}
					<tr class="border-b border-[var(--s-line)]">
						<td class="py-3 pr-4">{row.action}</td>
						<td class="py-3 font-semibold">{row.miles}</td>
					</tr>
				{/each}
			</tbody>
		</table>
	</div>
</Screen>

<Screen tone="maroon" id="endowment-fund" full={false} label="Mental Health Endowment Fund">
	<div class="grid gap-12 lg:grid-cols-2">
		<div>
			<h2 class="v-h2">The Mental Health Endowment Fund.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">
				10% of every toolkit sale funds community outreach, toolkits and Champion scholarships.
			</p>
			<a href="/give" class="v-btn v-btn-primary mt-8 px-6">Give</a>
		</div>
		{#if leaderboard.length > 0}
			<div>
				<h3 class="font-serif text-2xl font-semibold">Leaderboard</h3>
				<ol class="mt-4 divide-y divide-[var(--s-line)] border-y border-[var(--s-line)]">
					{#each leaderboard as entry, i}
						<li class="flex items-center justify-between gap-4 py-3">
							<span>{i + 1}. {entry.name} <span class="text-sm text-[var(--s-muted)]">· {entry.kind}</span></span>
							<span class="font-semibold">{entry.miles.toLocaleString('en-US')} Miles</span>
						</li>
					{/each}
				</ol>
			</div>
		{/if}
	</div>
</Screen>

<Screen tone="paper" id="proof" full={false} label="Recognition">
	<h2 class="v-h2">Recognition.</h2>
	<div class="mt-8" data-tone="paper"><ProofStrip /></div>
	<a href="/our-story#miles" class="v-btn v-btn-primary mt-10 px-6">See how to earn Miles</a>
</Screen>
