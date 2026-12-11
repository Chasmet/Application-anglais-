# Parloya : 6 langues en jeu

## Préparation de la publication Google Play

L’éditeur **Sync 30 Numérique** a validé l’APK de test puis autorisé la préparation Google Play sous le nom **Parloya : 6 langues en jeu** le 11 décembre 2026.

La variante publique prévue est `com.sync30.parloya`, version `5.0.0` / code `27`, sur la branche `work/parloya-play`. Elle utilise une clé d’importation dédiée, Android API 36, des bibliothèques natives compatibles 16 Ko et les mises à jour Google Play. Les variantes historiques `com.chasmet.quizanglais` et `com.chasmet.quizanglais.preview` conservent leurs identités et leurs données.

Les voix et la reconnaissance de la variante Play sont locales ; une voix Android doit être installée pour les langues concernées. Les clips wolof et le moteur anglais intégré sont conservés. Les profils visibles sont génériques, avec conservation des identifiants de sauvegarde existants.

La [fiche française](play-store/fiche-fr.md), la [confidentialité](play-store/politique-confidentialite.md), les [conditions d’utilisation](play-store/conditions-utilisation.md) et les [éléments de déclaration](play-store/DECLARATIONS.md) sont préparés. Le modèle envisagé est payant au téléchargement ; le prix n’est pas encore fixé. **La préparation des sources ne prouve ni la compilation d’un AAB, ni son import, ni une publication.** Consulter [CHK-NOTES.md](CHK-NOTES.md) pour l’état vérifié.

---

## Livraison historique validée — Sync 30 Langues Test

Application Android d’apprentissage des langues éditée par **Sync 30 Numérique**. Cette évolution de l’application Anglais+ propose six langues, un accueil avec des drapeaux et un parcours commun pour chaque sens d’apprentissage.

