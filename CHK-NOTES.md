## 16 décembre 2026 — validation 5.1.3 / 31

CI 49789082609 réussie (commit 6baac9555fcef71e9e0502088798f4d2c73f5da8). 72 tests web, 14 tests Play et parcours Android 16 preview et signé. AAB signé vérifié dans CHK Documents/Parloya-5.1.3.aab, 149662871 octets, SHA-256 ad445385a60a9b17c70fb02f9d034bbdf70343d740fddfc57814903f7ba44568. Ne pas reprendre le code 30. Import explorateur non confirmé, sélecteur indisponible en arrière-plan, dernier code observé 29. Restent transactions de licence, expiration sur appareil, textes publics et diffusion.

## 16 décembre 2026 — Parloya Play 5.1.3 / 31 · Sync 30 Numérique

Branche work/parloya-play, package com.sync30.parloya, signature inchangée. Ne pas importer le code 30, encore à 3 h. Essai local de 24 h continues dès le premier lancement, fermé compris. Migration du compteur v1 en déduisant le temps déjà utilisé, sans rouvrir les essais épuisés. Les achats confirmés et la restauration restent prioritaires. Un recul d'horloge de plus d'une minute met fin à l'essai. Effacer les données peut le réinitialiser. Statut et entrée d'achat sur l'accueil. Dernier code Play observé 29. Vérifier CI, migration, achats de test et textes publics avant diffusion. Aucune soumission réalisée à ce stade.

## 16 décembre 2026 — Parloya 5.1.2/code 30 intégralement validée (12 h 25 Paris)

