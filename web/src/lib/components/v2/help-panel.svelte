<script lang="ts">
	import { tick } from 'svelte';
	import { XIcon } from 'phosphor-svelte';
	import { dciConfig } from '$lib/config/site';
	import { help, closeHelp } from './help-state.svelte';
	import { trapTab } from './focus-trap';
	import ProfessionalList from './professional-list.svelte';

	// Get help: slides up from the header button on every page.
	const h = dciConfig.help;
	const showNumbers = h.verified && h.emergency.number && h.helpline.number;
	let panel: HTMLElement | undefined = $state();
	let returnTo: HTMLElement | null = null;

	$effect(() => {
		if (help.open) {
			returnTo = document.activeElement as HTMLElement | null;
			document.body.style.overflow = 'hidden';
			tick().then(() => panel?.querySelector<HTMLElement>('[data-autofocus]')?.focus());
		} else {
			document.body.style.overflow = '';
			returnTo?.focus();
			returnTo = null;
		}
	});

	function onKeydown(e: KeyboardEvent) {
		if (!help.open) return;
		if (e.key === 'Escape') closeHelp();
		trapTab(e, panel);
	}
</script>

<svelte:window onkeydown={onKeydown} />

{#if help.open}
	<div class="fixed inset-0 z-[90] flex items-end justify-center sm:items-center">
		<button
			type="button"
			class="absolute inset-0 bg-v-ink/60 backdrop-blur-sm"
			aria-label="Close Get help"
			tabindex="-1"
			onclick={closeHelp}
		></button>
		<div
			bind:this={panel}
			role="dialog"
			aria-modal="true"
			aria-labelledby="help-title"
			data-tone="paper"
			class="v-screen relative max-h-[90svh] w-full max-w-lg overflow-y-auto rounded-t-[2rem] p-6 shadow-dci-panel sm:rounded-[2rem] sm:p-8"
		>
			<button
				type="button"
				data-autofocus
				onclick={closeHelp}
				class="v-btn v-btn-ghost absolute top-4 right-4 min-h-11 px-3"
				aria-label="Close"
			>
				<XIcon class="size-5" weight="bold" />
			</button>
			<h2 id="help-title" class="pr-14 font-serif text-3xl font-semibold tracking-tight">Get help now</h2>

			{#if showNumbers}
				<ul class="mt-6 space-y-3">
					{#each [h.emergency, h.helpline] as c}
						<li>
							<a
								href={`tel:${c.number.replace(/\s/g, '')}`}
								class="v-link flex items-center justify-between rounded-2xl bg-v-maroon px-5 py-4 text-v-paper"
							>
								<span>{c.label}</span><span class="text-lg font-semibold">{c.number}</span>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="mt-6 rounded-2xl bg-v-maroon px-5 py-4 text-lg font-semibold text-v-paper">
					If you are in danger, call your local emergency number.
				</p>
			{/if}

			<h3 class="mt-8 font-serif text-xl font-semibold">Find a professional</h3>
			<div class="mt-3">
				<ProfessionalList />
			</div>
			<p class="mt-6 text-sm text-[var(--s-muted)]">
				DCI supports wellbeing and connects people to verified professionals. We do not provide emergency or
				clinical care.
			</p>
		</div>
	</div>
{/if}