**Préversion livrée : 5.0.0-beta.1 — versionCode 26.** L’APK a été compilée, installée et testée sur émulateur Android 35, puis publiée dans la [prerelease GitHub](https://github.com/Chasmet/Application-anglais-/releases/tag/v5.0.0-beta.1). Elle est destinée aux essais de l’éditeur avant toute décision de publication sur Google Play. Aucun envoi à Google Play n’a été effectué.

## Télécharger et essayer

[**Télécharger Sync 30 Langues Test — APK Android**](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk)

| Livraison vérifiée | Valeur |
| --- | --- |
| Nom du fichier | `Sync30-Langues-v5.0.0-beta.1-preview.apk` |
| Taille | 229 535 269 octets |
| Version installée / versionCode | `5.0.0-beta.1-preview` / `26` |
| Package de test | `com.chasmet.quizanglais.preview` |
| SHA-256 du fichier | `953a8a247e6d949dde1de88172bbbfb6578424b500b3d7a127fc4f2a0e4c2ce9` |

Cette variante s’installe comme une application séparée nommée **Sync 30 Langues Test**. La signature historique n’étant pas disponible, aucune APK de mise à jour de l’application principale n’a été livrée. Une installation sur une ancienne preview peut être refusée si son certificat diffère ; préserver les données avant toute décision de désinstallation.

Les [métadonnées JSON](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk.json) et le [SHA-256 téléchargeable](https://github.com/Chasmet/Application-anglais-/releases/download/v5.0.0-beta.1/Sync30-Langues-v5.0.0-beta.1-preview.apk.sha256) accompagnent l’APK. Le téléchargement GitHub et la copie locale ont été contrôlés. Les preuves complètes, dont le certificat public, figurent dans [CHK-NOTES.md](CHK-NOTES.md).

## Choisir son parcours

1. Ouvrir l’accueil et toucher le drapeau de la langue à apprendre.
2. Choisir la langue que l’on parle dans la fenêtre du cours.
3. Commencer une activité et retrouver sa progression au retour.

| Langue | Variante du contenu |
| --- | --- |
| Anglais | Anglais courant |
| Espagnol | Espagnol courant |
| Français | Français courant |
| Arabe | Arabe standard moderne, écriture de droite à gauche |
| Allemand | Allemand courant |
| Wolof | Wolof du Sénégal, orthographe latine |

Chaque langue peut servir de langue de départ ou de langue à apprendre : **30 combinaisons ordonnées**, par exemple français → anglais, anglais → espagnol ou wolof → français. La langue de départ adapte les consignes, et les éléments arabes conservent leur direction d’écriture.

## Onze activités communes

| Activité | Utilisation |
| --- | --- |
| Parcours guidé | Petites leçons, thèmes, étoiles et étapes |
| Quiz avec audio | Écoute, traduction et exercices variés |
| Lecture seule | Séances écrites sans lecture audio ni microphone |
| Vocabulaire | Recherche de mots, thèmes et phrases utiles |
| Chiffres et alphabet | Nombres de 0 à 100 et découverte des lettres |
| Grammaire et verbes | Explications, exemples traduits et formes verbales |
| Conversations | Dialogues par situation et écoute des répliques |
| Parler et écouter | Répétition, voix normale ou lente, microphone et entraînement oral |
| Réviser mes erreurs | Reprise des éléments à retravailler |
| Défi du jour | Objectif quotidien et progression |
| Trouver mon point de départ | Orientation vers une difficulté de départ |

Les exercices partagent le même moteur pour les six langues. Les trois étapes de difficulté organisent l’entraînement ; elles ne constituent pas une certification CECRL ni une évaluation officielle de niveau.

## Contenu de la préversion

Le corpus commun contient :

- **200 entrées de vocabulaire**, traduites dans les six langues ;
- **92 phrases utiles** et **20 dialogues**, disponibles dans les six langues ;
- **8 fiches de grammaire par langue cible** ;
- **6 verbes par langue**, avec 9 formes d’exemple chacun, soit 54 formes par langue ;
- les **nombres de 0 à 100** et l’alphabet de chaque langue.

Le contenu est introductif et ludique. Les formulations, les exemples et la prononciation, notamment en wolof, doivent être relus et écoutés pendant les essais avant une publication sur le Store. Les références du corpus figurent dans `language-content.js`.

## Progression et sauvegardes

Les profils **Moi**, **Yvane** et **Nelvin** disposent chacun d’une progression séparée pour chaque paire de langues. Les séances peuvent conserver XP, étoiles, erreurs, objectifs quotidiens et progression à reprendre.

Les données d’apprentissage sont enregistrées localement. Les réglages permettent d’exporter et de restaurer une sauvegarde. Le format historique de sauvegarde est conservé pour maintenir la compatibilité avec les données anglaises existantes.

Les ateliers anglais d’origine restent accessibles depuis le parcours anglais. Leur code, leurs modes Classique et Adulte et leurs données sont conservés dans le même dépôt ; l’entrée historique est désormais `legacy-home.html`.

## Voix et fonctionnement hors ligne

| Langue / fonction | Source audio |
| --- | --- |
| Anglais | Moteur vocal Android ; option Kokoro naturelle hors ligne conservée |
| Espagnol, français, arabe et allemand | Voix du moteur Android correspondant à la langue choisie |
| Wolof | Clips de parole synthétique inclus dans l’APK pour les textes du corpus |

La qualité et la disponibilité des voix Android dépendent du moteur, des voix installées et de l’appareil. Certaines voix nécessitent une connexion ou le téléchargement préalable d’un pack vocal. Une voix anglaise ou française ne remplace pas automatiquement une langue indisponible.

Les clips wolof sont produits avec SpeechT5 adapté au wolof. Les modèles et données utilisés, leurs licences et leurs attributions sont documentés dans [la notice audio](audio/wo/THIRD_PARTY_NOTICES.md). L’APK livrée contient un pack complet vérifié de **481 MP3 distincts pour 510 entrées**. Une lecture native a démarré et s’est terminée correctement sur Android 35. Le naturel et la justesse de la prononciation de l’ensemble du corpus restent à valider à l’écoute par un locuteur compétent.

Les textes, activités et clips embarqués sont utilisables hors connexion. La reconnaissance vocale dépend du service Android disponible, peut nécessiter le réseau et n’est pas garantie pour toutes les langues. L’enregistrement et la réécoute locale permettent aussi de s’entraîner ; une transcription absente ne doit pas être présentée comme une validation de prononciation.

## APK de test et application principale

| Variante | Package | Installation |
| --- | --- | --- |
| Principale | `com.chasmet.quizanglais` | Mise à jour possible seulement avec la signature historique compatible |
| Test | `com.chasmet.quizanglais.preview` | Application séparée nommée « Sync 30 Langues Test » |

Le workflow contrôle la présence de la configuration de signature historique avant de pouvoir comparer le certificat, le package et le versionCode avec l’APK stable précédente. **Cette configuration était absente pour la livraison actuelle : seule la préversion indépendante a été produite et livrée.**

La clé debug de la préversion est propre au build. Elle ne garantit pas la mise à jour en place d’une ancienne préversion ni d’un futur build de test. L’application principale et ses données ne sont pas remplacées par cette variante. Le mécanisme de mise à jour refuse un fichier de signature incompatible.

La bêta `v5.0.0-beta.1` est publiée en **préversion GitHub** avec son APK, son SHA-256 et les métadonnées de signature. La dernière Release stable reste **`v3.9.1`** ; le canal stable n’a pas été remplacé.

## Développement et contrôles

Le [run 48725891217](https://github.com/Chasmet/Application-anglais-/actions/runs/48725891217), exécuté sur le commit [`cf6df2e85089608156311556d6c0b09120a1ee78`](https://github.com/Chasmet/Application-anglais-/commit/cf6df2e85089608156311556d6c0b09120a1ee78), a terminé ses **trois jobs avec succès** :

1. Vérification JavaScript et **61 tests JavaScript réussis**.
2. Pack wolof complet contrôlé dans les assets de l’APK.
3. Compilation Android, **4 tests JUnit réussis** et Android Lint : **0 erreur, 7 avertissements**.
4. Contrôle du contenu réel de l’APK, du manifeste, de la signature et du hash.
5. APK installée sur émulateur Android 35 : six cours, onze modules, choix du sens, RTL, questions et corrections, Retour Android et fenêtre de choix, updater, lecture wolof native, anciens exercices anglais et stockage au rechargement.
6. Publication de la prerelease puis vérification des fichiers téléchargés.

Le rendu mobile a également été contrôlé localement à 393 px. **Restent à valider sur téléphone :** l’installation par l’éditeur, le microphone physique, les services vocaux disponibles, la qualité sonore complète et l’usage des sauvegardes. La persistance au rechargement ne constitue pas un test de migration depuis une ancienne APK principale.

Voir [DEVELOPMENT.md](DEVELOPMENT.md) pour les commandes, [RELEASE-NOTES.md](RELEASE-NOTES.md) pour les changements et [CHK-NOTES.md](CHK-NOTES.md) pour les preuves, les empreintes et les limites de la livraison.

## Organisation du code

| Fichier / dossier | Rôle |
| --- | --- |
| `index.html`, `language-home.js`, `language.css` | Accueil, drapeaux, choix des langues et interface |
| `course.html`, `language-course.js` | Moteur commun des onze activités |
| `language-content.js` | Corpus des six langues et références |
| `language-core.js` | Traductions de l’interface et progression par profil / paire |
| `learning-core.js` | Stockage, séances et sauvegardes compatibles |
| `audio-controller.js` | Contrôle des voix et des demandes audio |
| `legacy-home.html` et pages historiques | Ateliers anglais conservés |
| `android/` | Application Android, audio natif, enregistrement et updater |
| `audio/wo/` | Clips wolof générés, manifeste et crédits |
| `scripts/generate-wolof-audio.py` | Production reproductible des clips du corpus |
| `.github/workflows/build-apk.yml` | Vérification, compilation et livraison de la préversion |
