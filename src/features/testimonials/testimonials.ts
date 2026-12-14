import { SplitText } from "gsap/SplitText";
import { gsap, motionQueries, refreshScrollLayout } from "../../shared/ui/scrollMotion";

gsap.registerPlugin(SplitText);

class DryzaTestimonials extends HTMLElement {
	private media?: gsap.MatchMedia;
	private controller?: AbortController;

	connectedCallback() {
		this.controller = new AbortController();
		this.media = gsap.matchMedia(this);
		this.media.add(motionQueries, ({ conditions }) => {
			const figures = this.querySelectorAll<HTMLElement>(".review");
			if (conditions?.reduced || conditions?.short) {
				for (const figure of figures) {
					gsap.from(figure, {
						opacity: .82, duration: .24,
						scrollTrigger: { trigger: figure, start: "top bottom", once: true, invalidateOnRefresh: true },
					});
				}
				return;
			}

			const style = getComputedStyle(this);
			const value = (name: string) => Number(style.getPropertyValue("--review-" + name));
			const scrub = value("scrub");
			const rise = value("rise");
			const stagger = value("stagger");
			const reveal = value("reveal");
			const parallax = value("parallax");
			if (parallax) {
				gsap.fromTo(this.querySelector("h2"), { y: parallax }, {
					y: -parallax, ease: "none",
					scrollTrigger: { trigger: this, start: "top top", end: "bottom bottom", scrub, invalidateOnRefresh: true },
				});
			}

			for (const figure of figures) {

				const quote = figure.querySelector("blockquote p")!;
				const byline = figure.querySelectorAll(".review-index, .review-name, .review-project");
				function revealReview(lines: Element[]) {
					// The normal-flow list item stays stationary relative to its contents.
					const tl = gsap.timeline({
						defaults: { ease: "sine.out" },
						scrollTrigger: {
							trigger: figure.parentElement, start: "top 98%", end: "bottom 10%",
							scrub, invalidateOnRefresh: true,
						},
					});
					tl.fromTo(figure.querySelector("img"), { opacity: .35, scale: .9 }, { opacity: 1, scale: 1, duration: reveal }, 0)
						.fromTo(lines, { opacity: .15, y: rise }, { opacity: 1, y: 0, duration: reveal, stagger: { amount: stagger } }, .02)
						.fromTo(byline, { opacity: .25, y: rise / 2 }, { opacity: 1, y: 0, duration: reveal, stagger: { amount: stagger } }, .12);
					tl.fromTo(figure, { opacity: 1 }, { opacity: .55, duration: .18 }, .82);
					return tl;
				}
				if (conditions?.mobile) {
					revealReview([quote]);
				} else {
					SplitText.create(quote, {
						type: "lines", autoSplit: true,
						onSplit: split => revealReview(split.lines),
					});
				}
			};
	});
	refreshScrollLayout(this, this.controller.signal);
}

disconnectedCallback() {
	this.controller?.abort();
	this.media?.revert();
}
}

if (!customElements.get("dryza-testimonials")) customElements.define("dryza-testimonials", DryzaTestimonials);
