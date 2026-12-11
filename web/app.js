import { workbench } from './workbench.js';
import { freshPlacement, identity, pairedStyleId, changed } from './composition.js';
import { t, currentLanguage, localNumber, bindLanguage, categoryOf, catalogSearchText } from './i18n.js';
import { profileFor, expandLabels, checkLettering, loadAssets, normalizeConfig, renderPreview, exportJob, exportCalibration, serializeProject, parseProject } from './render-core.js';

const $ = id => document.getElementById(id);
const $$ = selector => [...document.querySelectorAll(selector)];
const state = {
  placement:freshPlacement(),mark:null,
  styleId: 'atelier-hibiskus', name: 'Valerie', names: ['Valerie'], lettering:null,
  numbering: { enabled: false, start: 1, count: 1 },
  model: 'standard', side: 'back', mode: 'uv', geometryProfile: 'scan-v2',
  frontConfirmed: false, geometryConfirmed: false,
  fontFamily: 'brush', textColor: null, artDataUrl: null,
  artFit: { zoom: 1, offsetX: 0, offsetY: 0 },
  layers: { white: true, varnish: 'none' },
  laser: { invert: false, threshold: 128, dither: 'threshold' },
};
const ui = { catalog: [], category: 'all', search: '', view: 'print', preview: null, previewRevision: 0, previewTimer: null, exportBusy: false, ready: false, artworkName: '', toastTimer: null };
const ai = { connected: false, connecting: false, generating: false, controller: null, model: '', models: [] };
const SEARCH_ALIASES = {
  matrix: ['digital-rain', 'terminal-green', 'glitch-signal', 'cyber-circuit'],
  manhunt: ['urban-hunt', 'night-escape', 'pursuit-alert', 'jungle-survival', 'stealth-topography'],
  'herr der ringe': ['epic-realm', 'enchanted-forest', 'dragon-scale', 'ancient-runes', 'celestial-quest'],
  'lord of the rings': ['epic-realm', 'enchanted-forest', 'dragon-scale', 'ancient-runes', 'celestial-quest'],
  lotr: ['epic-realm', 'enchanted-forest', 'dragon-scale', 'ancient-runes', 'celestial-quest'],
  techno: ['rave-pulse', 'acid-wave', 'laser-tunnel', 'midnight-equalizer'],
  'heavy mattel': ['heavy-metal', 'molten-forge', 'industrial-steel', 'electric-storm'],
};

