# Portfolio — version classique

Cette archive contient la dernière version poussée avant la refonte actuelle.

- Référence Git : `4d60075859eb64bab0cfda3a875b0b2bce6d15db`
- Date du commit : 9 avril 2026
- Message : `feat: responsive about and studies`
- Source originale, non modifiée : `source/`
- URL de publication : `./versions/classic/` depuis la racine du site

La configuration `vite.config.ts` compile cette source dans
`public/versions/classic/` et ajoute uniquement un lien de retour vers la
version actuelle. La PWA historique n'est pas activée afin que son service
worker n'interfère pas avec le portfolio principal.

Pour reconstruire cette version depuis la racine du dépôt :

```sh
npm run build:classic
```

Les futures versions peuvent reprendre cette structure dans un dossier voisin,
par exemple `versions/experimental/`, avec leur propre configuration et URL.
