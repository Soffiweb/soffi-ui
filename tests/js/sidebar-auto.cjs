// Run with: node tests/js/sidebar-auto.cjs
const { readFileSync } = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
function classes() {
  const values = new Set();
  return { add: x => values.add(x), remove: x => values.delete(x),
    contains: x => values.has(x), toggle(x, enabled = !values.has(x)) {
      enabled ? values.add(x) : values.delete(x); return enabled;
    } };
}
let hover = false, focus = false, narrow = false, fine = true;
const trigger = { classList: classes(), setAttribute(name, value) { this[name] = value; } };
const sub = { classList: classes(), previousElementSibling: trigger,
  querySelector: () => ({}) };
const sidebar = { matches: () => hover, contains: () => focus,
  querySelectorAll: () => [sub] };
const root = { dataset: { swSidebarMode: 'auto' }, classList: classes() };
const body = { classList: classes() };
let reads = 0, writes = 0;
const context = vm.createContext({
  document: { documentElement: root, body, activeElement: {},
    querySelector: selector => selector === '.sw-sidebar' ? sidebar : null },
  window: { matchMedia: query => ({ matches: query.includes('max-width') ? narrow : fine }) },
  localStorage: { getItem() { reads++; return '1'; }, setItem() { writes++; } }
});
const source = readFileSync('js/soffi-ui.js', 'utf8');
vm.runInContext(source.slice(source.indexOf('const SW_SIDEBAR_QUERY'), source.indexOf('function swToggleUserMenu')), context);
function run(code) { return vm.runInContext(code, context); }
run('swRestoreSidebar()');
assert.equal(reads, 0);
assert.equal(root.classList.contains('sw-sidebar-auto-expanded'), false);
hover = true; run('swSyncAutoSidebar()');
assert.equal(root.classList.contains('sw-sidebar-auto-expanded'), true);
sub.classList.add('open'); trigger.classList.add('open');
hover = false; focus = true; run('swSyncAutoSidebar()');
assert.equal(root.classList.contains('sw-sidebar-auto-expanded'), true);
assert.equal(sub.classList.contains('open'), true);
focus = false; run('swSyncAutoSidebar()');
assert.equal(sub.classList.contains('open'), false);
assert.equal(trigger['aria-expanded'], 'false');
assert.equal(trigger.classList.contains('active'), true);
hover = true; run('swSyncAutoSidebar()');
assert.equal(sub.classList.contains('open'), false);
hover = false; run('swSyncAutoSidebar()');
assert.equal(root.classList.contains('sw-sidebar-auto-expanded'), false);
run('swToggleSidebar(); swCollapseSidebar()');
assert.equal(writes, 0);
fine = false; run('swToggleSidebar()');
assert.equal(body.classList.contains('sw-sidebar-open'), true);
run('swCollapseSidebar()');
assert.equal(body.classList.contains('sw-sidebar-open'), false);
fine = true; narrow = true; run('swToggleSidebar()');
assert.equal(body.classList.contains('sw-sidebar-open'), true);
narrow = false; root.dataset.swSidebarMode = 'manual';
run('swRestoreSidebar()');
assert.equal(reads, 1);
assert.equal(body.classList.contains('sw-sidebar-collapsed'), true);
run('swToggleSidebar()');
assert.equal(writes, 1);
console.log('Sidebar state checks passed');
