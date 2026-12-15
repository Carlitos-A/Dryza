// Small, one-shot entrances do not need a scroll timeline or layout refresh.
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const observer = new IntersectionObserver(entries => {
	for (const { target, isIntersecting } of entries) {
		if (!isIntersecting) continue;
		observer.unobserve(target);
		if (!motion.matches || target.matches(":focus-within")) continue;
		target.animate(
			[{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }],
			{ duration: 650, easing: "cubic-bezier(.22, 1, .36, 1)" },
		);
	}
}, { rootMargin: "0px 0px -32px" });

for (const element of document.querySelectorAll('[data-enter], [data-closing-content], [data-animate="short"]')) {
	observer.observe(element);
}
