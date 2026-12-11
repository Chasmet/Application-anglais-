# Voix wolof embarquée — crédits et méthode

Les fichiers MP3 de ce dossier sont des paroles synthétiques produites pour les
leçons de Sync 30 Langues. Ils se lisent hors ligne. Aucun modèle de synthèse,
compte tiers, clé API ou enregistrement du microphone n'est embarqué ici.

## Sources de la synthèse

- **AYI-TEKK/tts-wo**, modèle SpeechT5 adapté au wolof, auteur indiqué : Bilal FAYE.
  La fiche du modèle déclare la licence MIT.
  Révision : `49130f09caeec64cd62a0ba3c5b66489be11ed85`.
  https://huggingface.co/AYI-TEKK/tts-wo
- **Microsoft SpeechT5 / SpeechT5 HiFi-GAN**, licence MIT.
  Révision du vocodeur : `bb6f429406e86a9992357a972c0698b22043307d`.
  https://huggingface.co/microsoft/speecht5_hifigan
  https://github.com/microsoft/SpeechT5
- **Matthijs/cmu-arctic-xvectors**, vecteurs de voix utilisés selon l'exemple
  officiel SpeechT5 ; fiche déclarée MIT.
  Révision : `5c1297a9eb6c91714ea77c0d4ac5aca9b6a952e5`.
  https://huggingface.co/datasets/Matthijs/cmu-arctic-xvectors
- Le modèle wolof cite les données **galsenai/wolof_tts**, distribuées sous
  CC BY 4.0, collectées par Baamtu Datamation pour le programme AI4D, mises à
  disposition par GalsenAI. Auteurs de la collecte : Thierno Ibrahima Diop,
  Demba AW, Ami Jaane, Mamadou Badiane. Corpus d'origine :
  https://doi.org/10.5281/zenodo.4498861
  https://huggingface.co/datasets/galsenai/wolof_tts

## Reproduction et contrôle

Le script `scripts/generate-wolof-audio.py` extrait les textes wolof du corpus,
épingle les révisions des modèles, génère la parole sur CPU, normalise le
niveau avec une réserve avant saturation, puis encode en MP3 mono, 16 kHz,
64 kbit/s. Le manifeste relie chaque phrase à son fichier et à son SHA-256.
Le modèle n'est téléchargé que sur la machine de génération, jamais dans l'APK.

La présence de son, les durées, l'absence de valeurs invalides et la couverture
des textes sont contrôlées automatiquement. La prononciation et le naturel
restent à valider à l'écoute par un locuteur wolof lors du test de l'application.
Une voix française ou anglaise ne remplace jamais une phrase wolof manquante.
