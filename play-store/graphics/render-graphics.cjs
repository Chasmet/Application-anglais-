/* Render real local Web screens and a composed feature graphic. No app UI is altered. */
'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const http=require('node:http');
const crypto=require('node:crypto');
const output=__dirname,root=path.resolve(output,'../..');
const modules=process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES;
const dependency=name=>require(modules?path.join(modules,name):name);
const {chromium}=dependency('playwright');
const sharp=dependency('sharp');
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.webmanifest':'application/manifest+json','.svg':'image/svg+xml','.png':'image/png','.mp3':'audio/mpeg'};
const viewport={width:360,height:640},deviceScaleFactor=3;
const assets=[];let browser;
const server=http.createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://localhost');
    const requested=decodeURIComponent(url.pathname)==='/'?'/index.html':decodeURIComponent(url.pathname);
    const file=path.resolve(root,'.'+requested);
    if(file!==root&&!file.startsWith(root+path.sep)){res.writeHead(403);res.end();return;}
    const content=await fs.readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','Cache-Control':'no-store'});res.end(content);
  }catch{res.writeHead(404);res.end('Not found');}
});

async function checksum(file){return crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');}
async function inspect(file,details){
  const info=await sharp(path.join(output,file)).metadata(),stat=await fs.stat(path.join(output,file));
  if(details.kind==='real-web-screenshot'&&(info.width!==1080||info.height!==1920||stat.size>8*1024*1024))throw new Error('Invalid screenshot dimensions or file size: '+file);
  if(details.kind==='svg-conversion'&&(info.width!==512||info.height!==512||stat.size>1024*1024))throw new Error('Invalid Play icon dimensions or file size');
  if(details.kind==='feature-graphic-with-real-web-screen'&&(info.width!==1024||info.height!==500||info.channels!==3))throw new Error('Feature graphic must be 1024 x 500 RGB PNG without alpha');
  assets.push({file,width:info.width,height:info.height,channels:info.channels,sizeBytes:stat.size,sha256:await checksum(path.join(output,file)),...details});
}
async function ready(page){
  await page.evaluate(()=>document.fonts.ready);
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
}
async function take(page,file,description){
  await ready(page);
  const text=await page.locator('body').innerText();
  if(/\b(?:Yvane|Nelvin|Nelvyn|Cheikh)\b/i.test(text))throw new Error('Personal name remains on captured page: '+file);
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
  if(overflow)throw new Error('Horizontal overflow on '+file);
  await page.screenshot({path:path.join(output,file),type:'png',animations:'disabled',fullPage:false});
  await inspect(file,{kind:'real-web-screenshot',description,viewportCss:viewport,deviceScaleFactor,url:new URL(page.url()).pathname,scrollY:await page.evaluate(()=>scrollY)});
}
async function openCourse(page,base,source,target){
  await page.goto(base+'/index.html',{waitUntil:'networkidle'});
  await page.locator('#sourceLanguage').selectOption(source);
  await page.locator(`#languageGrid button[data-language="${target}"]`).click();
  await page.locator('#dialogSource').selectOption(source);
  await page.locator('#startCourse').click();
  await page.waitForURL('**/course.html');
  await page.locator('#moduleGrid button').first().waitFor();
  const pair=await page.evaluate(()=>Lang.pair);
  if(pair.source!==source||pair.target!==target)throw new Error('Wrong language pair');
}

(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const base='http://127.0.0.1:'+server.address().port;
  await fs.copyFile(path.join(root,'icon.svg'),path.join(output,'icon-source.svg'));
  await sharp(path.join(output,'icon-source.svg')).resize(512,512).png().toFile(path.join(output,'icon-parloya-512.png'));
  await inspect('icon-parloya-512.png',{kind:'svg-conversion',description:'Existing repository icon converted without redrawing',source:'icon-source.svg',sourceSha256:await checksum(path.join(output,'icon-source.svg'))});
  browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
  const context=await browser.newContext({viewport,deviceScaleFactor,isMobile:true,hasTouch:true,locale:'fr-FR',colorScheme:'dark',reducedMotion:'reduce',serviceWorkers:'block'});
  const errors=[];
  await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());
  const page=await context.newPage();page.on('pageerror',error=>errors.push(String(error)));
  await page.goto(base+'/index.html',{waitUntil:'networkidle'});
  await page.locator('#languageGrid button').last().waitFor();
  if(!await page.title().then(value=>value.includes('Parloya')))throw new Error('Parloya branding is not ready');
  await take(page,'web-01-accueil-1080x1920.png','Accueil réel de Parloya, langue de départ française, profil Moi sans progression inventée.');
  await page.locator('.section-heading').evaluate(element=>window.scrollTo(0,element.getBoundingClientRect().top+scrollY-16));
  await take(page,'web-02-six-langues-1080x1920.png','Accueil réel après défilement : les six cartes de langues.');
  await page.locator('#languageGrid button[data-language="es"]').click();
  await page.locator('#dialogSource').selectOption('fr');
  await take(page,'web-03-choix-francais-espagnol-1080x1920.png','Fenêtre réelle de choix du cours : français vers espagnol.');
  await page.locator('.dialog-close').click();
  await openCourse(page,base,'fr','en');
  await page.locator('[data-module="reading"]').click();
  await page.locator('#startQuiz').click();
  await page.locator('#answerGrid button').first().waitFor();
  await page.locator('#showAnswer').evaluate(element=>window.scrollTo(0,Math.max(0,element.getBoundingClientRect().bottom+scrollY-innerHeight+18)));
  await take(page,'web-04-quiz-anglais-1080x1920.png','Véritable première question du quiz de lecture français vers anglais, sans réponse ni score ajoutés.');
  await openCourse(page,base,'fr','wo');
  await page.locator('[data-module="dialogues"]').click();
  await page.locator('[data-dialogue="0"]').click();
  await page.locator('.chat-bubble').first().waitFor();
  await page.locator('.activity-title').evaluate(element=>window.scrollTo(0,Math.max(0,element.getBoundingClientRect().top+scrollY-16)));
  await take(page,'web-05-dialogue-wolof-1080x1920.png','Véritable conversation de salutations en wolof, avec traduction française et commandes d’écoute.');
  await openCourse(page,base,'fr','ar');
  await page.locator('[data-module="vocabulary"]').click();
  await page.locator('#wordList .word-card').first().waitFor();
  await page.locator('.activity-title').evaluate(element=>window.scrollTo(0,Math.max(0,element.getBoundingClientRect().top+scrollY-16)));
  await take(page,'web-06-vocabulaire-arabe-1080x1920.png','Véritable vocabulaire arabe avec traduction française et commandes d’écoute.');
  if(errors.length)throw new Error('JavaScript errors during capture: '+errors.join('\n'));
  await context.close();

  const featureContext=await browser.newContext({viewport:{width:1024,height:500},deviceScaleFactor:1,locale:'fr-FR',reducedMotion:'reduce',serviceWorkers:'block'});
  const feature=await featureContext.newPage();
  await feature.goto(base+'/play-store/graphics/feature-web.html',{waitUntil:'networkidle'});await ready(feature);
  const bytes=await feature.screenshot({type:'png',animations:'disabled'});
  await sharp(bytes).removeAlpha().png().toFile(path.join(output,'feature-parloya-web-1024x500.png'));
  await inspect('feature-parloya-web-1024x500.png',{kind:'feature-graphic-with-real-web-screen',description:'HTML/CSS composition with the unmodified icon and screenshot web-03; no generated or reconstructed UI.',source:'feature-web.html'});
  await featureContext.close();

  const shots=assets.filter(asset=>asset.kind==='real-web-screenshot');
  const escape=value=>value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;');
  const sheet=`<!doctype html><html lang="fr"><head><meta charset="utf-8"><title>Revue des captures Web — Parloya</title><style>*{box-sizing:border-box}body{margin:0;padding:24px;background:#e8ebf0;color:#172135;font:14px Arial,sans-serif}h1{font-size:25px;margin:0 0 7px}p{margin:0 0 18px}.grid{display:grid;grid-template-columns:repeat(3,360px);gap:22px}figure{margin:0}img{display:block;width:360px;height:640px;border:1px solid #b2b9c9}figcaption{height:59px;padding-top:9px;line-height:1.35}</style></head><body><h1>Parloya — captures réelles de la version Web</h1><p>Revue interne · PNG 1080 × 1920 · Les captures Android natives seront prioritaires pour la fiche finale.</p><div class="grid">${shots.map((asset,index)=>`<figure><img src="${asset.file}" alt="${escape(asset.description)}"><figcaption>${index+1}. ${escape(asset.description)}</figcaption></figure>`).join('')}</div></body></html>`;
  await fs.writeFile(path.join(output,'review-web.html'),sheet);
  const reviewContext=await browser.newContext({viewport:{width:1172,height:1530},deviceScaleFactor:1});
  const review=await reviewContext.newPage();await review.goto(base+'/play-store/graphics/review-web.html',{waitUntil:'networkidle'});await ready(review);
  await review.screenshot({path:path.join(output,'review-web-contactsheet.png'),fullPage:true,type:'png'});await reviewContext.close();
  const sources={};for(const file of ['index.html','course.html','language-home.js','language-course.js','language-core.js','language-content.js','language.css','icon.svg'])sources[file]=await checksum(path.join(root,file));
  await fs.writeFile(path.join(output,'graphics-manifest.json'),JSON.stringify({application:'Parloya : 6 langues en jeu',capturedWith:'Headless Chromium / Playwright, real local Web UI; no Android bridge simulated',briefDate:'2026-12-11',renderedAtUTC:new Date().toISOString(),noPersonalNamesInVisibleText:true,sourceHashes:sources,assets},null,2)+'\n');
  console.log(JSON.stringify({assets:assets.map(({file,width,height,sizeBytes,channels})=>({file,width,height,sizeBytes,channels})),javascriptErrors:errors},null,2));
})().catch(error=>{console.error(error);process.exitCode=1;}).finally(async()=>{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));});
