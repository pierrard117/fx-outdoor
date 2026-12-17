/* =========================================================
   FX OUTDOOR — site script
   Header/footer injection, page transitions, LED theme,
   collections (Lisa Outdoor), kitchen SVG, configurator.
   ========================================================= */

/* ---------- Logo (vector redraw of the FX mark) ---------- */
const LOGO_PATHS = ["M2 3H96", "M16 10H28L70 66H58Z", "M74 10H86L30 66H18Z", "M56 31H84"];
const logoSVG = (cls = "") =>
  `<svg class="${cls}" viewBox="0 0 100 70" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true">${LOGO_PATHS.map(d => `<path d="${d}"/>`).join("")}</svg>`;
const PH = "assets/photos/";

/* ---------- LED theme (persists between pages) ---------- */
const LED_COLORS = {
  cyan:   { hex: "#4fe3ff", rgb: "79,227,255",  name: "Cyan arctique" },
  amber:  { hex: "#ffb347", rgb: "255,179,71",  name: "Ambre feu de camp" },
  white:  { hex: "#f4f1e8", rgb: "244,241,232", name: "Blanc chaud" },
  violet: { hex: "#a98bff", rgb: "169,139,255", name: "Violet crépuscule" },
  green:  { hex: "#5dffb0", rgb: "93,255,176",  name: "Vert aurore" }
};
const getLed = () => { try { return localStorage.getItem("fx-led") || "cyan"; } catch (e) { return "cyan"; } };
function setLed(key) {
  const c = LED_COLORS[key] || LED_COLORS.cyan;
  document.documentElement.style.setProperty("--led", c.hex);
  document.documentElement.style.setProperty("--led-rgb", c.rgb);
  try { localStorage.setItem("fx-led", key); } catch (e) {}
  document.querySelectorAll(".swatch").forEach(s => s.classList.toggle("active", s.dataset.led === key));
  document.querySelectorAll("[data-led-name]").forEach(el => (el.textContent = c.name));
}
setLed(getLed());

/* ---------- Lisa Outdoor collections (source: lisaoutdoor.com) ---------- */
const COLLECTIONS = [
  {
    id: "elba", name: "Elba", tag: "Ligne architecturale",
    short: "Lignes continues et ouverture par gorge, sans poignée. La plus épurée de la gamme.",
    desc: "La ligne Elba remplace la poignée par une gorge placée en haut de la façade. Le volume en inox 304 reste continu et minimaliste, et chaque porte et chaque tiroir se ferment en douceur grâce à un système amorti.",
    photos: ["elba.jpg", "elba-plancha.jpg", "elba-bbq.jpg", "elba-detail.jpg", "elba-flamm.jpg"],
    specs: [["Structure", "Inox 304 Scotch-Brite (316L en option bord de mer)"], ["Plan", "Inox 304, épaisseur 2 cm"], ["Laquage", "Vert, Anthracite, Blanc, Sable"], ["Habillage", "HPL, grès cérame ou Corian"], ["Modules", "45 · 60 · 90 · 120 cm"], ["Pose", "Roulettes, pieds réglables ou socle"]],
    svg: { finish: "anthracite", top: "inox" }
  },
  {
    id: "elba-plus", name: "Elba Plus", tag: "Plan suspendu",
    short: "Une gorge haute peinte sur trois côtés, qui donne l'impression que le plan flotte.",
    desc: "Elba Plus reprend Elba avec une gorge plus haute, peinte en blanc et coupée à 45°, qui court sur trois côtés. Elle sépare visuellement les caissons du plan de travail et crée un effet de plan suspendu.",
    photos: ["elba-plus.jpg", "elba-plus-pano.jpg"],
    specs: [["Signature", "Gorge haute peinte, coupe à 45°, sur 3 côtés"], ["Effet", "Plan de travail suspendu"], ["Fermeture", "Système amorti silencieux"], ["Structure", "Inox 304, famille Elba"], ["Modules", "45 · 60 · 90 · 120 cm"]],
    svg: { finish: "anthracite", top: "inox", plus: true }
  },
  {
    id: "liberty", name: "Liberty", tag: "Le barbecue au centre",
    short: "Pensée autour du barbecue gaz, avec une gorge aux 3/4 de la hauteur et un tiroir supérieur.",
    desc: "Liberty est conçue pour intégrer les barbecues gaz les plus réputés sans qu'ils aient l'air posés sur un meuble. La gorge, placée aux 3/4 de la hauteur, encadre le barbecue. En version couleur, le bas laqué et le haut en inox forment deux volumes distincts.",
    photos: ["liberty-green.jpg", "liberty-steel.jpg"],
    specs: [["Structure", "Inox 304, y compris les parties peintes"], ["Plan", "Inox 304, épaisseur 2 cm"], ["Ouverture", "Gorge aux 3/4 de la hauteur"], ["Rangement", "2 tiroirs et 4 portes à fermeture amortie"], ["Pose", "Pieds réglables ou roulettes"], ["Option", "Inox 316L pour le bord de mer"]],
    svg: { finish: "vert", top: "inox" }
  },
  {
    id: "okinawa", name: "Okinawa", tag: "Pour le kamado",
    short: "La famille Elba, conçue pour accueillir les barbecues kamado au charbon.",
    desc: "Okinawa tire son nom de l'île japonaise d'où vient le kamado. Elle fait partie de la famille Elba et accueille la plupart des kamados du marché, avec un support réglable en hauteur pour un alignement parfait.",
    photos: ["okinawa.jpg", "okinawa-2.jpg", "okinawa-mur.jpg"],
    specs: [["Structure", "Inox 304 Scotch-Brite, plan inclus"], ["Découpes", "4 découpes circulaires au choix par taille"], ["Support", "Réglable en hauteur pour le kamado"], ["Ouverture", "Par gorge, fermeture amortie"], ["Option", "Inox 316L pour le bord de mer"]],
    svg: { finish: "vert", top: "inox", cook: "kamado" }
  },
  {
    id: "serie-t", name: "Série T", tag: "Noir · Disponible",
    short: "Tout en noir et disponible immédiatement, en modules de 60, 90 et 120 cm.",
    desc: "La Série T est entièrement noire, de la structure en acier galvanisé thermolaqué au plan en HPL. C'est une ligne complète prête à être livrée et installée, pour kamado comme pour barbecue gaz.",
    photos: ["serie-t.jpg", "serie-t-1.jpg", "serie-t-3.jpg", "serie-t-5.jpg"],
    specs: [["Structure", "Acier galvanisé thermolaqué noir"], ["Plan", "HPL noir"], ["Modules", "60 · 90 · 120 cm"], ["Cuisson", "Kamado ou barbecue gaz"], ["Délai", "Disponibilité immédiate"]],
    svg: { finish: "noir", top: "hpl" }
  }
];

