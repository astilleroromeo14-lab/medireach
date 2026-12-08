import { pageHead, heading, features, ticks, btn, form, icon } from "../components.mjs";
import { network } from "../illustrations.mjs";

export default (t) => {
  const p = t.partners;
  return { title: p.metaTitle, desc: p.metaDesc, body: `
${pageHead(p.title, p.lead, `<div class="actions">${btn("contact.html?type=healthcare#inquiry", p.become)}${btn("#interest", p.register, "outline")}</div>`, network(t))}
<section class="section"><div class="wrap">${heading(p.categoriesTitle)}${features(p.categories, 5)}</div></section>
<section class="section dark"><div class="wrap">${heading(p.networkTitle)}<ol class="flow cols-4">${p.flow.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol></div></section>
<section class="section"><div class="wrap two"><div class="panel"><h2>${p.benefitsTitle}</h2>${ticks(p.benefits)}</div><div class="panel"><h2>${p.roleTitle}</h2>${ticks(p.roles)}</div></div></section>
<section class="section tint"><div class="wrap">${heading(p.placeholderTitle, p.placeholderNote)}
  <ul class="slots">${p.placeholder.map((x) => `<li>${icon("building")}<strong>${x}</strong><span>${p.open}</span></li>`).join("")}</ul>
  <p class="after">${btn("contact.html?type=healthcare#inquiry", p.become)}</p></div></section>
<section class="section" id="interest"><div class="wrap form-layout"><div><h2>${p.formTitle}</h2><p>${p.formText}</p><p><a class="text-link" href="contact.html?type=healthcare#inquiry">${p.orgLink}</a></p><p class="note">${t.contact.privacyWarn}</p></div>${form(t, "professional")}</div></section>` };
};
