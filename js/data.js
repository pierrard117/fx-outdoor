/* FX Outdoor · données du site (FR / NL)
   ─────────────────────────────────────────────────────────────
   Ce fichier contient tout ce qui change souvent :
   - les 5 collections Lisa Outdoor (textes, photos, caractéristiques)
   - la liste des partenaires distributeurs (PARTNERS, plus bas)
   Chaque texte existe en deux langues : { fr: "…", nl: "…" }.
   Mode d'emploi complet : MODE-EMPLOI.md à la racine du site.
*/
const LANG = document.documentElement.lang === "nl" ? "nl" : "fr";
const ROOT = document.documentElement.dataset.root || "";
const tr = v => (v && typeof v === "object" && !Array.isArray(v) ? v[LANG] ?? v.fr : v);
const T = (fr, nl) => (LANG === "nl" ? nl : fr);
/* Photo : nom du fichier sans extension, dans assets/img/ (versions -800.webp et -1600.webp). */
const IMG = (name, w = 1600) => `${ROOT}assets/img/${name}-${w}.webp`;
const SRCSET = name => `${IMG(name, 800)} 800w, ${IMG(name, 1600)} 1600w`;

/* ---------- Collections Lisa Outdoor (source : lisaoutdoor.com) ---------- */
const COLLECTIONS = [
  {
    id: "elba", name: "Elba",
    tag: { fr: "Ligne architecturale", nl: "Architecturale lijn" },
    short: { fr: "Lignes continues et ouverture par gorge, sans poignée. La plus épurée de la gamme.",
             nl: "Doorlopende lijnen en een greeplijst in plaats van handgrepen. De strakste van het gamma." },
    desc: { fr: "La ligne Elba remplace la poignée par une gorge placée en haut de la façade. Le volume en inox 304 reste continu et minimaliste, et chaque porte et chaque tiroir se ferment en douceur grâce à un système amorti.",
            nl: "Bij Elba vervangt een greeplijst bovenaan de front de klassieke handgreep. Het volume in inox 304 blijft doorlopend en sober, en elke deur en lade sluit zacht dankzij een gedempt systeem." },
    photos: ["elba", "elba-plancha", "elba-bbq", "elba-detail", "elba-flamm"],
    specs: [
      [{ fr: "Structure", nl: "Structuur" }, { fr: "Inox 304 Scotch-Brite (316L en option bord de mer)", nl: "Inox 304 Scotch-Brite (316L als optie aan zee)" }],
      [{ fr: "Plan", nl: "Werkblad" }, { fr: "Inox 304, épaisseur 2 cm", nl: "Inox 304, 2 cm dik" }],
      [{ fr: "Laquage", nl: "Lakken" }, { fr: "Vert, Anthracite, Blanc, Sable", nl: "Groen, Antraciet, Wit, Zand" }],
      [{ fr: "Habillage", nl: "Bekleding" }, { fr: "HPL, grès cérame ou Corian", nl: "HPL, keramiek of Corian" }],
      ["Modules", "45 · 60 · 90 · 120 cm"],
      [{ fr: "Pose", nl: "Plaatsing" }, { fr: "Roulettes, pieds réglables ou socle", nl: "Wieltjes, regelbare poten of sokkel" }]
    ],
    look: { finish: "anthracite", top: "inox" }
  },
  {
    id: "elba-plus", name: "Elba Plus",
    tag: { fr: "Plan suspendu", nl: "Zwevend werkblad" },
    short: { fr: "Une gorge haute peinte sur trois côtés, qui donne l'impression que le plan flotte.",
             nl: "Een hoge, gelakte greeplijst op drie zijden: het werkblad lijkt te zweven." },
    desc: { fr: "Elba Plus reprend Elba avec une gorge plus haute, peinte en blanc et coupée à 45°, qui court sur trois côtés. Elle sépare visuellement les caissons du plan de travail et crée un effet de plan suspendu.",
            nl: "Elba Plus vertrekt van Elba, met een hogere greeplijst die wit gelakt is, in verstek gezaagd (45°) en over drie zijden loopt. Zo komen de kasten visueel los van het werkblad en lijkt het blad te zweven." },
    photos: ["elba-plus", "elba-plus-pano"],
    specs: [
      [{ fr: "Signature", nl: "Kenmerk" }, { fr: "Gorge haute peinte, coupe à 45°, sur 3 côtés", nl: "Hoge gelakte greeplijst, verstek 45°, op 3 zijden" }],
      [{ fr: "Effet", nl: "Effect" }, { fr: "Plan de travail suspendu", nl: "Zwevend werkblad" }],
      [{ fr: "Fermeture", nl: "Sluiting" }, { fr: "Système amorti silencieux", nl: "Stil, gedempt systeem" }],
      [{ fr: "Structure", nl: "Structuur" }, { fr: "Inox 304, famille Elba", nl: "Inox 304, Elba-familie" }],
      ["Modules", "45 · 60 · 90 · 120 cm"]
    ],
    look: { finish: "anthracite", top: "inox", plus: true }
  },
  {
    id: "liberty", name: "Liberty",
    tag: { fr: "Le barbecue au centre", nl: "De barbecue centraal" },
    short: { fr: "Pensée autour du barbecue gaz, avec une gorge aux 3/4 de la hauteur et un tiroir supérieur.",
             nl: "Ontworpen rond de gasbarbecue, met een greeplijst op 3/4 van de hoogte en een bovenlade." },
    desc: { fr: "Liberty est conçue pour intégrer les barbecues gaz les plus réputés sans qu'ils aient l'air posés sur un meuble. La gorge, placée aux 3/4 de la hauteur, encadre le barbecue. En version couleur, le bas laqué et le haut en inox forment deux volumes distincts.",
            nl: "Liberty is gemaakt om de bekendste gasbarbecues in te bouwen, zonder dat ze op een kast lijken te staan. De greeplijst op 3/4 van de hoogte omkadert de barbecue. In kleur vormen het gelakte onderstel en de inox bovenkant twee aparte volumes." },
    photos: ["liberty-green", "liberty-steel"],
    specs: [
      [{ fr: "Structure", nl: "Structuur" }, { fr: "Inox 304, y compris les parties peintes", nl: "Inox 304, ook de gelakte delen" }],
      [{ fr: "Plan", nl: "Werkblad" }, { fr: "Inox 304, épaisseur 2 cm", nl: "Inox 304, 2 cm dik" }],
      [{ fr: "Ouverture", nl: "Opening" }, { fr: "Gorge aux 3/4 de la hauteur", nl: "Greeplijst op 3/4 van de hoogte" }],
      [{ fr: "Rangement", nl: "Opberging" }, { fr: "2 tiroirs et 4 portes à fermeture amortie", nl: "2 lades en 4 deuren met gedempte sluiting" }],
      [{ fr: "Pose", nl: "Plaatsing" }, { fr: "Pieds réglables ou roulettes", nl: "Regelbare poten of wieltjes" }],
      ["Option", { fr: "Inox 316L pour le bord de mer", nl: "Inox 316L voor aan zee" }]
    ],
    look: { finish: "vert", top: "inox" }
  },
  {
    id: "okinawa", name: "Okinawa",
    tag: { fr: "Pour le kamado", nl: "Voor de kamado" },
    short: { fr: "La famille Elba, conçue pour accueillir les barbecues kamado au charbon.",
             nl: "Uit de Elba-familie, gemaakt voor kamado's op houtskool." },
    desc: { fr: "Okinawa tire son nom de l'île japonaise d'où vient le kamado. Elle fait partie de la famille Elba et accueille la plupart des kamados du marché, avec un support réglable en hauteur pour un alignement parfait.",
            nl: "Okinawa is genoemd naar het Japanse eiland waar de kamado vandaan komt. Ze hoort bij de Elba-familie en past bij de meeste kamado's op de markt, met een in hoogte regelbare steun zodat alles netjes op één lijn staat." },
    photos: ["okinawa", "okinawa-2", "okinawa-mur"],
    specs: [
      [{ fr: "Structure", nl: "Structuur" }, { fr: "Inox 304 Scotch-Brite, plan inclus", nl: "Inox 304 Scotch-Brite, werkblad inbegrepen" }],
      [{ fr: "Découpes", nl: "Uitsparingen" }, { fr: "4 découpes circulaires au choix par taille", nl: "4 ronde uitsparingen, naargelang de maat" }],
      [{ fr: "Support", nl: "Steun" }, { fr: "Réglable en hauteur pour le kamado", nl: "In hoogte regelbaar voor de kamado" }],
      [{ fr: "Ouverture", nl: "Opening" }, { fr: "Par gorge, fermeture amortie", nl: "Greeplijst, gedempte sluiting" }],
      ["Option", { fr: "Inox 316L pour le bord de mer", nl: "Inox 316L voor aan zee" }]
    ],
    look: { finish: "vert", top: "inox", cook: "kamado" }
  },
  {
    id: "serie-t", name: "Série T",
    tag: { fr: "Noir · Disponible", nl: "Zwart · Meteen leverbaar" },
    short: { fr: "Tout en noir et disponible immédiatement, en modules de 60, 90 et 120 cm.",
             nl: "Volledig zwart en meteen beschikbaar, in modules van 60, 90 en 120 cm." },
    desc: { fr: "La Série T est entièrement noire, de la structure en acier galvanisé thermolaqué au plan en HPL. C'est une ligne complète prête à être livrée et installée, pour kamado comme pour barbecue gaz.",
            nl: "De Série T is helemaal zwart, van de structuur in gegalvaniseerd, thermisch gelakt staal tot het HPL-werkblad. Een volledige lijn die klaarstaat om geleverd en geplaatst te worden, voor kamado én gasbarbecue." },
    photos: ["serie-t", "serie-t-1", "serie-t-3", "serie-t-5"],
    specs: [
      [{ fr: "Structure", nl: "Structuur" }, { fr: "Acier galvanisé thermolaqué noir", nl: "Gegalvaniseerd staal, zwart thermisch gelakt" }],
      [{ fr: "Plan", nl: "Werkblad" }, { fr: "HPL noir", nl: "Zwart HPL" }],
      ["Modules", "60 · 90 · 120 cm"],
      [{ fr: "Cuisson", nl: "Koken" }, { fr: "Kamado ou barbecue gaz", nl: "Kamado of gasbarbecue" }],
      [{ fr: "Délai", nl: "Levertijd" }, { fr: "Disponibilité immédiate", nl: "Meteen beschikbaar" }]
    ],
    look: { finish: "noir", top: "hpl" }
  }
];

