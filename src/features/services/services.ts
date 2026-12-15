import type { ImageMetadata } from "astro";
import defaultImage from "../../assets/images/default/defaultImage.jpg";

// key = carpeta de galería y nombre de portada. slug = segmento público de la URL.
// REVISAR CON DRYZA: textos propuestos para los siete detalles (seo, benefit,
// description, steps y faq). Confirmar el alcance antes de publicar.
export interface Service {
	key: string;
	slug: string;
	number: string;
	label: string;
	imageAlt: string;
	summary: string;
	scope: string[];
	seo: string;
	benefit: string;
	description: string;
	steps: [string, string][];
	faq?: [string, string][];
	photoAlts?: Record<string, string>;
	related: string[];
}

export const services: Service[] = [
	{
		key: "framing",
		number: "01",
		label: "Metal Framing",
		imageAlt: "Metal stud framing installed inside a commercial space",
		summary: "We frame walls, ceilings and soffits with metal or wood studs.",
		scope: ["Interior layout", "Metal and wood stud walls", "Ceiling and soffit framing"],
		slug: "metal-framing",
		seo: "Plan interior metal framing in Augusta, GA with Dryza. Explore stud walls, ceiling frames and soffits for commercial and residential spaces.",
		benefit: "A layout that fits the way you work.",
		description: "Moving a doorway or dividing an open floor changes where everything else lands. We lay out walls and openings for homeowners and contractors so the drywall, trim and ceiling lines meet where you planned.",
		steps: [
			["Mark the layout", "We use the floor plan to mark wall lines, door openings and changes in ceiling height."],
			["Build the frame", "We set the tracks and studs, then frame the openings and soffits in the plan."],
			["Check the lines", "We check alignment at corners and openings before the walls are covered."],
		],
		faq: [
			["Can you frame just one partition?", "Yes. Send a photo of the room and mark where the new wall should start and end. Mention any doors or openings you want to keep."],
			["Do you work with wood studs too?", "Yes. We work with metal and wood studs. If your plans specify a material, include that page with your estimate request."],
			["Does framing include drywall?", "Drywall installation and finishing are separate stages. Tell us which stages you need so we can include them in the estimate."],
		],
		photoAlts: {
			"10.jpg": "Crew installing tall steel studs from a red scissor lift below a metal roof",
			"9.jpg": "Two arched doorways framed in wood beneath a second story",
			"8.jpg": "Metal studs framing a narrow opening below insulated ductwork",
			"7.jpg": "Wood partitions and ceiling joists around a series of interior openings",
			"6.jpg": "Stud wall with exposed sheathing and stacked metal tracks at its base",
			"5.jpg": "Framed staircase and double-height window openings in a wood interior",
			"4.jpg": "Wood studs and blocking around electrical boxes in a partition",
			"3.jpg": "Wood header and studs framing a doorway beside an arched window",
			"2.jpg": "Overhead view of a crew fitting metal framing alongside a brick wall",
			"1.jpg": "Steel wall studs standing beneath exposed roof framing",
		},
		related: ["drywall", "ceilings"],
	},
	{
		key: "drywall",
		number: "02",
		label: "Drywall Installation",
		imageAlt: "Drywall installed and taped in a commercial interior",
		summary: "We install drywall and bathroom cement board.",
		scope: ["Wall and ceiling sheetrock", "Drywall over CMU block", "Bathroom cement board"],
		slug: "drywall-installation",
		seo: "Dryza installs drywall on interior walls and ceilings in Augusta, GA. See sheetrock, block wall and bathroom cement board work and request an estimate.",
		benefit: "From open studs to solid walls.",
		description: "For a new room or a commercial build-out, the surface behind the board matters. We fit sheets to the framing or block wall and cut around openings so the finishing crew has clean joints to work with.",
		steps: [
			["Review the surfaces", "We identify framed walls, concrete block and bathroom areas that call for different boards."],
			["Plan the sheets", "We lay out panel seams around doors, windows and fixtures."],
			["Hang the board", "We fit and fasten the sheets, leaving the seams ready for tape and joint compound."],
		],
		faq: [
			["Can you install drywall over block walls?", "Yes. We review the existing concrete masonry units (CMU) and how the new surface will meet nearby doors and trim."],
			["What about bathroom walls?", "We install cement board in bathrooms. Share the planned tile areas and fixture locations so we can discuss the right backing for each wall."],
			["Will the walls be ready to paint?", "Hanging the board leaves visible seams and fasteners. Ask for drywall finishing as well if you need the surface prepared for paint."],
		],
		photoAlts: {
			"12.jpg": "Drywall across a vaulted ceiling and two levels of walls beside tall windows",
			"11.jpg": "Arched drywall opening with the steel studs still visible behind it",
			"10.jpg": "Long corridor lined with drywall below exposed pipes and ducts",
			"9.jpg": "Tall commercial walls with staggered drywall sheets beneath a black ceiling",
			"8.jpg": "Blue and purple wall panels meeting a ceiling with rectangular cutouts",
			"7.jpg": "Drywall partition forming an outside corner beside a wall opening",
			"6.jpg": "Blue wall panels fitted around an open section of metal studs",
			"5.jpg": "Door openings cut into a new partition below exposed roof trusses",
			"4.jpg": "Tall drywall sheets with metal studs still exposed along the floor",
			"3.jpg": "Horizontal rows of drywall below a suspended ceiling in a corridor",
			"2.jpg": "New drywall with taped joints beneath a blue band of high windows",
			"1.jpg": "Tall drywall partition beside a red lift under an exposed metal roof",
		},
		related: ["framing", "finishing"],
	},
	{
		key: "finishing",
		number: "03",
		label: "Drywall Finishing",
		imageAlt: "Taped and mudded drywall walls being prepared for finishing",
		summary: "We tape, mud and sand drywall to a Level 4 or 5 finish.",
		scope: ["Taping and mudding", "Level 4 and Level 5 finishes", "Sanding and paint preparation"],
		slug: "drywall-finishing",
		seo: "Explore Level 4 and Level 5 drywall finishing in Augusta, GA. Dryza tapes, muds and sands walls and ceilings to prepare them for paint.",
		benefit: "Smooth walls, even in side light.",
		description: "Light from a long window can pick out every joint in a wall. We help homeowners and project teams choose a finish for the room’s lighting and paint sheen, then blend seams and fasteners into the surrounding surface.",
		steps: [
			["Choose the finish", "We review the light, paint and wall texture with you to decide between Level 4 and Level 5."],
			["Treat the joints", "We tape seams, cover fasteners and feather joint compound across the edges."],
			["Prepare for paint", "We apply the specified finish and sand the surface, paying particular attention to corners and long walls."],
		],
		faq: [
			["What’s the difference between Level 4 and Level 5?", "Level 4 treats joints, corners and fasteners. Level 5 adds a thin skim coat across the entire surface to help even out the texture."],
			["When is a Level 5 finish worth considering?", "Consider it for walls with strong light from the side or a paint with a visible sheen. Both can make small changes in surface texture easier to see."],
			["Can you finish drywall that’s already hung?", "Send photos of the seams, corners and fasteners. We can review what is in place and identify any preparation needed before taping."],
		],
		photoAlts: {
			"11.jpg": "Smooth white walls and ceiling above a half wall and two doorways",
			"10.jpg": "Joint compound along the ceiling seams and around a pair of windows",
			"9.jpg": "Wide bands of joint compound on a long wall under a blue soffit",
			"8.jpg": "Drywall seams being finished along a hallway with multiple doorways",
			"7.jpg": "Taped inside corners and ceiling joints around recessed light openings",
			"6.jpg": "View from above of finished seams on tall walls below wood trusses",
			"5.jpg": "Joint compound around utility cutouts and a doorway in a small room",
			"4.jpg": "Worker on scaffolding finishing wall joints below exposed ceiling tracks",
			"3.jpg": "Taped drywall corner with a row of exposed studs along the base",
			"2.jpg": "Smooth drywall around tall door openings beneath exposed ceiling framing",
			"1.jpg": "Finished gray walls and a square column in a room with a suspended ceiling",
		},
		related: ["drywall", "details"],
	},
	{
		key: "details",
		number: "04",
		label: "Painting & Details",
		imageAlt: "Blue and yellow painted walls above rows of lockers",
		summary: "We paint interiors, fit trim and touch up edges around fixtures.",
		scope: ["Interior painting", "Trim and touch-ups", "Finishing around lighting and fixtures"],
		slug: "painting-and-details",
		seo: "Explore Dryza’s interior painting, trim installation and touch-ups in Augusta, GA. See how we finish edges around windows, lighting and fixtures.",
		benefit: "Clean lines where surfaces meet.",
		description: "After a remodel, the smallest gaps can draw the eye. We help homeowners and property managers bring walls, trim and fixtures together with even color and careful edges around openings.",
		steps: [
			["Walk the room", "We identify the walls, trim and areas around fixtures that need attention."],
			["Prepare the edges", "We fit the trim and prepare the transitions between adjoining materials."],
			["Paint and touch up", "We apply the selected color and check edges around windows, fixtures and corners."],
		],
		faq: [
			["Can I request touch-ups after a repair?", "Yes. Show us the repaired area and the surrounding wall. If you have the original paint name and sheen, include those details."],
			["Can you include trim with the painting?", "Yes. List the windows, doors or other openings where you need trim fitted or touched up."],
			["Will new paint match an older wall?", "Existing paint can change with light and wear. A sample on the wall helps determine whether a small touch-up or repainting the full surface will blend better."],
		],
		photoAlts: {
			"9.jpg": "Deep blue and gold accent walls surrounding tall lobby windows",
			"8.jpg": "White door casings and paneled closet doors along a painted hallway",
			"7.jpg": "White column and beam trim above protective plastic sheeting",
			"6.jpg": "Blue ceiling and dark base trim framing a white corridor",
			"5.jpg": "Vertical wood slats across the front of a kitchen island",
			"4.jpg": "Worker finishing a white wall above a protected brick ledge",
			"3.jpg": "Light neutral walls with white baseboards and matching window trim",
			"2.jpg": "White column trim and curved wall details around a lobby entrance",
			"1.jpg": "Painted wall and dark backsplash above a row of sinks and cabinets",
		},
		related: ["finishing", "remodeling"],
	},
	{
		key: "remodeling",
		number: "05",
		label: "Remodeling & Repairs",
		imageAlt: "Renovated kitchen with installed cabinets and countertop",
		summary: "We repair damaged surfaces and remodel rooms.",
		scope: ["Interior demolition and repair", "Damaged surface restoration", "Room updates"],
		slug: "remodeling-and-repairs",
		seo: "Plan interior remodeling and repairs with Dryza in Augusta, GA. Explore room updates, selective demolition and restoration of damaged surfaces.",
		benefit: "Keep what works. Fix what doesn’t.",
		description: "A damaged wall or an outdated room can call for very different amounts of work. We help owners decide what to keep, what to remove and how to tie the repaired area back into the rest of the space.",
		steps: [
			["Define the changes", "We walk through the room with you and identify the surfaces and features to keep."],
			["Open and repair", "We remove the agreed sections and check the exposed areas for damage that could affect the work."],
			["Bring it together", "We restore the surfaces and complete the room updates in the agreed scope."],
		],
		faq: [
			["Can you repair just part of a room?", "Yes. Send a close-up of the damage and a wider photo showing nearby corners, trim and flooring."],
			["Can I keep my existing cabinets or flooring?", "Tell us what you want to preserve. We can review how the proposed changes meet those features before deciding what needs to come out."],
			["What if you find more damage behind a wall?", "We’ll explain what we found and discuss how it affects the scope with you before expanding the repair."],
		],
		photoAlts: {
			"12.jpg": "Remodeled kitchen with white cabinets, a slatted island and a stainless steel hood",
			"11.jpg": "Bathtub set between exposed wood studs during a bathroom renovation",
			"10.jpg": "Wallboard and recessed shelf under construction around a bathtub",
			"9.jpg": "Lower section of a corridor wall patched with new panels and joint compound",
			"8.jpg": "Drywall patch feathered into the wall just above a white baseboard",
			"7.jpg": "Kitchen base cabinets being fitted in a room with newly finished walls",
			"6.jpg": "Black cooktop set into a white island countertop facing the patio doors",
			"5.jpg": "White kitchen cabinets and new countertops during appliance installation",
			"4.jpg": "Rectangular drywall repair above and below the ceiling grid",
			"3.jpg": "Worker replacing a section of kitchen subfloor with the joists exposed",
			"2.jpg": "New kitchen counter and sink in front of a window during remodeling",
			"1.jpg": "Updated room with white walls, wood flooring and a pair of windows",
		},
		related: ["flooring", "details"],
	},
	{
		key: "flooring",
		number: "06",
		label: "Flooring",
		imageAlt: "Installer laying wood-look planks in a renovated room",
		summary: "We remove and replace flooring during renovations.",
		scope: ["Floor removal", "Subfloor repair on selected projects", "New flooring installation"],
		slug: "flooring",
		seo: "Explore flooring removal and installation in Augusta, GA with Dryza. See renovation photos and ask about subfloor repairs for your project.",
		benefit: "A better fit from room to room.",
		description: "Replacing a worn floor changes how doors, cabinets and adjoining rooms meet. We plan those transitions with homeowners and renovation teams, including any subfloor work identified for the project.",
		steps: [
			["Map the transitions", "We review the areas to replace and where the new floor will meet existing surfaces."],
			["Prepare the base", "We remove the old flooring, check the exposed base and complete any agreed subfloor repairs."],
			["Lay the floor", "We install the new flooring and fit the edges at doorways and adjoining rooms."],
		],
		faq: [
			["Can you remove the existing floor?", "Yes. Include a photo of the current flooring and any adjoining surfaces you plan to keep."],
			["Is subfloor repair included?", "Subfloor repair is available on selected projects. We need to review the affected area to determine what work belongs in your estimate."],
			["Can I replace the flooring in one room?", "Yes. A photo taken from the doorway helps us see the transition to the next room and any change in floor height."],
		],
		photoAlts: {
			"10.jpg": "Installer fitting dark planks on a wood subfloor near a pair of windows",
			"9.jpg": "Dark plank flooring continuing through an arched doorway",
			"8.jpg": "Staggered ends of new planks beside a louvered closet door",
			"7.jpg": "Gray wood-look planks fitted into a closet opening",
			"6.jpg": "Daylight reflected on the newly laid brown floor in a room with two windows",
			"5.jpg": "Planks being laid through a wide opening between two rooms",
			"4.jpg": "Damaged subfloor exposed between rows of planks beside kitchen cabinets",
			"3.jpg": "Brown plank flooring fitted around the base of a kitchen island",
			"2.jpg": "Installer laying dark wood-look planks in an open kitchen",
			"1.jpg": "Completed wood-look flooring extending to a window in a narrow room",
		},
		related: ["remodeling", "details"],
	},
	{
		key: "ceilings",
		number: "07",
		label: "Ceilings & Soffits",
		imageAlt: "Installed drop ceiling in a finished interior",
		summary: "We install acoustic ceilings, suspended grids and soffits.",
		scope: ["Acoustical ceilings", "Suspended T-grid systems", "Soffits and cornices"],
		slug: "ceilings-and-soffits",
		seo: "Dryza installs acoustic ceilings, suspended T-grid systems, soffits and cornices in Augusta, GA. Explore project photos and request an estimate.",
		benefit: "A ceiling that follows the room.",
		description: "Offices, shops and renovated rooms often need to accommodate lighting and changes in height. We plan the grid or soffit around those features so the edges line up with the walls and openings below.",
		steps: [
			["Set the height", "We check the ceiling lines against windows, existing fixtures and changes in the room layout."],
			["Build the support", "We lay out the suspended grid or frame the soffits to suit the plan."],
			["Finish the perimeter", "We fit the panels or finish the soffit edges around walls, corners and fixture openings."],
		],
		faq: [
			["What is a suspended T-grid ceiling?", "It’s a framework suspended below the structure above. Individual ceiling panels rest in the grid and can be lifted out for access."],
			["How is a soffit different?", "A soffit lowers one portion of the ceiling, often along a wall or above cabinets. It can frame a change in height or conceal a duct."],
			["Can the layout work around existing lights?", "Share a photo looking up at the ceiling and mark the lights you want to keep. We can review how their locations affect panel cuts and grid spacing."],
		],
		photoAlts: {
			"10.jpg": "Vaulted wood ceiling with linear lights above curved soffits and columns",
			"9.jpg": "Parallel light strips recessed into contrasting black and white ceiling sections",
			"8.jpg": "Metal soffit framework suspended below exposed ducts in a commercial interior",
			"7.jpg": "Drywall wrapped around the edge of a dropped ceiling above scaffolding",
			"6.jpg": "Acoustic tile grid fitted around a square light panel and an air vent",
			"5.jpg": "Recessed linear light in a narrow drywall soffit",
			"4.jpg": "Metal ceiling framing running beneath insulated ducts above a red ladder",
			"3.jpg": "Dark ceiling tiles with intersecting lines of light above an arched opening",
			"2.jpg": "Suspended ceiling tiles with recessed lights along a bank of windows",
			"1.jpg": "Exposed ceiling grid being fitted above a room with a red ladder",
		},
		related: ["framing", "drywall"],
	},
];

const covers = import.meta.glob<ImageMetadata>(
	"../../assets/images/{hero-slides,services}/*.{png,jpg,jpeg,webp,avif}",
	{ eager: true, import: "default" },
);

const gallery = import.meta.glob<ImageMetadata>(
	"../../assets/images/service-gallery/*/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}",
	{ eager: true, import: "default" },
);

export function getServiceImages(key: string) {
	const prefix = `../../assets/images/service-gallery/${key}/`;
	return Object.keys(gallery)
		.filter(path => path.startsWith(prefix))
		.sort((a, b) => b.localeCompare(a, "en", { numeric: true }))
		.map(path => ({ src: gallery[path], filename: path.slice(prefix.length) }));
}

export function getHeroSlideImage(key: string): ImageMetadata {
	const paths = Object.keys(covers);
	const path = paths.find(path => path.includes(`/hero-slides/${key}.`))
		?? paths.find(path => path.includes(`/services/${key}.`));
	return path ? covers[path] : getServiceImages(key)[0]?.src ?? defaultImage;
}

export function serviceHref({ slug }: Service) {
	return `/services/${slug}/`;
}
