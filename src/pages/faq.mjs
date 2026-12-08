import { pageHead, accordion, cta, btn } from "../components.mjs";

export default (t) => {
  const f = t.faq;
  return { title: f.metaTitle, desc: f.metaDesc, body: `
${pageHead(f.title, f.lead, `<nav class="chips" aria-label="${f.title}">${f.groups.map((g) => `<a href="#${g.id}">${g.name}</a>`).join("")}</nav>`)}
<section class="section"><div class="wrap narrow">${f.groups.map((g) => `<div class="faq-group" id="${g.id}"><h2>${g.name}</h2>${accordion(g.items, g.id)}</div>`).join("")}</div></section>
${cta(f.still, t.contact.lead, btn("contact.html#inquiry", f.ask, "light"))}` };
};