/* ---------- Partenaires distributeurs ----------
   Ajoutez un partenaire par ligne. pays : "BE", "NL" ou "LU".
   lat / lon : coordonnées GPS (placent le point sur la carte).
   Exemple :
   { nom: "Nom du magasin", ville: "Namur", pays: "BE", type: "Paysagiste",
     adresse: "Rue …, 5000 Namur", tel: "+32 …", site: "https://…", lat: 50.47, lon: 4.87 },
*/
const PARTNERS = [
];

/* ---------- Kitchen SVG renderer (illustration for the LED lab + configurator) ---------- */
const FINISHES = {
  inox:       { body: "#8f979e", door: "#aab1b7", name: "Inox Scotch-Brite" },
  anthracite: { body: "#262a2f", door: "#2f343a", name: "Anthracite" },
  vert:       { body: "#1f3d33", door: "#26493d", name: "Vert" },
  blanc:      { body: "#d9d7d2", door: "#e8e6e1", name: "Blanc" },
  sable:      { body: "#b3a386", door: "#c4b495", name: "Sable" },
  noir:       { body: "#111214", door: "#18191c", name: "Noir (Série T)" }
};
const TOPS = {
  inox:   { c: "#7d858c", t: "#c3c9ce", name: "Inox 304 · 2 cm" },
  hpl:    { c: "#0e0f11", t: "#25272b", name: "HPL noir" },
  gres:   { c: "#a9a397", t: "#c9c3b7", name: "Grès cérame" },
  corian: { c: "#d9d6d0", t: "#f1efea", name: "Corian" }
};
const MODULE_LABEL = { storage: "Rangement", grill: "Barbecue gaz", kamado: "Kamado", plancha: "Plancha", sink: "Évier", fridge: "Réfrigérateur", drawers: "Tiroirs", pizza: "Four à pizza", beer: "Tireuse à bière" };
let uid = 0;

