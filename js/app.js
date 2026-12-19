/* FX Outdoor — v2 · comportements */
{
const reduit = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fin = matchMedia("(pointer: fine)").matches;
const lerp = (a, b, k) => a + (b - a) * k;
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const page = location.pathname.split("/").pop() || "index.html";

/* --- menu --- */
$(".burger")?.addEventListener("click", () => {
  const o = document.body.classList.toggle("open");
  $(".burger").setAttribute("aria-expanded", o);
});

/* --- page transition: LED line --- */
let fromNav = false;
try { fromNav = sessionStorage.getItem("fx-nav") === "1"; sessionStorage.removeItem("fx-nav"); } catch (e) {}
if (fromNav && !reduit) {
  document.body.classList.add("arriving");
  requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("go")));
  setTimeout(() => document.body.classList.remove("arriving", "go"), 900);
}
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a || reduit) return;
  const href = a.getAttribute("href") || "";
  if (!href || href.startsWith("#") || /^(mailto|tel|https?):/.test(href) || a.target === "_blank" || e.metaKey || e.ctrlKey) return;
  const [p, h] = href.split("#");
  if ((p === "" || p === page) && h) return;
  e.preventDefault();
  document.body.classList.remove("open");
  document.body.classList.add("leaving");
  try { sessionStorage.setItem("fx-nav", "1"); } catch (err) {}
  setTimeout(() => (location.href = href), 650);
});
addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("leaving"); });

/* --- reveal --- */
const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { threshold: .12 });
$$(".rv").forEach(el => io.observe(el));

/* --- HOME: #10 intro (once per visit) + slideshow --- */
const hero = $(".hero");
if (hero) {
  let seen = false;
  try { seen = sessionStorage.getItem("fx-intro") === "1"; sessionStorage.setItem("fx-intro", "1"); } catch (e) {}
  if (!seen && !reduit && !fromNav) {
    document.body.classList.add("intro");
    setTimeout(() => document.body.classList.remove("intro"), 3600);
  }
  const imgs = $$(".ph img", hero), name = $(".who b", hero);
  let i = 0;
  if (imgs.length > 1 && !reduit) setInterval(() => {
    imgs[i].classList.remove("on"); i = (i + 1) % imgs.length; imgs[i].classList.add("on");
    if (name) name.textContent = imgs[i].dataset.name;
  }, 6000);
}

/* --- HOME: collections index --- */
const cxList = $(".cx-list"), cxView = $(".cx-view");
if (cxList) {
  cxList.innerHTML = COLLECTIONS.map((c, k) => `<li><a href="collection.html#${c.id}" data-k="${k}" class="${k ? "" : "on"}">
    <span class="n">0${k + 1}</span>
    <span class="t">${c.name}<span class="d">${c.short}</span><span class="m"><img src="${PH + c.photos[0]}" alt="Lisa Outdoor ${c.name}" loading="lazy"></span></span>
    <span class="ar">→</span></a></li>`).join("");
  if (cxView) {
    cxView.innerHTML = COLLECTIONS.map((c, k) => `<img src="${PH + c.photos[0]}" alt="Cuisine Lisa Outdoor ${c.name}" class="${k ? "" : "on"}" loading="lazy">`).join("");
    const show = k => { $$("a", cxList).forEach((a, j) => a.classList.toggle("on", j === k)); $$("img", cxView).forEach((m, j) => m.classList.toggle("on", j === k)); };
    $$("a", cxList).forEach(a => { a.addEventListener("pointerenter", () => show(+a.dataset.k)); a.addEventListener("focus", () => show(+a.dataset.k)); });
  }
}

