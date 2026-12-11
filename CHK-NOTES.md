# Notes de reprise — Sync 30 Langues

**Date de préparation : 11 décembre 2026 — heure de Paris.**

Ce fichier décrit le code préparé et les validations à compléter. Il ne prouve pas qu’une APK a été compilée, publiée ou installée. Les champs de preuves doivent être remplis à partir des résultats réels de GitHub Actions et du test de l’éditeur.

## Identité et périmètre

| Élément | Valeur |
| --- | --- |
| Application | Sync 30 Langues, évolution de l’application Anglais+ |
| Éditeur | Sync 30 Numérique |
| Dépôt | `Chasmet/Application-anglais-` |
| Branche de travail | `work/multilingual-5.0` |
| Version préparée | `5.0.0-beta.1` |
| versionCode préparé | `26` |
| Package principal conservé | `com.chasmet.quizanglais` |
| Package test | `com.chasmet.quizanglais.preview` |
| Version Android du test | `5.0.0-beta.1-preview` |
| Nom affiché du test | Sync 30 Langues Test |
| Distribution demandée | APK à essayer par l’éditeur |
| Google Play | Publication future, après validation explicite de l’éditeur |

La base de code précédemment auditée était `4.1.0` / `25`. La Release stable identifiée au démarrage était `3.9.1` : le workflow doit relire la référence distribuée et comparer ses métadonnées avant toute affirmation de compatibilité.

## Objectif fonctionnel réalisé dans le code

- Accueil présentant anglais, espagnol, français, arabe, allemand et wolof.
- Choix séparé de la langue parlée et de la langue à apprendre, soit 30 directions distinctes.
- Onze activités communes : parcours, quiz avec audio, lecture seule, vocabulaire, chiffres/alphabet, grammaire/verbes, conversations, oral, révision, défi quotidien et point de départ.
- Profils Moi/Yvane/Nelvin ; progression et séances séparées par profil et paire de langues.
- XP, étoiles, erreurs, reprise et sauvegarde ; ateliers anglais historiques conservés via `legacy-home.html`.
- Texte et interface adaptés au sens d’écriture arabe ; rendu RTL contrôlé à 393 px sans dépassement horizontal.
- Bouton Retour Android : fermeture de l’activité avant de quitter le cours, avec sauvegarde de la séance ; contrôle web réussi, contrôle natif prévu dans le smoke test.
- Corpus vérifié dans le fichier de données : 200 mots, 92 phrases, 20 dialogues, 8 fiches grammaticales par cible, 6 verbes × 9 formes par langue, nombres 0–100 et alphabets.

Les étapes pédagogiques ne correspondent pas à une certification CECRL. Le corpus est destiné aux essais d’une application d’initiation et nécessite une validation linguistique humaine avant une diffusion publique.

## Audio

- Anglais : moteur Android correspondant à la langue, avec Kokoro hors ligne conservé comme option.
- Espagnol, français, arabe et allemand : sélection d’une voix Android de la langue demandée, sans substitution silencieuse par une voix d’une autre langue.
- Wolof : clips synthétiques intégrés à l’APK ; génération CPU via `scripts/generate-wolof-audio.py` et dépendances épinglées.
- La chaîne wolof utilise le modèle SpeechT5 déclaré MIT et cite les données d’apprentissage CC BY 4.0. Révisions, auteurs et méthode figurent dans `audio/wo/THIRD_PARTY_NOTICES.md`.
- Pack local vérifié : 510 entrées de manifeste, 481 MP3 distincts, environ 4,382 Mo. Les SHA-256 et la couverture des textes jouables correspondent au corpus. La CI doit reproduire et vérifier le pack réellement embarqué.
- Présence de son, durées et couverture des textes sont des contrôles techniques. La prononciation, le rythme et le naturel restent à valider par un locuteur compétent.
- Reconnaissance vocale : disponibilité et éventuel besoin de réseau dépendent du service Android. L’enregistrement local et la réécoute ne constituent pas une note automatique de prononciation.

## Signature et canal de livraison

Le workflow inspecte uniquement la présence des secrets historiques suivants, sans afficher leur valeur :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Une APK principale ne peut être livrée comme mise à jour compatible qu’après comparaison de son certificat avec celui de la Release stable précédente. Package identique et versionCode supérieur sont également exigés.

