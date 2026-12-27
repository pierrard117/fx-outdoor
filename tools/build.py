"""Générateur du site FX Outdoor (FR + NL).

Lancer :  python3 tools/build.py
Écrit les pages françaises à la racine et les pages néerlandaises dans nl/.
Chaque texte s'écrit t("français", "nederlands").
"""
import json, os

OUT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BASE = "https://pierrard117.github.io/fx-outdoor/"   # à remplacer par https://fxoutdoor.be/ le jour du domaine
V = "6"                                                 # augmenter à chaque mise à jour (force le rechargement sur téléphone)
TEL1, TEL1H = "+32486646280", "+32 486 64 62 80"
TEL2, TEL2H = "+32477931697", "+32 477 93 16 97"
MAIL = "info@fxoutdoor.be"
SIZES = {"elba-bbq": [1600, 981], "elba-detail": [1600, 1200], "elba-flamm": [1280, 837], "elba-plancha": [1146, 720],
         "elba-plus-pano": [1600, 1183], "elba-plus": [1600, 995], "elba": [1600, 995], "liberty-green": [1280, 837],
         "liberty-steel": [1280, 837], "okinawa-2": [1280, 837], "okinawa-mur": [1000, 753], "okinawa": [1600, 1021],
         "serie-t-1": [1600, 1045], "serie-t-3": [1600, 1045], "serie-t-5": [1600, 1045], "serie-t": [1600, 1045]}
LOGO = '<svg viewBox="0 0 100 70" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M2 3H96"/><path d="M16 10H28L70 66H58Z"/><path d="M74 10H86L30 66H18Z"/><path d="M56 31H84"/></svg>'

L = "fr"
def t(fr, nl): return nl if L == "nl" else fr
def R(): return "../" if L == "nl" else ""

def img(name, alt, cls="", lazy=True, sizes="(max-width:900px) 100vw, 50vw", extra=""):
    w, h = SIZES[name]; r = R()
    c = f' class="{cls}"' if cls else ""
    lz = ' loading="lazy" decoding="async"' if lazy else ' fetchpriority="high"'
    return (f'<img src="{r}assets/img/{name}-800.webp" srcset="{r}assets/img/{name}-800.webp 800w, {r}assets/img/{name}-1600.webp 1600w" '
            f'sizes="{sizes}" width="{w}" height="{h}" alt="{alt}"{c}{lz}{extra}>')

def nav_items():
    return [("collection.html", t("Collections", "Collecties")), ("configurateur.html", t("Configurateur", "Configurator")),
            ("savoir-faire.html", t("Savoir-faire", "Vakmanschap")), ("partenaires.html", t("Partenaires", "Verdelers")),
            ("a-propos.html", "FX Outdoor"), ("contact.html", "Contact")]

def jsonld():
    org = {"@type": "Organization", "@id": BASE + "#org", "name": "FX Outdoor", "url": BASE, "email": MAIL,
           "logo": BASE + "assets/favicon.svg",
           "description": t("Importateur et distributeur des cuisines d'extérieur Lisa Outdoor au Benelux.",
                            "Invoerder en verdeler van Lisa Outdoor-buitenkeukens in de Benelux."),
           "areaServed": ["BE", "NL", "LU"], "brand": {"@type": "Brand", "name": "Lisa Outdoor"}}
    def biz(key, name, person, tel, areas):
        return {"@type": "LocalBusiness", "@id": BASE + "#" + key, "name": "FX Outdoor · " + name, "parentOrganization": {"@id": BASE + "#org"},
                "url": BASE, "telephone": tel, "email": MAIL, "image": BASE + "assets/img/og.jpg",
                "areaServed": [{"@type": "AdministrativeArea", "name": a} for a in areas],
                "employee": {"@type": "Person", "name": person, "telephone": tel},
                "knowsLanguage": ["fr", "nl"]}
    g = [org,
         biz("wallonie-luxembourg", t("Wallonie · Luxembourg", "Wallonië · Luxemburg"), "Xavier Pierrard", TEL1H, [t("Wallonie", "Wallonië"), t("Luxembourg", "Luxemburg")]),
         biz("flandre-pays-bas", t("Flandre · Pays-Bas", "Vlaanderen · Nederland"), "Frédéric Sys", TEL2H, [t("Flandre", "Vlaanderen"), t("Pays-Bas", "Nederland")])]
    return '<script type="application/ld+json">' + json.dumps({"@context": "https://schema.org", "@graph": g}, ensure_ascii=False) + "</script>"

def head(name, title, desc, preload=None):
    r = R(); path = ("nl/" if L == "nl" else "") + ("" if name == "index.html" else name)
    fr_url = BASE + ("" if name == "index.html" else name); nl_url = BASE + "nl/" + ("" if name == "index.html" else name)
    pre = ""
    if preload:
        pre = f'<link rel="preload" as="image" href="{r}assets/img/{preload}-800.webp" imagesrcset="{r}assets/img/{preload}-800.webp 800w, {r}assets/img/{preload}-1600.webp 1600w" imagesizes="100vw" fetchpriority="high">\n'
    return f'''<!DOCTYPE html>
<html lang="{L}" data-root="{r}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{BASE + path}">
<link rel="alternate" hreflang="fr" href="{fr_url}"><link rel="alternate" hreflang="nl" href="{nl_url}"><link rel="alternate" hreflang="x-default" href="{fr_url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="FX Outdoor"><meta property="og:locale" content="{t("fr_BE", "nl_BE")}">
<meta property="og:title" content="{title}"><meta property="og:description" content="{desc}">
<meta property="og:url" content="{BASE + path}"><meta property="og:image" content="{BASE}assets/img/og.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000">
<link rel="icon" href="{r}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" as="font" type="font/woff2" href="{r}assets/fonts/anton-latin.woff2" crossorigin><link rel="preload" as="font" type="font/woff2" href="{r}assets/fonts/montserrat-latin.woff2" crossorigin>
{pre}<link rel="stylesheet" href="{r}css/site.css?v={V}">
{jsonld() if name in ("index.html", "contact.html", "a-propos.html") else ""}
</head>
'''

def header(cur):
    links = "".join(f'<li><a href="{h}"{" aria-current=\"page\"" if h == cur else ""}>{l}</a></li>' for h, l in nav_items())
    rv = ' aria-current="page"' if cur == "revendeur.html" else ""
    fr = ("../" + cur) if L == "nl" else cur
    nl = cur if L == "nl" else "nl/" + cur
    lang = (f'<nav class="lang" aria-label="{t("Langue", "Taal")}"><a href="{fr}" hreflang="fr" lang="fr"{" aria-current=\"true\"" if L == "fr" else ""}>FR</a>'
            f'<a href="{nl}" hreflang="nl" lang="nl"{" aria-current=\"true\"" if L == "nl" else ""}>NL</a></nav>')
    return f'''<body>
<a class="skip" href="#main">{t("Aller au contenu", "Naar de inhoud")}</a>
<header class="hd"><div class="wrap">
  <a href="index.html" class="logo" aria-label="{t("FX Outdoor, accueil", "FX Outdoor, home")}">{LOGO}<span><b>FX OUTDOOR</b><small>Benelux outdoor distributor</small></span></a>
  <ul class="nav" id="menu">{links}<li><a href="revendeur.html" class="cta"{rv}>{t("Devenir revendeur", "Word verdeler")}</a></li></ul>
  <div class="right">{lang}<button class="burger" aria-label="Menu" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></div>
</div></header>
'''

