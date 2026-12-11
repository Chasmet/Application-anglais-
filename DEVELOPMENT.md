# Développement et livraison — Sync 30 Langues

## Environnement

- Node.js 22 et npm pour les contrôles web.
- Java 17, Android SDK / build-tools 35 et Gradle 8.10.2 pour l’APK de test.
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

L’état local préparé le 11 décembre 2026 a passé la vérification JavaScript et **60 tests**. Le rendu mobile a été contrôlé à 393 px. Rejouer les commandes sur le commit livré ; ces résultats ne constituent pas une preuve de compilation Android.

Les tests couvrent notamment les anciennes activités anglaises, les six langues et leurs combinaisons, les données pédagogiques, la progression, les sauvegardes et le contrôle audio. Les scénarios Android et la qualité des voix sont vérifiés séparément.

## Générer les clips wolof avant de compiler

Le pack audio est généré à partir du corpus courant puis copié dans les assets Android. Les modèles restent sur la machine de génération ; seuls les clips, leur manifeste et les crédits sont embarqués.

Exemple d’environnement isolé situé hors du dépôt :

```sh
python3 -m venv ../sync30-langues-audio-venv
../sync30-langues-audio-venv/bin/python -m pip install torch==2.5.1 --index-url https://download.pytorch.org/whl/cpu
../sync30-langues-audio-venv/bin/python -m pip install -r scripts/requirements-wolof-audio.txt
../sync30-langues-audio-venv/bin/python scripts/generate-wolof-audio.py
```

Pour un build livrable, ne pas utiliser l’option `--limit`. Le manifeste doit correspondre au corpus complet et aux modèles épinglés. Voir [la procédure audio](scripts/Wolof-audio-build.md) et [les crédits](audio/wo/THIRD_PARTY_NOTICES.md).

GitHub Actions réalise cette génération dans un environnement temporaire. Son cache ne contient que les fichiers audio publics, avec une clé dérivée du corpus, du script, des dépendances et de la notice. Ne pas élargir la clé de restauration de façon à mélanger plusieurs révisions du générateur. Aucune clé de signature ne doit être placée dans ce cache.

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

La version préparée est **5.0.0-beta.1 / 26**. L’APK debug porte la version `5.0.0-beta.1-preview` et le nom **Sync 30 Langues Test**.

## Tests sur émulateur

Le workflow utilise un émulateur Android 35. Son smoke test nécessite `adb`, Python et `websocket-client==1.8.0` :

```sh
python -m pip install websocket-client==1.8.0
bash scripts/smoke-android.sh
```

Le contrôle CDP du WebView est activé uniquement dans la variante DEBUG. Il teste les six parcours, le choix des langues, le RTL, les modules, les questions et corrections, les ponts natifs, une lecture wolof, les anciennes activités anglaises et le stockage au rechargement. Les captures et journaux sont conservés dans les artefacts du workflow.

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

Ne jamais committer le keystore, les mots de passe ou un jeton. Ne pas remplacer une clé historique pour contourner une incompatibilité. La présence des secrets est rapportée sous forme booléenne, puis le certificat public du build principal est comparé à celui de la dernière APK stable.

Sans cette compatibilité vérifiée, seule l’APK `.preview` peut être livrée. Sa clé debug est propre au build ; elle ne garantit pas une mise à jour en place d’une preview déjà installée ni d’un futur build. Un refus de signature ne doit pas être résolu par une désinstallation présentée comme une mise à jour normale. Préserver les données et documenter la situation exacte.

## Release de test et preuves

Le workflow `Vérifier et construire Sync 30 Langues` se déclenche sur `main`, `work/multilingual-5.0` et par lancement manuel. Il conserve l’APK en artefact avant le smoke test ; la création d’une Release attend le succès des contrôles obligatoires.

Les versions `-beta.N` sont publiées en **prerelease**, avec `latest=false`, sans remplacer la Release stable. Aucun tag existant n’est écrasé. Les fichiers publiés sont téléchargés à nouveau puis leurs SHA-256 sont vérifiés. L’updater distingue les canaux et refuse un package ou certificat incompatible.

À chaque version, augmenter `versionCode`, adapter `versionName`, les notes et les caches web. Conserver le package principal, les signatures compatibles et les clés de stockage. Compléter [CHK-NOTES.md](CHK-NOTES.md) avec le commit, le run, les résultats, la variante, l’APK, son hash, son certificat public et le retour du test utilisateur.

Cette phase ne soumet rien à Google Play. Une publication Store est une étape ultérieure, après validation de l’éditeur, audit de conformité et préparation de la variante destinée à ce canal.
