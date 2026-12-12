# Parloya 5.1.0 / 28 — préparation commerciale

- Téléchargement gratuit. Découverte : 3 heures cumulées d'utilisation au premier plan sur cette installation, hors accès payé.
- Abonnement `parloya_monthly`, plan de base `monthly` : 2,99 EUR/mois, renouvellement automatique.
- Achat non consommable `parloya_lifetime` : 6,99 EUR une fois.
- Sans publicité. Tous marchés Play où les produits sont pris en charge ; prix localisés renvoyés par Google Play.
- Aucun changement de clé d'importation ni package. La variante direct reste sans paiement ni limite.

## Configuration indispensable avant vente
Créer les deux produits et leur disponibilité dans Console. Renseigner la clé publique RSA de licence Google Play dans GitHub Secret PARLOYA_BILLING_PUBLIC_KEY (pas la clé privée ni le certificat AAB). Sans clé, les achats sont désactivés et aucun droit acheté n'est accordé. Vérifier la clé et reconstruire avant test réel. L'implémentation cliente vérifie la signature et interroge Play ; un serveur de vérification des tokens, gestion des remboursements et protection de la découverte contre réinstallation restent recommandés avant la production. Le compteur local peut être remis à zéro par effacement des données ou réinstallation. La découverte est une durée cumulée d'utilisation, pas un essai d'abonnement avec reconduction. L'accès payé dépend de la disponibilité de Google Play pour restaurer les droits. Le contrôle adulte est une confirmation déclarative, pas une preuve d'âge ; contrôler les obligations Families et les approbations parentales Google avant publication.

## Tests réels impératifs
Licence test Google Play : achat mensuel, achat à vie, annulation, paiement en attente, restauration après redémarrage/réinstallation, remboursement/révocation, changement de compte, perte de réseau, expiration des 3 heures, absence de restriction direct. Actualiser les déclarations, politique de confidentialité, conditions, fiche, accès examinateur. Ne pas publier tant que ces tests ne sont pas validés. 

## Garde-fou de livraison
Le build release exige désormais une clé de licence RSA valide (2048 bits minimum) distincte de la signature d'importation. Le contrôle final du bundle vérifie la permission Billing et la présence de la clé attendue dans le DEX, sans l'afficher. Une compilation signée réalisée sans ce contrôle ne constitue pas un livrable commercial prêt à publier.
