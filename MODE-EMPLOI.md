# Mode d'emploi du site FX Outdoor

Le site existe en deux langues :
- le français, à la racine (`index.html`, `collection.html`, etc.) ;
- le néerlandais, dans le dossier `nl/`, avec les mêmes noms de pages.

Toutes les modifications se font sur GitHub, dans le dépôt `pierrard117/fx-outdoor` :
1. Ouvrez le fichier à modifier.
2. Cliquez sur le crayon (« Edit »).
3. Faites la modification.
4. Cliquez sur « Commit changes ».

Le site en ligne se met à jour depuis la branche `gh-pages`. Une modification faite sur `main` n'apparaît en ligne que quand elle est aussi envoyée sur `gh-pages` : demandez-le simplement à Claude.

---

## 1. Ajouter un partenaire distributeur

Fichier : `js/data.js`, partie `PARTNERS`, vers le milieu du fichier.

Copiez ce bloc entre les crochets `[` et `]` :

```js
const PARTNERS = [
  { nom: "Jardins Dupont", ville: "Namur", pays: "BE", region: "wal",
    type: { fr: "Paysagiste", nl: "Tuinaannemer" },
    adresse: "Rue de l'Exemple 1, 5000 Namur", tel: "+32 81 00 00 00",
    site: "https://exemple.be", lat: 50.467, lon: 4.867 },
];
```

- **pays** : `"BE"`, `"NL"` ou `"LU"`. C'est ce code qui sert au filtre par pays.
- **lat / lon** : les coordonnées GPS, qui placent le point bleu sur la carte. Pour les trouver, faites un clic droit sur l'adresse dans Google Maps et cliquez sur les chiffres pour les copier : le premier est `lat`, le second `lon`.
- **Plusieurs partenaires** : mettez une virgule après chaque bloc `}`.
- **Champs facultatifs** : `adresse`, `tel` et `site`. Supprimez la ligne entière si vous n'avez pas l'information.

Le partenaire apparaît dans les deux langues, sur la liste et sur la carte. Tant que la liste est vide, la page affiche « Le réseau se monte ».

## 2. Changer ou ajouter une photo

Les photos se trouvent dans `assets/img/`. Chaque photo existe en deux tailles : `nom-800.webp` et `nom-1600.webp`.

1. Préparez votre photo en deux versions WebP :
   - une de 800 px de large ;
   - une de 1600 px de large.

   Le site gratuit https://squoosh.app le fait très bien.
2. Nommez-les par exemple `elba-jardin-800.webp` et `elba-jardin-1600.webp`, puis ajoutez-les dans `assets/img/` (bouton « Add file » → « Upload files »).
3. Pour qu'elle apparaisse dans une collection et dans la galerie, ajoutez son nom **sans** `-800.webp` dans `js/data.js`, ligne `photos:` de la collection :
   ```js
   photos: ["elba", "elba-plancha", "elba-jardin"],
   ```
   La première photo de la liste sert de photo principale de la collection.

Pour remplacer une photo existante, envoyez simplement deux fichiers qui portent exactement le même nom.

## 3. Modifier un texte

- **Textes des collections** (descriptions, caractéristiques) : `js/data.js`. Chaque texte s'écrit `{ fr: "…", nl: "…" }`. Changez les deux langues.
- **Textes des pages** (titres, paragraphes, FAQ) : `tools/build.py`. Chaque texte s'écrit `t("français", "nederlands")`.

  Une fois le fichier modifié, il faut régénérer les pages en lançant `python3 tools/build.py`. Le plus simple est de demander à Claude : « change tel texte et mets le site à jour ».

  Pour une petite correction urgente, vous pouvez aussi modifier directement le fichier `.html` concerné, à la racine pour le français et dans `nl/` pour le néerlandais. Attention : ce changement sera effacé à la prochaine régénération s'il n'est pas aussi fait dans `tools/build.py`.

- **Numéros de téléphone et e-mail** : en haut de `tools/build.py` (`TEL1`, `TEL2`, `MAIL`). Pour l'e-mail, changez aussi la ligne `FORM_ENDPOINT` dans `js/app.js`.

## 4. Après une modification

Les téléphones gardent parfois l'ancienne version en mémoire. Pour forcer la mise à jour, augmentez le chiffre `V = "6"` en haut de `tools/build.py` (par exemple `"7"`), puis régénérez les pages.

## 5. Le formulaire

Les demandes partent vers info@fxoutdoor.be par le service gratuit FormSubmit.
- **Activation** : le tout premier envoi déclenche un mail d'activation. Il faut cliquer sur le lien qu'il contient.
- **Langue** : chaque demande indique la langue du visiteur (FR ou NL) dans le sujet.

## 6. Le jour où fxoutdoor.be pointe vers le site

Dans `tools/build.py`, remplacez la ligne :

```
BASE = "https://pierrard117.github.io/fx-outdoor/"
```

par :

```
BASE = "https://fxoutdoor.be/"
```

Régénérez ensuite les pages. Cette adresse sert au référencement Google : `sitemap.xml`, les liens « canonical » et les aperçus de partage.

## 7. Réglages des animations

- **Couleur LED** : `--led` en haut de `css/site.css`.
- **Vitesse des transitions entre pages** : `--t-page` en haut de `css/site.css`. Il y a aussi un délai de `240` ms dans `js/app.js`.
- **Inclinaison des cartes 3D** (page Collections) : `MAX = 9` dans `js/app.js`.
- **Bouton aimanté** (page Revendeur) : `ZONE` et `FORCE` dans `js/app.js`.
- **Diaporama de l'accueil** : `6000` (6 secondes) dans `js/app.js`.
