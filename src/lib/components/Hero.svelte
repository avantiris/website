<script lang="ts">
	import Logo from './Logo.svelte';

	/*
	 * The opening screen: the mark, the name and one line – nothing else.
	 * A spotlight falls from above, and when the page loads a flare runs
	 * once across the name and leaves it lit.
	 */
	let { name, slogan }: { name: string; slogan: string } = $props();
</script>

<section class="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center">
	<div class="spotlight absolute inset-0" aria-hidden="true"></div>

	<div class="enter relative">
		<Logo animated class="mark h-12 md:h-16" />
	</div>

	<h1 class="enter relative mt-10 md:mt-14" style:--i={1}>
		<span class="name silver">{name}</span>
	</h1>

	<p class="enter relative mt-8 max-w-md text-lg text-balance text-neutral-400 md:max-w-xl md:text-2xl" style:--i={2}>
		{slogan}
	</p>

	<div class="hairline horizon absolute inset-x-0 bottom-0" aria-hidden="true"></div>
</section>

<style>
	/* Light from above, and a faint glow where the next section begins. */
	.spotlight {
		background:
			radial-gradient(60% 55% at 50% 0%, rgb(255 255 255 / 0.17), transparent 70%),
			radial-gradient(45% 25% at 50% 100%, rgb(255 255 255 / 0.07), transparent 70%);
	}

	section :global(.mark) {
		filter: drop-shadow(0 0 1.5rem rgb(255 255 255 / 0.45));
	}

	/*
	 * The gradient is three times as wide as the name and we look at one
	 * third of it. At rest that is the left third: silver – white – silver.
	 */
	.name {
		display: inline-block;
		font-size: clamp(2.5rem, 10.5vw, 9rem);
		font-weight: 600;
		line-height: 1;
		letter-spacing: 0.12em;
		/* The spacing also sits after the last letter; this re-centres the word. */
		text-indent: 0.12em;
		text-transform: uppercase;
		background-image: linear-gradient(
			100deg,
			#a1a1a6 0%,
			#fff 16%,
			#a1a1a6 33%,
			#fff 50%,
			#48484a 66%,
			#48484a 100%
		);
		background-size: 300% 100%;
		filter: drop-shadow(0 0 3.5rem rgb(255 255 255 / 0.25));
	}

	.horizon {
		box-shadow: 0 0 2.5rem 0.25rem rgb(255 255 255 / 0.2);
	}

	@media (prefers-reduced-motion: no-preference) {
		/* Starts on the dark right third and slides to the lit left one. */
		.name {
			animation: flare 2.6s 0.3s cubic-bezier(0.3, 0.6, 0.2, 1) both;
		}

		.spotlight {
			animation: dawn 2.4s ease-out both;
		}
	}

	@keyframes flare {
		from {
			background-position: 100% 0;
		}
	}

	@keyframes dawn {
		from {
			opacity: 0;
		}
	}
</style>