function kitchenSVG(opts = {}) {
  const o = Object.assign({ modules: ["storage", "grill", "sink"], finish: "anthracite", top: "inox", floor: true, plus: false }, opts);
  const id = "k" + (++uid);
  const f = FINISHES[o.finish] || FINISHES.anthracite, t = TOPS[o.top] || TOPS.inox;
  const mw = 110, x0 = 30, n = o.modules.length, W = x0 * 2 + n * mw, H = 270;
  const light = ["blanc", "inox", "sable"].includes(o.finish);
  const line = light ? "rgba(0,0,0,.22)" : "rgba(255,255,255,.12)";
  let s = `<svg class="kitchen" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Illustration de cuisine extérieure">
  <defs>
    <linearGradient id="${id}i" x1="0" x2="1"><stop offset="0" stop-color="#6f777f"/><stop offset=".5" stop-color="#d2d8dd"/><stop offset="1" stop-color="#6f777f"/></linearGradient>
    <linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
    <radialGradient id="${id}f"><stop offset="0" style="stop-color:var(--led);stop-opacity:.45"/><stop offset="1" style="stop-color:var(--led);stop-opacity:0"/></radialGradient>
    <radialGradient id="${id}fire" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff3c1a" stop-opacity="0"/></radialGradient>
    <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fdcff" stop-opacity=".35"/><stop offset="1" stop-color="#9fdcff" stop-opacity=".05"/></linearGradient>
  </defs>`;
  if (o.floor) s += `<ellipse class="floor-light" cx="${W / 2}" cy="236" rx="${W * 0.55}" ry="26" fill="url(#${id}f)" style="transition:opacity .6s"/><line x1="0" y1="236" x2="${W}" y2="236" stroke="rgba(255,255,255,.08)"/>`;

  // above the counter
  o.modules.forEach((m, i) => {
    const x = x0 + i * mw;
    if (m === "grill") s += `<rect x="${x + 10}" y="62" width="${mw - 20}" height="34" rx="10" fill="url(#${id}i)"/><rect x="${x + 10}" y="62" width="${mw - 20}" height="34" rx="10" fill="url(#${id}s)"/><rect x="${x + 22}" y="70" width="${mw - 44}" height="3" rx="1.5" fill="#2a2e33"/><rect x="${x + 30}" y="56" width="${mw - 60}" height="4" rx="2" fill="#4a5158"/>`;
    if (m === "kamado") s += `<ellipse cx="${x + mw / 2}" cy="66" rx="30" ry="32" fill="#1d4a33"/><ellipse cx="${x + mw / 2 - 8}" cy="56" rx="10" ry="14" fill="#2e6b4b" opacity=".6"/><rect x="${x + mw / 2 - 31}" y="70" width="62" height="2" fill="#0d2419"/><rect x="${x + mw / 2 + 26}" y="74" width="16" height="5" rx="2" fill="#a0612f"/><rect x="${x + mw / 2 - 5}" y="30" width="10" height="6" rx="2" fill="#3a3f45"/>`;
    if (m === "plancha") s += `<rect x="${x + 12}" y="92" width="${mw - 24}" height="6" fill="#2b2f34"/>${[0, 1, 2].map(k => `<path class="flame" style="animation-delay:${k * 0.3}s" d="M${x + 32 + k * 22} 92c-6-8-2-14 0-20 2 6 8 10 0 20z" fill="url(#${id}fire)"/>`).join("")}`;
    if (m === "sink") s += `<path d="M${x + 70} 98V60q0-10 10-10h4q8 0 8 8v6" stroke="url(#${id}i)" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="${x + 64}" y="94" width="14" height="4" fill="#6f777f"/>`;
    if (m === "beer") s += `<rect x="${x + 45}" y="52" width="20" height="46" rx="3" fill="url(#${id}i)"/>${[0, 1].map(k => `<rect x="${x + 49 + k * 8}" y="40" width="4" height="14" rx="2" fill="#2a2e33"/>`).join("")}`;
    if (m === "pizza") s += `<path d="M${x + 15} 98V70q0-26 40-26t40 26v28z" fill="#1d2024"/><path d="M${x + 35} 98V80q0-12 20-12t20 12v18z" fill="#0a0a0a"/><path class="flame" d="M${x + 45} 98c-8-6-4-14 2-20 0 6 6 8 6 12 2-4 4-8 2-12 8 6 10 14 2 20z" fill="url(#${id}fire)"/><rect x="${x + 50}" y="30" width="10" height="16" fill="#2a2e33"/>`;
  });

  // countertop + LED
  s += `<path d="M${x0 - 12} 98L${x0 - 2} 90H${W - x0 + 2}L${W - x0 + 12} 98Z" fill="${t.t}"/>
  <rect x="${x0 - 12}" y="98" width="${W - 2 * x0 + 24}" height="11" fill="${t.c}"/>
  ${o.plus ? `<rect x="${x0}" y="109" width="${W - 2 * x0}" height="7" fill="#eceae5"/>` : ""}
  <rect class="led-glow" x="${x0}" y="106" width="${W - 2 * x0}" height="10" rx="5"/>
  <rect class="led" x="${x0 - 4}" y="${o.plus ? 116 : 109}" width="${W - 2 * x0 + 8}" height="2.5" rx="1"/>`;
  const top0 = o.plus ? 118 : 112;

  // bodies
  o.modules.forEach((m, i) => {
    const x = x0 + i * mw;
    s += `<rect x="${x}" y="${top0}" width="${mw}" height="${222 - top0}" fill="${f.body}"/><rect x="${x}" y="${top0}" width="${mw}" height="${222 - top0}" fill="url(#${id}s)"/>`;
    // groove (Lisa-style opening, no handles)
    const groove = `<rect x="${x + 8}" y="${top0 + 6}" width="${mw - 16}" height="3" fill="rgba(0,0,0,.45)"/>`;
    if (m === "fridge") {
      s += `<rect x="${x + 8}" y="${top0 + 8}" width="${mw - 16}" height="${206 - top0}" rx="3" fill="#0b1418" stroke="${line}"/><rect x="${x + 12}" y="${top0 + 12}" width="${mw - 24}" height="${198 - top0}" fill="url(#${id}g)"/>
        ${[0, 1, 2, 3].map(k => `<rect x="${x + 20 + k * 18}" y="${160 - (k % 2) * 4}" width="8" height="${18 + (k % 2) * 4}" rx="2" fill="${k % 2 ? "#5a1e2a" : "#c9b27a"}" opacity=".8"/>`).join("")}`;
    } else if (m === "kamado") {
      s += groove + `<rect x="${x + 14}" y="${top0 + 14}" width="${mw - 28}" height="${200 - top0}" rx="2" fill="rgba(0,0,0,.55)"/><rect x="${x + 22}" y="${top0 + 40}" width="${mw - 44}" height="4" fill="#3a3f45"/>`;
    } else if (m === "drawers") {
      [0, 1, 2].forEach(k => { s += `<rect x="${x + 8}" y="${top0 + 12 + k * 31}" width="${mw - 16}" height="27" fill="${f.door}" stroke="${line}"/><rect x="${x + 8}" y="${top0 + 12 + k * 31}" width="${mw - 16}" height="3" fill="rgba(0,0,0,.4)"/>`; });
    } else if (m === "grill" || m === "plancha" || m === "pizza" || m === "beer") {
      s += `<rect x="${x + 8}" y="${top0 + 8}" width="${mw - 16}" height="24" fill="${f.door}" stroke="${line}"/><rect x="${x + 8}" y="${top0 + 8}" width="${mw - 16}" height="3" fill="rgba(0,0,0,.4)"/>
        <rect x="${x + 8}" y="${top0 + 38}" width="${mw / 2 - 10}" height="${176 - top0}" fill="${f.door}" stroke="${line}"/><rect x="${x + mw / 2 + 2}" y="${top0 + 38}" width="${mw / 2 - 10}" height="${176 - top0}" fill="${f.door}" stroke="${line}"/>
        <rect x="${x + 8}" y="${top0 + 38}" width="${mw - 16}" height="3" fill="rgba(0,0,0,.4)"/>`;
    } else {
      s += `<rect x="${x + 8}" y="${top0 + 8}" width="${mw - 16}" height="${206 - top0}" fill="${f.door}" stroke="${line}"/><rect x="${x + 8}" y="${top0 + 8}" width="${mw - 16}" height="3" fill="rgba(0,0,0,.4)"/>`;
    }
    if (i > 0) s += `<line x1="${x}" y1="${top0}" x2="${x}" y2="222" stroke="rgba(0,0,0,.4)"/>`;
  });

  s += `<rect x="${x0 + 6}" y="222" width="${W - 2 * x0 - 12}" height="12" fill="#0b0c0e"/>
  <rect class="led-glow" x="${x0 + 6}" y="228" width="${W - 2 * x0 - 12}" height="10" rx="5"/>
  <rect class="led" x="${x0 + 6}" y="232" width="${W - 2 * x0 - 12}" height="2" rx="1"/></svg>`;
  return s;
}