/* --- COLLECTIONS: #5 cards that tilt in 3D --- */
const grid = $("[data-cards]");
if (grid) {
  grid.innerHTML = COLLECTIONS.map(c => `<article class="card rv" id="${c.id}" data-id="${c.id}" tabindex="0" role="button" aria-label="Voir la collection ${c.name}">
    <div class="c3d"><img src="${PH + c.photos[0]}" alt="Cuisine extérieure Lisa Outdoor ${c.name}" loading="lazy"><div class="reflet"></div></div>
    <div class="meta"><div><h3>${c.name}</h3><p>${c.short}</p></div><span class="tag">${c.photos.length} photos</span></div></article>`).join("");
  $$(".rv", grid).forEach(el => io.observe(el));
  if (!reduit && fin) $$(".card", grid).forEach(card => {
    const c = $(".c3d", card), ref = $(".reflet", card), MAX = 9;
    card.addEventListener("pointermove", e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      c.style.transform = `perspective(1100px) rotateX(${(.5 - y) * MAX * 2}deg) rotateY(${(x - .5) * MAX * 2}deg) scale(1.02)`;
      ref.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(255,255,255,.3), transparent 55%)`;
    });
    card.addEventListener("pointerleave", () => { c.style.transform = "perspective(1100px)"; ref.style.background = "none"; });
  });

  const modal = $(".modal");
  const open = id => {
    const c = COLLECTIONS.find(x => x.id === id);
    if (!c) return;
    $(".gal", modal).innerHTML = `<div class="main"><img src="${PH + c.photos[0]}" alt="Lisa Outdoor ${c.name}"></div>
      <div class="thumbs">${c.photos.map((p, k) => `<button class="${k ? "" : "on"}" data-src="${PH + p}" aria-label="Photo ${k + 1}"><img src="${PH + p}" alt=""></button>`).join("")}</div>`;
    $(".info", modal).innerHTML = `<span class="label">Lisa Outdoor · ${c.tag}</span><h2>${c.name}</h2><p>${c.desc}</p>
      <ul class="spec">${c.specs.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("")}</ul>
      <div class="btns"><a class="btn btn-led" href="contact.html?produit=${encodeURIComponent("Lisa Outdoor " + c.name)}">Demander un devis</a><a class="btn" href="configurateur.html?c=${c.id}">Composer <span class="ar">→</span></a></div>`;
    $$(".thumbs button", modal).forEach(b => b.addEventListener("click", () => {
      const m = $(".main img", modal); m.style.opacity = 0;
      setTimeout(() => { m.src = b.dataset.src; m.style.opacity = 1; }, 200);
      $$(".thumbs button", modal).forEach(x => x.classList.toggle("on", x === b));
    }));
    modal.classList.add("open"); document.body.style.overflow = "hidden"; $(".x", modal).focus();
  };
  const close = () => { modal.classList.remove("open"); document.body.style.overflow = ""; };
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(c.dataset.id); });
  grid.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { const c = e.target.closest(".card"); if (c) { e.preventDefault(); open(c.dataset.id); } } });
  $(".bgk", modal).addEventListener("click", close);
  $(".x", modal).addEventListener("click", close);
  addEventListener("keydown", e => e.key === "Escape" && close());
  const h = location.hash.slice(1);
  if (h) setTimeout(() => open(h), 500);
}

/* --- gallery + lightbox --- */
const gal = $("[data-gallery]");
if (gal) {
  const all = COLLECTIONS.flatMap(c => c.photos.map(p => ({ p, n: c.name })));
  gal.innerHTML = all.map((x, k) => `<button class="gi" data-k="${k}"><img src="${PH + x.p}" alt="Lisa Outdoor ${x.n}" loading="lazy"><span>${x.n}</span></button>`).join("");
  const lb = $(".lb"), im = $("img", lb), cap = $(".cap", lb);
  let k = 0;
  const show = n => { k = (n + all.length) % all.length; im.src = PH + all[k].p; cap.textContent = `${all[k].n} · ${k + 1} / ${all.length}`; };
  gal.addEventListener("click", e => { const b = e.target.closest(".gi"); if (b) { show(+b.dataset.k); lb.classList.add("open"); } });
  $(".pv", lb).addEventListener("click", () => show(k - 1));
  $(".nx", lb).addEventListener("click", () => show(k + 1));
  $(".x", lb).addEventListener("click", () => lb.classList.remove("open"));
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lb.classList.remove("open");
    if (e.key === "ArrowLeft") show(k - 1);
    if (e.key === "ArrowRight") show(k + 1);
  });
}

/* --- SAVOIR-FAIRE: #4 words light up on scroll --- */
const mots = $(".mots");
if (mots) {
  const sec = mots.closest(".manif");
  mots.innerHTML = mots.textContent.trim().split(/\s+/).map(w => `<span class="${w.startsWith("*") ? "led" : ""}">${w.replace(/^\*/, "")} </span>`).join("");
  const sp = [...mots.children];
  if (reduit) sp.forEach(m => (m.style.opacity = 1));
  else {
    const maj = () => {
      const r = sec.getBoundingClientRect(), p = clamp(-r.top / (r.height - innerHeight));
      sp.forEach((m, i) => (m.style.opacity = lerp(.12, 1, clamp(p * (sp.length + 2) - i))));
    };
    addEventListener("scroll", maj, { passive: true }); maj();
  }
}

/* --- REVENDEUR: #3 magnetic button --- */
if (!reduit && fin) $$(".aimant").forEach(b => {
  const s = b.firstElementChild; let tx = 0, ty = 0, x = 0, y = 0, on = false;
  const ZONE = 110, FORCE = .4;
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

/* --- configurator --- */
const cfg = $("[data-config]");
if (cfg) {
  const st = { col: "elba", size: "3", cook: "grill", extra: [], finish: "anthracite", top: "inox" };
  const setCol = id => { const c = COLLECTIONS.find(x => x.id === id); st.col = id; st.finish = c.svg.finish; st.top = c.svg.top; if (c.svg.cook) st.cook = c.svg.cook; };
  const q = new URLSearchParams(location.search).get("c");
  setCol(COLLECTIONS.some(c => c.id === q) ? q : "elba");
  const sch = $(".sch-render", cfg), pic = $(".pic img", cfg), light = $("#cfg-light");
  const build = () => {
    let m = [st.cook, ...st.extra];
    while (m.length < +st.size) m.push("storage");
    m = m.slice(0, +st.size);
    m.splice(m.indexOf(st.cook), 1); m.splice(Math.floor(m.length / 2), 0, st.cook);
    return m;
  };
  const draw = () => {
    const c = COLLECTIONS.find(x => x.id === st.col), isT = st.col === "serie-t", mods = build();
    if (isT) { st.finish = "noir"; st.top = "hpl"; }
    else { if (st.finish === "noir") st.finish = "anthracite"; if (st.top === "hpl") st.top = "inox"; }
    sch.innerHTML = kitchenSVG({ modules: mods, finish: st.finish, top: st.top, plus: st.col === "elba-plus" });
    if (!light.checked) $(".kitchen", sch).classList.add("off");
    if (!pic.src.endsWith(c.photos[0])) { pic.style.opacity = 0; setTimeout(() => { pic.src = PH + c.photos[0]; pic.style.opacity = 1; }, 250); }
    $("#cfg-name").textContent = "Lisa " + c.name;
    $("#cfg-n").textContent = mods.length + " modules";
    $$("[data-k]", cfg).forEach(b => {
      b.classList.toggle("on", st[b.dataset.k] === b.dataset.v);
      if (b.dataset.k === "finish" || b.dataset.k === "top") b.disabled = isT ? !["noir", "hpl"].includes(b.dataset.v) : ["noir", "hpl"].includes(b.dataset.v);
    });
    $$("[data-extra]", cfg).forEach(i => (i.checked = st.extra.includes(i.dataset.extra)));
    $(".sum ul", cfg).innerHTML = `<li>Collection <b>Lisa ${c.name}</b></li><li>Modules <b>${mods.map(m => MODULE_LABEL[m]).join(", ")}</b></li><li>Finition <b>${FINISHES[st.finish].name}</b></li><li>Plan <b>${TOPS[st.top].name}</b></li>`;
    const t = `Ma configuration : Lisa ${c.name}, ${mods.map(m => MODULE_LABEL[m]).join(" / ")}, finition ${FINISHES[st.finish].name}, plan ${TOPS[st.top].name}.`;
    $("#cfg-go").href = "contact.html?config=" + encodeURIComponent(t);
  };
  $$("[data-k]", cfg).forEach(b => b.addEventListener("click", () => { if (b.dataset.k === "col") setCol(b.dataset.v); else st[b.dataset.k] = b.dataset.v; draw(); }));
  $$("[data-extra]", cfg).forEach(i => i.addEventListener("change", () => {
    st.extra = $$("[data-extra]:checked", cfg).map(x => x.dataset.extra);
    if (+st.size < st.extra.length + 1) st.size = String(Math.min(5, st.extra.length + 1));
    draw();
  }));
  light.addEventListener("change", () => $(".kitchen", sch).classList.toggle("off", !light.checked));
  draw();
}

/* --- Benelux map --- */
$$("[data-map]").forEach(el => {
  const poly = [[4.7,53.1],[5.5,53.45],[6.9,53.45],[7.2,53.2],[7.05,52.6],[6.7,52.0],[6.0,51.85],[6.2,51.4],[5.9,51.0],[6.1,50.75],[6.4,50.3],[6.1,50.1],[6.5,49.8],[6.35,49.45],[5.8,49.5],[5.4,49.6],[4.8,49.95],[4.2,49.95],[4.0,50.35],[3.2,50.7],[2.55,51.1],[3.4,51.4],[4.0,51.95],[4.5,52.4]];
  const P = (lo, la) => [((lo - 2.2) / 5.3) * 100, ((53.8 - la) / 4.6) * 100], pp = poly.map(([a, b]) => P(a, b));
  const inside = (x, y) => { let c = false; for (let i = 0, j = pp.length - 1; i < pp.length; j = i++) { const [xi, yi] = pp[i], [xj, yj] = pp[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  let d = "";
  for (let y = 2; y < 100; y += 2.2) for (let x = 2; x < 100; x += 2.2) if (inside(x, y)) d += `<circle class="d" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r=".6"/>`;
  const src = el.dataset.map === "partners"
    ? PARTNERS.filter(p => p.lat && p.lon).map(p => [p.ville, p.lon, p.lat])
    : [["Wallonie · Luxembourg", 5.3, 50.2], ["Flandre · Pays-Bas", 4.6, 51.6]];
  const pins = src.map(([n, lo, la], k) => { const [x, y] = P(lo, la); return `<g class="pin"><circle cx="${x}" cy="${y}" r="2" style="animation-delay:${k * .4}s"/><circle cx="${x}" cy="${y}" r=".9"/></g><text x="${x + 2.4}" y="${y + .8}">${esc(String(n).toUpperCase())}</text>`; }).join("");
  el.innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="Carte du Benelux">${d}${pins}</svg>`;
});

/* --- partners list --- */
const pl = $("[data-partners]");
if (pl) {
  const PAYS = { BE: "Belgique", NL: "Pays-Bas", LU: "Luxembourg" }, empty = $(".pempty");
  const draw = f => {
    const list = PARTNERS.filter(x => f === "all" || x.pays === f);
    pl.innerHTML = list.map(x => `<article class="pcard"><span class="label">${esc(PAYS[x.pays] || x.pays)}${x.type ? " · " + esc(x.type) : ""}</span>
      <h3>${esc(x.nom)}</h3><p>${esc(x.ville)}${x.adresse ? " · " + esc(x.adresse) : ""}</p>
      <div class="lk">${x.tel ? `<a href="tel:${esc(x.tel.replace(/\s/g, ""))}">${esc(x.tel)}</a>` : ""}${x.site ? `<a href="${esc(x.site)}" target="_blank" rel="noopener">Site web ↗</a>` : ""}</div></article>`).join("");
    empty.hidden = list.length > 0;
    $("[data-empty]", empty).textContent = PARTNERS.length
      ? "Pas encore de distributeur dans ce pays. Appelez l'administrateur de votre région, il vous oriente."
      : "Les premiers distributeurs Lisa Outdoor du Benelux arrivent. En attendant, appelez l'administrateur de votre région.";
  };
  $$("[data-pf]").forEach(b => b.addEventListener("click", () => { $$("[data-pf]").forEach(x => x.classList.toggle("on", x === b)); draw(b.dataset.pf); }));
  draw("all");
}

/* --- forms : envoi par FormSubmit vers la boîte mail FX Outdoor --- */
const FORM_ENDPOINT = "https://formsubmit.co/ajax/info@fxoutdoor.be";
$$("[data-form]").forEach(form => {
  const tabs = $$(".tab", form), type = $("[name=type]", form);
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.toggle("on", x === t));
    form.classList.toggle("pro", t.dataset.type === "pro"); type.value = t.dataset.type;
  }));
  const pr = new URLSearchParams(location.search), msg = $("textarea", form);
  if (pr.get("config")) msg.value = pr.get("config") + "\n\n";
  if (pr.get("produit")) msg.value = `Je voudrais un devis pour : ${pr.get("produit")}.\n\n`;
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
    d._subject = `${d.sujet} · ${d.nom} (${d.type === "pro" ? "pro" : "particulier"}, ${d.pays})`;
    d._template = "table"; d._captcha = "false"; d.page = location.pathname.split("/").pop() || "index.html";
    btn.disabled = true; btn.dataset.txt ??= btn.innerHTML; btn.textContent = "Envoi…"; err.textContent = "";
    try {
      const r = await fetch(FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok || String(j.success) === "false") throw new Error(j.message || r.status);
      form.classList.add("sent");
    } catch (x) {
      err.innerHTML = 'L’envoi n’a pas marché. Appelez-nous : <a href="tel:+32486646280">+32 486 64 62 80</a> (Wallonie · Luxembourg) ou <a href="tel:+32477931697">+32 477 93 16 97</a> (Flandre · Pays-Bas).';
    } finally { btn.disabled = false; btn.innerHTML = btn.dataset.txt; }
  });
  $("[data-again]", form)?.addEventListener("click", () => { form.classList.remove("sent"); $("form", form).reset(); });
});
}
