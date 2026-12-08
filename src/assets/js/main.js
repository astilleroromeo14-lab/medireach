(() => {
  const config = JSON.parse(document.getElementById("client-config").textContent);
  const T = config.text;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const make = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

  // Mobile menu
  const menuBtn = $(".menu-btn"), nav = $("#site-nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    $(".menu-label", menuBtn).textContent = open ? menuBtn.dataset.close : menuBtn.dataset.open;
  };
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
  document.addEventListener("click", (e) => { if (!e.target.closest(".site-header")) setMenu(false); });
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

  // Placeholder social buttons
  let toastTimer;
  $$("[data-toast]").forEach((b) => b.addEventListener("click", () => {
    const t = $(".toast");
    t.textContent = b.dataset.toast; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 3500);
  }));

  // Reveal on scroll, only for items that start below the fold
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.remove("pending"); io.unobserve(en.target); } }));
    $$(".reveal").forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add("pending"); io.observe(el); } });
  }

  // Contact tabs
  const tabs = $$("[data-tab]");
  if (tabs.length) {
    const list = $(".tab-list");
    list.setAttribute("role", "tablist");
    const select = (key, focus) => {
      tabs.forEach((tab) => {
        const on = tab.dataset.tab === key;
        tab.setAttribute("aria-selected", String(on)); tab.tabIndex = on ? 0 : -1;
        $(`[data-panel="${tab.dataset.tab}"]`).hidden = !on;
        if (on && focus) tab.focus();
      });
    };
    tabs.forEach((tab, i) => {
      tab.setAttribute("role", "tab"); tab.setAttribute("aria-controls", `panel-${tab.dataset.tab}`);
      const panel = $(`[data-panel="${tab.dataset.tab}"]`);
      panel.setAttribute("role", "tabpanel"); panel.setAttribute("aria-labelledby", tab.id);
      tab.addEventListener("click", (e) => { e.preventDefault(); select(tab.dataset.tab); history.replaceState(null, "", `?type=${tab.dataset.tab}#inquiry`); });
      tab.addEventListener("keydown", (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (step) { e.preventDefault(); select(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true); }
        if (e.key === " ") { e.preventDefault(); select(tab.dataset.tab); }
      });
    });
    const wanted = new URLSearchParams(location.search).get("type");
    select(tabs.some((t) => t.dataset.tab === wanted) ? wanted : "general");
  }

  // "Request a demonstration" ticks the box and moves to the form
  const demoBox = $("#school-demo");
  if (demoBox) {
    const wantDemo = () => { demoBox.checked = true; };
    if (new URLSearchParams(location.search).get("demo")) wantDemo();
    $$("[data-demo]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault(); wantDemo();
      $("#inquiry").scrollIntoView();
      $("#school-name").focus({ preventScroll: true });
    }));
  }

  // Forms
  const validate = (el) => {
    const v = el.type === "checkbox" ? "" : el.value.trim();
    let msg = "";
    if (el.type === "checkbox") { if (el.required && !el.checked) msg = T[el.name] || T.missing; }
    else if (el.required && !v) msg = el.tagName === "SELECT" ? T.choose : T.missing;
    else if (v && el.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) msg = T.email;
    else if (v && el.type === "tel" && !/^(?=(?:\D*\d){7})[\d\s()+-]+$/.test(v)) msg = T.phone;
    else if (v && el.dataset.min && v.length < +el.dataset.min) msg = T.short;
    el.setAttribute("aria-invalid", String(!!msg));
    document.getElementById(`${el.id}-error`).textContent = msg;
    return !msg;
  };

  const asText = (form) => [$("h3", form).textContent, ...$$("input,select,textarea", form).filter((e) => e.name !== "website" && e.name !== "consent").map((e) => {
    const label = $(`label[for="${e.id}"]`, form).textContent.replace("*", "").trim();
    return e.type === "checkbox" ? `${label}: ${e.checked ? T.yes : T.no}` : `${label}: ${e.value.trim()}`;
  })].join("\n");

  const showResult = (form, kind, title, text, actions = []) => {
    const h = make("h3", { textContent: title, tabIndex: -1 });
    const box = make("div", { className: `result ${kind}` }, h, make("p", { textContent: text }), make("div", { className: "actions" }, ...actions));
    box.setAttribute("role", kind === "fail" ? "alert" : "status");
    form.hidden = true; form.after(box); h.focus();
    return box;
  };
  const button = (label, cls, onClick) => { const b = make("button", { type: "button", className: `btn ${cls}`, textContent: label }); b.addEventListener("click", onClick); return b; };

  $$("form.form").forEach((form) => {
    const fields = $$("input,select,textarea", form).filter((e) => e.name !== "website");
    const summary = $(".form-summary", form), submit = $('[type="submit"]', form);
    fields.forEach((el) => {
      el.addEventListener("blur", () => { if (el.value && el.type !== "checkbox") validate(el); });
      el.addEventListener(el.type === "checkbox" || el.tagName === "SELECT" ? "change" : "input", () => {
        if (el.getAttribute("aria-invalid") === "true") validate(el);
        if (!$('[aria-invalid="true"]', form)) summary.hidden = true;
      });
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submit.disabled) return;
      const bad = fields.filter((el) => !validate(el));
      summary.hidden = !bad.length;
      if (bad.length) { summary.textContent = T.summary; bad[0].focus(); return; }
      if (form.elements.website.value) return; // spam trap

      const label = submit.textContent;
      submit.disabled = true; submit.classList.add("loading"); submit.textContent = T.sending;
      const done = () => { submit.disabled = false; submit.classList.remove("loading"); submit.textContent = label; };
      const again = (reset) => button(T.again, "btn-outline", () => {
        form.nextElementSibling.remove(); form.hidden = false;
        if (reset) form.reset();
        fields[0].focus();
      });

      if (!config.formEndpoint) {
        await new Promise((r) => setTimeout(r, 600));
        done();
        const text = asText(form);
        const copy = button(T.copy, "btn-primary", async () => {
          try { await navigator.clipboard.writeText(text); copy.textContent = T.copied; }
          catch { copy.textContent = T.copyFail; if (!$("pre", copy.closest(".result"))) copy.closest(".result").append(make("pre", { textContent: text })); }
        });
        // Keep the typed values: nothing was sent.
        showResult(form, "warn", T.demoTitle, T.demoText, [copy, again(false)]);
        return;
      }
      const abort = new AbortController(), timer = setTimeout(() => abort.abort(), 15000);
      try {
        const data = Object.fromEntries(new FormData(form));
        delete data.website;
        const res = await fetch(config.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ type: form.dataset.type, ...data }), signal: abort.signal });
        if (!res.ok) throw new Error(res.status);
        showResult(form, "ok", T.okTitle, T.okText, [again(true)]);
      } catch {
        showResult(form, "fail", T.errTitle, T.errText, [again(false)]);
      } finally { clearTimeout(timer); done(); }
    });
  });

})();
