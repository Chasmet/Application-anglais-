const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {JSDOM,VirtualConsole}=require('jsdom');
const root=path.resolve(__dirname,'..');
const read=name=>fs.readFileSync(path.join(root,name),'utf8');
const tick=()=>new Promise(resolve=>setImmediate(resolve));
async function page(t,file,options={}){
 const errors=[],calls=[],vc=new VirtualConsole();vc.on('jsdomError',e=>errors.push(e.message));
 const dom=new JSDOM(read(file),{url:'https://example.test/'+file,runScripts:'outside-only',pretendToBeVisual:true,virtualConsole:vc});
 const w=dom.window,d=w.document;w.scrollTo=()=>{};w.HTMLElement.prototype.scrollIntoView=()=>{};w.alert=()=>{};
 for(const [key,value]of Object.entries(options.storage||{}))w.localStorage.setItem(key,value);
 w.AndroidTTS={stop(){},getEngine(){return'fast';},getVoiceName(){return'Local English';},getFrenchVoiceName(){return'Local French';},getLanguageStatus(locale){return JSON.stringify({available:true,ready:true,voice:'Voix locale',locale,requiresNetwork:false});},speakRequest(text,rate,language,id){calls.push({audio:text,language});queueMicrotask(()=>w.onNativeTtsFinished?.(id,'done'));}};
 if(options.native)w.AndroidUpdater={isPlayStoreBuild:()=>Boolean(options.play),getCurrentVersion:()=>options.play?'1.0.0':'5.0.0-beta.1-preview',isAutoCheckEnabled(){calls.push('read-direct-preference');return true;},setAutoCheckEnabled(value){calls.push(['auto',value]);},checkLatest(){calls.push(options.play?'open-play':'check-direct');},downloadAndInstall(url,version){calls.push(['download',url,version]);}};
 t.after(()=>{w.close();assert.deepEqual(errors,[],file+' runtime errors');});
 for(const script of d.querySelectorAll('script')){const text=script.src?read(new URL(script.src).pathname.slice(1)):script.textContent;if(text)w.eval(text);}
 await tick();return{w,d,calls};
}

test('Parloya public name, store character limits and legal links are consistent',async t=>{
 const listing=JSON.parse(read('play-store/listing-fr.json'));
 assert.equal(listing.title,'Parloya : 6 langues en jeu');assert.ok(listing.title.length<=30);assert.ok(listing.shortDescription.length<=80);assert.ok(listing.fullDescription.length<=4000);
 for(const [key,file]of [['title','title-fr.txt'],['shortDescription','short-description-fr.txt'],['fullDescription','full-description-fr.txt']])assert.equal(read('play-store/'+file).trim(),listing[key]);
 assert.equal(listing.price,'free-download-confirmed');
 assert.match(listing.fullDescription,/téléchargement est gratuit/i);
 assert.match(listing.fullDescription,/24 heures consécutives dès la première ouverture/);
 assert.match(listing.fullDescription,/abonnement mensuel à renouvellement automatique/);
 assert.match(listing.fullDescription,/achat unique pour un accès à vie/);
 assert.doesNotMatch(listing.fullDescription,/aucun achat intégré|\d+[,.]\d{2}\s*€/i);
 for(const key of ['title','shortDescription','fullDescription']) assert.equal(listing.counts[key],listing[key].length);
 assert.equal(JSON.parse(read('manifest.webmanifest')).name,listing.title);
 const p=await page(t,'index.html');assert.equal(p.d.title,listing.title);assert.match(p.d.querySelector('.wordmark').textContent,/Parloya/);
 const settings=await page(t,'settings.html');assert.equal(settings.d.getElementById('privacyPolicy').href,listing.privacyPolicyUrl);assert.equal(settings.d.getElementById('termsOfUse').href,listing.termsUrl);
 for(const file of ['confidentialite.html','conditions-utilisation.html']){const d=new JSDOM(read('play-store/'+file)).window.document;assert.equal(d.documentElement.lang,'fr');assert.equal(d.querySelectorAll('script,iframe,img,link[rel="stylesheet"]').length,0,'legal page uses no external tracking or embedded resource');assert.match(d.body.textContent,/com\.sync30\.parloya/);assert.match(d.body.textContent,/Sync 30 Numérique/);}
});

