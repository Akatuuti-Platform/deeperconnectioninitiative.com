<script lang="ts">
	import { PROOF } from '$lib/dci';
</script>

<!-- One line of credibility markers. Partner and client names join only once agreed. -->
<ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--s-muted)]" aria-label="Recognition">
	{#each PROOF as item}
		<li class="flex items-center gap-2">
			<span class="size-1.5 rounded-full bg-[var(--s-accent)]" aria-hidden="true"></span>{item}
		</li>
	{/each}
</ul>
