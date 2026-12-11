// Bouton « retour à la liste des jeux », en haut à gauche de chaque jeu.
// À inclure à la fin du <body> d'un jeu : <script src="/jeux/retour.js"></script>
// Il occupe un carré de 44 px à 8 px du coin : le jeu doit laisser cette place libre.
{
  const style = document.createElement('style');
  style.textContent = `
    #retour-jeux {
      position: fixed;
      left: calc(8px + env(safe-area-inset-left));
      top: calc(8px + env(safe-area-inset-top));
      z-index: 1000;
      width: 44px;
      height: 44px;
      display: grid;
      place-items: center;
      border-radius: 14px;
      background: rgba(18, 24, 38, .8);
      color: #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, .25);
    }
    #retour-jeux:hover { background: rgba(18, 24, 38, .95); }
    #retour-jeux:focus-visible { outline: 3px solid #f28c28; outline-offset: 2px; }
    #retour-jeux svg {
      width: 24px;
      height: 24px;
      fill: none;
      stroke: currentColor;
      stroke-width: 2.2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }`;
  document.head.appendChild(style);

  const a = document.createElement('a');
  a.id = 'retour-jeux';
  a.href = '/';
  a.title = 'Tous les jeux';
  a.setAttribute('aria-label', 'Revenir à la liste des jeux');
  a.innerHTML = '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/></svg>';
  document.body.appendChild(a);
}
