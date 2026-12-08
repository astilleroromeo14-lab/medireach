import config from "./site.config.mjs";
import { icon } from "./icons.mjs";

export const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
export { icon };

export const PAGES = ["index", "about", "services", "how-it-works", "for-schools", "partners", "faq", "contact"];
const NAV_KEYS = { index: "home", about: "about", services: "services", "how-it-works": "how", "for-schools": "schools", partners: "partners", faq: "faq", contact: "contact" };

export const btn = (href, label, kind = "primary", attrs = "") => `<a class="btn btn-${kind}" href="${esc(href)}" ${attrs}>${label}</a>`;
export const platformUrl = (mode) => (mode === "login" ? config.platform.loginUrl : config.platform.registerUrl) || `platform.html?from=${mode}`;

const tel = (n) => `<a href="tel:${n.replace(/\D/g, "")}">${n}</a>`;
const crisisBar = (t) => `<p class="crisis"><span class="wrap">${t.crisis.call} ${t.crisis.ncmh} ${tel(config.crisis.ncmh)} ${t.crisis.or} ${tel(config.crisis.emergency)}. <span class="crisis-note">${t.crisis.lead}</span></span></p>`;

const logo = (t, cls = "logo") => `<img class="${cls}" src="@@assets/img/logo-header.png" width="284" height="224" alt="${t.brand}">`;

function header(t, page) {
  const links = PAGES.map((p) => `<li class="nav-${p}"><a href="${p}.html"${p === page ? ' aria-current="page"' : ""}>${t.nav[NAV_KEYS[p]]}</a></li>`).join("");
  return `<header class="site-header"><div class="wrap header-row">
    <a class="brand" href="index.html">${logo(t)}</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav" data-open="${t.nav.menu}" data-close="${t.nav.close}"><span class="menu-bars" aria-hidden="true"></span><span class="menu-label">${t.nav.menu}</span></button>
    <nav id="site-nav" class="site-nav" aria-label="${t.alt.mainNav}"><ul>${links}</ul>
      <div class="nav-actions">${btn(platformUrl("login"), t.nav.login, "quiet")}${btn(platformUrl("register"), t.nav.start)}</div>
    </nav></div></header>`;
}

export function social(t) {
  return `<ul class="social">${["facebook", "instagram", "linkedin"].map((k) => {
    const name = { facebook: "Facebook", instagram: "Instagram", linkedin: "LinkedIn" }[k];
    return `<li>${config.social[k] ? `<a href="${esc(config.social[k])}" rel="noopener" target="_blank">${name}</a>` : `<button type="button" data-toast="${name} ${esc(t.footer.socialSoon)}">${name}</button>`}</li>`;
  }).join("")}</ul>`;
}

function footer(t) {
  const li = (h, l) => `<li><a href="${h}">${l}</a></li>`;
  return `<footer class="site-footer"><div class="wrap footer-grid">
    <div class="footer-about"><a href="index.html">${logo(t, "footer-logo")}</a><p>${t.tagline}</p><p>${t.footer.about}</p></div>
    <nav aria-label="${t.footer.explore}"><h2>${t.footer.explore}</h2><ul>${li("about.html", t.nav.about)}${li("services.html", t.nav.services)}${li("how-it-works.html", t.nav.how)}${li("faq.html", t.nav.faq)}</ul></nav>
    <nav aria-label="${t.footer.partner}"><h2>${t.footer.partner}</h2><ul>${li("for-schools.html", t.nav.schools)}${li("partners.html", t.nav.partners)}${li("contact.html?type=healthcare#inquiry", t.form.types.healthcare.title)}${li("partners.html#interest", t.partners.formTitle)}</ul></nav>
    <div><h2>${t.footer.contact}</h2><ul><li><a href="mailto:${config.contact.email}">${config.contact.email}</a>${config.contact.isPlaceholder ? ` <span class="tag">${t.contact.placeholderTag}</span>` : ""}</li>${li("contact.html", t.contact.title)}${li("privacy.html", t.footer.privacy)}</ul>${social(t)}</div>
  </div><div class="wrap footer-base"><p>© ${new Date().getFullYear()} ${t.footer.rights}</p><p>${t.footer.disclaimer}</p></div></footer>`;
}

export function layout(t, page, { title, desc, body, noindex = false }) {
  const url = config.siteUrl ? `${config.siteUrl.replace(/\/$/, "")}/${t.lang === "en" ? "" : t.lang + "/"}${page === "index" ? "" : page + ".html"}` : "";
  const clientConfig = { formEndpoint: config.formEndpoint, text: t.form.js };
  return `<!doctype html>
<html lang="${t.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${desc ? `<meta name="description" content="${esc(desc)}">` : ""}
${noindex ? '<meta name="robots" content="noindex">' : ""}
<meta name="theme-color" content="#8F1025">
<meta property="og:title" content="${esc(title)}"><meta property="og:type" content="website">${desc ? `<meta property="og:description" content="${esc(desc)}">` : ""}
${url ? `<link rel="canonical" href="${url}"><meta property="og:url" content="${url}"><meta property="og:image" content="${config.siteUrl.replace(/\/$/, "")}/assets/img/logo.jpg">` : ""}
<link rel="icon" href="@@assets/img/favicon.png">
<link rel="stylesheet" href="@@assets/css/styles.css">
<script>document.documentElement.classList.add("js")</script>
<script src="@@assets/js/main.js" defer></script>
</head>
<body>
<a class="skip" href="#main">${t.nav.skip}</a>
${crisisBar(t)}
${header(t, page)}
<main id="main" tabindex="-1">
${body}
</main>
${footer(t)}
<div class="toast" role="status" aria-live="polite"></div>
<script type="application/json" id="client-config">${JSON.stringify(clientConfig).replace(/</g, "\\u003c")}</script>
</body>
</html>`;
}

