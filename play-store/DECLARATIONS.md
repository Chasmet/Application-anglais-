# Parloya — éléments pour les déclarations Google Play

**État : préparé le 11 décembre 2026 à partir du code, sans soumission de formulaire par ce document.**

Application : **Parloya : 6 langues en jeu**. Éditeur : **Sync 30 Numérique**. Package public prévu : `com.sync30.parloya`. Variante concernée : `playRelease`. Les comportements d’une APK directe ou d’une préversion à package distinct ne doivent pas être recopiés dans la déclaration de la version Play.

La compilation, le manifeste fusionné, le contenu de l’AAB signé et les parcours sur appareil doivent confirmer ces constats avant de soumettre. Le présent audit décrit le code préparé ; il n’atteste ni une validation Google ni une publication.

## 1. Identité, accès et modèle commercial

| Rubrique | Élément factuel à reprendre |
| --- | --- |
| Nom | Parloya : 6 langues en jeu — 26 caractères |
| Catégorie proposée | Enseignement / Éducation, application d’apprentissage des langues |
| Publicité | Aucune publicité ni SDK publicitaire trouvé dans l’application |
| Accès | Tous les exercices sont accessibles sans compte, connexion, code, abonnement ou approbation extérieure |
| Accès au microphone | Facultatif ; refuser la permission n’empêche pas les activités écrites |
| Achat intégré | Aucun Billing SDK, achat intégré ni abonnement dans le code préparé |
| Prix du téléchargement | Choix commercial distinct à renseigner par l’éditeur ; aucun prix n’est fixé dans ces fichiers |
| Compte utilisateur | Aucun compte Parloya en ligne ; les profils sont des emplacements locaux de progression |
| Assistance | skypieachannel@gmail.com |
| Site | https://sync30.onrender.com/numerique/ |
| Confidentialité | https://sync30.onrender.com/numerique/parloya/confidentialite.html |
| Conditions | https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html |

Les pages légales doivent être accessibles publiquement en HTTPS, sans connexion, dans le navigateur et depuis les réglages de l’application. Les fichiers HTML fournis ne chargent ni script, ni police, ni média externe.

## 2. Données et flux réellement présents

| Donnée ou fonction | Traitement observé dans la variante Play | Conservation / destinataire | Preuve dans le dépôt |
| --- | --- | --- | --- |
| Préférences et progression | Langues, profil, points, résultats, révisions et reprise de séance | `localStorage` de la WebView privée, sans synchronisation applicative | `language-core.js`, `learning-core.js`, `language-course.js` |
| Profils | Libellés visibles « Moi », « Profil 2 », « Profil 3 », traduits selon la langue ; aucun nom réel demandé | Identifiants historiques internes conservés pour ne pas casser les sauvegardes | `language-core.js`, `learning-core.js`, tests `parloya-public.test.cjs` |
| Prise vocale de réécoute | Capture demandée par l’utilisateur, limite 60 secondes ; arrêt à la navigation / mise en arrière-plan | Dernière prise valide dans le cache privé ; pas de téléversement, pas dans l’export JSON | `LocalRecordingManager.java`, `MainActivity.java`, `audio-controller.js` |
| Reconnaissance vocale | `createOnDeviceSpeechRecognizer` uniquement dans Play ; exige Android 12+ et un service local disponible ; absence ou erreur → clavier / réécoute | Texte retourné traité par l’exercice sur l’appareil, pas de reconnaissance distante activée | `MainActivity.java` : `recognitionAvailable`, `ensureSpeechRecognizer`, `startNativeRecognition` |
| Texte lu à voix haute | Play exclut les voix nécessitant le réseau et les voix non installées ; vérifie aussi la voix réellement activée après `setVoice` | Traitement par la voix locale Android ; pas de repli réseau | `MultilingualAudioManager.java` : `usable`, `speakWithVoice` |
| Saisies personnelles possibles | Le convertisseur numérique accepte une saisie ; un ancien favori ou une sauvegarde restaurée peut contenir du texte libre | La restriction TTS locale est globale dans Play et couvre également ces textes | `chiffres.js`, `academie.js`, `learning-core.js`, `MultilingualAudioManager.java` |
| Audio wolof | Extraits intégrés et index local | Lecture des assets puis cache privé | `audio/wo/manifest.json`, `MultilingualAudioManager.java` |
| Voix anglaise Kokoro | Modèle et ressources embarqués ; wrapper sans client réseau ; dépendance KokoroJokobee 1.1.0 examinée lors de la préparation | Synthèse et cache audio sur l’appareil | `KokoroTtsManager.java`, `android/app/build.gradle` |
| Sauvegarde choisie | Export / import JSON par sélecteur de documents Android ; restauration confirmée par l’utilisateur | Destination choisie, éventuellement un fournisseur cloud ; fichier lisible, sans prise audio | `BackupManager.java`, `learning-core.js`, `settings.js` |
| Sauvegarde Android | `android:allowBackup="true"` | Android peut sauvegarder / restaurer des données selon les réglages système ; cache exclu de la sauvegarde automatique standard | `android/app/src/main/AndroidManifest.xml`, documentation Android [4] |
| Mise à jour Play | Le bouton ouvre la fiche Play ; aucune recherche GitHub ni installation externe dans le gestionnaire compilé pour Play | Google Play et l’application qui ouvre la fiche | `android/app/src/play/.../UpdateManager.java`, `settings.js` |
| Liens et assistance | Ouverture volontaire du site, de la politique ou d’un courriel ; pages HTTPS externes ouvertes hors de la WebView applicative | Navigateur, Play, service de courrier et hébergeur selon l’action choisie | `MainActivity.java`, `settings.html` |
| Analytique / publicité / identifiants publicitaires | Aucun collecteur d’audience, SDK publicitaire, identifiant publicitaire ou remontée automatique de plantage trouvé dans le code préparé | Aucun serveur applicatif de ce type | Revue des dépendances Gradle, des permissions et des appels réseau Web / natifs |

