'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { dataFolder } = require('../src/olddata');

function appData(t, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'estran-data-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  for (const [name, text] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(dir, name)), { recursive: true });
    fs.writeFileSync(path.join(dir, name), text);
  }
  return dir;
}
const OLD = { 'Cra/sidebar.json': '{"old":1}', 'Cra/Partitions/cra/Cookies': 'c' };

test('the data of "Cra for Windows" moves to Estran, sign-ins included', (t) => {
  const dir = appData(t, OLD);
  fs.mkdirSync(path.join(dir, 'Estran'));
  assert.equal(dataFolder(dir), path.join(dir, 'Estran'));
  assert.equal(fs.readFileSync(path.join(dir, 'Estran', 'sidebar.json'), 'utf8'), '{"old":1}');
  assert.ok(fs.existsSync(path.join(dir, 'Estran', 'Partitions', 'cra', 'Cookies')));
  assert.ok(!fs.existsSync(path.join(dir, 'Cra')));
});

test('nothing is overwritten once Estran has data of its own', (t) => {
  const dir = appData(t, { ...OLD, 'Estran/sidebar.json': '{"new":1}' });
  assert.equal(dataFolder(dir), path.join(dir, 'Estran'));
  assert.equal(fs.readFileSync(path.join(dir, 'Estran', 'sidebar.json'), 'utf8'), '{"new":1}');
  assert.ok(fs.existsSync(path.join(dir, 'Cra', 'sidebar.json')));
});

test("another app's Cra folder is left alone", (t) => {
  const dir = appData(t, { 'Cra/sidebar.json': '{}' });
  assert.equal(dataFolder(dir), path.join(dir, 'Estran'));
  assert.ok(fs.existsSync(path.join(dir, 'Cra', 'sidebar.json')));
});

test('a move that fails keeps using the old folder', (t) => {
  const dir = appData(t, { ...OLD, 'Estran/something': 'x' });
  assert.equal(dataFolder(dir), path.join(dir, 'Cra'));
  assert.ok(fs.existsSync(path.join(dir, 'Cra', 'sidebar.json')));
});
