
<header class="glass">
	<div class="header-inner">
		<div class="logo-section">
			<a href="/" class="logo">
				<span class="logo-text"
					>Abdul<span class="kit">Rehman</span></span
				>
			</a>
		</div>

		<nav>
			<ul>
				<li><a href="#home">Home</a></li>
				<li><a href="#about">About</a></li>
				<li><a href="#projects">Projects</a></li>
				<li><a href="#experience">Experience</a></li>
				<li><a href="#certifications">Certs</a></li>
				<li><a href="#contact">Contact</a></li>
			</ul>
		</nav>
	</div>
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

	.logo img {
		width: 1.5rem;
		height: 1.5rem;
	}

	.logo-text .kit {
		color: var(--color-primary);
	}

	nav ul {
		display: flex;
		gap: 2rem;
		list-style: none;
		margin: 0;
		padding: 0;
	}

	nav a {
		color: var(--color-text-dim);
		font-size: 0.85rem;
		font-weight: 600;
		transition: all 0.2s;
	}

	nav a:hover {
		color: var(--color-text);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.github-link img {
		width: 1.25rem;
		height: 1.25rem;
		opacity: 0.7;
		transition: opacity 0.2s;
	}

	.github-link:hover img {
		opacity: 1;
	}

	[data-theme="dark"] .github-link img {
		filter: invert(1);
	}

	@media (max-width: 768px) {
		nav {
			display: none;
		}
		.header-inner {
			padding: 0.75rem 1rem;
		}
	}
</style>