- **FAIT / TESTÉ** : CI [49783122096](https://github.com/Chasmet/Application-anglais-/actions/runs/49783122096), commit `1e1a14ee4893febd54152644bcccc8523262cff6`, quatre jobs sur quatre réussis : verify, graphics, Android 16 pages 16 Ko (APK preview), Play signé sur Android 16 Google Play user non-débogable (pages 4 Ko). Artefacts Play validés `16991464092`, preuves `16991669177`, preuves preview `16991068433`. ZIP et checksums vérifiés localement. AAB `Parloya-5.1.2.aab` 149661225 octets, SHA-256 `25379be4575e41ff60f83da08622058ee1f7f158729f0adabe5cea1d661ba166`, package `com.sync30.parloya`, versionName 5.1.2, versionCode 30, targetSdk 36, PAGE_ALIGNMENT_16K ; certificat d'upload SHA-256 confirmé par keytool `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`. Bibliothèque projet : `libfile_a0d7430de6b881919ca514cd12183d99` (fichier AAB vérifié). Import Drive refusé par limite 100 Mo, donc pas de copie Drive.
- **TEST SIGNÉ** : six langues, exercice espagnol, retour Android, réglages Play, espace adulte et restauration visible, code invalide bien refusé, accès de vérification valide uniquement pendant la session, remise à zéro sur nouveau processus. Pas de socket de débogage WebView, run-as refusé et permission d'installation externe absente. Aucun achat Google Play réel ni expiration réelle des 3 h testé ; aucun débit déclenché. Ne jamais présenter ces tests comme une preuve de paiement/versement.
- **CONSOLE** : ancienne production toujours active, aucun changement non publié. Ouverture de l'explorateur `bundle-explorer-selector` dans CHK Local 3 ; lecture de liste incomplète (Android connecté mais application en arrière-plan). Confirmer versionCode maximal avant toute importation. AAB non importé, aucune nouvelle soumission ni publication. Profil de paiement : l'alerte urgente existe encore, ancien historique du 6/12 mentionnait mode de versement non valide et informations fiscales Irlande manquantes, aucune preuve de résolution ni cause actuelle vérifiée ; aucun changement bancaire/fiscal. Compte Organisation confirmé.
- **RESTANT** : remettre CHK au premier plan sur Web, vérifier versionCode maximal, importer AAB 30 sur piste interne si libre, tester par compte autorisé les deux achats, annulation et restauration, vérifier alerte marchand exacte puis décider de la production. Ne pas toucher au package personnel. Les tarifs France précédemment vérifiés restent 2,99 €/mois et 6,99 € à vie.

## 16 décembre 2026 — contrôle Console France + erreur d'accès examinateur (12 h 12 Paris)

- **CONSOLE vérifiée en direct** : produit `parloya_monthly`, plan `monthly` actif, récurrent mensuel automatique, 175 pays/régions, France EUR 2,99 et TVA 20 % affichée. Produit `parloya_lifetime`, option `lifetime` Buy active (backwards compatible), 174 pays/régions, France EUR 6,99, 20 % TVA et Available. Aucun changement de prix / plan / pays. Tableau de bord application : production 100 %, aucune modification non publiée, mise à jour publiée. Le plus haut versionCode dans l'explorateur reste à relire avant import.
- **ALERTE compte de paiement** : tableau de bord Play affiche « There's an urgent issue with your payments account that requires your attention ». Le détail n'a pas été obtenu malgré lecture/tentative d'ouverture ; recherche ciblée des mails récents Google sans notification explicative retrouvée. Centre de paiements Google ouvert en lecture seule, sans modification ni vérification forcée. Ne pas déduire une suspension, un refus d'achat ou une demande d'identité sans lire le détail. Identifier le profil marchand exact via Play Console, résoudre le cas échéant sans recréer de profil ni modifier les données financières.
- **TESTÉ** : CI [49781074587](https://github.com/Chasmet/Application-anglais-/actions/runs/49781074587), commit `d324ecab18907faacdce064b2d0c8ffdca003f2d`. Verify, graphics, Android 16 pages 16 Ko réussis ; AAB statique conforme même SHA CI `0b19d8ef3f85d902d9e0b7f669dbdb707433f2aeece610faa083f73c586e331f`. Parcours signé passe les Réglages, dialogue adulte, retour accueil et ouverture d'Accès de vérification. Il échoue à attendre le libellé « Invalid access code » après saisie du code négatif. ZIP preuves `16993061692` téléchargé et examiné : XML final redigé montre le dialogue protégé toujours ouvert, champ masqué, bouton Unlock, texte d'instruction, mais pas le message d'erreur. Pas de preuve de refus explicite ni de validation du code positif. Aucune capture du dialogue sensible conservée.
- **CORRECTION fonctionnelle** : commit `1e1a14ee4893febd54152644bcccc8523262cff6`. Le message de code incorrect devient un TextView explicite dans le dialogue protégé, visible et annoncé aux lecteurs d'écran. Vérification du code, caractère masqué, session et Billing inchangés. Nouveau workflow [49783122096](https://github.com/Chasmet/Application-anglais-/actions/runs/49783122096) lancé, code30 non importé. Aucun binaire validé émis à ce stade.
- **RESTANT** : validation CI intégrale, contrôle d'AAB et code Play, test interne, vérification achats/annulation/restauration dans le compte testeur de licence sans débit réel, conformité et problème de profil marchand avant nouvelle publication. Maintenir production 5.1.1 en attendant. Note téléphone indisponible ; pas de doublon créé.

---

## 16 décembre 2026 — validation réelle du bouton Paiements (12 h 01 Paris)

- **TESTÉ sur APK signée** : CI [49779076434](https://github.com/Chasmet/Application-anglais-/actions/runs/49779076434), commit `f8cc7b7ec57107363d8ad5909f69adb5769a3805`. Verify 70/70, graphics, Android 16 pages 16 Ko réussis. AAB construit + vérifications statiques réussies, même SHA-256 CI `0b19d8ef3f85d902d9e0b7f669dbdb707433f2aeece610faa083f73c586e331f`. Le parcours signé confirme désormais **Réglages → Espace adulte · Formules et restauration → dialogue natif avec Je suis adulte et Restaurer → Retour aux réglages**. Preuve ZIP `16990901023`, capture `play-smoke-05b-espace-adulte-depuis-reglages.png` inspectée.
- **ÉCHEC restant du smoke** : ensuite, après Retour Android depuis Réglages, ligne 357 attend « Apprendre l’espagnol » ; capture `play-smoke-failure.png` montre réellement l'accueil, cartes Anglais / Espagnol. L'arbre UIAutomator expose le titre, Je veux apprendre, et la zone Choisir une langue sans les libellés accessibles individuels des cartes. Aucun test de code reviewer ni transaction réelle atteint. Artefact AAB validé non conservé.
- **CORRECTION** : commit `d324ecab18907faacdce064b2d0c8ffdca003f2d` modifie seulement le smoke : après Retour des réglages, vérification de l'écran d'accueil sur plusieurs repères OCR visibles et distincts, pas d'acceptation d'un écran quelconque ; complément OCR de l'intitulé complet du bouton review pendant le défilement, uniquement avant dialogue protégé. Tests locaux sur preuves réelles : accueil positif, réglages/cours/dialogue natif négatifs ; syntaxe Python valide. Les assertions reviewer et sécurité restent en place. CI [49781074587](https://github.com/Chasmet/Application-anglais-/actions/runs/49781074587) lancée.
- **CONSOLE relue** : `parloya_lifetime` une option d'achat active et `parloya_monthly` un base plan actif. Détail abonnement atteint, mais reste partiellement chargé ; ne pas créer de doublons et ne pas modifier le prix. Pas d'achat ni de nouvel import. Note téléphone non modifiée : connecteur Notes répond hors ligne lorsque CHK est en arrière-plan.
- **RESTANT** : preuve CI signée complète, téléchargement/vérification binaire, control du plus haut code Play, import piste interne, tests Billing avec méthode de paiement de test, accès examinateur et déclarations. Production 5.1.1/code29 demeure inchangée.

---

## 16 décembre 2026 — reprise test signé des paiements (11 h 54 Paris)

- **FAIT** : CI [49776605262](https://github.com/Chasmet/Application-anglais-/actions/runs/49776605262), commit `8928af2bc7f0936f67688317a19d543e044c4987` : verify, graphics, android_validation réussis ; play a construit et contrôlé statiquement AAB 5.1.2/code30 (149660763 octets, SHA-256 CI `0b19d8ef3f85d902d9e0b7f669dbdb707433f2aeece610faa083f73c586e331f`), certificat d'upload conforme et clé publique Billing présente. Le test signé s'arrête sur le contrôle Espace adulte depuis Réglages, donc aucun artefact binaire validé.
- **PREUVE** : ZIP des preuves `16989105546` téléchargé, captures réelles inspectées. `play-smoke-05-reglages-release.png` montre explicitement version 5.1.2, section Paiements et abonnement, bouton Espace adulte / Formules et restauration visible. Le test défile jusqu'au bas sans le trouver dans UIAutomator. Cela établit un décalage entre l'écran et la détection, pas l'ouverture effective du dialogue.
- **CORRECTION** : commit `f8cc7b7ec57107363d8ad5909f69adb5769a3805`, smoke uniquement. Recherche UIAutomator puis OCR de l'intitulé complet avec coordonnées issues de la capture (pas de clic aveugle), refus des correspondances ambiguës ; attend toujours le dialogue natif « Je suis adulte » et « Restaurer ». Aucun assouplissement de la sécurité, aucune modification du code d'achat, de package, de signature ou de prix. Syntaxe Python et OCR testés sur les captures (positive et négatives).
- **NOUVELLE CI** : [49779076434](https://github.com/Chasmet/Application-anglais-/actions/runs/49779076434), verify 70/70 tests Node et graphics réussis, validation Android 16/16 Ko en cours à ce point de reprise. Aucun achat ni import.
- **CONSOLE** : lecture live One-time products confirme `parloya_lifetime` avec une option active. La page Subscriptions reste en chargement lorsque CHK Browser est en arrière-plan, prix et plan non relus durant cette reprise. Ne rien recréer. Modèle inchangé : 3 h de découverte, 2,99 €/mois et 6,99 € à vie en France.
- **RESTANT** : attendre le résultat de la CI ; obtenir le bundle validé, contrôler puis importer sur piste interne ; tests de licence sur appareil sans débit réel, déclaration accès examinateur et contrôle de conformité avant production. Pas de nouvelle publication. Note CHK téléphone non actualisée : connecteur Notes en timeout ; reprise documentée ici.

---

## 16 décembre 2026 — Parloya publiée, accès Paiements dans Réglages

- **FAIT** : Play Console production Active, version 5.1.1/code29, 178 pays/régions. Abonnement mensuel et achat à vie présents dans Console, chacun avec une option active. Le tarif prévu reste 2,99 €/mois et 6,99 € à vie en France, trois heures cumulées gratuites. Disponibilité effective des offres et affichage des prix du compte de licence non encore testés.
- **Constat appareil** : captures et vidéo de l’éditeur (version 5.1.1) montrent l’absence de Paiements dans Réglages. Le code de la branche Play exposait déjà AndroidCommerce.openOffers() depuis le bas de l’accueil principal, pas dans settings.html. Cela ne démontre pas à lui seul l’absence de Billing dans l’APK publiée.
- **Correction** : section Paiements et abonnement placée au début des Réglages, masquée en web/direct ; le bouton ouvre exactement la boîte native Espace adulte avec paiement et restauration. Aucun prix affiché avant cette porte adulte, aucune transaction déclenchée directement, aucun changement de package, de signature, de tarifs ni de données. Diagnostic visible si le bridge Play est absent ou échoue. La version candidate reste 5.1.2/code30 (vérifier le plus haut code Play avant import).
- **TESTÉ localement** : 5 tests ciblés Node réussis sur le vrai script intégré (masquage web/direct, disponibilité Play, appel du bridge, bridge manquant, erreur de bridge) et syntaxe Python du smoke vérifiée. Le smoke signé contient désormais une assertion du bouton depuis Réglages, ouverture du dialogue adulte et présence de Restaurer, sans achat.
- **RESTANT/BLOQUÉ** : CI complète et parcours signé, déjà en échec avant cette correction. AAB validé, piste interne et achats/rétablissement via Google Play avec testeur de licence, vérification du délai découverte sur appareil et publication de mise à jour après validation. Aucun achat ni nouvel AAB importé pendant cette correction.
 
---

## Audit de clôture du 12 décembre 2026 — validation commerciale INCOMPLÈTE

**Code audité : `2828e38c7722b8b104c98ab0016c21c9a322ef98`.** Ce bloc documentaire ne change ni le code ni les binaires. Rapport complet demandé en PDF et résumé de reprise préparés.

### FAIT / TESTÉ

- CI finale [49006954860](https://github.com/Chasmet/Application-anglais-/actions/runs/49006954860) : `graphics`, `verify` et `android_validation` réussis ; `play` en échec.
- **80 cas unitaires distincts réussis** : 65 Node + 5 PurchaseAccessState + 4 TrialClock + 2 ReviewAccess + 4 UpdatePolicy direct. Ne pas compter deux fois les tests direct répétés dans le job signé.
- Lint : 0 erreur, 8 avertissements. La preview 5.1.2-preview/code30 a été exercée sur Android 16/API36 x86_64, pages mémoire 16 Ko ; six couples de langues, 11 modules rendus, JNI ONNX 1.22 chargé, un extrait wolof joué, sentinelle localStorage conservée après rechargement. Ce n'est pas une validation complète des 30 couples, des 481 sons ou de migration depuis une version publiée.
- Version Play 5.1.2/code30 compilée et vérifiée statiquement : package `com.sync30.parloya`, non débogable, certificat d'upload attendu, alignement, clé publique Billing présente, mise à jour APK externe absente. La fin du parcours signé n'a pas été validée.
- AAB produit pendant le job : 149660294 octets ; SHA-256 rapporté par CI `8094f79d6bcb71af705bf38259a5e0e547183a05c2040d4a665b333ba8f484d0`. Aucun artefact binaire validé `Parloya-5.1.2-code30-Play` publié par ce run : l'étape d'envoi était après la barrière ayant échoué.
- Preuves récupérées et re-hachées : preview `16630448137`, SHA-256 `7f8711a37e0815036a1c560c3b02241c8976e7101a0669f02ac5c34c5e3f75c6` ; signé `16631112063`, SHA-256 `fcb2245cb232582cfe656eb335b08932abf38fd8b754b48e8300d356f623bf1b`.
- Pages publiques Parloya : dépôt `Chasmet/sync30`, commit `a9134705906fc43fc501d528c63e4ce8b95b66cc`, déploiement `dep-dceokpd9el5s73becc8g` LIVE. Deux URL HTTP 200 relues après publication : [confidentialité](https://sync30.onrender.com/numerique/parloya/confidentialite.html), [conditions](https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html).

### BLOQUÉ / NON DÉMONTRÉ

- Échec actuel du smoke signé : `scripts/smoke-play-release.py:282`, `wait_text('Apprendre l’espagnol')`, après le second Retour depuis le parcours cours/exercice, **AVANT Réglages**. L'accueil est visible sur la capture, mais XML = 6 conteneurs natifs/WebView sans libellés HTML. Distinguer affichage visible et arbre d'accessibilité. Cause profonde non établie.
- Le run précédent `49005013695` (415e0d9) avait atteint Réglages puis échoué au retour. Ne pas attribuer cet emplacement au dernier run.
- Environnement signé en échec : Android 16 image Google Play `user`, `ro.debuggable=0`, pages 4 Ko, WebView 133.0.6943.137.
- Le dernier run n'a pas exercé l'accès reviewer (code incorrect/correct/réinitialisation de session), le retour Réglages ni les contrôles finaux DevTools/run-as. La rotation du secret GitHub `PARLOYA_REVIEW_ACCESS_CODE` est confirmée, mais pas le parcours complet.
- App access / Sign in details : formulaire préparé avec instructions anglaises adaptées à 5.1.2+, code privé saisi, username vide. Des actions Add/Save ont été envoyées ; la lecture finale reste ambiguë (contrôles désactivés et fenêtre résiduelle). **Sauvegarde persistante non confirmée** : relire avant de recommencer ou de déclarer ce point fait. Ne jamais copier le code dans des notes publiques.
- Aucun achat Google Play réel/de test, annulation, restauration, remboursement, expiration réelle des 3 heures ni essai sur téléphone physique effectué dans cette intervention.
- Console relue : piste interne ACTIVE, dernier release **5.1.1 (29) - Parloya Billing**. Le dernier état documenté de production est un brouillon29, non soumis ; production non réouverte lors de cet audit. Version30 ni importée ni soumise. Ne pas annoncer publication publique.

### MÉTHODE À CONSERVER / RESTANT

1. Reproduire sur la même image signée la séquence accueil > espagnol > cours > exercice > Retour > Retour. Capturer à chaque transition activité, écran et arbre, comparer observateur persistant et dumps UIAutomation séparés. Corriger la cause observée ; conserver les assertions et le mode release non débogable.
2. Relancer la validation complète du code corrigé et ne promouvoir que l'AAB exact d'un run approuvé avec preuves. Recontrôler le versionCode disponible au moment de l'import.
3. Vérifier offre `parloya_monthly`/plan `monthly` (2,99 €/mois) et `parloya_lifetime`/option `lifetime` (6,99 €), disponibilité par pays et prix localisés. Téléchargement Free + découverte locale de 3 h cumulées au premier plan ; aucune souscription automatique à la fin.
4. Valider l'accès gratuit permanent pour les examinateurs, relire la déclaration sauvegardée. App access restreint malgré absence de compte.
5. Installer via Play interne avec testeur de licence et moyen de paiement de test confirmé. Tester PURCHASED/PENDING/refus, acquittement, redémarrage, restauration, renouvellement, résiliation, expiration et remboursement/révocation.
6. Éviter les doubles achats mensuel/à vie ; l'achat à vie ne prouve pas l'annulation automatique d'un abonnement existant. Définir et tester ce parcours.
7. Réexaminer Data safety à partir des flux exacts de Billing 8.3.0 et de l'application ; absence de backend ou d'analytics applicatifs ne suffit pas à conclure « aucune donnée ». Actualiser IARC achats intégrés et obligations Families pour la cible incluant des enfants.
8. Protéger signature, données et variante personnelle `com.chasmet.quizanglais`. Pas de désinstallation non sauvegardée ni d'APK upload-key posée sur une installation signée Play. Les mises à jour de la variante Play restent via Play.

Livrables : `Parloya_Rapport_Complet_Paiements_Google_Play_2026-12-12.pdf`, `Parloya_Resume_Nouveau_Chat_2026-12-12.pdf`, `Parloya_Reprise_Nouveau_Chat_2026-12-12.txt`. Ils détaillent les faits, limites et procédures réutilisables. Ils ne constituent pas une attestation de publication ou de paiement fonctionnel.

---

## Reprise du 12 décembre 2026 — retour Réglages, droits Billing et pages publiques

- Base testée : `415e0d99619fd1642f3f5a15e0e7bd652fb7770c`. CI [49005013695](https://github.com/Chasmet/Application-anglais-/actions/runs/49005013695) : verify, graphics et android_validation réussis. APK signé compilé et contrôlé statiquement, mais parcours signé arrêté après Retour depuis Réglages : accueil visible sur capture, arbre d'accessibilité sans contrôles. Aucun AAB de ce run déclaré validé ni importé dans Play Console.
- Correction : Réglages revient explicitement vers index.html, comme sa flèche d'accueil, au lieu de réutiliser l'entrée historique WebView. Conserver toutes les assertions du smoke signé et les contrôles de sécurité.
- Correction commerciale : une erreur de requête Google Play ne doit pas signifier « aucun achat ». Conserver en mémoire le dernier résultat réussi de chaque type INAPP/SUBS. Une réponse complète réussie ne remplace que son type ; les deux droits sont agrégés. Une réussite vide retire le droit du type concerné. Achat PENDING, signature invalide, résultat inconnu et erreur n'accordent aucun nouveau droit.
- Les contrôles PURCHASED/signature/acquittement restent inchangés. onPurchasesUpdated relance toujours une requête complète. Un acquittement réussi peut relancer une vérification même si une requête plus récente a changé la génération ; aucun droit n'est accordé directement par ce callback.
- Cinq tests JUnit ajoutés pour les erreurs, le résultat partiel INAPP/SUBS, le lancement froid, la révocation par réponse vide et les paiements en attente. Relance CI requise ; pas de Java/JUnit local disponible. Aucun test de transaction Google Play réelle effectué.
- Limite : droits confirmés conservés uniquement en mémoire jusqu'à une nouvelle réponse réussie ou fin du processus. Au redémarrage, nouvelle confirmation Google Play nécessaire. La fin réelle des trois heures n'a pas été exercée sur l'APK signé.
- Pages publiques effectivement mises à jour : dépôt `Chasmet/sync30`, commit `a9134705906fc43fc501d528c63e4ce8b95b66cc`, déploiement Render `dep-dceokpd9el5s73becc8g` LIVE le 12/12/2026. Vérification HTTP 200 fraîche des deux pages, date 12 décembre, découverte cumulée de trois heures, abonnement mensuel/achat à vie/restauration et traitement Billing présents. Formulation distribution/achats corrigée aussi dans les sources de ce dépôt.
- Secret d'accès examinateur `PARLOYA_REVIEW_ACCESS_CODE` présent dans GitHub Secrets ; ne jamais recopier sa valeur dans les notes, le dépôt, les captures ou les rapports. Formulaire d'accès Play Console rempli dans l'interface mais pas encore enregistré/vérifié. Conserver l'état « à finaliser » jusqu'à relecture après sauvegarde.
- Play Console : dernière piste interne connue 5.1.1/code29 ; production29 en brouillon. Candidat toujours 5.1.2/code30, package `com.sync30.parloya`, certificat d'upload inchangé. Pas de soumission publique effectuée.
- Restant avant production : succès du nouveau CI et téléchargement/contrôle de l'AAB ; import du candidat sur piste interne ; accès examinateur enregistré et vérifié ; IARC achats numériques ; qualification précise des flux Billing pour Sécurité des données ; achats/restauration/annulation/remboursement via testeur de licence, contrôle Families de l'écran commercial.

# 12 décembre 2026 — reprise du candidat 5.1.2 / 30

**FAIT** : les documents du projet et les notes historiques ont été consultés. Le run `49001976455` échoue uniquement dans le job release `150722037820` : après deux retours Android, la capture montre bien l’accueil et son engrenage, mais le XML UIAutomator omet les liens de l’en-tête. Les trois jobs verify, graphics et android_validation étaient réussis. L’erreur `Release screen missing: Réglages` n’est donc pas la preuve d’un bouton absent à l’écran.

**CORRECTION** : le contrôle `settingsLink` devient un bouton HTML nommé « Réglages », de même aspect, qui ouvre toujours `settings.html`. Le test conserve sa recherche par nom et les contrôles de signature, d’absence d’installateur externe et de débogage.

**ACCÈS EXAMINATEUR** : la valeur du code précédent n’est pas récupérable dans les documents ou notes disponibles et n’a pas de sauvegarde documentée. Le candidat 30 n’ayant pas encore été importé selon le dernier état consigné, nouveau code aléatoire 128 bits, uniquement empreinte SHA-256 dans les sources. Secret CI dédié `PARLOYA_REVIEW_ACCESS_CODE`, distinct de la signature et de la licence Billing ; sa valeur ne doit jamais être écrite dans notes, dépôt, rapports ou captures. La même valeur sera renseignée dans Play Console après validation. Le smoke signé doit refuser un mauvais code, accepter le vrai secret et vérifier que l’accès n’est pas conservé après arrêt du processus. Le dialogue expose un état de session lisible, sans modifier la logique de paiement.

**TESTÉ** : syntaxe JavaScript du correctif vérifiée localement. **EN ATTENTE** : nouveau workflow complet, rapports et hash du nouvel AAB. Aucun succès Android de ce correctif, import de la version 30, paiement, soumission ou publication publique n’est encore annoncé à ce stade.

**RESTANT** : valider le candidat signé, confirmer les métadonnées et l’empreinte publique `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`, mettre à jour la piste interne puis le brouillon de production approprié, déclarer l’accès restreint et les instructions de review, vérifier les achats et données/familles/IARC et les pages légales. La version interne 29 est préservée.

---

# 12 décembre 2026 — accès d'examen et candidat 5.1.2 (30)

**FAIT** : production 29 enregistrée, déclaration AD_ID « No » sauvegardée et relue après réouverture ; nouvelle description commerciale 2544 caractères relue dans écran Review. Google quick checks autorisent Submit 12 changes for review. Aucune soumission réalisée.
**BLOQUÉ conformité** : page /app-content/testing-credentials relue ; « No » ancien est encore enregistré alors que les achats restreignent l'accès. Google précise que les examinateurs ne peuvent pas utiliser les essais gratuits ni effectuer des achats personnels. Décision technique : accès de vérification explicite et réutilisable dans l'espace adulte, sans compte ni paiement, même contenu, valable pendant la session. Code aléatoire 128 bits, SHA-256 seulement dans le dépôt ; valeur à fournir uniquement dans la Console, jamais dans notes ou logs. Accès ne simule pas un achat, n'altère ni tarifs ni SKU ni données, pas de traitement distant ; risque limité mais réel de partage du code ou contournement local, à remplacer par entitlement serveur si besoin. Aucun accès de review automatique selon identité, réseau ou environnement. Variante directe inchangée.
**NOUVEAU CANDIDAT** : 5.1.2 / 30 ; build et tests à confirmer, ajout tests unitaires de vérification du code, même signature/package. Vérifier le parcours de déverrouillage, refus code erroné, restauration des achats. Préserver 29 ; remplacer le brouillon production par 30 seulement après validation, inscrire les instructions de review en anglais et le code dans Console. Déclarations accès, IARC, données de transaction, documents légaux hébergés et tests paiements restent à finaliser. Pas de testeurs externes supplémentaires demandés par l'éditeur. Ne pas prétendre avoir testé les paiements.

---

# 12 décembre 2026 — deux produits actifs, test interne 29

**FAIT / TESTÉ** : CI 48987301638, commit ce5837c020868580c559c0a5d35636a42bfde62d, 4 jobs success ; artefact Play 16622372689. AAB 5.1.1 (29) extrait et hash vérifié dans CHK `Parloya-PlayStore-5.0.0/Commercial-5.1.1/Parloya-5.1.1.aab`, 149658456 octets, SHA256 0c7df5699908e8072c2d7a303fe8ab6978d446494e19eccea3bf25c8b0fe4b41, certificat upload inchangé, API36, 16K, billingPublicKeyPresent=true. Piste interne : version 29 publiée le 12 décembre à 16h11, Active / Available to internal testers / Not reviewed. Pas de production. Lien test : https://play.google.com/apps/internaltest/4700885206958380441. Deux avertissements non bloquants (mapping R8 absent, minify désactivé ; symboles natifs absents).
**FAIT** : téléchargement Free confirmé. Abonnement `parloya_monthly`, plan `monthly` auto-renouvelable actif ; France 2,99 EUR TTC relu après activation, prix locaux enregistrés via base 2,49 EUR et 178 zones sélectionnées. Achat unique `parloya_lifetime`, option `lifetime` Buy, Backwards compatible, Active, 174 pays/régions confirmés sur fiche du produit. France 6,99 EUR TTC affiché avant activation ; relecture après activation confirme produit actif mais grille des prix non chargée. Ne pas confondre 178 cibles app avec 174 zones achat unique ; vérifier les éventuelles restrictions et le prix France persistant. Achat multiple désactivé. L'éditeur a validé explicitement les deux tarifs TTC et disponibilité mondiale dans les marchés pris en charge.
**RESTANT** : test de licence / compte test, parcours d'achat réel avec moyen de paiement test, restauration, annulation et remboursement, expiration découverte, accès hors ligne, IARC achats numériques, accès examinateur après 3h, Families, données transactionnelles, mise à jour fiche et pages légales hébergées. Ne pas soumettre en production sans vérifier ces points. Aucun paiement testé, aucune publication grand public. Anciennes versions et données préservées.

---

# Correction CI 5.1.1 — 12 décembre 2026

Run 48986651918 : 64/65 tests JS passés, un échec dans tests/parloya-public.test.cjs qui exigeait encore l'ancien tarif not-set et l'absence du mot gratuit. Graphics réussi ; Android et Play ignorés, aucun AAB 29 créé. Correction : prix de téléchargement gratuit confirmé dans Console, assertions mises à jour pour exiger les trois formules, l'absence d'ancien texte sans achats intégrés et de tarifs fixes dans la description internationale, cohérence des compteurs. Les contrôles de signature, de licence et les tests fonctionnels restent intacts. Nouveau run déclenché par ce commit ; succès non encore confirmé.

---

# Reprise commerciale — licence configurée, 12 décembre 2026

**FAIT** : App pricing relu après reconnexion : Your app is Free, Save changes désactivé. GitHub Actions secrets : confirmation Repository secret added et présence de PARLOYA_BILLING_PUBLIC_KEY dans la liste ; quatre secrets de signature conservés. La valeur de licence publique n'est pas consignée ici.
**DÉCISION TECHNIQUE** : nouveau candidat 5.1.1 / 29 pour distinguer sans ambiguïté le build avec clé de licence du 5.1.0 / 28 déjà livré. Même package, clé upload et tarifs. Garde-fou CI obligatoire. Le build 28 reste archivé, ne pas l'utiliser pour la vente. 
**RESTANT** : vérifier les tests et le nouvel artefact ; configurer les produits et leur disponibilité, finaliser la fiche / déclarations / pages légales, importer et tester les achats, puis soumettre. Aucun paiement réel ni publication confirmé.

---

# Reprise commerciale du 12 décembre 2026 — contrôle du dossier et blocage Console

**FAIT / TESTÉ** : workflow 48976941166, commit c4205667e23c6a5354713fe29a4dc3ae106c1f0f, quatre jobs réussis. AAB candidat 5.1.0 / 28 extrait du ZIP sur Android dans `Parloya-PlayStore-5.0.0/Commercial-5.1.0/Parloya-5.1.0.aab` ; copie à la racine également vérifiée. Taille 149657794 octets ; SHA-256 0975361a4bc497a30c2b306d3358930b1c12b3e3217ced84bfff2af7a6ecc4e0. Rapport du build : package com.sync30.parloya, API 36, PAGE_ALIGNMENT_16K, debuggable=false, certificat upload 28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679, 4746 entrées signées. Permission Billing présente. Aucun achat testé. Ne pas confondre ce candidat signé avec un build commercial prêt à vendre : présence de la clé de licence au build non établie.

**FAIT** : clé PUBLIQUE de licence RSA récupérée dans Monetization setup (distincte de la clé privée de signature), non consignée dans ce dépôt public. L'enregistrement de GitHub Secret PARLOYA_BILLING_PUBLIC_KEY n'a pas été confirmé. Nouveau garde-fou release : clé RSA obligatoire et preuve de sa présence dans le DEX signé ; documents de fiche et légaux commerciaux préparés, non déployés et non enregistrés dans Console.

**BLOQUÉ** : sélection de Free confirmée à l'écran ; commande Save changes `dac47859c3b5499271c35f35ed2d380292a9` encore leased à la dernière relecture (Android reconnecting). Observation `37fb94a6901e9005eba168e0cf3aa0c3252c` queued. Ne pas répéter avant lecture des résultats ; réouvrir CHK Android. Pas de changement Free persistant confirmé. Produits pas créés, licence pas configurée, nouvelle release pas importée. Aucun envoi en production. Conserver les anciens fichiers et l'APK personnelle.

**RESTANT** : relire ces tâches, enregistrer Free ; enregistrer la licence dans GitHub Secret sans afficher sa valeur ; lancer un nouveau workflow (le code 28 n'a pas été importé, vérifier avant de le réutiliser), contrôler le nouveau binaire et son SHA-256 ; créer abonnement parloya_monthly / monthly 2,99 EUR et produit parloya_lifetime 6,99 EUR, tous pays compatibles ; actualiser les pages légales hébergées et fiche, déclarations, accès examinateur et contrôle Families ; tester réellement puis soumettre. Le modèle reste sans publicité, 3 heures cumulées offertes, 178 cibles de distribution configurées précédemment.

---

# Préparation commerciale 5.1.0 / 28 — 12 décembre 2026

Code candidat : intégration Google Play Billing 8.3.0, produit `parloya_monthly` plan `monthly`, `parloya_lifetime`, découverte 3 heures cumulées, confirmation adulte, restauration et vérification de signature côté client. Prix EUR approuvés 2,99 et 6,99 ; pas de prix codés dans les transactions. Clé de licence Play `PARLOYA_BILLING_PUBLIC_KEY` à configurer avant achat ; les paiements restent désactivés en son absence. Limitations et contrôles obligatoires : `play-store/COMMERCIAL-RELEASE.md`. Aucun paiement réel, aucune compilation ni publication 5.1.0 confirmés au moment de ce commit. Variante personnelle non limitée. Pas de changement de clé d'importation.

---

# Reprise commerciale — 12 décembre 2026

**Décision définitive de l'éditeur** : téléchargement gratuit, accès découverte 3 heures, abonnement mensuel 2,99 EUR, achat unique à vie 6,99 EUR, sans publicité, tous pays/régions pris en charge par Google Play. Ce choix remplace l'ancien modèle payant sans achats intégrés et toute ancienne proposition de tarif. 178 cibles de production précédemment enregistrées ; disponibilité des paiements selon marché.

**FAIT / TESTÉ** : la fiche française a été relue après sauvegarde ; nouvelle bannière `Cropped - Banniere-Parloya.png` (1024x500) présente, ancien logo icon-parloya-512.png et six anciennes captures encore présents lors de la relecture. Le dossier Android Parloya-PlayStore-5.0.0 contient Logo-Parloya.png, Banniere-Parloya.png et quatre nouvelles captures JPEG. L'éditeur a déclaré avoir testé l'APK ; cela ne prouve pas les achats Google Play.
**BLOQUÉ** : App pricing, passage Paid → Free sélectionné puis Save changes déclenché. La page est restée Submitting, puis après réouverture elle affiche Paid. Pas de sauvegarde Free confirmée. CHK web foreground=false. URL : https://play.google.com/console/u/0/developers/6943961586606925576/app/4974298646308903941/paid-app.
**TESTÉ (audit de source)** : android/app/build.gradle, AndroidManifest Play et MainActivity.java ne comportent aucune intégration Billing ; index.html/app.js ne proposent pas d'achat. Le binaire versionCode 27 ne correspond pas au modèle commercial demandé. La description Play actuelle contient « aucun achat intégré ». Ne pas promouvoir le code 27 en production pour ce modèle.
**RESTANT** : implémenter et tester Billing sur la variante Play uniquement (sans toucher direct), produits non consommable et abonnement mensuel, durée découverte et contrôle des accès, restauration, achats pending/annulés/remboursés, vérification des droits et acquittement ; utiliser prix localisés Play. Définir les identifiants de produits avant création, réconcilier avec la Console ; prix EUR de base approuvés ci-dessus. Revoir déclarations et politique de confidentialité selon les flux réels, accès examinateur et protection des enfants. Préparer AAB signé avec versionCode supérieur à 27, même package et clé upload, adapter CI et tests. Importer/tester piste interne puis soumettre. La bannière enregistrée comporte des tarifs/Free et une maquette : Google recommande d'éviter prix et promotions dans les visuels (https://support.google.com/googleplay/android-developer/answer/9866151) ; conserver l'identité approuvée mais préparer une version Store sans tarifs et sans interface fictive, signaler les éléments IA. Les captures réelles doivent être placées dans Phone screenshots et le nouveau logo au format 512x512. 
**STATUT** : aucune soumission production ni publication publique effectuée ; aucun produit Billing créé ou testé. Ne pas annoncer de mise en vente.

---

# Mise à jour du 12 décembre 2026 — reprise Play Console

**ÉTAT ACTUEL (prime sur les sections historiques ci-dessous).**
- FAIT / TESTÉ : Play Console, compte Organisation 6943961586606925576, application 4974298646308903941 : piste interne Active, release 5.0.0 (27) - Premier test Parloya, Available to internal testers, Released on Dec 12 9:29 AM (heure affichée), Not reviewed. Package affiché com.sync30.parloya. L'ancien blocage d'import AAB est dépassé ; ne pas réimporter ni reconstruire. L'empreinte exacte du bundle importé et le certificat Google de distribution n'ont pas été relus lors de cette reprise.
- Lien d'adhésion interne vérifié sur l'onglet Testers, bouton Copy link actif : https://play.google.com/apps/internaltest/4700885206958380441.
- Tableau de bord relu : 13/14 tâches complètes ; Set the price of your app reste ouvert. Prix proposé 2,99 EUR, NON confirmé, aucun changement de prix effectué.
- GitHub Actions 48862656682 : quatre jobs success (verify, graphics, android_validation, play), relus.
- RESTANT : installation via le lien de test sur téléphone, microphone physique, restauration de progression, vérification certificat et prix autorisé, promotion en production puis soumission et suivi examen. Pas de publication publique confirmée.
- BLOQUÉ : connecteur Notes Android renvoie navigateur hors ligne ; note Application anglais non actualisée. Dossier et références historiques ci-dessous conservés. Aucun changement de code ni de clés.
- AAB original de référence : 148856994 octets, SHA-256 2fb8d97369f2e3e9658dc4889d2f02b9dcdde987f0c5622149b085630b9bb099. Sauvegardes privées : bibliothèque /Création Google play/Parloya-5.0.0.aab et /Création Google play/Parloya-dossier-PlayStore-5.0.0.zip (emplacements déclarés dans dossier de reprise, non relus).

---

# Notes de reprise — Parloya : 6 langues en jeu

## État actuel — préparation Google Play, 11 décembre 2026

**FAIT :** l’éditeur a validé l’APK `5.0.0-beta.1-preview`, accepté le nom **Parloya : 6 langues en jeu** et autorisé le début de la mise en ligne. L’application est créée dans Play Console, en français de France, avec les choix Application et Payante. L’AAB public est compilé et signé localement ; la fiche, les huit visuels et les déclarations sont enregistrés dans Console. Les deux pages légales sont en ligne. **Aucun AAB n’est importé, aucune version n’est soumise et aucune publication Google Play n’est confirmée.**

**TESTÉ :** le run **48862656682** est terminé en **success**, avec ses **quatre jobs réussis**. La preview a réussi les parcours prévus en **16 Ko** ; l’APK release de la CI a réussi son parcours ciblé et les contrôles de sécurité sur Android **`user` / `ro.debuggable=0`**, en **4 Ko**. Les binaires CI sont distincts des originaux destinés à l’import ; les originaux ont été recontrôlés et restent inchangés. Aucune exécution de l’AAB original ni parcours signé en 16 Ko n’est déduit de cette validation.

Les mentions historiques « validation en attente » plus bas décrivent la livraison précédente : ne pas redemander cette autorisation. L’acceptation de l’éditeur ne vaut pas validation détaillée de toutes les voix, du microphone physique ou des traductions.

### Identité et sources actuelles

| Élément | Valeur confirmée |
| --- | --- |
| Nom public | Parloya : 6 langues en jeu |
| Éditeur | Sync 30 Numérique |
| Dépôt / branche | `Chasmet/Application-anglais-` / `work/parloya-play` |
| Source produit | `43663b92083d4f2b4217340b143bf7fdb777a7bd` |
| Workflow initial API 36 / 16 Ko | `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` |
| Correctif du contrôle release | `ae52acb073b475e4a136e240428602206180de37` ; distinction Android `user` / `userdebug` dans le smoke test |
| Validation release sur image Play Store | `8035f7fe43447f2dc35377ec73ce7ab5b67447b1` ; image API 36 `google_apis_playstore`, exigences `user` / `ro.debuggable=0` pour la release |
| Correctif OCR des réglages | `b2ebcfe8df20500ac568fae1bd064ec0e6909ce5`, commité et poussé |
| Préparation du clic preview | `ddd30b1c4106465cbaf66cdef8c3341b7d294d44` ; attente de `document.readyState=complete`, commité et poussé |
| Workflow de validation actuel | `e20be4c5938a852b521d3e1322b184719b10a178` ; attente bornée de fin des broadcasts avant installation / lancement, journaux mémoire et uptime |
| Package public / version / versionCode | `com.sync30.parloya` / `5.0.0` / `27` |
| Android cible | API `36` ; version release non débogable |
| Compte Play relu | Organisation, identifiant `6943961586606925576` |
| Application Play créée | Identifiant `4974298646308903941` ; création confirmée le 11 décembre 2026 |
| Tableau de bord Play | https://play.google.com/console/u/0/developers/6943961586606925576/app/4974298646308903941/app-dashboard |
| Disponibilité du package public | `com.sync30.parloya` disponible, vérification confirmée ; correspondance du binaire à contrôler à l’import |
| Langue par défaut | Français de France, `fr-FR`, confirmé dans Console |
| Type et modèle sélectionnés | `App` / `Paid` ; prix restant à définir |
| Zones de diffusion en production | Tous les pays/régions proposés sélectionnés et enregistrés ; détail **Add 177 countries / regions** + **Add rest of world**, filtre **Targeted (178)** et France **Targeted** confirmés |
| Piste de production | **Inactive** ; aucune release de production créée, aucune disponibilité publique actuelle |
| Vue d’ensemble de la publication | Relecture à **20:35:57, heure de Paris** : **Changes not yet submitted for review** ; bouton **Send app for review** désactivé |
| Publication gérée | **Managed publishing off**, valeur par défaut conservée |
| Proposition de prix | `2,99 €` évoqués, **non validés** ; décision demandée de façon asynchrone, réponse toujours en attente |
| Configuration initiale dans Console | **13 / 14 tâches complètes**, relu à **20:35, heure de Paris** ; seule tâche restante : **Set the price of your app** |
| Catégorie de la fiche | **App / Education**, enregistrée |
| Tags de la fiche | **Grammar**, **Language education**, **Pronunciation**, appliqués et confirmés |
| Coordonnées de la fiche | `skypieachannel@gmail.com` et `https://sync30.onrender.com/numerique/`, enregistrés et confirmés sur la page principale ; téléphone facultatif laissé vide |
| Fiche française | Textes exacts relus : titre **26 / 30**, description courte **74 / 80**, description longue **2 170 / 4 000** caractères ; fiche enregistrée, **Ready to send for review** |
| Visuels dans Google Play | Icône **512 × 512**, bannière **1 024 × 500** et **6 captures 1 080 × 1 920** importées et acceptées ; compteur téléphone **6 / 8** |
| Version interne en préparation | Brouillon `1`, piste `4700885206958380441`, route `/tracks/4700885206958380441/releases/1/prepare` |
| Préparation de la version interne | Piste **Inactive**, brouillon nommé **5.0.0 (27)**, **2 / 3 étapes**, compteur relu à **20:35, heure de Paris** ; brouillon et testeurs enregistrés, aucun AAB importé |

**FAIT :** le brouillon de version interne est enregistré avec son nom et ses notes françaises. La confirmation « Changes saved » et l’étape « Create a new release » cochée ont été vérifiées.

**FAIT :** liste **Testeurs Parloya Sync 30** créée avec l’adresse principale du propriétaire, soit **1 utilisateur**, et sélection enregistrée sur la piste interne. La liste Rush Studio est restée non sélectionnée et non modifiée. **BLOQUÉ / NON DISPONIBLE :** le lien d’adhésion n’est pas encore accessible ; **Copy link** est désactivé. La piste reste inactive et aucun AAB n’est importé.

**BLOQUÉ à la sélection du fichier :** les premières tentatives n’ont pas ouvert le sélecteur natif et aucun fichier n’avait été envoyé, alors que `foreground=false` était signalé. Une observation fraîche à **19:47:28 UTC** a ensuite confirmé **`foreground=true`**, le bon brouillon interne et le bouton **Upload** visible. La tentative native suivante a également échoué avant transmission : état **`unconfirmed`**, vérification serveur négative, message indiquant que le site n’a pas ouvert son sélecteur et qu’aucun fichier n’a été envoyé. **Le relevé de premier plan avant l’essai n’a pas confirmé l’ouverture du sélecteur pendant l’essai.** L’AAB de **148 856 994 octets** exige toujours un champ fichier activable dans cette WebView. Aucun AAB n’est importé et aucun rejet du binaire par Google n’est établi.

Identifiant de cette tentative : **`parloya-aab-native-foreground-20261211-1948`** ; tâche **`2345166bbdf58a16f2c9e98d88e4afd0e89a`**. Le clic natif direct sur **Upload** a ensuite renvoyé **`action_sent`**, sans ouverture de sélecteur confirmée. CHK est repassé à **`foreground=false`** ; l’observation native montre **BrowserChooserActivity**, « Navigateur classique ». Une nouvelle demande asynchrone a été adressée à l’éditeur pour ouvrir **Navigateur classique** et laisser Play Console visible. **Aucun fichier n’a été envoyé.** Ne pas réutiliser l’identifiant d’une tentative échouée pour prétendre la retenter.

**Dernier état UI confirmé :** une commande sémantique native documentée (`agent_input`, clavier `operation=click` sur **Navigateur classique**) a renvoyé `action_sent` et `input_result.ok=true`. La relecture indépendante montre cependant toujours **BrowserChooserActivity**, **`foreground=false`**, et l’onglet Play **`selected=true` / `shown=false`**. Aucun retour réel au navigateur visible n’est confirmé et aucun nouveau transfert AAB n’a été lancé. **Action utilisateur nécessaire : ouvrir CHK → Navigateur classique → laisser Play Console visible, écran allumé.**

**Relecture précédente à 20:35, heure de Paris :** brouillon interne **1** rouvert, bouton **Upload** visible, aucun AAB présent et `foreground=false` alors signalé. Le constat plus récent de premier plan réel et l’échec d’import qui l’a suivi sont consignés ci-dessus.

**Reprise technique de l’import CHK :** l’analyse de `BrowserNativeUploader.java` au commit `be30b431c9e9e16911056ea4695e4c75b00c01e3` du dépôt `Chasmet/CHK-Agent-Browser` confirme les limites des replis : JavaScript **32 Mio**, flux local **64 Mio** ; l’AAB de 148 856 994 octets exige la voie native `content://`. L’échec observé correspond à l’absence de callback `onShowFileChooser` après **4,5 secondes**. Pour un nouvel essai, relever à nouveau le sélecteur exact du champ et employer un **nouvel identifiant d’opération** : réutiliser l’ancien rejoue son journal d’échec. La capture privée avec `capture=true` n’assure pas le maintien du premier plan après l’observation. La remise réelle au premier plan doit être vérifiée et ne garantit pas, à elle seule, la réussite de l’import.

### Déclarations enregistrées dans Console

| Formulaire | Valeur enregistrée et confirmation |
| --- | --- |
| Règles de confidentialité | URL `https://sync30.onrender.com/numerique/parloya/confidentialite.html` enregistrée ; confirmation « Change saved. Send for review » |
| Accès à l’application / Sign in details | **No restriction** enregistré ; même confirmation ; route `/app-content/testing-credentials` |
| Publicité / Ads | **No** enregistré ; confirmation « Change saved. Send for review » |
| Application gouvernementale / Government | **No** enregistré ; même confirmation |
| Fonctionnalités financières / Financial | **No features** enregistré ; étape 2 : aucune documentation supplémentaire demandée ; même confirmation |
| Fonctionnalités de santé / Health | **No health features** enregistré ; application pédagogique de langues, sans service de santé ; même confirmation |
| Statut professionnel / Trader | **Yes**, valeur héritée ; URL des conditions `https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html` enregistrée ; même confirmation |
| Classification du contenu / IARC | Questionnaire terminé et enregistré ; statut **Completed**, page `content-rating-overview?applied=true` |
| Public cible | **6–8, 9–12, 13–15, 16–17 ans et 18 ans et plus**, sélectionnés et enregistrés ; aucune tranche avant 6 ans sélectionnée |
| Sécurité des données | **Aucune collecte, aucun partage**, engagement **Play Families Policy : Yes**, URL de confidentialité correcte ; sauvegarde définitive confirmée par « Change saved. Send for review » |

Ces confirmations attestent l’enregistrement des réponses. Le libellé « Send for review » propose l’étape d’examen et ne prouve pas qu’elle a été déclenchée.

**BLOQUÉ — envoi à l’examen Google :** la vue **Publishing overview** a été relue à **20:35:57, heure de Paris**. Elle affiche **To send changes for review, complete the required steps in the app dashboard** et le bouton **Send app for review** est désactivé. Les déclarations, la fiche et la catégorie figurent dans **Changes not yet submitted for review**. Il s’agit de l’état officiel vérifié : **aucun envoi de l’application à l’examen n’a eu lieu**.

**FAIT — sécurité des données :** après enregistrement du public cible, l’aperçu ne présente plus de blocage. L’absence de collecte et de partage, l’engagement envers Play Families Policy et l’URL correcte ont été vérifiés, puis l’enregistrement définitif confirmé. Le blocage antérieur du bouton « Save » est résolu. Cette sauvegarde ne vaut pas soumission de l’application à Google.

**FAIT — enfants et programme enseignant :** l’attestation standard de respect des obligations de protection des enfants a été cochée après audit ; l’absence de publicité est reprise de la déclaration enregistrée. L’option **Include** du programme **Teacher Approved** a été sélectionnée pour examen. **Aucune approbation par les enseignants ni aucun badge n’ont été obtenus ou revendiqués.**

**FAIT / TESTÉ — fiche française :** la sauvegarde finale a renvoyé la page **Store listings**, où **Default store listing**, datée du **11 décembre 2026**, affiche **Ready to send for review**. Les huit visuels sont acceptés et les textes français exacts ont été relus. Pour la déclaration IA par asset, seule la bannière, composition créative de l’assistant, a été étiquetée ; les captures réelles de l’interface et l’icône SVG préexistante ne l’ont pas été. L’[aide officielle Google sur l’étiquetage des assets](https://support.google.com/googleplay/android-developer/answer/17262077?hl=en) a été consultée. L’action **Label assets and submit** a enregistré les étiquettes, puis **Save** a enregistré la fiche. **Aucun envoi de l’application à Google pour examen ne résulte de ces étapes.** La provenance des captures reste détaillée dans `play-store/graphics/README.md`.

### Classification IARC obtenue

**FAIT / TESTÉ :** questionnaire de catégorie **All Other App Types** terminé et enregistré. La page de résultat affiche **Completed**, avec la mention **Submitted Dec 11, 2026, 7:06 PM** dans l’heure affichée par Console. L’identifiant de certificat est encore affiché **« - »**. Cette soumission concerne uniquement le questionnaire IARC ; aucune version de l’application n’a été soumise à la production.

| Organisme / territoire | Classement réellement affiché |
| --- | --- |
| Brésil | Tous âges |
| ESRB | **Everyone** |
| PEGI | **3** |
| USK | Tous âges ; descripteur **Contents for Different Age Groups** |
| IARC générique | **3+** |
| Russie | **3+** |
| Corée du Sud | **3+** |

Le récapitulatif déclare **Medical Drugs : Reference / Rarely** et **Tobacco : Reference / Rarely**, conformément aux références pédagogiques du corpus historique. Violence, peur, sexualité, paris, langage offensant, humour grossier, contenu utilisateur, contenu en ligne, vente de produits soumis à une limite d’âge, localisation, achats numériques, récompenses en argent et navigateur sont déclarés **No** ; fonction principalement éducative **Yes**. Pour la violence, les termes grammaticaux et anatomiques ont été distingués d’un acte ou d’une scène représentée. Le questionnaire ne prétend donc pas à une absence totale de toute référence sensible.

**TESTÉ — cohérence du public cible :** les cinq tranches **6–8, 9–12, 13–15, 16–17 ans et 18 ans et plus** sont enregistrées, et la sécurité des données a pu être sauvegardée définitivement. Le message générique ESRB Teen+ observé auparavant, avant le questionnaire, était une restriction d’interface ; il **ne correspond pas au classement obtenu**, qui est ESRB Everyone.

L’application publique et ses profils visibles ont été renommés. Les identifiants internes et les formats de sauvegarde sont conservés. La variante Play utilise une reconnaissance sur l’appareil quand elle est disponible et des voix TTS déclarées locales ; elle n’active pas de repli vocal distant. L’updater Play ouvre la boutique et ne télécharge pas d’APK externe. La variante directe reste séparée.

### Artefacts publics préparés et vérifiés localement

| Artefact | Taille exacte | SHA-256 |
| --- | --- | --- |
| `Parloya-5.0.0.aab` | `148856994` octets | `2fb8d97369f2e3e9658dc4889d2f02b9dcdde987f0c5622149b085630b9bb099` |
| `Parloya-5.0.0-universal.apk` | `229292688` octets | `9d25528fb8517bc99c08de7ab415ffe7fd9e0e5b89bc4767c3886cc94a902799` |

**TESTÉ :** signature de l’AAB et **4 677 entrées de charge utile signées** ; package, version, API, assets et pack de **481 MP3 wolof** contrôlés. Alignements des bibliothèques ELF et du ZIP vérifiés pour **16 Ko**. Le manifeste public ne contient pas `REQUEST_INSTALL_PACKAGES` et l’updater APK externe est absent de la variante Play. Ces vérifications statiques ne remplacent pas le résultat du test Android 16 ci-dessous.

Les fichiers et rapports JSON correspondants sont préparés dans le dossier de livraison `parloya-play-deliverables`, hors du dépôt. Les empreintes ci-dessus identifient les artefacts vérifiés ; un rebuild peut produire d’autres hashes et doit être contrôlé à nouveau.

**FAIT :** l’AAB et les huit PNG de la fiche ont été transférés dans l’espace privé CHK, sous `Parloya-PlayStore-5.0.0/`. L’AAB se trouve à `Parloya-PlayStore-5.0.0/Parloya-5.0.0.aab` ; les visuels sont dans `Parloya-PlayStore-5.0.0/visuels/`.

**TESTÉ :** les fichiers transférés ont été vérifiés sur le téléphone. L’AAB conserve exactement **148 856 994 octets** et le SHA-256 `2fb8d97369f2e3e9658dc4889d2f02b9dcdde987f0c5622149b085630b9bb099` ; les **8 / 8 empreintes PNG concordent**. Ce transfert vers CHK ne constitue pas un téléversement dans Google Play.

### Résultats de tests actuels

| Contrôle | État confirmé |
| --- | --- |
| Tests Java | **TESTÉ : 4 tests réussis** |
| Android Lint | **TESTÉ : 0 erreur, 7 avertissements** |
| JavaScript | **TESTÉ : 65 tests réussis** |
| CI actuelle | [Run 48862656682](https://github.com/Chasmet/Application-anglais-/actions/runs/48862656682), commit `e20be4c5938a852b521d3e1322b184719b10a178`, **completed / success** ; dernière mise à jour **20:01:44 UTC / 21:01:44 Paris** |
| Vérifications du run actuel | **TESTÉ : `verify` 150257462325 réussi** |
| Visuels du run actuel | **TESTÉ : `graphics` 150257463149 réussi** |
| Preview Android 16 / 16 Ko | **TESTÉ : `android_validation` 150257631303 réussi** ; six parcours, wolof, ancien anglais et persistance, pages réelles **16 384 octets** |
| Release CI | **TESTÉ : `play` 150260395471 réussi** ; parcours release ciblé, OCR des réglages et contrôles de sécurité terminés |
| Environnement release du run actuel | API **36**, Android **`user`**, **`ro.debuggable=0`**, pages **4 096 octets**, `appDebuggable=false` ; ce parcours n’est pas une exécution release 16 Ko |
| Installation par la piste interne Google Play | **RESTANT À FAIRE** |
| Microphone physique et écoute complète sur téléphone | **RESTANT À FAIRE** |

Le premier essai Android du run `48817859359` a échoué avant les parcours : l’émulateur API 36 / 16 Ko doté de 2 Go de RAM a tué le rendu WebView puis l’application par manque de mémoire. Le chargement natif ONNX 1.22.0 avait réussi. Le correctif `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` porte seulement les deux émulateurs à 4 Go ; aucun code produit ni contrôle n’a été modifié. Les preuves de cet essai sont conservées dans `android-validation/run-48817859359-failed/`. Le run `48821276124` a confirmé cette correction : tous les parcours prévus ont réussi.

**Résultat Android 16 / 16 Ko confirmé :**

- Job `android_validation` **150110622044**, état `success`, dans le run `48821276124`.
- Artefact **16542771701**, archive SHA-256 `109c76688564f7a4b8794c12638332813052a68d6844b533ae6b66a583d5d21b`, téléchargée et vérifiée ; preuves dans `android-validation/run-48821276124-passed/`.
- Six parcours exécutés : espagnol → anglais, français → espagnol, allemand → français, français → arabe, arabe → allemand et français → wolof. Sélection de source, RTL, quiz, correction, question suivante et onze modules communs vérifiés.
- Retour Android exercice → cours → accueil et fermeture du dialogue vérifiés ; ancien anglais et persistance après rechargement conservés.
- ONNX Runtime **1.22.0** réellement chargé ; clip wolof « Naka nga def? » démarré puis terminé avec le statut `done`. Les ponts natifs déclarent TTS local et reconnaissance sur appareil. Aucun plantage fatal ni erreur JavaScript capturée dans les parcours.
- Sept captures distinctes de l’APK sur émulateur examinées, en **320 × 640**. Les six visuels Web haute résolution de la fiche ont leur propre provenance dans `play-store/graphics/README.md`.

**Limite précise :** l’exécution porte sur l’APK Play debug `com.sync30.parloya.preview`, `5.0.0-preview` / `27`, SHA-256 `60dc8d5555aa073d3cc3a017348a3562cbf4340025a6af3d10929a100450ddbe`. L’AAB release signé localement a été vérifié séparément, sans être exécuté par ce job. Les huit bibliothèques natives de ces deux binaires sont identiques par empreinte. Les sons de la CI ont été régénérés ; l’AAB conserve le pack approuvé. Aucune identité des MP3 entre ces deux builds, écoute humaine intégrale ou reconnaissance d’une vraie voix au microphone n’est affirmée.

Le premier passage du job distinct `play` **150113480154** a échoué uniquement au contrôle initial des quatre secrets GitHub ; aucun livrable release CI n’avait alors été produit. **Ce blocage de configuration est résolu :** les quatre secrets ont été ajoutés et leur présence relue dans GitHub. Le job `play` du run **48821276124** a été relancé seul par API, avec une demande acceptée (`success: true`), puis le job **150218378196** a été observé. **TESTÉ sur cette relance :** contrôle des quatre secrets, compilation signée et vérifications du manifeste, du certificat et des alignements de 16 Ko réussis. Les **six parcours multilingues réussis concernent la variante preview**. L’**APK release signé de la CI** a été parcouru sur l’accueil, la sélection des langues, le cours espagnol et son exercice, les retours et les réglages. Ces deux périmètres ne doivent pas être confondus ni attribués à l’AAB original signé localement.

**Échec de la relance `150218378196` :** seule l’assertion d’absence de socket WebView dans `smoke-play-release.py` a échoué. Sur l’image Android `userdebug`, Chromium ignore la demande de désactivation lorsque le système ou l’application est débogable ; le manifeste release contrôlé reste à `debuggable=false`. Le comportement est documenté dans [SharedStatics.java, révision Chromium `930491ddf198e351de441a69f5555b9db5141863`](https://chromium.googlesource.com/chromium/src/+/930491ddf198e351de441a69f5555b9db5141863/android_webview/glue/java/src/com/android/webview/chromium/SharedStatics.java), ainsi que dans `net-debugging.md`, relus lors de l’analyse.

**FAIT :** correctif du contrôle commité sous **`ae52acb073b475e4a136e240428602206180de37`** ; l’assertion reste stricte sur Android `user` et la limite de l’image `userdebug` est signalée. Le run **48853641207** s’est terminé en **failure** : jobs `verify` **150225443912**, `graphics` **150225443270** et `android_validation` **150225781202** réussis, job `play` **150228154046** en échec. La preview a réussi ses six parcours et la lecture wolof ; la compilation release et les contrôles du bundle ont réussi. **L’APK release de ce nouvel essai n’est pas validé et les assertions runtime anti-débogage n’ont pas été atteintes.** Aucune de ces étapes ne constitue un import dans Play Console.

**Diagnostic du run `48853641207` :** démarrage release indiqué `Displayed` en **2,111 secondes**, puis plantage du renderer **WebView 133.0.6943.137**, PID **5290**, par **SIGSEGV** sur le thread **Metrics Backgro**. La pile passe par `libmonochrome`, ART, `KernelSupportsUffd`, `MarkCompact` et `MetricsReporter`. Parloya, PID **5234**, se termine ensuite par **SIGTRAP**, le plantage du renderer n’étant pas pris en charge. Capture et XML montrent **Nexus Launcher** ; l’attente initiale de 45 secondes finit sur `Release screen missing: Apprendre l’espagnol`. Aucun JSON de réussite release ni capture d’accueil release n’est présent dans cet essai.

**Analyse raffinée des journaux :** `cr_seccomp` annonce **CRASHING**, `nr=0x143`, `arg1=0x80001`, soit l’appel **`userfaultfd` sur x86_64** ; Chromium déclenche ensuite volontairement le SIGSEGV. La pression mémoire observée en parallèle n’est pas établie comme cause de ce plantage. Sources primaires relues : [gestionnaire SIGSYS Chromium](https://chromium.googlesource.com/chromium/src/+/master/sandbox/linux/seccomp-bpf-helpers/sigsys_handlers.cc) et [commit du noyau Android `38447e018c92f6ae182067a02a6954fa92b33a73`](https://android.googlesource.com/kernel/common/+/38447e018c92f6ae182067a02a6954fa92b33a73). Le gestionnaire consulté est celui de la branche principale de Chromium ; **le binaire WebView 133 exact n’a pas été symbolisé**. **La présence du correctif noyau de réactivation dans l’image SDK utilisée n’est pas établie.**

**FAIT — validation sur image Play Store :** commit **`8035f7fe43447f2dc35377ec73ce7ab5b67447b1`**, image API 36 **`google_apis_playstore`**, contrôles stricts **build `user` / `ro.debuggable=0`**, journaux de version WebView et d’empreinte système, et maintien de tous les contrôles de plantage. La [documentation Android des images AVD](https://developer.android.com/studio/run/managing-avds) a été relue. Les validations de la **preview en 16 Ko** et des **alignements statiques 16 Ko de la release** restent requises. **Un parcours de l’APK signé sur un environnement 16 Ko n’est pas validé.** Aucun code produit n’est modifié par ce changement de validation. Le run **48856835119**, démarré à **20:18:51 heure de Paris**, s’est terminé en **failure** : `verify` **150236771009**, `graphics` **150236770646** et `android_validation` **150237063743** réussis ; `play` **150239497171** échoué au contrôle UIAutomator des réglages, diagnostic ci-dessous.

Les preuves et le rapport **`Parloya-CI-48853641207-diagnostic.md`** sont conservés dans `parloya-play-deliverables/android-validation/run-48853641207-release-failed/`, hors dépôt. Le rapport et l’archive de diagnostic sont également sauvegardés durablement hors dépôt, **version 1** mise à jour après le diagnostic seccomp. Archive **`Parloya-CI-48853641207-diagnostic.zip`** : **1 478 743 octets**, **32 fichiers**, SHA-256 **`9a9af9886f22be8c1add25392e45f94a12bc42d70c8a2010d7d50395adba35c4`**. Artefact GitHub de preuves **16558469988**, digest **`e6ef93ad88c9c05c9b0797717c8d95ad4c2145004e8700abd4f888dbbf558859`** ; métadonnées de validation **16560385768**, visuels **16557898699**.

Les métadonnées AAB / APK de la CI correspondent par empreinte à celles de la relance précédente, mais restent **distinctes des originaux signés localement**. Les AAB et APK originaux ont été recontrôlés par empreinte et restent inchangés. Ils ne sont pas remplacés par ces artefacts CI et aucun parcours de la CI ne leur est attribué.

### Essai release `user` du run 48856835119

**TESTÉ :** environnement réellement observé **`user` / `ro.debuggable=0`**, pages **4 096 octets**, WebView **133.0.6943.137**. Le parcours de l’APK release signé a franchi l’accueil, la sélection, le cours espagnol, un exercice et deux retours. La capture montre ensuite l’écran **Réglages** et son bouton **Ouvrir Google Play**. Aucun marqueur de plantage ou de refus seccomp n’a été relevé dans cet essai. La preview 16 Ko, job **150237063743**, a réussi ses six parcours et la lecture wolof.

**ÉCHEC de ce contrôle automatisé release :** UIAutomator ne fournit qu’un nœud WebView « Réglages », sans descendants ; l’attente textuelle du bouton **Ouvrir Google Play** échoue alors que celui-ci est visible sur la capture. Les assertions suivantes sur **le socket WebView, `run-as` et les flags runtime** n’avaient pas été exécutées. **Cet essai ne validait donc pas le parcours release complet**, et aucun parcours signé 16 Ko n’en est déduit. La réussite ultérieure du run `48862656682` est documentée séparément ci-dessous.

**FAIT — correctif du contrôle commité et poussé :** **`b2ebcfe8df20500ac568fae1bd064ec0e6909ce5`**, ajout d’un repli **OCR Tesseract, PSM 6**, uniquement lorsque la WebView UIAutomator ne fournit pas de descendants, pour vérifier la présence du texte **Ouvrir Google Play**. La capture native, le texte OCR et la méthode utilisée sont conservés dans les preuves / le JSON. Aucun clic fondé sur l’OCR, aucune exécution JavaScript et aucun changement de l’application. **TESTÉ localement :** la capture réelle des réglages satisfait le contrôle ; la capture d’accueil ne le satisfait pas. Tous les contrôles `user` / `ro.debuggable=0`, socket, `run-as`, flags, plantages, preview 16 Ko et alignements release 16 Ko sont conservés. Ce repli n’a pas été exécuté par le run **48859456431**, arrêté dans la preview avant le job release.

Rapport **`Parloya-CI-48856835119-diagnostic.md`** et archive dans `parloya-play-deliverables/android-validation/run-48856835119-user-release/`, également sauvegardés durablement hors dépôt. Archive **`Parloya-CI-48856835119-diagnostic.zip`** : **1 971 692 octets**, SHA-256 **`ee4146acf782f2883dc148f3fe81c54770cb2f80b2dc34d323de65501826b6af`**, **41 preuves et 8 synthèses**. Artefacts téléchargés : **16562016506** pour la release, **16561441348** pour la preview 16 Ko ; visuels **16559714977**, métadonnées seules consultées. Les originaux AAB / APK ont été recontrôlés et restent inchangés.

### Échec preview 48859456431 et correctif de préparation du clic

Le run **48859456431** a échoué dans `android_validation` **150246206253** ; le job Play **150248920798** a été ignoré. Les six parcours preview et la lecture wolof ont réussi, mais l’attente des quatre réponses de l’ancien anglais a échoué après un clic sur **5 questions**. La capture et le DOM restent sur la préparation ; `errors=[]`, aucun marqueur de plantage ou de refus seccomp relevé. La vérification finale de persistance n’a pas été atteinte. Ni le repli OCR ni les contrôles release n’ont été exécutés, et les originaux AAB / APK restent inchangés.

Le correctif minimal **`ddd30b1c4106465cbaf66cdef8c3341b7d294d44`**, commité et poussé, attend **`document.readyState=complete`** avant le clic preview, comme le fait déjà la navigation, puis effectue **un seul clic**. `readyState` est enregistré en cas d’échec. Une course d’initialisation est **plausible d’après le source et les traces, mais non prouvée sur l’essai échoué**. Aucun code de l’application n’est modifié. Pour cette correction, seules **la compilation Python et `git diff --check`** ont été effectuées localement ; **aucune reproduction locale dans Chromium n’est revendiquée**, le navigateur local étant indisponible.

Le run **48861250383**, lancé à **20:43:37 heure de Paris**, s’est terminé en échec preview : `verify` (**65 tests**) et `graphics` réussis ; `android_validation` **150252575201** échoué avant le premier cours complet. Les journaux établissent que **LMKD tue le renderer PID 3133**, puis WebView met fin à l’application **PID 2949**. La fermeture du canal CDP est une **conséquence** de ces mises à mort, et non le diagnostic initial à retenir. Cet incident est distinct du refus seccomp du run `48853641207`. **Quick5 n’est pas atteint**, le job Play **150255124981** est ignoré ; ni OCR ni contrôles release exécutés.

Rapport et archive de ce diagnostic sauvegardés durablement, dossier `parloya-play-deliverables/android-validation/run-48861250383-preview-failed/`, hors dépôt. Archive **847 093 octets**, SHA-256 **`4eb2a9846534e2d742d06c1d6ff306368a90a7564dd638a54c327f66dd6a61be`**. Les originaux AAB / APK restent inchangés.

### Validation finale du run 48862656682

**FAIT :** le correctif CI seul **`e20be4c5938a852b521d3e1322b184719b10a178`** ajoute **`am wait-for-broadcast-idle --flush-broadcast-loopers`**, borné à **60 secondes** avant installation et lancement, ainsi que les journaux **meminfo / uptime**. Aucun code app modifié. Syntaxe Bash et diff avaient été vérifiés localement ; la méthode avait été relue dans le source Android 16.

**TESTÉ :** le run **48862656682**, lancé à **20:51:43 heure de Paris**, est **completed / success**, dernière mise à jour **20:01:44 UTC / 21:01:44 Paris**, également vérifiée directement dans l’API GitHub. Ses quatre jobs sont réussis : `verify` **150257462325**, `graphics` **150257463149**, `android_validation` **150257631303**, `play` **150260395471**.

| Périmètre réellement validé | Résultat et limite |
| --- | --- |
| Preview Android 16 / 16 Ko | Six parcours multilingues, lecture wolof, ancien anglais et persistance réussis ; pages **16 384 octets** |
| APK release signé de la CI | API **36**, image **`user` / `ro.debuggable=0`**, pages **4 096 octets** ; accueil, sélection, cours espagnol / exercice, retours et réglages réussis |
| Sécurité de cette release CI | `appDebuggable=false`, refus de `run-as` pour package non débogable, aucun socket DevTools WebView, absence de `REQUEST_INSTALL_PACKAGES` |
| Vérification des réglages | Repli OCR ciblé **Ouvrir Google Play** utilisé avec succès ; capture, texte et méthode conservés, sans clic OCR ni JavaScript |
| AAB / APK originaux | Recontrôlés et inchangés ; non exécutés dans ces parcours et non remplacés par les binaires CI |

Dans la preview, les deux attentes se terminent par **All broadcast queues are idle!**. Les mesures donnent **MemTotal 4 014 272 kB**, **MemAvailable 2 220 108 kB avant installation** et **2 447 520 kB avant lancement**. Ces observations documentent le run réussi ; elles n’isolent pas l’effet causal de chaque correctif. **Le parcours signé a réussi en 4 Ko ; un parcours signé en 16 Ko reste non validé.** Les contrôles structurels 16 Ko de la release et l’exécution preview 16 Ko restent des preuves distinctes.

Preuves finales dans `parloya-play-deliverables/android-validation/run-48862656682/`, hors dépôt : **`Parloya-CI-48862656682-validation.md`**, **`release-user/play-smoke-release.json`**, **`PREVIEW_MEMORY_SUMMARY.json`**, **`COMPARISON.json`**. Rapport et archive sauvegardés durablement ; archive **1 115 623 octets**, SHA-256 **`1dc7dcbf68346b10c6bf2e073a66bf99f6263c8a56788d9a31738077d2639e25`**, **48 preuves originales** (27 preview, 21 release) et **8 synthèses**. Artefacts : preview **16564172829** (**742 321 octets**), preuves release **16562883129** (**369 152 octets**), livrables Play **16563058093** (**294 486 853 octets**, métadonnées seules consultées).

Les métadonnées CI confirment `com.sync30.parloya`, version **5.0.0**, versionCode **27**, cible **36** et certificat public d’importation SHA-256 **`28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`**, identique à celui des originaux. Les hashes CI ci-dessous proviennent des journaux du job `play` ; **les binaires CI n’ont pas été téléchargés pour un recalcul local**, contrairement aux originaux qui ont été recontrôlés.

| Binaire CI | Taille | SHA-256 rapporté par la CI |
| --- | --- | --- |
| AAB CI | **148 853 500 octets** | `b18c3060f00c744eafde4daf5975940a916d52b03d2d9e1b8a9400ceb5784343` |
| APK CI | **229 292 688 octets** | `09c232dcc1737ba07bd5ab4781ad0216303a212cb695cd523baba82cb62f5afe` |

Ces hashes sont **distincts** de ceux de l’AAB original `2fb8d973…` et de l’APK original `9d25528f…`, dont les empreintes complètes restent dans la table des artefacts locaux. La réussite CI ne constitue aucun import, test par la piste interne, examen ou publication Google Play.

### Documents légaux en ligne

**TESTÉ :** les deux pages répondent en **HTTP 200** et leurs octets correspondent exactement aux HTML préparés dans `play-store/`.

- Confidentialité : https://sync30.onrender.com/numerique/parloya/confidentialite.html
- Conditions d’utilisation : https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html
- Dépôt du site : `Chasmet/sync30`, commit `0317c84d17e070dce42e816aa08d906b2324da30`.
- Render : déploiement **live** `dep-dce1j37f3r2c73euau0g`.

La politique décrit aussi la sauvegarde Android (`allowBackup=true`) et l’export JSON vers un emplacement choisi, éventuellement cloud. Elle n’affirme pas que toutes les données ne peuvent jamais quitter l’appareil. Les détails et les références du corpus pour IARC figurent dans `play-store/DECLARATIONS.md` ; aucune classification n’a été inventée.

### Signature et conservation des clés

**FAIT :** clé d’importation dédiée créée, RSA 4096 / PKCS12 chiffré, alias public `parloya-upload`. Le fichier privé `parloya-upload.p12` et le fichier privé `Parloya-signature-recuperation-privee.json` sont sauvegardés durablement hors dépôt, dans l’espace de fichiers personnel de l’éditeur. Les retrouver par leur nom si l’environnement temporaire a été effacé. Ne jamais copier leur contenu dans les notes, le dépôt ou les journaux.

Certificat public d’importation SHA-256 : `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`.

**FAIT — configuration GitHub :** les quatre secrets `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS` et `PARLOYA_KEY_PASSWORD` ont été installés par l’interface `github.com`. Chaque sauvegarde a affiché **Repository secret added.**, puis les quatre noms ont été relus dans la liste finale. La clé `.p12` existante reste inchangée. Seuls les noms sont documentés, jamais les valeurs. **TESTÉ :** compilation signée et contrôles release terminés avec succès dans le run **48862656682**, y compris socket, `run-as` et flags runtime ; certificat public d’importation conforme.

**Historique de l’accès CI :** l’audit initial a constaté qu’aucune API de gestion des secrets n’était exposée par le connecteur GitHub disponible et que `gh` était présent mais non authentifié. La configuration a ensuite été réalisée et vérifiée par l’interface GitHub. Aucune valeur de secret n’est consignée dans ces notes.

La clé utilisée pour les tests est distincte. **Ne pas installer l’APK universel release `com.sync30.parloya` sur le téléphone de l’éditeur :** il est signé par la clé d’importation, qui ne doit pas être assimilée au futur certificat de signature d’application Google Play. Une clé de signature gérée par Google est prévue, mais ce choix n’est pas encore confirmé dans Console. Utiliser une variante de test séparée ou, après import confirmé, la piste interne Play. Ne jamais désinstaller une application existante pour résoudre un conflit de signature sans sauvegarde contrôlée.

### Blocages et reprise concrète

- **FAIT :** création de l’application Play confirmée sous le compte Organisation indiqué ci-dessus ; français de France et choix `App` / `Paid` confirmés. Reprendre cette application existante, sans en créer une autre.
- **BLOQUÉ pour l’import :** le premier plan a été observé avant un essai, sans transfert confirmé. Les commandes natives ont renvoyé `action_sent`, puis `input_result.ok=true`, mais la relecture montre toujours **BrowserChooserActivity**, **`foreground=false`**, Play **`selected=true` / `shown=false`**. **Action utilisateur nécessaire : ouvrir CHK → Navigateur classique → laisser Play Console visible, écran allumé.** Aucun nouveau transfert, aucun AAB importé et aucun test fonctionnel de l’application ou du microphone sur ce téléphone confirmés.
- **TESTÉ :** run **48862656682** terminé **success**, quatre jobs réussis ; release signée validée sur **API 36 `user` / `ro.debuggable=0` / 4 Ko**, OCR des réglages réussi, `appDebuggable=false`, `run-as` refusé et aucun socket DevTools. Les origines des échecs précédents restent documentées, sans leur attribuer une réussite ultérieure.
- **TESTÉ :** preview Android 16 / **16 Ko** réussie dans le run actuel **48862656682**, ainsi que dans les runs antérieurs `48821276124` et `48856835119` ; preuves distinctes de la release 4 Ko et des essais en échec. Aucun parcours signé 16 Ko ni exécution de l’AAB original n’est affirmé.
- **RESTANT À FAIRE :** résoudre la sélection native du fichier puis importer l’AAB signé existant dans le brouillon interne enregistré. Contrôler le package exact, le certificat, le versionCode et l’acceptation par Play. Le binaire local reste inchangé ; aucun import n’est encore effectué.
- **RESTANT À FAIRE :** renseigner le prix autorisé ; la seule tâche initiale encore ouverte est **Set the price of your app**. Les **178 cibles de diffusion** (**177 pays/régions + rest of world**) sont enregistrées, avec la France ciblée ; il s’agit d’une préparation de diffusion, sans disponibilité publique. Fiche française, huit visuels, coordonnées, catégorie et tags, IARC, public cible et sécurité des données sont enregistrés ; la proposition `2,99 €` n’est pas un accord.
- **RESTANT À FAIRE :** tester la piste interne, les ressources vocales disponibles, le microphone et la restauration des données, puis soumettre et suivre le statut réel. « Compilé », « importé », « soumis » et « publié » restent des états distincts.

---

## Historique séparé — livraison de l’APK de test antérieure

**Les sections ci-dessous conservent le point de reprise de la préversion `5.0.0-beta.1`. Elles ne décrivent pas l’état actuel de Parloya.** Les attentes de validation ou de préparation Play qui y figurent ont été remplacées par l’état actuel ci-dessus. Les résultats Android 35 de cette préversion ne valent pas résultat Android 16 du nouvel AAB.

**Dernière mise à jour : 11 décembre 2026 — heure de Paris.**

**FAIT :** la préversion `5.0.0-beta.1` a été compilée, testée sur émulateur Android 35 et publiée sur GitHub avec son APK, ses métadonnées et son SHA-256. La livraison vérifiée concerne uniquement l’application de test séparée. **Aucune version n’a été soumise ou publiée sur Google Play.** L’installation sur le téléphone de l’éditeur et la validation humaine des contenus et des voix restent à faire.

### Identité et traçabilité

| Élément | Valeur |
| --- | --- |
| Application | Sync 30 Langues, évolution de l’application Anglais+ |
| Éditeur | Sync 30 Numérique |
| Dépôt | [Chasmet/Application-anglais-](https://github.com/Chasmet/Application-anglais-) |
| Branche de travail | `work/multilingual-5.0` |
| Commit du code compilé | [`cf6df2e85089608156311556d6c0b09120a1ee78`](https://github.com/Chasmet/Application-anglais-/commit/cf6df2e85089608156311556d6c0b09120a1ee78) |
| Version du code / versionCode | `5.0.0-beta.1` / `26` |
| Package principal conservé | `com.chasmet.quizanglais` — aucune nouvelle APK principale livrée |
| Package de l’APK livrée | `com.chasmet.quizanglais.preview` |
| Version Android livrée | `5.0.0-beta.1-preview` |
| Nom affiché | Sync 30 Langues Test |
| Workflow final | [Run 48725891217](https://github.com/Chasmet/Application-anglais-/actions/runs/48725891217) — trois jobs réussis |
| Préversion GitHub | [v5.0.0-beta.1](https://github.com/Chasmet/Application-anglais-/releases/tag/v5.0.0-beta.1) — publique, prerelease |
| Dernière Release stable | `v3.9.1`, conservée comme `latest` |
| Distribution demandée | APK à essayer par l’éditeur |
| Google Play | Aucune opération de publication effectuée ; préparation future après validation |

La base de code précédemment auditée était `4.1.0` / `25`. La documentation finale est mise à jour après publication : son commit documentaire ne doit pas être confondu avec le commit de code compilé ci-dessus. Il est prévu avec `[skip ci]`, sans reconstruire ni déplacer le tag publié.

### Fichiers livrés et identité de l’APK

- [Télécharger l’APK](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk).
- [Métadonnées vérifiées JSON](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk.json).
- [Fichier de contrôle SHA-256](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk.sha256).

| Propriété vérifiée | Valeur |
| --- | --- |
| Nom de fichier | `Sync30-Langues-v5.0.0-beta.1-preview.apk` |
| Taille exacte | `229535269` octets |
| SHA-256 de l’APK | `953a8a247e6d949dde1de88172bbbfb6578424b500b3d7a127fc4f2a0e4c2ce9` |
| SHA-256 du certificat public | `525dab6161321b3024c94f46e44ec85631135b889463db8c887dcd6f6f077fb3` |
| Package / versionCode | `com.chasmet.quizanglais.preview` / `26` |
| Comparaison à une signature précédente | Non effectuée : signature historique absente, variante de test indépendante |

L’APK téléchargée depuis la Release a été relue et son hash contrôlé. La copie locale livrée possède le même SHA-256. Ces empreintes sont publiques ; aucune clé privée ni valeur de secret ne figure dans les notes ou les assets de la Release.

### Objectif fonctionnel réalisé

- Accueil présentant anglais, espagnol, français, arabe, allemand et wolof.
- Choix séparé de la langue parlée et de la langue à apprendre, soit 30 directions distinctes.
- Onze activités communes : parcours, quiz avec audio, lecture seule, vocabulaire, chiffres/alphabet, grammaire/verbes, conversations, oral, révision, défi quotidien et point de départ.
- Profils Moi/Yvane/Nelvin ; progression et séances séparées par profil et paire de langues.
- XP, étoiles, erreurs, reprise et sauvegarde ; ateliers anglais historiques conservés via `legacy-home.html`.
- Texte et interface adaptés au sens d’écriture arabe ; rendu RTL contrôlé à 393 px sans dépassement horizontal.
- Bouton Retour Android : retour de l’activité vers le cours, puis vers le choix des langues ; fermeture de la fenêtre de choix sans quitter l’accueil. Ces parcours ont été vérifiés dans l’APK installée sur émulateur.
- Corpus vérifié : 200 mots, 92 phrases, 20 dialogues, 8 fiches grammaticales par cible, 6 verbes × 9 formes par langue, nombres 0–100 et alphabets.

Les étapes pédagogiques ne correspondent pas à une certification CECRL. Ce contenu d’initiation reste soumis à une validation linguistique humaine avant une publication sur le Store.

### Audio

- Anglais : moteur Android correspondant à la langue, avec Kokoro hors ligne conservé comme option.
- Espagnol, français, arabe et allemand : sélection d’une voix Android de la langue demandée, sans substitution silencieuse par une voix d’une autre langue.
- Wolof : clips synthétiques intégrés à l’APK ; génération CPU via `scripts/generate-wolof-audio.py`, dépendances et révisions des modèles épinglées.
- La chaîne wolof utilise le modèle SpeechT5 déclaré MIT et cite les données d’apprentissage CC BY 4.0. Révisions, auteurs et méthode figurent dans [la notice audio](audio/wo/THIRD_PARTY_NOTICES.md).
- Pack complet vérifié dans la livraison : **510 entrées de manifeste, 481 MP3 distincts**, environ 4,382 Mo. La couverture des textes jouables et l’intégrité du pack embarqué ont été contrôlées.
- Lecture native wolof réussie sur Android 35 pour « Naka nga def? », avec callbacks `started` puis `done`.
- Ces contrôles techniques ne constituent pas une écoute humaine intégrale. Prononciation, rythme, naturel et qualité de toutes les voix restent à valider sur téléphone, notamment avec un locuteur wolof.
- Reconnaissance vocale : disponibilité et éventuel besoin de réseau dépendent du service Android. L’enregistrement local et la réécoute ne constituent pas une note automatique de prononciation ; le microphone physique reste à tester.

### Résultats vérifiés

Les résultats CI ci-dessous correspondent au [run final 48725891217](https://github.com/Chasmet/Application-anglais-/actions/runs/48725891217) et à l’APK du commit indiqué.

| Vérification | État et résultat |
| --- | --- |
| Vérification JavaScript | TESTÉ : `npm run check` réussi |
| Tests JavaScript | TESTÉ : **61 tests réussis** |
| Tests unitaires Android | TESTÉ : **4 tests JUnit réussis** |
| Compilation de l’APK | TESTÉ : compilation Android réussie |
| Android Lint | TESTÉ : **0 erreur, 7 avertissements** ; rapport conservé dans les artefacts du workflow |
| Rendu mobile | TESTÉ : contrôle local à 393 px, dont l’arabe en RTL |
| Pack wolof embarqué | TESTÉ : 481 MP3 / 510 entrées, pack complet |
| Contenu et identité de l’APK | TESTÉ : fichiers embarqués, package, version, certificat et SHA-256 contrôlés |
| Installation réelle sur émulateur | TESTÉ : APK installée et exécutée sous Android 35 |
| Parcours multilingues | TESTÉ : six cours, choix des langues sources, onze modules, questions et corrections |
| Navigation Retour | TESTÉ : activité → cours → accueil, et fermeture de la fenêtre de choix des langues |
| Lecture wolof Android | TESTÉ : démarrage et fin confirmés par le pont natif |
| Updater | TESTÉ : version native et retour de la recherche de mise à jour ; installation d’une mise à jour distincte non testée |
| Ateliers anglais historiques | TESTÉ : parcours et exercice de lecture conservés |
| Stockage | TESTÉ : persistance au rechargement ; migration depuis une ancienne APK principale non testée |
| Publication GitHub | FAIT : prerelease publique, APK + JSON + SHA-256 présents |
| Téléchargement de la Release | TESTÉ : hash du téléchargement et de la copie locale identiques à la valeur publiée |
| Installation sur téléphone de l’éditeur | RESTANT À FAIRE |
| Microphone physique et qualité sonore complète | RESTANT À FAIRE |
| Publication Google Play | NON EFFECTUÉE |

### Signature et canal de livraison

**BLOQUÉ pour une mise à jour du package principal :** la configuration de signature historique est absente. Aucune APK principale n’a donc été produite ou présentée comme une mise à jour compatible.

Le workflow contrôle uniquement la présence des secrets suivants, sans afficher leur valeur :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Une future APK principale ne pourra être livrée comme mise à jour compatible qu’après comparaison de son certificat avec celui de la Release stable précédente. Le package identique et un versionCode supérieur sont également exigés.

La livraison actuelle utilise **une APK `.preview` séparée**. Sa clé debug est propre au build ; sa pérennité n’est pas garantie. Ne pas annoncer une mise à jour en place de l’application principale, d’une ancienne preview ou d’un futur build de test. L’updater refuse une signature incompatible. L’installation de cette variante ne remplace pas l’application principale ni ses données. Ne pas résoudre une incompatibilité par une désinstallation sans sauvegarde contrôlée.

La préversion a été publiée avec `latest=false` et la dernière stable reste `v3.9.1`. Aucun ancien tag ni APK n’a été remplacé.

### Corrections techniques retenues

- Installation explicite de FFmpeg avant la génération wolof, pour rendre le build indépendant des outils préinstallés du runner.
- Lecture stricte des certificats `apksigner` dans les formats signataire numéroté et plage de SDK ; build-tools fixé à `35.0.0`, code retour obligatoire et diagnostics publics conservés en cas d’erreur.
- Bouton Retour Android et contrôles du WebView ajustés puis vérifiés sur l’APK installée ; artefacts de test et rapports conservés.

### Reste à faire après livraison

1. Installer cette APK de test sur le téléphone de l’éditeur et recueillir son acceptation ou ses corrections.
2. Essayer les six langues et plusieurs sens d’apprentissage ; vérifier les consignes, les contenus arabes et wolof, les dialogues et les étapes de difficulté.
3. Écouter les voix sur l’appareil, vérifier le microphone réel, la reconnaissance disponible, l’enregistrement et la réécoute ; tester les interruptions et le fonctionnement hors connexion.
4. Vérifier l’export puis la restauration d’une sauvegarde sur téléphone et consigner le résultat.
5. Préparer une publication Google Play seulement après validation : identité du produit, package public, signature durable, politique de confidentialité, SDK, permissions, déclarations, fiche et modèle de vente.

**Retour du test utilisateur : en attente.** Aucun résultat de test sur téléphone physique ni aucune validation humaine globale de prononciation ne doit être déduit du succès CI.

