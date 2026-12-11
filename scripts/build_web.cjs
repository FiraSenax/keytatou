#!/usr/bin/env node
'use strict';

// Derive the browser catalog from the same original recipes used by the skill.
// No network requests or dependency installation are needed for a static build.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { listStyles, renderStyle, gallerySvg } = require('./styles.cjs');
const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
if (args.some(arg => arg !== '--site')) throw new Error('Usage: node scripts/build_web.cjs [--site]');
const styles = listStyles();
if (styles.length !== 138 || new Set(styles.map(s => s.id)).size !== 138) throw new Error('Expected exactly 138 unique styles.');
const geometryBytes = fs.readFileSync(path.join(root, 'assets/geometry.json'));
const geometry = JSON.parse(geometryBytes);
if (geometry.panel.width !== 32 || geometry.panel.height !== 17) throw new Error('Unexpected print profile dimensions.');
const webbExample = JSON.parse(fs.readFileSync(path.join(root, 'web/examples/cosmic-cliffs.json'), 'utf8'));
const catalog = {
  version: 1,
  seed: 1,
  webbTextPlacement: webbExample.config.placement.text,
  source: 'Generated illustrations and original SVG recipes, with a separate engraving edition.',
  geometryFileSha256: crypto.createHash('sha256').update(geometryBytes).digest('hex'),
  styles: styles.map(style => {
    const artwork = renderStyle(style.id, { width: 32, height: 17, seed: 1, browser: true });
    return { ...style, ...artwork };
  }),
};
fs.mkdirSync(path.join(root, 'web'), { recursive: true });
fs.mkdirSync(path.join(root, 'docs'), { recursive: true });
fs.writeFileSync(path.join(root, 'web/catalog.json'), JSON.stringify(catalog));
fs.writeFileSync(path.join(root, 'web/geometry.json'), geometryBytes);
fs.writeFileSync(path.join(root, 'docs/style-gallery.svg'), gallerySvg());

if (args.includes('--site')) {
  const digest = require('./site-integrity.cjs').build(root);
  console.log('Static Pages manifest SHA-256: ' + digest);
} else {
  console.log(`Browser assets generated from ${styles.length} original style recipes.`);
}
