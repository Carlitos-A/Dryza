// Datos de contacto de Dryza usados por la página /contacto.
// Si cambian el correo, el número o el usuario de Instagram, este es el
// único archivo a tocar.
export const contact = {
	email: "dryzapanels@dryzapanels.com",
	phoneDisplay: "+1 (803) 292-5089",
	// Número para enlaces sms:, con código de país y el "+" inicial.
	smsNumber: "+18032925089",
	// Número para enlaces wa.me: solo dígitos, sin "+" ni separadores.
	whatsappNumber: "18032925089",
	// Usuario de Instagram (sin "@"). Los DM de Instagram no admiten texto
	// predefinido desde la web: el mockup copia el mensaje al portapapeles
	// y abre la conversación en ig.me/m/<usuario>.
	instagramUser: "dryzapanels",
	location: "Augusta, Georgia",
} as const;

export const estimateFor = (service?: string) => service
	? `Hi Dryza! I'd like a free estimate for ${service.toLowerCase()}.`
	: "Hi! I'd like a free estimate for my project.";

// Opciones del selector de asunto de la ventana de redacción estilo Gmail.
export const emailSubjects = [
	"Free estimate",
	"Request a free estimate for Dryza panels",
	"Product question",
	"Shipping and delivery question",
	"Something else",
] as const;

// The compact form uses the device's mail app. Only /contacto composes in Gmail.
export const channels = {
	imessage: {
		label: "iMessage",
		action: "Open Messages",
		url: `sms:${contact.smsNumber}?&body=`,
		hint: "Opens your texting app (iMessage or SMS). Tap Send there.",
	},
	gmail: {
		label: "Gmail",
		action: "Open Gmail",
		url: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(contact.email)}`,
		hint: "Opens a Gmail draft in a new tab. Review it and send it there.",
	},
	whatsapp: {
		label: "WhatsApp",
		action: "Open WhatsApp",
		url: `https://wa.me/${contact.whatsappNumber}?text=`,
		hint: "Opens WhatsApp in the app or a new tab. Tap Send there.",
	},
	instagram: {
		label: "Instagram",
		action: "Copy & open Instagram",
		url: `https://ig.me/m/${contact.instagramUser}`,
		hint: "Copies your message and opens Instagram in the app or a new tab. Paste it in the chat and send.",
	},
} as const;

export type Channel = keyof typeof channels;

export function contactHrefForPath(pathname: string): string {
	const [, section, slug] = pathname.split("/");
	if (section === "services" && slug) return `/contacto?service=${encodeURIComponent(slug)}`;
	if (section === "disenos") return `/contacto?design=${encodeURIComponent(slug || "collection")}`;
	return "/contacto";
}
