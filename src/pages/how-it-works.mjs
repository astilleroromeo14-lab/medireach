import { pageHead, heading, cta, btn, icon, platformUrl } from "../components.mjs";
import { route } from "../illustrations.mjs";

export default (t) => {
  const h = t.how;
  return { title: h.metaTitle, desc: h.metaDesc, body: `
${pageHead(h.title, h.lead, "", route(t))}
<section class="section"><div class="wrap narrow"><ol class="journey">${t.steps.map((s, i) => `
  <li id="step-${i + 1}" class="reveal"><span class="station" aria-hidden="true">${i + 1}</span>
    <div class="journey-card"><span class="icon-badge">${icon(s.icon)}</span><div><h2><span class="sr">${h.step} ${i + 1}: </span>${s.name}</h2><p>${s.text}</p></div></div></li>`).join("")}</ol></div></section>
<section class="section tint"><div class="wrap">${heading(h.afterTitle)}<ul class="rows">${h.after.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ul></div></section>
${cta(t.servicesPage.ctaTitle, t.servicesPage.ctaText, btn(platformUrl("register"), h.cta, "light") + btn("contact.html?type=general#inquiry", h.ctaAlt, "ghost"))}` };
};
