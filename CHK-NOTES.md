# Notes de reprise — Parloya : 6 langues en jeu

## État actuel — préparation Google Play, 11 décembre 2026

**FAIT :** l’éditeur a validé l’APK `5.0.0-beta.1-preview`, accepté le nom **Parloya : 6 langues en jeu** et autorisé le début de la mise en ligne. L’AAB public est compilé et signé localement ; la fiche, les visuels et les déclarations sont préparés. Les deux pages légales sont en ligne. **Aucun import d’AAB, aucune soumission et aucune publication Google Play ne sont confirmés.**

Les mentions historiques « validation en attente » plus bas décrivent la livraison précédente : ne pas redemander cette autorisation. L’acceptation de l’éditeur ne vaut pas validation détaillée de toutes les voix, du microphone physique ou des traductions.

### Identité et sources actuelles

| Élément | Valeur confirmée |
| --- | --- |
| Nom public | Parloya : 6 langues en jeu |
| Éditeur | Sync 30 Numérique |
| Dépôt / branche | `Chasmet/Application-anglais-` / `work/parloya-play` |
| Source produit | `43663b92083d4f2b4217340b143bf7fdb777a7bd` |
| Commit du workflow actuel | `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` |
| Package public / version / versionCode | `com.sync30.parloya` / `5.0.0` / `27` |
| Android cible | API `36` ; version release non débogable |
| Compte Play relu | Organisation, identifiant `6943961586606925576` |
| Création de l’application Play | Demandée une seule fois ; issue inconnue, création non confirmée |
| Modèle de vente préparé | Application payante au téléchargement ; prix et pays restant à définir |
| Proposition de prix | `2,99 €` évoqués, **non validés** ; ne pas appliquer sans accord |

L’application publique et ses profils visibles ont été renommés. Les identifiants internes et les formats de sauvegarde sont conservés. La variante Play utilise une reconnaissance sur l’appareil quand elle est disponible et des voix TTS déclarées locales ; elle n’active pas de repli vocal distant. L’updater Play ouvre la boutique et ne télécharge pas d’APK externe. La variante directe reste séparée.

### Artefacts publics préparés et vérifiés localement

| Artefact | Taille exacte | SHA-256 |
| --- | --- | --- |
| `Parloya-5.0.0.aab` | `148856994` octets | `2fb8d97369f2e3e9658dc4889d2f02b9dcdde987f0c5622149b085630b9bb099` |
| `Parloya-5.0.0-universal.apk` | `229292688` octets | `9d25528fb8517bc99c08de7ab415ffe7fd9e0e5b89bc4767c3886cc94a902799` |

**TESTÉ :** signature de l’AAB et **4 677 entrées de charge utile signées** ; package, version, API, assets et pack de **481 MP3 wolof** contrôlés. Alignements des bibliothèques ELF et du ZIP vérifiés pour **16 Ko**. Le manifeste public ne contient pas `REQUEST_INSTALL_PACKAGES` et l’updater APK externe est absent de la variante Play. Ces vérifications statiques ne remplacent pas le résultat du test Android 16 ci-dessous.

Les fichiers et rapports JSON correspondants sont préparés dans le dossier de livraison `parloya-play-deliverables`, hors du dépôt. Les empreintes ci-dessus identifient les artefacts vérifiés ; un rebuild peut produire d’autres hashes et doit être contrôlé à nouveau.

### Résultats de tests actuels

