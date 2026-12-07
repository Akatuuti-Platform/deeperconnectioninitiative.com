<script lang="ts">
	import { enhance } from '$app/forms';

	// Posts to the existing contact action (/contact) with a topic, so every
	// enquiry lands in the same inbox: consultations, introductions and lists.
	let {
		topic,
		submitLabel,
		successText = 'Thank you. We will reply within two working days.',
		phone = false,
		organisation = false,
		introducedBy = false,
		messageLabel = 'How can we help?',
		/** Email captures send a fixed message instead of asking for one. */
		fixedMessage
	}: {
		topic: string;
		submitLabel: string;
		successText?: string;
		phone?: boolean;
		organisation?: boolean;
		introducedBy?: boolean;
		messageLabel?: string;
		fixedMessage?: string;
	} = $props();

	const uid = $props.id();
	let sending = $state(false);
	let sent = $state(false);
	let errors = $state<Record<string, string>>({});

	const field =
		'mt-1.5 w-full rounded-2xl border border-[var(--s-line)] bg-transparent px-4 py-3 text-base text-[var(--s-fg)] placeholder:text-[var(--s-muted)] focus:border-[var(--s-accent)] focus:outline-none focus:ring-2 focus:ring-[var(--s-accent)]/40';
</script>

{#if sent}
	<p role="status" class="rounded-2xl border border-[var(--s-line)] px-5 py-4 text-lg">{successText}</p>
{:else}
	<form
		method="POST"
		action="/contact"
		class="grid gap-4 sm:grid-cols-2"
		use:enhance={() => {
			sending = true;
			errors = {};
			return async ({ result }) => {
				sending = false;
				if (result.type === 'success') sent = true;
				else if (result.type === 'failure')
					errors = (result.data?.errors as Record<string, string>) ?? { form: 'Please try again.' };
				else errors = { form: 'Something went wrong. Please email us directly.' };
			};
		}}
	>
		<input type="hidden" name="topic" value={topic} />
		<input autocomplete="off" name="company" type="text" tabindex="-1" aria-hidden="true" class="hidden" />

		<label class="block">
			<span class="text-sm font-semibold">Name</span>
			<input id={`${uid}-name`} name="name" required autocomplete="name" class={field} />
			{#if errors.name}<span class="mt-1 block text-sm text-[var(--s-accent)]">{errors.name}</span>{/if}
		</label>
		<label class="block">
			<span class="text-sm font-semibold">Email</span>
			<input name="email" type="email" required autocomplete="email" class={field} />
			{#if errors.email}<span class="mt-1 block text-sm text-[var(--s-accent)]">{errors.email}</span>{/if}
		</label>
		{#if phone}
			<label class="block">
				<span class="text-sm font-semibold">Phone</span>
				<input name="phone" type="tel" autocomplete="tel" class={field} />
			</label>
		{/if}
		{#if organisation}
			<label class="block">
				<span class="text-sm font-semibold">Organisation</span>
				<input name="organisation" autocomplete="organization" class={field} />
			</label>
		{/if}
		{#if introducedBy}
			<label class="block">
				<span class="text-sm font-semibold">Who introduced you?</span>
				<input name="introducedBy" required class={field} />
			</label>
		{/if}

		{#if fixedMessage}
			<input type="hidden" name="message" value={fixedMessage} />
		{:else}
			<label class="block sm:col-span-2">
				<span class="text-sm font-semibold">{messageLabel}</span>
				<textarea name="message" required rows="3" class={field}></textarea>
				{#if errors.message}<span class="mt-1 block text-sm text-[var(--s-accent)]">{errors.message}</span>{/if}
			</label>
		{/if}

		{#if errors.form}<p role="alert" class="text-sm text-[var(--s-accent)] sm:col-span-2">{errors.form}</p>{/if}

		<div class="sm:col-span-2">
			<button type="submit" disabled={sending} class="v-btn v-btn-primary px-6 disabled:opacity-60">
				{sending ? 'Sending…' : submitLabel}
			</button>
		</div>
	</form>
{/if}