L’application principale déclare `INTERNET` et `RECORD_AUDIO`. La présence d’une permission Internet ne prouve pas une collecte. Inversement, l’absence d’un appel réseau dans le JavaScript ne suffirait pas à exclure les SDK et les moteurs vocaux : leurs chemins natifs sont inclus dans cet audit. `REQUEST_INSTALL_PACKAGES` est exclue de la variante Play ; contrôler son absence dans le manifeste final.

## 3. Sécurité des données : réponse préparée

**Conclusion du code préparé : aucune collecte applicative de données utilisateur hors de l’appareil n’est identifiée dans la variante Play.** Il n’y a pas de serveur de progression, de téléversement audio ni de repli vocal distant. Selon les définitions Google Play [1], le traitement effectué uniquement sur l’appareil n’est pas à déclarer comme une collecte.

Cette conclusion repose sur les gardes Play effectivement compilées. Ne pas l’appliquer à une variante directe qui permet un moteur vocal distant. La reconnaissance vocale Play ne repose pas sur une simple préférence hors ligne envoyée à un service ordinaire : le code sélectionne l’API dédiée sur l’appareil [2]. La synthèse filtre le critère réseau exposé par chaque voix [3].

Pour l’export, l’utilisateur choisit délibérément un fichier et un fournisseur. La notice dans les réglages l’informe qu’un emplacement cloud peut transférer ce fichier. Examiner ce cas avec l’exception Google de transfert attendu, déclenché par l’utilisateur [1] ; ne pas assimiler cet export à une synchronisation silencieuse. La sauvegarde système est expliquée séparément dans la politique. L’éditeur ne reçoit aucune copie par défaut.

Réponses préparées, à confronter au libellé exact de Console :

- Collecte ou partage applicatif de données personnelles : **non identifié pour le code Play audité**, sous réserve du binaire final et de l’examen des exceptions ci-dessus.
- Compte créé dans l’application : **non**. Les profils ne sont pas des comptes en ligne.
- Suppression : effacement des données dans Android ; copies exportées et sauvegardes système à gérer séparément. L’éditeur ne peut pas effacer à distance une progression qu’il ne reçoit pas.
- Chiffrement en transit : ne pas inventer une garantie globale ni cocher une certification qui n’a pas été obtenue. La réponse dépend des questions effectivement affichées après déclaration de l’absence de collecte.
- Audit de sécurité indépendant : aucune certification déclarée par ce travail.

