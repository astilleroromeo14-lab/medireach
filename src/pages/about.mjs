import { pageHead, heading, ticks, cta, btn } from "../components.mjs";
import { route, conversation } from "../illustrations.mjs";

export default (t) => {
  const a = t.about;
  return { title: a.metaTitle, desc: a.metaDesc, body: `
${pageHead(a.title, a.lead, "", route(t))}
<section class="section"><div class="wrap prose-row"><h2>${a.backgroundTitle}</h2><p class="lead">${a.background}</p></div></section>
<section class="section tint"><div class="wrap split">
  <div><h2>${a.storyTitle}</h2><p class="note">${a.storyNote}</p>${a.story.map((p) => `<p>${p}</p>`).join("")}</div>
  <div class="art-col">${conversation(t)}</div></div></section>
<section class="section"><div class="wrap two">
  <div><h2>${a.problemTitle}</h2><p>${a.problem}</p></div><div><h2>${a.whyTitle}</h2><p>${a.why}</p></div></div>
  <div class="wrap two statements">${[a.mission, a.vision].map(([h, p], i) => `<div class="statement s${i}"><h2>${h}</h2><p>${p}</p></div>`).join("")}</div></section>
<section class="section tint"><div class="wrap">${heading(a.goalsTitle)}<ul class="rows">${a.goals.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul></div></section>
<section class="section"><div class="wrap prose-row"><h2>${a.commitTitle}</h2>${ticks(a.commitments)}</div></section>
${cta(t.home.finalTitle, t.home.finalText, btn("contact.html#inquiry", t.home.finalCta, "light") + btn("services.html", t.home.ctaServices, "ghost"))}` };
};
