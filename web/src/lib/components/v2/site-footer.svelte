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

<footer data-tone="night" class="v-screen overflow-hidden">
	<div class="mx-auto max-w-[90rem] px-6 pt-24 pb-8 sm:px-10 lg:px-16">
		<LivesCounter />

		<div class="grid gap-14 lg:grid-cols-[1.5fr_1fr_1fr]">
			<div>
				<p class="v-label">Every Wednesday · 5:30 PM · Kampala</p>
				<p class="v-h2 mt-5">Own your <em>healing.</em></p>
				<button type="button" class="v-btn mt-10 bg-v-maroon text-v-paper" onclick={openHelp}>
					<LifebuoyIcon class="size-4" weight="bold" /> Get help now
				</button>
			</div>
			<nav aria-label="Pages">
				<p class="v-label">Explore</p>
				<ul class="mt-5 space-y-2.5">
					{#each pages as p}
						<li><a class="v-link v-underline" href={p.href}>{p.label}</a></li>
					{/each}
				</ul>
			</nav>
			<div>
				<p class="v-label">Talk to us</p>
				<div class="mt-5 space-y-2.5">
					<p><a class="v-link v-underline" href={`tel:${siteConfig.contacts.tele}`}>{siteConfig.contacts.teleDisplay}</a></p>
					<p><a class="v-link v-underline" href={`mailto:${siteConfig.contacts.email}`}>{siteConfig.contacts.email}</a></p>
					<p class="text-[var(--s-muted)]">{siteConfig.contacts.address}</p>
				</div>
			</div>
		</div>

		<p class="mt-20 border-t border-[var(--s-line)] pt-6 text-sm text-[var(--s-muted)]">{WELLBEING_LINE}</p>
		<div class="mt-3 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--s-muted)]">
			<p>© {new Date().getFullYear()} DCI Wellness Ltd (Deeper Connection Initiative) · Kampala, Uganda</p>
			<ul class="flex flex-wrap gap-5">
				{#each legal as l}
					<li><a class="v-link v-underline" href={l.href}>{l.label}</a></li>
				{/each}
			</ul>
		</div>
	</div>
	<!-- Signature: the name, set edge to edge. -->
	<p
		class="pointer-events-none -mb-[0.18em] text-center font-serif text-[18.5vw] leading-[0.8] font-[380] tracking-[-0.05em] whitespace-nowrap text-v-paper/[0.07] select-none"
		aria-hidden="true"
	>
		DCI Wellness
	</p>
</footer>
