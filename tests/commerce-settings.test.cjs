const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'settings.html'), 'utf8');
const script = html.match(/<script id="commerceSettingsBridge">([\s\S]*?)<\/script>/)[1];
function setup(window) {
  const nodes = {
    commerceSettings: {hidden: true},
    openCommerceSettings: {disabled: true, addEventListener(event, callback) {
      assert.equal(event, 'click'); this.click = callback;
    }},
    commerceSettingsStatus: {textContent: ''}
  };
  vm.runInNewContext(script, {window, document: {getElementById(id) { return nodes[id]; }}});
  return nodes;
}
test('payment settings are initially hidden and accessible before update controls', () => {
  assert.match(html, /<section id="commerceSettings" class="row" hidden>/);
  assert.match(html, /type="button" id="openCommerceSettings" disabled>Espace adulte · Formules et restauration/);
  assert.ok(html.indexOf('id="commerceSettings"') < html.indexOf('id="updateExplanation"'));
});
test('web and direct distribution do not expose billing', () => {
  for (const window of [{}, {AndroidUpdater: {isPlayStoreBuild: () => false}}]) {
    const n = setup(window);
    assert.equal(n.commerceSettings.hidden, true);
    assert.equal(n.openCommerceSettings.disabled, true);
  }
});
test('Play settings opens the existing native adult billing dialog', () => {
  let opened = 0;
  const n = setup({AndroidUpdater: {isPlayStoreBuild: () => true},
    AndroidCommerce: {openOffers() { opened++; }}});
  assert.equal(n.commerceSettings.hidden, false);
  assert.equal(n.openCommerceSettings.disabled, false);
  n.openCommerceSettings.click();
  assert.equal(opened, 1);
});
test('Play variant without a functioning bridge exposes a useful diagnostic', () => {
  const n = setup({AndroidUpdater: {isPlayStoreBuild: () => true}});
  assert.equal(n.commerceSettings.hidden, false);
  assert.equal(n.openCommerceSettings.disabled, true);
  assert.match(n.commerceSettingsStatus.textContent, /indisponibles/);
});
test('native error does not announce a purchase or silently swallow failure', () => {
  const n = setup({AndroidCommerce: {openOffers() { throw Error('offline'); }}});
  n.openCommerceSettings.click();
  assert.match(n.commerceSettingsStatus.textContent, /Impossible/);
});
