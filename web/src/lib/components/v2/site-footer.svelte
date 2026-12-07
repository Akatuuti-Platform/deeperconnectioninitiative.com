<script lang="ts">
	import { LifebuoyIcon } from 'phosphor-svelte';
	import { siteConfig } from '$lib/config/site';
	import { WELLBEING_LINE } from '$lib/dci';
	import { openHelp } from './help-state.svelte';
	import LivesCounter from './lives-counter.svelte';

	const pages = [
		{ label: 'Toolkit', href: '/toolkit' },
		{ label: '#WellnessWednesday', href: '/wellness-wednesday' },
		{ label: 'Champions', href: '/champions' },
		{ label: 'Organisations', href: '/organisations' },
		{ label: 'Connection House', href: '/connection-house' },
		{ label: 'Our story', href: '/our-story' },
		{ label: 'Performance Blueprint', href: '/performance' },
		{ label: 'Give', href: '/give' }
	];
	const legal = [
		{ label: 'Contact', href: '/contact' },
		{ label: 'Privacy', href: '/privacy' },
		{ label: 'Terms', href: '/terms' },
		{ label: 'Accessibility', href: '/accessibility' }
	];
</script>

<footer data-tone="night" class="v-screen">
	<div class="mx-auto max-w-6xl px-5 pt-20 pb-10 sm:px-8">
		<LivesCounter />

		<div class="mt-12 grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
			<div>
				<p class="font-serif text-3xl font-semibold tracking-tight">Own your healing.</p>
				<button type="button" class="v-btn mt-6 bg-v-maroon px-5 text-v-paper" onclick={openHelp}>
					<LifebuoyIcon class="size-4" weight="bold" /> Get help now
				</button>
			</div>
			<nav aria-label="Pages">
				<ul class="space-y-2.5">
					{#each pages as p}
						<li><a class="v-link hover:underline" href={p.href}>{p.label}</a></li>
					{/each}
				</ul>
			</nav>
			<div class="space-y-2.5">
				<p><a class="v-link hover:underline" href={`tel:${siteConfig.contacts.tele}`}>{siteConfig.contacts.teleDisplay}</a></p>
				<p><a class="v-link hover:underline" href={`mailto:${siteConfig.contacts.email}`}>{siteConfig.contacts.email}</a></p>
				<p class="text-[var(--s-muted)]">{siteConfig.contacts.address}</p>
			</div>
		</div>

		<p class="mt-14 border-t border-[var(--s-line)] pt-6 text-[var(--s-muted)]">{WELLBEING_LINE}</p>
		<div class="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--s-muted)]">
			<p>© {new Date().getFullYear()} DCI Wellness Ltd (Deeper Connection Initiative) · Kampala, Uganda</p>
			<ul class="flex flex-wrap gap-4">
				{#each legal as l}
					<li><a class="v-link underline-offset-4 hover:underline" href={l.href}>{l.label}</a></li>
				{/each}
			</ul>
		</div>
	</div>
</footer>
