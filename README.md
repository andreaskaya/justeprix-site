# JustePrix — Site web des vrais prix en RDC

**Site web statique** (HTML/CSS/JS uniquement — aucun serveur, aucune application) qui affiche les prix des aliments, produits et services en République Démocratique du Congo. **Lieu par défaut : Kinshasa.**

> **Règle d'or : aucun prix n'est jamais inventé.** Chaque résultat est soit « Prix trouvé » (source datée), soit « Estimation » (hypothèses affichées), soit « **Prix non disponible** ». Mention « Ancien » dès que la donnée a plus de **30 jours**.

## Pourquoi un site statique ?

Ce dépôt est la version **site web** de Juste Prix : pas de backend Node.js, pas de base de données, pas de compte à payer. Il s'héberge **gratuitement** sur GitHub Pages, Netlify ou tout autre hébergeur statique.

## Fonctions

- **Recherche de prix** : article + quantité + unité (kg, litre, sac 25/50 kg, gobelet, sakombi, tas…) + lieu
- Résultat **min / médian / max en CDF**, et en **USD** si le taux Banque Centrale du Congo est configuré (avec sa date)
- Mention « Ancien » au-delà de 30 jours ; badge **EXEMPLE** pour les données fictives de démonstration
- **Contributions de prix** par les visiteurs (stockées dans leur navigateur, badge « Contribution », jamais mélangées aux sources officielles)
- **Liste de courses** avec total estimé
- Interface en **français et lingala**
- Unités sans équivalence officielle (gobelet, sakombi, tas) : **jamais converties** — le site le dit au lieu d'inventer un facteur

## Héberger gratuitement (GitHub Pages)

1. Sur GitHub : dépôt `justeprix-site` → **Settings → Pages**
2. Source : **Deploy from a branch** → branche `main`, dossier `/ (root)`
3. Le site est en ligne sur `https://andreaskaya.github.io/justeprix-site/`

Ou simplement ouvrir `index.html` dans un navigateur : le site fonctionne aussi en local, sans installation.

## Ajouter de vrais prix

Les entrées de `data/prices.js` sont des **EXEMPLES fictifs** pour tester l'interface. Pour de vrais prix :

1. Récupérer les données **PAM/WFP — prix alimentaires RDC** sur [HDX](https://data.humdata.org/dataset/wfp-food-prices-for-democratic-republic-of-the-congo) (CC BY-IGO) ou noter les prix des commerçants locaux
2. Ajouter chaque prix dans `data/prices.js` avec sa **source et sa date** — jamais sans source
3. Mettre à jour le taux USD→CDF depuis la [Banque Centrale du Congo](https://www.bcc.cd/marche-des-changes/cours-de-change) (valeur + date)

Si aucune source fiable n'existe pour un article : le site affiche honnêtement « **Prix non disponible** ».

## Plans commerçants (information)

Le site affiche la grille des plans commerçants de l'écosystème Juste Prix (Basique gratuit ; Économique 2,2 USD ; Premium 7,5 USD ; VIP 20 USD — Mobile Money uniquement). La souscription complète se fait dans l'application Juste Prix (`justeprix`).

## Structure

```
justeprix-site/
├── index.html      # page unique du site
├── style.css
├── app.js          # recherche, conversions, contributions, liste de courses
├── i18n.js         # français / lingala
└── data/prices.js  # données EXEMPLE + taux BCC (à mettre à jour)
```

## Licence

MIT. Données PAM/WFP : CC BY-IGO (mention de la source obligatoire, affichée dans chaque résultat).
