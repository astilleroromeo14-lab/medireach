import { pageHead, heading, ticks, btn, form, icon } from "../components.mjs";
import { route } from "../illustrations.mjs";

export default (t) => {
  const s = t.schools;
  const rows = (items) => `<ul class="rows">${items.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ul>`;
  return { title: s.metaTitle, desc: s.metaDesc, body: `
${pageHead(s.title, s.lead, `<div class="actions">${btn("for-schools.html?demo=1#inquiry", s.demo, "primary", "data-demo")}${btn("#inquiry", s.inquire, "outline")}</div>`, route(t))}
<section class="section"><div class="wrap prose-row"><h2>${s.introTitle}</h2><div><p class="lead">${s.intro}</p><p class="note">${s.law}</p></div></div></section>
<section class="section tint"><div class="wrap two">
  <div class="panel"><h2>${s.schoolBenefitsTitle}</h2>${ticks(s.schoolBenefits)}</div>
  <div class="panel"><h2>${s.studentBenefitsTitle}</h2>${ticks(s.studentBenefits)}</div></div></section>
<section class="section"><div class="wrap">${heading(s.modelTitle)}<ol class="flow cols-3">${s.model.map(([a, b]) => `<li><h3>${a}</h3><p>${b}</p></li>`).join("")}</ol></div>
  <div class="wrap block">${heading(s.accessTitle)}${rows(s.access)}</div></section>
<section class="section tint"><div class="wrap split">
  <div><h2>${s.dashTitle}</h2><p class="note">${s.dashNote}</p></div>
  <ul class="module-list">${s.dash.map(([a, b], i) => `<li><span class="icon-badge">${icon(["people", "wallet", "search", "chat"][i])}</span><div><h3>${a}</h3><p>${b}</p></div></li>`).join("")}</ul></div></section>
<section class="section"><div class="wrap two">
  <div><h2>${s.capTitle}</h2><ul class="pills">${s.caps.map((c) => `<li>${c}</li>`).join("")}</ul></div>
  <div><h2>${s.reqTitle}</h2><p class="note">${s.reqNote}</p>${ticks(s.reqs)}</div></div></section>
<section class="section tint" id="inquiry"><div class="wrap form-layout"><div><h2>${s.formTitle}</h2><p>${s.formText}</p><p class="note">${t.contact.privacyWarn}</p></div>${form(t, "school")}</div></section>` };
};