export const pageHead = (title, lead, extra = "", art = "") => `<section class="page-head"><div class="wrap${art ? " split" : ""}"><div><h1>${title}</h1><p class="lead">${lead}</p>${extra}</div>${art}</div></section>`;
export const heading = (title, text = "") => `<div class="section-head"><h2>${title}</h2>${text ? `<p>${text}</p>` : ""}</div>`;
export const ticks = (items) => `<ul class="ticks">${items.map((i) => `<li>${icon("tick")}<span>${i}</span></li>`).join("")}</ul>`;
export const features = (items, cols = 4) => `<ul class="features cols-${cols}">${items.map(([ic, h, p]) => `<li class="reveal"><span class="icon-badge">${icon(ic)}</span><h3>${h}</h3><p>${p}</p></li>`).join("")}</ul>`;

export const serviceCards = (t, list) => `<ul class="service-cards">${list.map((s) => `<li class="service-card">
  <span class="icon-badge">${icon(s.icon)}</span><h3><a href="services.html#${s.id}">${s.name}</a></h3><p>${s.short}</p>
  <details><summary>${t.servicesPage.includes}</summary>${ticks(s.points)}</details></li>`).join("")}</ul>`;

export const stationLine = (t) => `<ol class="station-line">${t.steps.map((s, i) => `<li><a href="how-it-works.html#step-${i + 1}"><span class="station">${i + 1}</span><span>${s.name}</span></a></li>`).join("")}</ol>`;

export const accordion = (items, name) => `<div class="accordion">${items.map(([q, a]) => `<details name="${name}"><summary><h3>${q}</h3></summary><p>${a}</p></details>`).join("")}</div>`;

export const cta = (title, text, actions) => `<section class="section"><div class="wrap"><div class="cta"><div><h2>${title}</h2><p>${text}</p></div><div class="actions">${actions}</div></div></div></section>`;

// ---- forms ----
export function form(t, type, { demo = false } = {}) {
  const f = t.form, L = f.fields;
  const field = (name, { kind = "text", options, req = true, auto = "", full = false, max = 120 } = {}) => {
    const id = `${type}-${name}`;
    const common = `id="${id}" name="${name}" ${req ? "required" : ""} aria-describedby="${id}-error"`;
    const control = kind === "select" ? `<select ${common}><option value="">${f.choose}</option>${options.map((o) => `<option>${o}</option>`).join("")}</select>`
      : kind === "textarea" ? `<textarea ${common} rows="5" maxlength="2000" data-min="10"></textarea>`
      : `<input type="${kind}" ${common} maxlength="${max}" ${auto ? `autocomplete="${auto}"` : ""}>`;
    return `<div class="field${full ? " full" : ""}"><label for="${id}">${L[name]}${req ? ' <span aria-hidden="true">*</span>' : ""}</label>${control}<p class="error" id="${id}-error"></p></div>`;
  };
  const check = (name, label, req) => `<div class="field full check"><input type="checkbox" id="${type}-${name}" name="${name}" ${req ? "required" : ""} aria-describedby="${type}-${name}-error"><label for="${type}-${name}">${label}</label><p class="error" id="${type}-${name}-error"></p></div>`;
  const contact = field("name", { auto: "name" }) + field("email", { kind: "email", auto: "email" });
  const phone = field("phone", { kind: "tel", req: false, auto: "tel", max: 30 });
  const bodies = {
    general: contact + field("subject", { full: true }),
    school: contact + field("school", { auto: "organization" }) + field("position", { auto: "organization-title" }) + field("size", { kind: "select", options: f.sizes }) + phone,
    healthcare: contact + field("organization", { auto: "organization" }) + field("orgType", { kind: "select", options: f.orgTypes }) + field("city") + phone,
    professional: contact + field("profession", { kind: "select", options: f.professions }) + field("city") + field("services", { full: true }),
  };
  return `<form class="form" data-type="${type}" method="post" action="#" novalidate aria-labelledby="${type}-title">
    <h3 id="${type}-title">${f.types[type].title}</h3><p class="hint">${f.required}</p>
    <p class="form-summary" role="alert" tabindex="-1" hidden></p>
    <div class="fields">${bodies[type]}${field("message", { kind: "textarea", full: true })}
    ${type === "school" ? check("demo", f.demoBox, false) : ""}
    ${type === "professional" ? check("licence", L.licence + ' <span aria-hidden="true">*</span>', true) : ""}
    ${check("consent", `${f.consent} <a href="privacy.html">${f.consentLink}</a>. <span aria-hidden="true">*</span>`, true)}
    <div class="hp" aria-hidden="true"><label>Leave empty<input type="text" name="website" tabindex="-1" autocomplete="off"></label></div></div>
    <button class="btn btn-primary" type="submit">${f.types[type].submit}</button>
    <noscript><p>${f.noscript} ${config.contact.email}.</p></noscript>
  </form>`;
}
