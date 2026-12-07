<script lang="ts">
	// A single typewriter-style line, typed out once when it scrolls into view.
	let { text, class: className = '' }: { text: string; class?: string } = $props();
	let el: HTMLElement | undefined = $state();
	let shown = $state(Infinity); // full text until the effect starts typing (SSR, reduced motion)

	$effect(() => {
		if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		shown = 0;
		let timer: ReturnType<typeof setInterval> | undefined;
		const io = new IntersectionObserver(([entry]) => {
			if (!entry.isIntersecting) return;
			io.disconnect();
			timer = setInterval(() => {
				shown += 1;
				if (shown >= text.length) clearInterval(timer);
			}, 70);
		});
		io.observe(el);
		return () => {
			io.disconnect();
			clearInterval(timer);
		};
	});
</script>

<p bind:this={el} class="v-type {className}" aria-label={text}>
	<span aria-hidden="true">{text.slice(0, shown)}<span class="caret">_</span></span>
</p>

<style>
	.caret {
		animation: blink 1s steps(1) infinite;
	}
	@keyframes blink {
		50% {
			opacity: 0;
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.caret {
			animation: none;
		}
	}
</style>