| Contrôle | État confirmé |
| --- | --- |
| Tests Java | **TESTÉ : 4 tests réussis** |
| Android Lint | **TESTÉ : 0 erreur, 7 avertissements** |
| JavaScript | **TESTÉ : 65 tests réussis en CI** |
| CI actuelle | [Run 48821276124](https://github.com/Chasmet/Application-anglais-/actions/runs/48821276124) |
| Vérifications JavaScript et scripts du run | **TESTÉ : job `verify` réussi** |
| Visuels du run | **TESTÉ : job graphics réussi** |
| Exécution Android 16 / pages mémoire de 16 Ko | **TESTÉ : job `android_validation` réussi ; pages réelles de 16 384 octets** |
| Installation par la piste interne Google Play | **RESTANT À FAIRE** |
| Microphone physique et écoute complète sur téléphone | **RESTANT À FAIRE** |

Le premier essai Android du run `48817859359` a échoué avant les parcours : l’émulateur API 36 / 16 Ko doté de 2 Go de RAM a tué le rendu WebView puis l’application par manque de mémoire. Le chargement natif ONNX 1.22.0 avait réussi. Le correctif `8aea863f0ce54dcdb4ef23ba7e19dd0d91fbae95` porte seulement les deux émulateurs à 4 Go ; aucun code produit ni contrôle n’a été modifié. Les preuves de cet essai sont conservées dans `android-validation/run-48817859359-failed/`. Le run `48821276124` a confirmé cette correction : tous les parcours prévus ont réussi.

**Résultat Android 16 / 16 Ko confirmé :**

- Job `android_validation` **150110622044**, état `success`, dans le run `48821276124`.
- Artefact **16542771701**, archive SHA-256 `109c76688564f7a4b8794c12638332813052a68d6844b533ae6b66a583d5d21b`, téléchargée et vérifiée ; preuves dans `android-validation/run-48821276124-passed/`.
- Six parcours exécutés : espagnol → anglais, français → espagnol, allemand → français, français → arabe, arabe → allemand et français → wolof. Sélection de source, RTL, quiz, correction, question suivante et onze modules communs vérifiés.
- Retour Android exercice → cours → accueil et fermeture du dialogue vérifiés ; ancien anglais et persistance après rechargement conservés.
- ONNX Runtime **1.22.0** réellement chargé ; clip wolof « Naka nga def? » démarré puis terminé avec le statut `done`. Les ponts natifs déclarent TTS local et reconnaissance sur appareil. Aucun plantage fatal ni erreur JavaScript capturée dans les parcours.
- Sept captures distinctes de l’APK sur émulateur examinées, en **320 × 640**. Les six visuels Web haute résolution de la fiche ont leur propre provenance dans `play-store/graphics/README.md`.

**Limite précise :** l’exécution porte sur l’APK Play debug `com.sync30.parloya.preview`, `5.0.0-preview` / `27`, SHA-256 `60dc8d5555aa073d3cc3a017348a3562cbf4340025a6af3d10929a100450ddbe`. L’AAB release signé localement a été vérifié séparément, sans être exécuté par ce job. Les huit bibliothèques natives de ces deux binaires sont identiques par empreinte. Les sons de la CI ont été régénérés ; l’AAB conserve le pack approuvé. Aucune identité des MP3 entre ces deux builds, écoute humaine intégrale ou reconnaissance d’une vraie voix au microphone n’est affirmée.

Le job distinct `play` **150113480154** a échoué uniquement au contrôle initial des quatre secrets GitHub ; aucun livrable release CI n’a été produit. Cela ne remet pas en cause les vérifications de l’AAB signé localement et ne constitue pas un import dans Play Console.

### Documents légaux en ligne

**TESTÉ :** les deux pages répondent en **HTTP 200** et leurs octets correspondent exactement aux HTML préparés dans `play-store/`.

- Confidentialité : https://sync30.onrender.com/numerique/parloya/confidentialite.html
- Conditions d’utilisation : https://sync30.onrender.com/numerique/parloya/conditions-utilisation.html
- Dépôt du site : `Chasmet/sync30`, commit `0317c84d17e070dce42e816aa08d906b2324da30`.
- Render : déploiement **live** `dep-dce1j37f3r2c73euau0g`.

La politique décrit aussi la sauvegarde Android (`allowBackup=true`) et l’export JSON vers un emplacement choisi, éventuellement cloud. Elle n’affirme pas que toutes les données ne peuvent jamais quitter l’appareil. Les détails et les références du corpus pour IARC figurent dans `play-store/DECLARATIONS.md` ; aucune classification n’a été inventée.

### Signature et conservation des clés

**FAIT :** clé d’importation dédiée créée, RSA 4096 / PKCS12 chiffré, alias public `parloya-upload`. Le fichier privé `parloya-upload.p12` et le fichier privé `Parloya-signature-recuperation-privee.json` sont sauvegardés durablement hors dépôt, dans l’espace de fichiers personnel de l’éditeur. Les retrouver par leur nom si l’environnement temporaire a été effacé. Ne jamais copier leur contenu dans les notes, le dépôt ou les journaux.

Certificat public d’importation SHA-256 : `28eb1fc170329f4abdfa7727426f73dc591fa505e1845569e88e3eafe29e1679`.

**BLOQUÉ pour une signature CI reproductible :** la création / disponibilité des quatre secrets GitHub n’est pas confirmée : `PARLOYA_KEYSTORE_BASE64`, `PARLOYA_KEYSTORE_PASSWORD`, `PARLOYA_KEY_ALIAS`, `PARLOYA_KEY_PASSWORD`. Seuls leurs noms sont documentés ici. La compilation et la signature locales réussies ne prouvent pas leur présence dans GitHub.

La clé utilisée pour les tests est distincte. **Ne pas installer l’APK universel release `com.sync30.parloya` sur le téléphone de l’éditeur :** il est signé par la clé d’importation, qui ne doit pas être assimilée au futur certificat de signature d’application Google Play. Une clé de signature gérée par Google est prévue, mais ce choix n’est pas encore confirmé dans Console. Utiliser une variante de test séparée ou, après import confirmé, la piste interne Play. Ne jamais désinstaller une application existante pour résoudre un conflit de signature sans sauvegarde contrôlée.

### Blocages et reprise concrète

- **BLOQUÉ :** CHK Android est hors ligne ; aucun test sur le téléphone via ce canal n’est confirmé.
- **BLOQUÉ :** l’état de la création Play reste inconnu après une seule demande. Relire la Console avant de retenter, afin de ne pas créer de doublon.
- **BLOQUÉ :** configuration des quatre secrets GitHub non confirmée ; accès / action propriétaire à reprendre selon l’état réel du navigateur.
- **TESTÉ :** validation Android 16 / 16 Ko terminée ; preuves conservées séparément de l’essai initial en échec.
- **RESTANT À FAIRE :** confirmer la création de l’application et le package exact dans Console, régler le français comme langue par défaut (le formulaire initial affichait encore `en-US`), puis importer l’AAB signé et vérifier l’acceptation par Play.
- **RESTANT À FAIRE :** renseigner les déclarations exactes, le public cible, le résultat IARC, le prix autorisé et les pays ; la proposition `2,99 €` n’est pas un accord.
- **RESTANT À FAIRE :** tester la piste interne, les ressources vocales disponibles, le microphone et la restauration des données, puis soumettre et suivre le statut réel. « Compilé », « importé », « soumis » et « publié » restent des états distincts.

---

## Historique séparé — livraison de l’APK de test antérieure

**Les sections ci-dessous conservent le point de reprise de la préversion `5.0.0-beta.1`. Elles ne décrivent pas l’état actuel de Parloya.** Les attentes de validation ou de préparation Play qui y figurent ont été remplacées par l’état actuel ci-dessus. Les résultats Android 35 de cette préversion ne valent pas résultat Android 16 du nouvel AAB.

**Dernière mise à jour : 11 décembre 2026 — heure de Paris.**

**FAIT :** la préversion `5.0.0-beta.1` a été compilée, testée sur émulateur Android 35 et publiée sur GitHub avec son APK, ses métadonnées et son SHA-256. La livraison vérifiée concerne uniquement l’application de test séparée. **Aucune version n’a été soumise ou publiée sur Google Play.** L’installation sur le téléphone de l’éditeur et la validation humaine des contenus et des voix restent à faire.

### Identité et traçabilité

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

### Fichiers livrés et identité de l’APK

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

### Objectif fonctionnel réalisé

- Accueil présentant anglais, espagnol, français, arabe, allemand et wolof.
- Choix séparé de la langue parlée et de la langue à apprendre, soit 30 directions distinctes.
- Onze activités communes : parcours, quiz avec audio, lecture seule, vocabulaire, chiffres/alphabet, grammaire/verbes, conversations, oral, révision, défi quotidien et point de départ.
- Profils Moi/Yvane/Nelvin ; progression et séances séparées par profil et paire de langues.
- XP, étoiles, erreurs, reprise et sauvegarde ; ateliers anglais historiques conservés via `legacy-home.html`.
- Texte et interface adaptés au sens d’écriture arabe ; rendu RTL contrôlé à 393 px sans dépassement horizontal.
- Bouton Retour Android : retour de l’activité vers le cours, puis vers le choix des langues ; fermeture de la fenêtre de choix sans quitter l’accueil. Ces parcours ont été vérifiés dans l’APK installée sur émulateur.
- Corpus vérifié : 200 mots, 92 phrases, 20 dialogues, 8 fiches grammaticales par cible, 6 verbes × 9 formes par langue, nombres 0–100 et alphabets.

Les étapes pédagogiques ne correspondent pas à une certification CECRL. Ce contenu d’initiation reste soumis à une validation linguistique humaine avant une publication sur le Store.

### Audio

- Anglais : moteur Android correspondant à la langue, avec Kokoro hors ligne conservé comme option.
- Espagnol, français, arabe et allemand : sélection d’une voix Android de la langue demandée, sans substitution silencieuse par une voix d’une autre langue.
- Wolof : clips synthétiques intégrés à l’APK ; génération CPU via `scripts/generate-wolof-audio.py`, dépendances et révisions des modèles épinglées.
- La chaîne wolof utilise le modèle SpeechT5 déclaré MIT et cite les données d’apprentissage CC BY 4.0. Révisions, auteurs et méthode figurent dans [la notice audio](audio/wo/THIRD_PARTY_NOTICES.md).
- Pack complet vérifié dans la livraison : **510 entrées de manifeste, 481 MP3 distincts**, environ 4,382 Mo. La couverture des textes jouables et l’intégrité du pack embarqué ont été contrôlées.
- Lecture native wolof réussie sur Android 35 pour « Naka nga def? », avec callbacks `started` puis `done`.
- Ces contrôles techniques ne constituent pas une écoute humaine intégrale. Prononciation, rythme, naturel et qualité de toutes les voix restent à valider sur téléphone, notamment avec un locuteur wolof.
- Reconnaissance vocale : disponibilité et éventuel besoin de réseau dépendent du service Android. L’enregistrement local et la réécoute ne constituent pas une note automatique de prononciation ; le microphone physique reste à tester.

### Résultats vérifiés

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

### Signature et canal de livraison

**BLOQUÉ pour une mise à jour du package principal :** la configuration de signature historique est absente. Aucune APK principale n’a donc été produite ou présentée comme une mise à jour compatible.

Le workflow contrôle uniquement la présence des secrets suivants, sans afficher leur valeur :

- `ANDROID_KEYSTORE_BASE64`
- `ANDROID_KEYSTORE_PASSWORD`
- `ANDROID_KEY_ALIAS`
- `ANDROID_KEY_PASSWORD`

Une future APK principale ne pourra être livrée comme mise à jour compatible qu’après comparaison de son certificat avec celui de la Release stable précédente. Le package identique et un versionCode supérieur sont également exigés.

La livraison actuelle utilise **une APK `.preview` séparée**. Sa clé debug est propre au build ; sa pérennité n’est pas garantie. Ne pas annoncer une mise à jour en place de l’application principale, d’une ancienne preview ou d’un futur build de test. L’updater refuse une signature incompatible. L’installation de cette variante ne remplace pas l’application principale ni ses données. Ne pas résoudre une incompatibilité par une désinstallation sans sauvegarde contrôlée.

La préversion a été publiée avec `latest=false` et la dernière stable reste `v3.9.1`. Aucun ancien tag ni APK n’a été remplacé.

### Corrections techniques retenues

- Installation explicite de FFmpeg avant la génération wolof, pour rendre le build indépendant des outils préinstallés du runner.
- Lecture stricte des certificats `apksigner` dans les formats signataire numéroté et plage de SDK ; build-tools fixé à `35.0.0`, code retour obligatoire et diagnostics publics conservés en cas d’erreur.
- Bouton Retour Android et contrôles du WebView ajustés puis vérifiés sur l’APK installée ; artefacts de test et rapports conservés.

### Reste à faire après livraison

1. Installer cette APK de test sur le téléphone de l’éditeur et recueillir son acceptation ou ses corrections.
2. Essayer les six langues et plusieurs sens d’apprentissage ; vérifier les consignes, les contenus arabes et wolof, les dialogues et les étapes de difficulté.
3. Écouter les voix sur l’appareil, vérifier le microphone réel, la reconnaissance disponible, l’enregistrement et la réécoute ; tester les interruptions et le fonctionnement hors connexion.
4. Vérifier l’export puis la restauration d’une sauvegarde sur téléphone et consigner le résultat.
5. Préparer une publication Google Play seulement après validation : identité du produit, package public, signature durable, politique de confidentialité, SDK, permissions, déclarations, fiche et modèle de vente.

**Retour du test utilisateur : en attente.** Aucun résultat de test sur téléphone physique ni aucune validation humaine globale de prononciation ne doit être déduit du succès CI.
