import type { ImageMetadata } from "astro";

export interface PanelDesign {
	slug: string;
	name: string;
	tag: string;
	alt: string;
	description: string;
}

export const designs: PanelDesign[] = [
	{
		slug: "aura",
		name: "Aura",
		tag: "Star relief",
		alt: "White panel with four raised stars and finely ridged centers",
		description: "A star rises from the center of each square. Fine ridges catch the light at its tips, while broad facets cast soft shadows across the ceiling.",
	},
	{
		slug: "diamonds",
		name: "Diamonds",
		tag: "Geometric facets",
		alt: "White panel with nested diamond-shaped ridges radiating from the corners",
		description: "Stepped lines run from the corners toward the center. Like the facets of a cut diamond, each edge catches light at a different angle.",
	},
	{
		slug: "rio",
		name: "Río",
		tag: "Flowing curves",
		alt: "White panel with curved ridges sweeping across four squares",
		description: "Curved lines fan out and meet again like currents in a river. The waves soften the straight lines of a ceiling grid.",
	},
	{
		slug: "isla",
		name: "Isla",
		tag: "Fine radial texture",
		alt: "White panel with a fine, nearly flat radial texture",
		description: "A fine radial texture gives Isla a soft, even appearance from across the room. Up close, small variations in the surface pick up the light.",
	},
	{
		slug: "mediterraneo",
		name: "Mediterráneo",
		tag: "Recessed frame",
		alt: "White panel with a smooth square center and a broad textured frame",
		description: "A wide, textured border surrounds a smooth center. Inspired by Mediterranean architecture, the frame repeats across the ceiling in a quiet grid.",
	},
];

const panelImages = import.meta.glob<ImageMetadata>(
	"../../assets/images/panels/*.{webp,png,jpg,avif,svg}",
	{ eager: true, import: "default" },
);

export function getPanelImage(slug: string): ImageMetadata | undefined {
	return Object.entries(panelImages).find(([path]) =>
		path.split("/").pop()?.split(".")[0] === slug
	)?.[1];
}

export function getAdjacentDesigns(slug: string) {
	const index = designs.findIndex(design => design.slug === slug);
	return {
		prev: designs.at(index - 1)!,
		next: designs[(index + 1) % designs.length],
	};
}
