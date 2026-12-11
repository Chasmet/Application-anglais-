/* Shared course state. Every learner and ordered language pair has its own progress. */
(() => {
  'use strict';
  const data = window.LANGUAGE_CONTENT;
  const codes = ['en', 'es', 'fr', 'ar', 'de', 'wo'];
  const strings = {
    record: ['Record myself','Grabar mi voz','M’enregistrer','تسجيل صوتي','Mich aufnehmen','Denc sama baat'],
    playRecord: ['Play my recording','Escuchar mi grabación','Me réécouter','الاستماع لتسجيلي','Aufnahme anhören','Dégluwaat sama baat'],
    recording: ['Recording…','Grabando…','Enregistrement…','جارٍ التسجيل…','Aufnahme läuft…','Mi ngi denc…'],
    recordingNote: ['Your recording stays on this device. Compare it with the example.','La grabación queda en este dispositivo. Compárala con el ejemplo.','Ton enregistrement reste sur cet appareil. Compare-le avec l’exemple.','يبقى التسجيل على هذا الجهاز. قارنه بالمثال.','Die Aufnahme bleibt auf diesem Gerät. Vergleiche sie mit dem Beispiel.','Sa baat denc na ci sa telefon. Mengaleel ko ak misaal bi.'],
    tagline: ['A little progress, every day.', 'Un pequeño paso, cada día.', 'Un petit pas, chaque jour.', 'خطوة صغيرة كل يوم.', 'Jeden Tag ein kleiner Schritt.', 'Jéego bu ndaw, bés bu nekk.'],
    choose: ['Which language today?', '¿Qué idioma hoy?', 'Quelle langue aujourd’hui ?', 'أي لغة اليوم؟', 'Welche Sprache heute?', 'Ban làkk tey?'],
    speak: ['I speak', 'Hablo', 'Je parle', 'أتحدث', 'Ich spreche', 'Dama wax'],
    learn: ['I want to learn', 'Quiero aprender', 'Je veux apprendre', 'أريد أن أتعلم', 'Ich möchte lernen', 'Dama bëgg jàng'],
    start: ['Let’s go', 'Empezar', 'C’est parti', 'لنبدأ', 'Los geht’s', 'Na nu tàmbali'],
    cancel: ['Cancel', 'Cancelar', 'Annuler', 'إلغاء', 'Abbrechen', 'Bayyi'],
    continue: ['Continue', 'Continuar', 'Continuer', 'متابعة', 'Weiter', 'Wéyal'],
    resume: ['Resume my session', 'Continuar mi sesión', 'Reprendre ma séance', 'متابعة جلستي', 'Meine Sitzung fortsetzen', 'Wéyal sama njàng'],
    settings: ['Settings', 'Ajustes', 'Réglages', 'الإعدادات', 'Einstellungen', 'Tànneef yi'],
    languages: ['Languages', 'Idiomas', 'Langues', 'اللغات', 'Sprachen', 'Làkk yi'],
    learner: ['Learner', 'Estudiante', 'Apprenant', 'المتعلم', 'Lernende Person', 'Jàngkat'],
    me: ['Me', 'Yo', 'Moi', 'أنا', 'Ich', 'Man'],
    profile2: ['Profile 2','Perfil 2','Profil 2','الملف ٢','Profil 2','Porofil 2'],
    profile3: ['Profile 3','Perfil 3','Profil 3','الملف ٣','Profil 3','Porofil 3'],
    progress: ['My progress', 'Mi progreso', 'Ma progression', 'تقدمي', 'Mein Fortschritt', 'Sama jëm kanam'],
    streak: ['day streak', 'días seguidos', 'jours de suite', 'أيام متتالية', 'Tage in Folge', 'bés yu toppante'],
    goal: ['Daily goal', 'Objetivo diario', 'Objectif du jour', 'هدف اليوم', 'Tagesziel', 'Li ñu bëgg matal tey'],
    questions: ['questions', 'preguntas', 'questions', 'أسئلة', 'Fragen', 'laaj'],
    home: ['My course', 'Mi curso', 'Mon parcours', 'دورتي', 'Mein Kurs', 'Sama njàng'],
    from: ['From', 'Desde', 'À partir du', 'انطلاقًا من', 'Ausgehend von', 'Tambalee ci'],
    change: ['Change languages', 'Cambiar idiomas', 'Changer de langues', 'تغيير اللغات', 'Sprachen wechseln', 'Soppi làkk yi'],
    beginner: ['First steps', 'Primeros pasos', 'Premiers pas', 'الخطوات الأولى', 'Erste Schritte', 'Jéego yi njëkk'],
    intermediate: ['Everyday life', 'Vida cotidiana', 'Au quotidien', 'الحياة اليومية', 'Im Alltag', 'Dundin wu bés bu nekk'],
    advanced: ['Go further', 'Ir más lejos', 'Aller plus loin', 'المضي قدمًا', 'Weiterkommen', 'Jëm kanam'],
    path: ['Guided journey', 'Ruta guiada', 'Parcours guidé', 'مسار موجه', 'Geführter Lernpfad', 'Yoonu njàng'],
    pathSub: ['Small lessons, stars and milestones', 'Lecciones, estrellas y etapas', 'Petites leçons, étoiles et étapes', 'دروس قصيرة ونجوم ومراحل', 'Kleine Lektionen und Sterne', 'Lesoŋ yu ndaw ak biddiiw'],
    quiz: ['Listening quiz', 'Cuestionario de escucha', 'Quiz avec audio', 'اختبار الاستماع', 'Hörquiz', 'Laaj ak dégg'],
    quizSub: ['Listen, match and build sentences', 'Escucha, relaciona y forma frases', 'Écoute, associe et construis des phrases', 'استمع وطابق وركب الجمل', 'Hören, zuordnen und Sätze bauen', 'Déglul, boole te def ay wax'],
    reading: ['Reading only', 'Solo lectura', 'Lecture seule', 'القراءة فقط', 'Nur Lesen', 'Jàng rekk'],
    readingSub: ['A full session without microphone or sound', 'Una sesión sin micrófono ni sonido', 'Une séance complète sans micro ni son', 'جلسة كاملة دون ميكروفون أو صوت', 'Eine Sitzung ohne Mikrofon und Ton', 'Njàng bu amul mikro ak baat'],
    vocabulary: ['Vocabulary', 'Vocabulario', 'Vocabulaire', 'المفردات', 'Wortschatz', 'Baat yi'],
    vocabularySub: ['Browse words and listen at your pace', 'Palabras y audio a tu ritmo', 'Des mots à explorer et à écouter', 'استكشف الكلمات واستمع إليها', 'Wörter entdecken und anhören', 'Seet baat yi te déglu'],
    numbers: ['Numbers & alphabet', 'Números y alfabeto', 'Chiffres & alphabet', 'الأرقام والأبجدية', 'Zahlen und Alphabet', 'Limañ ak araf'],
    numbersSub: ['Count to 100 and discover the letters', 'Cuenta hasta 100 y descubre las letras', 'Compte jusqu’à 100 et découvre les lettres', 'عد إلى مئة واكتشف الحروف', 'Bis 100 zählen und Buchstaben entdecken', 'Limal ba téeméer te xam araf yi'],
    grammar: ['Grammar & verbs', 'Gramática y verbos', 'Grammaire & verbes', 'القواعد والأفعال', 'Grammatik und Verben', 'Sàrtu làkk ak jëf'],
    grammarSub: ['Clear patterns with translated examples', 'Reglas claras con ejemplos traducidos', 'Des règles claires et des exemples traduits', 'قواعد واضحة وأمثلة مترجمة', 'Klare Regeln mit übersetzten Beispielen', 'Ay sàrt yu leer ak misaal'],
    dialogues: ['Conversations', 'Conversaciones', 'Conversations', 'المحادثات', 'Gespräche', 'Waxtaan yi'],
    dialoguesSub: ['Real situations, turn by turn', 'Situaciones reales, paso a paso', 'Des situations concrètes, réplique par réplique', 'مواقف عملية خطوة بخطوة', 'Alltagssituationen Schritt für Schritt', 'Waxtaan yu aju ci dundin'],
    oral: ['Speak & listen', 'Hablar y escuchar', 'Parler & écouter', 'التحدث والاستماع', 'Sprechen und hören', 'Wax ak déglu'],
    oralSub: ['Normal or slow audio, repetition and microphone', 'Audio normal o lento, repetición y micrófono', 'Voix normale ou lente, répétition et micro', 'صوت عادي أو بطيء وتكرار وميكروفون', 'Normale oder langsame Stimme und Mikrofon', 'Baat bu gaaw walla bu yéex ak mikro'],
    review: ['Review mistakes', 'Repasar errores', 'Réviser mes erreurs', 'مراجعة الأخطاء', 'Fehler wiederholen', 'Jubanti sama njuumte'],
    reviewSub: ['Practice what needs another try', 'Practica lo que necesita otro intento', 'Retrouve ce qui mérite un nouvel essai', 'تدرب على ما يحتاج إلى محاولة أخرى', 'Übe, was noch einen Versuch braucht', 'Jàngaat li la jafe'],
    daily: ['Daily challenge', 'Reto diario', 'Défi du jour', 'تحدي اليوم', 'Tagesaufgabe', 'Jéemaantu bés bi'],
    placement: ['Find my starting point', 'Encontrar mi punto de partida', 'Trouver mon point de départ', 'تحديد نقطة البداية', 'Meinen Einstieg finden', 'Xam fu ma wara tàmbalee'],
    placementNote: ['This is a practice guide, not a language certification.', 'Es una orientación práctica, no una certificación.', 'Un repère pour t’entraîner, sans certification de niveau.', 'دليل للتدريب وليس شهادة مستوى.', 'Eine Lernhilfe, keine Sprachzertifizierung.', 'Ndimbal la ci njàng, du kayitu seede.'],
    legacy: ['Original English workshops', 'Talleres de inglés originales', 'Ateliers anglais d’origine', 'أنشطة الإنجليزية الأصلية', 'Bisherige Englischübungen', 'Njàngum anglais bu njëkk'],
    legacySub: ['Your existing English activities and progress', 'Tus actividades y progreso anteriores', 'Tes activités et ta progression existantes', 'أنشطتك وتقدمك السابق', 'Deine bisherigen Aktivitäten und Fortschritte', 'Sa njàng ak sa jëm kanam bu njëkk'],
    search: ['Search a word', 'Buscar una palabra', 'Chercher un mot', 'ابحث عن كلمة', 'Ein Wort suchen', 'Seet ab baat'],
    all: ['All topics', 'Todos los temas', 'Tous les thèmes', 'جميع المواضيع', 'Alle Themen', 'Mbir yépp'],
    listen: ['Listen', 'Escuchar', 'Écouter', 'استمع', 'Anhören', 'Déglul'],
    slow: ['Slowly', 'Despacio', 'Lentement', 'ببطء', 'Langsam', 'Ndànk'],
    stop: ['Stop', 'Parar', 'Arrêter', 'توقف', 'Stoppen', 'Taxawal'],
    validate: ['Check', 'Comprobar', 'Valider', 'تحقق', 'Prüfen', 'Saytu'],
    correct: ['Well done!', '¡Muy bien!', 'Bien joué !', 'أحسنت!', 'Gut gemacht!', 'Baax na!'],
    incorrect: ['One more try next time. Here is the answer.', 'Lo intentarás de nuevo. Esta es la respuesta.', 'Tu réessaieras. Voici la bonne réponse.', 'ستحاول مجددًا. هذه هي الإجابة.', 'Beim nächsten Mal! Hier ist die Antwort.', 'Dinga jéemaat. Lii mooy tontu bi.'],
    chooseTranslation: ['Choose the translation', 'Elige la traducción', 'Choisis la traduction', 'اختر الترجمة', 'Wähle die Übersetzung', 'Tànnal tekki bi'],
    chooseTarget: ['Choose the matching word', 'Elige la palabra correcta', 'Trouve le mot qui correspond', 'اختر الكلمة المناسبة', 'Wähle das passende Wort', 'Tànnal baat bi dëppoo'],
    listenQuestion: ['Listen and choose the translation', 'Escucha y elige la traducción', 'Écoute et choisis la traduction', 'استمع واختر الترجمة', 'Höre zu und wähle die Übersetzung', 'Déglul te tànn tekki bi'],
    pairsQuestion: ['Match each word with its translation', 'Une cada palabra con su traducción', 'Associe chaque mot à sa traduction', 'طابق كل كلمة مع ترجمتها', 'Ordne die Übersetzungen zu', 'Boole baat bu nekk ak tekki bi'],
    sentenceQuestion: ['Put the words in order', 'Ordena las palabras', 'Remets les mots dans l’ordre', 'رتب الكلمات', 'Ordne die Wörter', 'Toftal baat yi'],
    blankQuestion: ['Find the missing word', 'Encuentra la palabra que falta', 'Trouve le mot manquant', 'ابحث عن الكلمة الناقصة', 'Finde das fehlende Wort', 'Seet baat bi des'],
    tfQuestion: ['Is this translation correct?', '¿Es correcta esta traducción?', 'Cette traduction est-elle correcte ?', 'هل هذه الترجمة صحيحة؟', 'Ist diese Übersetzung richtig?', 'Ndax tekki bii dëgg la?'],
    writeQuestion: ['Write the translation', 'Escribe la traducción', 'Écris la traduction', 'اكتب الترجمة', 'Schreibe die Übersetzung', 'Bindal tekki bi'],
    dictationQuestion: ['Listen and write what you hear', 'Escucha y escribe', 'Écoute puis écris ce que tu entends', 'استمع واكتب ما تسمع', 'Höre zu und schreibe', 'Déglul te bind li nga dégg'],
    true: ['True', 'Verdadero', 'Vrai', 'صحيح', 'Richtig', 'Dëgg'],
    false: ['False', 'Falso', 'Faux', 'خطأ', 'Falsch', 'Dëggul'],
    showAnswer: ['Show the answer', 'Mostrar respuesta', 'Voir la réponse', 'إظهار الإجابة', 'Antwort zeigen', 'Wone tontu bi'],
    next: ['Next', 'Siguiente', 'Suivant', 'التالي', 'Weiter', 'Bi ci topp'],
    previous: ['Previous', 'Anterior', 'Précédent', 'السابق', 'Zurück', 'Bi jiitu'],
    replay: ['Play again', 'Escuchar de nuevo', 'Réécouter', 'استمع مجددًا', 'Erneut anhören', 'Dégluwaat'],
    finish: ['Session complete', 'Sesión terminada', 'Séance terminée', 'انتهت الجلسة', 'Sitzung beendet', 'Njàng mi jeex na'],
    retry: ['Practice again', 'Practicar de nuevo', 'Recommencer', 'تدرب مجددًا', 'Noch einmal üben', 'Jéemaat'],
    noMistakes: ['Nothing to review yet. Start a session!', 'Todavía no hay errores. ¡Empieza una sesión!', 'Pas encore d’erreurs à réviser. Lance une séance !', 'لا أخطاء للمراجعة بعد. ابدأ جلسة!', 'Noch keine Fehler. Starte eine Sitzung!', 'Amul njuumte. Tàmbalil njàng mi!'],
    noResults: ['No results', 'Sin resultados', 'Aucun résultat', 'لا نتائج', 'Keine Ergebnisse', 'Amul lu ñu gis'],
    sessionSaved: ['Your session is saved. You can resume it later.', 'Tu sesión está guardada. Puedes volver después.', 'Ta séance est sauvegardée. Tu peux la reprendre plus tard.', 'تم حفظ جلستك. يمكنك متابعتها لاحقًا.', 'Deine Sitzung ist gespeichert.', 'Sa njàng denc nañu ko. Mën nga ko wéyal.'],
    answer: ['Your answer', 'Tu respuesta', 'Ta réponse', 'إجابتك', 'Deine Antwort', 'Sa tontu'],
    speakNow: ['Speak now', 'Habla ahora', 'Parle maintenant', 'تحدث الآن', 'Sprich jetzt', 'Waxal léegi'],
    microphone: ['Microphone', 'Micrófono', 'Microphone', 'الميكروفون', 'Mikrofon', 'Mikro'],
    micNote: ['Speech recognition checks the words it hears, not your accent.', 'El reconocimiento comprueba palabras, no tu acento.', 'La reconnaissance vérifie les mots entendus, pas la qualité de ton accent.', 'يتحقق التعرف من الكلمات المسموعة وليس من جودة لهجتك.', 'Die Erkennung prüft Wörter, nicht deinen Akzent.', 'Mikro bi dafay dégg baat yi, du natt sa wax.'],
    micUnavailable: ['Recognition unavailable for this language. Listen, repeat, then type your answer.', 'Reconocimiento no disponible. Escucha, repite y escribe.', 'Reconnaissance indisponible pour cette langue. Écoute, répète puis écris ta réponse.', 'التعرف غير متاح لهذه اللغة. استمع وكرر ثم اكتب.', 'Spracherkennung nicht verfügbar. Höre zu, wiederhole und schreibe.', 'Mikro bi mënul làkk wii. Déglul, waxaat te bind.'],
    audioUnavailable: ['Voice unavailable. Check the voice settings or use reading mode.', 'Voz no disponible. Comprueba los ajustes o usa lectura.', 'Voix indisponible. Vérifie les réglages vocaux ou utilise la lecture.', 'الصوت غير متاح. تحقق من الإعدادات أو استخدم القراءة.', 'Stimme nicht verfügbar. Prüfe die Einstellungen oder nutze Lesen.', 'Baat bi amul. Saytul tànneef yi walla jàng.'],
    autoListen: ['Hands-free listening', 'Escucha manos libres', 'Écoute mains libres', 'استماع تلقائي', 'Freihändig zuhören', 'Déglu te doo laal dara'],
    translated: ['Show translations', 'Mostrar traducciones', 'Afficher les traductions', 'إظهار الترجمات', 'Übersetzungen anzeigen', 'Wone tekki yi'],
    completed: ['Completed sessions', 'Sesiones completadas', 'Séances terminées', 'الجلسات المكتملة', 'Abgeschlossene Sitzungen', 'Njàng yi jeex'],
    accuracy: ['Correct answers', 'Respuestas correctas', 'Bonnes réponses', 'الإجابات الصحيحة', 'Richtige Antworten', 'Tontu yu baax'],
    mastered: ['Words practiced', 'Palabras practicadas', 'Mots travaillés', 'الكلمات المتدرب عليها', 'Geübte Wörter', 'Baat yi nga jàng'],
    switchPair: ['Reverse course', 'Invertir curso', 'Inverser le parcours', 'عكس الدورة', 'Sprachrichtung umkehren', 'Wëlbat làkk yi'],
    saved: ['Saved on this device', 'Guardado en este dispositivo', 'Sauvegardé sur cet appareil', 'محفوظ على هذا الجهاز', 'Auf diesem Gerät gespeichert', 'Denc na ci jumtukaay bii'],
    lesson: ['Lesson', 'Lección', 'Leçon', 'الدرس', 'Lektion', 'Lesoŋ'],
    alphabet: ['Alphabet', 'Alfabeto', 'Alphabet', 'الأبجدية', 'Alphabet', 'Araf yi'],
    count: ['Numbers 0–100', 'Números 0–100', 'Nombres de 0 à 100', 'الأعداد من ٠ إلى ١٠٠', 'Zahlen 0–100', 'Limañ 0–100'],
    phrases: ['Useful phrases', 'Frases útiles', 'Phrases utiles', 'عبارات مفيدة', 'Nützliche Sätze', 'Wax yu am njariñ'],
    practice: ['Practice', 'Practicar', 'S’entraîner', 'تدرب', 'Üben', 'Jéemaantu'],
    homeHint: ['Six languages. Every direction. Your own pace.', 'Seis idiomas. En cualquier dirección. A tu ritmo.', 'Six langues. Tous les sens. À ton rythme.', 'ست لغات. بكل الاتجاهات. حسب وتيرتك.', 'Sechs Sprachen. Jede Richtung. Dein Tempo.', 'Juróom-benn làkk. Tànnal sa yoon.'],
    level: ['Learning stage', 'Etapa de aprendizaje', 'Étape d’apprentissage', 'مرحلة التعلم', 'Lernstufe', 'Tolluwaayu njàng'],
    newCourse: ['Start a new adventure', 'Empieza una aventura', 'Commence une nouvelle aventure', 'ابدأ مغامرة جديدة', 'Starte ein neues Abenteuer', 'Tàmbalil njàng bu bees'],
    localNote: ['Voice availability depends on your device. Your progress stays on your phone.', 'Las voces dependen del dispositivo. Tu progreso queda en el teléfono.', 'Les voix disponibles dépendent de ton appareil. Ta progression reste sur ton téléphone.', 'تعتمد الأصوات على جهازك. يبقى تقدمك على هاتفك.', 'Die Stimmen hängen vom Gerät ab. Dein Fortschritt bleibt auf dem Telefon.', 'Baat yi aju nañu ci sa telefon. Sa njàng denc na ci sa telefon.']
  };
  const themes = {
    salutations: ['Greetings','Saludos','Salutations','التحيات','Begrüßungen','Nuyoo'], nombres: ['Numbers','Números','Nombres','الأعداد','Zahlen','Limañ'], couleurs: ['Colours','Colores','Couleurs','الألوان','Farben','Melo yi'], famille: ['Family','Familia','Famille','العائلة','Familie','Njaboot'], corps: ['Body','Cuerpo','Corps','الجسم','Körper','Yaram'], nourriture: ['Food','Comida','Nourriture','الطعام','Essen','Lekku'], animaux: ['Animals','Animales','Animaux','الحيوانات','Tiere','Mala yi'], maison: ['Home','Casa','Maison','المنزل','Zuhause','Kër'], ecole: ['School','Escuela','École','المدرسة','Schule','Daara'], actions: ['Actions','Acciones','Actions','الأفعال','Handlungen','Jëf'], voyage: ['Travel','Viajes','Voyage','السفر','Reisen','Tukki'], temps: ['Time','Tiempo','Temps','الوقت','Zeit','Waxtu'], meteo: ['Weather','Tiempo','Météo','الطقس','Wetter','Asamaan'], travail: ['Work','Trabajo','Travail','العمل','Arbeit','Liggéey'], sante: ['Health','Salud','Santé','الصحة','Gesundheit','Wér-gu-yaram'], sport: ['Sport','Deporte','Sport','الرياضة','Sport','Tàggat-yaram'], emotions: ['Feelings','Emociones','Émotions','المشاعر','Gefühle','Yëg-yëg'], ville: ['City','Ciudad','Ville','المدينة','Stadt','Dëkk'], commerce: ['Shopping','Compras','Achats','التسوق','Einkaufen','Jënd'], technologie: ['Technology','Tecnología','Technologie','التكنولوجيا','Technik','Xarala'], nature: ['Nature','Naturaleza','Nature','الطبيعة','Natur','Àddina'], communication: ['Communication','Comunicación','Communication','التواصل','Kommunikation','Jokkoo'], vetements: ['Clothing','Ropa','Vêtements','الملابس','Kleidung','Yére'], adjectifs: ['Descriptions','Descripciones','Descriptions','الأوصاف','Beschreibungen','Melo']
  };
  const read = (key, fallback) => window.LearningStore?.read(key, fallback) ?? fallback;
  const write = (key, value) => window.LearningStore?.write(key, value) ?? false;
  let pair = read('learning_lang_pair', {source:'fr', target:'en'});
  if (!pair || !codes.includes(pair.source) || !codes.includes(pair.target) || pair.source === pair.target) pair={source:'fr',target:'en'};
  let profile = read('learning_lang_profile', 'Moi');
  const profiles=['Moi','Yvane','Nelvin'];
  if (!profiles.includes(profile)) profile='Moi';
  function t(key, language=pair.source) { const i=codes.indexOf(language);return strings[key]?.[i] || strings[key]?.[2] || key; }
  // Stable historical IDs keep existing progress; only their public labels change.
  function profileLabel(value=profile) { return value==='Moi'?t('me'):value==='Yvane'?t('profile2'):t('profile3'); }
  function name(code, native=false) { const l=data.languages[code];return native?l.native:l.name; }
  function text(entry, code=pair.target) { return entry?.text?.[code] || ''; }
  function theme(id) { return themes[id]?.[codes.indexOf(pair.source)] || id; }
  function key(suffix) { return `learning_lang_${profile}_${pair.source}_${pair.target}_${suffix}`; }
  function progress() {
    const p=read(key('progress'),{});
    return {xp:0,correct:0,total:0,sessions:0,streak:0,lastDay:'',dailyDay:'',daily:0,completed:{},mistakes:[],seen:[],...p};
  }
  function persistProgress(p) { write(key('progress'),p); }
  function saveSession(value) { write(key('session'),value); }
  function session() { const s=read(key('session'),null);return s&&s.schema===1&&s.source===pair.source&&s.target===pair.target&&Array.isArray(s.rounds)&&s.rounds.length<=100?s:null; }
  function clearSession() { localStorage.removeItem(key('session')); }
  function setPair(source,target) {
    if(!codes.includes(source)||!codes.includes(target)||source===target) return false;
    pair={source,target};write('learning_lang_pair',pair);applyLocale();return true;
  }
  function setProfile(p) { if(profiles.includes(p)){profile=p;write('learning_lang_profile',p);} }
  function day(offset=0) { const d=new Date();d.setDate(d.getDate()+offset);return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'); }
  function complete(s) {
    const p=progress();
    // Completing a resumed result screen must never award the same session twice.
    if((p.finishedIds||[]).includes(s.id)){clearSession();return p;}
    p.finishedIds=[...(p.finishedIds||[]),s.id].slice(-50);
    p.xp+=(s.score||0)*10;
    p.correct+=s.score||0;p.total+=s.rounds.length;p.sessions++;
    if(p.lastDay!==day()){p.streak=p.lastDay===day(-1)?p.streak+1:1;p.lastDay=day();}
    if(p.dailyDay!==day()){p.dailyDay=day();p.daily=0;}p.daily+=s.rounds.length;
    if(s.mode==='daily'&&p.lastChallenge!==day()){p.xp+=25;p.lastChallenge=day();}
    const pct=(s.score||0)/Math.max(1,s.rounds.length),stars=pct>=.95?3:pct>=.7?2:pct>=.5?1:0;
    if(s.lesson!=null)p.completed[String(s.lesson)]=Math.max(p.completed[String(s.lesson)]||0,stars);
    persistProgress(p);clearSession();return p;
  }
  function mark(q,correct) {
    const p=progress(),id=q.itemId;
    if(id&&!p.seen.includes(id))p.seen.push(id);
    p.mistakes=p.mistakes.filter(x=>x.itemId!==id||x.type!==q.type);
    if(!correct)p.mistakes.push({itemId:id,type:q.type});
    p.mistakes=p.mistakes.slice(-300);persistProgress(p);
  }
  function normalize(value,language=pair.target) {
    let s=String(value||'').normalize('NFKC').toLocaleLowerCase().replace(/[’‘]/g,"'");
    if(language==='ar')s=s.replace(/[\u064B-\u065F\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا');
    return s.replace(/[^\p{L}\p{N}\s']/gu,' ').replace(/\s+/g,' ').trim();
  }
  function escape(value) {return String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
  function shuffle(items) {const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
  function applyLocale() {document.documentElement.lang=pair.source;document.documentElement.dir=data.languages[pair.source]?.dir||'ltr';document.querySelectorAll('[data-i18n]').forEach(el=>{el.textContent=t(el.dataset.i18n);});}
  function phraseMarkup(value,code=pair.target,cls='') {return `<span class="${cls}" lang="${code}" dir="${data.languages[code]?.dir||'ltr'}">${escape(value)}</span>`;}
  window.Lang={data,codes,t,profileLabel,name,text,theme,key,read,write,get pair(){return {...pair};},get profile(){return profile;},profiles,setPair,setProfile,progress,persistProgress,saveSession,session,clearSession,complete,mark,normalize,escape,shuffle,applyLocale,phraseMarkup,day};
})();