def foot():
    r = R()
    cols = "".join(f'<li><a href="collection.html#{i}">{n}</a></li>' for i, n in [("elba", "Elba"), ("elba-plus", "Elba Plus"), ("liberty", "Liberty"), ("okinawa", "Okinawa"), ("serie-t", "Série T")])
    return f'''<footer class="ft"><div class="wrap">
  <div class="ft-grid">
    <div><a href="index.html" class="logo" aria-label="FX Outdoor">{LOGO}<span><b>FX OUTDOOR</b><small>Benelux outdoor distributor</small></span></a>
      <p>{t("Importateur et distributeur des cuisines d'extérieur Lisa Outdoor en Belgique, aux Pays-Bas et au Luxembourg.", "Invoerder en verdeler van Lisa Outdoor-buitenkeukens in België, Nederland en Luxemburg.")}</p></div>
    <div><h2 class="h4">{t("Collections", "Collecties")}</h2><ul>{cols}</ul></div>
    <div><h2 class="h4">FX Outdoor</h2><ul><li><a href="configurateur.html">{t("Configurateur", "Configurator")}</a></li><li><a href="savoir-faire.html">{t("Savoir-faire", "Vakmanschap")}</a></li><li><a href="partenaires.html">{t("Nos partenaires", "Onze verdelers")}</a></li><li><a href="revendeur.html">{t("Devenir revendeur", "Word verdeler")}</a></li><li><a href="contact.html">Contact</a></li></ul></div>
    <div><h2 class="h4">Contact</h2><ul>
      <li><span class="who">{t("Wallonie · Luxembourg", "Wallonië · Luxemburg")}</span><a href="tel:{TEL1}">Xavier Pierrard · {TEL1H}</a></li>
      <li><span class="who">{t("Flandre · Pays-Bas", "Vlaanderen · Nederland")}</span><a href="tel:{TEL2}">Frédéric Sys · {TEL2H}</a></li>
      <li><a href="mailto:{MAIL}">{MAIL}</a></li></ul></div>
  </div>
  <div class="ft-big" aria-hidden="true">FX Outdoor</div>
  <div class="ft-bot"><span>© 2026 FX Outdoor</span><span>{t("Lisa Outdoor et les photos des produits appartiennent à Lisa s.r.l.", "Lisa Outdoor en de productfoto's zijn eigendom van Lisa s.r.l.")}</span></div>
</div></footer>
<nav class="callbar" aria-label="{t("Appeler", "Bellen")}">
  <a href="tel:{TEL1}">{t("Appeler", "Bellen")}<small>{t("Wallonie · Lux.", "Wallonië · Lux.")}</small></a>
  <a href="tel:{TEL2}">{t("Appeler", "Bellen")}<small>{t("Flandre · Pays-Bas", "Vlaanderen · NL")}</small></a>
</nav>
<div class="pt" aria-hidden="true"></div>
<script src="{r}js/data.js?v={V}"></script>
<script src="{r}js/app.js?v={V}"></script>
</body>
</html>
'''

def final(label, title, lead, btns):
    return f'''<section class="final"><div class="wrap rv">
  <span class="label">{label}</span><h2>{title}</h2><p class="lead">{lead}</p><div class="btns">{btns}</div>
</div></section>'''

def pagehead(crumb, title, lead):
    return f'''<section class="ph-head"><div class="wrap">
  <div class="crumb"><a href="index.html">{t("Accueil", "Home")}</a> / {crumb}</div>
  <h1>{title}</h1>
  <p class="lead">{lead}</p>
</div></section>'''

def people():
    return f'''<div class="people">
  <div class="person"><span class="label">{t("Wallonie · Luxembourg", "Wallonië · Luxemburg")}</span><h3>Xavier Pierrard</h3><a href="tel:{TEL1}">{TEL1H}</a></div>
  <div class="person"><span class="label">{t("Flandre · Pays-Bas", "Vlaanderen · Nederland")}</span><h3>Frédéric Sys</h3><a href="tel:{TEL2}">{TEL2H}</a></div>
</div>'''

def ctc_info(mail=False):
    m = f'<div><span class="label">E-mail</span><a href="mailto:{MAIL}">{MAIL}</a></div>' if mail else ""
    return f'''<div class="ctc-info rv">
      <div><span class="label">{t("Wallonie · Luxembourg", "Wallonië · Luxemburg")}</span><p>Xavier Pierrard</p><a href="tel:{TEL1}">{TEL1H}</a></div>
      <div><span class="label">{t("Flandre · Pays-Bas", "Vlaanderen · Nederland")}</span><p>Frédéric Sys</p><a href="tel:{TEL2}">{TEL2H}</a></div>{m}
    </div>'''

