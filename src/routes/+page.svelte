<script lang="ts">
	import { onMount } from "svelte";
	import ThemeSwitcher from "./ThemeSwitcher.svelte";
	import { portfolio } from "$lib/data";

	let displayText = $state("");
	let showScrollTop = $state(false);
	let showAllProjects = $state(false);

	// Show only 4 projects initially
	// Show only 4 projects initially
	let visibleProjects = $derived(
		showAllProjects ? portfolio.projects : portfolio.projects.slice(0, 4),
	);

	// Force scroll to top on page load
	function forceScrollToTop() {
		if (!window.location.hash) {
			window.scrollTo(0, 0);
			document.documentElement.scrollTop = 0;
			document.body.scrollTop = 0;
			
			// Also scroll the hero section into view
			const heroSection = document.getElementById('home');
			if (heroSection) {
				heroSection.scrollIntoView({ behavior: 'instant', block: 'start' });
			}
		}
	}

	// Typing animation
	onMount(() => {
		// Immediately scroll to top
		forceScrollToTop();
		
		// Keep forcing scroll for a bit to override any late content
		const intervals = [0, 50, 100, 200, 300, 500, 1000];
		intervals.forEach(delay => {
			setTimeout(forceScrollToTop, delay);
		});

		let charIndex = 0;
		let currentTextIndex = 0;
		let isDeleting = false;

		function type() {
			const currentText = portfolio.animatedTitles[currentTextIndex];

			if (!isDeleting && charIndex <= currentText.length) {
				displayText = currentText.substring(0, charIndex);
				charIndex++;
				setTimeout(type, 150);
			} else if (!isDeleting && charIndex > currentText.length) {
				isDeleting = true;
				setTimeout(type, 2000);
			} else if (isDeleting && charIndex > 0) {
				displayText = currentText.substring(0, charIndex - 1);
				charIndex--;
				setTimeout(type, 100);
			} else if (isDeleting && charIndex === 0) {
				isDeleting = false;
				currentTextIndex =
					(currentTextIndex + 1) % portfolio.animatedTitles.length;
				setTimeout(type, 500);
			}
		}

		type();

		// Scroll to top button visibility
		const handleScroll = () => {
			showScrollTop = window.scrollY > 300;
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	});

	function scrollToTop() {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}

	function toggleProjects() {
		showAllProjects = !showAllProjects;
	}
</script>

<svelte:head>
	<title>{portfolio.name} | {portfolio.title}</title>
</svelte:head>

<!-- Hero Section -->
<section id="home" class="hero">
	<div class="hero-badge">{portfolio.title}</div>

	<h1 class="hero-title">
		{portfolio.name}<br />
		<span class="hero-highlight typing-text"
			>{displayText}<span class="cursor" >|</span></span
		>
	</h1>

	<p class="hero-description">
		{portfolio.subtitle}. Building clean, responsive, and high-performing
		web applications.
	</p>

	<div class="hero-cta">
		<a href="#projects" class="btn-plus">
			<span class="btn-plus-bg"></span>
			View Projects
			<svg width="5" height="5" viewBox="0 0 5 5" class="corner-tl"
				><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"></path></svg
			>
			<svg width="5" height="5" viewBox="0 0 5 5" class="corner-tr"
				><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"></path></svg
			>
			<svg width="5" height="5" viewBox="0 0 5 5" class="corner-bl"
				><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"></path></svg
			>
			<svg width="5" height="5" viewBox="0 0 5 5" class="corner-br"
				><path d="M2 0h1v2h2v1h-2v2h-1v-2h-2v-1h2z"></path></svg
			>
		</a>
		<a
			href={portfolio.whatsappLink}
			target="_blank"
			rel="noopener noreferrer"
			class="btn-secondary"
			style="transform: scale(0.87);"
		>
			<svg
				fill="currentColor"
				viewBox="0 0 32 32"
				xmlns="http://www.w3.org/2000/svg"
				style="width: 1.25rem; height: 1.25rem; vertical-align: middle; margin-right: 0.5rem;"
			>
				<path
					d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-0.038-0.070-2.109 7.702 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809h0.006c8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507l0 0zM16.062 28.228h-0.005c-0 0-0.001 0-0.001 0-2.319 0-4.489-0.64-6.342-1.753l0.056 0.031-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353h-0zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852l0.010 0.009c-0.799-0.74-1.484-1.587-2.037-2.521l-0.028-0.052c-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604l0.006-0.017c0.043-0.087 0.068-0.188 0.068-0.296 0-0.131-0.037-0.253-0.101-0.357l0.002 0.003c-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463l-0.001 0.002c-0.802 0.761-1.3 1.834-1.3 3.023 0 0.026 0 0.053 0.001 0.079l-0-0.004c0.131 1.467 0.681 2.784 1.527 3.857l-0.012-0.015c1.604 2.379 3.742 4.282 6.251 5.564l0.094 0.043c0.548 0.248 1.25 0.513 1.968 0.74l0.149 0.041c0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078l-0.031 0.004c1.069-0.223 1.956-0.868 2.497-1.749l0.009-0.017c0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542l0.003 0.019c-0.092-0.155-0.34-0.247-0.712-0.434z"
				></path>
			</svg>
			Chat on WhatsApp
		</a>
	</div>
</section>

<!-- About Section -->
<section id="about" class="about tw-divider">
	<div class="section-label">About Me</div>
	<h2 class="section-title">Who I Am</h2>

	<div class="about-grid">
		<div class="about-text">
			{#each portfolio.about as paragraph}
				<p>{paragraph}</p>
			{/each}
			<div class="location">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
					<circle cx="12" cy="10" r="3" />
				</svg>
				{portfolio.location}
			</div>
		</div>

		<div class="skills-section">
			<h3>Skills & Technologies</h3>
			<div class="skills-grid">
				{#each portfolio.skills as skill}
					<div class="skill-badge">{skill}</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<!-- Project Showcase Section -->
<section id="projects" class="showcase tw-divider border-t-0">
	<div class="section-label">Portfolio</div>
	<h2 class="section-title">Project Showcase</h2>
	<p class="section-description">
		A collection of my recent work and experiments. Click on any project to
		view it.
	</p>

	<div class="showcase-wrapper">
		<div class="showcase-container">
			{#each visibleProjects as project}
				<a
					href={project.link}
					target="_blank"
					rel="noopener noreferrer"
					class="project-window"
				>
					<div class="window-header">
						<div class="window-dots">
							<span class="dot"></span>
							<span class="dot"></span>
							<span class="dot"></span>
						</div>
						<span class="window-title">{project.name}</span>
					</div>
					<div class="window-content">
						<iframe
							src={project.link}
							title={project.name}
							frameborder="0"
							scrolling="no"
							tabindex="-1"
							loading="lazy"
						></iframe>
						<div class="preview-overlay">
							<svg
								xmlns="http://www.w3.org/2000/svg"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								stroke-width="2"
							>
								<path
									d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"
								/>
							</svg>
							<span>Click to view</span>
						</div>
					</div>
				</a>
			{/each}
		</div>
		{#if !showAllProjects && portfolio.projects.length > 4}
			<div class="grid-gradient"></div>
		{/if}
	</div>

	{#if portfolio.projects.length > 4}
		<div class="show-more-container" style="display: flex; justify-content: center; margin-top: 2rem;">
			<button class="btn-show-more" onclick={toggleProjects}>
				{showAllProjects ? "Show Less" : "Show More"}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					style="transform: rotate({showAllProjects ? 180 : 0}deg);  scale: 0.7;"
				>
					<path d="M6 9l6 6 6-6" />
				</svg>
			</button>
		</div>
	{/if}
</section>

<!-- Experience Section -->
<section id="experience" class="experience tw-divider">
	<div class="section-label">Career</div>
	<h2 class="section-title">Work Experience</h2>

	<div class="timeline">
		{#each portfolio.experience as exp, i}
			<div class="timeline-item">
				<div class="timeline-marker">
					<div class="marker-dot"></div>
					{#if i < portfolio.experience.length - 1}
						<div class="marker-line"></div>
					{/if}
				</div>
				<div class="timeline-content">
					<div class="exp-card">
						<div class="exp-header">
							<div class="exp-title-group">
								<h3>{exp.role}</h3>
								<p class="company">{exp.company}</p>
							</div>
							<div class="exp-meta">
								<span class="period">{exp.period}</span>
								<span class="type">{exp.type}</span>
							</div>
						</div>
						<p class="exp-description">{exp.description}</p>
						<div class="achievements">
							<h4>Key Achievements</h4>
							<ul>
								{#each exp.achievements as achievement}
									<li>{achievement}</li>
								{/each}
							</ul>
						</div>
					</div>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Certifications Section -->
<section id="certifications" class="certifications tw-divider">
	<div class="section-label">Education & Learning</div>
	<h2 class="section-title">Licenses & Certifications</h2>
	<p class="section-description">
		Continuous learning and professional development through various tech
		platforms and certifications.
	</p>

	<div class="certs-grid">
		{#each portfolio.certifications as cert}
			<div class="cert-card">
				<div class="cert-header">
					<div class="cert-title-group">
						<h3>{cert.title}</h3>
						<p class="issuer">{cert.issuer}</p>
					</div>
					<span class="cert-date">{cert.date}</span>
				</div>
				<div class="cert-footer">
					<span class="cert-skills-label">Skills:</span>
					<span class="cert-skills">{cert.skills}</span>
				</div>
			</div>
		{/each}
	</div>
</section>

<!-- Contact Section -->
<section id="contact" class="contact tw-divider">
	<div class="section-label">Get in Touch</div>
	<h2 class="section-title">Contact</h2>

	<div class="contact-grid">
		<div class="contact-text">
			<p>
				Have a project in mind? Let's work together to create something
				amazing. I'm always open to discussing new opportunities and
				collaborations.
			</p>
		</div>

		<div class="contact-links">
			<a href="mailto:{portfolio.email}" class="contact-link">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
				>
					<rect x="2" y="4" width="20" height="16" rx="2" />
					<path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
				</svg>
				{portfolio.email}
			</a>
			<a
				href={portfolio.whatsappLink}
				target="_blank"
				rel="noopener noreferrer"
				class="contact-link"
			>
				<svg
					fill="currentColor"
					viewBox="0 0 32 32"
					xmlns="http://www.w3.org/2000/svg"
				>
					<path
						d="M26.576 5.363c-2.69-2.69-6.406-4.354-10.511-4.354-8.209 0-14.865 6.655-14.865 14.865 0 2.732 0.737 5.291 2.022 7.491l-0.038-0.070-2.109 7.702 7.879-2.067c2.051 1.139 4.498 1.809 7.102 1.809h0.006c8.209-0.003 14.862-6.659 14.862-14.868 0-4.103-1.662-7.817-4.349-10.507l0 0zM16.062 28.228h-0.005c-0 0-0.001 0-0.001 0-2.319 0-4.489-0.64-6.342-1.753l0.056 0.031-0.451-0.267-4.675 1.227 1.247-4.559-0.294-0.467c-1.185-1.862-1.889-4.131-1.889-6.565 0-6.822 5.531-12.353 12.353-12.353s12.353 5.531 12.353 12.353c0 6.822-5.53 12.353-12.353 12.353h-0zM22.838 18.977c-0.371-0.186-2.197-1.083-2.537-1.208-0.341-0.124-0.589-0.185-0.837 0.187-0.246 0.371-0.958 1.207-1.175 1.455-0.216 0.249-0.434 0.279-0.805 0.094-1.15-0.466-2.138-1.087-2.997-1.852l0.010 0.009c-0.799-0.74-1.484-1.587-2.037-2.521l-0.028-0.052c-0.216-0.371-0.023-0.572 0.162-0.757 0.167-0.166 0.372-0.434 0.557-0.65 0.146-0.179 0.271-0.384 0.366-0.604l0.006-0.017c0.043-0.087 0.068-0.188 0.068-0.296 0-0.131-0.037-0.253-0.101-0.357l0.002 0.003c-0.094-0.186-0.836-2.014-1.145-2.758-0.302-0.724-0.609-0.625-0.836-0.637-0.216-0.010-0.464-0.012-0.712-0.012-0.395 0.010-0.746 0.188-0.988 0.463l-0.001 0.002c-0.802 0.761-1.3 1.834-1.3 3.023 0 0.026 0 0.053 0.001 0.079l-0-0.004c0.131 1.467 0.681 2.784 1.527 3.857l-0.012-0.015c1.604 2.379 3.742 4.282 6.251 5.564l0.094 0.043c0.548 0.248 1.25 0.513 1.968 0.74l0.149 0.041c0.442 0.14 0.951 0.221 1.479 0.221 0.303 0 0.601-0.027 0.889-0.078l-0.031 0.004c1.069-0.223 1.956-0.868 2.497-1.749l0.009-0.017c0.165-0.366 0.261-0.793 0.261-1.242 0-0.185-0.016-0.366-0.047-0.542l0.003 0.019c-0.092-0.155-0.34-0.247-0.712-0.434z"
					></path>
				</svg>
				{portfolio.whatsapp}
			</a>
			<a href={portfolio.linkedin} target="_blank" class="contact-link">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path
						d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"
					/>
				</svg>
				LinkedIn
			</a>
			<a href={portfolio.github} target="_blank" class="contact-link">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					viewBox="0 0 24 24"
					fill="currentColor"
				>
					<path
						d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
					/>
				</svg>
				GitHub
			</a>
		</div>
	</div>
</section>

<!-- Footer -->
<footer class="footer tw-divider">
	<div class="footer-content">
		<div class="footer-left">
			<ThemeSwitcher />
		</div>
		<div class="footer-right">
			<span>Copyright © 2026 {portfolio.name}.</span>
			<span class="separator">·</span>
			<span>All rights reserved.</span>
		</div>
	</div>
</footer>

<!-- Scroll to Top Button -->
{#if showScrollTop}
	<button class="scroll-top" onclick={scrollToTop} aria-label="Scroll to top">
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			fill="none"
			stroke="currentColor"
			stroke-width="2"
		>
			<path d="M12 19V5M5 12l7-7 7 7" />
		</svg>
	</button>
{/if}

<style>
	/* Hero Section */
	.hero {
		padding: 8rem 2rem 6rem;
		text-align: center;
		scroll-margin-top: 0;
	}

	.hero-badge {
		display: inline-block;
		padding: 0.5rem 1rem;
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-weight: 700;
		color: var(--color-primary);
		margin-bottom: 2rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
	}

	.hero-title {
		font-size: clamp(2.5rem, 8vw, 5rem);
		line-height: 1.05;
		margin-bottom: 1.5rem;
		font-weight: 700;
		letter-spacing: -0.04em;
	}

	.hero-highlight {
		color: var(--color-primary);
	}

	.typing-text {
		display: inline-block;
		min-width: 300px;
		text-align: left;
	}

	.cursor {
		animation: blink 1s infinite;
		margin-left: 2px;
		font-weight: 200;
	}

	@keyframes blink {
		0%,
		50% {
			opacity: 1;
		}
		51%,
		100% {
			opacity: 0;
		}
	}

	.hero-description {
		max-width: 42rem;
		margin: 0 auto 3rem;
		font-size: 1.125rem;
		line-height: 1.7;
		color: var(--color-text-dim);
	}

	.hero-cta {
		display: flex;
		gap: 1rem;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
	}

	/* Tailwind Plus Button */
	.btn-plus {
		position: relative;
		padding: 0.5rem 1.5rem;
		font-size: 0.875rem;
		font-weight: 700;
		color: var(--color-primary);
		transition: all 0.2s;
		display: inline-block;
	}

	.btn-plus-bg {
		position: absolute;
		inset: 0;
		border: 1px dashed var(--color-primary);
		opacity: 0.6;
		background: rgba(156, 177, 103, 0.1);
	}

	.btn-plus:hover .btn-plus-bg {
		background: rgba(156, 177, 103, 0.15);
	}

	.btn-plus svg {
		position: absolute;
		width: 5px;
		height: 5px;
		fill: var(--color-primary);
		opacity: 0.5;
	}

	.corner-tl {
		top: -2px;
		left: -2px;
	}
	.corner-tr {
		top: -2px;
		right: -2px;
	}
	.corner-bl {
		bottom: -2px;
		left: -2px;
	}
	.corner-br {
		bottom: -2px;
		right: -2px;
	}

	.btn-secondary {
		padding: 0.875rem 1.75rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		color: var(--color-text);
		font-weight: 700;
		font-size: 0.875rem;
		transition: all 0.2s;
		display: inline-block;
	}

	.btn-secondary:hover {
		border-color: var(--color-primary);
		background: rgba(156, 177, 103, 0.05);
	}
	.about {
		padding: 6rem 2rem;
	}

	.section-label {
		font-size: 0.75rem;
		text-transform: uppercase;
		letter-spacing: 0.15em;
		color: var(--color-primary);
		font-weight: 700;
		margin-bottom: 1rem;
	}

	.section-title {
		font-size: 2.5rem;
		margin-bottom: 1rem;
		font-weight: 700;
	}

	.section-description {
		max-width: 42rem;
		margin-bottom: 3rem;
		font-size: 1rem;
		color: var(--color-text-dim);
		line-height: 1.7;
	}

	.about-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 4rem;
	}

	.about-text p {
		margin-bottom: 1.5rem;
		line-height: 1.8;
		font-size: 1.0625rem;
	}

	.location {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		color: var(--color-text-dim);
		margin-top: 2rem;
	}

	.location svg {
		width: 1.25rem;
		height: 1.25rem;
	}

	.skills-section h3 {
		font-size: 1.25rem;
		margin-bottom: 1.5rem;
		font-weight: 700;
	}

	.skills-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.skill-badge {
		padding: 0.625rem 1.125rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		font-size: 0.875rem;
		font-weight: 600;
		transition: all 0.2s;
	}

	.skill-badge:hover {
		border-color: var(--color-primary);
		background: rgba(156, 177, 103, 0.05);
	}

	/* Project Window Cards */
	.showcase {
		padding: 6rem 2rem;
	}

	.showcase-wrapper {
		position: relative;
	}

	.grid-gradient {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		height: 15rem;
		background: linear-gradient(to bottom, transparent, var(--color-bg));
		pointer-events: none;
		z-index: 10;
	}

	.showcase-container {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 2rem;
	}

	.project-window {
		background: rgba(0, 0, 0, 0.03);
		padding: 0.5rem;
		border: 1px solid var(--color-border);
	}

	:global([data-theme="dark"]) .project-window {
		background: rgba(255, 255, 255, 0.05);
	}

	.window-header {
		display: flex;
		align-items: center;
		gap: 0.5rem;
		padding: 0.5rem;
		background: #1a1a1a;
		border: 1px solid rgba(255, 255, 255, 0.1);
	}

	:global([data-theme="dark"]) .window-header {
		background: #000;
	}

	.window-dots {
		display: flex;
		gap: 0.5rem;
	}

	.dot {
		width: 0.75rem;
		height: 0.75rem;
		background: rgba(255, 255, 255, 0.2);
	}

	.window-title {
		font-size: 0.8rem;
		font-weight: 600;
		color: rgba(255, 255, 255, 0.7);
		flex: 1;
		text-align: center;
		margin-right: 2rem;
	}

	.window-content {
		position: relative;
		height: 350px;
		width: 100%;
		overflow: hidden;
		cursor: pointer;
		background: #fff;
	}

	.window-content iframe {
		width: 100%;
		height: 100%;
		pointer-events: none;
		overflow: hidden;
	}

	.preview-overlay {
		position: absolute;
		inset: 0;
		background: rgba(0, 0, 0, 0);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		opacity: 0;
		transition: all 0.3s;
		color: white;
	}

	.window-content:hover .preview-overlay {
		background: rgba(0, 0, 0, 0.7);
		opacity: 1;
	}

	.preview-overlay svg {
		width: 2.5rem;
		height: 2.5rem;
	}

	.preview-overlay span {
		font-weight: 600;
		font-size: 0.875rem;
	}

	/* Experience Section */
	.experience {
		padding: 6rem 2rem;
	}

	.timeline {
		max-width: 56rem;
		margin: 0 auto;
	}

	.timeline-item {
		display: grid;
		grid-template-columns: 3rem 1fr;
		gap: 2rem;
		margin-bottom: 3rem;
	}

	.timeline-marker {
		position: relative;
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	.marker-dot {
		width: 1rem;
		height: 1rem;
		background: var(--color-primary);
		border: 3px solid var(--color-bg);
		box-shadow: 0 0 0 3px var(--color-border);
		z-index: 1;
	}

	.marker-line {
		width: 2px;
		flex: 1;
		background: var(--color-border);
		margin-top: 0.5rem;
	}

	.exp-card {
		padding: 2rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		transition: all 0.2s;
	}

	.exp-card:hover {
		border-color: var(--color-primary);
		transform: translateY(-2px);
	}

	.exp-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 1rem;
	}

	.exp-title-group h3 {
		font-size: 1.25rem;
		font-weight: 700;
		margin-bottom: 0.25rem;
	}

	.company {
		color: var(--color-primary);
		font-weight: 600;
		font-size: 1rem;
	}

	.exp-meta {
		text-align: right;
	}

	.period {
		display: block;
		font-size: 0.875rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	.type {
		display: inline-block;
		padding: 0.25rem 0.75rem;
		font-size: 0.75rem;
		font-weight: 700;
		background: rgba(156, 177, 103, 0.1);
		color: var(--color-primary);
	}

	.exp-description {
		line-height: 1.7;
		color: var(--color-text-dim);
		margin-bottom: 1.5rem;
	}

	.achievements h4 {
		font-size: 0.875rem;
		font-weight: 700;
		color: var(--color-text-dim);
		margin-bottom: 0.75rem;
	}

	.achievements ul {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.achievements li {
		padding-left: 1.5rem;
		position: relative;
		margin-bottom: 0.5rem;
		line-height: 1.6;
		color: var(--color-text-dim);
	}

	.achievements li::before {
		content: "→";
		position: absolute;
		left: 0;
		color: var(--color-primary);
		font-weight: 700;
	}

	/* Certifications Section */
	.certifications {
		padding: 6rem 2rem;
	}

	.certs-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(min(100%, 350px), 1fr));
		gap: 1.5rem;
	}

	.cert-card {
		padding: 1.5rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		transition: all 0.2s;
	}

	.cert-card:hover {
		border-color: var(--color-primary);
		transform: translateY(-2px);
	}

	.cert-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		margin-bottom: 1.25rem;
		gap: 1rem;
	}

	.cert-title-group h3 {
		font-size: 1.125rem;
		font-weight: 700;
		margin-bottom: 0.25rem;
		line-height: 1.4;
	}

	.issuer {
		color: var(--color-primary);
		font-weight: 600;
		font-size: 0.9375rem;
	}

	.cert-date {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--color-text-dim);
		white-space: nowrap;
	}

	.cert-footer {
		display: flex;
		gap: 0.5rem;
		padding-top: 1rem;
		border-top: 1px dashed var(--color-border);
	}

	.cert-skills-label {
		font-size: 0.8125rem;
		font-weight: 700;
		color: var(--color-text-dim);
	}

	.cert-skills {
		font-size: 0.8125rem;
		color: var(--color-text-dim);
		line-height: 1.5;
	}

	/* Contact Section */
	.contact {
		padding: 6rem 2rem;
	}

	.contact-grid {
		max-width: 48rem;
	}

	.contact-text p {
		margin-bottom: 2rem;
		font-size: 1.0625rem;
		line-height: 1.7;
	}

	.contact-links {
		display: grid;
		gap: 1rem;
	}

	.contact-link {
		display: flex;
		align-items: center;
		gap: 1rem;
		padding: 1rem 1.5rem;
		border: 1px solid var(--color-border);
		background: var(--color-surface);
		font-weight: 600;
		transition: all 0.2s;
	}

	.contact-link:hover {
		border-color: var(--color-primary);
		background: rgba(156, 177, 103, 0.05);
		transform: translateY(-2px);
	}

	.contact-link svg {
		width: 1.25rem;
		height: 1.25rem;
	}

	/* Footer */
	.footer {
		padding: 2.5rem 2rem 6rem;
		margin-top: 4rem;
	}

	.footer-content {
		display: flex;
		flex-direction: column;
		gap: 1.5rem;
		align-items: flex-start;
	}

	.footer-right {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
		font-size: 0.875rem;
		color: var(--color-text-dim);
	}

	.separator {
		display: none;
	}

	/* Scroll to Top Button */
	.scroll-top {
		position: fixed;
		bottom: 2rem;
		right: 2rem;
		width: 3rem;
		height: 3rem;
		background: var(--color-primary);
		color: #000;
		border: 1px solid var(--color-border);
		display: flex;
		align-items: center;
		justify-content: center;
		cursor: pointer;
		transition: all 0.3s;
		z-index: 100;
		animation: fadeIn 0.3s;
	}

	.scroll-top:hover {
		transform: translateY(-4px);
		box-shadow: 0 4px 12px rgba(156, 177, 103, 0.3);
	}

	.scroll-top svg {
		width: 1.5rem;
		height: 1.5rem;
	}

	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(10px);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}

	@media (min-width: 640px) {
		.footer-content {
			flex-direction: row;
			justify-content: space-between;
			align-items: center;
		}
		.separator {
			display: inline;
		}
	}

	@media (max-width: 1200px) {
		.showcase-container {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 1024px) {
		.about-grid {
			grid-template-columns: 1fr;
			gap: 3rem;
		}
	}

	@media (max-width: 640px) {
		.typing-text {
			min-width: 150px;
		}
		.hero {
			padding: 5rem 1rem 4rem;
		}
		.hero-title {
			font-size: clamp(1.75rem, 8vw, 3rem);
		}
		.hero-description {
			font-size: 1rem;
		}
		.hero-cta {
			flex-direction: column;
			width: 100%;
		}
		.btn-plus,
		.btn-secondary {
			width: 100%;
			text-align: center;
			justify-content: center;
		}
		.about,
		.showcase,
		.experience,
		.certifications,
		.contact {
			padding: 3rem 1rem;
		}
		.section-title {
			font-size: 1.75rem;
		}
		.exp-header {
			flex-direction: column;
			gap: 1rem;
		}
		.exp-meta {
			text-align: left;
		}
		.exp-card {
			padding: 1.25rem;
		}
		.timeline-item {
			grid-template-columns: 1.5rem 1fr;
			gap: 0.75rem;
		}
		.cert-header {
			flex-direction: column;
			gap: 0.5rem;
		}
		.cert-card {
			padding: 1rem;
		}
		.contact-link {
			padding: 0.75rem 1rem;
			font-size: 0.875rem;
		}
		.scroll-top {
			bottom: 1rem;
			right: 1rem;
			width: 2.5rem;
			height: 2.5rem;
		}
		.footer {
			padding: 2rem 1rem 5rem;
		}
		.window-content {
			height: 250px;
		}
	}

	@media (max-width: 400px) {
		.hero-badge {
			font-size: 0.65rem;
			padding: 0.375rem 0.75rem;
		}
		.hero-title {
			font-size: 1.5rem;
		}
		.typing-text {
			min-width: 120px;
		}
		.skill-badge {
			padding: 0.5rem 0.75rem;
			font-size: 0.75rem;
		}
	}
</style>
