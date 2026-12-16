# Mini-site – Nom du Business

Page de vente unique (HTML + CSS + JavaScript, sans installation), créée par AI Proact Entreprise.

## Structure
```
index.html          page et balises d'aperçu (titre, description, image de partage)
css/style.css       design
js/config.js        ⭐ CONTENU : nom, WhatsApp, produits, prix, prestations, créneaux
js/i18n.js          textes FR/EN de l'interface
js/app.js           logique (ne pas modifier)
assets/images/      photos du client
assets/icons/       favicon et logo
scripts/            outils (optimiser images, vérifier, créer le zip)
```

## Mettre à jour le contenu
Tout se passe dans `js/config.js` : changer un prix, passer `available:false` pour « Épuisé », ajouter un produit en copiant un bloc `{ ... }`, mettre des jours et créneaux. Ajouter les photos dans `assets/images/` puis écrire leur chemin, ex. `"assets/images/mèche1.jpg"` (éviter accents et espaces).

## Avant de publier
```
pip install pillow
python scripts/optimiser_images.py mes-photos      # photos ≤ 200 Ko
python scripts/verifier.py                         # contrôle
```
Changer aussi le titre et les 3 balises `og:` dans `index.html` (aperçu du lien dans WhatsApp). L'image de partage est `assets/images/cover.jpg`.

## Mettre en ligne (GitHub Pages)
1. Créer un dépôt, envoyer tout le contenu du dossier (ou dézipper puis « Upload files »).
2. Settings > Pages > Branch `main`, dossier `/ (root)` > Save.
3. Lien : `https://COMPTE.github.io/DEPOT/` (1-2 minutes).
4. Tester sur téléphone : WhatsApp, commande, réservation.

## Créer un ZIP de sauvegarde
`python scripts/creer_zip.py nom-client`

## Notes
- Aucune donnée n'est collectée : les commandes et réservations arrivent par WhatsApp.
- Les polices viennent de Google Fonts ; sans connexion, des polices système prennent le relais.