function currentStyle() { return ui.catalog.find(style => style.id === state.styleId) || ui.catalog[0]; }
export function nameFieldsFor(config) {
  const names = Array.isArray(config.names) && config.names.length ? config.names : [config.name || ''];
  // The rendered name list is authoritative. When one batch entry becomes the
  // single-name field, move that exact entry as well as clearing the textarea.
  return { name: names[0], batchText: names.length > 1 ? names.join('\n') : '' };
}
export function artFitFieldsFor(artFit) {
  return { zoom: String(artFit.zoom * 100), x: String(artFit.offsetX * 100), y: String(artFit.offsetY * 100) };
}
export function artFitFromFields(fields) {
  return { zoom: Number(fields.zoom) / 100, offsetX: Number(fields.x) / 100, offsetY: Number(fields.y) / 100 };
}
function message(error) { return error instanceof Error ? error.message : String(error); }
function normalizedSearch(value) { return String(value || '').toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }
function toast(text, error = false) {
  clearTimeout(ui.toastTimer);
  $('toast').textContent = text; $('toast').className = `toast${error ? ' error' : ''}`; $('toast').hidden = false;
  ui.toastTimer = setTimeout(() => { $('toast').hidden = true; }, error ? 6500 : 3600);
}
function download(blob, filename) {
  const url = URL.createObjectURL(blob), anchor = document.createElement('a');
  anchor.href = url; anchor.download = filename; document.body.append(anchor); anchor.click(); anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
// Each process remembers its palette and artwork. Labels and physical fit
// belong to the key and are shared across processes. Reopening a project
// discards the previous session's process history.
const workspaces=new Map();
const freshArt=mode=>({styleId:mode==='uv'?'atelier-hibiskus':'druck-flug',artDataUrl:null,artFit:{zoom:1,offsetX:0,offsetY:0},textColor:null});
let automatic=false,suggestion=null;
// The gallery composes lettering around its own artwork. Keep any adjustments
// the user made when that artwork is replaced.
let exampleTextPlacement = null;
function leaveExampleArtwork() {
  if (!exampleTextPlacement) return;
  const text = state.placement.text;
  if (text.x === exampleTextPlacement.x && text.y === exampleTextPlacement.y) {
    text.x = 0;
    text.y = 0;
  }
  if (text.scale === exampleTextPlacement.scale) text.scale = 1;
  if (text.rotation === exampleTextPlacement.rotation) text.rotation = 0;
  exampleTextPlacement = null;
}
const edited=()=>{automatic=false;syncAtelier();};
const bench=workbench({ui,state,edit:edited,schedule:schedulePreview,availability:setExportAvailability,doExport,download,toast});
function switchMode(mode){
  if(mode===state.mode)return;
  bench.reset();
  const keys=[...Object.keys(freshArt(mode)),'placement','mark'];
  const values=Object.fromEntries(keys.map(k=>[k,state[k]]));
  workspaces.set(state.mode,{automatic,values,exampleTextPlacement,category:ui.category,search:ui.search,artworkName:ui.artworkName,view:ui.view});
  let target=workspaces.get(mode);
  const paired=pairedStyleId(state.styleId,mode);
  const match=state.artDataUrl?(mode==='laser'?'druck-pur':state.styleId):paired;
  // A deliberately selected design owns its workspace. Derived workspaces
  // continue following the other process until the user edits them.
  if(!target||target.automatic){
    const next={...freshArt(mode),styleId:match,placement:structuredClone(state.placement),mark:state.mark};
    if(state.artDataUrl){next.artDataUrl=state.artDataUrl;next.artFit={...state.artFit};}
    target={automatic:true,values:next,exampleTextPlacement,artworkName:state.artDataUrl?ui.artworkName:'',view:target?.view};
  }
  automatic=target.automatic;
  exampleTextPlacement = target.exampleTextPlacement;
  suggestion=!state.artDataUrl?ui.catalog.find(s=>s.id===paired):null;
  Object.assign(state,target.values,{mode});
  ui.category=target?.category||'all';ui.search=target?.search||'';ui.artworkName=target?.artworkName||'';
  $('style-search').value=ui.search;
  ui.preview=null; setView(target?.view||'print');
  resetGrid();syncForm();schedulePreview();
}
function activeCatalog(){return state.mode==='laser'?ui.catalog.filter(s=>!!s.laserBody):ui.catalog;}
function thumbBody(style) {
  if(state.mode==='laser')return style.laserBody;
  return style.thumbnail?'<image width="32" height="17" preserveAspectRatio="none" href="'+style.thumbnail+'"/>':style.body;
}
function thumbnail(style) {
  const profile=profileFor(state),front=state.side==='front';
  const circles=[profile.hole,...(front?[profile.contact]:[])].map(s=>'<circle cx="'+s.x+'" cy="'+s.y+'" r="'+s.radius+'"/>').join('');
  const leds=(front?profile.extraExclusions:[]).map(s=>'<rect x="'+s.x+'" y="'+s.y+'" width="'+s.width+'" height="'+s.height+'" rx="'+s.cornerRadius+'"/>').join('');
  const frame='<mask id="panel" maskUnits="userSpaceOnUse" x="0" y="0" width="32" height="17"><rect width="32" height="17" rx="1" fill="white"/>'+circles+leds+'</mask>';
  const art='<svg xmlns="http://www.w3.org/2000/svg" width="240" height="128" viewBox="0 0 32 17"><defs>'+style.defs+frame+'</defs><g mask="url(#panel)">'+thumbBody(style)+'</g></svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(art);
}
function chooseStyle(style){
  bench.reset();
  if (state.artDataUrl || state.styleId !== style.id) leaveExampleArtwork();
  automatic=false;suggestion=null;state.placement.art=identity();
  Object.assign(state,freshArt(state.mode),{styleId:style.id});
  ui.artworkName='';
  syncForm();renderStyleGrid();schedulePreview();
}
function sequence(){
  return ui.filtered?.length ? ui.filtered : activeCatalog();
}
function navigate(by){
  const all=sequence();if(!all.length)return;
  const index=all.findIndex(s=>s.id===state.styleId);
  chooseStyle(all[index<0?0:(index+by+all.length)%all.length]);
}
function resetGrid(){renderCategories();renderStyleGrid();$('style-grid').scrollTop=0}
function renderCategories() {
  const fragment=document.createDocumentFragment();
  const all=Array.from(new Set(activeCatalog().map(categoryOf)));
  const featured=['all','Vampir & Goth','Metal','Florales'];
  for(const category of featured){
    const button=document.createElement('button');button.type='button';
    button.className='category-button'+(category===ui.category?' active':'');
    button.dataset.category=category;button.textContent=category==='all'?t('Alle'):category==='Vampir & Goth'?t('Goth'):t(category);
    button.setAttribute('aria-label',category==='all'?t('Alle Motive'):t(category));
    button.setAttribute('aria-pressed',String(category===ui.category));
    button.addEventListener('click',()=>{ui.category=category;resetGrid();document.querySelector('[data-category="'+category+'"]')?.focus({preventScroll:true})});
    fragment.append(button);
  }
  const sel=document.createElement('select');sel.id='category-more';sel.setAttribute('aria-label',t('Weitere Motivgruppen'));
  sel.className='more-categories'+(!featured.includes(ui.category)?' active':'');
  for(const cat of ['all',...all.filter(c=>!featured.includes(c)).sort((a,b)=>t(a).localeCompare(t(b),currentLanguage()))])sel.add(new Option(cat==='all'?t('Mehr'):t(cat),cat));
  sel.value=featured.includes(ui.category)?'all':ui.category;
  sel.addEventListener('change',()=>{ui.category=sel.value;resetGrid();$('category-more').focus({preventScroll:true})});
  fragment.append(sel);$('style-categories').replaceChildren(fragment);
}
function paintPreview(){
  if(ui.preview)$('key-preview').src=state.mode==='laser'&&ui.view==='print'?ui.preview.placementUrl:ui.preview.dataUrl;
}
function syncAtelier(){
  const laser=state.mode==='laser', style=currentStyle();
  document.body.dataset.process=state.mode;
  $('font-select').disabled=Boolean(state.lettering);
  $('remove-lettering').hidden=!state.lettering;
  $('add-lettering').textContent=state.lettering?t('Schriftzug ersetzen'):t('Eigenen Schriftzug laden');
  $('lettering-state').hidden=!state.lettering;
  $('lettering-state').textContent=state.lettering?t('Schriftbild für „{0}“ aktiv. Bitte Schreibweise prüfen.',state.lettering.text):'';
  $('text-color').closest('label').hidden=laser;
  $('lettering-title').textContent=laser?t('Schrift & Gravur'):t('Schrift & Finish');
  $('export-zip').querySelector('span').textContent=laser?t('Laserpaket laden'):t('Druckpaket laden');
  $('view-print').textContent=laser?t('Platzierung'):t('Motiv');
  $('view-hardware').textContent=laser?t('Laserdatei'):t('Am Key');
  $('preview-stage').dataset.view=laser?'print':ui.view;
  $('key-wrap').dataset.profile=state.geometryProfile;
  const native=!state.mark?.dataUrl&&!state.artDataUrl&&!!style?.laserBody;
  for(const id of ['laser-threshold','laser-dither'])$(id).closest('label').hidden=!!native;
  $('codex-subtitle').textContent=laser?t('Silhouetten & Schriftzüge'):t('Neue Bilder & Schriftzüge');
  $('local-option').hidden=laser;
  $('archive-label').textContent=laser?t('SCHWARZ AUF WEISS'):t('KOLLEKTION  /  01');
  $('archive-heading').textContent=laser?t('Gravurarchiv'):t('Motivarchiv');
  $('archive-note').textContent=laser?t('Zeichnungen für die Gravur'):t('Illustrationen & Grafik');
  $('sheet-kind').textContent=laser?t('GRAVUR'):state.artDataUrl?t('EIGENES BILD'):style?.plate?t('ILLUSTRATION'):t('GRAFIK');
  const catalog=activeCatalog(), i=catalog.findIndex(s=>s.id===state.styleId);
  $('sheet-id').textContent=state.artDataUrl||i<0?t('EIGENES BLATT'):t('BLATT {0}',String(i+1).padStart(3,'0'));
  $('photo-credit').hidden=!showsWebb();
  $('artwork-title').textContent=showsWebb()?'Cosmic Cliffs':state.artDataUrl?t('Eigenes Motiv'):t(style?.label||'Hibiskusnacht');
  $('artwork-group').textContent=state.artDataUrl?t('Import'):t(style?categoryOf(style):'Florales');
  $('brief-sample').textContent=laser?t('z. B. zwei ausgebreitete Fledermausflügel'):t('z. B. schwarzer Samt, silberne Falter, weiche Pinselschrift');
}
function renderRelated(){
  const all=sequence().filter(s=>s.id!==state.styleId);
  const mainIndex=sequence().findIndex(s=>s.id===state.styleId);
  const start=mainIndex===-1?0:mainIndex;
  const fragment=document.createDocumentFragment();
  for(let n=0;n<Math.min(all.length,3);n++){
    const s=all[(start+n)%all.length];
    const b=document.createElement('button');b.type='button';b.className='related-card';
    const image=document.createElement('img');image.src=thumbnail(s);image.alt='';
    const label=document.createElement('span');label.textContent=t(s.label);
    b.append(image,label);b.addEventListener('click',()=>chooseStyle(s));fragment.append(b);
  }
  $('related-row').replaceChildren(fragment);$('related').hidden=!all.length;
}
function renderStyleGrid() {
  const query = normalizedSearch(ui.search), aliases = Object.entries(SEARCH_ALIASES).filter(([alias]) => query.length >= 3 && (query.includes(alias) || alias.includes(query))).flatMap(([, ids]) => ids);
  const styles = activeCatalog().filter(style => {
    if (ui.category !== 'all' && categoryOf(style) !== ui.category) return false;
    const haystack = normalizedSearch(catalogSearchText(style));
    return !query || haystack.includes(query) || aliases.includes(style.id);
  });
  const fragment = document.createDocumentFragment();
  ui.filtered=styles;renderRelated();
  for (const style of styles) {
    const button = document.createElement('button'); button.type = 'button'; button.className = `style-card${style.id === state.styleId ? ' selected' : ''}`;
    button.dataset.style = style.id; button.title = t(style.label) + ' · ' + t(categoryOf(style)); button.setAttribute('aria-pressed', String(style.id === state.styleId));
    const thumb = document.createElement('span'); thumb.className = 'style-thumb';
    const img = document.createElement('img'); img.src = thumbnail(style); img.alt = ''; img.loading = 'lazy'; img.decoding = 'async'; thumb.append(img);
    if (style.id === state.styleId) { const mark = document.createElement('span'); mark.className = 'selected-mark'; mark.textContent = '✓'; mark.setAttribute('aria-hidden', 'true'); thumb.append(mark); }
    const label = document.createElement('span'); label.className = 'style-card-label'; label.textContent = t(style.label);
    const mood = document.createElement('span'); mood.className = 'style-card-mood'; mood.textContent = t(categoryOf(style));
    button.append(thumb, label, mood);
    button.addEventListener('click', () => {
      chooseStyle(style);
      document.querySelector('[data-style="'+style.id+'"]')?.focus({preventScroll:true});
      if(matchMedia('(max-width:680px)').matches)$('artwork-title').scrollIntoView({block:'start'});
    });
    fragment.append(button);
  }
  $('style-grid').replaceChildren(fragment); $('no-styles').hidden = styles.length !== 0;
  $('style-count').textContent = String(activeCatalog().length);
}

function readForm() {
  const names = $('batch-names').value.split(/\r?\n/).map(name => name.trim()).filter(Boolean);
  state.name = $('name-input').value; state.names = names.length ? names : [state.name];
  state.numbering = { enabled: $('number-enabled').checked, start: $('number-start').value === '' ? 1 : Number($('number-start').value), count: $('number-count').value === '' ? 1 : Number($('number-count').value) };
  state.fontFamily = $('font-select').value;
  state.layers = { white: $('white-layer').checked, varnish: $('varnish-select').value };
  state.laser = { invert: $('laser-invert').checked, threshold: Number($('laser-threshold').value), dither: $('laser-dither').value };
  state.artFit = artFitFromFields({ zoom: $('art-zoom').value, x: $('art-x').value, y: $('art-y').value });
  syncConditionalControls();
}
function syncConditionalControls() {
  bench.sync();
  $('use-pair').hidden=!suggestion||suggestion.id===state.styleId||Boolean(state.artDataUrl);
  if(suggestion)$('use-pair').textContent=t('Passendes Motiv · {0}',t(suggestion.label));
  syncAtelier();
  $('number-fields').hidden = !state.numbering.enabled;
  $('uv-controls').hidden = state.mode !== 'uv'; $('laser-controls').hidden = state.mode !== 'laser';
  $('artwork-fit').hidden = !state.artDataUrl; $('artwork-banner').hidden = !state.artDataUrl;
  $('artwork-name').textContent = (ui.artworkName?.key ? t(ui.artworkName.key) : ui.artworkName) || t('Eigenes Motiv aktiv');
  $('art-zoom-value').textContent = `${Math.round(state.artFit.zoom * 100)}%`;
  $('laser-threshold-value').textContent = String(state.laser.threshold);
  $('text-color-value').textContent = $('text-color').value.toUpperCase();
  $('geometry-select').disabled = state.model === 'bio';
  const needsFit = state.side === 'front' || state.geometryProfile === 'scan-v2';
  $('fit-box').hidden = !needsFit;
  $('fit-confirmed').checked = state.side === 'front' ? state.frontConfirmed : state.geometryConfirmed;
  $('fit-description').textContent = state.side === 'back' ? t('Gehäusekontur und Ringloch müssen zur aktuellen Rückseite passen.') : state.model === 'bio' ? t('Ringloch, gesamter Sensor mit Metallring und beide LEDs müssen innerhalb ihrer Aussparungen liegen.') : t('Gehäuse, Ringloch und der vollständige Touchkontakt müssen innerhalb der Konturen liegen.');
  $('key-wrap').dataset.model = state.model; $('key-wrap').dataset.side = state.side;
  $$('[data-mode]').forEach(button => { const active = button.dataset.mode === state.mode; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  $$('[data-side]').forEach(button => { const active = button.dataset.side === state.side; button.classList.toggle('active', active); button.setAttribute('aria-pressed', String(active)); });
  $('export-note').textContent = state.mode === 'uv' ? t('Farbe, Weiß und gewählte Lackmaske als Paket.') : t('Schwarz-Weiß-Daten. Schwarz = bearbeiten.');
  if (state.mode === 'laser') $('stage-caption').textContent = ui.view==='print'?t('Aussparungen zur Ansicht freigestellt.'):t('Schwarz gravieren. Weiß aussparen.');
  else $('stage-caption').textContent = ui.view === 'hardware' ? t('Schematische Key-Vorschau · kein Druckmotiv.') : t('Transparente Flächen bleiben unbedruckt.');
}
function syncForm() {
  const fields = nameFieldsFor(state);
  state.name = fields.name;
  $('name-input').value = fields.name;
  $('batch-names').value = fields.batchText;
  $('number-enabled').checked = state.numbering.enabled; $('number-start').value = String(state.numbering.start); $('number-count').value = String(state.numbering.count);
  $('model-select').value = state.model; $('geometry-select').value = state.geometryProfile;
  $('font-select').value = state.fontFamily; $('text-color').value = state.textColor || currentStyle()?.textColor || '#ffffff';
  $('white-layer').checked = state.layers.white; $('varnish-select').value = state.layers.varnish;
  $('laser-invert').checked = state.laser.invert; $('laser-threshold').value = String(state.laser.threshold); $('laser-dither').value = state.laser.dither;
  const artFields = artFitFieldsFor(state.artFit);
  $('art-zoom').value = artFields.zoom; $('art-x').value = artFields.x; $('art-y').value = artFields.y;
  // Canonicalize through the actual, unrestricted-precision controls before
  // previewing imported projects. Later export reads the identical values.
  state.artFit = artFitFromFields({ zoom: $('art-zoom').value, x: $('art-x').value, y: $('art-y').value });
  syncConditionalControls();
}
function setExportAvailability(ready, current=false) {
  ui.current=current;
  const enabled = ready && ui.current && !ui.exportBusy && ui.ready;
  $('export-zip').disabled = !enabled;
  const one = (ui.preview?.labels?.length || 1) === 1;
  $('open-photo').disabled=$('open-sticker').disabled=!ui.current||ui.exportBusy;
  $('sticker-svg').disabled=!enabled||!one||state.mode==='laser';
  $('sticker-zip').disabled=!enabled||state.mode==='laser';
  $('export-png').disabled = !enabled || !one; $('export-svg').disabled = !enabled || !one;
  $('export-png').title = one ? t('PNG mit 1200 dpi und festem Format') : t('Für mehrere Designs das Paket verwenden');
  $('export-svg').title = one ? t('SVG mit identischer eingebetteter Rastergrafik, 32 × 17 mm') : t('Für mehrere Designs das Paket verwenden');
}
function schedulePreview() {
  if (!ui.ready) return;
  clearTimeout(ui.previewTimer); ui.previewRevision += 1; $('key-preview').classList.add('updating');
  setExportAvailability(false);
  ui.previewTimer = setTimeout(updatePreview, 100);
}
async function updatePreview() {
  const revision = ++ui.previewRevision;
  try {
    const config = normalizeConfig(state), result = await renderPreview(config);
    if (revision !== ui.previewRevision) return;
    ui.preview = result;ui.current=true;bench.drawFrame(result);
    paintPreview(); $('key-preview').hidden = false; $('key-preview').classList.remove('updating'); $('preview-loading').hidden = true;
    $('preview-title').textContent = result.label || t('Dein Design');
    const count = result.labels?.length || 1;
    $('preview-subtitle').textContent = `${t(currentStyle()?.label || state.styleId)} · ${state.side === 'front' ? t('Vorderseite') : t('Rückseite')}${count > 1 ? ' · '+t('Vorschau 1 von {0}',count) : ''}`;
    $('key-preview').alt = `${result.label || t('Unbeschriftetes Motiv')}, ${t(currentStyle()?.label || state.styleId)}, ${state.side === 'front' ? t('Vorderseite') : t('Rückseite')}, ${state.mode === 'uv' ? t('UV-Druck') : t('Laser')}`;
    $('preview-status').className = `preview-status${result.productionAllowed ? '' : ' needs-fit'}`;
    $('preview-status-text').textContent = result.productionAllowed ? t('Konturen unverändert · Export verfügbar') : t('Entwurf · Passprüfung erforderlich');
    $('export-label-count').textContent = `${count} ${count === 1 ? t('Design') : t('Designs')}`;
    const notices = [...(result.warnings || [])];
    if (state.model === 'bio' && state.side === 'front' && !changed(state.placement.text)) notices.push(t('Beim Bio liegt die Schrift im schmalen Bereich zwischen Ringloch und Sensor.'));
    const fragment = document.createDocumentFragment();
    for (const notice of notices) { const p = document.createElement('p'); p.textContent = notice; fragment.append(p); }
    $('preview-notices').replaceChildren(fragment);
    if (!result.productionAllowed) { $('export-message').className = 'export-message'; $('export-message').textContent = result.requirements?.join(' ') || t('Bitte die Passung am eigenen Key prüfen.'); }
    else { $('export-message').textContent = ''; $('export-message').className = 'export-message'; }
    setExportAvailability(result.productionAllowed,true);
  } catch (error) {
    if (revision !== ui.previewRevision) return;
    ui.preview = null; bench.drawFrame(null); $('preview-loading').hidden = true; $('key-preview').classList.add('updating');
    $('preview-status').className = 'preview-status error'; $('preview-status-text').textContent = t('Eingaben prüfen');
    $('export-message').textContent = message(error); $('export-message').className = 'export-message error';
    setExportAvailability(false);
  }
}
function setView(view) {
  ui.view = view; paintPreview();
  for (const kind of ['print', 'hardware']) { const active = kind === view; $(`view-${kind}`).classList.toggle('active', active); $(`view-${kind}`).setAttribute('aria-pressed', String(active)); }
  syncConditionalControls();
}
async function doExport(format) {
  if (ui.exportBusy) return;
  readForm(); ui.exportBusy = true; setExportAvailability(false,ui.current); $('export-zip').classList.add('loading-button');
  $('export-message').className = 'export-message'; $('export-message').textContent = t('Dateien werden erstellt …');
  try {
    const result = await exportJob(normalizeConfig(state), format); download(result.blob, result.filename);
    $('export-message').textContent = format === 'svg' ? t('SVG mit eingebetteter Rastergrafik in 32 × 17 mm geladen.') : t('Fertig. Beim Import 32 × 17 mm beibehalten.');
    toast(format === 'zip' ? t('Dein Paket ist bereit.') : t('{0} heruntergeladen.',format.toUpperCase()));
  } catch (error) { $('export-message').textContent = message(error); $('export-message').className = 'export-message error'; toast(message(error), true); }
  finally { ui.exportBusy = false; $('export-zip').classList.remove('loading-button'); setExportAvailability(ui.preview?.productionAllowed === true,ui.current); }
}
async function doCalibration() {
  try {
    const result = await exportCalibration({ model: state.model, side: state.side, geometryProfile: state.geometryProfile }, 'svg');
    download(result.blob, result.filename); toast(t('Passschablone geladen. Prüflinien dienen nur der Ausrichtung.'));
  } catch (error) { toast(message(error), true); }
}

function readFile(file) {
  return new Promise((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(reader.result); reader.onerror = () => reject(new Error(t('Die Datei konnte nicht gelesen werden.'))); reader.readAsDataURL(file); });
}
async function imageDataUrl(dataUrl) {
  if (!/^data:image\/(png|jpeg|webp);base64,/i.test(dataUrl)) throw new Error(t('Das Motiv muss eine PNG-, JPG- oder WebP-Datei sein.'));
  const image = new Image();
  await new Promise((resolve, reject) => { image.onload = resolve; image.onerror = () => reject(new Error(t('Dieses Bild konnte nicht geöffnet werden.'))); image.src = dataUrl; });
  if (!image.naturalWidth || !image.naturalHeight || image.naturalWidth * image.naturalHeight > 64_000_000) throw new Error(t('Das Bild ist leer oder zu groß. Bitte unter 64 Megapixel bleiben.'));
  // Reduce large inputs before keeping them in the in-memory project. Preserve
  // their aspect ratio; the renderer handles the user-controlled crop.
  const scale = Math.min(1, 2400 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement('canvas'); canvas.width = Math.round(image.naturalWidth * scale); canvas.height = Math.round(image.naturalHeight * scale);
  canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/png');
}
async function applyArtwork(dataUrl, label) {
  const mode=state.mode,art=await imageDataUrl(dataUrl);if(state.mode!==mode)return;
  bench.reset();
  if (state.artDataUrl !== art) leaveExampleArtwork();
  automatic=false;state.placement.art=identity();state.artDataUrl = art; state.artFit = { zoom: 1, offsetX: 0, offsetY: 0 }; ui.artworkName = label;
  syncForm(); schedulePreview();
}
// Shared links select packaged public projects. Never resolve an incoming URL as a file.
const examples = new Set(['cosmic-cliffs', 'hibiscus-night', 'koi-pond', 'blood-moon-flight',
  'saturn', 'hibiscus-seal', 'silver-fish', 'night-swarm']);
const exampleError = 'Das Beispiel konnte nicht geöffnet werden. Du kannst im Studio ein Motiv auswählen.';
const photoCredit = Object.freeze({
  title: 'NIRCam Image of the “Cosmic Cliffs” in Carina',
  credit: 'NASA, ESA, CSA, and STScI',
  source: 'https://esawebb.org/images/weic2205a/',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  adaptation: 'Photo resized and cropped to the KeyTatou panel. Editable lettering and a keyring cutout are applied by the studio.'
});
// Match the public crop itself on local imports too. No filename or credit in an
// untrusted file can label a different picture as Webb imagery.
let webbCrop = null;
const showsWebb = () => !!webbCrop && state.artDataUrl === webbCrop;
async function isWebbCrop(data) {
  if (!data || data.length !== 447423 || !globalThis.crypto?.subtle) return false;
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(data));
  const digest = Array.from(new Uint8Array(bytes), n => n.toString(16).padStart(2,'0')).join('');
  return digest === 'e38993357664912586b92413f62429e05480cd86173eec0affe44fda0bd48f01';
}
async function acceptProject(text, example='') {
  const loaded = parseProject(text);
  if (!ui.catalog.some(style => style.id === loaded.styleId)) throw new Error(t('Dieses Projekt verwendet einen nicht verfügbaren Designstil.'));
  if (loaded.lettering) await checkLettering(loaded.lettering.dataUrl);
  const photo = await isWebbCrop(loaded.artDataUrl);
  if (example === 'cosmic-cliffs' && !photo) throw new Error(t(exampleError));
  if (loaded.mark || loaded.artDataUrl) await renderPreview(loaded);
  bench.reset(); automatic=false; suggestion=null; workspaces.clear();
  ui.category='all'; ui.search=''; $('style-search').value=''; ui.preview=null;
  exampleTextPlacement = example ? { ...loaded.placement.text } : photo ? ui.webbTextPlacement : null;
  Object.assign(state, loaded); setView('print'); resetGrid();
  webbCrop = photo ? loaded.artDataUrl : null;
  ui.artworkName = photo ? 'Cosmic Cliffs' : loaded.artDataUrl ? {key:'Motiv aus deinem Projekt'} : '';
  $('example-error').hidden = true;
}
async function openExample(id) {
  if (!examples.has(id) || $('keytatou-assets') || !['https:', 'http:'].includes(location.protocol)) throw new Error(t(exampleError));
  const abort = new AbortController();
  const timer = setTimeout(() => abort.abort(), 12000);
  try {
    const response = await fetch(new URL('./web/examples/'+id+'.json', location.href), {
      mode:'same-origin', credentials:'omit', redirect:'error', referrerPolicy:'no-referrer', signal:abort.signal
    });
    if (!response.ok) throw new Error(t(exampleError));
    const text = await response.text();
    if (text.length > 500000) throw new Error(t(exampleError));
    await acceptProject(text,id);
  } finally {
    clearTimeout(timer);
  }
}

function saveProject() {
  try { readForm(); let result = serializeProject(state);
    if (showsWebb()) result = JSON.stringify({artworkCredit:photoCredit, ...JSON.parse(result)}, null, 2) + '\n';
    download(new Blob([result], { type: 'application/json' }), 'KeyTatou_Projekt.json'); toast(t('Projekt gespeichert. Verbindungscodes bleiben im Browser.')); }
  catch (error) { toast(message(error), true); }
}

function localEndpoint() {
  let url;
  try { url = new URL($('ai-endpoint').value.trim()); } catch { throw new Error(t('Bitte eine gültige lokale Adresse angeben.')); }
  if (!['http:', 'https:'].includes(url.protocol) || !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) || url.username || url.password) throw new Error(t('Die KI-Verbindung muss auf deinem Rechner liegen: localhost, 127.0.0.1 oder [::1].'));
  if (url.search || url.hash) throw new Error(t('Die lokale Basisadresse darf keine Suchparameter enthalten.'));
  // Use the loopback hostname for IPv6, since CSP host sources cannot name IPv6 literals.
  if (url.hostname === '[::1]') url.hostname = 'localhost';
  return url.href.replace(/\/$/, '');
}
function aiHeaders() { const token = $('ai-token').value.trim(); return { Accept: 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }; }
function aiMessage(text, kind = '') {
  $('ai-message').replaceChildren(); $('ai-message').className = `ai-message${kind ? ' ' + kind : ''}`;
  if (kind === 'loading') { const spinner = document.createElement('span'); spinner.className = 'spinner'; spinner.setAttribute('aria-hidden', 'true'); $('ai-message').append(spinner); }
  const span = document.createElement('span'); span.textContent = text; $('ai-message').append(span);
}
async function jsonResponse(response) {
  let result;
  try { result = await response.json(); } catch { throw new Error(t('Der lokale Dienst hat keine gültige JSON-Antwort geliefert.')); }
  if (!response.ok) throw new Error(typeof result.error === 'string' ? result.error : `Lokaler Dienst: HTTP ${response.status}`);
  return result;
}
function syncAiState() {
  $('ai-connect').disabled = ai.connecting || ai.generating; $('ai-connect').textContent = ai.connecting ? t('Verbinde …') : ai.connected ? t('Erneut prüfen') : t('Verbindung prüfen');
  $('ai-generate').disabled = !ai.connected || ai.generating || ai.connecting;
  $('ai-generate').querySelector('span:last-child').textContent = ai.generating ? t('Motiv entsteht …') : t('Motiv lokal generieren');
  $('ai-cancel').hidden = !ai.generating;
  $('ai-model').disabled = ai.generating; $('ai-endpoint').disabled = ai.generating; $('ai-token').disabled = ai.generating;
  $('ai-connection-status').textContent = ai.connected ? t('Mit deinem Rechner verbunden') : t('Noch nicht verbunden');
  $('ai-connection-status').parentElement.classList.toggle('connected', ai.connected);
}
async function connectAi() {
  if (ai.connecting || ai.generating) return;
  ai.connecting = true; ai.connected = false; syncAiState(); aiMessage(t('Lokalen Bildgenerator suchen …'), 'loading');
  const controller = new AbortController(), timer = setTimeout(() => controller.abort(), 15000);
  try {
    const endpoint = localEndpoint();
    if (!$('ai-token').value.trim()) throw new Error(t('Trage den Verbindungscode ein, den dein lokaler Dienst beim Start im Terminal anzeigt.'));
    const response = await fetch(`${endpoint}/v1/health`, { headers: aiHeaders(), signal: controller.signal, credentials: 'omit', cache: 'no-store', redirect: 'error' });
    const result = await jsonResponse(response);
    if (!result.ok || !result.available) throw new Error(result.error || t('Der Dienst läuft, aber ComfyUI oder ein Bildmodell ist noch nicht verfügbar.'));
    ai.models = Array.isArray(result.models) ? result.models : []; ai.model = result.defaultModel || ai.models[0]?.id || '';
    const fragment = document.createDocumentFragment();
    for (const model of ai.models) { const option = document.createElement('option'); option.value = model.id; option.textContent = model.name || model.id; fragment.append(option); }
    $('ai-model').replaceChildren(fragment); $('ai-model').value = ai.model; $('ai-model-field').hidden = ai.models.length === 0;
    ai.connected = true;
    try { localStorage.setItem('keytatou-local-endpoint', endpoint); } catch { /* Browser storage is optional. */ }
    aiMessage(t('Bereit. Dein Motiv wird vollständig lokal generiert.'));
  } catch (error) {
    ai.connected = false;
    const detail = error.name === 'AbortError' ? t('Keine Antwort vom lokalen Dienst. Ist er gestartet?') : error instanceof TypeError ? t('Der Browser erreicht den lokalen Dienst nicht. Prüfe Start, Adresse und die Browserfreigabe für lokale Netzwerkzugriffe. Du kannst die Oberfläche auch direkt über den lokalen Dienst öffnen.') : message(error);
    aiMessage(detail, 'error');
  } finally { clearTimeout(timer); ai.connecting = false; syncAiState(); }
}
function useStylePrompt() {
  const style = currentStyle();
  $('ai-prompt').value = style?.imagegenPrompt || `${style?.label || t('Eigenes Design')}: ${style?.mood || 'ein ausdrucksstarkes, originales Motiv'}, mit ruhigem Bereich für einen Namen.`;
  $('ai-prompt').focus();
}
async function generateAi() {
  if (!ai.connected || ai.generating) return;
  const prompt = $('ai-prompt').value.trim();
  if (!prompt) { aiMessage(t('Beschreibe zuerst die gewünschte Stimmung.'), 'error'); $('ai-prompt').focus(); return; }
  ai.generating = true; ai.controller = new AbortController(); syncAiState(); aiMessage(t('Dein Rechner generiert das Motiv. Je nach Modell und Hardware kann das einige Minuten dauern.'), 'loading');
  try {
    const endpoint = localEndpoint();
    const response = await fetch(`${endpoint}/v1/generate`, {
      method: 'POST', credentials: 'omit', redirect: 'error', headers: { ...aiHeaders(), 'Content-Type': 'application/json' }, signal: ai.controller.signal,
      body: JSON.stringify({ prompt, styleId: state.styleId, mode: state.mode, aspectRatio: '32:17', ...($('ai-model').value ? { model: $('ai-model').value } : {}) }),
    });
    const result = await jsonResponse(response);
    if (typeof result.imageDataUrl !== 'string') throw new Error(t('Der lokale Dienst hat kein Bild zurückgegeben.'));
    await applyArtwork(result.imageDataUrl, {key:'Lokal generiertes KI-Motiv'});
    $('ai-generated-image').src = state.artDataUrl; $('ai-generated-preview').hidden = false;
    aiMessage(t('Das Motiv ist in deinem Entwurf. Name und Aussparungen wurden unverändert angewendet.'));
    toast(t('Dein KI-Motiv wurde übernommen.'));
  } catch (error) {
    aiMessage(error.name === 'AbortError' ? t('Anfrage abgebrochen. Ein bereits gestarteter lokaler Modelllauf kann noch zu Ende laufen.') : error instanceof TypeError ? t('Die lokale Verbindung wurde unterbrochen. Prüfe ComfyUI und den Verbindungsdienst.') : message(error), error.name === 'AbortError' ? '' : 'error');
  } finally { ai.generating = false; ai.controller = null; syncAiState(); }
}

const artMedium=laser=>laser?t('Zeichne eine schwarze Silhouette auf Weiß. Nutze kräftige Formen und halte die Schriftzone frei.'):t('Male eine randfüllende Illustration mit ruhiger Schriftzone. Ohne Text im Hintergrund.');
const ringPrompt=profile=>t('Format 32 × 17 mm. Lochmitte links bei ({0} / 8,5) mm, Radius 3 mm. Halte Gesichter und Details von Loch und Schrift frei. Male kein Loch ins Bild.',localNumber(profile.hole.x));
const omissions=()=>t('Keine religiösen Motive, Marken oder Geräteabbildung.');

function wordmarkLabel(config){
  if(config.mode!=='uv') return '';
  const labels=expandLabels(config);
  return labels.length===1 && labels[0].displayText.trim() ? labels[0].displayText : '';
}

export function makeWordmarkBrief(config, direction=''){
  const text=wordmarkLabel(config);
  if(!text) throw new Error(t('Der Schriftzug braucht eine einzige, exakt passende Beschriftung.'));
  return [direction.trim(),t('Erzeuge nur den exakten Schriftzug „{0}“ in Weiß als PNG mit echtem Alphakanal. Erhalte alle Akzente, Großbuchstaben und Abstände. Lass rundum etwas Platz. Ohne Hintergrund, Schatten, Motiv oder weitere Zeichen.',text)].filter(Boolean).join('\n\n');
}

export function makeImageBrief(config, style, direction=''){
  const profile=profileFor(config);
  const front=config.side==='front';
  const field=profile.textZone;
  return [
    t('Erzeuge ein einzelnes Bild im Querformat 32∶17. Wähle das nächste breite Format mit Beschnittreserve. Das Motiv muss bei 32 mm Breite erkennbar bleiben.'),
    direction.trim()||t('Entwirf eine eigenständige Variante von „{0}“.',t(style.label)),
    artMedium(config.mode==='laser'),
    ringPrompt(profile),
    t('Koordinaten ab links oben. In den linken 25 % liegen wichtige Details ganz oben oder ganz unten, außerhalb der mittleren 40 % der Höhe.'),
    front?t('Halte den Bereich um (17,8 / 8,5) mm mit Radius {0} mm und den senkrechten Streifen bei x = {1} mm (Breite {2} mm) frei von wichtigen Details.',localNumber(profile.contact.radius),localNumber(field.centerX),localNumber(field.maxHeight)):t('Halte die Mitte rechts für einen späteren Schriftzug ruhig (x 27–96 %, y 32–68 %).'),
    front && profile.extraExclusions.length ? t('Reserviere auch x 27–31,5 mm bei y 7–10 mm für die LEDs.') : '',
    omissions(),
    t('Nur die flache Bilddatei. Ohne Schrift, Zahlen, Rahmen, Schablone oder sichtbare Aussparungen.')
  ].filter(Boolean).join('\n\n');
}

export function makeBrief(config, style, direction='', target='codex'){
  if(target==='image')return makeImageBrief(config, style, direction);
  if(!['codex','claude','claude-code'].includes(target))throw new Error('Unknown brief target');
  const invocation=target==='codex'?t('Nutze $keytatou. Antworte auf Deutsch und nutze die integrierte Bilderzeugung, falls verfügbar.'):
    (target==='claude-code'?'/keytatou':t('Nutze den Skill KeyTatou.'))+' '+t('Antworte auf Deutsch.');
  const laser=config.mode==='laser',profile=profileFor(config),labels=expandLabels(config);
  // Omit images and confirmations. Only text visible in the dialog is copied.
  const {model,geometryProfile,side,mode,styleId,names,numbering,fontFamily}=config;
  const params={replyLanguage:currentLanguage(),model,geometryProfile,side,mode,styleId:laser&&!style.ink?'druck-pur':styleId,names,numbering,fontFamily,...(Object.values(config.placement||{}).some(changed)?{placement:config.placement}:{}),...(config.mark?.styleId?{mark:{styleId:config.mark.styleId,...(!laser&&config.mark.color?{color:config.mark.color}:{})}}:{}),...(laser?{laser:config.laser}:{textColor:config.textColor,layers:config.layers})};
  return [
    invocation,
    t('Prüfe, ob du Bilder erzeugen kannst. Ohne Generator liefere einen Katalogentwurf und einen kopierbaren Bildauftrag. Teile meine Daten nur mit einem von mir gewählten Dienst.'),
    direction.trim()||t('Entwirf eine eigenständige Variante von „{0}“.',t(style.label)),
    artMedium(laser),
    ringPrompt(profile),
    side==='front'?t('Halte den Kontakt vorn bei (17,8 / 8,5) mm mit Radius {0} mm frei. Setze die Schrift in die vertikale Zone.',profile.contact.radius)+(model==='bio'?' '+t('Halte auch das LED-Fenster frei.'):''):t('Setze die Schrift rechts vom Ringloch.'),
    omissions(),
    t('Beschriftungen exakt übernehmen.')+' '+(numbering.enabled?t('Nur die angegebene Nummernfolge.'):t('Keine Nummer hinzufügen.')),
    labels.length===1&&labels[0].displayText?t('Gestalte besondere Schriftzüge separat als transparentes PNG. Prüfe jeden Buchstaben und binde die Maske an genau dieses Label.'):t('Verwende für Serien editierbare Schriftkonturen. Leere Namen bleiben leer.'),
    t('Liefere ein Studio-Projekt mit scripts/studio-project.mjs und eine maskierte Vorschau. Die Passprüfung bleibt offen. Ohne Dateiausführung liefere die Bilder einzeln als ungeprüfte Entwürfe.'),
    JSON.stringify(params)
  ].join('\n\n');
}
function refreshBrief(){
  try{
    const config=normalizeConfig(state), target=$('brief-target').value;
    const image=target==='image', hasWord=image&&!!wordmarkLabel(config);
    const select=$('brief-layer');
    $('layer-field').hidden=!hasWord;
    select.disabled=!hasWord;
    if(!hasWord)select.value='art';
    const word=hasWord && select.value==='word';
    $('target-help').textContent=image?(word?t('Für ein Bildwerkzeug mit transparentem PNG als Ausgabe. Prüfe die Schreibweise auf dunklem Grund.'):t('Für GPT Image, Gemini mit Bilderzeugung oder dein bevorzugtes Bildwerkzeug. Du brauchst dafür keinen Skill.')):
      target==='codex'?t('Der Skill nutzt das Bildwerkzeug deines Chats, sofern verfügbar.'):t('Claude kann Referenzen beurteilen und Katalogentwürfe erstellen. Für neue Illustrationen braucht Claude einen Bildgenerator.');
    $('brief-privacy').textContent=image?(word?t('Dieser Auftrag enthält deine vollständige Beschriftung und deinen Freitext. Du entscheidest, wo du beides einfügst.'):t('Nur deine Idee und die Bildvorgaben werden kopiert. Namen aus den Einstellungen bleiben im Studio. Prüfe deinen Freitext vor dem Teilen.')):
      t('Der Auftrag enthält Namen und Profil. Bilder kannst du im Chat separat anhängen. Erst beim Absenden im Chat teilst du diese Inhalte.');
    $('skill-handoff').hidden=image;
    $('image-handoff').hidden=!image;
    $('image-handoff').textContent=word?t('Füge den Auftrag in dein Bildwerkzeug ein und speichere das transparente PNG. Wähle hier „Eigenen Schriftzug laden“.'):t('Füge den Auftrag in dein Bildwerkzeug ein. Speichere das Bild und lade es über „Eigenes Motiv“. Prüfe die Platzierung an den Aussparungen.');
    const direction=$('brief-idea').value;
    $('brief-text').value=word?makeWordmarkBrief(config,direction):makeBrief(config,currentStyle(),direction,target);
    $('brief-copy').disabled=false;$('brief-status').textContent='';
  }catch(error){$('brief-text').value='';$('brief-status').textContent=message(error);$('brief-copy').disabled=true;}
}
function removeLettering(){state.lettering=null;syncConditionalControls();schedulePreview()}
function bindAtelier(){
  $('previous-sheet').addEventListener('click',()=>navigate(-1));$('next-sheet').addEventListener('click',()=>navigate(1));
  $('open-codex').addEventListener('click',()=>{$('brief-layer').value='art';refreshBrief();$('codex-dialog').showModal()});
  $('close-codex').addEventListener('click',()=>$('codex-dialog').close());
  for(const id of ['brief-target','brief-layer'])$(id).addEventListener('change',refreshBrief);
  $('brief-idea').addEventListener('input',refreshBrief);
  $('brief-copy').addEventListener('click',async()=>{
    try{
      await navigator.clipboard.writeText($('brief-text').value);
      $('brief-status').textContent=t('Auftrag kopiert. Du kannst ihn jetzt einfügen.');
    }catch{
      $('brief-full').open=true;$('brief-text').focus();$('brief-text').select();
      $('brief-status').textContent=t('Der Auftrag ist markiert. Du kannst ihn jetzt manuell kopieren.');
    }
  });
  $('add-lettering').addEventListener('click',()=>$('lettering-file').click());
  $('remove-lettering').addEventListener('click',removeLettering);
  $('lettering-file').addEventListener('change',async e=>{
    const file=e.target.files?.[0];if(!file)return;
    try{
      const before=ui.previewRevision,labels=expandLabels(normalizeConfig(state));
      if(labels.length!==1||!labels[0].displayText)throw Error(t('Bitte zuerst eine einzelne Beschriftung eintragen.'));
      if(file.size>3_000_000)throw Error(t('Bitte ein transparentes PNG bis 3 MB auswählen.'));
      const dataUrl=await readFile(file);await checkLettering(dataUrl);
      if(before!==ui.previewRevision)throw Error(t('Der Entwurf wurde geändert. Bitte den Schriftzug erneut auswählen.'));
      state.lettering={text:labels[0].displayText,dataUrl};syncConditionalControls();schedulePreview();
    }catch(error){toast(message(error),true)}finally{e.target.value=''}
  });
}

function bindEvents() {
  bench.bind();$('use-pair').onclick=()=>{if(suggestion)chooseStyle(suggestion)};
  for(const id of ['art-zoom','art-x','art-y','text-color','laser-invert','laser-threshold','laser-dither','white-layer','varnish-select'])$(id).addEventListener('input',()=>{automatic=false});
  bindAtelier();
  $('design-form').addEventListener('submit', event => event.preventDefault());
  for (const id of ['name-input', 'batch-names', 'number-enabled', 'number-start', 'number-count', 'font-select', 'white-layer', 'varnish-select', 'laser-invert', 'laser-threshold', 'laser-dither', 'art-zoom', 'art-x', 'art-y']) $(id).addEventListener('input', () => {
    readForm();
    if(state.lettering){
      let ok=false;try{const labels=expandLabels(normalizeConfig({...state,lettering:null}));ok=labels.length===1 && labels[0].displayText===state.lettering.text;}catch{}
      if(!ok){removeLettering();toast(t('Beschriftung geändert. Der bisherige Schriftzug wurde gelöst.'));}
    }
    schedulePreview();
  });
  $('text-color').addEventListener('input', () => { state.textColor = $('text-color').value; readForm(); schedulePreview(); });
  $('style-search').addEventListener('input', event => { ui.search = event.target.value; renderStyleGrid(); });
  $('model-select').addEventListener('change', () => { state.model = $('model-select').value; if (state.model === 'bio') state.geometryProfile = 'scan-v2'; state.frontConfirmed = false; state.geometryConfirmed = false; syncForm(); renderStyleGrid(); schedulePreview(); });
  $('geometry-select').addEventListener('change', () => { state.geometryProfile = $('geometry-select').value; state.frontConfirmed = false; state.geometryConfirmed = false; syncForm(); renderStyleGrid(); schedulePreview(); });
  $('fit-confirmed').addEventListener('change', () => { if (state.side === 'front') state.frontConfirmed = $('fit-confirmed').checked; else state.geometryConfirmed = $('fit-confirmed').checked; schedulePreview(); });
  $$('[data-mode]').forEach(button => button.addEventListener('click', () => { switchMode(button.dataset.mode); }));
  $$('[data-side]').forEach(button => button.addEventListener('click', () => { state.side = button.dataset.side; syncConditionalControls(); renderStyleGrid();schedulePreview(); }));
  $('view-print').addEventListener('click', () => setView('print')); $('view-hardware').addEventListener('click', () => setView('hardware'));
  for (const format of ['zip', 'png', 'svg']) $(`export-${format}`).addEventListener('click', () => doExport(format));
  $('export-calibration').addEventListener('click', doCalibration); $('export-template').addEventListener('click', doCalibration);
  $('upload-art').addEventListener('click', () => $('art-file').click());
  $('art-file').addEventListener('change', async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try { if (file.size > 20_000_000) throw new Error(t('Bitte ein Bild mit höchstens 20 MB auswählen.')); await applyArtwork(await readFile(file), file.name); toast(t('Dein Motiv wurde übernommen.')); }
    catch (error) { toast(message(error), true); } finally { event.target.value = ''; }
  });
  $('clear-art').addEventListener('click', () => { leaveExampleArtwork();automatic=false;state.artDataUrl = null; ui.artworkName = ''; state.artFit = { zoom: 1, offsetX: 0, offsetY: 0 }; syncForm(); schedulePreview(); });
  $('reset-art-fit').addEventListener('click', () => { automatic=false;state.artFit = { zoom: 1, offsetX: 0, offsetY: 0 }; syncForm(); schedulePreview(); });
  $('save-project').addEventListener('click', saveProject); $('load-project').addEventListener('click', () => $('project-file').click());
  $('project-file').addEventListener('change', async event => {
    const file = event.target.files?.[0]; if (!file) return;
    try {
      if (file.size > 36_500_000) throw new Error(t('Die Projektdatei ist zu groß.'));
      await acceptProject(await file.text());
      syncForm(); renderStyleGrid(); schedulePreview();
      toast(t('Projekt geöffnet. Die Passung für den aktuellen Key bitte erneut prüfen.'));
    } catch (error) { toast(message(error), true); } finally { event.target.value = ''; }
  });
  $('open-ai').addEventListener('click', () => { $('codex-dialog').close(); if (!$('ai-prompt').value.trim()) useStylePrompt(); $('ai-dialog').showModal(); });
  $('close-ai').addEventListener('click', () => $('ai-dialog').close());
  $('ai-dialog').addEventListener('click', event => { if (event.target === $('ai-dialog')) { const rect = $('ai-dialog').getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) $('ai-dialog').close(); } });
  $('ai-connect').addEventListener('click', connectAi); $('ai-generate').addEventListener('click', generateAi); $('ai-cancel').addEventListener('click', () => ai.controller?.abort());
  $('ai-use-style').addEventListener('click', useStylePrompt);
  for (const id of ['ai-endpoint', 'ai-token']) $(id).addEventListener('input', () => { ai.connected = false; syncAiState(); });
  document.addEventListener('keydown', event => { if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 's') { event.preventDefault(); saveProject(); } });
}

