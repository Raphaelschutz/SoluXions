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
- `app.js` : bonhomme, scènes au scroll (GSAP ScrollTrigger), galerie 3D, mode clair/sombre
- `img/` : logo, photos de chantier et images d'ambiance

## À faire avant la mise en ligne

- Remplacer les photos et le logo par les originaux en haute qualité
- Faire vérifier les légendes de la galerie
- Ajouter un formulaire de devis

`img/hero.jpg` et `img/salle.jpg` sont des images générées par IA (Higgsfield).
