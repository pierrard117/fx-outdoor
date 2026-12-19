/* FX Outdoor — v2 · données */
const PH = "assets/photos/";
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

