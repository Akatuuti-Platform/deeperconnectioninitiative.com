<script lang="ts">
	import { dciConfig, siteConfig } from '$lib/config/site';

	// Phase 1: the verified Professional Champion network as a list. Phase 2 adds search.
	const pros = dciConfig.professionals;
</script>

{#if pros.length > 0}
	<ul class="divide-y divide-[var(--s-line)]">
		{#each pros as p}
			<li class="py-3">
				<p class="font-semibold">{p.name}</p>
				<p class="text-sm text-[var(--s-muted)]">{p.role} · {p.location} · {p.contact}</p>
			</li>
		{/each}
	</ul>
{:else}
	<p class="text-[var(--s-muted)]">
		We are verifying our network of counsellors and psychologists. Until the list is published, call
		<a class="v-link font-semibold underline underline-offset-4" href={`tel:${siteConfig.contacts.tele}`}
			>{siteConfig.contacts.teleDisplay}</a
		>
		or email
		<a class="v-link font-semibold underline underline-offset-4" href={`mailto:${siteConfig.contacts.email}`}
			>{siteConfig.contacts.email}</a
		> and we will connect you by need, location and fit.
	</p>
{/if}
