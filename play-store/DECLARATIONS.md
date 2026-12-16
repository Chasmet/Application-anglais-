## Version 5.1.3 / 31

Essai de 24 heures consécutives dès la première ouverture, y compris application fermée. Les mentions de trois heures ci-dessous sont historiques. Vérifier la fiche et les déclarations avant diffusion.

# Addendum commercial 5.1.0 / 28 — 12 décembre 2026

**Cet addendum remplace les anciennes affirmations relatives aux achats et à l'accès.** Les sections historiques ci-dessous décrivent le code 27 et les déclarations déjà enregistrées, pas la nouvelle version. La version 28 intègre Google Play Billing 8.3.0, les produits `parloya_monthly` et `parloya_lifetime`, un compteur local de trois heures, et une interface adulte. Aucun achat ni abonnement réel n'est confirmé. La clé publique de licence doit être présente au build. Mettre à jour dans Play Console : achat numérique (IARC), accès examinateur après expiration, tarification gratuite, données de transaction traitées via le SDK Google Play Billing et obligations Families. Relire le questionnaire exact et les exceptions de collecte/partage avant d'enregistrer : ne pas reprendre automatiquement l'ancienne déclaration « aucune collecte ». Vérifier le comportement réel de restauration, résiliation, paiement en attente et remboursement avant soumission.

---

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

La classification finale est calculée par le questionnaire et les organismes compétents [7]. Aucune classification n’avait été supposée lors de la préparation ; les résultats effectivement obtenus dans Console sont consignés en section 7. Aucun label « approuvé par les enseignants » n’est revendiqué.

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
8. Chromium, `SharedStatics.java`, révision `930491ddf198e351de441a69f5555b9db5141863`, comportement de la désactivation du débogage WebView sur un système ou une application débogable : https://chromium.googlesource.com/chromium/src/+/930491ddf198e351de441a69f5555b9db5141863/android_webview/glue/java/src/com/android/webview/chromium/SharedStatics.java ; documentation complémentaire `net-debugging.md` également relue.
9. Chromium, gestion des violations seccomp : https://chromium.googlesource.com/chromium/src/+/master/sandbox/linux/seccomp-bpf-helpers/sigsys_handlers.cc
10. Noyau Android, commit `38447e018c92f6ae182067a02a6954fa92b33a73` : https://android.googlesource.com/kernel/common/+/38447e018c92f6ae182067a02a6954fa92b33a73 — sa présence dans l’image SDK utilisée n’est pas établie.
11. Android, images et gestion des AVD : https://developer.android.com/studio/run/managing-avds

Les constats de fonctionnement ci-dessus proviennent du dépôt ; les sources externes définissent les cadres de déclaration. Ils doivent être actualisés si le code ou les questions de Console changent.

## 7. Mise à jour du point de reprise — 11 décembre 2026

Cette section actualise l’état de préparation et de validation décrit plus haut. Elle ne constitue pas une attestation de soumission ou de publication.

### FAIT

