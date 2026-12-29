# Fleir

Aperçu isolé. Le fichier .env.production active NEXT_PUBLIC_FLEIR_PREVIEW=1 afin de simuler les demandes sans envoyer de courriel et de désactiver l’indexation. Pour tester en développement, utiliser la même variable dans .env.local.

Avec pnpm, exécuter install, typecheck puis build. L’export statique se trouve dans out/.

Avant toute mise en ligne officielle, retirer le réglage de prévisualisation, reconstruire et contrôler les métadonnées ainsi que la réception Web3Forms. Le formulaire transmet une préférence de rappel et ne réserve pas de créneau exclusif.
