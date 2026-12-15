import { channels, contact, estimateFor, type Channel } from "./contact";

function initialEstimate(form: HTMLFormElement) {
	const params = new URLSearchParams(location.search);
	for (const key of ["service", "design"] as const) {
		const slug = params.get(key);
		if (!slug) continue;
		if (key === "design" && slug === "collection") {
			return "Hi Dryza! Are your decorative wall and ceiling panels available for my project?";
		}
		const names: Record<string, string> = JSON.parse(form.dataset[`${key}s`]!);
		if (!Object.hasOwn(names, slug)) continue;
		return key === "service"
			? estimateFor(names[slug])
			: `Hi Dryza! Are the ${names[slug]} panels available for my project? I'd like to discuss an estimate.`;
	}
	return estimateFor();
}

export function setupContact(form: HTMLFormElement) {
	const message = form.querySelector<HTMLTextAreaElement>("#contact-message")!;
	const error = form.querySelector<HTMLElement>("#message-error")!;
	const subject = form.querySelector<HTMLSelectElement>("#subject")!;
	const draft = form.querySelector<HTMLElement>("#draft")!;
	const action = form.querySelector<HTMLElement>("#action-label")!;
	const hint = form.querySelector<HTMLElement>("#action-hint")!;
	const status = form.querySelector<HTMLElement>('[role="status"]')!;
	const alternativeEmail = form.querySelector<HTMLAnchorElement>('[data-alternative="gmail"] a')!;
	const selected = () => form.querySelector<HTMLInputElement>("input:checked")!.value as Channel;
	const emailSubject = () => `Dryza website client - ${subject.value}`;
	let revision = 0;

	const updateDraft = () => {
		revision++;
		const text = message.value.trim();
		draft.textContent = text || "Your message will appear here.";
		status.textContent = "";
		if (selected() === "gmail") {
			form.querySelector<HTMLElement>("#email-subject")!.textContent = emailSubject();
			alternativeEmail.href = `mailto:${contact.email}?subject=${encodeURIComponent(emailSubject())}&body=${encodeURIComponent(text)}`;
		}
		if (text) {
			message.removeAttribute("aria-invalid");
			error.textContent = "";
		}
	};

	const updateChannel = () => {
		const id = selected();
		const channel = channels[id];
		form.dataset.channel = id;
		form.querySelector<HTMLElement>("#subject-field")!.hidden = id !== "gmail";
		form.querySelector<HTMLElement>("#recipient")!.textContent = id === "instagram" ? `@${contact.instagramUser}` : "Dryza";
		form.querySelector<HTMLElement>("#app-name")!.textContent = id === "imessage" ? "Messages" : channel.label;
		action.textContent = channel.action;
		hint.textContent = channel.hint;
		form.querySelectorAll<HTMLElement>("[data-alternative]").forEach(el => {
			el.hidden = el.dataset.alternative !== id;
		});
		updateDraft();
	};

	if (message.value === message.defaultValue) message.value = initialEstimate(form);
	message.addEventListener("input", updateDraft);
	subject.addEventListener("change", updateDraft);
	form.querySelector("fieldset")!.addEventListener("change", updateChannel);
	window.addEventListener("pageshow", updateChannel);
	updateChannel();

	form.addEventListener("submit", async event => {
		event.preventDefault();
		const id = selected();
		const text = message.value.trim();
		if (!text) {
			message.setAttribute("aria-invalid", "true");
			error.textContent = "Write a message to continue.";
			message.focus();
			return;
		}

		const { label, url } = channels[id];
		const attempt = ++revision;
		status.textContent = id === "instagram" ? "Copying your message…" : `Opening ${label}…`;
		try {
			if (id === "imessage") {
				location.href = url + encodeURIComponent(text);
				status.textContent = "Send the draft in your texting app. If it didn’t open, try another app or call us.";
				return;
			}

			// Start copying while the page still has focus. Open before awaiting a prompt.
			const copied = id === "instagram" && navigator.clipboard?.writeText(text).then(() => true, () => false);
			const tab = window.open("about:blank", "_blank");
			if (!tab) {
				status.textContent = `Your browser blocked ${label}. Allow pop-ups for this site and try again.`;
				return;
			}
			tab.opener = null;
			if (id === "instagram") {
				tab.location.replace(url);
				const success = await copied;
				if (attempt !== revision) return;
				status.textContent = success
					? "Message copied. Paste it in Instagram and tap Send."
					: "Couldn’t copy automatically. Copy the message above, then paste it in Instagram and tap Send.";
			} else {
				const destination = id === "gmail"
					? `${url}&su=${encodeURIComponent(emailSubject())}&body=${encodeURIComponent(text)}`
					: url + encodeURIComponent(text);
				tab.location.replace(destination);
				status.textContent = `Draft ready. Finish sending in ${label}. If it didn’t open, try another app.`;
			}
		} catch {
			status.textContent = `Couldn’t open ${label}. Your draft is still here. Try again or choose another app.`;
		} finally {
			if (attempt === revision) status.scrollIntoView({ block: "nearest" });
		}
	});
}