- Produit **Parloya : 6 langues en jeu**, éditeur **Sync 30 Numérique** ; branche `work/parloya-play`.
- Application créée dans Play Console le 11 décembre 2026, sous le compte **Organisation `6943961586606925576`** ; application **`4974298646308903941`**. Tableau de bord : https://play.google.com/console/u/0/developers/6943961586606925576/app/4974298646308903941/app-dashboard.
- Langue par défaut **français de France (`fr-FR`)** et choix **`App` / `Paid`** confirmés. Package `com.sync30.parloya` disponible, vérification confirmée ; la correspondance avec le binaire doit encore être contrôlée à l’import.
- Zones de diffusion en production : tous les pays/régions proposés sélectionnés, **Save** effectué et sortie du mode édition confirmée ; filtre **Targeted (178)** et France **Targeted** vérifiés. Le détail de publication est **Add 177 countries / regions** + **Add rest of world**. Piste production toujours **Inactive**, sans release de production créée. Ces zones ciblées ne constituent aucune disponibilité publique actuelle.
- Vue **Publishing overview** relue à **20:35:57, heure de Paris** : **Changes not yet submitted for review**, bouton **Send app for review** désactivé. Les déclarations, la fiche et la catégorie restent enregistrées mais non soumises. **Managed publishing off** est resté à sa valeur par défaut. Aucun envoi de l’application à l’examen n’a eu lieu.
- Tableau de bord relu à **20:35, heure de Paris** : **13 / 14 tâches complètes** pour la configuration initiale ; seule tâche restante **Set the price of your app**. Préparation interne toujours **2 / 3**. Compte marchand existant. **Aucun AAB importé, aucune version soumise et aucune publication confirmée.** Aucun prix validé.
- Paramètres de la fiche : catégorie **App / Education** enregistrée ; tags **Grammar**, **Language education** et **Pronunciation** appliqués et confirmés.
- Coordonnées enregistrées et confirmées sur la page principale : `skypieachannel@gmail.com`, site `https://sync30.onrender.com/numerique/` ; téléphone facultatif laissé vide.
- Fiche française **enregistrée** : retour confirmé à **Store listings**, entrée **Default store listing** datée du **11 décembre 2026**, statut **Ready to send for review**. Textes exacts relus : titre **26 / 30**, description courte **74 / 80**, description longue **2 170 / 4 000** caractères.
- Huit visuels importés et acceptés dans Console : icône **512 × 512**, bannière **1 024 × 500**, six captures **1 080 × 1 920** ; compteur téléphone **6 / 8**.
- Déclaration IA des assets : seule la bannière, composition créative de l’assistant, est étiquetée. Les captures réelles de l’interface et l’icône SVG préexistante ne le sont pas. [Aide officielle Google sur l’étiquetage par asset](https://support.google.com/googleplay/android-developer/answer/17262077?hl=en) consultée ; **Label assets and submit** a enregistré les étiquettes, puis **Save** a enregistré la fiche. Aucun envoi de l’application pour examen n’est confirmé. La provenance des captures reste documentée dans `play-store/graphics/README.md`.
- Brouillon de version interne **`1`**, nommé **5.0.0 (27)**, enregistré avec ses notes françaises sur la piste **`4700885206958380441`**, route `/tracks/4700885206958380441/releases/1/prepare`. Confirmation **« Changes saved »** vérifiée ; piste **Inactive**, préparation interne désormais **2 / 3 étapes**, avec brouillon et sélection des testeurs enregistrés. Ce nom de brouillon ne signifie pas qu’un AAB a été importé.
- Relecture Play à **20:35, heure de Paris** : brouillon interne **1** rouvert, bouton **Upload** visible, aucun AAB et `foreground=false` toujours signalé. Aucun transfert n’est déduit de cette observation.
- Observation plus récente à **19:47:28 UTC** : **`foreground=true`**, bon brouillon interne et bouton **Upload** visible. La tentative native suivante **`parloya-aab-native-foreground-20261211-1948`**, tâche **`2345166bbdf58a16f2c9e98d88e4afd0e89a`**, échoue pourtant avant transmission : état `unconfirmed`, vérification serveur négative, sélecteur non ouvert et **aucun fichier envoyé**. Le relevé de premier plan avant l’essai n’a pas confirmé l’ouverture du sélecteur pendant l’essai. Aucun AAB importé ni aucune soumission.
- Le clic natif direct sur **Upload** a ensuite renvoyé **`action_sent`**, sans ouverture de sélecteur confirmée. CHK est repassé à **`foreground=false`** ; observation native **BrowserChooserActivity**, « Navigateur classique ». Une nouvelle demande asynchrone à l’éditeur demande d’ouvrir **Navigateur classique** et de laisser Play Console visible. Aucun fichier envoyé.
- Dernière commande sémantique native documentée (`agent_input`, clavier `operation=click` sur **Navigateur classique**) : `action_sent` et `input_result.ok=true`, mais la relecture indépendante montre toujours **BrowserChooserActivity**, **`foreground=false`**, Play **`selected=true` / `shown=false`**. Aucun retour réel au navigateur visible ni nouveau transfert AAB confirmé. **Action utilisateur nécessaire : ouvrir CHK → Navigateur classique → laisser Play Console visible, écran allumé.**
- Liste **Testeurs Parloya Sync 30** créée avec l’adresse principale du propriétaire (**1 utilisateur**), puis sélection enregistrée sur la piste interne. La liste Rush Studio n’a été ni sélectionnée ni modifiée.
- Règles de confidentialité : URL `https://sync30.onrender.com/numerique/parloya/confidentialite.html` enregistrée dans Console, avec confirmation **« Change saved. Send for review »**.
- Accès à l’application / Sign in details : **No restriction** enregistré avec la même confirmation, route `/app-content/testing-credentials`. Le libellé « Send for review » propose l’étape suivante ; aucun envoi pour examen n’est confirmé.
- Publicité / Ads : **No** enregistré, avec confirmation **« Change saved. Send for review »**.
- Application gouvernementale / Government : **No** enregistré, avec la même confirmation.
- Fonctionnalités financières / Financial : **No features** enregistré ; étape 2 sans documentation supplémentaire ; même confirmation.
- Fonctionnalités de santé / Health : **No health features** enregistré ; application d’apprentissage des langues sans service de santé ; même confirmation. Les éléments du corpus historique décrits en section 5 ont été examinés dans le questionnaire IARC ; leurs déclarations et les classements obtenus figurent ci-dessous.
- Statut professionnel / Trader : **Yes**, valeur héritée ; URL `https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html` enregistrée pour les conditions, avec la même confirmation. Aucun statut de vérification supplémentaire n’est déduit de cette valeur.
- Public cible : **6–8, 9–12, 13–15, 16–17 ans et 18 ans et plus** sélectionnés et enregistrés ; aucune tranche avant 6 ans sélectionnée. L’attestation standard relative aux obligations de protection des enfants a été cochée après audit ; l’absence de publicité est reprise de la déclaration déjà enregistrée.
- Teacher Approved : option **Include** sélectionnée pour examen. **Aucune approbation par les enseignants ni aucun badge ne sont obtenus ou revendiqués.**
- Sécurité des données : après enregistrement du public cible, **sauvegarde définitive confirmée** par **« Change saved. Send for review »**. Aperçu sans blocage, réponses **aucune collecte / aucun partage**, engagement **Play Families Policy : Yes** et URL de confidentialité correcte vérifiés. Le précédent blocage de sauvegarde est résolu ; aucun envoi de l’application pour examen n’est déduit de cette confirmation.
- IARC : questionnaire de catégorie **All Other App Types** terminé, résultat enregistré et statut **Completed** confirmé, page `content-rating-overview?applied=true`. La mention **Submitted Dec 11, 2026, 7:06 PM** correspond à l’heure affichée par Console ; l’identifiant de certificat est encore **« - »**. Cette soumission concerne uniquement IARC, aucune version de production de l’application.
- Source produit : `43663b92083d4f2b4217340b143bf7fdb777a7bd` ; workflow initial : `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` ; contrôle release : `ae52acb073b475e4a136e240428602206180de37` ; image Play Store : `8035f7fe43447f2dc35377ec73ce7ab5b67447b1` ; repli OCR : `b2ebcfe8df20500ac568fae1bd064ec0e6909ce5` ; préparation du clic preview : `ddd30b1c4106465cbaf66cdef8c3341b7d294d44` ; attente des broadcasts actuelle : `e20be4c5938a852b521d3e1322b184719b10a178`.
- AAB public compilé et signé localement : package `com.sync30.parloya`, version `5.0.0`, versionCode `27`, API cible `36`.
- AAB et huit PNG transférés dans l’espace privé CHK : `Parloya-PlayStore-5.0.0/Parloya-5.0.0.aab` et `Parloya-PlayStore-5.0.0/visuels/`. Il s’agit d’un transfert vers CHK, pas d’un téléversement Google Play.
- Clé d’importation `.p12` et récupération privée sauvegardées durablement hors dépôt. La clé de test est distincte. Aucune valeur de secret n’est consignée ici.
- Secrets GitHub `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS` et `PARLOYA_KEY_PASSWORD` installés par l’interface `github.com`. Chaque sauvegarde a affiché **Repository secret added.** ; les quatre noms ont été relus dans la liste finale. La clé `.p12` existante reste inchangée, sans valeur de secret dans les notes.
- Job `play` **150113480154** du run **48821276124** relancé seul par API ; demande acceptée (`success: true`), puis job **150218378196** observé. Contrôle des quatre secrets, compilation signée et vérifications manifeste / certificat / 16 Ko réussis. Les **six parcours multilingues réussis sont ceux de la variante preview** ; l’**APK release signé de la CI** a été parcouru sur l’accueil, la sélection des langues, le cours espagnol et son exercice, les retours et les réglages. Aucun de ces parcours ne doit être attribué à l’AAB original signé localement. Le job a échoué uniquement sur l’assertion d’absence de socket WebView dans `smoke-play-release.py`.
- Correctif du contrôle commité sous **`ae52acb073b475e4a136e240428602206180de37`** : assertion stricte maintenue sur Android `user`, limite de l’image `userdebug` explicitée. Run **48853641207** terminé en **failure** : jobs `verify` **150225443912**, `graphics` **150225443270** et `android_validation` **150225781202** réussis ; job `play` **150228154046** en échec après compilation et contrôles du bundle réussis. Les six parcours preview et la lecture wolof ont réussi ; l’APK release du nouvel essai n’est pas validé et ses assertions runtime anti-débogage n’ont pas été atteintes.
- Validation commitée sous **`8035f7fe43447f2dc35377ec73ce7ab5b67447b1`** : image API 36 Play Store, exigences `user` / `ro.debuggable=0`, journaux WebView et d’empreinte système, tous les contrôles de plantage maintenus. Run **48856835119**, démarré à **20:18:51 heure de Paris**, terminé en **failure** : `verify` **150236771009**, `graphics` **150236770646** et `android_validation` **150237063743** réussis ; `play` **150239497171** échoué à l’attente UIAutomator du bouton de la fiche Play dans les réglages. L’environnement release est réellement **`user` / `ro.debuggable=0` / 4 096 octets** ; les contrôles finaux socket / `run-as` / flags ne sont pas atteints et la release complète n’est pas validée.
- Repli OCR commité et poussé sous **`b2ebcfe8df20500ac568fae1bd064ec0e6909ce5`** ; run **48859456431** échoué dans la preview **150246206253**, Play **150248920798** ignoré. Le repli OCR et les contrôles release n’ont donc pas été exécutés sur ce run.
- Correctif de préparation du clic preview **`ddd30b1c4106465cbaf66cdef8c3341b7d294d44`**, commité et poussé, sans code app modifié. Run **48861250383** lancé à **20:43:37 Paris**, terminé en échec preview : verify (**65 tests**) et graphics réussis, Android **150252575201** échoué après mise à mort du renderer par LMKD ; Play **150255124981** ignoré.
- Correctif CI seul **`e20be4c5938a852b521d3e1322b184719b10a178`** commité et poussé : attente de fin des broadcasts bornée à 60 secondes avant installation / lancement, journaux mémoire et uptime ; aucun code app modifié. Run **48862656682** confirmé **completed / success**, quatre jobs réussis, dernière mise à jour **20:01:44 UTC / 21:01:44 Paris**. Preview 16 Ko et parcours release ciblé 4 Ko validés ; détails et limites ci-dessous.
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
| Tests JavaScript | **65 tests réussis dans le run 48853641207** |
| [Run 48821276124](https://github.com/Chasmet/Application-anglais-/actions/runs/48821276124) | Jobs `verify`, `graphics` et `android_validation` réussis ; première tentative `play` échouée au contrôle des secrets, configuration résolue. Relance **150218378196** : secrets, compilation signée, manifeste / certificat / 16 Ko réussis ; six parcours **preview** et parcours **release ciblé** distincts, puis échec de l’assertion de socket WebView sur `userdebug` |
| [Run 48853641207](https://github.com/Chasmet/Application-anglais-/actions/runs/48853641207) | **Failure** ; `verify` **150225443912**, `graphics` **150225443270** et `android_validation` **150225781202** réussis. `play` **150228154046** échoué au démarrage release après compilation et contrôles du bundle réussis ; contrôles runtime anti-débogage non atteints |
| Preuves du run 48853641207 | Rapport `Parloya-CI-48853641207-diagnostic.md` et archive sauvegardés durablement hors dépôt, **version 1** enrichie du diagnostic seccomp ; archive **1 478 743 octets / 32 fichiers**, SHA-256 `9a9af9886f22be8c1add25392e45f94a12bc42d70c8a2010d7d50395adba35c4` ; artefact GitHub **16558469988** |
| [Run 48856835119](https://github.com/Chasmet/Application-anglais-/actions/runs/48856835119) | **Failure** ; `verify` **150236771009**, `graphics` **150236770646** et `android_validation` **150237063743** réussis. `play` **150239497171** échoué sur l’attente UIAutomator des réglages ; bouton visible sur la capture, contrôles finaux non atteints |
| Preuves du run 48856835119 | Rapport `Parloya-CI-48856835119-diagnostic.md` et archive sauvegardés durablement hors dépôt ; archive **1 971 692 octets**, SHA-256 `ee4146acf782f2883dc148f3fe81c54770cb2f80b2dc34d323de65501826b6af` ; **41 preuves et 8 synthèses**, artefacts **16562016506** release et **16561441348** preview 16 Ko |
| [Run 48859456431](https://github.com/Chasmet/Application-anglais-/actions/runs/48859456431) | **Failure** dans `android_validation` **150246206253**, après les six parcours preview et le wolof ; ancien anglais bloqué après « 5 questions », persistance finale non atteinte. Play **150248920798** ignoré ; aucun contrôle release exécuté |
| [Run 48861250383](https://github.com/Chasmet/Application-anglais-/actions/runs/48861250383) | **Failure** preview **150252575201**, avant le premier cours complet : LMKD tue le renderer, puis l’application meurt et CDP se ferme. Verify / graphics réussis, Quick5 non atteint, Play **150255124981** ignoré |
| Preuves du run 48861250383 | Rapport et archive sauvegardés durablement hors dépôt, dossier `run-48861250383-preview-failed` ; archive **847 093 octets**, SHA-256 `4eb2a9846534e2d742d06c1d6ff306368a90a7564dd638a54c327f66dd6a61be` |
| [Run final 48862656682](https://github.com/Chasmet/Application-anglais-/actions/runs/48862656682) | **Completed / success**, commit `e20be4c5938a852b521d3e1322b184719b10a178` ; `verify` **150257462325**, `graphics` **150257463149**, `android_validation` **150257631303** et `play` **150260395471** tous réussis ; dernière mise à jour **20:01:44 UTC / 21:01:44 Paris** |
| Preuves finales du run 48862656682 | Rapport `Parloya-CI-48862656682-validation.md`, JSON et archive sauvegardés durablement hors dépôt ; **1 115 623 octets**, SHA-256 `1dc7dcbf68346b10c6bf2e073a66bf99f6263c8a56788d9a31738077d2639e25` ; **48 preuves originales et 8 synthèses** |
| Confidentialité | https://sync30.onrender.com/numerique/parloya/confidentialite.html — **HTTP 200**, octets identiques au HTML préparé |
| Conditions | https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html — **HTTP 200**, octets identiques au HTML préparé |
| Accès CHK Android | Dernière relecture : **BrowserChooserActivity**, **`foreground=false`**, Play **`selected=true` / `shown=false`**, malgré commande native acceptée ; action utilisateur pour rendre Play réellement visible encore nécessaire |
| Fichiers transférés vers CHK | Vérifiés sur le téléphone : AAB de **148 856 994 octets**, SHA-256 identique à la valeur ci-dessus ; **8 / 8 empreintes PNG concordantes** |

### Diagnostic release du run 48853641207

Le démarrage est indiqué `Displayed` en **2,111 secondes**, puis le renderer **WebView 133.0.6943.137**, PID **5290**, se termine par **SIGSEGV** sur le thread **Metrics Backgro**. La pile passe par `libmonochrome`, ART, `KernelSupportsUffd`, `MarkCompact` et `MetricsReporter`. Parloya, PID **5234**, se termine ensuite par **SIGTRAP**, le plantage renderer n’étant pas pris en charge. Capture et XML montrent Nexus Launcher ; l’attente de 45 secondes se termine sur `Release screen missing: Apprendre l’espagnol`. Aucun JSON de réussite release ni capture d’accueil release n’est disponible pour cet essai.

L’analyse raffinée relève `cr_seccomp` **CRASHING**, `nr=0x143`, `arg1=0x80001` : appel **`userfaultfd` x86_64**, suivi du SIGSEGV volontaire de Chromium [9]. Le code du gestionnaire consulté est celui de la branche principale ; **le binaire WebView 133 exact n’a pas été symbolisé**. La pression mémoire concomitante n’est pas établie comme cause. Le commit noyau relatif à la réactivation ne prouve pas qu’il est livré dans l’image SDK utilisée [10]. Les preuves sont dans `parloya-play-deliverables/android-validation/run-48853641207-release-failed/`, hors dépôt. Les métadonnées AAB / APK CI ont les mêmes hashes que la relance précédente, mais restent distinctes des originaux, recontrôlés et inchangés.

Le commit **`8035f7fe43447f2dc35377ec73ce7ab5b67447b1`** configure la validation sur l’image API 36 **`google_apis_playstore`** [11], avec vérification effective **build `user` / `ro.debuggable=0`**, journal de version WebView et d’empreinte système, et maintien de tous les contrôles de plantage. Aucun code produit n’est modifié. La **preview 16 Ko** et les **alignements statiques release 16 Ko** restent des validations distinctes et requises. **Un parcours de l’APK signé en 16 Ko n’est pas validé** ; le résultat du run suivant est détaillé ci-dessous avec sa taille réelle de page.

### Essai release `user` du run 48856835119

L’environnement réellement relevé est **`user` / `ro.debuggable=0`**, pages **4 096 octets**, WebView **133.0.6943.137**. Le parcours de l’APK release signé a franchi accueil, sélection, cours espagnol, exercice et deux retours. La capture montre les **Réglages** et le bouton **Ouvrir Google Play**. Aucun marqueur de plantage ou de refus seccomp n’a été relevé. La preview 16 Ko a réussi ses six parcours et la lecture wolof, job **150237063743**.

Le job `play` **150239497171** avait échoué uniquement à l’attente UIAutomator de ce bouton : le XML ne contenait qu’un nœud WebView « Réglages », sans descendants. Les contrôles suivants — **socket WebView, `run-as`, flags runtime** — n’avaient pas été exécutés ; cet essai ne validait donc pas le parcours release complet. Le résultat réussi du run ultérieur `48862656682` est documenté séparément. Ce parcours signé en **4 Ko** ne constitue pas un parcours signé en **16 Ko**.

Le correctif **`b2ebcfe8df20500ac568fae1bd064ec0e6909ce5`**, commité et poussé, ajoute un repli **OCR Tesseract, PSM 6**, uniquement pour la WebView UIAutomator sans descendants, afin de vérifier le texte **Ouvrir Google Play**. Capture native, texte OCR et méthode sont conservés dans les preuves / le JSON. **Test local positif sur la capture réelle des réglages et négatif sur l’accueil réussi.** Aucun clic OCR, aucun JavaScript ni changement de l’application. Tous les contrôles `user` / `ro.debuggable=0`, socket, `run-as`, flags, plantages, preview 16 Ko et alignements release 16 Ko sont maintenus. Le run **48859456431** s’est arrêté dans la preview avant toute exécution du repli OCR ou des contrôles release.

Rapport et archive dans `parloya-play-deliverables/android-validation/run-48856835119-user-release/`, hors dépôt et sauvegardés durablement. Artefacts téléchargés **16562016506** release et **16561441348** preview 16 Ko ; visuels **16559714977**, métadonnées seules consultées. Les originaux AAB / APK ont été recontrôlés et restent inchangés.

### Échec preview 48859456431 et nouveau jalon

Le job `android_validation` **150246206253** a réussi les six parcours preview et la lecture wolof, puis échoué en attendant les quatre réponses de l’ancien anglais après un clic sur **5 questions**. La capture et le DOM restent sur la préparation ; `errors=[]`, aucun marqueur de plantage ou de refus seccomp relevé. Persistance finale non atteinte ; job Play **150248920798** ignoré. Les originaux restent inchangés.

Le correctif **`ddd30b1c4106465cbaf66cdef8c3341b7d294d44`** attend **`document.readyState=complete`** avant un **seul clic**, comme la navigation, et conserve `readyState` en cas d’échec. La course d’initialisation est **plausible, non prouvée sur l’essai échoué**. Aucun code app modifié. Seules **la compilation Python et `git diff --check`** ont été effectuées localement pour cette correction : **pas de reproduction locale dans Chromium**, qui est indisponible.

Le run **48861250383**, démarré à **20:43:37 Paris**, échoue avant le premier cours complet : **LMKD tue le renderer PID 3133**, puis WebView met fin à l’application **PID 2949**. La fermeture CDP en est la **conséquence**, distincte du refus seccomp ancien. Verify (**65 tests**) et graphics réussis ; **Quick5 non atteint**, Play **150255124981** ignoré, OCR et contrôles release non exécutés. Rapport et archive sauvegardés durablement dans `parloya-play-deliverables/android-validation/run-48861250383-preview-failed/`, hors dépôt ; originaux AAB / APK inchangés.

### Validation finale du run 48862656682

Le correctif CI seul **`e20be4c5938a852b521d3e1322b184719b10a178`** ajoute **`am wait-for-broadcast-idle --flush-broadcast-loopers`**, borné à **60 secondes** avant installation et lancement, ainsi que les journaux **meminfo / uptime**. Syntaxe Bash et diff vérifiés, source Android 16 de la méthode consulté ; aucun code app modifié. Le run **48862656682**, lancé à **20:51:43 Paris**, est confirmé **completed / success** par ses preuves et l’API GitHub, dernière mise à jour **20:01:44 UTC / 21:01:44 Paris**. Ses quatre jobs sont réussis.

| Périmètre | Résultat confirmé |
| --- | --- |
| Preview, job **150257631303** | Six parcours, lecture wolof, ancien anglais et persistance réussis en **16 384 octets** |
| APK release CI, job **150260395471** | API **36**, **`user` / `ro.debuggable=0`**, pages **4 096 octets** ; accueil, sélection, cours espagnol / exercice, retours et réglages réussis |
| Sécurité release CI | `appDebuggable=false`, `run-as` refusé pour package non débogable, aucun socket DevTools WebView, absence de `REQUEST_INSTALL_PACKAGES` |
| Réglages | OCR ciblé **Ouvrir Google Play** utilisé avec succès ; preuves et méthode conservées, aucun clic OCR ni JavaScript |
| Originaux | AAB / APK recontrôlés et inchangés, distincts des binaires CI ; aucune exécution de l’AAB original affirmée |

Les deux attentes de la preview terminent par **All broadcast queues are idle!**. Mesures : **MemTotal 4 014 272 kB**, **MemAvailable 2 220 108 kB avant installation**, **2 447 520 kB avant lancement**. Elles décrivent cet essai réussi, sans isoler l’effet causal de chaque correctif. **Le parcours signé a réussi en 4 Ko ; aucun parcours signé en 16 Ko n’est validé.** Les contrôles structurels release 16 Ko et l’exécution preview 16 Ko restent des preuves distinctes.

Dossier final `parloya-play-deliverables/android-validation/run-48862656682/`, hors dépôt : **`Parloya-CI-48862656682-validation.md`**, **`release-user/play-smoke-release.json`**, **`PREVIEW_MEMORY_SUMMARY.json`**, **`COMPARISON.json`**. Rapport et archive sauvegardés durablement. Archive **1 115 623 octets**, SHA-256 **`1dc7dcbf68346b10c6bf2e073a66bf99f6263c8a56788d9a31738077d2639e25`**, **48 preuves originales** (27 preview, 21 release) et **8 synthèses**. Artefacts : **16564172829** preview (**742 321 octets**), **16562883129** preuves release (**369 152 octets**), **16563058093** livrables Play (**294 486 853 octets**, métadonnées seules consultées).

Identité CI : `com.sync30.parloya`, **5.0.0 / 27**, cible **36**, certificat public d’importation SHA-256 **`28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`**, identique à celui des originaux. Métadonnées du job : AAB CI **148 853 500 octets**, SHA-256 **`b18c3060f00c744eafde4daf5975940a916d52b03d2d9e1b8a9400ceb5784343`** ; APK CI **229 292 688 octets**, SHA-256 **`09c232dcc1737ba07bd5ab4781ad0216303a212cb695cd523baba82cb62f5afe`**. **Les binaires CI n’ont pas été téléchargés pour recalcul local** ; leurs empreintes proviennent des journaux. Les originaux ont bien été recontrôlés : hashes `2fb8d973…` et `9d25528f…` inchangés, complets dans les tables précédentes. Cette réussite CI ne constitue ni import dans Play, ni installation par la piste interne, ni soumission, ni publication.

### Classification IARC obtenue dans Console

| Organisme / territoire | Classement réellement affiché |
| --- | --- |
| Brésil | Tous âges |
| ESRB | **Everyone** |
| PEGI | **3** |
| USK | Tous âges ; descripteur **Contents for Different Age Groups** |
| IARC générique | **3+** |
| Russie | **3+** |
| Corée du Sud | **3+** |

Le récapitulatif déclare **Medical Drugs : Reference / Rarely** et **Tobacco : Reference / Rarely** pour les références pédagogiques du corpus historique. Violence, peur, sexualité, paris, langage offensant, humour grossier, contenu utilisateur, contenu en ligne, vente de produits soumis à une limite d’âge, localisation, achats numériques, récompenses en argent et navigateur sont déclarés **No** ; fonction principalement éducative **Yes**. Les termes grammaticaux et anatomiques ont été distingués d’actes ou de scènes de violence représentés. Ces réponses ne reviennent pas à affirmer une absence totale de référence sensible.

Le message générique ESRB Teen+ précédemment affiché dans le formulaire du public cible, avant achèvement d’IARC, n’était pas un classement réel. Le résultat effectivement obtenu est **ESRB Everyone**.

### BLOQUÉ / NON CONFIRMÉ

- **Envoi à l’examen Google :** bouton **Send app for review** désactivé ; message officiel **To send changes for review, complete the required steps in the app dashboard**. Les modifications restent enregistrées mais non soumises.
- **Lien d’adhésion aux tests :** pas encore disponible, **Copy link** désactivé ; piste interne toujours inactive et sans AAB.
- **Import AAB :** premier plan observé avant un essai, sans sélecteur ni transfert confirmés pendant celui-ci. La dernière commande native renvoie `action_sent` et `input_result.ok=true`, mais la relecture montre toujours **BrowserChooserActivity**, **`foreground=false`**, Play **`selected=true` / `shown=false`**. **Action utilisateur nécessaire : ouvrir CHK → Navigateur classique → laisser Play Console visible, écran allumé.** Aucun nouveau transfert lancé, aucun AAB importé, aucun déploiement interne ni rejet du binaire par Google établi.
- **Reprise de l’import CHK :** l’AAB dépasse les replis JavaScript de 32 Mio et flux local de 64 Mio du connecteur ; il exige la voie native `content://`. L’absence de callback `onShowFileChooser` après 4,5 secondes explique l’échec constaté. Vérifier le premier plan, relever le sélecteur exact et utiliser un nouvel identifiant d’opération ; l’ancien rejoue le journal d’échec. Analyse du connecteur au commit `be30b431c9e9e16911056ea4695e4c75b00c01e3` de `Chasmet/CHK-Agent-Browser`, détaillée dans `CHK-NOTES.md`.
- **Téléphone :** l’accès navigateur CHK Android est rétabli, mais aucun test fonctionnel de Parloya ni du microphone sur le téléphone par ce canal n’est confirmé.
- **Prix :** restant à fixer. La proposition de **2,99 € n’est pas validée** ; la demande de décision asynchrone reste sans réponse. Ne pas enregistrer cette proposition comme un prix autorisé. Les 178 cibles de diffusion (**177 pays/régions + rest of world**) sont déjà enregistrées, avec la France ciblée, sans publication.

### RESTANT À FAIRE

Rendre Play Console réellement visible dans **CHK → Navigateur classique**, écran allumé, puis résoudre l’ouverture native du sélecteur avant d’importer l’AAB original signé et de contrôler package, certificat, versionCode et acceptation par Play. La validation CI du run **48862656682** est terminée et ses preuves conservées : elle sépare preview 16 Ko, alignements structurels release 16 Ko et parcours signé en 4 Ko, sans affirmer un parcours signé 16 Ko ou une exécution de l’AAB original. Appliquer le prix autorisé, rendre la version interne disponible puis vérifier son lien d’adhésion et tester son installation, les ressources vocales, le microphone et la préservation des données avant soumission. Les 178 cibles de diffusion (**177 pays/régions + rest of world**), la liste dédiée de testeurs, la fiche française, les huit visuels, les coordonnées, la catégorie et les tags, la confidentialité, l’absence de restriction d’accès, de publicité, de statut gouvernemental, de fonctionnalités financières et de fonctionnalités de santé sont enregistrés ; IARC, public cible et sécurité des données sont terminés. La configuration initiale reste à **13 / 14** et la préparation interne à **2 / 3** au dernier contrôle, sans activation de piste ni acceptation d’AAB. Production inactive, aucune release créée et aucune disponibilité publique. Le statut Trader hérité, l’URL des conditions et la sélection Teacher Approved pour examen sont consignés, sans approbation ni badge obtenu. Les originaux restent inchangés ; aucune soumission ou publication n’est déduite du succès CI.

Ne pas installer l’APK universel release sur le téléphone de l’éditeur : son certificat est celui de la clé d’importation et ne doit pas être assimilé au futur certificat de signature d’application Google Play. Le choix prévu d’une clé de signature gérée par Google reste à confirmer dans Console. Préférer une variante de test séparée ou la piste interne, et préserver les données des applications déjà installées.

Le premier essai Android du run `48817859359` a échoué avant les parcours : l’émulateur API 36 / 16 Ko doté de 2 Go de RAM a tué le rendu WebView puis l’application par manque de mémoire. Le chargement natif ONNX 1.22.0 avait réussi. Le correctif `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` porte seulement les deux émulateurs à 4 Go ; aucun code produit ni contrôle n’a été modifié. Les preuves de cet essai sont conservées dans `android-validation/run-48817859359-failed/`. Le run `48821276124` a confirmé cette correction : les parcours prévus ont réussi.

**Résultat Android 16 / 16 Ko confirmé :**

- Job `android_validation` **150110622044**, état `success`, run `48821276124`, commit `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95`.
- Artefact **16542771701**, SHA-256 de l’archive vérifié : `109c76688564f7a4b8794c12638332813052a68d6844b533ae6b66a583d5d21b`. Rapports, journaux et captures dans `android-validation/run-48821276124-passed/`.
- Pages mémoire réelles de **16 384 octets**, ONNX **1.22.0** chargé ; six parcours, sélection de source, RTL, quiz/correction, onze modules, navigation Retour, ancien anglais, lecture wolof jusqu’au statut `done` et persistance après rechargement réussis.
- Aucune erreur JavaScript capturée ni exception fatale de l’application durant ces parcours. Quatre tests Java réussis ; lint : **0 erreur, 7 avertissements**.
- L’APK exécutée est la variante Play debug `com.sync30.parloya.preview`, SHA-256 `60dc8d5555aa073d3cc3a017348a3562cbf4340025a6af3d10929a100450ddbe`. L’AAB release local reste vérifié séparément. Leurs huit bibliothèques natives sont identiques par empreinte ; aucune égalité du pack audio régénéré en CI avec celui de l’AAB n’est affirmée.
- Ce résultat ne mesure pas la qualité humaine des voix, le microphone physique ni une mise à niveau sur le téléphone. Les secrets GitHub sont configurés. Le job **150218378196** avait validé secrets, compilation signée, manifeste, certificat et 16 Ko, puis échoué sur l’assertion de socket WebView liée à `userdebug`. Les six parcours concernent la **preview** ; le parcours de l’**APK release signé de cet essai CI** couvre accueil, sélection, cours espagnol / exercice, retours et réglages. Après le correctif **`ae52acb073b475e4a136e240428602206180de37`**, le run **48853641207** a réussi la preview mais échoué sur le renderer au démarrage release, avant les assertions runtime anti-débogage. Un parcours signé 16 Ko n’est donc pas validé. L’AAB original n’a été exécuté dans aucun de ces parcours et reste inchangé.

Le suivi détaillé et l’historique de la préversion restent dans `CHK-NOTES.md`. Aucun import, classement, accord de prix ou succès de publication Google Play ne doit être déduit de ces contrôles techniques.
