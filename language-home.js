(() => {
 'use strict';
 const L=window.Lang,$=id=>document.getElementById(id);
 const labels={en:'Apprendre l’anglais',es:'Apprendre l’espagnol',fr:'Apprendre le français',ar:'Apprendre l’arabe',de:'Apprendre l’allemand',wo:'Apprendre le wolof'};
 let chosen=L.pair.target;
 function options(except,selected){return L.codes.filter(c=>c!==except).map(c=>`<option value="${c}" ${c===selected?'selected':''}>${L.data.languages[c].flag} ${L.data.languages[c].native}</option>`).join('');}
 function render(){
  L.applyLocale();$('sourceLanguage').innerHTML=options(null,L.pair.source);
  $('homeProfile').innerHTML=L.profiles.map(p=>`<option value="${p}" ${p===L.profile?'selected':''}>${L.profileLabel(p)}</option>`).join('');
  const p=L.progress();$('dailySummary').innerHTML=`<div><span class="stat-icon">🔥</span><b>${p.lastDay===L.day()||p.lastDay===L.day(-1)?p.streak:0}</b><small>${L.t('streak')}</small></div><div><span class="stat-icon">✦</span><b>${p.xp}</b><small>XP</small></div><div class="daily-goal"><span>${L.t('goal')}</span><strong>${p.dailyDay===L.day()?Math.min(p.daily,20):0}/20</strong><progress max="20" value="${p.dailyDay===L.day()?Math.min(p.daily,20):0}"></progress></div>`;
  $('languageGrid').innerHTML=L.codes.map((code,index)=>{const l=L.data.languages[code],same=code===L.pair.source;return `<button class="language-card language-${code}" data-language="${code}" aria-label="${labels[code]}" style="--i:${index}"><span class="language-flag" aria-hidden="true">${l.flag}</span><strong>${L.escape(l.name)}</strong><span class="language-native" lang="${code}">${L.escape(l.native)}</span><span class="language-action">${same?'↔':'↗'}</span><span class="language-card-bottom">${L.t('practice')} <span>✦</span></span></button>`;}).join('');
  $('languageGrid').querySelectorAll('button').forEach(b=>b.onclick=()=>openCourse(b.dataset.language));
  $('resumeCourse').hidden=!L.session();
 }
 function preview(){const source=$('dialogSource').value,target=chosen;$('pairPreview').innerHTML=`<span>${L.data.languages[source].flag} ${L.escape(L.data.languages[source].native)}</span><b>→</b><span>${L.data.languages[target].flag} ${L.escape(L.data.languages[target].native)}</span>`;}
 function openCourse(target){chosen=target;const l=L.data.languages[target];$('dialogFlag').textContent=l.flag;$('dialogTitle').textContent=l.name;$('dialogSource').innerHTML=options(target,L.pair.source===target?(target==='fr'?'en':'fr'):L.pair.source);preview();if($('courseDialog').showModal)$('courseDialog').showModal();else $('courseDialog').setAttribute('open','');}
 $('sourceLanguage').onchange=()=>{const source=$('sourceLanguage').value;L.setPair(source,L.pair.target===source?(source==='en'?'fr':'en'):L.pair.target);render();};
 $('homeProfile').onchange=()=>{L.setProfile($('homeProfile').value);render();};
 $('dialogSource').onchange=preview;
 $('startCourse').onclick=()=>{if(L.setPair($('dialogSource').value,chosen))location.href='course.html';};
 $('settingsLink').onclick=()=>{location.href='settings.html';};
 window.appBack=()=>{const dialog=$('courseDialog');if(!dialog.open&&!dialog.hasAttribute('open'))return false;if(typeof dialog.close==='function')dialog.close();else dialog.removeAttribute('open');return true;};
 render();
 if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
})();
