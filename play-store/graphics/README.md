# Ressources graphiques — Parloya : 6 langues en jeu

Ce dossier contient les sources reproductibles des visuels de la fiche Google Play. Les captures sont prises sur la véritable interface Web du dépôt, avec Playwright, en utilisant les boutons et les sélecteurs de l’application. Aucun écran, résultat de quiz, score ou progression n’est inventé. Aucun pont Android n’est simulé.

Les captures Android natives produites par le workflow de validation Play doivent être examinées en priorité pour la fiche finale. Les fichiers préfixés `web-` montrent précisément la version Web, sans barre système Android. Ils ne constituent pas une preuve du fonctionnement des voix ou du microphone natifs.

## Livrables

| Fichier | Format attendu | Contenu |
| --- | --- | --- |
| `icon-parloya-512.png` | PNG 512 × 512 | Conversion de `icon.svg`, sans redessin du pictogramme existant. |
| `web-01-accueil-1080x1920.png` | PNG 1080 × 1920 | Accueil Parloya, langue de départ française, profil public « Moi ». |
| `web-02-six-langues-1080x1920.png` | PNG 1080 × 1920 | Les six cartes de langues, après un défilement réel. |
| `web-03-choix-francais-espagnol-1080x1920.png` | PNG 1080 × 1920 | Choix réel du cours de français vers l’espagnol. |
| `web-04-quiz-anglais-1080x1920.png` | PNG 1080 × 1920 | Une question du quiz de lecture français vers anglais, sans réponse sélectionnée. |
| `web-05-dialogue-wolof-1080x1920.png` | PNG 1080 × 1920 | Dialogue de salutations en wolof avec traduction française. |
| `web-06-vocabulaire-arabe-1080x1920.png` | PNG 1080 × 1920 | Vocabulaire arabe et traduction française. |
| `feature-parloya-web-1024x500.png` | PNG RVB 1024 × 500, sans alpha | Composition HTML/CSS avec l’icône, le nom, les six langues et la véritable capture du choix de cours. |
| `review-web-contactsheet.png` | Planche de revue interne | Vue d’ensemble des six captures ; ne pas téléverser comme capture du téléphone. |
| `graphics-manifest.json` | JSON | Dimensions, poids, empreintes SHA-256, provenance et empreintes des sources utilisées. |

Le script écrit les fichiers générés dans ce dossier. Le manifeste n’est produit qu’après un rendu intégral réussi. Les dimensions indiquées dans le tableau sont les formats cibles ; leur constat effectif est enregistré dans le manifeste de l’exécution réussie.

## Reproduire le rendu

Dépendances CI épinglées : Node.js 22, Playwright 1.58.2 et Sharp 0.34.5. Le navigateur et les dépendances sont installés hors du dépôt.

```bash
npm install --prefix "$RUNNER_TEMP/parloya-graphics" --ignore-scripts playwright@1.58.2 sharp@0.34.5
node "$RUNNER_TEMP/parloya-graphics/node_modules/playwright/cli.js" install --with-deps chromium --only-shell
CODEX_PRIMARY_RUNTIME_NODE_MODULES="$RUNNER_TEMP/parloya-graphics/node_modules" node play-store/graphics/render-graphics.cjs
```

Pour un environnement local disposant déjà de ces dépendances, `CODEX_PRIMARY_RUNTIME_NODE_MODULES` peut désigner leur répertoire `node_modules`. Si Chromium est déjà installé ailleurs, le chemin exact de son exécutable peut être fourni par `CHROMIUM_PATH`.

Le rendu téléphone utilise une fenêtre de 360 × 640 pixels CSS et une densité de 3, soit 1080 × 1920 pixels. Les requêtes externes sont bloquées ; les fichiers sont servis en lecture seule sur une adresse locale temporaire. Le quiz conserve le tirage aléatoire réel de l’application : sa question peut varier entre deux exécutions. Le script ne modifie ni le contenu de l’interface ni ses styles.

## Contrôles

Le script vérifie la présence de la marque Parloya, les paires de langues réellement ouvertes, l’absence des anciens prénoms personnels dans le texte visible, l’absence de débordement horizontal et l’absence d’erreur JavaScript. Il vérifie aussi les dimensions et le poids des captures, ainsi que l’absence de canal alpha dans le visuel de présentation. Une revue visuelle humaine des fichiers finaux reste nécessaire avant leur téléversement.

État initial du 11 décembre 2026 : l’icône 512 × 512 a été convertie et examinée localement. Les deux téléchargements de Chromium tentés dans l’environnement de travail ont été refusés par le réseau. Le workflow Play produit donc le rendu Web dans un job indépendant et expose l’artefact `parloya-web-graphics`. Cette note ne prétend pas que des captures encore absentes ont déjà été générées ou validées.

## Sources des formats Google Play

- [Éléments d’aperçu : icône, visuel et captures](https://support.google.com/googleplay/android-developer/answer/9866151)
- [Création et configuration d’une fiche Play](https://support.google.com/googleplay/android-developer/answer/9859152)

Les fichiers HTML, le script et les captures Web doivent rester clairement distingués des captures Android natives et des éléments effectivement téléversés dans Play Console. Un fichier prêt ne signifie pas que la fiche a été publiée.
