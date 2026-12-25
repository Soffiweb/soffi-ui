// Run with: node tests/js/alerts-persist.cjs
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');

// Solo entiende los selectores simples que usa SW_ALERT_PERSISTENT.
function alertWith(...tokens) {
  return {
    matches: selector => selector.split(',').some(part => tokens.includes(part.trim())),
    appendChild() {},
  };
}
const temporary = [alertWith('.sw-alert-success'), alertWith('.sw-alert-info')];
const persistent = [
  alertWith('.sw-alert-error'), alertWith('.sw-alert-warning'),
  alertWith('.sw-alert-info', '[role="note"]'), alertWith('.sw-alert-success', '[data-sw-persist]'),
];
const scheduled = [];
const context = vm.createContext({
  document: {
    querySelectorAll: selector => selector === '.sw-alert' ? [...temporary, ...persistent] : [],
    createElement: () => ({ setAttribute() {}, addEventListener() {} }),
  },
  setTimeout: callback => scheduled.push(callback),
});
const source = readFileSync('js/soffi-ui.js', 'utf8');
vm.runInContext(source.slice(source.indexOf('const SW_ALERT_TIMEOUT'), source.indexOf('// Restaurar tema guardado')), context);
const dismissed = [];
context.swDismissAlert = alert => dismissed.push(alert);
vm.runInContext('swInitAlerts()', context);
scheduled.forEach(callback => callback());
assert.deepEqual(dismissed, temporary);
console.log('OK: solo success e info se cierran solos');