/* ---------- Layout injection ---------- */
const NAV = [["index.html", "Accueil"], ["collection.html", "Collections"], ["configurateur.html", "Configurateur"], ["savoir-faire.html", "Savoir-faire"], ["a-propos.html", "FX Outdoor"], ["partenaires.html", "Partenaires"], ["contact.html", "Contact"], ["revendeur.html", "Devenir revendeur"]];
const here = location.pathname.split("/").pop() || "index.html";

function injectLayout() {
  const brand = `<a href="index.html" class="brand" aria-label="FX Outdoor — accueil">${logoSVG()}<span class="brand-name">FX Outdoor<small>Benelux outdoor distributor</small></span></a>`;
  const header = document.createElement("header");
  header.className = "site-header";
  header.innerHTML = `<div class="container nav">${brand}
    <ul class="nav-links">${NAV.map(([h, l]) => `<li><a href="${h}" class="${h === here ? "active" : ""}${h === "revendeur.html" ? " nav-cta" : ""}">${h === "revendeur.html" ? `<span class="btn-led-dot"></span>` : ""}${l}</a></li>`).join("")}</ul>
    <button class="burger" aria-label="Menu"><span></span><span></span></button></div>`;
  document.body.prepend(header);

  const footer = document.createElement("footer");
  footer.className = "site-footer";
  footer.innerHTML = `<div class="container">
    <div class="footer-grid">
      <div>${brand}<p>Importateur et distributeur des cuisines extérieures Lisa Outdoor en Belgique, aux Pays-Bas et au Luxembourg.</p></div>
      <div><h4>Collections</h4><ul>${COLLECTIONS.map(c => `<li><a href="collection.html#${c.id}">${c.name}</a></li>`).join("")}</ul></div>
      <div><h4>Société</h4><ul><li><a href="a-propos.html">À propos</a></li><li><a href="savoir-faire.html">Savoir-faire</a></li><li><a href="partenaires.html">Nos partenaires</a></li><li><a href="revendeur.html">Devenir revendeur</a></li><li><a href="contact.html">Contact</a></li></ul></div>
      <div><h4>Contact</h4><ul><li><a href="mailto:info@fxoutdoor.eu">info@fxoutdoor.eu</a></li><li><span style="color:var(--muted);font-size:.8rem">Wallonie · Luxembourg</span><br><a href="tel:+32486646280">Xavier Pierrard · +32 486 64 62 80</a></li><li><span style="color:var(--muted);font-size:.8rem">Flandre · Pays-Bas</span><br><a href="tel:+32477931697">Frédéric Sys · +32 477 93 16 97</a></li><li><span style="color:var(--muted);font-size:.9rem">BE · NL · LU</span></li></ul></div>
    </div>
    <div class="footer-mega">FX Outdoor</div>
    <div class="footer-bottom"><span>© ${new Date().getFullYear()} FX Outdoor</span><span>Lisa Outdoor et les photos produits appartiennent à Lisa s.r.l.</span><span class="status-led">Belgique · Pays-Bas · Luxembourg</span></div>
  </div>`;
  document.body.append(footer);

  const tr = document.createElement("div");
  tr.className = "transition";
  tr.innerHTML = `<div class="col"></div><div class="col"></div><div class="col"></div><div class="col"></div><div class="col"></div><div class="scan"></div><div class="t-logo">${logoSVG()}</div>`;
  document.body.append(tr);

  const glow = document.createElement("div");
  glow.className = "cursor-glow";
  document.body.append(glow);
  addEventListener("pointermove", e => { glow.style.left = e.clientX + "px"; glow.style.top = e.clientY + "px"; }, { passive: true });

  let booted = false;
  try { booted = sessionStorage.getItem("fx-boot"); } catch (e) {}
  if (!booted) {
    const boot = document.createElement("div");
    boot.className = "boot";
    boot.innerHTML = `<div class="boot-inner"><svg viewBox="0 0 100 70">${LOGO_PATHS.map(d => `<path d="${d}"/>`).join("")}</svg><div class="boot-bar"><i></i></div><div class="boot-txt">FX OUTDOOR × LISA OUTDOOR</div></div>`;
    document.body.append(boot);
    setTimeout(() => boot.classList.add("done"), 1600);
    setTimeout(() => boot.remove(), 2600);
    try { sessionStorage.setItem("fx-boot", "1"); } catch (e) {}
  } else {
    document.body.classList.add("is-entering");
    setTimeout(() => document.body.classList.remove("is-entering"), 1100);
  }
}
injectLayout();