Les échanges d’assistance volontairement envoyés par courriel relèvent du traitement d’assistance décrit dans la politique. La déclaration doit être réévaluée si un formulaire intégré, une synchronisation, de l’analytique, de la publicité ou un moteur audio distant est ajouté.

## 4. Public cible et enfants

Le produit contient des exercices de vocabulaire, d’alphabet et de lecture, plusieurs profils locaux, un mode d’interface enfant dans les anciens écrans anglais et des activités de conversation plus avancées. Il est donc conçu pour un **public mixte comprenant des enfants lecteurs, des adolescents et des adultes**, conformément au projet.

L’éditeur doit sélectionner les tranches d’âge qu’il vise effectivement. Proposition cohérente à examiner dans Console : **6–8, 9–12, 13–15, 16–17 et 18 ans et plus**, avec accompagnement possible pour les plus jeunes. Les exercices demandent de lire des consignes ; une conception spécifique pour les moins de 6 ans n’est pas établie par cet audit. Ne pas élargir les tranches uniquement pour augmenter la visibilité [5].

La présence d’enfants parmi les publics cibles rend les règles Families pertinentes [6]. Les faits utiles sont : absence de publicité, d’identifiant publicitaire, de réseau social, de messagerie, de publication publique des voix et de collecte d’identité ; microphone facultatif ; audio local dans Play. Le bouton « Mode enfant » change la présentation et n’est pas un système de contrôle parental. La permission Android reste demandée avant le microphone.

## 5. Classification IARC : faits à reporter au questionnaire

La classification finale est calculée par le questionnaire et les organismes compétents ; aucun âge PEGI, IARC ou label « approuvé par les enseignants » n’est attribué dans les éléments préparés [7].

| Sujet | Constat à reprendre sans transformer ce tableau en réponses automatiques |
| --- | --- |
| Nature | Apprentissage des langues avec jeux de mots et exercices pédagogiques |
| Communication entre utilisateurs | Aucune messagerie, aucun chat, aucun contenu publié par d’autres utilisateurs |
| Partage public | Aucun partage public d’enregistrement ou de profil ; seul l’export personnel de progression est proposé |
| Argent réel / hasard | Aucun pari, mise, récompense monétaire ou mécanisme de casino |
| Publicité / achats intégrés | Aucun dans la version décrite ; téléchargement payant éventuel traité à part |
| Contenu sensible | La revue du corpus n’a trouvé ni scène sexuelle, ni violence graphique, ni langage injurieux ; des mots et dialogues courants concernent notamment la santé, la pharmacie et la vie quotidienne |
| Santé | Les exemples de vocabulaire médical servent à apprendre une langue ; aucun diagnostic, suivi médical ou conseil clinique personnalisé |
| Localisation | Aucune permission ni fonctionnalité de localisation |
| Accès Internet | Liens externes vers l’éditeur, les documents légaux et Google Play ; pas de navigateur libre intégré ni de flux de contenu utilisateur |

Lire chaque question et ses exemples dans le formulaire en cours. Les questions qui portent sur les liens externes, la génération de contenu ou le contenu sensible peuvent avoir un libellé plus précis que ces rubriques. Conserver le récapitulatif et le classement effectivement obtenus après soumission.

### Précisions du corpus historique pour les questions IARC

La revue complémentaire de l’anglais historique a repéré une phrase sur l’arrêt du tabac dans `phrases-extra.js` : « He decided to give up smoking last year ». Le contexte encourage l’arrêt, mais il constitue bien une mention de cigarette si le questionnaire vise les simples références. Le tableau de verbes de `grammar-data.js` contient aussi `fight`, `hit`, `steal` et `kiss`, utilisés pour la conjugaison, sans scène d’agression ou de sexualité. `knife` apparaît comme objet de cuisine et `blood` comme mot du corps ; les termes `shoot` et `attack` sont placés dans le thème football.

Le dialogue fictif « Chez le médecin » de `adult-data.js` mentionne infection virale, antibiotiques et paracétamol, avec renvoi à la dose de la boîte. Il s’agit d’un échange pédagogique préécrit, pas d’un diagnostic personnalisé, mais ce contenu est plus substantiel qu’un simple mot de vocabulaire. Ne pas répondre « aucune référence sensible » sans examiner le libellé précis des questions. Les anciens modules restent accessibles depuis le parcours anglais ; le mode enfant change la présentation et ne filtre pas ce corpus.

