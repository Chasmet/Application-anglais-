const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'..','audio-controller.js'),'utf8');
function setup({native=false,voices=[],fetch}={}) {
  const calls=[],events=[];
  const window={dispatchEvent:event=>events.push(event),addEventListener(){}};
  if(native)window.AndroidTTS={stop(){},speakRequest:(...args)=>calls.push(args),getLanguageStatus:()=>JSON.stringify({language:'es',available:true})};
  window.speechSynthesis={getVoices:()=>voices,cancel(){},speak(utterance){calls.push(utterance);utterance.onstart();utterance.onend();}};
  const context={window,document:{addEventListener(){},hidden:false},setTimeout,clearTimeout,fetch,AndroidTTS:window.AndroidTTS,speechSynthesis:window.speechSynthesis,CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}},Event:class{constructor(type){this.type=type}},SpeechSynthesisUtterance:class{constructor(text){this.text=text}}};
  vm.createContext(context);vm.runInContext(source,context);return{window,calls,events};
}
test('audio bridge routes a requested language and ignores stale completion',async()=>{
  const {window:w,calls}=setup({native:true});
  const first=w.LearningAudio.speak('Hola',.9,'es-ES');const old=calls[0][3];
  assert.equal(calls[0][2],'es-ES');
  const second=w.LearningAudio.speak('Hallo',.8,'de-DE');
  assert.equal(await first,'cancelled');w.onNativeTtsFinished(old,'done');assert.equal(w.LearningAudio.isBusy(),true);
  w.onNativeTtsFinished(calls[1][3],'done');assert.equal(await second,'done');
});
test('a browser never substitutes an English voice for Spanish or Wolof',async()=>{
  const {window:w,calls}=setup({voices:[{lang:'en-US',name:'English',localService:true}],fetch:async()=>({ok:false})});
  assert.equal(await w.LearningAudio.speak('Hola',.8,'es-ES'),'unavailable');
  assert.equal(await w.LearningAudio.speak('Jërëjëf',.8,'wo-SN'),'unavailable');
  assert.equal(calls.length,0);
});
test('browser selects a voice with the exact requested language',async()=>{
  const {window:w,calls}=setup({voices:[{lang:'en-US',name:'Natural',localService:true},{lang:'es-ES',name:'Spanish Natural',localService:true}]});
  assert.equal(await w.LearningAudio.speak('Hola',.8,'es-ES'),'done');assert.equal(calls[0].voice.lang,'es-ES');
});
test('voice status is safe when fetch is unavailable in the rendering environment',async()=>{
  const {window:w}=setup();
  assert.equal(w.LearningAudio.getLanguageStatus('wo-SN').available,false);
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(w.LearningAudio.getLanguageStatus('wo-SN').ready,true);
});