/* ---------- Page transitions ---------- */
document.addEventListener("click", e => {
  const a = e.target.closest("a");
  if (!a) return;
  const href = a.getAttribute("href");
  if (!href || href.startsWith("#") || /^(mailto|tel):/.test(href) || a.target === "_blank" || e.metaKey || e.ctrlKey || /^https?:/.test(href)) return;
  const [path, hash] = href.split("#");
  if ((path === "" || path === here) && hash) return;
  e.preventDefault();
  document.body.classList.remove("menu-open");
  document.body.classList.add("is-leaving");
  setTimeout(() => (location.href = href), 900);
});
addEventListener("pageshow", e => { if (e.persisted) document.body.classList.remove("is-leaving"); });

/* ---------- Header + menu ---------- */
const headerEl = document.querySelector(".site-header");
const onScroll = () => headerEl.classList.toggle("scrolled", scrollY > 30);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
document.querySelector(".burger").addEventListener("click", () => document.body.classList.toggle("menu-open"));

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal, .split-line, .p-step").forEach(el => io.observe(el));

const countIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, end = +el.dataset.count, from = +(el.dataset.from || 0), dur = 1800, t0 = performance.now();
    const pre = el.dataset.pre || "", sup = el.dataset.sup ? `<sup>${el.dataset.sup}</sup>` : "";
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1), v = Math.round(from + (end - from) * (1 - Math.pow(1 - p, 4)));
      el.innerHTML = pre + v + sup;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    countIO.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));

/* ---------- Kitchens declared in HTML ---------- */
document.querySelectorAll("[data-kitchen]").forEach(el => { el.innerHTML = kitchenSVG(JSON.parse(el.dataset.kitchen || "{}")); });

/* ---------- Swatches ---------- */
document.querySelectorAll(".swatch").forEach(sw => {
  sw.style.setProperty("--c", LED_COLORS[sw.dataset.led].hex);
  sw.addEventListener("click", () => setLed(sw.dataset.led));
});
setLed(getLed());

/* ---------- LED lab ---------- */
const lab = document.querySelector("[data-led-lab]");
if (lab) {
  const k = lab.querySelector(".kitchen"), power = document.getElementById("led-power"), night = document.getElementById("night-mode"), intensity = document.getElementById("led-intensity");
  power.addEventListener("change", () => { k.classList.toggle("off", !power.checked); document.getElementById("led-status").textContent = power.checked ? "ON" : "OFF"; });
  night.addEventListener("change", () => lab.classList.toggle("night", night.checked));
  intensity.addEventListener("input", () => {
    k.querySelectorAll(".led-glow").forEach(g => (g.style.opacity = intensity.value / 100));
    document.getElementById("led-int-val").textContent = intensity.value + "%";
  });
}

/* ---------- Hero photo slideshow ---------- */
const slides = document.querySelectorAll(".hero-photo .slide");
if (slides.length) {
  let cur = 0;
  const names = document.querySelectorAll("[data-slide-name]");
  const show = i => {
    slides[cur].classList.remove("on"); cur = i; slides[cur].classList.add("on");
    names.forEach(n => (n.textContent = slides[cur].dataset.name));
    document.querySelectorAll(".hero-dots button").forEach((d, j) => d.classList.toggle("on", j === cur));
  };
  document.querySelectorAll(".hero-dots button").forEach((d, j) => d.addEventListener("click", () => { show(j); clearInterval(timer); timer = setInterval(next, 6000); }));
  const next = () => show((cur + 1) % slides.length);
  let timer = setInterval(next, 6000);
}

/* ---------- 3D tilt + reflet LED ---------- */
function bindTilt(root = document) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.querySelectorAll(".card").forEach(card => {
    const ref = document.createElement("span"); ref.className = "card-reflet"; card.appendChild(ref);
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      card.style.transform = `perspective(1000px) rotateY(${(x - 0.5) * 14}deg) rotateX(${(0.5 - y) * 14}deg) translateY(-4px) scale(1.02)`;
      ref.style.background = `radial-gradient(circle at ${x * 100}% ${y * 100}%, rgba(var(--led-rgb),.28), rgba(255,255,255,.06) 30%, transparent 60%)`;
      ref.style.opacity = 1;
    });
    card.addEventListener("pointerleave", () => { card.style.transform = ""; ref.style.opacity = 0; });
  });
}

/* ---------- Collection cards + modal ---------- */
const cardHTML = c => `<article class="card reveal" id="${c.id}" data-id="${c.id}" tabindex="0">
  <div class="card-media"><img src="${PH + c.photos[0]}" alt="Cuisine extérieure Lisa Outdoor ${c.name}" loading="lazy"><span class="scanline"></span><span class="count">${String(c.photos.length).padStart(2, "0")} photos</span></div>
  <div class="card-body"><div><span class="card-tag">${c.tag}</span><h3>${c.name}</h3><p>${c.short}</p></div><span class="plus">+</span></div>
</article>`;
const grid = document.querySelector("[data-products]");
if (grid) {
  const ids = grid.dataset.only ? grid.dataset.only.split(",") : null;
  grid.innerHTML = COLLECTIONS.filter(c => !ids || ids.includes(c.id)).map(cardHTML).join("");
  grid.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 3) * 0.1 + "s"; io.observe(el); });
  bindTilt(grid);
}

