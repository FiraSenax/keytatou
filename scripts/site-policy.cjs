'use strict';

// These paths are the entire distributable app on both server types.
const files = Object.freeze([
  'LICENSE',
  'assets/designer-icon.svg',
  'docs/guide.html',
  'docs/local-ai.html',
  'docs/local-ai.md',
  'docs/style-gallery.svg',
  'index.html',
  ...require('../assets/illustrations.json').plates.map(({id})=> {
    if(!/^[a-z][a-z0-9-]{0,40}$/.test(id)) throw new Error('Invalid illustration id');
    return 'assets/plates/'+id+'.jpg';
  }),
  'web/examples/blood-moon-flight.json',
  'web/examples/cosmic-cliffs.json',
  'web/examples/hibiscus-night.json',
  'web/examples/hibiscus-seal.json',
  'web/examples/koi-pond.json',
  'web/examples/night-swarm.json',
  'web/examples/saturn.json',
  'web/examples/silver-fish.json',
  'web/i18n.js',
  'web/guide.js',
  'web/brush.js',
  'web/app.js',
  'web/composition.js',
  'web/workbench.js',
  'web/catalog.json',
  'web/export-utils.js',
  'web/geometry.json',
  'web/render-core.js',
  'web/styles.css',
].sort());
const csp = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "connect-src 'self' http://127.0.0.1:* http://localhost:* https://127.0.0.1:* https://localhost:*",
  "base-uri 'none'",
  "form-action 'none'",
  "object-src 'none'",
  "worker-src 'none'",
].join('; ');
module.exports = { files, csp };
