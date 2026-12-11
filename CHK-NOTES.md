# Notes de reprise — Parloya : 6 langues en jeu

## Préparation Google Play autorisée — 11 décembre 2026

L’éditeur a validé l’APK `5.0.0-beta.1-preview`, puis accepté le nom commercial **Parloya : 6 langues en jeu** et demandé de commencer sa mise en ligne sur Google Play. Les mentions historiques « validation en attente » ci-dessous décrivent la livraison antérieure ; elles ne constituent plus un blocage ni une demande de confirmation à renouveler. Cette acceptation ne prouve pas un test détaillé de toutes les voix ou du microphone physique.

- Éditeur public : **Sync 30 Numérique**.
- Compte Play relu : **Organisation**, identifiant `6943961586606925576`.
- Package public préparé : `com.sync30.parloya` ; création dans la Console en cours, non encore confirmée.
- Modèle préparé : application payante au téléchargement, conformément à l’intention de vente ; aucun prix Parloya n’a encore été validé.
- Identité prévue : `5.0.0` / versionCode `27`, canal Play distinct des packages historiques et de l’APK de test.
- Politique de confidentialité prévue : `https://sync30.onrender.com/numerique/parloya/confidentialite.html` ; mise en ligne non encore confirmée.
- Nouvelle clé d’importation dédiée créée, RSA 4096 / PKCS12 chiffré, alias public `parloya-upload` ; sauvegarde chiffrée privée conservée hors dépôt.
- Certificat d’importation SHA-256 : `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`.
- Secrets GitHub à configurer et vérifier : `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS`, `PARLOYA_KEY_PASSWORD`. Ne jamais en écrire les valeurs dans le dépôt, les rapports ou les journaux.

**EN COURS :** adaptation API 36, séparation des mises à jour Play/GitHub, dépendances natives compatibles 16 Ko, audio local dans le canal Play, fiche et déclarations. **Aucun AAB Parloya compilé, importé ou soumis n’est encore attesté à ce point de reprise.**

---

**Dernière mise à jour : 11 décembre 2026 — heure de Paris.**

**FAIT :** la préversion `5.0.0-beta.1` a été compilée, testée sur émulateur Android 35 et publiée sur GitHub avec son APK, ses métadonnées et son SHA-256. La livraison vérifiée concerne uniquement l’application de test séparée. **Aucune version n’a été soumise ou publiée sur Google Play.** L’installation sur le téléphone de l’éditeur et la validation humaine des contenus et des voix restent à faire.

## Identité et traçabilité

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

## Fichiers livrés et identité de l’APK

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

## Objectif fonctionnel réalisé

- Accueil présentant anglais, espagnol, français, arabe, allemand et wolof.
- Choix séparé de la langue parlée et de la langue à apprendre, soit 30 directions distinctes.
- Onze activités communes : parcours, quiz avec audio, lecture seule, vocabulaire, chiffres/alphabet, grammaire/verbes, conversations, oral, révision, défi quotidien et point de départ.
- Profils Moi/Yvane/Nelvin ; progression et séances séparées par profil et paire de langues.
- XP, étoiles, erreurs, reprise et sauvegarde ; ateliers anglais historiques conservés via `legacy-home.html`.
- Texte et interface adaptés au sens d’écriture arabe ; rendu RTL contrôlé à 393 px sans dépassement horizontal.
- Bouton Retour Android : retour de l’activité vers le cours, puis vers le choix des langues ; fermeture de la fenêtre de choix sans quitter l’accueil. Ces parcours ont été vérifiés dans l’APK installée sur émulateur.
- Corpus vérifié : 200 mots, 92 phrases, 20 dialogues, 8 fiches grammaticales par cible, 6 verbes × 9 formes par langue, nombres 0–100 et alphabets.

Les étapes pédagogiques ne correspondent pas à une certification CECRL. Ce contenu d’initiation reste soumis à une validation linguistique humaine avant une publication sur le Store.

## Audio