async function init() {
  bindLanguage(()=>{
    // Keep raw input fields (including unfinished text) and selection intact.
    $('toast').hidden=true;
    renderCategories();renderStyleGrid();syncConditionalControls();syncAiState();
    if($('repository-link').href.startsWith('https://github.com/'))$('repository-link').setAttribute('aria-label',t('Quellcode auf GitHub'));
    schedulePreview();
  });
  const ids = new URL(location.href).searchParams.getAll('example');
  if (ids.length) document.body.inert=true;
  bindEvents(); setExportAvailability(false); syncForm(); syncAiState();
  try { const endpoint = localStorage.getItem('keytatou-local-endpoint') ?? localStorage.getItem('keychromatic-local-endpoint'); if (endpoint) $('ai-endpoint').value = endpoint; } catch { /* Continue without storage. */ }
  const repository = document.querySelector('meta[name="repository-url"]')?.content;
  if (repository && /^https:\/\/github\.com\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+\/?$/.test(repository)) { $('repository-link').href = repository; $('repository-link').setAttribute('aria-label', t('Quellcode auf GitHub')); }
  try {
    const assets = await loadAssets();
    ui.catalog = assets.catalog;
    ui.webbTextPlacement = assets.webbTextPlacement;
    ui.ready = true;
    if (!ui.catalog.some(style => style.id === state.styleId)) state.styleId = ui.catalog[0].id;
    if (ids.length) {
      try { await openExample(ids.length === 1 ? ids[0] : ''); }
      catch { $('example-error').hidden = false; }
    }
    renderCategories(); renderStyleGrid(); syncForm(); await updatePreview();
  } catch (error) {
    $('style-grid').replaceChildren(); $('preview-loading').hidden = true; $('preview-status').className = 'preview-status error'; $('preview-status-text').textContent = t('Designbibliothek nicht verfügbar');
    $('export-message').className = 'export-message error'; $('export-message').textContent = `${message(error)} ${t('Öffne die App über GitHub Pages oder den lokalen Dienst.')}`;
    toast(message(error), true);
  } finally { if (ids.length) document.body.inert=false; }
}
if (typeof document !== 'undefined') init();
