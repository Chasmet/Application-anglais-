(() => {
  const api = window.AndroidCommerce;
  if (!api || typeof api.openOffers !== 'function') return;
  const button = document.createElement('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Espace adulte · Formules et restauration');
  button.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;min-height:54px;margin:12px 0 0;padding:10px 12px;border:1px solid #394259;border-radius:16px;background:#1b2235;color:#f5f7ff;text-align:start;font:inherit;cursor:pointer';
  const label = document.createElement('strong');
  const action = document.createElement('span');
  label.style.cssText = 'font-size:14px;line-height:1.4;font-variant-numeric:tabular-nums';
  action.style.cssText = 'background:#d4ef76;color:#142017;border-radius:11px;padding:8px 11px;font-size:13px;font-weight:700;flex:none';
  button.append(label, action);
  document.querySelector('.topbar').after(button);
  button.onclick = () => api.openOffers();
  function update() {
    const plan = api.accessPlan();
    const seconds = Math.max(0, Math.ceil(api.remainingSeconds()));
    const time = [Math.floor(seconds/3600), Math.floor(seconds/60)%60, seconds%60]
      .map(value => String(value).padStart(2,'0')).join(':');
    const status = {life:'Accès à vie',monthly:'Abonné mensuel',review:'Accès de vérification',pending:'Paiement en attente'}[plan];
    label.textContent = status || (seconds ? 'Essai 1 jour · '+time : 'Essai terminé');
    action.textContent = status ? 'Gérer' : 'Acheter';
    button.title = label.textContent;
    button.setAttribute('aria-description', label.textContent);
  }
  update();
  setInterval(update,1000);
  document.addEventListener('visibilitychange',update);
})();