En l’absence de signature historique vérifiable, la solution prévue est une APK `.preview` séparée. Sa signature debug est créée pour le build et sa pérennité n’est pas garantie. Ne pas annoncer une mise à jour en place de l’application principale ou d’une ancienne preview. Ne pas demander une désinstallation pour masquer une incompatibilité.

Les bêtas sont publiées en **prerelease**, avec `latest=false`. Aucun ancien tag ou APK publié n’est remplacé. L’updater distingue les canaux et refuse tout package, version ou certificat incompatible.

## État des preuves à compléter

| Vérification | État de cette note | Preuve à enregistrer |
| --- | --- | --- |
| Modifications du code multilingue | FAIT dans la branche de travail | Commit final et URL |
| Comptage du corpus | Vérifié dans le fichier de données | Version / hash du fichier |
| Tests JavaScript locaux | TESTÉ : `npm run check` et 60 tests réussis | Résultat local communiqué lors de l’intégration ; à reproduire sur le commit CI |
| Rendu mobile | TESTÉ sur une largeur de 393 px | Contrôle visuel local ; essai téléphone physique encore nécessaire |
| Syntaxe des scripts et du workflow | Contrôlée pendant le développement | Contrôle final après intégration |
| Génération complète du wolof | TESTÉ localement : 510 entrées, 481 MP3 ; lecture navigateur réussie | Contrôle du pack embarqué encore à confirmer dans la CI |
| Compilation Android / JUnit / Lint | À vérifier dans la CI | Identifiant du run et résultat |
| Présence de la signature historique | À vérifier dans la CI | Résultat booléen, jamais valeur des secrets |
| Certificat de l’APK principale | À vérifier si elle est produite | Empreinte publique et comparaison avec référence |
| Certificat de l’APK preview | À vérifier sur l’artefact produit | Empreinte publique SHA-256 |
| Parcours Android sur émulateur | À vérifier dans la CI | Logs, captures et résultat du smoke test |
| Release GitHub et téléchargement | À vérifier après le build | Tag, URL, nom APK, taille et SHA-256 |
| Installation sur téléphone de l’éditeur | NON TESTÉ | Retour utilisateur et version installée |
| Prononciation et qualité des voix | NON VALIDÉES par écoute humaine complète | Retour par langue, notamment wolof |
| Publication Google Play | NON EFFECTUÉE | Décision future après validation |

## Tests prévus dans le workflow

1. Vérifications et tests web sur l’état du commit.
2. Génération et contrôle du corpus audio wolof.
3. Compilation, tests unitaires Android et Lint.
4. Vérification du contenu réel de l’APK, de son package, de sa version et de son certificat.
5. Émulateur Android 35 : six cibles, choix des langues sources, RTL, questions et corrections, onze modules, pont natif de mise à jour, lecture wolof et ancien entraînement anglais.
6. Contrôle du stockage au rechargement. Ce test n’est pas une preuve de migration depuis une ancienne APK de production.
7. Publication d’une préversion et téléchargement indépendant pour vérifier les hashes.

Les APK sont conservées en artefacts avant les essais émulateur pour faciliter le diagnostic. La Release livrable reste conditionnée au succès des étapes obligatoires.

## Champs de livraison finale

- Commit : **à renseigner**.
- Workflow / run : **à renseigner**.
- Résultat des tests locaux : **`npm run check` réussi ; 60 tests JavaScript réussis ; rendu mobile contrôlé à 393 px**.
- Résultat des tests Android / CI : **à renseigner**.
- Variante réellement livrée : **à renseigner**.
- Nom et taille de l’APK : **à renseigner**.
- SHA-256 du fichier : **à renseigner**.
- SHA-256 du certificat public : **à renseigner**.
- Tag et URL de la préversion : **à renseigner**.
- Signature comparée à une version précédente : **à renseigner sans supposition**.
- Retour du test utilisateur : **en attente**.

## Prochaine étape

Terminer les contrôles du code et du corpus, pousser le commit de travail, lire les résultats CI puis vérifier la véritable APK et la Release. Remettre ensuite l’APK à l’éditeur pour installation, essai des parcours et écoute des voix. Compléter cette note avec les preuves avant d’annoncer un résultat.

Ne pas créer de fiche Google Play ni soumettre de version pour examen pendant cette phase de test. Les coordonnées professionnelles, le nom commercial définitif, la politique de confidentialité, le modèle de vente, les SDK et les déclarations Play seront à vérifier lors de la préparation de la publication.
