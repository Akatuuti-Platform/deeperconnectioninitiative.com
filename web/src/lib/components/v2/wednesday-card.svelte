<script lang="ts">
	import { CLINIC_TIME, formatClinicDate, type Clinic } from '$lib/clinics';
	import { dciConfig } from '$lib/config/site';

	// The next clinic: date, format, topic, time.
	let { clinic }: { clinic: Clinic } = $props();
	const presenting = dciConfig.partners.presenting;
</script>

<div class="rounded-[1.75rem] border border-[var(--s-line)] p-6 sm:p-7">
	<p class="flex items-center gap-2 text-sm text-[var(--s-muted)]">
		<span class="size-2 animate-pulse rounded-full bg-v-coral" aria-hidden="true"></span>
		This Wednesday{#if presenting}, presented by {presenting}{/if}
	</p>
	<p class="mt-3 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
		{formatClinicDate(new Date(clinic.iso))}
	</p>
	<p class="mt-2 text-[var(--s-muted)]">
		{clinic.format}{#if clinic.topic}: {clinic.topic}{/if} · {CLINIC_TIME} · {clinic.venue}
	</p>
</div>
