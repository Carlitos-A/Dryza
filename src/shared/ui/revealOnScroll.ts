import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Match the original CSS entry/cover ranges. The short scrub lets the
// animation catch up between wheel steps and reverse when scrolling back.
function reveal(
	element: HTMLElement,
	from: gsap.TweenVars,
	entry = 10,
	cover = 30,
) {
	gsap.from(element, {
		...from,
		ease: "none",
		scrollTrigger: {
			trigger: element,
			start: () => `clamp(top+=${Math.min(element.offsetHeight, window.innerHeight) * entry / 100} bottom)`,
			end: `clamp(${cover}% ${100 - cover}%)`,
			scrub: 0.4,
		},
	});
}

gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
	for (const element of document.querySelectorAll<HTMLElement>("[data-animate]")) {
		if (element.matches(".benefit-row")) {
			const circle = element.querySelector<HTMLElement>(".benefit-circle");
			const line = element.querySelector<HTMLElement>(".benefit-line");
			const text = element.querySelector<HTMLElement>(".benefit-text");
			if (circle) reveal(circle, { opacity: 0, scale: 0.6 }, 5, 25);
			if (line) reveal(line, { scaleX: 0 });
			if (text) {
				const direction = Number(element.style.getPropertyValue("--reveal-direction"));
				reveal(text, { opacity: 0, x: `${-2 * direction}rem` }, 15, 35);
			}
		} else if (element.dataset.animate === "horizontal") {
			reveal(element, { opacity: 0, x: "4rem" }, 10, 35);
		} else {
			const y = element.dataset.animate === "short" ? "1.5rem" : "2rem";
			reveal(element, { opacity: 0, y });
		}
	}
});
