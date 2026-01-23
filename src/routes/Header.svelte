<script lang="ts">
	let mobileMenuOpen = $state(false);

	function toggleMenu() {
		mobileMenuOpen = !mobileMenuOpen;
	}

	function closeMenu() {
		mobileMenuOpen = false;
	}
</script>

<header class="glass">
	<div class="header-inner">
		<div class="logo-section">
			<a href="/" class="logo">
				<span class="logo-text"
					>Abdul<span class="kit">Rehman</span></span
				>
			</a>
		</div>

		<nav class="desktop-nav">
			<ul>
				<li><a href="#home">Home</a></li>
				<li><a href="#about">About</a></li>
				<li><a href="#projects">Projects</a></li>
				<li><a href="#experience">Experience</a></li>
				<li><a href="#certifications">Certs</a></li>
				<li><a href="#contact">Contact</a></li>
			</ul>
		</nav>

		<button class="hamburger" onclick={toggleMenu} aria-label="Toggle menu">
			<span class="hamburger-line" class:open={mobileMenuOpen}></span>
			<span class="hamburger-line" class:open={mobileMenuOpen}></span>
			<span class="hamburger-line" class:open={mobileMenuOpen}></span>
		</button>
	</div>

	{#if mobileMenuOpen}
		<nav class="mobile-nav">
			<ul>
				<li><a href="#home" onclick={closeMenu}>Home</a></li>
				<li><a href="#about" onclick={closeMenu}>About</a></li>
				<li><a href="#projects" onclick={closeMenu}>Projects</a></li>
				<li><a href="#experience" onclick={closeMenu}>Experience</a></li>
				<li><a href="#certifications" onclick={closeMenu}>Certs</a></li>
				<li><a href="#contact" onclick={closeMenu}>Contact</a></li>
			</ul>
		</nav>
	{/if}
</header>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: 100;
		width: 100%;
		border-bottom: 1px solid var(--color-border);
	}

	.header-inner {
		max-width: var(--column-width);
		margin: 0 auto;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 0.75rem 2rem;
	}

	.logo-section .logo {
		display: flex;
		align-items: center;
		gap: 0.6rem;
		color: var(--color-text);
		font-weight: 700;
		font-size: 1.1rem;
	}

	.logo-text .kit {
		color: var(--color-primary);
	}

	.desktop-nav ul {
		display: flex;
		gap: 2rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.desktop-nav a {
		color: var(--color-text-dim);
		font-size: 0.85rem;
		font-weight: 600;
		transition: all 0.2s;
	}

	.desktop-nav a:hover {
		color: var(--color-text);
	}

	/* Hamburger Menu Button */
	.hamburger {
		display: none;
		flex-direction: column;
		justify-content: center;
		gap: 5px;
		width: 28px;
		height: 28px;
		background: none;
		border: none;
		cursor: pointer;
		padding: 0;
	}

	.hamburger-line {
		display: block;
		width: 100%;
		height: 2px;
		background: var(--color-text);
		transition: all 0.3s ease;
	}

	.hamburger-line.open:nth-child(1) {
		transform: rotate(45deg) translate(5px, 5px);
	}

	.hamburger-line.open:nth-child(2) {
		opacity: 0;
	}

	.hamburger-line.open:nth-child(3) {
		transform: rotate(-45deg) translate(5px, -5px);
	}

	/* Mobile Navigation */
	.mobile-nav {
		display: none;
		padding: 1rem 2rem 1.5rem;
		border-top: 1px solid var(--color-border);
		background: var(--header-bg);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);
	}

	.mobile-nav ul {
		display: flex;
		flex-direction: column;
		gap: 0;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	.mobile-nav li {
		border-bottom: 1px solid var(--color-border);
	}

	.mobile-nav li:last-child {
		border-bottom: none;
	}

	.mobile-nav a {
		display: block;
		padding: 0.875rem 0;
		color: var(--color-text-dim);
		font-size: 0.95rem;
		font-weight: 600;
		transition: all 0.2s;
	}

	.mobile-nav a:hover {
		color: var(--color-primary);
	}

	@media (max-width: 768px) {
		.desktop-nav {
			display: none;
		}
		.hamburger {
			display: flex;
		}
		.mobile-nav {
			display: block;
		}
		.header-inner {
			padding: 0.75rem 1rem;
		}
		.mobile-nav {
			padding: 1rem 1rem 1.5rem;
		}
	}
</style>
