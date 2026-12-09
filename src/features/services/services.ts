import type { ImageMetadata } from "astro";

// Keep the site-wide service language in one place.
export const services = [
	{
		key: "framing",
		number: "01",
		label: "Metal Framing",
		imageAlt: "Metal stud framing installed inside a commercial space",
		summary: "Interior layout and metal or wood framing establish walls, ceilings, and soffits.",
		scope: ["Interior layout", "Metal and wood stud walls", "Ceiling and soffit framing"],
	},
	{
		key: "drywall",
		number: "02",
		label: "Drywall Installation",
		imageAlt: "Drywall installed and taped in a commercial interior",
		summary: "Sheetrock installation forms interior walls and ceilings, with cement board for bathroom applications.",
		scope: ["Wall and ceiling sheetrock", "Drywall over CMU block", "Bathroom cement board"],
	},
	{
		key: "finishing",
		number: "03",
		label: "Drywall Finishing",
		imageAlt: "Taped and mudded drywall walls being prepared for finishing",
		summary: "Level 4 and Level 5 drywall finishes are sanded and prepared for paint.",
		scope: ["Taping and mudding", "Level 4 and Level 5 finishes", "Sanding and paint preparation"],
	},
	{
		key: "details",
		number: "04",
		label: "Painting & Details",
		imageAlt: "Painted room with newly installed window trim",
		summary: "Interior painting, trim, touch-ups, and finishing around lighting complete the space.",
		scope: ["Interior painting", "Trim and touch-ups", "Finishing around lighting and fixtures"],
	},
	{
		key: "remodeling",
		number: "05",
		label: "Remodeling & Repairs",
		imageAlt: "Renovated kitchen with installed cabinets and countertop",
		summary: "Interior repairs and remodeling address damaged surfaces and bring existing spaces back together.",
		scope: ["Interior demolition and repair", "Damaged surface restoration", "Room updates"],
	},
	{
		key: "flooring",
		number: "06",
		label: "Flooring",
		imageAlt: "Finished wood-look flooring in a renovated room",
		summary: "Floor repairs and installation can be part of a broader room renovation.",
		scope: ["Floor removal", "Subfloor repair on selected projects", "New flooring installation"],
	},
	{
		key: "ceilings",
		number: "07",
		label: "Ceilings & Soffits",
		imageAlt: "Installed drop ceiling in a finished interior",
		summary: "Acoustical ceilings, suspended T-grid systems, soffits, and cornices complete overhead spaces.",
		scope: ["Acoustical ceilings", "Suspended T-grid systems", "Soffits and cornices"],
	},
] as const;

export type Service = (typeof services)[number];

// A raster photo named after the service key is used throughout the site.
const serviceImages = import.meta.glob<{ default: ImageMetadata }>(
	"../../assets/images/services/*.{png,jpg,jpeg,webp,avif}",
	{ eager: true },
);

export function getServiceImage(key: Service["key"]): ImageMetadata | undefined {
	const match = Object.entries(serviceImages).find(([path]) => {
		const filename = path.split("/").pop() ?? "";
		return filename.replace(/\.[^.]+$/, "") === key;
	});
	return match?.[1].default;
}