Aucune scène graphique, sexualité explicite, grossièreté ou mécanisme de pari n’a été repéré par la revue. Ce constat ne constitue ni une classification attribuée ni une validation médicale du dialogue. Le corpus commun des six langues ne contient pas les références historiques énumérées ci-dessus.

## 6. Contrôles effectués et contrôles restants

**Effectué côté Web :** noms Parloya cohérents ; profils visibles génériques ; identifiants et format de sauvegarde conservés ; liens légaux présents ; interface Play sans téléchargement d’APK ; limites de la fiche contrôlées ; quatre tests publics ajoutés, suite combinée de 65 tests JS passée. Les documents légaux sont autonomes, sans ressource de suivi externe.

**À confirmer sur l’artefact final et dans Console :** package et certificat signés, versionCode, manifeste fusionné, exécution locale des deux chemins vocaux, absence d’updater externe Play, accès public des deux URL légales, fiche et visuels réels, tranches d’âge et résultat IARC, prix et pays, téléchargement / mise à jour par la piste interne. L’état réel de chaque étape doit être consigné dans les notes CHK par le responsable de publication.

## Sources primaires consultées le 11 décembre 2026

1. Google Play, définitions de collecte, de partage et cas particuliers : https://support.google.com/googleplay/android-developer/answer/10787469?hl=en
2. Android, `SpeechRecognizer`, dont reconnaissance sur l’appareil : https://developer.android.com/reference/android/speech/SpeechRecognizer
3. Android, `Voice.isNetworkConnectionRequired()` : https://developer.android.com/reference/android/speech/tts/Voice#isNetworkConnectionRequired()
4. Android, Auto Backup : https://developer.android.com/identity/data/autobackup
5. Google Play, public cible et tranches d’âge : https://support.google.com/googleplay/android-developer/answer/9867159
6. Google Play, Families : https://support.google.com/googleplay/android-developer/answer/9893335
7. Google Play, questionnaire et classification du contenu : https://support.google.com/googleplay/android-developer/answer/9859655?hl=en

Les constats de fonctionnement ci-dessus proviennent du dépôt ; les sources externes définissent les cadres de déclaration. Ils doivent être actualisés si le code ou les questions de Console changent.

## 7. Mise à jour du point de reprise — 11 décembre 2026

Cette section actualise l’état de préparation et de validation décrit plus haut. Elle ne constitue pas une attestation de soumission ou de publication.

### FAIT

- Produit **Parloya : 6 langues en jeu**, éditeur **Sync 30 Numérique** ; branche `work/parloya-play`.
- Source produit : `43663b92083d4f2b4217340b143bf7fdb777a7bd` ; workflow actuel : `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95`.
- AAB public compilé et signé localement : package `com.sync30.parloya`, version `5.0.0`, versionCode `27`, API cible `36`.
- Clé d’importation `.p12` et récupération privée sauvegardées durablement hors dépôt. La clé de test est distincte. Aucune valeur de secret n’est consignée ici.
- Pages confidentialité et conditions publiées sur l’infrastructure existante. Render indique le déploiement **live** `dep-dce1j37f3r2c73euau0g`, pour le commit `0317c84d17e070dce42e816aa08d906b2324da30` de `Chasmet/sync30`.

### TESTÉ

