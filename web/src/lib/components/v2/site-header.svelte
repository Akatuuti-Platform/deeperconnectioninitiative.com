<script lang="ts">
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { ArrowRightIcon, LifebuoyIcon, LockSimpleIcon, XIcon } from 'phosphor-svelte';
	import { MARK_SRC } from '$lib/components/dci-mark/paths';
	import { CLINIC_START, formatClinicDateShort, type Clinic } from '$lib/clinics';
	import { DOORS } from '$lib/dci';
	import { siteConfig } from '$lib/config/site';
	import { openHelp } from './help-state.svelte';
	import { trapTab } from './focus-trap';

	// Minimal chrome: the head mark, a status label for the next Wednesday
	// clinic, Get help, and a Menu that opens the four doors.
	let { clinic }: { clinic: Clinic } = $props();

	let open = $state(false);
	let menuButton: HTMLButtonElement | undefined = $state();
	let dialog: HTMLElement | undefined = $state();
	let lightScreens = $state(false);

	const status = $derived(
		`${formatClinicDateShort(new Date(clinic.iso))} · ${clinic.format} · ${CLINIC_START}`
	);

	$effect(() => {
		lightScreens = document.documentElement.dataset.screens === 'light';
	});

	// Close the Menu whenever the page changes.
	$effect(() => {
		void page.url.pathname;
		void page.url.hash;
		open = false;
	});

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		if (open) tick().then(() => dialog?.querySelector<HTMLElement>('a, button')?.focus());
	});

	function close(returnFocus = true) {
		open = false;
		if (returnFocus) menuButton?.focus();
	}

	function onKeydown(e: KeyboardEvent) {
		if (!open) return;
		if (e.key === 'Escape') close();
		trapTab(e, dialog);
	}

	function toggleScreens() {
		lightScreens = !lightScreens;
		const root = document.documentElement;
		if (lightScreens) root.dataset.screens = 'light';
		else delete root.dataset.screens;
		try {
			localStorage.setItem('dci-screens', lightScreens ? 'light' : 'dark');
		} catch {
			// Storage can be blocked; the choice then lasts for this visit only.
		}
	}

	function help() {
		close(false);
		openHelp();
	}
</script>

<svelte:window onkeydown={onKeydown} />

<header class="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
	<div
		class="mx-auto flex h-14 max-w-7xl items-center gap-3 rounded-full bg-v-night/88 pr-2 pl-2 text-v-paper shadow-dci-lift backdrop-blur-xl sm:gap-5 sm:pl-3"
	>
		<a href="/" class="v-link flex shrink-0 items-center gap-2.5 rounded-full" aria-label="DCI Wellness, home">
			<img src={MARK_SRC} alt="" class="size-10 rounded-full bg-v-paper object-contain p-0.5" />
			<span class="hidden font-serif text-lg font-semibold tracking-tight sm:inline">DCI Wellness</span>
		</a>

		<a
			href="/wellness-wednesday"
			class="v-link flex min-w-0 items-center gap-2 rounded-full text-sm text-v-paper/85 hover:text-v-paper"
			aria-label={`Next #WellnessWednesday clinic: ${status}`}
		>
			<span class="size-2 shrink-0 animate-pulse rounded-full bg-v-gold" aria-hidden="true"></span>
			<span class="truncate"><span class="hidden md:inline">Next clinic: </span>{status}</span>
		</a>

		<div class="ml-auto flex shrink-0 items-center gap-1.5">
			<button type="button" class="v-btn v-btn-ghost min-h-10 border-v-paper/30 px-3.5 py-1.5 text-sm sm:px-4" onclick={openHelp}>
				<LifebuoyIcon class="size-4" weight="bold" />
				<span>Get help</span>
			</button>
			<button
				bind:this={menuButton}
				type="button"
				class="v-btn min-h-10 bg-v-paper px-4 py-1.5 text-sm text-v-ink"
				aria-expanded={open}
				aria-controls="site-menu"
				onclick={() => (open = !open)}
			>
				Menu
			</button>
		</div>
	</div>
</header>

{#if open}
	<div
		bind:this={dialog}
		id="site-menu"
		role="dialog"
		aria-modal="true"
		aria-label="Menu"
		data-tone="night"
		class="v-screen fixed inset-0 z-[70] overflow-y-auto"
	>
		<div class="mx-auto flex min-h-full max-w-6xl flex-col px-5 pt-6 pb-10 sm:px-8">
			<div class="flex items-center justify-between">
				<a href="/" class="v-link flex items-center gap-2.5 rounded-full">
					<img src={MARK_SRC} alt="" class="size-10 rounded-full bg-v-paper object-contain p-0.5" />
					<span class="font-serif text-lg font-semibold">DCI Wellness</span>
				</a>
				<button type="button" class="v-btn v-btn-ghost min-h-11 px-4" onclick={() => close()}>
					<XIcon class="size-4" weight="bold" /> Close
				</button>
			</div>

			<nav aria-label="Four doors" class="mt-10 flex-1 sm:mt-16">
				<ul class="grid gap-x-10 gap-y-9 md:grid-cols-2">
					{#each DOORS as door}
						<li>
							<a href={door.href} class="v-link group inline-flex items-baseline gap-3 rounded-lg">
								<span class="font-serif text-5xl font-semibold tracking-tight sm:text-6xl">{door.label}</span>
								{#if door.locked}
									<LockSimpleIcon class="size-6 text-v-gold" weight="bold" aria-label="Members only" />
								{/if}
							</a>
							<p class="mt-1 text-sm text-[var(--s-muted)]">{door.who}</p>
							<ul class="mt-3 flex flex-wrap gap-2">
								{#each door.links as link}
									<li><a href={link.href} class="v-link v-chip hover:bg-v-paper/10">{link.label}</a></li>
								{/each}
							</ul>
						</li>
					{/each}
				</ul>
			</nav>

			<div class="mt-14 grid gap-6 border-t border-[var(--s-line)] pt-8 sm:grid-cols-[1fr_auto]">
				<ul class="flex flex-wrap gap-2">
					<li>
						<button type="button" class="v-btn bg-v-maroon px-5 text-v-paper" onclick={help}>
							<LifebuoyIcon class="size-4" weight="bold" /> Get help now
						</button>
					</li>
					<li><a href="/give" class="v-btn v-btn-ghost px-5">Give <ArrowRightIcon class="size-4" /></a></li>
					<li><a href="/our-story" class="v-btn v-btn-ghost px-5">Our story</a></li>
					<li><a href="/contact" class="v-btn v-btn-ghost px-5">Contact</a></li>
				</ul>
				<div class="flex flex-wrap items-center gap-3 text-sm text-[var(--s-muted)]">
					<button
						type="button"
						class="v-btn v-btn-ghost min-h-10 px-4 text-sm"
						aria-pressed={lightScreens}
						onclick={toggleScreens}
					>
						{lightScreens ? 'Light screens: on' : 'Light screens: off'}
					</button>
					<a class="v-link underline underline-offset-4" href={`tel:${siteConfig.contacts.tele}`}
						>{siteConfig.contacts.teleDisplay}</a
					>
				</div>
			</div>
		</div>
	</div>
{/if}