def form(pro=False, msg_label=None):
    msg_label = msg_label or t("Votre projet : dimensions, envies, délai", "Uw project: afmetingen, wensen, timing")
    subj = [t("Demande de devis", "Offerteaanvraag"), t("Trouver un distributeur", "Een verdeler zoeken"), t("Devenir revendeur", "Verdeler worden"),
            t("Service après-vente", "Dienst na verkoop"), t("Autre question", "Andere vraag")]
    opts = "".join(f'<option{" selected" if pro and k == 2 else ""}>{s}</option>' for k, s in enumerate(subj))
    pays = [t("Belgique", "België"), t("Pays-Bas", "Nederland"), t("Luxembourg", "Luxemburg"), t("Autre", "Ander")]
    if L == "nl": pays = [pays[0], pays[1], pays[2], pays[3]]
    popts = "".join(f"<option>{p}</option>" for p in pays)
    return f'''<div class="form{' pro' if pro else ''}" data-form>
  <div class="tabs" role="group" aria-label="{t("Type de demande", "Soort aanvraag")}"><button type="button" class="tab{'' if pro else ' on'}" data-type="particulier" aria-pressed="{'false' if pro else 'true'}">{t("Particulier", "Particulier")}</button><button type="button" class="tab{' on' if pro else ''}" data-type="pro" aria-pressed="{'true' if pro else 'false'}">{t("Professionnel", "Professioneel")}</button></div>
  <form>
    <input type="hidden" name="type" value="{'pro' if pro else 'particulier'}">
    <div class="fields">
      <div class="f"><label for="f-nom">{t("Nom et prénom", "Naam en voornaam")}</label><input id="f-nom" name="nom" autocomplete="name" required></div>
      <div class="f"><label for="f-mail">E-mail</label><input id="f-mail" name="email" type="email" autocomplete="email" required></div>
      <div class="f"><label for="f-tel">{t("Téléphone", "Telefoon")}</label><input id="f-tel" name="tel" type="tel" autocomplete="tel"></div>
      <div class="f"><label for="f-pays">{t("Pays", "Land")}</label><select id="f-pays" name="pays">{popts}</select></div>
      <div class="f full pro-only"><label for="f-soc">{t("Société et n° de TVA", "Bedrijf en btw-nummer")}</label><input id="f-soc" name="societe" autocomplete="organization"></div>
      <div class="f full"><label for="f-sujet">{t("Sujet", "Onderwerp")}</label><select id="f-sujet" name="sujet">{opts}</select></div>
      <div class="f full"><label for="f-msg">{msg_label}</label><textarea id="f-msg" name="message"></textarea></div>
    </div>
    <div class="form-foot"><small>{t("On utilise vos coordonnées uniquement pour vous répondre.", "We gebruiken uw gegevens alleen om u te antwoorden.")}</small><button type="submit" class="btn btn-led">{t("Envoyer", "Versturen")} <span class="ar" aria-hidden="true">→</span></button></div>
  </form>
  <div class="done" role="status"><div><h3 tabindex="-1">{t("Message reçu", "Bericht ontvangen")}</h3><p class="muted" style="margin-bottom:1.4rem">{t("Merci. On vous rappelle rapidement.", "Bedankt. We bellen u snel terug.")}</p><button type="button" class="btn" data-again>{t("Nouveau message", "Nieuw bericht")}</button></div></div>
</div>'''

def opt(k, v, label, chip=None):
    c = f'<i style="--c:{chip}"></i>' if chip else ""
    return f'<button type="button" class="opt" data-k="{k}" data-v="{v}" aria-pressed="false">{c}{label}</button>'

AR = '<span class="ar" aria-hidden="true">→</span>'