const modal = document.querySelector(".modal");
if (modal && grid) {
  const open = id => {
    const c = COLLECTIONS.find(x => x.id === id);
    modal.querySelector(".modal-media").innerHTML = `<div class="gal-main"><img src="${PH + c.photos[0]}" alt="Lisa Outdoor ${c.name}"></div>
      <div class="gal-thumbs">${c.photos.map((p, i) => `<button class="${i ? "" : "on"}" data-src="${PH + p}"><img src="${PH + p}" alt=""></button>`).join("")}</div>`;
    modal.querySelector(".modal-info").innerHTML = `<span class="eyebrow">Lisa Outdoor · ${c.tag}</span><h3>${c.name}</h3><p>${c.desc}</p>
      <ul class="spec">${c.specs.map(([a, b]) => `<li><span>${a}</span><span>${b}</span></li>`).join("")}</ul>
      <div class="hero-ctas"><a class="btn" href="configurateur.html?c=${c.id}">Configurer <span class="arrow">→</span></a><a class="btn btn-solid" href="contact.html?produit=${encodeURIComponent("Lisa Outdoor " + c.name)}">Demander un devis</a></div>`;
    modal.querySelectorAll(".gal-thumbs button").forEach(b => b.addEventListener("click", () => {
      const main = modal.querySelector(".gal-main img");
      main.classList.add("swap");
      setTimeout(() => { main.src = b.dataset.src; main.classList.remove("swap"); }, 250);
      modal.querySelectorAll(".gal-thumbs button").forEach(x => x.classList.toggle("on", x === b));
    }));
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  };
  const close = () => { modal.classList.remove("open"); document.body.style.overflow = ""; };
  grid.addEventListener("click", e => { const c = e.target.closest(".card"); if (c) open(c.dataset.id); });
  grid.addEventListener("keydown", e => { if (e.key === "Enter") { const c = e.target.closest(".card"); if (c) open(c.dataset.id); } });
  modal.querySelector(".modal-bg").addEventListener("click", close);
  modal.querySelector(".modal-close").addEventListener("click", close);
  addEventListener("keydown", e => e.key === "Escape" && close());
  const h = location.hash.slice(1);
  if (COLLECTIONS.some(c => c.id === h)) setTimeout(() => open(h), 1200);
}

/* ---------- Gallery + lightbox ---------- */
const gal = document.querySelector("[data-gallery]");
if (gal) {
  const all = COLLECTIONS.flatMap(c => c.photos.map(p => ({ p, c })));
  gal.innerHTML = all.map(({ p, c }, i) => `<button class="g-item reveal" data-i="${i}"><img src="${PH + p}" alt="Lisa Outdoor ${c.name}" loading="lazy"><span>${c.name}</span></button>`).join("");
  gal.querySelectorAll(".reveal").forEach(el => io.observe(el));
  const lb = document.querySelector(".lightbox"), img = lb.querySelector("img"), cap = lb.querySelector(".lb-cap");
  let i = 0;
  const show = n => { i = (n + all.length) % all.length; img.src = PH + all[i].p; cap.textContent = `${all[i].c.name} — ${String(i + 1).padStart(2, "0")} / ${all.length}`; };
  gal.addEventListener("click", e => { const b = e.target.closest(".g-item"); if (!b) return; show(+b.dataset.i); lb.classList.add("open"); });
  lb.querySelector(".lb-prev").addEventListener("click", () => show(i - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(i + 1));
  lb.querySelector(".lb-close").addEventListener("click", () => lb.classList.remove("open"));
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lb.classList.remove("open");
    if (e.key === "ArrowLeft") show(i - 1);
    if (e.key === "ArrowRight") show(i + 1);
  });
}

