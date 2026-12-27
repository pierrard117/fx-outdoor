/* FX Outdoor · v3 · comportements (FR / NL) */
{
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fin = matchMedia("(pointer: fine)").matches;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = location.pathname.split("/").pop() || "index.html";
const img = (name, alt, cls = "", lazy = true, sizes = "(max-width:900px) 100vw, 50vw") =>
  `<img src="${IMG(name, 800)}" srcset="${SRCSET(name)}" sizes="${sizes}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ""}${lazy ? ' loading="lazy" decoding="async"' : ""}>`;

/* --- menu --- */
const burger = $(".burger");
burger?.addEventListener("click", () => {
  const o = document.body.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
  burger.setAttribute("aria-label", o ? T("Fermer le menu", "Menu sluiten") : "Menu");
});
addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("open")) burger.click(); });

/* --- transition de page : trait LED (≈ 560 ms au total) --- */
let fromNav = false;
try { fromNav = sessionStorage.getItem("fx-nav") === "1"; sessionStorage.removeItem("fx-nav"); } catch (e) {}
if (fromNav && !reduit) {
  document.body.classList.add("arriving");
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("go")));
  setTimeout(() => document.body.classList.remove("arriving", "go"), 450);
}
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a || reduit || e.defaultPrevented) return;
  const href = a.getAttribute("href") || "";
  if (!href || href.startsWith("#") || /^(mailto|tel|https?):/.test(href) || a.target === "_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey) return;
  const [p, h] = href.split("#");
  if ((p === "" || p === page) && h) return;
  e.preventDefault();
  document.body.classList.remove("open");
  document.body.classList.add("leaving");
  try { sessionStorage.setItem("fx-nav", "1"); } catch (err) {}
  setTimeout(() => (location.href = href), 240);
});
addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("leaving"); });

/* --- apparition douce au scroll --- */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));

/* --- ACCUEIL : animation #10 « page derrière un trait » (1 fois par visite) + diaporama --- */
const hero = $(".hero");
if (hero) {
  let seen = false;
  try { seen = sessionStorage.getItem("fx-intro") === "1"; sessionStorage.setItem("fx-intro", "1"); } catch (e) {}
  if (!seen && !reduit && !fromNav) {
    document.body.classList.add("intro");
    setTimeout(() => document.body.classList.remove("intro"), 2600);
  }
  const imgs = $$(".ph img", hero), name = $(".who b", hero);
  let i = 0, timer;
  const next = () => {
    imgs[i].classList.remove("on"); i = (i + 1) % imgs.length;
    const im = imgs[i];
    if (!im.getAttribute("src") && im.dataset.src) { im.srcset = im.dataset.srcset; im.src = im.dataset.src; }
    im.classList.add("on");
    if (name) name.textContent = im.dataset.name;
  };
  if (imgs.length > 1 && !reduit) {
    new IntersectionObserver(([en]) => { clearInterval(timer); if (en.isIntersecting) timer = setInterval(next, 6000); }).observe(hero);
  }
}

/* --- ACCUEIL : index des collections --- */
const cxList = $(".cx-list"), cxView = $(".cx-view");
if (cxList) {
  cxList.innerHTML = COLLECTIONS.map((c, k) => `<li><a href="collection.html#${c.id}" data-k="${k}" class="${k ? "" : "on"}">
    <span class="n">0${k + 1}</span>
    <span class="t">${c.name}<span class="d">${esc(tr(c.short))}</span><span class="m">${img(c.photos[0], "Lisa Outdoor " + c.name, "", true, "100vw")}</span></span>
    <span class="ar" aria-hidden="true">→</span></a></li>`).join("");
  if (cxView) {
    cxView.innerHTML = COLLECTIONS.map((c, k) => img(c.photos[0], T("Cuisine Lisa Outdoor ", "Lisa Outdoor buitenkeuken ") + c.name, k ? "" : "on", true, "50vw")).join("");
    const show = k => { $$("a", cxList).forEach((a, j) => a.classList.toggle("on", j === k)); $$("img", cxView).forEach((m, j) => m.classList.toggle("on", j === k)); };
    $$("a", cxList).forEach(a => { a.addEventListener("pointerenter", () => show(+a.dataset.k)); a.addEventListener("focus", () => show(+a.dataset.k)); });
  }
}

