<script>
	import Header from "./Header.svelte";
	import "./layout.css";

	let { children } = $props();
</script>

<div class="app">
	<Header />

	<div class="tw-container">
		<div class="tw-gutter left"></div>

		<div class="tw-content">
			{@render children()}
		</div>

		<div class="tw-gutter right"></div>
	</div>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}
</style>
