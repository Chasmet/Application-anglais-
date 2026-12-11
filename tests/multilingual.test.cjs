const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=file=>fs.readFileSync(path.join(root,file),'utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
const clone=value=>JSON.parse(JSON.stringify(value));
const CODES=['en','es','fr','ar','de','wo'];
const MODULES=['path','quiz','reading','vocabulary','numbers','grammar','dialogues','oral','review','daily','placement'].sort();
async function page(t,file='course.html',options={}){
 const errors=[],vc=new VirtualConsole();
 vc.on('jsdomError',e=>{if(options.navigation&&/Not implemented: navigation/.test(e.message))return;errors.push(e.message);});
 const dom=new JSDOM(read(file),{url:'https://example.test/'+file+(options.query||''),runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
 const w=dom.window,d=w.document,calls=[],speech=[];
 w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.alert=()=>{};
 let seed=0x5eed;w.Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/0x100000000;};
 if(options.fastAuto){const timeout=w.setTimeout.bind(w);w.setTimeout=(fn,ms,...rest)=>timeout(fn,ms===900?0:ms,...rest);}
 for(const [key,value]of Object.entries(options.storage||{}))w.localStorage.setItem(key,value);
 if(options.source&&options.target)w.localStorage.setItem('learning_lang_pair',JSON.stringify({source:options.source,target:options.target}));
 w.AndroidTTS={
  stop(){calls.push({stop:true});},preload(){},
  speakRequest(text,rate,language,id){calls.push({text,rate,language,id});if(!options.manualAudio)queueMicrotask(()=>w.onNativeTtsFinished?.(id,options.audioResult||'done'));},
  getLanguageStatus(locale){return JSON.stringify({language:locale.split('-')[0],locale,available:options.audioResult!=='unavailable',ready:true,voice:'Test voice',bundledCount:0,requiresNetwork:false});}
 };
 w.AndroidSpeech={startRecognition(language){speech.push({start:language});},cancelRecognition(){speech.push({cancel:true});}};
 if(options.browserRecognition){delete w.AndroidSpeech;w.SpeechRecognition=options.browserRecognition;}
 w.addEventListener('error',e=>errors.push(e.message));
 t.after(()=>{w.close();assert.deepEqual(errors,[],file+' runtime errors');});
 for(const script of d.querySelectorAll('script')){const js=script.src?read(new URL(script.src).pathname.slice(1)):script.textContent;if(js)w.eval(js);}
 await tick();
 return{w,d,calls,speech,storage:()=>Object.fromEntries(Object.keys(w.localStorage).map(k=>[k,w.localStorage.getItem(k)]))};
}
function start(p,mode='reading',count=10){p.w.LanguageCourse.beginQuiz(mode,count);}
function answer(p,correct=true){
 const s=p.w.LanguageCourse.getSession(),q=s.rounds[s.index],d=p.d;
 if(q.type==='pairs'){
  const left=[...d.querySelectorAll('[data-side="target"]')];
  if(!correct){left[0].click();d.querySelector(`[data-side="source"][data-pair="${(Number(left[0].dataset.pair)+1)%q.items.length}"]`).click();left[0].click();d.querySelector(`[data-side="source"][data-pair="${(Number(left[0].dataset.pair)+1)%q.items.length}"]`).click();}
  for(const b of left){b.click();d.querySelector(`[data-side="source"][data-pair="${b.dataset.pair}"]`).click();}
 }else if(q.type==='order'){
  const ids=q.tokens.map(x=>x.id).sort((a,b)=>a-b);if(!correct)ids.reverse();
  for(const id of ids)d.querySelector(`[data-token="${id}"]`).click();
 }else if(q.type==='write'||q.type==='dictation'){
  const el=d.getElementById('typedAnswer');el.value=correct?q.answer:'@@@';el.dispatchEvent(new p.w.Event('input'));
 }else{
  const index=q.choices.findIndex(x=>correct?x===q.answer:x!==q.answer);assert.ok(index>=0,'a usable answer choice exists');d.querySelector(`[data-answer="${index}"]`).click();
 }
 assert.equal(d.getElementById('validateAnswer').disabled,false,'a completed answer can be checked');d.getElementById('validateAnswer').click();
}
function next(p){p.d.getElementById('continueQuestion').click();}

test('six complete aligned corpora support all 30 ordered language pairs',async t=>{
 const p=await page(t),D=p.w.LANGUAGE_CONTENT;
 assert.deepEqual(Object.keys(D.languages).sort(),[...CODES].sort());assert.ok(D.words.length>=180);assert.ok(D.phrases.length>=60);assert.ok(D.dialogues.length>=16);
 for(const lang of CODES){
  for(const row of [...D.words,...D.phrases])assert.ok(typeof row.text[lang]==='string'&&row.text[lang].trim(),`${row.id}/${lang}`);
  assert.equal(D.numbers[lang].length,101);assert.ok(D.alphabets[lang].length>=26);
  assert.ok(D.grammar[lang].length>=6);assert.ok(D.verbs[lang].length>=6);
  for(const rule of D.grammar[lang]){assert.ok(rule.examples.length>=2);for(const source of CODES){assert.ok(rule.title[source]);assert.ok(rule.explanation[source]);assert.doesNotMatch(rule.explanation[source],/\{pattern\}/);}for(const ex of rule.examples)assert.ok(ex.target&&CODES.every(c=>ex.meaning[c]));}
  for(const verb of D.verbs[lang]){assert.equal(verb.forms.length,9);assert.equal(new Set(verb.forms.map(f=>f.tense+':'+f.person)).size,9);assert.ok(verb.forms.every(f=>f.text.trim()));}
 }
 for(const dialog of D.dialogues){assert.equal(dialog.turns.length,4);for(const turn of dialog.turns)assert.ok(CODES.every(c=>turn.text[c]));}
 assert.equal(D.numbers.wo[12],'fukk ak ñaar');assert.equal(D.numbers.wo[30],'fanweer');assert.equal(D.numbers.wo[100],'téeméer');assert.equal(D.numbers.fr[71],'soixante et onze');assert.equal(D.numbers.de[21],'einundzwanzig');
 assert.ok(/[\u0600-\u06ff]/u.test(D.phrases[0].text.ar));
});

test('home flags let the learner choose every source and target without identical languages',async t=>{
 const p=await page(t,'index.html',{navigation:true}),L=p.w.Lang;
 assert.equal(p.d.querySelectorAll('[data-language]').length,6);
 for(const source of CODES)for(const target of CODES){if(source===target)continue;L.setPair(source,target);p.d.querySelector(`[data-language="${target}"]`).click();const select=p.d.getElementById('dialogSource');assert.equal(select.querySelector(`option[value="${target}"]`),null);select.value=source;select.dispatchEvent(new p.w.Event('change'));p.d.getElementById('startCourse').click();assert.deepEqual(clone(L.pair),{source,target});assert.deepEqual(JSON.parse(p.w.localStorage.getItem('learning_lang_pair')),{source,target});}
 assert.equal(L.setPair('fr','fr'),false);assert.equal(L.setPair('xx','en'),false);
});

test('all 30 language pairs expose the same 11 modes, correct RTL and target audio',async t=>{
 const p=await page(t),L=p.w.Lang,D=L.data;
 for(const source of CODES)for(const target of CODES){
  if(source===target)continue;L.setPair(source,target);p.w.LanguageCourse.home();
  assert.deepEqual([...p.d.querySelectorAll('[data-module]')].map(x=>x.dataset.module).sort(),MODULES,source+'→'+target);
  assert.equal(p.d.documentElement.lang,source);assert.equal(p.d.documentElement.dir,source==='ar'?'rtl':'ltr');
  p.d.querySelector('[data-module="vocabulary"]').click();const sound=p.d.querySelector('#wordList [data-say]');assert.ok(sound);sound.click();await tick();const first=p.calls.filter(c=>c.id).at(-1);assert.equal(first.language,D.languages[target].locale);assert.equal(first.text,D.words[0].text[target]);
  p.d.querySelector('#wordList [data-rate="0.55"]').click();await tick();const slow=p.calls.filter(c=>c.id).at(-1);assert.equal(slow.language,D.languages[target].locale);assert.ok(slow.rate<first.rate);
  const targetText=p.d.querySelector('#wordList strong [lang]');assert.equal(targetText.lang,target);assert.equal(targetText.dir,target==='ar'?'rtl':'ltr');
 }
});

test('generated choices and matching cards have one unambiguous answer for every pair',async t=>{
 const p=await page(t),L=p.w.Lang,build=p.w.LanguageCourse.buildRound;
 for(const source of CODES)for(const target of CODES){if(source===target)continue;L.setPair(source,target);
  for(const level of ['debutant','moyen','confirme'])for(const type of ['translate','reverse','listen','blank','tf','dialogue','grammar','pairs']){
   const q=build(type,null,level);
   if(type==='pairs'){for(const [cards,lang]of [[q.left,target],[q.right,source]])assert.equal(new Set(cards.map(x=>L.normalize(x.text,lang))).size,cards.length,`${source}/${target} duplicate matching labels`);assert.equal(q.left.length,q.right.length);assert.ok(q.left.length>=2);}
   else{assert.ok(q.choices.length>=2,`${type} has alternatives`);assert.equal(q.choices.filter(x=>L.normalize(x,q.lang)===L.normalize(q.answer,q.lang)).length,1,`${source}/${target}/${type} has exactly one correct choice`);assert.equal(new Set(q.choices.map(x=>L.normalize(x,q.lang))).size,q.choices.length,`${source}/${target}/${type} choices differ after normalization`);}
  }
 }
});

test('Unicode grading retains Arabic and Wolof letters instead of equating all answers',async t=>{
 const p=await page(t),N=p.w.Lang.normalize;
 assert.equal(N('أَنَا أَتَعَلَّمُ.','ar'),N('أنا أتعلم','ar'));assert.notEqual(N('مَاء','ar'),N('خُبْز','ar'));assert.ok(N('نَعَمْ','ar'));
 assert.notEqual(N('ñaar','wo'),N('naar','wo'));assert.notEqual(N('bëy','wo'),N('bey','wo'));assert.notEqual(N('xar','wo'),N('xaar','wo'));
 assert.notEqual(N('I do not understand','en'),N('I understand','en'));
 for(const target of ['ar','wo']){p.w.Lang.setPair('fr',target);start(p,'reading',9);for(let n=0;n<6;n++){answer(p);next(p);}const before=p.w.LanguageCourse.getSession().score;assert.equal(p.w.LanguageCourse.getSession().rounds[6].type,'write');answer(p,false);assert.equal(p.w.LanguageCourse.getSession().score,before);assert.equal(p.w.LanguageCourse.getSession().correct,false);}
});

test('reading sessions include dialogs and corrections without any audio or microphone',async t=>{
 for(const target of CODES){
  const source=target==='fr'?'es':'fr',p=await page(t,'course.html',{source,target});start(p,'reading',20);
  const session=p.w.LanguageCourse.getSession();assert.ok(session.rounds.some(q=>q.type==='dialogue'));assert.ok(session.rounds.some(q=>q.type==='grammar'));assert.ok(session.rounds.some(q=>q.type==='order'));assert.ok(session.rounds.every(q=>!['listen','dictation'].includes(q.type)));
  while(!p.w.LanguageCourse.getSession().finished){assert.equal(p.d.querySelectorAll('#activityContent [data-say]').length,0);answer(p);assert.equal(p.d.querySelectorAll('#feedback [data-say]').length,0);next(p);}
  assert.equal(p.calls.filter(c=>c.id).length,0,target+' reading must remain silent');assert.equal(p.speech.filter(c=>c.start).length,0);assert.equal(p.w.Lang.progress().sessions,1);assert.equal(p.w.Lang.session(),null);
 }
});

test('Arabic and Wolof sentence building checks word order and accepts the full correct sequence',async t=>{
 for(const target of ['ar','wo']){const p=await page(t,'course.html',{source:'fr',target});start(p,'reading',5);for(let n=0;n<3;n++){answer(p);next(p);}assert.equal(p.w.LanguageCourse.getSession().rounds[3].type,'order');const before=p.w.LanguageCourse.getSession().score;answer(p,false);assert.equal(p.w.LanguageCourse.getSession().score,before);assert.equal(p.w.LanguageCourse.getSession().correct,false);
  start(p,'reading',5);for(let n=0;n<3;n++){answer(p);next(p);}const score=p.w.LanguageCourse.getSession().score;answer(p,true);assert.equal(p.w.LanguageCourse.getSession().score,score+1);
 }
});

test('progress and saved sessions are isolated by ordered pair and learner profile',async t=>{
 const p=await page(t),L=p.w.Lang;L.setPair('fr','es');L.setProfile('Yvane');start(p,'reading',5);answer(p);const first=clone(L.session());
 L.setProfile('Nelvin');assert.equal(L.session(),null);assert.equal(L.progress().xp,0);start(p,'reading',3);const second=clone(L.session());assert.notEqual(first.id,second.id);
 L.setPair('es','fr');assert.equal(L.session(),null);L.setProfile('Yvane');assert.equal(L.session(),null);
 L.setPair('fr','es');assert.equal(L.session().id,first.id);assert.equal(L.session().score,1);L.setProfile('Nelvin');assert.equal(L.session().id,second.id);
});

test('resume after validation advances once, preserves score and never duplicates awarded XP',async t=>{
 const p=await page(t,'course.html',{source:'fr',target:'wo'});start(p,'reading',3);answer(p);assert.equal(p.w.Lang.session().index,0);assert.equal(p.w.Lang.session().validated,true);
 const q=await page(t,'course.html',{storage:p.storage(),query:'?resume=1'});assert.equal(q.w.LanguageCourse.getSession().index,1);assert.equal(q.w.LanguageCourse.getSession().score,1);assert.equal(q.w.LanguageCourse.getSession().validated,false);
 q.d.getElementById('backToCourse').click();const r=await page(t,'course.html',{storage:q.storage(),query:'?resume=1'});assert.equal(r.w.LanguageCourse.getSession().index,1);answer(r);next(r);answer(r);const completed=clone(r.w.LanguageCourse.getSession());next(r);
 const progress=clone(r.w.Lang.progress());assert.equal(progress.correct,3);assert.equal(progress.sessions,1);assert.equal(progress.xp,30);r.w.Lang.complete(completed);assert.deepEqual(clone(r.w.Lang.progress()),progress);
 r.w.Lang.saveSession(completed);r.w.LanguageCourse.resume();assert.deepEqual(clone(r.w.Lang.progress()),progress);assert.equal(r.w.Lang.session(),null);
});

test('blank and invalid answers cannot award points; reveal remains an incorrect answer',async t=>{
 const p=await page(t);start(p,'reading',1);p.d.getElementById('validateAnswer').click();assert.equal(p.w.LanguageCourse.getSession().validated,false);assert.equal(p.w.LanguageCourse.getSession().score,0);
 p.d.getElementById('showAnswer').click();assert.equal(p.w.LanguageCourse.getSession().correct,false);next(p);assert.equal(p.w.Lang.progress().xp,0);assert.equal(p.w.Lang.progress().correct,0);
 p.w.LanguageCourse.open('oral');const before=clone(p.w.Lang.progress());p.d.getElementById('oralTyped').value='   ';p.d.getElementById('oralCheck').click();assert.deepEqual(clone(p.w.Lang.progress()),before);
});

test('existing backup format includes multilingual data and keeps the original English progress',async t=>{
 const p=await page(t),store=p.w.LearningStore;p.w.localStorage.setItem('qa3_stats_Yvane','{"xp":345}');p.w.localStorage.setItem('adultXp','77');p.w.Lang.setPair('de','ar');start(p,'reading',5);answer(p);
 const backup=store.exportData(),payload=JSON.parse(backup);assert.equal(payload.app,'AnglaisPlus');assert.ok(Object.keys(payload.entries).some(k=>k.startsWith('learning_lang_')));
 const q=await page(t);q.w.localStorage.setItem('unrelated','stay');q.w.LearningStore.importData(backup);assert.equal(q.w.localStorage.getItem('qa3_stats_Yvane'),'{"xp":345}');assert.equal(q.w.localStorage.getItem('adultXp'),'77');assert.equal(q.w.localStorage.getItem('unrelated'),'stay');assert.deepEqual(JSON.parse(q.w.localStorage.getItem('learning_lang_pair')),{source:'de',target:'ar'});
 const legacy={app:'AnglaisPlus',schema:1,entries:{qa3_stats_Yvane:'{"xp":400}'}};q.w.LearningStore.importData(JSON.stringify(legacy));assert.equal(q.w.localStorage.getItem('qa3_stats_Yvane'),'{"xp":400}');assert.ok(Object.keys(q.w.localStorage).some(k=>/learning_lang_.*_session/.test(k)));
});

test('numbers, alphabet, grammar and conjugation audio are available in each selected language',async t=>{
 const p=await page(t),L=p.w.Lang;
 for(const target of CODES){L.setPair(target==='fr'?'en':'fr',target);p.w.LanguageCourse.open('numbers');assert.equal(p.d.querySelectorAll('.number-card').length,101);p.d.querySelectorAll('.number-card')[12].click();await tick();let spoken=p.calls.filter(c=>c.id).at(-1);assert.equal(spoken.text,L.data.numbers[target][12]);assert.equal(spoken.language,L.data.languages[target].locale);
  p.d.getElementById('alphabetTab').click();assert.equal(p.d.querySelectorAll('.number-card').length,L.data.alphabets[target].length);p.d.querySelector('.number-card').click();await tick();spoken=p.calls.filter(c=>c.id).at(-1);assert.equal(spoken.language,L.data.languages[target].locale);
  p.w.LanguageCourse.open('grammar');assert.equal(p.d.querySelectorAll('.grammar-list')[0].querySelectorAll('details').length,L.data.grammar[target].length);assert.equal(p.d.querySelectorAll('#verbContent tr').length,54);p.d.querySelector('#verbContent [data-say]').click();await tick();spoken=p.calls.filter(c=>c.id).at(-1);assert.equal(spoken.text,L.data.verbs[target][0].forms[0].text);assert.equal(spoken.language,L.data.languages[target].locale);
 }
});

test('missing voice is reported honestly and does not advance or score a question',async t=>{
 const p=await page(t,'course.html',{source:'fr',target:'wo',audioResult:'unavailable'});start(p,'quiz',5);await tick();assert.equal(p.d.getElementById('audioNotice').hidden,false);assert.equal(p.d.getElementById('audioNotice').textContent,p.w.Lang.t('audioUnavailable'));assert.equal(p.w.LanguageCourse.getSession().index,0);assert.equal(p.w.LanguageCourse.getSession().score,0);assert.equal(p.w.Lang.progress().xp,0);
 assert.equal(p.calls.filter(c=>c.id).at(-1).language,'wo-SN');
});

test('microphone uses target language and late results after interruption cannot grade',async t=>{
 const p=await page(t,'course.html',{source:'fr',target:'ar'});p.w.LanguageCourse.open('oral');p.d.getElementById('oralMic').click();assert.equal(p.speech.filter(c=>c.start).at(-1).start,p.w.Lang.data.languages.ar.locale);
 const before=clone(p.w.Lang.progress());p.w.onNativeAudioInterrupted();p.w.onNativeSpeechResult(p.w.Lang.data.phrases[0].text.ar);assert.deepEqual(clone(p.w.Lang.progress()),before);assert.equal(p.d.getElementById('oralTyped').value,'');assert.equal(p.d.getElementById('oralMic').classList.contains('listening'),false);
 p.d.getElementById('oralMic').click();p.w.onNativeSpeechError('unsupported');assert.equal(p.d.getElementById('oralStatus').textContent,p.w.Lang.t('micUnavailable'));assert.deepEqual(clone(p.w.Lang.progress()),before);
});

test('hands-free listening stops immediately and late audio cannot trigger another phrase',async t=>{
 const p=await page(t,'course.html',{source:'es',target:'de',manualAudio:true});p.w.LanguageCourse.open('oral');p.d.getElementById('oralAuto').click();const first=p.calls.filter(c=>c.id).at(-1);assert.equal(first.language,'de-DE');p.d.getElementById('oralStop').click();p.w.onNativeTtsFinished(first.id,'done');await tick();assert.equal(p.calls.filter(c=>c.id).length,1);assert.equal(p.w.LearningAudio.isBusy(),false);
});

test('oral position reloads for a different learner and for the reversed language pair',async t=>{
 const storage={learning_lang_pair:JSON.stringify({source:'fr',target:'en'}),learning_lang_Moi_fr_en_oralPosition:'2',learning_lang_Yvane_fr_en_oralPosition:'4',learning_lang_Yvane_en_fr_oralPosition:'6'};
 const p=await page(t,'course.html',{storage}),phrases=p.w.LANGUAGE_CONTENT.phrases.filter(x=>x.level==='debutant');
 p.w.LanguageCourse.open('oral');assert.equal(p.d.querySelector('.oral-card .phrase').textContent,phrases[2].text.en);p.w.LanguageCourse.home();
 p.d.getElementById('courseProfile').value='Yvane';p.d.getElementById('courseProfile').dispatchEvent(new p.w.Event('change'));p.w.LanguageCourse.open('oral');assert.equal(p.d.querySelector('.oral-card .phrase').textContent,phrases[4].text.en);
 p.w.LanguageCourse.home();p.d.getElementById('reversePair').click();p.w.LanguageCourse.open('oral');assert.equal(p.d.querySelector('.oral-card .phrase').textContent,phrases[6].text.fr);
});

test('an audio interruption actively aborts browser speech recognition',async t=>{
 const instances=[];class Recognition{constructor(){this.aborts=0;instances.push(this);}start(){this.started=true;}abort(){this.aborts++;}}
 const p=await page(t,'course.html',{source:'fr',target:'de',browserRecognition:Recognition});p.w.LanguageCourse.open('oral');p.d.getElementById('oralMic').click();assert.equal(instances.length,1);assert.equal(instances[0].started,true);assert.equal(instances[0].lang,'de-DE');
 const before=clone(p.w.Lang.progress());p.w.onNativeAudioInterrupted();assert.ok(instances[0].aborts>0,'interrupted recognition must release the microphone');
 instances[0].onresult?.({results:[[{transcript:p.w.Lang.data.phrases[0].text.de}]]});assert.deepEqual(clone(p.w.Lang.progress()),before);
});

test('after hands-free advancement, replay buttons and pager match the visible oral phrase',async t=>{
 const p=await page(t,'course.html',{source:'fr',target:'es',manualAudio:true,fastAuto:true});p.w.LanguageCourse.open('oral');p.d.getElementById('oralAuto').click();
 for(let i=0;i<4;i++){const request=p.calls.filter(c=>c.id).at(-1);assert.ok(request);p.w.onNativeTtsFinished(request.id,'done');await tick();if(i===1)await new Promise(r=>setTimeout(r,5));}
 p.d.getElementById('oralStop').click();const visible=p.d.querySelector('.oral-card .phrase').textContent;const items=p.w.Lang.data.phrases.filter(x=>x.level==='debutant');const index=items.findIndex(x=>x.text.es===visible);assert.ok(index>=1,'hands-free advanced to another phrase');
 assert.match(p.d.querySelector('.oral-pager > span').textContent,new RegExp('^'+(index+1)+'/'));
 p.d.querySelector('.oral-controls [data-say]').click();assert.equal(p.calls.filter(c=>c.id).at(-1).text,visible,'replay must speak the phrase currently shown');
});


test('Android Back leaves an activity before leaving the course and saves an unfinished quiz',async t=>{
 const p=await page(t),controller=p.w.LanguageCourse,L=p.w.Lang;
 assert.equal(p.w.appBack(),false,'course home delegates Back to native navigation');
 for(const mode of MODULES){controller.open(mode);assert.equal(p.d.getElementById('courseHome').hidden,true);assert.equal(p.w.appBack(),true,mode+' consumes one Back');assert.equal(p.d.getElementById('courseHome').hidden,false);assert.equal(p.d.getElementById('activityView').hidden,true);assert.equal(p.w.appBack(),false,'a second Back leaves the course');}
 start(p,'reading',5);answer(p,true);const saved=clone(controller.getSession());const stops=p.calls.filter(c=>c.stop).length;
 assert.equal(p.w.appBack(),true);assert.ok(p.calls.filter(c=>c.stop).length>stops,'Back stops active playback');assert.equal(controller.getSession(),null);assert.deepEqual(clone(L.session()),saved,'leaving saves the exact question and score');
 assert.equal(p.w.appBack(),false);controller.resume();assert.equal(controller.getSession().index,1,'return resumes after the answered question');assert.equal(controller.getSession().score,saved.score);
});


test('Android Back closes the language dialog then delegates leaving the root without changing the course',async t=>{
 const p=await page(t,'index.html'),dialog=p.d.getElementById('courseDialog'),pair=clone(p.w.Lang.pair);
 assert.equal(p.w.appBack(),false,'root without a dialog delegates to Android');
 for(const code of CODES){p.d.querySelector(`[data-language="${code}"]`).click();assert.equal(dialog.open,true);assert.equal(p.w.appBack(),true);assert.equal(dialog.open,false);assert.equal(p.w.appBack(),false);assert.equal(p.w.location.pathname,'/index.html');assert.deepEqual(clone(p.w.Lang.pair),pair,'canceling a language choice preserves the current pair');}
 let closed=0;dialog.close=()=>{closed++;dialog.removeAttribute('open');};p.d.querySelector('[data-language="ar"]').click();assert.equal(p.w.appBack(),true);assert.equal(closed,1,'native dialog close dismisses its modal layer');assert.equal(p.w.appBack(),false);
});