/* ---------- Configurator ---------- */
const cfgRoot = document.querySelector("[data-config]");
if (cfgRoot) {
  const state = { col: "elba", size: "3", cook: "grill", extra: [], finish: "anthracite", top: "inox" };
  const applyCol = id => {
    const c = COLLECTIONS.find(x => x.id === id);
    state.col = id; state.finish = c.svg.finish; state.top = c.svg.top;
    if (c.svg.cook) state.cook = c.svg.cook;
  };
  const q = new URLSearchParams(location.search).get("c");
  applyCol(COLLECTIONS.some(c => c.id === q) ? q : "elba");
  const stage = cfgRoot.querySelector(".config-render"), photo = cfgRoot.querySelector(".cfg-photo img");
  stage.style.transition = "opacity .25s, transform .4s var(--ease)";

  const build = () => {
    const n = +state.size;
    let mods = [state.cook, ...state.extra];
    while (mods.length < n) mods.push("storage");
    mods = mods.slice(0, n);
    const ci = mods.indexOf(state.cook);
    mods.splice(ci, 1); mods.splice(Math.floor(mods.length / 2), 0, state.cook);
    return mods;
  };
  const render = () => {
    const c = COLLECTIONS.find(x => x.id === state.col), mods = build(), isT = state.col === "serie-t";
    if (isT) { state.finish = "noir"; state.top = "hpl"; }
    if (!isT && state.finish === "noir") state.finish = "anthracite";
    if (!isT && state.top === "hpl") state.top = "inox";
    stage.style.opacity = 0; stage.style.transform = "translateY(10px) scale(.98)";
    setTimeout(() => {
      stage.innerHTML = kitchenSVG({ modules: mods, finish: state.finish, top: state.top, plus: state.col === "elba-plus" });
      if (!document.getElementById("cfg-light").checked) stage.querySelector(".kitchen").classList.add("off");
      stage.style.opacity = 1; stage.style.transform = "";
    }, 220);
    if (!photo.src.endsWith(c.photos[0])) {
      photo.classList.add("swap");
      setTimeout(() => { photo.src = PH + c.photos[0]; photo.classList.remove("swap"); }, 300);
    }
    document.getElementById("cfg-col-name").textContent = c.name;
    cfgRoot.querySelectorAll("[data-key]").forEach(b => {
      b.classList.toggle("active", state[b.dataset.key] === b.dataset.val);
      const lock = (b.dataset.key === "finish" || b.dataset.key === "top") && (isT ? !["noir", "hpl"].includes(b.dataset.val) : ["noir", "hpl"].includes(b.dataset.val));
      b.disabled = lock;
    });
    cfgRoot.querySelectorAll("[data-extra]").forEach(i => (i.checked = state.extra.includes(i.dataset.extra)));
    cfgRoot.querySelector(".summary ul").innerHTML = `
      <li>Collection <b>Lisa ${c.name}</b></li>
      <li>Modules <b>${mods.map(m => MODULE_LABEL[m]).join(", ")}</b></li>
      <li>Finition <b>${FINISHES[state.finish].name}</b></li>
      <li>Plan <b>${TOPS[state.top].name}</b></li>`;
    document.getElementById("cfg-modules").textContent = mods.length;
    const txt = `Configuration souhaitée : Lisa ${c.name} — ${mods.map(m => MODULE_LABEL[m]).join(" / ")} — finition ${FINISHES[state.finish].name}, plan ${TOPS[state.top].name}.`;
    document.getElementById("cfg-quote").href = "contact.html?config=" + encodeURIComponent(txt);
  };
  cfgRoot.querySelectorAll("[data-key]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.key === "col") applyCol(b.dataset.val); else state[b.dataset.key] = b.dataset.val;
    render();
  }));
  cfgRoot.querySelectorAll("[data-extra]").forEach(i => i.addEventListener("change", () => {
    state.extra = [...cfgRoot.querySelectorAll("[data-extra]:checked")].map(x => x.dataset.extra);
    const need = 1 + state.extra.length;
    if (+state.size < need) state.size = String(Math.min(5, need));
    render();
  }));
  document.getElementById("cfg-light").addEventListener("change", e => stage.querySelector(".kitchen")?.classList.toggle("off", !e.target.checked));
  render();
}

/* ---------- Process line ---------- */
const proc = document.querySelector(".process");
if (proc) {
  const bar = proc.querySelector(".progress");
  const upd = () => { const r = proc.getBoundingClientRect(); bar.style.height = Math.min(Math.max((innerHeight * 0.6 - r.top) / r.height, 0), 1) * 100 + "%"; };
  addEventListener("scroll", upd, { passive: true }); upd();
}

