import { btn, heading, features, serviceCards, stationLine, accordion, cta, ticks, icon } from "../components.mjs";
import { conversation, route } from "../illustrations.mjs";

export default (t) => {
  const h = t.home;
  const faq = [t.faq.groups[0].items[2], t.faq.groups[0].items[3], t.faq.groups[1].items[0]];
  return { title: h.metaTitle, desc: h.metaDesc, body: `
<section class="hero"><div class="wrap split">
  <div><h1>${h.title}</h1><p class="lead">${h.lead}</p>
    <div class="actions">${btn("services.html", h.ctaServices)}${btn("for-schools.html#inquiry", h.ctaPartner, "outline")}</div>
    <p class="hero-note">${icon("tick")} ${h.free}</p></div>
  <div class="hero-art">${conversation(t)}</div>
</div></section>
<section class="section"><div class="wrap">${heading(h.problemTitle, h.problemLead)}${features(h.problems)}</div></section>
<section class="section tint"><div class="wrap split">
  <div class="art-col">${route(t)}</div>
  <div><h2>${h.introTitle}</h2>${h.introText.map((p) => `<p>${p}</p>`).join("")}<p><a class="text-link" href="about.html">${h.introLink}</a></p></div>
</div></section>
<section class="section"><div class="wrap">${heading(h.servicesTitle)}${serviceCards(t, t.services.slice(0, 4))}<p class="after"><a class="text-link" href="services.html">${h.servicesLink}</a></p></div></section>
<section class="section dark"><div class="wrap">${heading(h.howTitle, h.howText)}${stationLine(t)}<p class="after"><a class="text-link" href="how-it-works.html">${h.howLink}</a></p></div></section>
<section class="section"><div class="wrap">${heading(h.whyTitle)}${features(h.why)}</div></section>
<section class="section tint"><div class="wrap split">
  <div><h2>${h.schoolsTitle}</h2><p class="lead">${h.schoolsText}</p></div>
  <div class="panel">${ticks(h.schoolsPoints)}<div class="actions">${btn("for-schools.html#inquiry", h.schoolsCta)}${btn("for-schools.html", h.schoolsMore, "quiet")}</div></div>
</div></section>
<section class="section"><div class="wrap">${heading(h.partnersTitle, h.partnersText)}
  <ul class="slots">${t.partners.placeholder.map((p) => `<li>${icon("building")}<strong>${p}</strong><span>${t.partners.open}</span></li>`).join("")}</ul>
  <p class="after"><a class="text-link" href="partners.html">${h.partnersCta}</a></p></div></section>
<section class="section tint"><div class="wrap narrow">${heading(h.faqTitle)}${accordion(faq, "home-faq")}<p class="after"><a class="text-link" href="faq.html">${h.faqLink}</a></p></div></section>
${cta(h.finalTitle, h.finalText, btn("contact.html#inquiry", h.finalCta, "light") + btn("for-schools.html?demo=1#inquiry", h.finalAlt, "ghost"))}` };
};
