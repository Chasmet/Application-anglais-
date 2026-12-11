# Développement et livraison — Parloya

## Canal Google Play en préparation

La branche de publication est `work/parloya-play`. Le workflow `.github/workflows/build-play.yml` construit la variante **play**, package `com.sync30.parloya`, version `5.0.0` / code `27`. Il exige les secrets dédiés `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS` et `PARLOYA_KEY_PASSWORD` ; leurs valeurs restent hors du dépôt et des journaux.

La clé d’importation est un PKCS12 chiffré, alias `parloya-upload`. Son certificat public SHA-256 est `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`. Le certificat de distribution Google Play sera distinct s’il est généré par Play App Signing ; ne pas confondre les deux.

L’environnement Play utilise Java 17, API/build-tools 36, AGP 8.11.1 et Gradle 8.13. La dépendance ONNX de cette variante est fixée à 1.22.0 pour l’alignement natif 16 Ko. Les sources d’auto-installation d’APK et leur permission appartiennent seulement à la variante **direct**.

Le workflow vérifie les sources Web, le manifeste de l’AAB, les signatures, les contenus embarqués, les alignements natifs et le comportement dans un émulateur Android 36 à pages de 16 Ko. L’APK release est générée à partir de l’AAB via bundletool, puis installée séparément de la variante debug. La réussite effective et les liens des exécutions doivent être consignés dans `CHK-NOTES.md` ; la présence de ce workflow ne vaut pas résultat de test.

Après la création des flavors, les anciennes commandes génériques deviennent explicites : `:app:assembleDirectDebug`, `:app:testDirectDebugUnitTest`, `:app:lintDirectDebug` pour le canal personnel ; `:app:bundlePlayRelease`, `:app:assemblePlayDebug` et `:app:lintPlayRelease` pour le canal Play. Les passages ci-dessous décrivent la livraison antérieure et son environnement.

---

## Historique — livraison de l’APK de test

## Référence de la livraison vérifiée

