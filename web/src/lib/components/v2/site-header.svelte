<script lang="ts">
	import { tick } from 'svelte';
	import { page } from '$app/state';
	import { LockSimpleIcon } from 'phosphor-svelte';
	import { MARK_SRC } from '$lib/components/dci-mark/paths';
	import { CLINIC_START, formatClinicDateShort, type Clinic } from '$lib/clinics';
	import { DOORS } from '$lib/dci';
	import { siteConfig } from '$lib/config/site';
	import { openHelp } from './help-state.svelte';
	import { trapTab } from './focus-trap';

	// Minimal chrome: the head mark, a status label for the next Wednesday
	// clinic, Get help, and a Menu that opens the four doors. No bar: the
	// header takes the colours of whichever screen is beneath it, steps aside
	// while you read down the page and returns as soon as you scroll back up.
	let { clinic }: { clinic: Clinic } = $props();

	let open = $state(false);
	let menuButton: HTMLButtonElement | undefined = $state();
	let dialog: HTMLElement | undefined = $state();
	let lightScreens = $state(false);
	let onDark = $state(true);
	let tint = $state('transparent');
	let scrolled = $state(false);
	let hidden = $state(false);
	let activeDoor = $state(0);

	const status = $derived(
		`${formatClinicDateShort(new Date(clinic.iso))} · ${clinic.format} · ${CLINIC_START}`
	);

	$effect(() => {
		lightScreens = document.documentElement.dataset.screens === 'light';
	});

	// Read the screen under the header and follow its tone.
	$effect(() => {
		let lastY = window.scrollY;
		let frame = 0;
		const header = document.getElementById('site-header');

		function sample() {
			frame = 0;
			const y = window.scrollY;
			scrolled = y > 24;
			hidden = y > 160 && y > lastY + 2 && !open;
			if (y < lastY - 2) hidden = false;
			lastY = y;

			const under = document
				.elementsFromPoint(window.innerWidth / 2, 40)
				.find((el) => !header?.contains(el))
				?.closest<HTMLElement>('[data-tone]');
			if (under) {
				const styles = getComputedStyle(under);
				const bg = styles.getPropertyValue('--s-bg').trim();
				const fg = styles.getPropertyValue('--s-fg').trim();
				onDark = fg.toLowerCase() !== styles.getPropertyValue('--v-ink').trim().toLowerCase();
				tint = bg || 'transparent';
			} else {
				onDark = false;
				tint = 'var(--v-paper)';
			}
		}
		const onScroll = () => {
			if (!frame) frame = requestAnimationFrame(sample);
		};
		sample();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
		return () => {
			window.removeEventListener('scroll', onScroll);
			window.removeEventListener('resize', onScroll);
			cancelAnimationFrame(frame);
		};
	});

	// Close the Menu whenever the page changes.
	$effect(() => {
		void page.url.pathname;
		void page.url.hash;
		open = false;
	});

	$effect(() => {
		document.body.style.overflow = open ? 'hidden' : '';
		if (open) tick().then(() => dialog?.querySelector<HTMLElement>('[data-autofocus]')?.focus());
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

<header
	id="site-header"
	class="fixed inset-x-0 top-0 z-50 transition-[transform,background-color,color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] {onDark
		? 'text-v-paper'
		: 'text-v-ink'} {hidden ? '-translate-y-full' : ''}"
	style:background-color={scrolled ? `color-mix(in srgb, ${tint} 82%, transparent)` : 'transparent'}
	style:backdrop-filter={scrolled ? 'blur(14px) saturate(1.2)' : 'none'}
>
	<div class="mx-auto flex h-[4.5rem] max-w-[90rem] items-center gap-4 px-6 sm:h-20 sm:px-10 lg:px-16">
		<a href="/" class="v-link group flex shrink-0 items-center gap-3" aria-label="DCI Wellness, home">
			<img
				src={MARK_SRC}
				alt=""
				class="size-9 rounded-full bg-v-paper object-contain p-0.5 transition-transform duration-500 group-hover:rotate-[-8deg]"
			/>
			<span class="hidden text-[0.78rem] font-semibold tracking-[0.2em] uppercase sm:inline">DCI Wellness</span>
		</a>

		<a
			href="/wellness-wednesday"
			class="v-link group mx-auto hidden min-w-0 items-center gap-2.5 md:flex"
			aria-label={`Next #WellnessWednesday clinic: ${status}`}
		>
			<span class="v-glow size-1.5 shrink-0 rounded-full bg-v-gold" aria-hidden="true"></span>
			<span class="v-underline truncate text-[0.7rem] font-medium tracking-[0.18em] uppercase opacity-80 group-hover:opacity-100">
				Next clinic · {status}
			</span>
		</a>

		<div class="ml-auto flex shrink-0 items-center gap-6 text-[0.75rem] font-semibold tracking-[0.18em] uppercase md:ml-0">
			<button type="button" class="v-link v-underline" onclick={openHelp}>Get help</button>
			<button
				bind:this={menuButton}
				type="button"
				class="v-link group flex items-center gap-3"
				aria-expanded={open}
				aria-controls="site-menu"
				onclick={() => (open = !open)}
			>
				<span>Menu</span>
				<span class="flex w-6 flex-col gap-[5px]" aria-hidden="true">
					<span class="h-px w-full bg-current transition-transform duration-500 group-hover:translate-x-1"></span>
					<span class="h-px w-2/3 self-end bg-current transition-[width] duration-500 group-hover:w-full"></span>
				</span>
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
		class="v-screen v-menu fixed inset-0 z-[70] overflow-y-auto"
	>
		<button
			type="button"
			data-autofocus
			class="v-link group absolute top-5 right-6 z-10 flex h-14 items-center gap-3 text-[0.75rem] font-semibold tracking-[0.18em] text-v-paper uppercase sm:right-10 lg:right-16"
			onclick={() => close()}
		>
			Close
			<span class="relative block size-5" aria-hidden="true">
				<span class="absolute top-1/2 left-0 h-px w-full rotate-45 bg-current transition-transform duration-500 group-hover:rotate-[135deg]"></span>
				<span class="absolute top-1/2 left-0 h-px w-full -rotate-45 bg-current transition-transform duration-500 group-hover:rotate-45"></span>
			</span>
		</button>
		<div class="grid min-h-full lg:grid-cols-[1.25fr_1fr]">
			<div class="flex flex-col px-6 pt-5 pb-10 sm:px-10 lg:px-16">
				<div class="flex h-14 items-center justify-between">
					<a href="/" class="v-link flex items-center gap-3">
						<img src={MARK_SRC} alt="" class="size-9 rounded-full bg-v-paper object-contain p-0.5" />
						<span class="text-[0.78rem] font-semibold tracking-[0.2em] uppercase">DCI Wellness</span>
					</a>
				</div>

				<nav aria-label="Four doors" class="mt-10 flex-1 sm:mt-14">
					<ol class="space-y-7 sm:space-y-9">
						{#each DOORS as door, i}
							<li class="v-menu-item" style:--d={`${120 + i * 70}ms`}>
								<div class="flex items-baseline gap-5">
									<span class="v-label w-6 shrink-0">0{i + 1}</span>
									<div>
										<a
											href={door.href}
											class="v-link group inline-flex items-baseline gap-4"
											onmouseenter={() => (activeDoor = i)}
											onfocus={() => (activeDoor = i)}
										>
											<span
												class="font-serif text-[clamp(2.6rem,6.5vw,5.5rem)] leading-[0.95] font-[380] tracking-[-0.035em] transition-[opacity,transform] duration-500 group-hover:translate-x-2 {activeDoor ===
												i
													? 'opacity-100'
													: 'opacity-55'}"
											>
												{door.label}
											</span>
											{#if door.locked}
												<LockSimpleIcon class="size-5 text-v-gold" weight="bold" aria-label="Members only" />
											{/if}
										</a>
										<p class="v-label mt-2">{door.who}</p>
										<ul class="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
											{#each door.links as link}
												<li>
													<a href={link.href} class="v-link v-underline opacity-85 hover:opacity-100" onfocus={() => (activeDoor = i)}
														>{link.label}</a
													>
												</li>
											{/each}
										</ul>
									</div>
								</div>
							</li>
						{/each}
					</ol>
				</nav>

				<div
					class="v-menu-item mt-14 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t border-[var(--s-line)] pt-7"
					style:--d="440ms"
				>
					<ul class="flex flex-wrap gap-x-7 gap-y-3 text-[0.75rem] font-semibold tracking-[0.18em] uppercase">
						<li><button type="button" class="v-link v-underline text-v-gold" onclick={help}>Get help now</button></li>
						<li><a href="/give" class="v-link v-underline">Give</a></li>
						<li><a href="/our-story" class="v-link v-underline">Our story</a></li>
						<li><a href="/contact" class="v-link v-underline">Contact</a></li>
					</ul>
					<div class="flex flex-wrap items-center gap-6 text-sm text-[var(--s-muted)]">
						<button type="button" class="v-link v-underline" aria-pressed={lightScreens} onclick={toggleScreens}>
							Light screens: {lightScreens ? 'on' : 'off'}
						</button>
						<a class="v-link v-underline" href={`tel:${siteConfig.contacts.tele}`}>{siteConfig.contacts.teleDisplay}</a>
					</div>
				</div>
			</div>

			<!-- Photo of the door in focus, on wide screens. -->
			<div class="relative hidden overflow-hidden lg:block" aria-hidden="true">
				{#each DOORS as door, i}
					<img
						src={door.photo}
						alt=""
						class="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] {activeDoor ===
						i
							? 'scale-100 opacity-100'
							: 'scale-110 opacity-0'}"
					/>
				{/each}
				<div class="absolute inset-0 bg-gradient-to-r from-v-night via-v-night/30 to-transparent"></div>
			</div>
		</div>
	</div>
{/if}

<style>
	.v-menu {
		animation: menu-in 600ms cubic-bezier(0.16, 1, 0.3, 1) both;
	}
	.v-menu-item {
		animation: item-in 900ms cubic-bezier(0.16, 1, 0.3, 1) both;
		animation-delay: var(--d, 0ms);
	}
	@keyframes menu-in {
		from {
			clip-path: inset(0 0 100% 0);
		}
		to {
			clip-path: inset(0 0 0 0);
		}
	}
	@keyframes item-in {
		from {
			opacity: 0;
			transform: translateY(32px);
		}
		to {
			opacity: 1;
			transform: none;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.v-menu,
		.v-menu-item {
			animation: none;
		}
	}
</style>
