# Fleir, évolution du site existant

## Installation
1. Sauvegarder votre dépôt actuel.
2. Copier **tous les fichiers et dossiers** de cette archive à la racine du dépôt.
3. **Conserver votre dossier `public/` actuel** : il contient les logos, favicons et les vidéos `/videos/boucle-fleir.webm` et `.mp4` absents de l'archive.
4. `pnpm install` puis `pnpm dev` et tester les quatre pages.
5. Pour la version statique Cloudflare : `pnpm build` produit `out/`.

## À finaliser avant publication
- Les biographies exactes, le texte complet « Notre histoire » et les portraits n'étaient pas présents dans les fichiers transmis. Des emplacements explicites figurent dans `components/studio-content.tsx`. Remplacer ces emplacements par les textes validés, sans inventer les parcours.
- Les trois liens vidéo précis et leurs miniatures n'ont pas été transmis. Dans `components/work-gallery.tsx`, renseigner les vrais IDs YouTube dans `works` pour activer le lecteur intégré. Les boutons mènent actuellement aux portfolios généraux.

- ceci est le test n°2
  
- Vérifier les droits de diffusion et les crédits des œuvres journalistiques et télévisées.
- La page Contact réutilise exactement `CallbackForm` et l'envoi Web3Forms existants ; tester un envoi réel avant publication.
- Vérifier l'animation de morphing sur les écrans réels. Le menu ajouté avant la section peut changer son point de départ visuel.

## Éléments conservés
Animation morphing, vidéo en boucle, palette, Space Grotesk, logos défilants, formulaire et calendrier de rappel, export statique Next.js.
