# Génération du pack audio wolof

Le pack est produit pendant la compilation, puis embarqué dans l'APK. La
synthèse sur ordinateur ne nécessite ni clé API, ni compte Hugging Face,
ni achat. À l'usage, la lecture de ces fichiers est hors ligne.

## Environnement testé

Python 3.12, Node.js, ffmpeg / ffprobe et environ 1,5 Go d'espace libre pour
les modèles et dépendances (hors espace de compilation Android). Créer un
environnement Python isolé, puis lancer :

```sh
python -m pip install torch==2.5.1 --index-url https://download.pytorch.org/whl/cpu
python -m pip install -r scripts/requirements-wolof-audio.txt
python scripts/generate-wolof-audio.py
```

Le modèle SpeechT5 wolof (578 Mo), le vocodeur (51 Mo) et les vecteurs
acoustiques (18 Mo) restent dans le cache Hugging Face. Ils ne sont jamais
copiés dans les ressources Android. Les révisions sont épinglées dans le
script ; aucun code distant de modèle n'est chargé.

## Sorties et cache

- `audio/wo/*.mp3` : une séquence par texte unique normalisé ; mono 16 kHz,
  64 kbit/s, débit et hauteur réglables pendant la lecture Android.
- `audio/wo/manifest.json` : texte, chemin exact, durée et SHA-256 de chaque
  fichier ; empreinte du corpus et révisions des modèles.
- `audio/wo/THIRD_PARTY_NOTICES.md` : crédits distribués avec l'application.

Pour le cache CI, utiliser le SHA de `language-content.js`, du script et de
`requirements-wolof-audio.txt`. Un changement de modèle doit changer la clé
de cache. Ne restaurer des MP3 d'une autre révision du générateur que pour
un ajout de contenu volontaire et contrôlé. Le générateur réutilise les
fichiers existants dont le nom correspond au même texte.

Le manifeste n'est remplacé qu'après la génération de tous les clips. Un
échec ne doit pas produire une APK présentée comme possédant le pack complet.

## Contrôles

La génération échoue si le tokenizer rencontre un caractère inconnu, si
le signal contient une valeur non finie, si le son est silencieux ou trop
court, ou si ffmpeg échoue. L'intégrité des MP3 est vérifiable via le manifeste.
Les paroles sont synthétiques : ces contrôles ne certifient pas l'accent
ni la prononciation. Une écoute par un locuteur wolof reste prévue dans le
test utilisateur avant une éventuelle publication Play Store.

Phrase du corpus pour le test de lecture natif : `Naka nga def?`.
