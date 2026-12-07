<script lang="ts">
	import { PROOF } from '$lib/dci';
</script>

<!-- One line of credibility markers. Partner and client names join only once agreed. -->
<ul
	class="flex flex-col gap-3 text-[0.7rem] font-medium tracking-[0.16em] text-[var(--s-muted)] uppercase sm:flex-row sm:flex-wrap sm:gap-0 sm:divide-x sm:divide-[var(--s-line)]"
	aria-label="Recognition"
>
	{#each PROOF as item}
		<li class="sm:px-5 sm:first:pl-0">{item}</li>
	{/each}
</ul>
