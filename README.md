# Clementoine

Petits jeux pour enfants. Site statique, déployé automatiquement sur Vercel à chaque push sur `main`.

## Ajouter un jeu

1. Créer un dossier `jeux/<nom-du-jeu>/` (minuscules, sans espaces ni accents).
2. Y mettre :
   - `index.html` : le jeu. Ajouter `<script src="/jeux/retour.js"></script>` juste avant `</body>` :
     il affiche le bouton de retour à la liste des jeux, en haut à gauche
     (laisser libre un carré de 52 px dans ce coin) ;
   - `miniature.svg` : l'image affichée sur l'accueil (format 4:3, ex. 400×300).
     Pour une autre image (`.png`, `.jpg`…), ajouter `"miniature": "miniature.png"` dans `jeux.json`.
3. Ajouter le jeu dans `jeux/jeux.json` :

```json
{ "dossier": "nom-du-jeu", "titre": "Titre affiché" }
```
