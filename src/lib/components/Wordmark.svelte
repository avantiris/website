<script lang="ts">
	/*
	 * The name as a wordmark: AVANT leans forward in italics, IRIS stands
	 * upright, and the leaning T reaches over to touch the I.
	 *
	 * Size and colour come from the surrounding element. The typeface is
	 * always Inter (also on Apple devices), because the T–I join depends on
	 * the exact letter shapes.
	 */
	let { name }: { name: string } = $props();

	// "Avantiris" = "Avant" + "iris"
	const SPLIT = 5;
</script>

<span class="wordmark"><span class="avant">{name.slice(0, SPLIT)}</span>{name.slice(SPLIT)}</span>

<style>
	.wordmark {
		font-family: 'Inter Variable', sans-serif;
		font-weight: 600;
		/* Set tight, so the joined T and I do not stand out as the only close pair. */
		--tracking: -0.02em;
		letter-spacing: var(--tracking);
		text-transform: uppercase;
		white-space: nowrap;
	}

	.avant {
		font-style: italic;
		/*
		 * Pulls IRIS in until the crossbar of the slanted T meets the I:
		 * first the letter spacing after the T is taken back, then 0.08em more.
		 */
		margin-right: calc(-0.08em - var(--tracking));
	}
</style>
