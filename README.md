# Sync 30 Langues

Application Android d’apprentissage des langues éditée par **Sync 30 Numérique**. Cette évolution de l’application Anglais+ propose six langues, un accueil avec des drapeaux et un parcours commun pour chaque sens d’apprentissage.

**Version préparée : 5.0.0-beta.1 — versionCode 26.** Cette préversion est destinée aux essais de l’éditeur avant toute décision de publication sur Google Play. Le statut de compilation, les signatures et les preuves de livraison sont consignés dans [CHK-NOTES.md](CHK-NOTES.md).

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

Le contenu est introductif et ludique. Les formulations, les exemples et la prononciation, notamment en wolof, doivent être relus et écoutés pendant les essais avant une publication publique. Les références du corpus figurent dans `language-content.js`.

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

Les clips wolof sont produits avec SpeechT5 adapté au wolof. Les modèles et données utilisés, leurs licences et leurs attributions sont documentés dans [la notice audio](audio/wo/THIRD_PARTY_NOTICES.md). Leur couverture et leur intégrité sont contrôlées automatiquement ; le naturel et la justesse de la prononciation restent à valider à l’écoute par un locuteur compétent.

Les textes, activités et clips embarqués sont utilisables hors connexion. La reconnaissance vocale dépend du service Android disponible, peut nécessiter le réseau et n’est pas garantie pour toutes les langues. L’enregistrement et la réécoute locale permettent aussi de s’entraîner ; une transcription absente ne doit pas être présentée comme une validation de prononciation.

## APK de test et application principale

| Variante | Package | Installation |
| --- | --- | --- |
| Principale | `com.chasmet.quizanglais` | Mise à jour possible seulement avec la signature historique compatible |
| Test | `com.chasmet.quizanglais.preview` | Application séparée nommée « Sync 30 Langues Test » |

Le workflow contrôle la présence de la configuration de signature historique puis compare le certificat, le package et le versionCode avec l’APK stable précédente. Si cette vérification est impossible ou échoue, seule la préversion indépendante peut être livrée.

La clé debug de la préversion est propre au build. Elle ne garantit pas la mise à jour en place d’une ancienne préversion ni d’un futur build de test. L’application principale et ses données ne sont pas remplacées par cette variante. Le mécanisme de mise à jour refuse un fichier de signature incompatible.

Une bêta est publiée en **préversion GitHub**, sans modifier la dernière Release stable. La disponibilité réelle se vérifie dans [GitHub Releases](https://github.com/Chasmet/Application-anglais-/releases), avec le fichier APK, son SHA-256 et les métadonnées de signature. Une compilation ou un artefact CI ne constitue pas à lui seul une publication.

## Développement et contrôles

Le workflow `Vérifier et construire Sync 30 Langues` prévoit :

1. Les vérifications JavaScript et tests web.
2. La génération des clips wolof et leur copie dans les assets Android.
3. Les tests unitaires Android, la compilation et Android Lint.
4. Le contrôle des fichiers, du manifeste, de la signature et du hash de l’APK.
5. Des parcours sur émulateur Android 35 : six langues, choix du sens, écriture RTL, modules, version native, updater, lecture wolof et anciens exercices anglais.
6. La création d’une Release de test et la vérification des fichiers téléchargés.

Ces contrôles prévus ne remplacent pas la lecture des résultats CI ni un test sur téléphone. Voir [DEVELOPMENT.md](DEVELOPMENT.md) pour les commandes, [RELEASE-NOTES.md](RELEASE-NOTES.md) pour les changements et [CHK-NOTES.md](CHK-NOTES.md) pour les preuves et limites de la livraison.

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