| Preuve | Résultat confirmé |
| --- | --- |
| `Parloya-5.0.0.aab` | `148856994` octets ; SHA-256 `2fb8d97369f2e3e9658dc4889d2f02b9dcdde987f0c5622149b085630b9bb099` |
| Signature AAB | **4 677 entrées signées** ; certificat d’importation SHA-256 `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679` |
| `Parloya-5.0.0-universal.apk` | `229292688` octets ; SHA-256 `9d25528fb8517bc99c08de7ab415ffe7fd9e0e5b89bc4767c3886cc94a902799` |
| Assets | Contenus intégrés et **481 MP3 wolof** vérifiés |
| Compatibilité structurelle 16 Ko | Alignement des ELF et du ZIP vérifié ; ne vaut pas résultat d’exécution sur émulateur |
| Variante Play | Release non débogable ; absence de `REQUEST_INSTALL_PACKAGES` et d’updater APK externe confirmée par les vérifications d’artefact |
| Tests Java / Lint | **4 tests Java réussis**, Lint réussi |
| Tests JavaScript | **65 tests réussis en CI** |
| [Run 48821276124](https://github.com/Chasmet/Application-anglais-/actions/runs/48821276124) | Jobs `verify`, `graphics` et `android_validation` réussis ; le job `play` échoue seulement au contrôle des secrets |
| Confidentialité | https://sync30.onrender.com/numerique/parloya/confidentialite.html — **HTTP 200**, octets identiques au HTML préparé |
| Conditions | https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html — **HTTP 200**, octets identiques au HTML préparé |

### BLOQUÉ / NON CONFIRMÉ

- **Création Play :** demandée une seule fois ; issue inconnue. Relire l’état de Console avant une nouvelle tentative. Aucun import d’AAB, aucune soumission et aucune publication ne sont confirmés.
- **CHK Android :** hors ligne ; aucun test sur le téléphone par ce canal n’est confirmé.
- **Secrets GitHub :** présence de `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS` et `PARLOYA_KEY_PASSWORD` non confirmée. La signature locale réussie ne valide pas cette configuration distante.
- **Prix et pays :** restant à fixer. La proposition de **2,99 € n’est pas validée** et ne doit pas être enregistrée comme un prix autorisé.

### RESTANT À FAIRE

Confirmer la création Console et l’identité du package, définir le français comme langue par défaut, vérifier les secrets nécessaires au workflow de signature, importer l’AAB, compléter les déclarations selon les formulaires réels, obtenir le classement IARC calculé, appliquer le prix et les pays autorisés, puis tester la piste interne avant soumission. La validation Android 16 / 16 Ko est terminée.

Ne pas installer l’APK universel release sur le téléphone de l’éditeur : son certificat est celui de la clé d’importation et ne doit pas être assimilé au futur certificat de signature d’application Google Play. Le choix prévu d’une clé de signature gérée par Google reste à confirmer dans Console. Préférer une variante de test séparée ou la piste interne, et préserver les données des applications déjà installées.

Le premier essai Android du run `48817859359` a échoué avant les parcours : l’émulateur API 36 / 16 Ko doté de 2 Go de RAM a tué le rendu WebView puis l’application par manque de mémoire. Le chargement natif ONNX 1.22.0 avait réussi. Le correctif `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` porte seulement les deux émulateurs à 4 Go ; aucun code produit ni contrôle n’a été modifié. Les preuves de cet essai sont conservées dans `android-validation/run-48817859359-failed/`. Le run `48821276124` a confirmé cette correction : les parcours prévus ont réussi.

**Résultat Android 16 / 16 Ko confirmé :**

- Job `android_validation` **150110622044**, état `success`, run `48821276124`, commit `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95`.
- Artefact **16542771701**, SHA-256 de l’archive vérifié : `109c76688564f7a4b8794c12638332813052a68d6844b533ae6b66a583d5d21b`. Rapports, journaux et captures dans `android-validation/run-48821276124-passed/`.
- Pages mémoire réelles de **16 384 octets**, ONNX **1.22.0** chargé ; six parcours, sélection de source, RTL, quiz/correction, onze modules, navigation Retour, ancien anglais, lecture wolof jusqu’au statut `done` et persistance après rechargement réussis.
- Aucune erreur JavaScript capturée ni exception fatale de l’application durant ces parcours. Quatre tests Java réussis ; lint : **0 erreur, 7 avertissements**.
- L’APK exécutée est la variante Play debug `com.sync30.parloya.preview`, SHA-256 `60dc8d5555aa073d3cc3a017348a3562cbf4340025a6af3d10929a100450ddbe`. L’AAB release local reste vérifié séparément. Leurs huit bibliothèques natives sont identiques par empreinte ; aucune égalité du pack audio régénéré en CI avec celui de l’AAB n’est affirmée.
- Ce résultat ne mesure pas la qualité humaine des voix, le microphone physique ni une mise à niveau sur le téléphone. Le job release CI `play` reste bloqué au contrôle initial des secrets.

Le suivi détaillé et l’historique de la préversion restent dans `CHK-NOTES.md`. Aucun import, classement, accord de prix ou succès de publication Google Play ne doit être déduit de ces contrôles techniques.
