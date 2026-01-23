// Disable SvelteKit's automatic scroll restoration
// This ensures the page always starts at the top
export function load() {
	return {};
}

// Reset scroll position on navigation
export const ssr = true;