/* ---------- Partenaires distributeurs ----------
   Ajoutez un partenaire par bloc { … }, séparé par une virgule.
   pays : "BE", "NL" ou "LU".  region : "wal" (Wallonie), "fla" (Flandre), "bru" (Bruxelles), "nl", "lu".
   lat / lon : coordonnées GPS (clic droit sur Google Maps → copier les chiffres). Elles placent le point sur la carte.
   Exemple :
   { nom: "Nom du magasin", ville: "Namur", pays: "BE", region: "wal",
     type: { fr: "Paysagiste", nl: "Tuinaannemer" },
     adresse: "Rue …, 5000 Namur", tel: "+32 …", site: "https://…", lat: 50.47, lon: 4.87 },
*/
const PARTNERS = [
];

/* ---------- Configurateur : finitions, plans, modules ---------- */
const FINISHES = {
  inox:       { body: "#8f979e", door: "#aab1b7", name: { fr: "Inox Scotch-Brite", nl: "Inox Scotch-Brite" } },
  anthracite: { body: "#262a2f", door: "#2f343a", name: { fr: "Anthracite", nl: "Antraciet" } },
  vert:       { body: "#1f3d33", door: "#26493d", name: { fr: "Vert", nl: "Groen" } },
  blanc:      { body: "#d9d7d2", door: "#e8e6e1", name: { fr: "Blanc", nl: "Wit" } },
  sable:      { body: "#b3a386", door: "#c4b495", name: { fr: "Sable", nl: "Zand" } },
  noir:       { body: "#111214", door: "#18191c", name: { fr: "Noir (Série T)", nl: "Zwart (Série T)" } }
};
const TOPS = {
  inox:   { c: "#7d858c", t: "#c3c9ce", name: { fr: "Inox 304 · 2 cm", nl: "Inox 304 · 2 cm" } },
  hpl:    { c: "#0e0f11", t: "#25272b", name: { fr: "HPL noir", nl: "Zwart HPL" } },
  gres:   { c: "#a9a397", t: "#c9c3b7", name: { fr: "Grès cérame", nl: "Keramiek" } },
  corian: { c: "#d9d6d0", t: "#f1efea", name: { fr: "Corian", nl: "Corian" } }
};
const MODULE_LABEL = {
  storage: { fr: "Rangement", nl: "Opberging" }, grill: { fr: "Barbecue gaz", nl: "Gasbarbecue" },
  kamado: { fr: "Kamado", nl: "Kamado" }, plancha: { fr: "Plancha", nl: "Plancha" },
  sink: { fr: "Évier", nl: "Spoelbak" }, fridge: { fr: "Réfrigérateur", nl: "Koelkast" },
  drawers: { fr: "Tiroirs", nl: "Ladeblok" }, pizza: { fr: "Four à pizza", nl: "Pizzaoven" },
  beer: { fr: "Tireuse à bière", nl: "Biertap" }
};

