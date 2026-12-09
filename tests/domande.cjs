// Eseguire con node --test tests/domande.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function openDemo() {
  const elements = new Map();
  function getElementById(id) {
    if (!elements.has(id)) elements.set(id, {
      classList: { add() {}, remove() {}, toggle() {} },
      addEventListener(type, handler) { this[type] = handler; },
      focus() {}, textContent: '', value: ''
    });
    return elements.get(id);
  }
  const context = vm.createContext({
    window: { SBRIGO_CONFIG: {}, scrollTo() {} },
    document: { getElementById, addEventListener() {} }
  });
  for (const file of ['data.js', 'app.js']) {
    vm.runInContext(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), context);
  }
  return getElementById;
}

const cases = [
  ['Come posso lasciare un commento?', 'Puoi valutare una guida'],
  ['Sono un genitore e devo rinnovare il passaporto', 'non rientra'],
  ['Devo rinnovare il passaporto', 'non rientra'],
  ['Devo presentare una SCIA', 'SUAP'],
  ['Vorrei aprire un negozio', 'SUAP'],
  ['Mi serve la delega INPS per mia madre', 'delega dell’identità digitale'],
  ['Come posso aiutare mia madre con INPS?', 'delega dell’identità digitale'],
  ['L’ISEE scade domani, dove controllo la data?', 'Consultazione ISEE'],
  ['Qual è la validità del mio ISEE?', 'Consultazione ISEE'],
  ['Il diniego ISEE ha una scadenza domani', 'conseguenze importanti'],
  ['La scadenza del bando richiede ISEE?', 'conseguenze importanti'],
  ['Vorrei fare l’ISE, dove comincio?', 'Intendevi ISEE?'],
  ['Da dove comincio per la DSU?', 'Portale unico ISEE']
];
for (const [question, answer] of cases) {
  test(question, () => {
    const element = openDemo();
    element('freeText').value = question;
    element('freeForm').submit({ preventDefault() {} });
    assert.ok(element('freeMatchText').textContent.includes(answer));
  });
}
