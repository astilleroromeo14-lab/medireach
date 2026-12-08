import { pageHead, ticks, cta, btn, icon, platformUrl } from "../components.mjs";

export default (t) => {
  const s = t.servicesPage;
  return { title: s.metaTitle, desc: s.metaDesc, body: `
${pageHead(s.title, s.lead, `<nav class="chips" aria-label="${s.jump}">${t.services.map((x) => `<a href="#${x.id}">${x.name}</a>`).join("")}</nav>`)}
<section class="section"><div class="wrap">${t.services.map((x) => `
  <article class="service-block" id="${x.id}">
    <div><span class="icon-badge big">${icon(x.icon)}</span><h2>${x.name}</h2><p class="lead">${x.long}</p>
      ${x.id === "network" ? `<p><a class="text-link" href="partners.html">${t.home.partnersCta}</a></p>` : ""}</div>
    <div class="panel"><h3>${s.includes}</h3>${ticks(x.points)}<p class="note">${x.note}</p></div>
  </article>`).join("")}</div></section>
${cta(s.ctaTitle, s.ctaText, btn(platformUrl("login"), s.ctaButton, "light") + btn("how-it-works.html", t.nav.how, "ghost"))}` };
};
