const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const source = require('node:fs').readFileSync(require('node:path').join(__dirname,'../access-home.js'),'utf8');
test('Play home displays remaining time, confirmed plan and adult action',()=>{
 let plan='trial', seconds=86400, clicks=0, update, button;
 const api={accessPlan:()=>plan,remainingSeconds:()=>seconds,openOffers:()=>clicks++};
 const document={createElement:()=>({style:{},setAttribute(){},append(...nodes){this.nodes=nodes;}}),querySelector:()=>({after(b){button=b;}}),addEventListener(){}};
 vm.runInNewContext(source,{window:{AndroidCommerce:api},document,setInterval(fn){update=fn;}});
 const [label,action]=button.nodes;
 assert.equal(label.textContent,'Essai 1 jour · 24:00:00');
 seconds=1;update();assert.match(label.textContent,/00:00:01/);
 seconds=0;update();assert.equal(label.textContent,'Essai terminé');
 assert.equal(action.textContent,'Acheter');button.onclick();assert.equal(clicks,1);
 for(const [key,name] of [['monthly','Abonné mensuel'],['life','Accès à vie'],['pending','Paiement en attente']]){
   plan=key;update();assert.equal(label.textContent,name);assert.equal(action.textContent,'Gérer');
 }
});
test('No purchase control outside Play',()=>vm.runInNewContext(source,{window:{}}));