/* ---------- Rendu 3D léger du configurateur (CSS 3D, sans bibliothèque) ---------- */
let uid = 0;
const MW = 110, BH = 124, DEPTH = 92, CT = 11;

/* face avant des caissons, en SVG */
function frontSVG(mods, f, plus) {
  const id = "k" + (++uid), W = mods.length * MW;
  const light = f.body === FINISHES.blanc.body || f.body === FINISHES.sable.body || f.body === FINISHES.inox.body;
  const line = light ? "rgba(0,0,0,.22)" : "rgba(255,255,255,.12)";
  const y0 = plus ? 8 : 0, H = 110;
  let s = `<svg viewBox="0 0 ${W} ${BH}" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
  <linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9fdcff" stop-opacity=".35"/><stop offset="1" stop-color="#9fdcff" stop-opacity=".05"/></linearGradient></defs>
  <rect width="${W}" height="${H}" fill="${f.body}"/>`;
  if (plus) s += `<rect width="${W}" height="7" fill="#eceae5"/>`;
  mods.forEach((m, i) => {
    const x = i * MW, door = (yy, hh, xx = x + 8, ww = MW - 16) => `<rect x="${xx}" y="${yy}" width="${ww}" height="${hh}" fill="${f.door}" stroke="${line}"/><rect x="${xx}" y="${yy}" width="${ww}" height="3" fill="rgba(0,0,0,.4)"/>`;
    if (m === "fridge") {
      s += `<rect x="${x + 8}" y="${y0 + 8}" width="${MW - 16}" height="${H - y0 - 14}" rx="3" fill="#0b1418" stroke="${line}"/><rect x="${x + 12}" y="${y0 + 12}" width="${MW - 24}" height="${H - y0 - 22}" fill="url(#${id}g)"/>` +
        [0, 1, 2, 3].map(k => `<rect x="${x + 20 + k * 18}" y="${70 - (k % 2) * 4}" width="8" height="${18 + (k % 2) * 4}" rx="2" fill="${k % 2 ? "#5a1e2a" : "#c9b27a"}" opacity=".8"/>`).join("");
    } else if (m === "kamado") {
      s += `<rect x="${x + 8}" y="${y0 + 6}" width="${MW - 16}" height="3" fill="rgba(0,0,0,.45)"/><rect x="${x + 14}" y="${y0 + 14}" width="${MW - 28}" height="${H - y0 - 22}" rx="2" fill="rgba(0,0,0,.55)"/><rect x="${x + 22}" y="${y0 + 40}" width="${MW - 44}" height="4" fill="#3a3f45"/>`;
    } else if (m === "drawers") {
      [0, 1, 2].forEach(k => { s += door(y0 + 10 + k * ((H - y0 - 16) / 3), (H - y0 - 16) / 3 - 4); });
    } else if (["grill", "plancha", "pizza", "beer"].includes(m)) {
      s += door(y0 + 8, 24) + door(y0 + 38, H - y0 - 44, x + 8, MW / 2 - 10) + door(y0 + 38, H - y0 - 44, x + MW / 2 + 2, MW / 2 - 10);
    } else s += door(y0 + 8, H - y0 - 14);
    if (i) s += `<line x1="${x}" y1="0" x2="${x}" y2="${H}" stroke="rgba(0,0,0,.4)"/>`;
  });
  s += `<rect width="${W}" height="${H}" fill="url(#${id}s)"/>
  <rect class="led" x="4" y="${plus ? 7 : 0}" width="${W - 8}" height="2.4" rx="1"/>
  <rect y="${H}" x="6" width="${W - 12}" height="${BH - H}" fill="#0b0c0e"/>
  <rect class="led" x="6" y="${BH - 4}" width="${W - 12}" height="2" rx="1"/></svg>`;
  return s;
}

