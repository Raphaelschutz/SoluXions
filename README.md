# SoluXions

Refonte du site de Sols SoluXions SA, revêtements de sol en résine (Cornaux, Suisse).

## Lancer le site

Aucune installation. Depuis le dossier :

```
python3 -m http.server 8000
```

Puis ouvrir http://localhost:8000. Un double-clic sur `index.html` marche aussi, mais sans l'effet liquide de l'accueil.

## Fichiers

- `index.html` : textes, structure et styles
- `app.js` : bonhomme, scènes au scroll (GSAP ScrollTrigger), galerie 3D
- `revetements/` : une fiche par revêtement. Les textes se modifient dans `outils/fiches.py`, puis `python3 outils/fiches.py`. Les adresses sont les mêmes que sur l'ancien site.
- `bonhomme.js` : le bonhomme des fiches
- `img/` : logo, photos de chantier et images d'ambiance

## À faire avant la mise en ligne

- Remplacer les photos et le logo par les originaux en haute qualité
- Faire vérifier les légendes de la galerie
- Formulaire de devis : renseigner `FORM_URL` dans `app.js` (webhook n8n, Formspree...). Tant qu'elle est vide, le site prépare un e-mail que le visiteur envoie lui-même.

## Plan

`img/plan-clair.jpg` est dessiné à partir des données OpenStreetMap (licence ODbL). Garder la mention « © OpenStreetMap » sur la page.
