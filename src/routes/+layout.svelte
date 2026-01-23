<script>
	import { onMount } from "svelte";
	import { afterNavigate } from "$app/navigation";
	import Header from "./Header.svelte";
	import "./layout.css";

	let { children } = $props();

	// Ensure page starts at top on initial load
	onMount(() => {
		if (!window.location.hash) {
			setTimeout(() => {
				window.scrollTo({ top: 0, left: 0, behavior: "instant" });
			}, 0);
		}
	});

	// Reset scroll on navigation (unless navigating to a hash)
	afterNavigate(({ to }) => {
		if (!to?.url.hash) {
			window.scrollTo({ top: 0, left: 0, behavior: "instant" });
		}
	});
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