/* appareils posés sur le plan (toujours tournés vers l'écran) */
function applianceSVG(m) {
  const id = "a" + (++uid), x = 0, mw = MW;
  const defs = `<defs><linearGradient id="${id}i" x1="0" x2="1"><stop offset="0" stop-color="#6f777f"/><stop offset=".5" stop-color="#d2d8dd"/><stop offset="1" stop-color="#6f777f"/></linearGradient>
  <radialGradient id="${id}f" cx=".5" cy="1" r="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".4" stop-color="#ff9a3c"/><stop offset="1" stop-color="#ff3c1a" stop-opacity="0"/></radialGradient></defs>`;
  const art = {
    grill: `<rect x="10" y="62" width="${mw - 20}" height="36" rx="10" fill="url(#${id}i)"/><rect x="22" y="70" width="${mw - 44}" height="3" rx="1.5" fill="#2a2e33"/><rect x="30" y="56" width="${mw - 60}" height="4" rx="2" fill="#4a5158"/>`,
    kamado: `<ellipse cx="55" cy="66" rx="30" ry="32" fill="#1d4a33"/><ellipse cx="47" cy="56" rx="10" ry="14" fill="#2e6b4b" opacity=".6"/><rect x="24" y="70" width="62" height="2" fill="#0d2419"/><rect x="81" y="74" width="16" height="5" rx="2" fill="#a0612f"/><rect x="50" y="30" width="10" height="6" rx="2" fill="#3a3f45"/><rect x="40" y="94" width="30" height="4" fill="#0d2419"/>`,
    plancha: `<rect x="12" y="92" width="${mw - 24}" height="6" fill="#2b2f34"/>${[0, 1, 2].map(k => `<path class="flame" style="animation-delay:${k * 0.3}s" d="M${32 + k * 22} 92c-6-8-2-14 0-20 2 6 8 10 0 20z" fill="url(#${id}f)"/>`).join("")}`,
    sink: `<path d="M70 98V60q0-10 10-10h4q8 0 8 8v6" stroke="url(#${id}i)" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="64" y="94" width="14" height="4" fill="#6f777f"/>`,
    beer: `<rect x="45" y="52" width="20" height="46" rx="3" fill="url(#${id}i)"/>${[0, 1].map(k => `<rect x="${49 + k * 8}" y="40" width="4" height="14" rx="2" fill="#2a2e33"/>`).join("")}`,
    pizza: `<path d="M15 98V70q0-26 40-26t40 26v28z" fill="#1d2024"/><path d="M35 98V80q0-12 20-12t20 12v18z" fill="#0a0a0a"/><path class="flame" d="M45 98c-8-6-4-14 2-20 0 6 6 8 6 12 2-4 4-8 2-12 8 6 10 14 2 20z" fill="url(#${id}f)"/><rect x="50" y="30" width="10" height="16" fill="#2a2e33"/>`
  }[m];
  return art ? `<svg viewBox="0 20 ${mw} 78" aria-hidden="true">${defs}${art}</svg>` : "";
}