/* --- COLLECTIONS : animation #5 cartes 3D avec reflet --- */
const grid = $("[data-cards]");
if (grid) {
  grid.innerHTML = COLLECTIONS.map((c, n) => `<div class="card rv" id="${c.id}" data-id="${c.id}" tabindex="0" role="button" aria-label="${T("Voir la collection", "Bekijk de collectie")} ${c.name}">
    <div class="c3d">${img(c.photos[0], T("Cuisine extérieure Lisa Outdoor ", "Lisa Outdoor buitenkeuken ") + c.name, "", n > 1, n < 2 ? "(max-width:980px) 100vw, 50vw" : "(max-width:980px) 100vw, 33vw")}<div class="reflet"></div></div>
    <div class="meta"><div><h3>${c.name}</h3><p>${esc(tr(c.short))}</p></div><span class="tag">${c.photos.length} ${T("photos", "foto's")}</span></div></div>`).join("");
  $$(".rv", grid).forEach(el => io.observe(el));
  if (!reduit && fin) $$(".card", grid).forEach(card => {
    const c = $(".c3d", card), ref = $(".reflet", card), MAX = 9;   // MAX = inclinaison en degrés
    card.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(1100px) rotateX(${(.5 - y) * MAX * 2}deg) rotateY(${(x - .5) * MAX * 2}deg) scale(1.02)`;
      ref.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.3), transparent 55%)`;
    });
    card.addEventListener("pointerleave", () => { c.style.transform = "perspective(1100px)"; ref.style.background = "none"; });
  });

  const modal = $(".modal");
  let lastFocus = null;
  const open = id => {
    const c = COLLECTIONS.find(x => x.id === id);
    if (!c) return;
    lastFocus = document.activeElement;
    $(".gal", modal).innerHTML = `<div class="main">${img(c.photos[0], "Lisa Outdoor " + c.name, "", false, "(max-width:900px) 100vw, 60vw")}</div>
      <div class="thumbs">${c.photos.map((p, k) => `<button class="${k ? "" : "on"}" data-p="${p}" aria-label="Photo ${k + 1}"><img src="${IMG(p, 800)}" alt="" loading="lazy"></button>`).join("")}</div>`;
    $(".info", modal).innerHTML = `<span class="label">Lisa Outdoor · ${esc(tr(c.tag))}</span><h2>${c.name}</h2><p>${esc(tr(c.desc))}</p>
      <ul class="spec">${c.specs.map(([a, b]) => `<li><span>${esc(tr(a))}</span><span>${esc(tr(b))}</span></li>`).join("")}</ul>
      <div class="btns"><a class="btn btn-led" href="contact.html?produit=${encodeURIComponent("Lisa Outdoor " + c.name)}">${T("Demander un devis", "Offerte aanvragen")}</a><a class="btn" href="configurateur.html?c=${c.id}">${T("Composer", "Samenstellen")} <span class="ar">→</span></a></div>`;
    $$(".thumbs button", modal).forEach(b => b.addEventListener("click", () => {
      const m = $(".main img", modal); m.style.opacity = 0;
      setTimeout(() => { m.srcset = SRCSET(b.dataset.p); m.src = IMG(b.dataset.p, 800); m.style.opacity = 1; }, 180);
      $$(".thumbs button", modal).forEach(x => x.classList.toggle("on", x === b));
    }));
    modal.classList.add("open"); document.body.style.overflow = "hidden"; $(".x", modal).focus();
  };
  const close = () => { if (!modal.classList.contains("open")) return; modal.classList.remove("open"); document.body.style.overflow = ""; lastFocus?.focus(); };
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(c.dataset.id); });
  grid.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { const c = e.target.closest(".card"); if (c) { e.preventDefault(); open(c.dataset.id); } } });
  $(".bgk", modal).addEventListener("click", close);
  $(".x", modal).addEventListener("click", close);
  addEventListener("keydown", e => e.key === "Escape" && close());
  const h = location.hash.slice(1);
  if (h) setTimeout(() => open(h), 450);
}

