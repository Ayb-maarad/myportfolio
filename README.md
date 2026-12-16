# Portfolio d’Ayoub Maarad

Site statique en React, Vite et Three.js. Les polices et les images sont fournies localement.

- `npm ci` installe les dépendances.
- `npm run dev` démarre le site en local.
- `npm run build` génère le dossier statique `dist/`.
- `npm run preview` sert ce dossier pour vérification.

Les chemins relatifs et la navigation par ancres permettent de servir le contenu de `dist/` sous un chemin de dépôt GitHub Pages. Chaque envoi sur la branche `main` lance GitHub Actions pour compiler et publier le site sur [GitHub Pages](https://ayb-maarad.github.io/myportfolio/).

Les données sont dans `src/content.js` et les textes de présentation dans `src/main.jsx`. La commande facultative `npm run cv` utilise Google Chrome pour générer un PDF local dans `.local-cv/`. Ce dossier est exclu de Git et du site compilé.

Le fond reste en dégradé si WebGL est indisponible. Les animations respectent les préférences de réduction des mouvements.

Pour vérifier le site compilé dans Google Chrome, lancer `npm test`. Le test simule un sous-dossier GitHub Pages et vérifie aussi le mode sans WebGL.