def pages():
    P = {}
    # ---------------- ACCUEIL ----------------
    slides = [("elba-bbq", "Elba", t("Cuisine extérieure Lisa Outdoor Elba sur une terrasse face à la mer", "Lisa Outdoor Elba buitenkeuken op een terras aan zee")),
              ("liberty-green", "Liberty", t("Cuisine Lisa Outdoor Liberty verte avec barbecue gaz", "Groene Lisa Outdoor Liberty met gasbarbecue")),
              ("okinawa", "Okinawa", t("Cuisine Lisa Outdoor Okinawa avec kamado au bord d'une piscine", "Lisa Outdoor Okinawa met kamado naast een zwembad")),
              ("serie-t", "Série T", t("Cuisine Lisa Outdoor Série T noire", "Zwarte Lisa Outdoor Série T"))]
    r = R()
    sl = img(slides[0][0], slides[0][2], "on", False, "100vw", f' data-name="{slides[0][1]}"')
    for n, nm, alt in slides[1:]:
        w, h = SIZES[n]
        sl += f'\n    <img data-src="{r}assets/img/{n}-800.webp" data-srcset="{r}assets/img/{n}-800.webp 800w, {r}assets/img/{n}-1600.webp 1600w" sizes="100vw" width="{w}" height="{h}" alt="{alt}" data-name="{nm}">'
    P["index.html"] = (t("FX Outdoor · Cuisines d'extérieur Lisa Outdoor au Benelux", "FX Outdoor · Lisa Outdoor-buitenkeukens in de Benelux"),
     t("Cuisines d'extérieur en inox 304 fabriquées en Italie par Lisa Outdoor. Importées et installées en Belgique, aux Pays-Bas et au Luxembourg par FX Outdoor.",
       "Buitenkeukens in inox 304, gemaakt in Italië door Lisa Outdoor. Ingevoerd en geplaatst in België, Nederland en Luxemburg door FX Outdoor."), "elba-bbq",
f'''<div class="trait" aria-hidden="true"></div>
<main id="main">
<section class="hero">
  <div class="ph">
    {sl}
  </div>
  <div class="tx"><div class="wrap">
    <span class="label">{t("Importateur Lisa Outdoor · Benelux", "Invoerder Lisa Outdoor · Benelux")}</span>
    <h1>{t('La cuisine <span class="led">sort dehors.</span>', 'De keuken <span class="led">gaat naar buiten.</span>')}</h1>
    <p class="lead">{t("Des cuisines d'extérieur en inox 304, fabriquées en Italie par Lisa. On les importe, on les installe, en Belgique, aux Pays-Bas et au Luxembourg.",
                       "Buitenkeukens in inox 304, gemaakt in Italië door Lisa. Wij voeren ze in en plaatsen ze, in België, Nederland en Luxemburg.")}</p>
    <div class="btns"><a href="collection.html" class="btn btn-led">{t("Voir les 5 collections", "Bekijk de 5 collecties")} {AR}</a><a href="configurateur.html" class="btn">{t("Composer la mienne", "Stel de uwe samen")}</a></div>
  </div></div>
  <div class="who" aria-hidden="true">{t("Sur la photo", "Op de foto")}<b>Elba</b></div>
</section>

<section><div class="wrap cx">
  <div>
    <span class="label rv">{t("Les collections Lisa", "De Lisa-collecties")}</span>
    <h2 class="rv" style="margin:1rem 0 2.4rem">{t("Cinq façons<br>de cuisiner dehors.", "Vijf manieren<br>om buiten te koken.")}</h2>
    <ul class="cx-list"></ul>
  </div>
  <div class="cx-view" aria-hidden="true"></div>
</div></section>

<div class="band">
  {img("elba-plus-pano", t("Cuisine Lisa Outdoor Elba Plus au bord d'une piscine", "Lisa Outdoor Elba Plus naast een zwembad"), "", True, "100vw")}
  <div class="cap"><div class="wrap">
    <div><span class="label">Elba Plus</span><h2 style="margin-top:.8rem">{t("Le plan flotte<br>au-dessus des caissons.", "Het werkblad zweeft<br>boven de kasten.")}</h2></div>
    <a href="collection.html#elba-plus" class="btn btn-white">{t("Voir Elba Plus", "Bekijk Elba Plus")} {AR}</a>
  </div></div>
</div>

<section><div class="wrap">
  <div class="facts rv">
    <div><b>2004</b><span>{t("Lisa fabrique des cuisines en inox depuis cette année-là, en Italie.", "Sinds dat jaar maakt Lisa keukens in inox, in Italië.")}</span></div>
    <div><b>304<em>/</em>316L</b><span>{t("Inox 304 de série. 316L pour les terrasses en bord de mer.", "Standaard inox 304. 316L voor terrassen aan zee.")}</span></div>
    <div><b>45<em>→</em>120</b><span>{t("Largeur des modules en cm, à combiner comme vous voulez.", "Breedte van de modules in cm, vrij te combineren.")}</span></div>
    <div><b>Série T</b><span>{t("Toute noire et disponible tout de suite, sans délai de fabrication.", "Helemaal zwart en meteen leverbaar, zonder productietijd.")}</span></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap doors">
  <a href="configurateur.html" class="door rv">
    {img("okinawa-2", t("Cuisine Lisa Outdoor Okinawa avec kamado", "Lisa Outdoor Okinawa met kamado"))}
    <span class="label">{t("Particuliers", "Particulieren")}</span><h2>{t("Votre terrasse,<br>votre cuisine.", "Uw terras,<br>uw keuken.")}</h2>
    <p>{t("Choisissez la collection, la cuisson et les modules. On vous envoie un devis pour cette configuration.", "Kies de collectie, de manier van koken en de modules. U krijgt een offerte voor precies die samenstelling.")}</p>
    <span class="btn btn-led" style="align-self:flex-start">{t("Composer ma cuisine", "Mijn keuken samenstellen")} {AR}</span>
  </a>
  <a href="revendeur.html" class="door rv">
    {img("serie-t-1", t("Cuisine Lisa Outdoor Série T sous une pergola", "Lisa Outdoor Série T onder een pergola"))}
    <span class="label">{t("Professionnels", "Professionals")}</span><h2>{t("Vendez Lisa<br>au Benelux.", "Verkoop Lisa<br>in de Benelux.")}</h2>
    <p>{t("Paysagistes, cuisinistes, piscinistes : ajoutez la cuisine d'extérieur à votre offre, avec un importateur local derrière vous.", "Tuinaannemers, keukenbouwers, zwembadbouwers: voeg de buitenkeuken toe aan uw aanbod, met een lokale invoerder achter u.")}</p>
    <span class="btn btn-white" style="align-self:flex-start">{t("Devenir revendeur", "Word verdeler")} {AR}</span>
  </a>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <span class="label rv">{t("Une question", "Een vraag")}</span>
  <h2 class="rv" style="margin:1rem 0 2.2rem">{t("Appelez-nous.", "Bel ons.")}</h2>
  <div class="rv">{people()}</div>
</div></section>
</main>
''')

    # ---------------- COLLECTIONS ----------------
    P["collection.html"] = (t("Collections Lisa Outdoor · Elba, Liberty, Okinawa, Série T · FX Outdoor", "Lisa Outdoor-collecties · Elba, Liberty, Okinawa, Série T · FX Outdoor"),
     t("Elba, Elba Plus, Liberty, Okinawa et Série T : les cinq collections de cuisines d'extérieur Lisa Outdoor, avec photos et caractéristiques.",
       "Elba, Elba Plus, Liberty, Okinawa en Série T: de vijf collecties buitenkeukens van Lisa Outdoor, met foto's en kenmerken."), "elba",
f'''<main id="main">
{pagehead(t("Collections", "Collecties"), t('Cinq <span class="led">collections.</span>', 'Vijf <span class="led">collecties.</span>'), t("Toutes en modules de 45 à 120 cm. Touchez une cuisine pour voir ses photos et ses caractéristiques.", "Allemaal in modules van 45 tot 120 cm. Tik op een keuken voor de foto's en de kenmerken."))}
<section><div class="wrap"><h2 class="sr">{t("Les cinq collections", "De vijf collecties")}</h2><div class="cards" data-cards></div></div></section>
<div class="modal" role="dialog" aria-modal="true" aria-label="{t("Détail de la collection", "Details van de collectie")}"><div class="bgk"></div><div class="box"><button class="x" aria-label="{t("Fermer", "Sluiten")}">✕</button><div class="gal"></div><div class="info"></div></div></div>
<section style="padding-top:0"><div class="wrap">
  <span class="label rv">{t("Galerie", "Galerij")}</span><h2 class="rv" style="margin:1rem 0 2.2rem">{t("Chez les clients.", "Bij klanten thuis.")}</h2>
  <div class="gallery" data-gallery></div>
  <p class="muted" style="font-size:.8rem;margin-top:1rem">{t("Photos : Lisa Outdoor.", "Foto's: Lisa Outdoor.")}</p>
</div></section>
<div class="lb" role="dialog" aria-modal="true" aria-label="{t("Photo agrandie", "Vergrote foto")}"><button class="x" aria-label="{t("Fermer", "Sluiten")}">✕</button><button class="pv" aria-label="{t("Photo précédente", "Vorige foto")}">←</button><img src="{r}assets/img/elba-1600.webp" alt=""><button class="nx" aria-label="{t("Photo suivante", "Volgende foto")}">→</button><div class="cap"></div></div>
{final(t("Sur mesure", "Op maat"), t("Composez la vôtre.", "Stel de uwe samen."), t("Collection, cuisson, modules, finition : on vous envoie un devis.", "Collectie, koken, modules, afwerking: u krijgt een offerte."), f'<a href="configurateur.html" class="btn btn-led">{t("Ouvrir le configurateur", "Open de configurator")} {AR}</a>')}
</main>
''')

    # ---------------- CONFIGURATEUR ----------------
    P["configurateur.html"] = (t("Configurateur de cuisine d'extérieur Lisa Outdoor · FX Outdoor", "Configurator Lisa Outdoor-buitenkeuken · FX Outdoor"),
     t("Composez votre cuisine d'extérieur Lisa Outdoor : collection, cuisson, modules, finition et plan de travail. Vue 3D et devis.",
       "Stel uw Lisa Outdoor-buitenkeuken samen: collectie, koken, modules, afwerking en werkblad. 3D-weergave en offerte."), None,
f'''<main id="main">
{pagehead(t("Configurateur", "Configurator"), t('Composez <span class="led">la vôtre.</span>', 'Stel <span class="led">de uwe samen.</span>'), t("Six choix, une vue en 3D, et on vous envoie un devis pour cette cuisine.", "Zes keuzes, een 3D-weergave, en u krijgt een offerte voor deze keuken."))}
<section style="padding-top:60px"><div class="wrap cfg" data-config>
  <div class="stage">
    <div class="pic">{img("elba", t("Cuisine Lisa Outdoor Elba", "Lisa Outdoor Elba buitenkeuken"), "", True, "(max-width:980px) 100vw, 56vw")}<span id="cfg-name">Lisa Elba</span></div>
    <div class="sch">
      <div class="sch-top"><span>{t("Vue 3D", "3D-weergave")} · <span id="cfg-n">3 modules</span></span><label class="sw">{t("Mode nuit", "Nachtmodus")} <input type="checkbox" id="cfg-light" checked></label></div>
      <div class="k3d" tabindex="0" role="img" aria-label="{t("Vue 3D de la cuisine composée. Glissez ou utilisez les flèches pour la faire tourner.", "3D-weergave van de samengestelde keuken. Sleep of gebruik de pijltjes om te draaien.")}"></div>
      <p class="k3d-hint">{t("Glissez pour tourner", "Sleep om te draaien")}</p>
    </div>
  </div>
  <div class="panel">
    <h2 class="sr">{t("Vos choix", "Uw keuzes")}</h2>
    <div class="step"><h3>Collection <small>1/6</small></h3><div class="opts">{opt("col","elba","Elba")}{opt("col","elba-plus","Elba Plus")}{opt("col","liberty","Liberty")}{opt("col","okinawa","Okinawa")}{opt("col","serie-t","Série T")}</div></div>
    <div class="step"><h3>{t("Longueur", "Lengte")} <small>2/6</small></h3><div class="opts">{opt("size","2","2 modules")}{opt("size","3","3 modules")}{opt("size","4","4 modules")}{opt("size","5","5 modules")}</div></div>
    <div class="step"><h3>{t("Cuisson", "Koken")} <small>3/6</small></h3><div class="opts">{opt("cook","grill",t("Barbecue gaz","Gasbarbecue"))}{opt("cook","kamado","Kamado")}{opt("cook","plancha","Plancha")}{opt("cook","pizza",t("Four à pizza","Pizzaoven"))}</div></div>
    <div class="step"><h3>Modules <small>4/6</small></h3>
      <label class="chk">{t("Évier", "Spoelbak")}<input type="checkbox" data-extra="sink"></label>
      <label class="chk">{t("Réfrigérateur", "Koelkast")}<input type="checkbox" data-extra="fridge"></label>
      <label class="chk">{t("Tireuse à bière", "Biertap")}<input type="checkbox" data-extra="beer"></label>
      <label class="chk">{t("Bloc tiroirs", "Ladeblok")}<input type="checkbox" data-extra="drawers"></label></div>
    <div class="step"><h3>{t("Finition", "Afwerking")} <small>5/6</small></h3><div class="opts">{opt("finish","inox","Inox","#b8bfc5")}{opt("finish","vert",t("Vert","Groen"),"#26493d")}{opt("finish","anthracite",t("Anthracite","Antraciet"),"#2f343a")}{opt("finish","blanc",t("Blanc","Wit"),"#e8e6e1")}{opt("finish","sable",t("Sable","Zand"),"#c4b495")}{opt("finish","noir",t("Noir Série T","Zwart Série T"),"#111")}</div></div>
    <div class="step"><h3>{t("Plan de travail", "Werkblad")} <small>6/6</small></h3><div class="opts">{opt("top","inox","Inox","#c3c9ce")}{opt("top","gres",t("Grès cérame","Keramiek"),"#a9a397")}{opt("top","corian","Corian","#e2dfd9")}{opt("top","hpl",t("HPL noir","Zwart HPL"),"#0e0f11")}</div></div>
    <div class="sum"><span class="label">{t("Votre cuisine", "Uw keuken")}</span><ul></ul>
      <a id="cfg-go" href="contact.html" class="btn btn-led" style="width:100%">{t("Recevoir un devis", "Offerte ontvangen")} {AR}</a>
      <p class="muted" style="font-size:.78rem;margin-top:.9rem">{t("La vue 3D donne une idée de la composition. On valide le projet avec vous sur la base du catalogue Lisa.", "De 3D-weergave geeft een idee van de samenstelling. We werken het project samen met u uit op basis van de Lisa-catalogus.")}</p></div>
  </div>
</div></section>
</main>
''')

    # ---------------- SAVOIR-FAIRE ----------------
    P["savoir-faire.html"] = (t("Savoir-faire · Inox 304, fabriqué en Italie · FX Outdoor", "Vakmanschap · Inox 304, gemaakt in Italië · FX Outdoor"),
     t("Comment Lisa fabrique ses cuisines d'extérieur en inox en Italie, et comment FX Outdoor les livre et les installe au Benelux.",
       "Hoe Lisa haar inox buitenkeukens in Italië maakt, en hoe FX Outdoor ze levert en plaatst in de Benelux."), None,
f'''<main id="main">
{pagehead(t("Savoir-faire", "Vakmanschap"), t('De l’atelier<br><span class="led">au jardin.</span>', 'Van het atelier<br><span class="led">naar de tuin.</span>'), t("Lisa fabrique en Italie. FX Outdoor livre et installe au Benelux. Voici ce qui se passe entre les deux.", "Lisa maakt in Italië. FX Outdoor levert en plaatst in de Benelux. Dit gebeurt er tussenin."))}
<section class="manif"><div class="stick"><div class="wrap">
  <p class="mots">{t("Découpé au laser. Assemblé et fini *à *la *main en Italie. Livré et installé *chez *vous.", "Met de laser gesneden. In Italië *met *de *hand afgewerkt. Geleverd en geplaatst *bij *u *thuis.")}</p>
</div></div></section>

<section><div class="wrap split">
  <div class="shot rv">{img("elba-detail", t("Cuisine Lisa Outdoor en inox sous une pergola", "Lisa Outdoor inox keuken onder een pergola"))}</div>
  <div>
    <span class="label rv">{t("L'atelier Lisa", "Het Lisa-atelier")}</span>
    <h2 class="rv" style="margin:1rem 0 1.4rem">{t("Depuis 2004.", "Sinds 2004.")}</h2>
    <p class="lead rv">{t("Machines pour la précision, mains pour la finition : chaque cuisine est contrôlée avant de partir. Depuis 2022, toute la production tourne à l'énergie renouvelable.",
                          "Machines voor de precisie, handwerk voor de afwerking: elke keuken wordt gecontroleerd voor ze vertrekt. Sinds 2022 draait de hele productie op hernieuwbare energie.")}</p>
    <ul class="rows rv">
      <li><b>01</b><div><h3>{t("Ouverture par gorge", "Greeplijst")}</h3><p>{t("Pas de poignée. Une gorge dans la façade, les lignes restent continues.", "Geen handgreep. Een greeplijst in de front houdt de lijnen doorlopend.")}</p></div></li>
      <li><b>02</b><div><h3>{t("Fermeture amortie", "Gedempte sluiting")}</h3><p>{t("Portes et tiroirs se ferment doucement, même si on les pousse fort.", "Deuren en lades sluiten zacht, ook als u ze hard dichtduwt.")}</p></div></li>
      <li><b>03</b><div><h3>{t("Roulettes, pieds ou socle", "Wieltjes, poten of sokkel")}</h3><p>{t("Mobile, posée ou ancrée, selon votre terrasse.", "Verrijdbaar, vrijstaand of verankerd, afhankelijk van uw terras.")}</p></div></li>
    </ul>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap">
  <span class="label rv">{t("Matières", "Materialen")}</span><h2 class="rv" style="margin:1rem 0 2.4rem">{t("Ce qu'on touche.", "Wat u voelt.")}</h2>
  <div class="mats">
    <div class="mat rv"><figure>{img("liberty-steel", t("Cuisine Liberty tout inox", "Liberty volledig in inox"), "", True, "(max-width:980px) 50vw, 25vw")}</figure><h3>Inox 304</h3><p>{t("Finition Scotch-Brite. 316L pour le bord de mer.", "Scotch-Brite-afwerking. 316L voor aan zee.")}</p></div>
    <div class="mat rv"><figure>{img("liberty-green", t("Cuisine Liberty laquée verte", "Groen gelakte Liberty"), "", True, "(max-width:980px) 50vw, 25vw")}</figure><h3>{t("Laquage", "Lakwerk")}</h3><p>{t("Vert, anthracite, blanc ou sable.", "Groen, antraciet, wit of zand.")}</p></div>
    <div class="mat rv"><figure>{img("elba-plus", "Elba Plus", "", True, "(max-width:980px) 50vw, 25vw")}</figure><h3>{t("Habillages", "Bekleding")}</h3><p>{t("HPL, grès cérame ou Corian sur les façades.", "HPL, keramiek of Corian op de fronten.")}</p></div>
    <div class="mat rv"><figure>{img("serie-t-5", t("Détail de la Série T noire", "Detail van de zwarte Série T"), "", True, "(max-width:980px) 50vw, 25vw")}</figure><h3>Série T</h3><p>{t("Acier galvanisé thermolaqué noir, plan HPL.", "Gegalvaniseerd staal, zwart thermisch gelakt, HPL-werkblad.")}</p></div>
  </div>
</div></section>

<section style="padding-top:0"><div class="wrap split" style="align-items:start">
  <div><span class="label rv">{t("Avec FX Outdoor", "Met FX Outdoor")}</span><h2 class="rv" style="margin-top:1rem">{t("Cinq étapes.", "Vijf stappen.")}</h2></div>
  <ul class="rows rv" style="margin-top:0">
    <li><b>01</b><div><h3>{t("On écoute", "We luisteren")}</h3><p>{t("Photos de la terrasse, quelques mesures, votre budget.", "Foto's van het terras, een paar afmetingen, uw budget.")}</p></div></li>
    <li><b>02</b><div><h3>{t("On compose", "We stellen samen")}</h3><p>{t("Une cuisine en modules Lisa, avec un devis chiffré.", "Een keuken in Lisa-modules, met een offerte erbij.")}</p></div></li>
    <li><b>03</b><div><h3>{t("Lisa fabrique", "Lisa maakt")}</h3><p>{t("En Italie. La Série T, elle, part directement du stock.", "In Italië. De Série T vertrekt rechtstreeks uit voorraad.")}</p></div></li>
    <li><b>04</b><div><h3>{t("On livre et on installe", "We leveren en plaatsen")}</h3><p>{t("Partout au Benelux, nous-mêmes ou avec un installateur partenaire.", "Overal in de Benelux, zelf of met een partner-installateur.")}</p></div></li>
    <li><b>05</b><div><h3>{t("On reste là", "We blijven bereikbaar")}</h3><p>{t("Pièces, entretien, questions : même numéro, même personne.", "Onderdelen, onderhoud, vragen: hetzelfde nummer, dezelfde persoon.")}</p></div></li>
  </ul>
</div></section>
{final(t("Près de chez vous", "Bij u in de buurt"), t("Voir une Lisa en vrai.", "Een Lisa in het echt zien."), t("Nos distributeurs au Benelux, ou l'administrateur de votre région.", "Onze verdelers in de Benelux, of de verantwoordelijke van uw regio."), f'<a href="partenaires.html" class="btn btn-led">{t("Nos partenaires", "Onze verdelers")} {AR}</a><a href="contact.html" class="btn">{t("Nous appeler", "Bel ons")}</a>')}
</main>
''')

    # ---------------- PARTENAIRES ----------------
    P["partenaires.html"] = (t("Nos partenaires distributeurs Lisa Outdoor au Benelux · FX Outdoor", "Onze Lisa Outdoor-verdelers in de Benelux · FX Outdoor"),
     t("Trouvez un distributeur des cuisines d'extérieur Lisa Outdoor en Belgique, aux Pays-Bas et au Luxembourg.",
       "Vind een verdeler van Lisa Outdoor-buitenkeukens in België, Nederland en Luxemburg."), None,
f'''<main id="main">
{pagehead(t("Partenaires", "Verdelers"), t('Nos <span class="led">distributeurs.</span>', 'Onze <span class="led">verdelers.</span>'), t("Les magasins et professionnels où voir et acheter une cuisine Lisa Outdoor au Benelux.", "De winkels en vakmensen waar u een Lisa Outdoor-keuken kunt zien en kopen in de Benelux."))}
<section><div class="wrap split" style="align-items:start">
  <div>
    <h2 class="sr">{t("Liste des distributeurs", "Lijst van verdelers")}</h2>
    <div class="pfil" role="group" aria-label="{t("Filtrer par pays", "Filter per land")}"><button class="opt on" data-pf="all" aria-pressed="true">{t("Tous", "Alle")}</button><button class="opt" data-pf="BE" aria-pressed="false">{t("Belgique", "België")}</button><button class="opt" data-pf="NL" aria-pressed="false">{t("Pays-Bas", "Nederland")}</button><button class="opt" data-pf="LU" aria-pressed="false">{t("Luxembourg", "Luxemburg")}</button></div>
    <div class="plist" data-partners aria-live="polite"></div>
    <div class="pempty" hidden><h3>{t("Le réseau se monte", "Het netwerk groeit")}</h3><p data-empty></p><div class="btns" style="justify-content:center"><a href="contact.html" class="btn btn-led">{t("Nous contacter", "Contacteer ons")}</a><a href="revendeur.html" class="btn">{t("Devenir distributeur", "Word verdeler")}</a></div></div>
  </div>
  <div class="map" data-map="partners"></div>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <span class="label rv">{t("Pas de distributeur près de chez vous", "Geen verdeler in de buurt")}</span><h2 class="rv" style="margin:1rem 0 2.2rem">{t("Appelez votre région.", "Bel uw regio.")}</h2>
  <div class="rv">{people()}</div>
</div></section>
{final(t("Professionnels", "Professionals"), t("Votre magasin sur cette carte ?", "Uw zaak op deze kaart?"), t("On cherche des distributeurs Lisa Outdoor partout au Benelux.", "We zoeken Lisa Outdoor-verdelers in heel de Benelux."), f'<a href="revendeur.html" class="btn btn-led">{t("Devenir revendeur", "Word verdeler")} {AR}</a>')}
</main>
''')

    # ---------------- A PROPOS ----------------
    P["a-propos.html"] = (t("FX Outdoor · Importateur Lisa Outdoor au Benelux", "FX Outdoor · Invoerder van Lisa Outdoor in de Benelux"),
     t("FX Outdoor importe et distribue les cuisines d'extérieur Lisa Outdoor en Belgique, aux Pays-Bas et au Luxembourg.",
       "FX Outdoor voert de buitenkeukens van Lisa Outdoor in en verdeelt ze in België, Nederland en Luxemburg."), None,
f'''<main id="main">
{pagehead("FX Outdoor", t('Un importateur,<br><span class="led">une marque.</span>', 'Eén invoerder,<br><span class="led">één merk.</span>'), t("FX Outdoor importe les cuisines d'extérieur Lisa Outdoor au Benelux. Pour les particuliers et pour les professionnels.", "FX Outdoor voert de buitenkeukens van Lisa Outdoor in voor de Benelux. Voor particulieren en voor professionals."))}
<section><div class="wrap split">
  <div>
    <span class="label rv">{t("Pourquoi Lisa", "Waarom Lisa")}</span>
    <h2 class="rv" style="margin:1rem 0 1.4rem">{t("On a choisi<br>une seule marque.", "We kozen<br>voor één merk.")}</h2>
    <p class="lead rv">{t("Lisa fabrique des cuisines d'extérieur en inox depuis 2004, en Italie. Lignes nettes, inox 304, modules qu'on combine au centimètre. On voulait la proposer ici, avec un vrai service local.",
                          "Lisa maakt sinds 2004 buitenkeukens in inox, in Italië. Strakke lijnen, inox 304, modules die u tot op de centimeter combineert. Die wilden we hier aanbieden, met echte service in de buurt.")}</p>
    <ul class="rows rv">
      <li><b>BE</b><div><h3>{t("Belgique", "België")}</h3><p>{t("Wallonie avec Xavier Pierrard, Flandre avec Frédéric Sys.", "Wallonië met Xavier Pierrard, Vlaanderen met Frédéric Sys.")}</p></div></li>
      <li><b>NL</b><div><h3>{t("Pays-Bas", "Nederland")}</h3><p>{t("Suivi par Frédéric Sys.", "Opgevolgd door Frédéric Sys.")}</p></div></li>
      <li><b>LU</b><div><h3>{t("Luxembourg", "Luxemburg")}</h3><p>{t("Suivi par Xavier Pierrard.", "Opgevolgd door Xavier Pierrard.")}</p></div></li>
    </ul>
  </div>
  <div class="shot rv">{img("okinawa-mur", t("Cuisine Lisa Outdoor Okinawa contre un mur en pierre", "Lisa Outdoor Okinawa tegen een stenen muur"))}</div>
</div></section>
<section style="padding-top:0"><div class="wrap split" style="align-items:start">
  <div><span class="label rv">{t("Ce qu'on fait", "Wat we doen")}</span><h2 class="rv" style="margin-top:1rem">{t("Du conseil<br>au service après-vente.", "Van advies<br>tot dienst na verkoop.")}</h2></div>
  <ul class="rows rv" style="margin-top:0">
    <li><b>01</b><div><h3>Import</h3><p>{t("Commande chez Lisa, transport, stock : c'est pour nous.", "Bestellen bij Lisa, transport, voorraad: dat doen wij.")}</p></div></li>
    <li><b>02</b><div><h3>{t("Conseil", "Advies")}</h3><p>{t("Quelle collection pour quelle terrasse, quel barbecue, quelle finition.", "Welke collectie bij welk terras, welke barbecue, welke afwerking.")}</p></div></li>
    <li><b>03</b><div><h3>{t("Installation", "Plaatsing")}</h3><p>{t("Par nos soins ou par un installateur partenaire près de chez vous.", "Door ons of door een partner-installateur bij u in de buurt.")}</p></div></li>
    <li><b>04</b><div><h3>{t("Réseau", "Netwerk")}</h3><p>{t("On équipe et on forme les distributeurs Lisa au Benelux.", "We ondersteunen en trainen de Lisa-verdelers in de Benelux.")}</p></div></li>
  </ul>
</div></section>
<section style="padding-top:0"><div class="wrap">
  <span class="label rv">{t("Vos interlocuteurs", "Uw aanspreekpunten")}</span><h2 class="rv" style="margin:1rem 0 2.2rem">{t("Deux régions,<br>deux numéros.", "Twee regio's,<br>twee nummers.")}</h2>
  <div class="rv">{people()}</div>
</div></section>
</main>
''')

    # ---------------- REVENDEUR ----------------
    P["revendeur.html"] = (t("Devenir revendeur Lisa Outdoor au Benelux · FX Outdoor", "Verdeler worden van Lisa Outdoor in de Benelux · FX Outdoor"),
     t("Paysagistes, cuisinistes, piscinistes, magasins de jardin : devenez revendeur des cuisines d'extérieur Lisa Outdoor en Belgique, aux Pays-Bas et au Luxembourg.",
       "Tuinaannemers, keukenbouwers, zwembadbouwers, tuincentra: word verdeler van Lisa Outdoor-buitenkeukens in België, Nederland en Luxemburg."), None,
f'''<main id="main">
<section class="ph-head"><div class="wrap">
  <div class="crumb"><a href="index.html">{t("Accueil", "Home")}</a> / {t("Devenir revendeur", "Word verdeler")}</div>
  <h1>{t('Vendez <span class="led">Lisa Outdoor.</span>', 'Verkoop <span class="led">Lisa Outdoor.</span>')}</h1>
  <p class="lead" style="margin-bottom:2.4rem">{t("Paysagistes, cuisinistes, piscinistes, magasins de jardin : ajoutez la cuisine d'extérieur en inox à votre offre. L'import, c'est nous.", "Tuinaannemers, keukenbouwers, zwembadbouwers, tuincentra: voeg de inox buitenkeuken toe aan uw aanbod. Voor de invoer zorgen wij.")}</p>
  <a href="#candidature" class="btn btn-led aimant"><span>{t("Envoyer ma candidature", "Stuur mijn aanvraag")} {AR}</span></a>
</div></section>

<section><div class="wrap">
  <span class="label rv">{t("Pourquoi nous", "Waarom wij")}</span><h2 class="rv" style="margin:1rem 0 2.4rem">{t("Ce que vous y gagnez.", "Wat het u oplevert.")}</h2>
  <ul class="reasons">
    <li class="rv"><h3>{t("Un produit qui se défend", "Een product dat zichzelf verkoopt")}</h3><p>{t("Inox 304 fabriqué en Italie depuis 2004, cinq collections en modules de 45 à 120 cm. Vos clients voient la différence en touchant.", "Inox 304, gemaakt in Italië sinds 2004, vijf collecties in modules van 45 tot 120 cm. Uw klanten voelen het verschil.")}</p></li>
    <li class="rv"><h3>{t("Un importateur à côté", "Een invoerder om de hoek")}</h3><p>{t("Pas de commande à l'étranger ni de transport à organiser. On gère l'import et la livraison au Benelux.", "Geen bestellingen in het buitenland, geen transport te regelen. Wij doen de invoer en de levering in de Benelux.")}</p></li>
    <li class="rv"><h3>{t("Du stock pour les pressés", "Voorraad voor wie haast heeft")}</h3><p>{t("La Série T noire est disponible tout de suite. Les autres collections sont fabriquées à la commande.", "De zwarte Série T is meteen leverbaar. De andere collecties worden op bestelling gemaakt.")}</p></li>
    <li class="rv"><h3>{t("Des supports pour vendre", "Materiaal om te verkopen")}</h3><p>{t("Photos, échantillons de finitions, formation produit. Le détail se discute avec l'administrateur de votre région.", "Foto's, stalen van de afwerkingen, productopleiding. De details bespreekt u met de verantwoordelijke van uw regio.")}</p></li>
  </ul>
  <div class="tags rv"><span>{t("Paysagistes", "Tuinaannemers")}</span><span>{t("Cuisinistes", "Keukenbouwers")}</span><span>{t("Piscinistes", "Zwembadbouwers")}</span><span>{t("Magasins de jardin", "Tuincentra")}</span><span>{t("Architectes", "Architecten")}</span></div>
</div></section>

<section id="candidature" style="padding-top:0"><div class="wrap ctc">
  <div>
    <span class="label rv">{t("Candidature", "Aanvraag")}</span><h2 class="rv" style="margin:1rem 0 1.4rem">{t("Parlons-en.", "Laten we praten.")}</h2>
    <p class="lead rv" style="margin-bottom:1.6rem">{t("Remplissez le formulaire ou appelez directement.", "Vul het formulier in of bel ons meteen.")}</p>
    {ctc_info()}
  </div>
  {form(pro=True, msg_label=t("Votre activité : zone, clientèle, magasin", "Uw zaak: regio, klanten, winkel"))}
</div></section>
</main>
''')

    # ---------------- CONTACT ----------------
    faq = [(t("Où voir une cuisine Lisa Outdoor ?", "Waar kan ik een Lisa Outdoor-keuken zien?"), t('Chez nos distributeurs au Benelux : voir la page <a href="partenaires.html">Nos partenaires</a>. Sinon, appelez l\'administrateur de votre région.', 'Bij onze verdelers in de Benelux: zie <a href="partenaires.html">Onze verdelers</a>. Of bel de verantwoordelijke van uw regio.')),
           (t("Elles restent dehors toute l'année ?", "Mag ze het hele jaar buiten staan?"), t("Oui, elles sont faites pour ça. Pour une terrasse en bord de mer, Lisa propose une version en inox 316L.", "Ja, daar zijn ze voor gemaakt. Voor een terras aan zee is er een versie in inox 316L.")),
           (t("Quelle collection choisir ?", "Welke collectie kies ik?"), t("Elba pour des lignes très nettes, Elba Plus pour l'effet de plan suspendu, Liberty si le barbecue gaz est au centre, Okinawa pour un kamado, Série T pour du noir disponible tout de suite.", "Elba voor heel strakke lijnen, Elba Plus voor het zwevende werkblad, Liberty als de gasbarbecue centraal staat, Okinawa voor een kamado, Série T voor zwart en meteen leverbaar.")),
           (t("Quel délai de livraison ?", "Wat is de levertijd?"), t("La Série T est en stock. Les autres collections sont fabriquées à la commande en Italie : le délai exact figure sur le devis.", "De Série T is op voorraad. De andere collecties worden op bestelling gemaakt in Italië: de exacte levertijd staat op de offerte.")),
           (t("Vous installez ?", "Plaatsen jullie ook?"), t("Oui, nous-mêmes ou un installateur partenaire, selon votre région et les raccordements (gaz, eau, électricité).", "Ja, zelf of via een partner-installateur, afhankelijk van uw regio en de aansluitingen (gas, water, elektriciteit).")),
           (t("Je suis professionnel, je veux vendre Lisa.", "Ik ben professional en wil Lisa verkopen."), t('Tout est sur la page <a href="revendeur.html">Devenir revendeur</a>.', 'Alles staat op <a href="revendeur.html">Word verdeler</a>.'))]
    faqh = "".join(f"<details><summary>{q}</summary><p>{a}</p></details>" for q, a in faq)
    P["contact.html"] = (t("Contact et devis · FX Outdoor", "Contact en offerte · FX Outdoor"),
     t("Contactez FX Outdoor pour un devis de cuisine d'extérieur Lisa Outdoor, un distributeur ou un partenariat. Wallonie, Flandre, Pays-Bas, Luxembourg.",
       "Contacteer FX Outdoor voor een offerte voor een Lisa Outdoor-buitenkeuken, een verdeler of een samenwerking. Vlaanderen, Wallonië, Nederland, Luxemburg."), None,
f'''<main id="main">
{pagehead("Contact", t('Parlons de<br><span class="led">votre terrasse.</span>', 'Laten we het hebben<br><span class="led">over uw terras.</span>'), t("Devis, conseil, partenariat. Écrivez-nous ou appelez l'administrateur de votre région.", "Offerte, advies, samenwerking. Schrijf ons of bel de verantwoordelijke van uw regio."))}
<section><div class="wrap ctc">
  {ctc_info(mail=True)}
  {form()}
</div></section>
<section style="padding-top:0"><div class="wrap split" style="align-items:start">
  <div><span class="label rv">{t("Questions", "Vragen")}</span><h2 class="rv" style="margin-top:1rem">{t("Ce qu'on nous<br>demande souvent.", "Wat men ons<br>vaak vraagt.")}</h2></div>
  <div class="faq rv">{faqh}</div>
</div></section>
</main>
''')
    return P

def main():
    global L
    urls = []
    for lang in ("fr", "nl"):
        L = lang
        d = os.path.join(OUT, "nl") if lang == "nl" else OUT
        os.makedirs(d, exist_ok=True)
        for name, (title, desc, pre, body) in pages().items():
            html = head(name, title, desc, pre) + header(name) + body + foot()
            open(os.path.join(d, name), "w", encoding="utf-8").write(html)
            print("ok", lang, name, len(html))
            if lang == "fr": urls.append(name)
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for n in urls:
        p = "" if n == "index.html" else n
        for loc in (BASE + p, BASE + "nl/" + p):
            sm.append(f'  <url><loc>{loc}</loc><xhtml:link rel="alternate" hreflang="fr" href="{BASE + p}"/><xhtml:link rel="alternate" hreflang="nl" href="{BASE}nl/{p}"/></url>')
    sm.append("</urlset>")
    open(os.path.join(OUT, "sitemap.xml"), "w").write("\n".join(sm) + "\n")
    open(os.path.join(OUT, "robots.txt"), "w").write(f"User-agent: *\nDisallow: /demo-peanuts-7q2k/\nSitemap: {BASE}sitemap.xml\n")
    open(os.path.join(OUT, ".nojekyll"), "w").close()

main()