/* --- galerie + agrandissement --- */
const gal = $("[data-gallery]");
if (gal) {
  const all = COLLECTIONS.flatMap(c => c.photos.map(p => ({ p, n: c.name })));
  gal.innerHTML = all.map((x, k) => `<button class="gi" data-k="${k}" aria-label="${T("Agrandir la photo", "Foto vergroten")} ${x.n} ${k + 1}">${img(x.p, "Lisa Outdoor " + x.n, "", true, "(max-width:640px) 50vw, 33vw")}<span>${x.n}</span></button>`).join("");
  const lb = $(".lb"), im = $("img", lb), cap = $(".cap", lb);
  let k = 0, lastFocus = null;
  const show = n => { k = (n + all.length) % all.length; im.src = IMG(all[k].p); im.alt = "Lisa Outdoor " + all[k].n; cap.textContent = `${all[k].n} · ${k + 1} / ${all.length}`; };
  const shut = () => { lb.classList.remove("open"); lastFocus?.focus(); };
  gal.addEventListener("click", e => { const b = e.target.closest(".gi"); if (b) { lastFocus = b; show(+b.dataset.k); lb.classList.add("open"); $(".x", lb).focus(); } });
  $(".pv", lb).addEventListener("click", () => show(k - 1));
  $(".nx", lb).addEventListener("click", () => show(k + 1));
  $(".x", lb).addEventListener("click", shut);
  let sx = null;
  lb.addEventListener("pointerdown", e => (sx = e.clientX));
  lb.addEventListener("pointerup", e => { if (sx !== null && Math.abs(e.clientX - sx) > 50) show(k + (e.clientX < sx ? 1 : -1)); sx = null; });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") shut();
    if (e.key === "ArrowLeft") show(k - 1);
    if (e.key === "ArrowRight") show(k + 1);
  });
}

/* --- SAVOIR-FAIRE : animation #4 titre qui s'allume mot par mot --- */
const mots = $(".mots");
if (mots) {
  const sec = mots.closest(".manif");
  mots.innerHTML = mots.textContent.trim().split(/\s+/).map(w => `<span class="${w.startsWith("*") ? "led" : ""}">${w.replace(/^\*/, "")} </span>`).join("");
  const sp = [...mots.children];
  if (reduit) sp.forEach(m => (m.style.opacity = 1));
  else {
    let raf = 0;
    const maj = () => {
      raf = 0;
      const r = sec.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight));
      sp.forEach((m, i) => (m.style.opacity = lerp(.4, 1, clamp(p * (sp.length + 2) - i))));
    };
    addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(maj); }, { passive: true }); maj();
  }
}

/* --- REVENDEUR : animation #3 bouton aimanté --- */
if (!reduit && fin) $$(".aimant").forEach(b => {
  const s = b.firstElementChild; let tx = 0, ty = 0, x = 0, y = 0, on = false;
  const ZONE = 110, FORCE = .4;   // ZONE = distance d'attraction (px), FORCE = intensité
  addEventListener("pointermove", e => {
    const r = b.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
    const inZ = Math.abs(dx) < r.width / 2 + ZONE && Math.abs(dy) < r.height / 2 + ZONE;
    tx = inZ ? dx * FORCE : 0; ty = inZ ? dy * FORCE : 0;
  }, { passive: true });
  new IntersectionObserver(([en]) => { on = en.isIntersecting; if (on) requestAnimationFrame(loop); }).observe(b);
  function loop() {
    x = lerp(x, tx, .16); y = lerp(y, ty, .16);
    b.style.transform = `translate(${x}px,${y}px)`; s.style.transform = `translate(${x * .35}px,${y * .35}px)`;
    if (on) requestAnimationFrame(loop);
  }
});