La préversion [v5.0.0-beta.1](https://github.com/Chasmet/Application-anglais-/releases/tag/v5.0.0-beta.1) a été compilée à partir du commit [`cf6df2e85089608156311556d6c0b09120a1ee78`](https://github.com/Chasmet/Application-anglais-/commit/cf6df2e85089608156311556d6c0b09120a1ee78), branche `work/multilingual-5.0`. Les trois jobs du [run 48725891217](https://github.com/Chasmet/Application-anglais-/actions/runs/48725891217) ont réussi.

| Contrôle final | Résultat |
| --- | --- |
| Vérification et tests JavaScript | `npm run check` réussi ; 61 tests réussis |
| Tests Android | 4 tests JUnit réussis |
| Compilation / Lint | APK compilée ; 0 erreur et 7 avertissements Lint |
| Pack audio embarqué | 481 MP3 distincts / 510 entrées, couverture complète vérifiée |
| Exécution Android | APK installée et scénarios réussis sur émulateur Android 35 |
| Publication et intégrité | Prerelease publique ; APK, JSON et SHA-256 relus après téléchargement |

L’APK livrée est `Sync30-Langues-v5.0.0-beta.1-preview.apk`, package `com.chasmet.quizanglais.preview`, version `5.0.0-beta.1-preview`, versionCode `26`. Ses empreintes et sa taille exacte sont consignées dans [CHK-NOTES.md](CHK-NOTES.md). Aucune APK principale n’a été livrée : la configuration de signature historique est absente. La dernière Release stable demeure `v3.9.1`.

## Environnement

- Node.js 22 et npm pour les contrôles web.
- Java 17, plateforme Android SDK 35, build-tools **35.0.0** et Gradle 8.10.2 pour l’APK de test.
- Python 3.12, ffmpeg / ffprobe et Node.js pour la génération audio wolof.
- Un environnement Python isolé pour les dépendances de synthèse.

La configuration Android actuelle sert à construire cette APK de test. Les exigences Google Play devront être vérifiées à nouveau avant une soumission publique.

## Vérifications web

Depuis la racine du dépôt :

```sh
npm ci --ignore-scripts
npm run check
npm test
```

Le commit livré a passé la vérification JavaScript et **61 tests** dans le run final. Le rendu mobile a été contrôlé localement à 393 px. Rejouer les commandes après toute modification ; les résultats Android sont enregistrés séparément dans les preuves du même run.

Les tests couvrent notamment les anciennes activités anglaises, les six langues et leurs combinaisons, les données pédagogiques, la progression, les sauvegardes et le contrôle audio. Les scénarios Android et la qualité des voix sont vérifiés séparément.

## Générer les clips wolof avant de compiler

Le pack audio est généré à partir du corpus courant puis copié dans les assets Android. Les modèles restent sur la machine de génération ; seuls les clips, leur manifeste et les crédits sont embarqués.

Vérifier que `ffmpeg` et `ffprobe` sont disponibles. Sur un runner Ubuntu, le workflow installe explicitement le paquet `ffmpeg` avant une génération complète ; il ne dépend pas de sa présence dans l’image du runner.

Exemple d’environnement isolé situé hors du dépôt, après installation des outils audio :

```sh
python3 -m venv ../sync30-langues-audio-venv
../sync30-langues-audio-venv/bin/python -m pip install torch==2.5.1 --index-url https://download.pytorch.org/whl/cpu
../sync30-langues-audio-venv/bin/python -m pip install -r scripts/requirements-wolof-audio.txt
../sync30-langues-audio-venv/bin/python scripts/generate-wolof-audio.py
```

Pour un build livrable, ne pas utiliser l’option `--limit`. Le manifeste doit correspondre au corpus complet et aux modèles épinglés. Voir [la procédure audio](scripts/Wolof-audio-build.md) et [les crédits](audio/wo/THIRD_PARTY_NOTICES.md).

GitHub Actions réalise cette génération dans un environnement temporaire. Son cache ne contient que les fichiers audio publics, avec une clé dérivée du corpus, du script, des dépendances et de la notice. Ne pas élargir la clé de restauration de façon à mélanger plusieurs révisions du générateur. Aucune clé de signature ne doit être placée dans ce cache. Le pack effectivement embarqué dans la livraison a été vérifié : **481 MP3 distincts et 510 entrées de manifeste**.

Les MP3 et manifestes générés ne sont pas committés. Ils doivent être présents au moment de la compilation pour que l’APK propose la lecture wolof hors ligne. Une couverture technique correcte ne garantit pas la prononciation : le test d’écoute par un locuteur compétent reste nécessaire.

## Compiler et contrôler l’APK

```sh
cd android
gradle --no-daemon :app:testDebugUnitTest :app:assembleDebug :app:lintDebug
cd ..
python scripts/check-apk.py android/app/build/outputs/apk/debug/app-debug.apk
python scripts/verify-release.py android/app/build/outputs/apk/debug/app-debug.apk --expected-package com.chasmet.quizanglais.preview
```

`syncWebAssets` copie les pages et scripts de la racine, les fichiers multilingues et `audio/**` dans `android/app/src/main/assets`. `check-apk.py` vérifie les fichiers réellement présents dans l’APK. `verify-release.py` vérifie le certificat public, le manifeste, les versions et le hash du fichier ; une comparaison avec une ancienne APK est un contrôle distinct.

Le vérificateur utilise `$ANDROID_HOME/build-tools/35.0.0`. Il ne choisit pas automatiquement le build-tools le plus récent ; une autre version exige un réglage explicite de `ANDROID_BUILD_TOOLS_VERSION`. La lecture accepte les signataires numérotés et les plages de SDK émises par `apksigner`, uniquement avec une empreinte de certificat SHA-256 complète. Le code retour de vérification doit être nul ; les certificats Source Stamp et les empreintes de clés publiques ne remplacent pas le certificat de signature. En cas d’échec, la sortie publique de l’outil est conservée dans les logs.

La version livrée est **5.0.0-beta.1 / 26**. L’APK debug porte la version `5.0.0-beta.1-preview` et le nom **Sync 30 Langues Test**. Le build final et ses quatre tests JUnit ont réussi ; le rapport Lint compte 0 erreur et 7 avertissements.

## Tests sur émulateur

Le workflow utilise un émulateur Android 35. Son smoke test nécessite `adb`, Python et `websocket-client==1.8.0` :

```sh
python -m pip install websocket-client==1.8.0
bash scripts/smoke-android.sh
```

Le contrôle CDP du WebView est activé uniquement dans la variante DEBUG. Le run final a vérifié l’APK réellement installée : six cours, choix des langues, RTL, onze modules, questions et corrections, ponts natifs, anciennes activités anglaises et stockage au rechargement. Le Retour Android ramène de l’activité au cours puis à l’accueil, et ferme la fenêtre de choix sans quitter l’accueil. La lecture native wolof de « Naka nga def? » a reçu `started` puis `done` ; la vérification de mise à jour a rendu son résultat au WebView. Les captures et journaux sont conservés dans les artefacts du workflow.

Une réussite de ces scénarios ne prouve pas une migration depuis une ancienne APK principale. Le micro réel, la qualité des voix, les services vocaux installés, les interruptions audio, les sauvegardes sur appareil et l’installation de mises à jour restent à vérifier sur téléphone.

## Signature et deux variantes

| Variante | Package | Condition de livraison |
| --- | --- | --- |
| Principale | `com.chasmet.quizanglais` | Certificat historique compatible, même package et versionCode supérieur |
| Test | `com.chasmet.quizanglais.preview` | APK indépendante, sans garantie de signature commune avec une ancienne preview |

Le workflow principal utilise les quatre secrets suivants :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Ne jamais committer le keystore, les mots de passe ou un jeton. Ne pas remplacer une clé historique pour contourner une incompatibilité. La présence des secrets est rapportée sous forme booléenne. Si cette configuration est disponible, le certificat public du build principal doit être comparé à celui de la dernière APK stable. **Pour cette livraison, la configuration historique est absente : aucune APK principale n’a été produite et aucune compatibilité de mise à jour principale n’a été attestée.**

Sans cette compatibilité vérifiée, seule l’APK `.preview` peut être livrée. Sa clé debug est propre au build ; elle ne garantit pas une mise à jour en place d’une preview déjà installée ni d’un futur build. Un refus de signature ne doit pas être résolu par une désinstallation présentée comme une mise à jour normale. Préserver les données et documenter la situation exacte.

## Release de test et preuves

Le workflow `Vérifier et construire Sync 30 Langues` se déclenche sur `main`, `work/multilingual-5.0` et par lancement manuel. Il conserve l’APK en artefact avant le smoke test ; la création d’une Release attend le succès des contrôles obligatoires.

Les versions `-beta.N` sont publiées en **prerelease**, avec `latest=false`, sans remplacer la Release stable. Aucun tag existant n’est écrasé. Les fichiers publiés sont téléchargés à nouveau puis leurs SHA-256 sont vérifiés. L’updater distingue les canaux et refuse un package ou certificat incompatible.

Pour `v5.0.0-beta.1`, la publication et le téléchargement de contrôle ont réussi. L’APK, son JSON et son fichier SHA-256 sont présents ; la copie locale possède le même hash. Le test de l’updater ne constitue pas un essai d’installation entre deux versions signées. L’installation sur téléphone, le microphone physique et l’écoute complète des voix restent à valider.

À chaque version, augmenter `versionCode`, adapter `versionName`, les notes et les caches web. Conserver le package principal, les signatures compatibles et les clés de stockage. Compléter [CHK-NOTES.md](CHK-NOTES.md) avec le commit, le run, les résultats, la variante, l’APK, son hash, son certificat public et le retour du test utilisateur.

Les présentes notes sont finalisées après la livraison. Leur commit documentaire est prévu avec `[skip ci]` pour ne pas reconstruire cette version ni essayer de remplacer son tag. Le commit de référence de l’APK reste celui indiqué en tête de ce document.

Cette phase ne soumet rien à Google Play. Une publication Store est une étape ultérieure, après validation de l’éditeur, audit de conformité et préparation de la variante destinée à ce canal.