/* une boîte 3D : 5 faces (avant, arrière, gauche, droite, dessus) */
function box3d(cls, w, h, d, x, y, z, paint) {
  const face = (name, fw, fh, tf) => `<div class="fc ${name}" style="width:${fw}px;height:${fh}px;margin:${-fh / 2}px 0 0 ${-fw / 2}px;transform:translate3d(${x}px,${y}px,${z}px) ${tf};${paint[name] || paint.all || ""}">${name === "front" && paint.html ? paint.html : ""}</div>`;
  return `<div class="bx ${cls}">` +
    face("front", w, h, `translateZ(${d / 2}px)`) +
    face("back", w, h, `rotateY(180deg) translateZ(${d / 2}px)`) +
    face("left", d, h, `rotateY(-90deg) translateZ(${w / 2}px)`) +
    face("right", d, h, `rotateY(90deg) translateZ(${w / 2}px)`) +
    face("top", w, d, `rotateX(90deg) translateZ(${h / 2}px)`) + `</div>`;
}

function kitchen3D(o) {
  const f = FINISHES[o.finish] || FINISHES.anthracite, t = TOPS[o.top] || TOPS.inox;
  const n = o.modules.length, W = n * MW, CW = W + 24, CD = DEPTH + 14;
  const sheen = o.top === "inox" ? `background:repeating-linear-gradient(90deg,rgba(255,255,255,.06) 0 1px,transparent 1px 3px),linear-gradient(100deg,#8e969d,${t.t} 45%,#9aa2a8 70%,${t.t})` : `background:linear-gradient(100deg,${t.c},${t.t} 50%,${t.c})`;
  const side = `background:linear-gradient(90deg,${f.body},${shade(f.body, -.25)})`;
  let h = `<div class="floor" style="width:${W * 2}px;height:${DEPTH * 4}px;margin:${-DEPTH * 2}px 0 0 ${-W}px;transform:translate3d(0,${BH / 2 + 1}px,0) rotateX(90deg)"></div>`;
  h += box3d("body", W, BH, DEPTH, 0, 0, 0, { front: `background:${f.body}`, html: frontSVG(o.modules, f, o.plus), left: side, right: side, back: `background:${shade(f.body, -.3)}`, top: `background:${f.body}` });
  h += box3d("ctop", CW, CT, CD, 0, -BH / 2 - CT / 2, 4, { all: `background:${t.c}`, top: sheen });
  o.modules.forEach((m, i) => {
    const a = applianceSVG(m);
    if (a) h += `<div class="sprite" style="width:${MW}px;height:78px;margin:-39px 0 0 ${-MW / 2}px;transform:translate3d(${-W / 2 + i * MW + MW / 2}px,${-BH / 2 - CT - 39}px,${m === "sink" ? -18 : -4}px) rotateY(calc(var(--ry) * -1deg))">${a}</div>`;
  });
  return `<div class="kbox">${h}</div>`;
}
function shade(hex, k) {
  const n = parseInt(hex.slice(1), 16), c = [n >> 16, (n >> 8) & 255, n & 255].map(v => Math.round(Math.min(255, Math.max(0, v + v * k))));
  return "#" + c.map(v => v.toString(16).padStart(2, "0")).join("");
}
