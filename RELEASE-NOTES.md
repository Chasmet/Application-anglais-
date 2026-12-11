# Parloya 5.0.0 — préparation Google Play

- Nouveau nom accepté : **Parloya : 6 langues en jeu**, éditeur **Sync 30 Numérique**.
- Variante publique indépendante `com.sync30.parloya`, versionCode `27`, avec signature d’importation dédiée et mises à jour Google Play.
- Cible Android 16 / API 36, dépendance native ONNX adaptée aux pages mémoire de 16 Ko.
- Profils publics génériques et conservation des identifiants de progression et de sauvegarde.
- Audio et reconnaissance locaux dans la version Play ; ressources anglaises et wolof intégrées conservées.
- Fiche française, politique de confidentialité et conditions d’utilisation préparées.

**État : sources préparées.** Compilation signée, validation native, import et soumission doivent être confirmés dans `CHK-NOTES.md`. Aucun prix n’est fixé par ces notes.

---

# Sync 30 Langues 5.0.0-beta.1 — historique

Préversion de test de l’évolution multilingue d’Anglais+. VersionCode Android : **26**. Cette étape prépare une APK pour validation par l’éditeur ; elle ne constitue pas une publication Google Play.

## Nouveautés

- Nouvel accueil avec les drapeaux anglais, espagnol, français, arabe, allemand et wolof.
- Choix de la langue parlée et de la langue à apprendre : 30 sens d’apprentissage disponibles.
- Même moteur de onze activités pour les six langues : parcours, quiz, lecture seule, vocabulaire, chiffres/alphabet, grammaire/verbes, dialogues, oral, révision, défi quotidien et orientation de départ.
- Corpus commun de 200 mots, 92 phrases, 20 dialogues, 8 fiches de grammaire par langue cible, 6 verbes avec 9 formes chacun, nombres de 0 à 100 et alphabets.
- Profils et progression séparés par paire de langues, XP, étoiles, erreurs, reprise des séances et sauvegardes.
- Prise en charge de la direction d’écriture arabe.
- Voix Android sélectionnées par langue, option Kokoro anglaise conservée et clips wolof synthétiques embarqués.
- Entraînement oral avec répétition, vitesse normale ou lente, reconnaissance selon les services disponibles et enregistrement local pour réécoute.
- Ateliers anglais d’origine toujours accessibles, avec leurs modes et leur progression existants.
- Updater adapté aux préversions et aux variantes, avec vérification du package, du versionCode, de l’intégrité et de la signature avant installation.

## Périmètre des essais

Le contenu est introductif et ludique. Les étapes de difficulté et le point de départ ne valent pas certification CECRL. Les voix Android varient selon le moteur et les packs installés ; certaines fonctions vocales nécessitent le réseau.

Les clips wolof disposent de contrôles techniques de couverture et d’intégrité. Leur naturel, leur rythme et la justesse de leur prononciation doivent encore être validés à l’écoute par un locuteur compétent. Les sources et licences figurent dans `audio/wo/THIRD_PARTY_NOTICES.md`.

La variante effectivement produite et les résultats des contrôles sont précisés dans les métadonnées de l’APK et dans `CHK-NOTES.md`. Une APK principale exige la signature historique compatible ; une APK `.preview` s’installe séparément et ne prouve pas une migration de l’application principale.

Les préversions GitHub ne remplacent pas la dernière Release stable. Aucun déploiement Google Play n’est prévu avant le retour de l’éditeur.

---

# Anglais+ 4.1.0 — historique

- Ajout de l’« Entraînement type 2 » dans le Mode Classique : lecture seule, sans lecture audio ni micro.
- Traductions, paires, phrases à reconstruire, mots manquants, dialogues écrits et grammaire.
- Corrections détaillées à lire et séances de 5 ou 10 questions.
- Profils, niveaux, erreurs, roadmap et reprise de séance propres au type 2.
- Conservation de l’entraînement existant et de sa progression.

La mise à jour de l’APK principal conserve son package et exige la signature Android de la version distribuée.