/* ---------- Benelux map ---------- */
const mapEl = document.querySelector("[data-map]");
if (mapEl) {
  const poly = [[4.7,53.1],[5.5,53.45],[6.9,53.45],[7.2,53.2],[7.05,52.6],[6.7,52.0],[6.0,51.85],[6.2,51.4],[5.9,51.0],[6.1,50.75],[6.4,50.3],[6.1,50.1],[6.5,49.8],[6.35,49.45],[5.8,49.5],[5.4,49.6],[4.8,49.95],[4.2,49.95],[4.0,50.35],[3.2,50.7],[2.55,51.1],[3.4,51.4],[4.0,51.95],[4.5,52.4]];
  const P = (lon, lat) => [((lon - 2.2) / 5.3) * 100, ((53.8 - lat) / 4.6) * 100];
  const pp = poly.map(([a, b]) => P(a, b));
  const inside = (x, y) => { let c = false; for (let i = 0, j = pp.length - 1; i < pp.length; j = i++) { const [xi, yi] = pp[i], [xj, yj] = pp[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
  let dots = "";
  for (let y = 2; y < 100; y += 2.2) for (let x = 2; x < 100; x += 2.2) if (inside(x, y)) dots += `<circle class="map-dot" cx="${x}" cy="${y}" r=".6"/>`;
  const cities = [["AMSTERDAM",4.9,52.37],["ROTTERDAM",4.48,51.92],["EINDHOVEN",5.47,51.44],["ANVERS",4.4,51.22],["GAND",3.72,51.05],["BRUXELLES",4.35,50.85],["LIÈGE",5.57,50.63],["LUXEMBOURG",6.13,49.61]];
  const src = mapEl.dataset.map === "partners" ? PARTNERS.filter(x => x.lat && x.lon).map(x => [x.ville.toUpperCase(), x.lon, x.lat]) : cities;
  const pins = src.map(([n, lo, la], i) => { const [x, y] = P(lo, la); return `<g class="pin"><circle class="ring" cx="${x}" cy="${y}" r="2" stroke-width=".3" style="animation-delay:${i * 0.3}s"/><circle class="core" cx="${x}" cy="${y}" r=".9"/><text x="${x + 2.2}" y="${y + 1}" style="font-size:2.2px;letter-spacing:.4px">${n}</text></g>`; }).join("");
  mapEl.innerHTML = `<svg viewBox="0 0 100 100">${dots}${pins}</svg>`;
}

/* ---------- Partners list ---------- */
const plist = document.querySelector("[data-partners]");
if (plist) {
  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const PAYS = { BE: "Belgique", NL: "Pays-Bas", LU: "Luxembourg" };
  const empty = document.querySelector(".partners-empty");
  const draw = f => {
    const list = PARTNERS.filter(x => f === "all" || x.pays === f);
    plist.innerHTML = list.map(x => `<article class="partner reveal in">
      <span class="card-tag">${esc(PAYS[x.pays] || x.pays)}${x.type ? " · " + esc(x.type) : ""}</span>
      <h3>${esc(x.nom)}</h3><p class="p-city">${esc(x.ville)}</p>
      ${x.adresse ? `<p>${esc(x.adresse)}</p>` : ""}
      <div class="p-links">${x.tel ? `<a href="tel:${esc(x.tel.replace(/\s/g, ""))}">${esc(x.tel)}</a>` : ""}${x.site ? `<a href="${esc(x.site)}" target="_blank" rel="noopener">Site web ↗</a>` : ""}</div>
    </article>`).join("");
    empty.hidden = list.length > 0;
    empty.querySelector("[data-empty-txt]").textContent = PARTNERS.length
      ? "Pas encore de partenaire dans ce pays. Contactez l'administrateur de la région."
      : "Notre réseau de distributeurs Lisa Outdoor se construit. Les premiers partenaires apparaîtront ici très bientôt.";
  };
  document.querySelectorAll("[data-pfilter]").forEach(b => b.addEventListener("click", () => {
    document.querySelectorAll("[data-pfilter]").forEach(x => x.classList.toggle("active", x === b));
    draw(b.dataset.pfilter);
  }));
  document.querySelectorAll("[data-pcount]").forEach(el => (el.textContent = PARTNERS.length));
  draw("all");
}

/* ---------- Contact form ---------- */
const form = document.querySelector("[data-form]");
if (form) {
  const tabs = form.querySelectorAll(".tab"), ind = form.querySelector(".tab-ind");
  const moveInd = t => { ind.style.left = t.offsetLeft + "px"; ind.style.width = t.offsetWidth + "px"; };
  tabs.forEach(t => t.addEventListener("click", () => {
    tabs.forEach(x => x.classList.remove("active")); t.classList.add("active"); moveInd(t);
    form.classList.toggle("pro", t.dataset.type === "pro");
    form.querySelector("[name=type]").value = t.dataset.type;
  }));
  requestAnimationFrame(() => moveInd(form.querySelector(".tab.active")));
  addEventListener("resize", () => moveInd(form.querySelector(".tab.active")));
  const params = new URLSearchParams(location.search), msg = form.querySelector("textarea");
  if (params.get("config")) msg.value = params.get("config") + "\n\n";
  if (params.get("produit")) msg.value = `Je souhaite recevoir un devis pour : ${params.get("produit")}.\n\n`;
  if (params.get("pro")) form.querySelector('.tab[data-type="pro"]').click();
  form.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    // Démo : brancher ici un service d'envoi (Formspree, Netlify Forms, back-end…)
    form.querySelector("button[type=submit]").innerHTML = "Transmission…";
    setTimeout(() => form.classList.add("sent"), 900);
  });
  form.querySelector("[data-reset]")?.addEventListener("click", () => {
    form.classList.remove("sent"); form.querySelector("form").reset();
    form.querySelector("button[type=submit]").innerHTML = `<span class="btn-led-dot"></span> Envoyer <span class="arrow">→</span>`;
  });
}

/* ---------- FAQ ---------- */
document.querySelectorAll(".faq-q").forEach(q => q.addEventListener("click", () => {
  const item = q.parentElement, was = item.classList.contains("open");
  document.querySelectorAll(".faq-item").forEach(i => i.classList.remove("open"));
  if (!was) item.classList.add("open");
}));

/* ---------- Hero parallax ---------- */
const hp = document.querySelector(".hero-photo");
if (hp) addEventListener("scroll", () => { hp.style.transform = `translateY(${scrollY * 0.25}px) scale(1.05)`; }, { passive: true });

/* ---------- Traînée de photos dans l'en-tête des collections ---------- */
(() => {
  const zone = document.querySelector("[data-trail]");
  if (!zone || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const photos = COLLECTIONS.flatMap(c => c.photos).map(p => PH + p);
  photos.forEach(s => (new Image().src = s));
  const PAS = 110, VIE = 900; // une photo tous les 110 px, visible 0,9 s
  let k = 0, last = null;
  const pose = (x, y) => {
    const im = document.createElement("img");
    im.src = photos[k++ % photos.length]; im.alt = ""; im.className = "trail-img";
    im.style.left = x + "px"; im.style.top = y + "px";
    im.style.setProperty("--rot", (Math.random() * 10 - 5).toFixed(1) + "deg");
    zone.appendChild(im);
    requestAnimationFrame(() => im.classList.add("on"));
    setTimeout(() => { im.classList.remove("on"); setTimeout(() => im.remove(), 400); }, VIE);
  };
  zone.addEventListener("pointermove", e => {
    if (e.pointerType !== "mouse") return;
    const r = zone.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (last && Math.hypot(x - last[0], y - last[1]) < PAS) return;
    last = [x, y]; pose(x, y);
  });
  // Téléphone / tablette : les photos apparaissent toutes seules
  if (matchMedia("(hover: none)").matches) {
    let on = false, t = 0;
    new IntersectionObserver(([e]) => (on = e.isIntersecting)).observe(zone);
    setInterval(() => {
      if (!on || document.hidden) return;
      t += 0.9;
      const w = zone.clientWidth, h = zone.clientHeight;
      pose(w * (0.55 + 0.35 * Math.sin(t)), h * (0.5 + 0.3 * Math.sin(t * 1.7)));
    }, 650);
  }
})();