test('generic multilingual profile labels preserve historical identifiers, progress and backup compatibility',async t=>{
 const key='learning_lang_Yvane_fr_wo_progress',state={xp:42,sessions:2,seen:[],mistakes:[]};
 const p=await page(t,'index.html',{storage:{learning_lang_pair:JSON.stringify({source:'fr',target:'wo'}),learning_lang_profile:JSON.stringify('Yvane'),[key]:JSON.stringify(state)}});
 assert.equal(p.w.Lang.profile,'Yvane');assert.equal(p.w.Lang.key('progress'),key);assert.equal(p.w.Lang.progress().xp,42);
 assert.deepEqual([...p.d.getElementById('homeProfile').options].map(x=>x.textContent),['Moi','Profil 2','Profil 3']);assert.equal(p.d.getElementById('homeProfile').selectedOptions[0].textContent,'Profil 2');
 const backup=JSON.parse(p.w.LearningStore.exportData());assert.equal(backup.app,'AnglaisPlus');assert.equal(backup.entries[key],JSON.stringify(state));
 p.w.Lang.setProfile('Nelvin');assert.match(p.w.Lang.key('progress'),/learning_lang_Nelvin_/);assert.equal(p.w.Lang.profileLabel(),'Profil 3');
 const course=await page(t,'course.html',{storage:{learning_lang_profile:JSON.stringify('Yvane')}});assert.doesNotMatch(course.d.getElementById('courseProfile').textContent,/Yvane|Nelvin|Nelvyn/);course.w.LanguageCourse.open('progress');assert.doesNotMatch(course.d.getElementById('activityContent').textContent,/Yvane|Nelvin|Nelvyn/);
 assert.equal(course.w.LearningStore.profileLabel('Yvane'),'Profil 2');assert.equal(course.w.LearningStore.profileLabel('Nelvyn'),'Profil 3');
 for(const file of ['quiz.html','training-reading.html','academie.html']){const d=new JSDOM(read(file)).window.document;for(const e of d.querySelectorAll('[data-profile],#profile option,#profileLabel'))assert.doesNotMatch(e.textContent,/Yvane|Nelvin|Nelvyn/);}
 for(const file of ['phrases-extra.js','activities-extra.js','adult-data.js'])assert.doesNotMatch(read(file),/\b(?:Yvane|Nelvin|Nelvyn|Cheikh|Meouba|Warrel)\b/,file+' uses fictional lesson names');
});

test('Play settings never enable the external APK updater, including late legacy callbacks',async t=>{
 const p=await page(t,'settings.html',{native:true,play:true}),d=p.d;
 assert.equal(d.getElementById('directUpdateOptions').hidden,true);assert.equal(d.getElementById('autoUpdate').disabled,true);assert.match(d.getElementById('checkUpdate').textContent,/Google Play/);assert.equal(p.calls.includes('read-direct-preference'),false);
 d.getElementById('checkUpdate').click();assert.deepEqual(p.calls,['open-play']);
 p.w.onUpdateCheck(true,'99.0.0-beta.1','https://example.test/app.apk','APK available');p.w.onUpdateProgress(75,'Downloading');p.w.onUpdateReady('Install now');
 assert.equal(d.getElementById('downloadUpdate').hidden,true);assert.match(d.getElementById('updateStatus').textContent,/Google Play/);assert.doesNotMatch(d.getElementById('updateStatus').textContent,/beta|APK available|Install now/);
 d.getElementById('downloadUpdate').click();d.getElementById('autoUpdate').dispatchEvent(new p.w.Event('change'));assert.deepEqual(p.calls,['open-play']);
 assert.match(d.getElementById('languageVoiceExplanation').textContent,/voix locales/);assert.match(d.getElementById('recordingPrivacy').textContent,/service local/);
});

test('direct installation keeps its existing updater and clearly describes its different voice behavior',async t=>{
 const p=await page(t,'settings.html',{native:true,play:false}),d=p.d;
 assert.equal(d.getElementById('directUpdateOptions').hidden,false);assert.equal(d.getElementById('autoUpdate').checked,true);d.getElementById('checkUpdate').click();assert.ok(p.calls.includes('check-direct'));
 p.w.onUpdateCheck(true,'5.0.1','https://example.test/compatible.apk','Version available');assert.equal(d.getElementById('downloadUpdate').hidden,false);d.getElementById('downloadUpdate').click();assert.deepEqual(p.calls.at(-1),['download','https://example.test/compatible.apk','5.0.1']);
 assert.match(d.getElementById('recordingPrivacy').textContent,/serveurs du fournisseur/);
});