- Anglais : moteur Android correspondant à la langue, avec Kokoro hors ligne conservé comme option.
- Espagnol, français, arabe et allemand : sélection d’une voix Android de la langue demandée, sans substitution silencieuse par une voix d’une autre langue.
- Wolof : clips synthétiques intégrés à l’APK ; génération CPU via `scripts/generate-wolof-audio.py`, dépendances et révisions des modèles épinglées.
- La chaîne wolof utilise le modèle SpeechT5 déclaré MIT et cite les données d’apprentissage CC BY 4.0. Révisions, auteurs et méthode figurent dans [la notice audio](audio/wo/THIRD_PARTY_NOTICES.md).
- Pack complet vérifié dans la livraison : **510 entrées de manifeste, 481 MP3 distincts**, environ 4,382 Mo. La couverture des textes jouables et l’intégrité du pack embarqué ont été contrôlées.
- Lecture native wolof réussie sur Android 35 pour « Naka nga def? », avec callbacks `started` puis `done`.
- Ces contrôles techniques ne constituent pas une écoute humaine intégrale. Prononciation, rythme, naturel et qualité de toutes les voix restent à valider sur téléphone, notamment avec un locuteur wolof.
- Reconnaissance vocale : disponibilité et éventuel besoin de réseau dépendent du service Android. L’enregistrement local et la réécoute ne constituent pas une note automatique de prononciation ; le microphone physique reste à tester.

## Résultats vérifiés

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

## Signature et canal de livraison

**BLOQUÉ pour une mise à jour du package principal :** la configuration de signature historique est absente. Aucune APK principale n’a donc été produite ou présentée comme une mise à jour compatible.

Le workflow contrôle uniquement la présence des secrets suivants, sans afficher leur valeur :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Une future APK principale ne pourra être livrée comme mise à jour compatible qu’après comparaison de son certificat avec celui de la Release stable précédente. Le package identique et un versionCode supérieur sont également exigés.

La livraison actuelle utilise **une APK `.preview` séparée**. Sa clé debug est propre au build ; sa pérennité n’est pas garantie. Ne pas annoncer une mise à jour en place de l’application principale, d’une ancienne preview ou d’un futur build de test. L’updater refuse une signature incompatible. L’installation de cette variante ne remplace pas l’application principale ni ses données. Ne pas résoudre une incompatibilité par une désinstallation sans sauvegarde contrôlée.

La préversion a été publiée avec `latest=false` et la dernière stable reste `v3.9.1`. Aucun ancien tag ni APK n’a été remplacé.

## Corrections techniques retenues

- Installation explicite de FFmpeg avant la génération wolof, pour rendre le build indépendant des outils préinstallés du runner.
- Lecture stricte des certificats `apksigner` dans les formats signataire numéroté et plage de SDK ; build-tools fixé à `35.0.0`, code retour obligatoire et diagnostics publics conservés en cas d’erreur.
- Bouton Retour Android et contrôles du WebView ajustés puis vérifiés sur l’APK installée ; artefacts de test et rapports conservés.

## Reste à faire après livraison

1. Installer cette APK de test sur le téléphone de l’éditeur et recueillir son acceptation ou ses corrections.
2. Essayer les six langues et plusieurs sens d’apprentissage ; vérifier les consignes, les contenus arabes et wolof, les dialogues et les étapes de difficulté.
3. Écouter les voix sur l’appareil, vérifier le microphone réel, la reconnaissance disponible, l’enregistrement et la réécoute ; tester les interruptions et le fonctionnement hors connexion.
4. Vérifier l’export puis la restauration d’une sauvegarde sur téléphone et consigner le résultat.
5. Préparer une publication Google Play seulement après validation : identité du produit, package public, signature durable, politique de confidentialité, SDK, permissions, déclarations, fiche et modèle de vente.

**Retour du test utilisateur : en attente.** Aucun résultat de test sur téléphone physique ni aucune validation humaine globale de prononciation ne doit être déduit du succès CI.
