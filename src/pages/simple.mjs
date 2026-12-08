import { pageHead, btn } from "../components.mjs";

export const platform = (t) => ({ title: t.platform.metaTitle, noindex: true, body: pageHead(t.platform.title, t.platform.lead, `<div class="actions">${btn("how-it-works.html", t.platform.primary)}${btn("contact.html#inquiry", t.platform.secondary, "outline")}</div>`) });
export const notFound = (t) => ({ title: t.notFound.metaTitle, noindex: true, body: pageHead(t.notFound.title, t.notFound.lead, `<div class="actions">${btn("index.html", t.notFound.primary)}</div>`) });
export const privacy = (t) => ({ title: t.privacy.metaTitle, body: `${pageHead(t.privacy.title, t.privacy.note)}<section class="section"><div class="wrap narrow">${t.privacy.sections.map(([h, p]) => `<h2 class="small">${h}</h2><p>${p}</p>`).join("")}</div></section>` });
