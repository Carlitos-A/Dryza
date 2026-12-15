import type { ImageMetadata } from "astro";
import defaultImage from "../../assets/images/default/defaultImage.jpg";

// key = carpeta de galería y nombre de portada. slug = segmento público de la URL.
// REVISAR CON DRYZA: confirmar el alcance de los textos y metadatos antes de publicar,
// en especial los proyectos que admiten reparación del contrapiso.
export interface Service {
	key: string;
	slug: string;
	number: string;
	label: string;
	imageAlt: string;
	summary: string;
	title: string;
	seo: string;
	heading: string;
	intro: string;
	subheading: string;
	paragraphs: string[];
	tip: string;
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
		slug: "metal-framing",
		title: "Interior Metal Stud Framing",
		seo: "Plan metal stud framing for walls, doorways and soffits in Augusta, GA. See Dryza’s interior framing work and learn what to check before you divide a room.",
		heading: "Framing for walls and openings.",
		intro: "A new wall can give you a private office or turn part of an open room into a bedroom. We build the framework that sets the shape of those spaces for homeowners and contractors in the Augusta area.",
		subheading: "Where should the doorway go?",
		paragraphs: [
			"Think about walking into the room with the door wide open. A few inches of wall beside the opening can make the difference between room for shelving and a door that swings into it.",
			"We lay out the studs and tracks with the finished room in mind. That means allowing for the thickness of the drywall, the trim around each opening and the point where a partition meets a ceiling or soffit.",
		],
		tip: "Mark the door swing and any built-ins on your floor plan so we can see which dimensions matter most.",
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
		slug: "drywall-installation",
		title: "Drywall Installation for Walls & Ceilings",
		seo: "Dryza installs drywall on framed walls, block walls and ceilings in Augusta, GA. Learn how board choice and seam placement affect the finished room.",
		heading: "Drywall for new and existing walls.",
		intro: "Whether you’re finishing a new room or renovating a storefront in Augusta, drywall gives the space a continuous surface for paint. We hang and fit the board around windows, doors and ceiling openings.",
		subheading: "What’s behind the drywall?",
		paragraphs: [
			"An open stud wall gives us a clear view of where the edges of each sheet can land. On an existing concrete block wall, we also need to account for how far the new surface will come into the room.",
			"The finish you have in mind matters, too. A painted hallway and a tiled bathroom wall may call for different materials. We install drywall as well as cement board for bathroom projects, and plan the joints around the openings in each room.",
		],
		tip: "For an estimate, tell us which walls and ceilings need board and where you plan to use tile.",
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
		slug: "drywall-finishing",
		title: "Level 4 & Level 5 Drywall Finishing",
		seo: "Compare Level 4 and Level 5 drywall finishing for your Augusta, GA project. Dryza tapes, coats and sands walls and ceilings with your lighting and paint in mind.",
		heading: "The right drywall finish for your light.",
		intro: "A wall can look smooth from the doorway and show every seam in the afternoon sun. We help homeowners and builders around Augusta choose a drywall finish for the light and paint in each room.",
		subheading: "Level 4 or Level 5?",
		paragraphs: [
			"For a Level 4 finish, we tape the joints, cover fasteners and feather the edges of the joint compound into the board. It’s a common choice for rooms with flat paint and soft, even light.",
			"Level 5 adds a thin skim coat across the entire surface. That helps even out the difference in texture between the paper and the finished joints, especially along a wall lit from the side or painted with a higher sheen.",
		],
		tip: "Look down the length of the wall with the lights on. Show us where shadows or seams catch your eye.",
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
		slug: "painting-and-details",
		title: "Interior Painting & Trim",
		seo: "Refresh a room in Augusta, GA with Dryza’s interior painting, trim and touch-ups. Learn when a small repair may need a full wall of fresh paint.",
		heading: "Interior paint and trim that fit the room.",
		intro: "A fresh coat of paint can make a patched area or an uneven edge stand out. We help Augusta homeowners and property managers bring repaired walls, window trim and door frames together after a renovation.",
		subheading: "A touch-up or a full wall?",
		paragraphs: [
			"A small scuff may need only a touch-up if you have matching paint. On an older wall, the same color can dry to a different sheen and leave a spot you can see from across the room.",
			"Painting from corner to corner gives the eye a natural break. We also fit trim and finish the edges around windows, fixtures and adjoining walls, where a change in color makes an uneven line especially noticeable.",
		],
		tip: "Keep the paint label if you have it. The sheen can be just as useful as the color name.",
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
		slug: "remodeling-and-repairs",
		title: "Interior Remodeling & Drywall Repairs",
		seo: "Planning a room update in Augusta, GA? Dryza handles interior remodeling, selective demolition and surface repairs around the features you want to keep.",
		heading: "Room updates and surface repairs.",
		intro: "You may like your kitchen layout and still need to repair a wall where cabinets came out. We help homeowners and property managers in the Augusta area decide how much of a room needs to change.",
		subheading: "What can stay in place?",
		paragraphs: [
			"If the damage is limited to one area, a local repair may be enough. The challenge is often at the edges, where a patch meets an existing wall texture, a baseboard or a painted corner.",
			"Moving an opening or removing a partition can leave gaps in the ceiling and floor as well. We plan selective demolition and repairs around those connections so you can see which adjoining surfaces will need work.",
		],
		tip: "Send a close-up of the damage and a wider photo that shows the walls, floor and trim around it.",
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
		slug: "flooring",
		title: "Flooring Removal & Installation",
		seo: "Replacing floors in Augusta, GA? Explore Dryza’s flooring removal and installation work, including doorway transitions and subfloor repairs on selected projects.",
		heading: "New flooring from room to room.",
		intro: "Replacing a worn floor can change how a door swings or where a hallway meets a kitchen. We remove and install flooring for Augusta homeowners and renovation teams, paying close attention to those connections.",
		subheading: "Where will the floor height change?",
		paragraphs: [
			"Different materials can sit at different heights, even when the rooms share a level base. The thickness of the new flooring matters most at thresholds, beneath doors and along cabinets that will stay in place.",
			"A dip or soft spot under the old floor is worth pointing out early. The condition of the subfloor can affect how the new surface sits. We can discuss whether subfloor repair belongs in your project once the area is visible.",
		],
		tip: "If you’ve picked a floor, share the product details and a photo of each doorway where the old and new surfaces will meet.",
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
		slug: "ceilings-and-soffits",
		title: "Acoustic Ceilings & Soffits",
		seo: "Explore acoustic ceiling tiles, suspended grids and framed soffits for offices, shops and homes in Augusta, GA. See Dryza’s ceiling projects and plan your layout.",
		heading: "Ceilings that fit the space above.",
		intro: "In an office, shop or home, you may want to conceal ductwork and still keep most of the ceiling high. We install suspended ceilings and build soffits for interiors in and around Augusta.",
		subheading: "A suspended grid or a soffit?",
		paragraphs: [
			"A suspended T-grid holds acoustic tiles below the structure overhead. Removable tiles make it easier to reach the space above, a useful feature in offices where equipment may need attention later.",
			"A soffit lowers just one part of the ceiling. It can follow a run of cabinets or wrap a duct along a wall. We align the edges with windows, lighting and openings so the change in height feels intentional.",
		],
		tip: "Tell us where you need access above the ceiling and which parts of the room you’d like to keep open.",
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
