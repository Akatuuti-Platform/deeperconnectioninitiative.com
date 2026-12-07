<script lang="ts">
	import Screen from '$lib/components/v2/screen.svelte';
	import EnquiryForm from '$lib/components/v2/enquiry-form.svelte';

	// Fifty founding memberships, by invitation. No price, no sign-up form,
	// no "remaining" counter: members appear only as numbers.
	const numbers = Array.from({ length: 50 }, (_, i) => `No. ${String(i + 1).padStart(2, '0')}`);
</script>

<Screen tone="night" photo="/photos/section7-venue.jpg" photoAlt="" photoPosition="center 30%" eager label="Connection House">
	<p class="text-sm text-[var(--s-muted)]">Members</p>
	<h1 class="v-h1 mt-4">Fifty. By invitation.</h1>
	<ul class="mt-10 space-y-2 font-serif text-2xl sm:text-3xl">
		<li>A home in Kampala.</li>
		<li>A table at every Wednesday.</li>
		<li>Names never published.</li>
	</ul>
	<p class="mt-10 text-sm text-[var(--s-muted)]">
		Connection House by Utalii Creative · Kampala · Opening January 2027
	</p>
	<a href="#introduction" class="v-btn v-btn-primary mt-8 px-6">Request an introduction</a>
</Screen>

<Screen tone="night" id="introduction" full={false} label="Request an introduction">
	<div class="grid gap-14 lg:grid-cols-[1fr_1.2fr]">
		<div>
			<h2 class="v-h2">Request an introduction.</h2>
			<p class="mt-5 text-lg text-[var(--s-muted)]">Every request is answered personally.</p>
			<ol class="mt-10 grid grid-cols-5 gap-x-3 gap-y-2 text-xs text-[var(--s-muted)] sm:text-sm" aria-label="Founding memberships, numbered 1 to 50">
				{#each numbers as n}<li>{n}</li>{/each}
			</ol>
		</div>
		<EnquiryForm
			topic="Connection House introduction"
			submitLabel="Request an introduction"
			phone
			introducedBy
			messageLabel="One line on why"
			successText="Thank you. Your request will be answered personally."
		/>
	</div>
</Screen>
