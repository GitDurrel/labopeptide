# LABO PEPTIDE — site React

Refonte React (Vite + React Router) de labopeptide.com, charte graphique verte.

## Lancer en local
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # génère dist/ à mettre en ligne
```

## Où modifier quoi
- `src/config.js` — nom, email, téléphone, numéro WhatsApp, lien Telegram, réseaux sociaux
- `src/data/products.json` — les 97 produits (prix, variantes, descriptions, images)
- `src/data/categories.json` — catégories
- `src/pages/content.js` — FAQ, images des pages, certificats (COA)
- `src/index.css` — couleurs (variables `--green-*` en haut du fichier)
- `public/images/` — toutes les images

## SEO
- `src/seo.js` — titres, descriptions et pages/produits proposés à Google
- `npm run build` régénère `public/sitemap.xml` et `public/robots.txt` (ou `node scripts/sitemap.mjs`)

## Fonctionnement des commandes
Pas de paiement en ligne : panier et checkout envoient la commande sur WhatsApp
(nom, adresse, produits, total). Panier, favoris et comparateur sont stockés dans le navigateur.

## Mise en ligne
Site statique (dossier `dist/`). Fichiers de redirection SPA inclus pour Netlify (`public/_redirects`)
et Vercel (`vercel.json`).

## Régénérer les données depuis WooCommerce
`scripts/build_data.py` convertit les exports de l'API WooCommerce Store en `src/data/*.json`.
