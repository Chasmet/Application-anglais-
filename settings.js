(() => {
'use strict';
const $=id=>document.getElementById(id),store=LearningStore;let latestUrl='',latestVersion='',pendingBackup='',checkTimer;
const status=message=>$('updateStatus').textContent=message;
const native=window.AndroidUpdater;
const playBuild=Boolean(native?.isPlayStoreBuild?.());
const playMessage='Les mises à jour de Parloya sont distribuées par Google Play.';
$('languageVoiceExplanation').textContent=playBuild?'Teste une phrase dans chaque langue. Le wolof utilise des extraits intégrés. Sur Google Play, Parloya utilise uniquement des voix locales ; installe une voix hors ligne dans les réglages Android si une langue est indisponible.':'Teste une phrase dans chaque langue. Le wolof utilise des extraits intégrés. Les autres voix dépendent du moteur vocal installé et peuvent nécessiter une connexion.';
$('recordingPrivacy').textContent=playBuild?'« M’enregistrer » conserve la dernière prise sur l’appareil. La reconnaissance utilise uniquement un service local compatible ; s’il manque, tu peux écrire ou te réécouter. Aucun relais de reconnaissance ou de synthèse vers un serveur n’est activé dans cette version.':'« M’enregistrer » conserve la dernière prise sur l’appareil. La reconnaissance et la synthèse vocales peuvent utiliser les serveurs du fournisseur vocal installé, selon sa configuration.';
$('currentVersion').textContent=native?native.getCurrentVersion():'Version web';
$('versionInfo').setAttribute('aria-label','Version installée : '+$('currentVersion').textContent);
$('directUpdateOptions').hidden=playBuild||!native;
$('updateExplanation').textContent=playBuild?playMessage:'Recherche une version compatible pour conserver tes progrès.';
$('checkUpdate').textContent=playBuild?'Ouvrir Google Play':'Rechercher une mise à jour';
$('checkUpdate').disabled=!native;$('autoUpdate').disabled=!native||playBuild;
if(native&&!playBuild)$('autoUpdate').checked=native.isAutoCheckEnabled();
else if(playBuild)status(playMessage);
else status('La version web se met à jour automatiquement. Ferme ses onglets puis rouvre-la pour charger une mise à jour en attente.');
$('autoUpdate').onchange=()=>{if(native&&!playBuild)native.setAutoCheckEnabled($('autoUpdate').checked);};
$('checkUpdate').onclick=()=>{
 if(!native)return;
 if(playBuild){try{native.checkLatest();status(playMessage);}catch(_){status('Ouvre Google Play pour consulter les mises à jour de Parloya.');}return;}
 status('Recherche de la dernière version…');$('checkUpdate').disabled=true;$('downloadUpdate').hidden=true;clearTimeout(checkTimer);checkTimer=setTimeout(()=>window.onUpdateError('Le serveur ne répond pas. Réessaie plus tard.'),18000);try{native.checkLatest();}catch(_){window.onUpdateError('Vérification indisponible.');}
};
$('downloadUpdate').onclick=()=>{if(playBuild||!native||!latestUrl)return;$('downloadUpdate').disabled=true;status('Téléchargement en cours…');try{native.downloadAndInstall(latestUrl,latestVersion);}catch(_){window.onUpdateError('Téléchargement indisponible.');}};
window.onUpdateCheck=(available,version,url,message)=>{clearTimeout(checkTimer);$('checkUpdate').disabled=!native;if(playBuild){latestVersion='';latestUrl='';$('downloadUpdate').hidden=true;status(playMessage);return;}latestVersion=version;latestUrl=url;status(message);$('downloadUpdate').hidden=!available;$('downloadUpdate').disabled=false;$('downloadUpdate').textContent=`Installer la version ${version}`;};
window.onUpdateProgress=(percent,message)=>{if(playBuild)return;$('progress').style.width=Math.min(100,Math.max(0,Number(percent)||0))+'%';status(message);};
window.onUpdateError=message=>{clearTimeout(checkTimer);status(playBuild?playMessage:message);$('checkUpdate').disabled=!native;$('downloadUpdate').disabled=false;};
window.onUpdateReady=message=>{if(playBuild)return;$('downloadUpdate').disabled=false;status(message);};
function voices(){try{$('voiceName').textContent=window.AndroidTTS?`${AndroidTTS.getVoiceName()} • Français : ${AndroidTTS.getFrenchVoiceName()}`:'Voix disponibles sur ce navigateur';}catch(_){$('voiceName').textContent='Voix en cours de préparation';}}
$('voiceEngine').value=window.AndroidTTS?.getEngine?.()||'fast';$('voiceEngine').disabled=!window.AndroidTTS?.setEngine;
$('voiceEngine').onchange=()=>{LearningAudio.stop();AndroidTTS.setEngine($('voiceEngine').value);voices();};
$('testVoice').onclick=()=>LearningAudio.speak('Hello. Let us practise English together.',.72);
$('stopVoice').onclick=()=>LearningAudio.stop();
window.addEventListener('learning-audio-state',e=>{$('audioStatus').textContent=({preparing:'Préparation…',speaking:'Lecture en cours',idle:'Prêt',error:'Voix indisponible. Vérifie les voix installées.'})[e.detail.state];voices();});
$('textSize').value=store.read('learning_text_size','normal');$('textSize').onchange=()=>{store.write('learning_text_size',$('textSize').value);document.documentElement.dataset.textSize=$('textSize').value;};
window.onBackupStatus=message=>$('backupStatus').textContent=message;
function exportBackup(){const text=store.exportData();if(window.AndroidBackup?.exportData){AndroidBackup.exportData(text);return;}const url=URL.createObjectURL(new Blob([text],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='Parloya-sauvegarde.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);window.onBackupStatus('Sauvegarde prête dans les téléchargements.');}
$('exportBackup').onclick=exportBackup;
window.onBackupLoaded=text=>{try{const backup=store.validateBackup(text);pendingBackup=text;$('restoreBackup').hidden=false;$('backupStatus').textContent=`Sauvegarde reconnue : ${Object.keys(backup.entries).length} éléments. Enregistre d’abord une copie de tes progrès actuels, puis confirme la restauration.`;}catch(e){pendingBackup='';$('restoreBackup').hidden=true;window.onBackupStatus(e.message||'Fichier invalide.');}};
$('importBackup').onclick=()=>{if(window.AndroidBackup?.importData)AndroidBackup.importData();else $('backupFile').click();};
$('backupFile').onchange=async e=>{pendingBackup='';$('restoreBackup').hidden=true;const file=e.target.files[0];if(!file)return;if(file.size>4000000){window.onBackupStatus('Fichier trop volumineux.');return;}try{window.onBackupLoaded(await file.text());}catch(_){window.onBackupStatus('Impossible de lire le fichier.');}e.target.value='';};
$('restoreBackup').onclick=()=>{try{const count=store.importData(pendingBackup);pendingBackup='';$('restoreBackup').hidden=true;window.onBackupStatus(`${count} éléments restaurés. Retourne à l’accueil pour reprendre.`);}catch(e){window.onBackupStatus(e.message);}};
window.addEventListener('learning-storage-error',()=>window.onBackupStatus('Stockage insuffisant. Exporte tes progrès avant de libérer de la place.'));voices();
function languageVoices(){
 if(!$('languageVoices')||!window.LANGUAGE_CONTENT)return;
 const content=window.LANGUAGE_CONTENT,demo=content.phrases[0],escape=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 $('languageVoices').innerHTML=Object.entries(content.languages).map(([code,language])=>{const state=LearningAudio.getLanguageStatus(language.locale);return `<div class="language-voice"><strong>${language.flag} ${escape(language.name)}</strong><p>${escape(state.voice||state.message||'En cours de préparation')}${state.bundledCount?' · '+state.bundledCount+' extraits intégrés':''}${state.requiresNetwork?' · connexion nécessaire':''}</p><button data-voice-demo="${code}">🔊 Écouter ${escape(language.name.toLowerCase())}</button></div>`;}).join('');
 $('languageVoices').querySelectorAll('[data-voice-demo]').forEach(b=>b.onclick=()=>LearningAudio.speak(demo.text[b.dataset.voiceDemo],.82,content.languages[b.dataset.voiceDemo].locale));
}
if($('languageVoices')){languageVoices();$('refreshVoices').onclick=languageVoices;$('installVoices').disabled=!window.AndroidTTS?.installVoices;$('installVoices').onclick=()=>LearningAudio.installVoices();}
})();
