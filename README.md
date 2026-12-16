# Vitrine SOLID

Site statique (HTML, CSS, JavaScript), sans compilation.

- Essayer : `python3 -m http.server 5299` puis http://localhost:5299
- Contact : renseigner `CONTACT` en haut de `main.js` (e-mail SOLID actif ; pas encore de WhatsApp). Le formulaire envoie par FormSubmit (gratuit, sans compte ; toute nouvelle adresse doit être activée par le lien reçu au premier envoi).
- En ligne : https://solid-mg.github.io/Vitrine/ (GitHub Pages, branche main ; chaque push publie). Si l'adresse change, corriger og:image, og:url et canonical dans index.html.
- Images : `site-*` dans le studio Remotion (`Growth/studio/src/solid/Site.tsx`), exportées en WebP dans `img/`.
- Captures : données fictives uniquement.

## Référencement et statistiques

- Google : données structurées et balises dans `index.html`, plan du site dans `sitemap.xml` (changer `lastmod` après une modification importante). Si une question de la FAQ change, changer aussi le bloc `application/ld+json`.
- Statistiques : coller l'identifiant Umami dans `STATS.umami` (`main.js`). Événements : `clic-demo`, `formulaire-envoye`, `vente-essayee`, `ecran-vu`, `question-ouverte`, `section-lue`. Rien n'est compté en local.
