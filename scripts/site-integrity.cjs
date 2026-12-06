'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const assert = require('node:assert/strict');
const { files, csp } = require('./site-policy.cjs');

const sha256 = (data) => crypto.createHash('sha256').update(data).digest('hex');
const manifestName = 'SHA256SUMS';
const head = '<meta charset="utf-8">';
const policy = head + '\n  <meta http-equiv="Content-Security-Policy" content="' + csp +
  '">\n  <meta name="referrer" content="no-referrer">';

function readRegular(root, name) {
  const absolute = path.join(fs.realpathSync(root), name);
  const stat = fs.lstatSync(absolute);
  assert(stat.isFile() && stat.nlink === 1 && absolute === fs.realpathSync(absolute),
    'Expected a regular, unlinked file: ' + name);
  assert(stat.size > 0 && stat.size <= 2 * 1024 * 1024, 'Unexpected size: ' + name);
  return fs.readFileSync(absolute);
}

function transform(name, bytes, repository) {
  if (!name.endsWith('.html')) return bytes;
  let html = bytes.toString('utf8');
  assert(html.includes(head), 'Missing charset: ' + name);
  html = html.replace(head, policy);
  if (name === 'index.html' && repository) {
    assert.match(repository, /^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/);
    const marker = '<meta name="repository-url" content="">';
    assert(html.includes(marker));
    html = html.replace(marker, '<meta name="repository-url" content="https://github.com/' + repository + '">');
  }
  return Buffer.from(html);
}

function manifest(dir) {
  return files.map(f => sha256(readRegular(dir, f)) + '  ' + f + '\n').join('');
}

function verify(root, dir, repository = process.env.GITHUB_REPOSITORY) {
  assert(fs.lstatSync(dir).isDirectory(), 'Expected a site directory');
  const allowed = [...files, manifestName, 'docs', 'web', 'assets', 'assets/plates', 'web/examples'].sort();
  const actual = fs.readdirSync(dir, {recursive: true}).map(n => n.split(path.sep).join('/')).sort();
  assert.deepEqual(actual, allowed, 'Unexpected site inventory');
  for (const f of files) {
    assert(readRegular(dir, f).equals(transform(f, readRegular(root, f), repository)), 'Output differs: ' + f);
  }
  assert(readRegular(dir, 'web/geometry.json').equals(readRegular(root, 'assets/geometry.json')));
  const catalog = JSON.parse(readRegular(dir, 'web/catalog.json'));
  assert.equal(catalog.styles.length, 138);
  assert.equal(catalog.styles.filter(s=>s.laserBody).length,44);
  const { plates }=require('../assets/illustrations.json');
  assert.equal(plates.length,44);
  assert.deepEqual(plates.map(p=>p.id).sort(),catalog.styles.filter(s=>s.plate).map(s=>s.plate).sort());
  for(const {id,sha256:hash} of plates)assert.equal(sha256(readRegular(dir,'assets/plates/'+id+'.jpg')),hash);
  assert.equal(catalog.geometryFileSha256, sha256(readRegular(dir, 'web/geometry.json')));
  const sums = manifest(dir);
  assert.equal(readRegular(dir, manifestName).toString(), sums, 'Manifest differs');
  return sha256(sums);
}

function build(root, repository = process.env.GITHUB_REPOSITORY) {
  const dir = path.join(root, '_site');
  fs.rmSync(dir, {recursive: true, force: true});
  fs.mkdirSync(dir);
  for (const name of files) {
    const target = path.join(dir, name);
    fs.mkdirSync(path.dirname(target), {recursive: true});
    fs.writeFileSync(target, transform(name, readRegular(root, name), repository), {flag:'wx'});
  }
  fs.writeFileSync(path.join(dir, manifestName), manifest(dir), {flag:'wx'});
  return verify(root, dir, repository);
}

module.exports = { readRegular, build, verify, sha256, manifestName };
if (require.main === module) {
  const root = path.resolve(__dirname, '..');
  console.log(verify(root, path.join(root, '_site')));
}
