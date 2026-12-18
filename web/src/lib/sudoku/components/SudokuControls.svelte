<script lang="ts">
	import Button from '#lib/components/Button.svelte';

	import type { Difficulty } from '../types';
	import DifficultySelect from './DifficultySelect.svelte';

	let {
		level = $bindable(),
		loading,
		onGenerate
	}: {
		level: Difficulty;
		loading: boolean;
		onGenerate: () => void;
	} = $props();
</script>

<div class="controls">
	<DifficultySelect bind:level disabled={loading} />
	<Button variant="primary" onclick={onGenerate} disabled={loading}>
		{loading ? 'Generating…' : 'Generate'}
	</Button>
</div>

<style>
	.controls {
		display: grid;
		grid-template-columns: 1fr auto;
		align-items: end;
		gap: var(--space-3);
		margin-bottom: var(--space-5);
	}

	@media (max-width: 480px) {
		.controls {
			grid-template-columns: 1fr;
		}
	}
</style>