/* --- CONFIGURATEUR : choix + rendu 3D qu'on fait tourner --- */
const cfg = $("[data-config]");
if (cfg) {
  const st = { col: "elba", size: "3", cook: "grill", extra: [], finish: "anthracite", top: "inox" };
  const setCol = id => { const c = COLLECTIONS.find(x => x.id === id); st.col = id; st.finish = c.look.finish; st.top = c.look.top; if (c.look.cook) st.cook = c.look.cook; };
  const q = new URLSearchParams(location.search).get("c");
  setCol(COLLECTIONS.some(c => c.id === q) ? q : "elba");
  const stage = $(".k3d", cfg), pic = $(".pic img", cfg), light = $("#cfg-light");
  let rx = -16, ry = -26, touched = false, kb = null, scale = 1;
  const pose = () => { if (kb) { kb.style.transform = `scale(${scale}) rotateX(${rx}deg) rotateY(${ry}deg)`; kb.style.setProperty("--ry", ry); } };
  const fit = () => { const n = build().length * MW + 24; scale = Math.min(1.25, (stage.clientWidth * .78) / n, (stage.clientHeight * .62) / 210); pose(); };
  const build = () => {
    let m = [st.cook, ...st.extra];
    while (m.length < +st.size) m.push("storage");
    m = m.slice(0, +st.size);
    m.splice(m.indexOf(st.cook), 1); m.splice(Math.floor(m.length / 2), 0, st.cook);
    return m;
  };
  const flash = el => { if (!el || reduit) return; el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash"); };
  const draw = changed => {
    const c = COLLECTIONS.find(x => x.id === st.col), isT = st.col === "serie-t", mods = build();
    if (isT) { st.finish = "noir"; st.top = "hpl"; }
    else { if (st.finish === "noir") st.finish = "anthracite"; if (st.top === "hpl") st.top = "inox"; }
    stage.querySelector(".kbox")?.remove();
    stage.insertAdjacentHTML("afterbegin", kitchen3D({ modules: mods, finish: st.finish, top: st.top, plus: st.col === "elba-plus" }));
    kb = $(".kbox", stage); fit();
    stage.classList.toggle("off", !light.checked);
    if (changed === "finish" || changed === "top" || changed === "col") flash(stage);
    if (!pic.src.includes(c.photos[0] + "-")) { pic.style.opacity = 0; setTimeout(() => { pic.srcset = SRCSET(c.photos[0]); pic.src = IMG(c.photos[0], 800); pic.alt = T("Cuisine Lisa Outdoor ", "Lisa Outdoor buitenkeuken ") + c.name; pic.style.opacity = 1; }, 220); }
    $("#cfg-name").textContent = "Lisa " + c.name;
    $("#cfg-n").textContent = mods.length + " modules";
    $$("[data-k]", cfg).forEach(b => {
      const on = st[b.dataset.k] === b.dataset.v;
      b.classList.toggle("on", on); b.setAttribute("aria-pressed", on);
      if (b.dataset.k === "finish" || b.dataset.k === "top") b.disabled = isT ? !["noir", "hpl"].includes(b.dataset.v) : ["noir", "hpl"].includes(b.dataset.v);
    });
    $$("[data-extra]", cfg).forEach(i => (i.checked = st.extra.includes(i.dataset.extra)));
    const ml = mods.map(m => tr(MODULE_LABEL[m]));
    $(".sum ul", cfg).innerHTML = `<li>Collection <b>Lisa ${c.name}</b></li><li>Modules <b>${ml.join(", ")}</b></li><li>${T("Finition", "Afwerking")} <b>${tr(FINISHES[st.finish].name)}</b></li><li>${T("Plan", "Werkblad")} <b>${tr(TOPS[st.top].name)}</b></li>`;
    const t = T(`Ma configuration : Lisa ${c.name}, ${ml.join(" / ")}, finition ${tr(FINISHES[st.finish].name)}, plan ${tr(TOPS[st.top].name)}.`,
                `Mijn samenstelling: Lisa ${c.name}, ${ml.join(" / ")}, afwerking ${tr(FINISHES[st.finish].name)}, werkblad ${tr(TOPS[st.top].name)}.`);
    $("#cfg-go").href = "contact.html?config=" + encodeURIComponent(t);
  };
  $$("[data-k]", cfg).forEach(b => b.addEventListener("click", () => {
    if (b.dataset.k === "col") setCol(b.dataset.v); else st[b.dataset.k] = b.dataset.v;
    draw(b.dataset.k);
    if (b.dataset.k === "finish" || b.dataset.k === "top") flash(b);
  }));
  $$("[data-extra]", cfg).forEach(i => i.addEventListener("change", () => {
    st.extra = $$("[data-extra]:checked", cfg).map(x => x.dataset.extra);
    if (+st.size < st.extra.length + 1) st.size = String(Math.min(5, st.extra.length + 1));
    draw("extra");
  }));
  light.addEventListener("change", () => stage.classList.toggle("off", !light.checked));
  /* faire tourner la cuisine au doigt ou à la souris */
  let drag = null;
  stage.addEventListener("pointerdown", e => { drag = { x: e.clientX, y: e.clientY, rx, ry }; touched = true; stage.setPointerCapture(e.pointerId); stage.classList.add("drag"); });
  stage.addEventListener("pointermove", e => { if (!drag) return; ry = clamp(drag.ry + (e.clientX - drag.x) * .35, -48, 48); rx = clamp(drag.rx - (e.clientY - drag.y) * .2, -32, 0); pose(); });
  const up = () => { drag = null; stage.classList.remove("drag"); };
  stage.addEventListener("pointerup", up); stage.addEventListener("pointercancel", up);
  stage.addEventListener("keydown", e => {
    const k = { ArrowLeft: [0, -6], ArrowRight: [0, 6], ArrowUp: [-4, 0], ArrowDown: [4, 0] }[e.key];
    if (k) { e.preventDefault(); touched = true; rx = clamp(rx + k[0], -32, 0); ry = clamp(ry + k[1], -48, 48); pose(); }
  });
  /* léger balancement tant qu'on n'y a pas touché (couche « ambiance ») */
  if (!reduit) {
    let vis = false, t0 = performance.now();
    new IntersectionObserver(([en]) => { vis = en.isIntersecting; if (vis) requestAnimationFrame(sway); }).observe(stage);
    function sway(t) { if (!vis || touched) return; ry = -26 + Math.sin((t - t0) / 2200) * 9; pose(); requestAnimationFrame(sway); }
  }
  addEventListener("resize", fit);
  draw();
}

/* --- carte du Benelux en points LED --- */
$$("[data-map]").forEach(el => {
  const poly = [[4.7,53.1],[5.5,53.45],[6.9,53.45],[7.2,53.2],[7.05,52.6],[6.7,52.0],[6.0,51.85],[6.2,51.4],[5.9,51.0],[6.1,50.75],[6.4,50.3],[6.1,50.1],[6.5,49.8],[6.35,49.45],[5.8,49.5],[5.4,49.6],[4.8,49.95],[4.2,49.95],[4.0,50.35],[3.2,50.7],[2.55,51.1],[3.4,51.4],[4.0,51.95],[4.5,52.4]];
  const P = (lo, la) => [((lo - 2.2) / 5.3) * 100, ((53.8 - la) / 4.6) * 100], pp = poly.map(([a, b]) => P(a, b));
  const inside = (x, y) => { let c = false; for (let i = 0, j = pp.length - 1; i < pp.length; j = i++) { const [xi, yi] = pp[i], [xj, yj] = pp[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  let d = "";
  for (let y = 2; y < 100; y += 2.2) for (let x = 2; x < 100; x += 2.2) if (inside(x, y)) d += `<circle class="d" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".6"/>`;
  const src = el.dataset.map === "partners"
    ? PARTNERS.filter(p => p.lat && p.lon).map(p => [p.ville, p.lon, p.lat])
    : [[T("Wallonie · Luxembourg", "Wallonië · Luxemburg"), 5.3, 50.2], [T("Flandre · Pays-Bas", "Vlaanderen · Nederland"), 4.6, 51.6]];
  const pins = src.map(([n, lo, la], k) => { const [x, y] = P(lo, la); return `<g class="pin"><circle cx="${x}" cy="${y}" r="2" style="animation-delay:${k * .4}s"/><circle cx="${x}" cy="${y}" r=".9"/></g><text x="${x + 2.4}" y="${y + .8}">${esc(String(n).toUpperCase())}</text>`; }).join("");
  el.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="${T("Carte du Benelux", "Kaart van de Benelux")}">${d}${pins}</svg>`;
});

/* --- liste des partenaires --- */
const pl = $("[data-partners]");
if (pl) {
  const PAYS = { BE: T("Belgique", "België"), NL: T("Pays-Bas", "Nederland"), LU: T("Luxembourg", "Luxemburg") }, empty = $(".pempty");
  const draw = f => {
    const list = PARTNERS.filter(x => f === "all" || x.pays === f);
    pl.innerHTML = list.map(x => `<article class="pcard"><span class="label">${esc(PAYS[x.pays] || x.pays)}${x.type ? " · " + esc(tr(x.type)) : ""}</span>
      <h3>${esc(x.nom)}</h3><p>${esc(x.ville)}${x.adresse ? " · " + esc(x.adresse) : ""}</p>
      <div class="lk">${x.tel ? `<a href="tel:${esc(x.tel.replace(/\s/g, ""))}">${esc(x.tel)}</a>` : ""}${x.site ? `<a href="${esc(x.site)}" target="_blank" rel="noopener">${T("Site web", "Website")} ↗</a>` : ""}</div></article>`).join("");
    empty.hidden = list.length > 0;
    $("[data-empty]", empty).textContent = PARTNERS.length
      ? T("Pas encore de distributeur dans ce pays. Appelez l'administrateur de votre région, il vous oriente.", "Nog geen verdeler in dit land. Bel de verantwoordelijke van uw regio, hij helpt u verder.")
      : T("Les premiers distributeurs Lisa Outdoor du Benelux arrivent. En attendant, appelez l'administrateur de votre région.", "De eerste Lisa Outdoor-verdelers in de Benelux komen eraan. Bel intussen de verantwoordelijke van uw regio.");
  };
  $$("[data-pf]").forEach(b => b.addEventListener("click", () => { $$("[data-pf]").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); }); draw(b.dataset.pf); }));
  draw("all");
}

/* --- formulaires : envoi par FormSubmit vers info@fxoutdoor.be --- */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@fxoutdoor.be";
$$("[data-form]").forEach(form => {
  const tabs = $$(".tab", form), type = $("[name=type]", form);
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => { x.classList.toggle("on", x === t); x.setAttribute("aria-pressed", x === t); });
    form.classList.toggle("pro", t.dataset.type === "pro"); type.value = t.dataset.type;
  }));
  const pr = new URLSearchParams(location.search), msg = $("textarea", form);
  if (pr.get("config")) msg.value = pr.get("config") + "\n\n";
  if (pr.get("produit")) msg.value = T(`Je voudrais un devis pour : ${pr.get("produit")}.\n\n`, `Graag een offerte voor: ${pr.get("produit")}.\n\n`);
  if (pr.get("pro")) $('.tab[data-type="pro"]', form)?.click();
  const f = $("form", form), btn = $("[type=submit]", f), err = document.createElement("p");
  err.className = "form-err"; err.setAttribute("role", "alert"); $(".form-foot", f).after(err);
  const honey = document.createElement("input");
  Object.assign(honey, { type: "text", name: "_honey", tabIndex: -1, autocomplete: "off" });
  honey.className = "hp"; honey.setAttribute("aria-hidden", "true"); f.append(honey);
  f.addEventListener("submit", async e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    if (d._honey) return;
    if (d.type !== "pro") delete d.societe;
    d.langue = LANG.toUpperCase();
    d._subject = `${d.sujet} · ${d.nom} (${d.type === "pro" ? "pro" : "particulier"}, ${d.pays}, ${d.langue})`;
    d._template = "table"; d._captcha = "false"; d.page = location.pathname.replace(/.*fx-outdoor\//, "") || "index.html";
    btn.disabled = true; btn.dataset.txt ??= btn.innerHTML; btn.textContent = T("Envoi…", "Bezig…"); err.textContent = "";
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) === "false") throw new Error(j.message || r.status);
      form.classList.add("sent"); $(".done h3", form)?.focus();
    } catch (x) {
      err.innerHTML = T(
        'L’envoi n’a pas marché. Appelez-nous : <a href="tel:+32486646280">+32 486 64 62 80</a> (Wallonie · Luxembourg) ou <a href="tel:+32477931697">+32 477 93 16 97</a> (Flandre · Pays-Bas).',
        'Het verzenden is niet gelukt. Bel ons: <a href="tel:+32486646280">+32 486 64 62 80</a> (Wallonië · Luxemburg) of <a href="tel:+32477931697">+32 477 93 16 97</a> (Vlaanderen · Nederland).');
    } finally { btn.disabled = false; btn.innerHTML = btn.dataset.txt; }
  });
  $("[data-again]", form)?.addEventListener("click", () => { form.classList.remove("sent"); $("form", form).reset(); });
});
}
