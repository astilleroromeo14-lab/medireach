import config from "../site.config.mjs";
import { pageHead, form, social } from "../components.mjs";

export default (t) => {
  const c = t.contact, types = ["general", "school", "healthcare", "professional"];
  return { title: c.metaTitle, desc: c.metaDesc, body: `
${pageHead(c.title, c.lead)}
<section class="section" id="inquiry"><div class="wrap form-layout">
  <aside><h2>${c.infoTitle}</h2><dl class="info">
    <dt>${c.email}</dt><dd><a href="mailto:${config.contact.email}">${config.contact.email}</a> ${config.contact.isPlaceholder ? `<span class="tag">${c.placeholderTag}</span>` : ""}</dd>
    <dt>${c.phone}</dt><dd>${c.phoneValue}</dd><dt>${c.address}</dt><dd>${c.addressValue}</dd><dt>${c.social}</dt><dd>${social(t)}</dd></dl>
    <p class="note">${c.privacyWarn}</p></aside>
  <div class="tabs"><div class="tab-list" aria-label="${c.tabsLabel}">${types.map((k) => `<a class="tab" href="#panel-${k}" id="tab-${k}" data-tab="${k}">${t.form.types[k].tab}</a>`).join("")}</div>
    ${types.map((k) => `<div class="tab-panel" id="panel-${k}" data-panel="${k}">${form(t, k)}</div>`).join("")}</div>
</div></section>` };
};
