import { freshPlacement, changed, frame, bounds, touchesMask, stickerSvg } from './composition.js';
import { t } from './i18n.js';
import { brushOutline, alphaBounds, brushSupports } from './brush.js';
// Original browser renderer. The same masked pixels drive preview and export.
// SVG downloads intentionally embed those pixels; CLI exports provide vectors.
import { withPngDpi, makeZip, safeFilename, dataUrlBytes, bytesBase64 } from './export-utils.js';

export const PHYSICAL = Object.freeze({ widthMm: 32, heightMm: 17, radiusMm: 1, widthPx: 1512, heightPx: 803, dpi: 1200 });
const MAX_IMAGE_CHARS = 28_000_000;
const FONT_FAMILIES = new Set(['brush','sans-serif', 'serif', 'monospace', 'cursive']);
const xml = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' }[character]));
const plainObject = value => value !== null && typeof value === 'object' && !Array.isArray(value)
  && (Object.getPrototypeOf(value) === Object.prototype || Object.getPrototypeOf(value) === null);
function integer(value, fallback, min, max, label) {
  if (value === undefined || value === null || value === '') return fallback;
  if (!['number', 'string'].includes(typeof value) || !Number.isSafeInteger(Number(value)) || Number(value) < min || Number(value) > max) throw new Error(t('{0}: Ganzzahl von {1} bis {2} erforderlich.',label,min,max));
  return Number(value);
}
function numeric(value, fallback, min, max, label) {
  if (value === undefined || value === null || value === '') return fallback;
  if (!['number', 'string'].includes(typeof value) || !Number.isFinite(Number(value)) || Number(value) < min || Number(value) > max) throw new Error(t('{0}: Wert von {1} bis {2} erforderlich.',label,min,max));
  return Number(value);
}
function choice(value, fallback, allowed, label) {
  if (value === undefined || value === null || value === '') return fallback;
  if (!allowed.includes(value)) throw new Error(t('{0}: unbekannte Auswahl.',label));
  return value;
}
function boolean(value, fallback = false) { return value === undefined ? fallback : value === true; }

export function normalizeConfig(input = {}) {
  if (!plainObject(input)) throw new Error(t('Das Projekt muss ein JSON-Objekt sein.'));
  const rawNames = input.names === undefined ? [input.name === undefined ? 'Mira' : input.name] : input.names;
  if (!Array.isArray(rawNames) || !rawNames.length || rawNames.length > 100) throw new Error(t('Bitte 1 bis 100 Namen angeben.'));
  const names = rawNames.map(name => {
    if (typeof name !== 'string' || Array.from(name).length > 120 || /[\u0000-\u001f\u007f]/u.test(name)) throw new Error(t('Namen dürfen höchstens 120 Zeichen und keine Steuerzeichen enthalten.'));
    return name.trim();
  });
  if (new Set(names.map(name => name.normalize('NFC'))).size !== names.length) throw new Error(t('Die Namensliste enthält einen doppelten Eintrag.'));
  const rawNumbering = input.numbering === undefined ? {} : input.numbering;
  if (!plainObject(rawNumbering)) throw new Error(t('Ungültige Nummerierungsangaben.'));
  const count = integer(rawNumbering.count ?? input.count, 1, 1, 100, t('Anzahl'));
  const hasFlatNumber = input.number !== undefined && input.number !== null && input.number !== '';
  const enabled = rawNumbering.enabled === undefined ? (hasFlatNumber || count > 1) : boolean(rawNumbering.enabled);
  const start = integer(rawNumbering.start ?? input.numberStart ?? input.number, 1, 1, Number.MAX_SAFE_INTEGER, t('Startnummer'));
  if (names.length * (enabled ? count : 1) > 100) throw new Error(t('Maximal 100 beschriftete Keys pro Export.'));
  if (enabled && start > Number.MAX_SAFE_INTEGER - (count - 1)) throw new Error(t('Die Nummernfolge ist zu groß.'));
  if (enabled && names.some(name => /#\s*[+-]?\d+$/u.test(name))) throw new Error(t('Ein Name enthält bereits eine Nummer. Nummerierung ausschalten oder nur den Grundnamen eingeben.'));
  const model = choice(input.model, 'standard', ['standard', 'bio'], t('Modell'));
  const geometryProfile = choice(input.geometryProfile, model === 'bio' ? 'scan-v2' : 'original-v1', ['original-v1', 'scan-v2'], t('Geometrieprofil'));
  if (model === 'bio' && geometryProfile !== 'scan-v2') throw new Error(t('Das Bio-Profil benötigt die Geometrie scan-v2.'));
  const artDataUrl = input.artDataUrl === undefined || input.artDataUrl === '' ? null : input.artDataUrl;
  if (artDataUrl !== null && (typeof artDataUrl !== 'string' || artDataUrl.length > MAX_IMAGE_CHARS
    || !/^data:image\/(?:png|jpeg|webp);base64,[A-Za-z0-9+/]+={0,2}$/u.test(artDataUrl))) {
    throw new Error(t('Als eigenes Bild sind PNG, JPEG oder WebP bis etwa 20 MB zulässig.'));
  }
  const fontFamily = input.fontFamily || 'sans-serif';
  if (!FONT_FAMILIES.has(fontFamily)) throw new Error(t('Bitte eine der lokalen Schriftfamilien auswählen.'));
  if (input.textColor && !/^#[0-9a-f]{6}$/iu.test(input.textColor)) throw new Error(t('Die Textfarbe muss als #RRGGBB angegeben werden.'));
  const layers = input.layers || {}, laser = input.laser || {}, artFit = input.artFit || {};
  if (![layers, laser, artFit].every(plainObject)) throw new Error(t('Ungültige Ebenen- oder Bildangaben.'));
  const config = {
    schemaVersion: 1,
    styleId: input.styleId || 'neon-bloom', name: names[0], names,
    numbering: { enabled, start, count: enabled ? count : 1 },
    model, side: choice(input.side, 'back', ['back', 'front'], t('Seite')),
    mode: choice(input.mode, 'uv', ['uv', 'laser'], t('Ausgabe')), geometryProfile,
    frontConfirmed: boolean(input.frontConfirmed), geometryConfirmed: boolean(input.geometryConfirmed),
    fontFamily, textColor: input.textColor || null, artDataUrl,
    artFit: { zoom: numeric(artFit.zoom, 1, 1, 5, t('Bildzoom')), offsetX: numeric(artFit.offsetX, 0, -1, 1, t('Bildposition X')), offsetY: numeric(artFit.offsetY, 0, -1, 1, t('Bildposition Y')) },
    layers: { white: boolean(layers.white, true), varnish: choice(layers.varnish, 'none', ['none', 'name', 'full'], t('Lack')) },
    laser: { invert: boolean(laser.invert), threshold: integer(laser.threshold, 128, 1, 254, t('Schwellwert')),
      dither: choice(laser.dither, 'threshold', ['threshold', 'floyd-steinberg'], t('Rasterung')) },
  };
  if (typeof config.styleId !== 'string' || !/^[a-z0-9-]{1,80}$/u.test(config.styleId)) throw new Error(t('Ungültiger Designstil.'));
  config.placement=freshPlacement();
  const invalid=()=>new Error(t('Ungültige Ebenen- oder Bildangaben.'));
  if(input.placement!==undefined){
    if(!plainObject(input.placement))throw invalid();
    for(const key of Object.keys(config.placement)){
      if(!Object.hasOwn(input.placement,key))continue;
      const pos=input.placement[key];if(!plainObject(pos))throw invalid();
      for(const [k,lo,hi] of [['x',-32,32],['y',-17,17],['scale',.25,3],['rotation',-180,180]]){
        if(!Object.hasOwn(pos,k))continue;
        const n=pos[k];if(!Number.isFinite(n)||n<lo||n>hi)throw invalid();
        config.placement[key][k]=n;
      }
    }
  }
  config.mark=null;
  if(input.mark!=null){
    const m=input.mark;
    if(!plainObject(m))throw invalid();
    if(typeof m.styleId==='string' && /^druck-[a-z0-9-]{1,40}$/.test(m.styleId) && !('dataUrl' in m))config.mark={styleId:m.styleId};
    else if(!('styleId' in m)&&typeof m.dataUrl==='string'&&m.dataUrl.length<=4_200_000&&/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/.test(m.dataUrl))config.mark={dataUrl:m.dataUrl};
    else throw invalid();
    if(m.color!==undefined){
      if(!m.styleId||typeof m.color!=='string'||!/^#[0-9a-f]{6}$/i.test(m.color))throw invalid();
      config.mark.color=m.color;
    }
  }
  const labels=expandLabels(config);
  config.lettering=null;
  if(input.lettering!=null){
    const item=input.lettering;
    if(!plainObject(item)||labels.length!==1||!item.text||item.text!==labels[0].displayText)throw new Error(t('Der Schriftzug braucht eine einzige, exakt passende Beschriftung.'));
    if(typeof item.dataUrl!=='string'||item.dataUrl.length>4_100_000||!/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+={0,2}$/u.test(item.dataUrl))throw new Error(t('Der Schriftzug muss ein transparentes PNG bis 3 MB sein.'));
    config.lettering={text:item.text,dataUrl:item.dataUrl};
  }
  return config;
}

export function expandLabels(config) {
  const labels = [];
  const numbering = config.numbering;
  for (const originalName of config.names) {
    for (let i = 0; i < (numbering.enabled ? numbering.count : 1); i++) {
      const keyNumber = numbering.enabled ? numbering.start + i : null;
      const displayText = keyNumber === null ? originalName : `${originalName ? originalName + ' ' : ''}#${keyNumber}`;
      if (Array.from(displayText).length > 120) throw new Error(t('Die vollständige Beschriftung mit Nummer darf höchstens 120 Zeichen haben.'));
      labels.push({ originalName, keyNumber, displayText });
    }
  }
  return labels;
}

export function profileFor(config) {
  return {
    panel: { width: 32, height: 17, cornerRadius: 1 },
    hole: { x: config.geometryProfile === 'scan-v2' ? 4 : 4.6, y: 8.5, radius: 3 },
    contact: { x: 17.8, y: 8.5, radius: config.model === 'bio' ? 8 : 6 },
    extraExclusions: config.model === 'bio' ? [{ x: 27, y: 7, width: 4.5, height: 3, cornerRadius: 0.6 }] : [],
    textZone: config.model === 'bio' ? { centerX: 8.4, maxWidth: 14.8, maxHeight: 1.9 }
      : { centerX: 28.1, maxWidth: 14.8, maxHeight: 5 },
  };
}

export function assertGeometryParity(geometry) {
  const same = (left, right) => JSON.stringify(left) === JSON.stringify(right);
  if (!same(geometry?.panel, { width: 32, height: 17, cornerRadius: 1 })
    || !same(geometry?.raster, { width: 1512, height: 803, dpi: 1200 })) throw new Error(t('Die feste Druckgröße wurde verändert. Export abgebrochen.'));
  for (const geometryProfile of ['original-v1', 'scan-v2']) {
    for (const model of ['standard', 'bio']) {
      const profile = profileFor({ geometryProfile, model });
      if (!same(geometry.geometryProfiles?.[geometryProfile]?.hole, profile.hole)
        || !same(geometry.frontProfiles?.[model]?.contact, profile.contact)
        || !same(geometry.frontProfiles?.[model]?.extraExclusions, profile.extraExclusions)
        || !same(geometry.frontProfiles?.[model]?.textZone, profile.textZone)) {
        throw new Error(t('Browser- und Skill-Geometrie stimmen nicht überein. Export abgebrochen.'));
      }
    }
  }
  return true;
}

let assetsPromise;
export async function loadAssets() {
  if (!assetsPromise) assetsPromise = (async () => {
    let catalogFile, geometry;
    const embedded = typeof document !== 'undefined' && document.getElementById('keytatou-assets');
    if (embedded) {
      ({ catalog: catalogFile, geometry } = JSON.parse(embedded.textContent));
    } else {
      const responses = await Promise.all(['catalog.json', 'geometry.json'].map(file => fetch(new URL(file, import.meta.url), { credentials: 'omit' })));
      if (responses.some(response => !response.ok)) throw new Error(t('Designkatalog oder Geometrie konnte nicht geladen werden.'));
      [catalogFile, geometry] = await Promise.all(responses.map(response => response.json()));
    }
    assertGeometryParity(geometry);
    const catalog = Array.isArray(catalogFile) ? catalogFile : catalogFile.styles;
    if (!Array.isArray(catalog) || !catalog.length || new Set(catalog.map(style => style.id)).size !== catalog.length) throw new Error(t('Ungültiger Designkatalog.'));
    for (const style of catalog) {
      if(style.plate){
        if(typeof style.plate!=='string'||!/^[a-z][a-z0-9-]{0,40}$/.test(style.plate))throw new Error(t('Ungültige Illustration.'));
        for(const data of [style.thumbnail, ...(embedded || style.plateData !== undefined ? [style.plateData] : [])]){
          if(typeof data!=='string'||data.length>2_000_000||!/^data:image\/jpeg;base64,\/9j\/[A-Za-z0-9+/]+={0,2}$/.test(data))throw new Error(t('Ungültiges Katalogbild.'));
        }
      }
      if (typeof style.body !== 'string' || typeof style.defs !== 'string'
        || /<(?:script|foreignObject|iframe|image)\b|\bon\w+\s*=|(?:href|src)\s*=/iu.test(style.defs + style.body + (style.laserBody||'') + (style.emblem||''))
        || /url\(\s*[^#]/iu.test(style.defs + style.body + (style.laserBody||'') + (style.emblem||''))) throw new Error(t('Der Katalog enthält eine nicht erlaubte externe Grafik.'));
    }
    return { catalog, geometry, webbTextPlacement: catalogFile.webbTextPlacement };
  })().catch(error => { assetsPromise = undefined; throw error; });
  return assetsPromise;
}

export function fitStatus(config) {
  const requirements = [];
  if (config.side === 'front' && !config.frontConfirmed) requirements.push(t('Vorderseite am eigenen Key prüfen: Loch, Kontakt beziehungsweise Sensor und beim Bio beide LEDs müssen innerhalb der Aussparungen liegen.'));
  if (config.side === 'back' && config.geometryProfile === 'scan-v2' && !config.geometryConfirmed) requirements.push(t('Die scan-v2-Rückseite am eigenen Key prüfen: Gehäusekontur und Loch müssen passen.'));
  return { productionAllowed: requirements.length === 0, requirements };
}

function inRoundedRectangle(x, y, shape) {
  const { width, height, cornerRadius: radius } = shape;
  const left = shape.x || 0, top = shape.y || 0;
  if (x < left || x > left + width || y < top || y > top + height) return false;
  const cx = Math.max(left + radius, Math.min(left + width - radius, x));
  const cy = Math.max(top + radius, Math.min(top + height - radius, y));
  return (x - cx) ** 2 + (y - cy) ** 2 <= radius ** 2;
}
export function printableAt(x, y, config) {
  const profile = profileFor(config);
  if (!inRoundedRectangle(x, y, profile.panel)) return false;
  const inside = circle => (x - circle.x) ** 2 + (y - circle.y) ** 2 <= circle.radius ** 2;
  if (inside(profile.hole)) return false;
  if (config.side === 'front' && (inside(profile.contact) || profile.extraExclusions.some(rect => inRoundedRectangle(x, y, rect)))) return false;
  return true;
}

export function coverageMask(config, width = PHYSICAL.widthPx, height = PHYSICAL.heightPx) {
  if (!Number.isSafeInteger(width) || !Number.isSafeInteger(height) || width < 1 || height < 1 || width * height > 40_000_000) throw new Error(t('Ungültige Rastergröße.'));
  const mask = new Uint8Array(width * height), profile = profileFor(config);
  const protectedShapes = [profile.hole, ...(config.side === 'front' ? [profile.contact, ...profile.extraExclusions] : [])];
  for (let y = 0; y < height; y++) {
    const my = (y + 0.5) * 17 / height;
    for (let x = 0; x < width; x++) {
      const mx = (x + 0.5) * 32 / width;
      if (!inRoundedRectangle(mx, my, profile.panel)) continue;
      if (protectedShapes.some(shape => shape.radius !== undefined
        ? (mx - shape.x) ** 2 + (my - shape.y) ** 2 <= shape.radius ** 2
        : inRoundedRectangle(mx, my, shape))) continue;
      mask[y * width + x] = 255;
    }
  }
  return mask;
}

export function applyAlphaMask(pixels, mask) {
  if (pixels.length !== mask.length * 4) throw new Error(t('Pixel- und Maskengröße stimmen nicht überein.'));
  for (let i = 0; i < mask.length; i++) {
    pixels[i * 4 + 3] = Math.round(pixels[i * 4 + 3] * mask[i] / 255);
    if (!pixels[i * 4 + 3]) pixels.fill(0, i * 4, i * 4 + 3);
  }
  return pixels;
}

export function convertLaserPixels(pixels, mask, width, height, settings = {}) {
  if (pixels.length !== width * height * 4 || mask.length !== width * height) throw new Error(t('Ungültige Laser-Rastergröße.'));
  const threshold = settings.threshold ?? 128, invert = settings.invert === true;
  const dither = settings.dither === 'floyd-steinberg', values = new Float32Array(mask.length);
  for (let i = 0; i < mask.length; i++) {
    const offset = i * 4, alpha = pixels[offset + 3] / 255;
    const luminance = (0.2126 * pixels[offset] + 0.7152 * pixels[offset + 1] + 0.0722 * pixels[offset + 2]) * alpha + 255 * (1 - alpha);
    values[i] = invert ? 255 - luminance : luminance;
  }
  const result = new Uint8ClampedArray(pixels.length);
  result.fill(255); // Protected regions are always white: never inverted.
  const spread = (x, y, error, fraction) => {
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const i = y * width + x;
    if (mask[i]) values[i] += error * fraction;
  };
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = y * width + x;
      if (!mask[i]) continue;
      const value = values[i] < threshold ? 0 : 255, offset = i * 4;
      result[offset] = result[offset + 1] = result[offset + 2] = value;
      if (dither) {
        const error = values[i] - value;
        spread(x + 1, y, error, 7 / 16); spread(x - 1, y + 1, error, 3 / 16);
        spread(x, y + 1, error, 5 / 16); spread(x + 1, y + 1, error, 1 / 16);
      }
    }
  }
  return result;
}

function canvas(draft=false) {
  if (typeof document === 'undefined') throw new Error(t('Die Vorschau benötigt einen Browser.'));
  const result = document.createElement('canvas'); result.width = draft?512:PHYSICAL.widthPx; result.height = draft?272:PHYSICAL.heightPx;
  return result;
}
function imageFromUrl(url) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error(t('Das Bild konnte nicht gelesen werden.')));
    image.src = url;
  });
}
async function svgImage(svg) {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try { return await imageFromUrl(url); } finally { URL.revokeObjectURL(url); }
}
function mmContext(target) {
  const context = target.getContext('2d', { willReadFrequently: true });
  context.setTransform(target.width / 32, 0, 0, target.height / 17, 0, 0);
  return context;
}
function finishMask(target, mask) {
  const context = target.getContext('2d', { willReadFrequently: true });
  const pixels = context.getImageData(0, 0, target.width, target.height);
  applyAlphaMask(pixels.data, mask); context.putImageData(pixels, 0, 0);
  return target;
}

// Lettering PNGs supply alpha only. Their interior is repainted with the
// selected ink and the same trimmed silhouette is used for varnish.
async function customOutline(lettering) {
  if(!lettering) return null;
  const image=await imageFromUrl(lettering.dataUrl);
  const width=image.naturalWidth, height=image.naturalHeight;
  if (width*height>6_000_000)throw new Error(t('Der Schriftzug darf höchstens 6 Megapixel haben.'));
  const layer=document.createElement('canvas');layer.width=width;layer.height=height;
  const ctx=layer.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);
  const pixels=ctx.getImageData(0,0,width,height);
  const rect=alphaBounds(pixels.data,width,height);
  for(let i=3;i<pixels.data.length;i+=4)pixels.data[i]=pixels.data[i]>=128?255:0;
  layer.width=rect.width;layer.height=rect.height;
  ctx.putImageData(pixels,-rect.left,-rect.top);
  return {width:layer.width,height:layer.height,alpha:layer};
}
export async function checkLettering(dataUrl) {
  const value=normalizeConfig({name:'A',lettering:{text:'A',dataUrl}});
  await customOutline(value.lettering);
}
const MIN_LETTERING_HEIGHT_MM = 1.15;
function drawName(context, text, config, color, mono = false, outline=null) {
  if (!text) return { textHeightMm: null, textBoundsMm: null, textSource:'empty' };
  const fallback=config.fontFamily==='brush' && !outline;
  context.save(); context.font='700 10px '+(fallback?'sans-serif':config.fontFamily);
  const metrics=context.measureText(text);
  const ascent = metrics.actualBoundingBoxAscent || 7.5, descent = metrics.actualBoundingBoxDescent || 0;
  const left = metrics.actualBoundingBoxLeft || 0, right = metrics.actualBoundingBoxRight || metrics.width;
  const inkWidth = outline?.width ?? left+right, inkHeight = outline?.height ?? ascent+descent;
  const zone = profileFor(config).textZone;
  const maxWidth = config.side === 'back' ? 22 : zone.maxWidth;
  const maxHeight = config.side === 'back' ? 6.2 : zone.maxHeight;
  const scale = Math.min(maxWidth / inkWidth, maxHeight / inkHeight), width = inkWidth * scale, height = inkHeight * scale;
  if (!Number.isFinite(scale) || height * config.placement.text.scale < MIN_LETTERING_HEIGHT_MM) { context.restore(); throw new Error(t('„{0}“ wird kleiner als 1,15 mm. Bitte Beschriftung kürzen oder eine schmalere Schrift wählen.',text)); }
  const front=config.side==='front', textFrame=frame(front?zone.centerX:19.75,8.5,width,height,front?-90:0,config.placement.text);
  moveContext(context,textFrame,config.placement.text.scale);
  context.scale(scale, scale);
  context.fillStyle=mono?'#ffffff':color;
  if (outline) {
    context.translate(-inkWidth/2,-inkHeight/2);
    if(outline.alpha){
      const ctx=outline.alpha.getContext('2d');
      ctx.globalCompositeOperation='source-in';ctx.fillStyle=context.fillStyle;ctx.fillRect(0,0,inkWidth,inkHeight);
      context.drawImage(outline.alpha,0,0);
    }else context.fill(new Path2D(outline.path));
  }else {
    context.textAlign = 'left'; context.textBaseline = 'alphabetic';
    const x = (left - right) / 2, y = (ascent - descent) / 2;
    context.lineJoin = 'round'; context.lineWidth = 0.13 / scale;
    if (!mono && config.mode !== 'laser') { context.strokeStyle = '#120d23'; context.strokeText(text, x, y); }
    context.fillText(text, x, y);
  }
  context.restore();
  return { fallback, textSource:outline?.alpha?'single-label-alpha':outline?'original-brush':fallback?'fallback-sans-serif':'browser-system-font',
    textHeightMm:textFrame.height,textBoundsMm:bounds(textFrame),textFrame };
}
function moveContext(ctx,box,scale){
  ctx.translate(box.cx,box.cy);ctx.rotate(box.angle*Math.PI/180);ctx.scale(scale,scale);
}
const maskCache=new Map();
function cachedMask(config,width,height){
  const key=[config.side,config.geometryProfile,config.model,width,height].join('/');
  if(!maskCache.has(key))maskCache.set(key,coverageMask(config,width,height));
  return maskCache.get(key);
}
async function drawMark(ctx,config,color){
  if(!config.mark)return null;
  const pos=config.placement.mark;
  let img,w=8,h=4.8;
  if(config.mark.styleId){
    const {catalog}=await loadAssets();
    const symbol=catalog.find(item=>item.id===config.mark.styleId)?.emblem;
    if(!symbol)throw new Error(t('Der ausgewählte Designstil ist nicht im Katalog.'));
    img=await svgImage('<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -2.4 8 4.8" width="1200" height="720"><g color="'+xml(color)+'" fill="'+xml(color)+'">'+symbol+'</g></svg>');
  }else{
    img=await imageFromUrl(config.mark.dataUrl);
    const iw=img.naturalWidth,ih=img.naturalHeight;
    if(!iw||!ih||iw*ih>1_048_576)throw new Error(t('Ungültige Ebenen- oder Bildangaben.'));
    const scale=Math.min(w/iw,h/ih);w=iw*scale;h=ih*scale;
  }
  const box=frame(4.45,14.05,w,h,0,pos);
  ctx.save();moveContext(ctx,box,pos.scale);ctx.drawImage(img,-w/2,-h/2,w,h);ctx.restore();
  return box;
}
async function renderLayers(config, label, style, draft=false) {
  if (document.fonts?.ready) await document.fonts.ready;
  const color = canvas(draft), context = mmContext(color), mask = cachedMask(config,color.width,color.height);
  const artFrame=frame(16,8.5,32,17,0,config.placement.art);
  context.save();
  if(changed(config.placement.art)){
    context.fillStyle=config.mode==='laser'?'#ffffff':style.background || '#211825';
    context.fillRect(0,0,32,17);
    moveContext(context,artFrame,config.placement.art.scale);context.translate(-16,-8.5);
  }
  const native=config.mode==='laser' && style.laserBody && !config.artDataUrl;
  if (style.plate && !config.artDataUrl) {
    const image=await imageFromUrl(style.plateData||new URL('../assets/plates/'+style.plate+'.jpg',import.meta.url).href);
    context.drawImage(image,0,0,32,17);
  } else if (config.artDataUrl) {
    const image = await imageFromUrl(config.artDataUrl);
    if (!image.naturalWidth || image.naturalWidth * image.naturalHeight > 40_000_000) throw new Error(t('Das Bild ist leer oder größer als 40 Megapixel.'));
    context.fillStyle = config.mode==='laser' && style.ink ? '#ffffff' : '#151020'; context.fillRect(0, 0, 32, 17);
    const scale = Math.max(32 / image.naturalWidth, 17 / image.naturalHeight) * config.artFit.zoom;
    const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
    const x = (32 - width) / 2 + config.artFit.offsetX * (width - 32) / 2;
    const y = (17 - height) / 2 + config.artFit.offsetY * (height - 17) / 2;
    context.drawImage(image, x, y, width, height);
  } else {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1512" height="803" viewBox="0 0 32 17"><defs>${style.defs}</defs>${native?style.laserBody:style.body}</svg>`;
    context.drawImage(await svgImage(svg), 0, 0, 32, 17);
  }
  context.restore();
  const outline=await customOutline(config.lettering) || (config.fontFamily==='brush'?brushOutline(label.displayText):null);
  // Native engraving plates always place dark lettering on a clear ground.
  let ink=native?'#000000':config.textColor || style.textColor || '#ffffff';
  const markFrame=await drawMark(context,config,config.mode==='laser'?'#000000':(config.mark?.color||ink));
  if(config.mode==='laser' && config.artDataUrl && style.ink){
    const front=config.side==='front', cx=front?profileFor(config).textZone.centerX:19.75;
    const region=context.getImageData(Math.floor((cx+config.placement.text.x-(front ? .6 : 8))*color.width/32),Math.floor(((front?3:7)+config.placement.text.y)*color.height/17),
      Math.floor((front?1.2:16)*color.width/32),Math.floor((front?11:3)*color.height/17)).data;
    let total=0,n=0;
    for(let i=0;i<region.length;i+=52){total+=.2126*region[i]+.7152*region[i+1]+.0722*region[i+2];n++;}
    ink=total/n>=config.laser.threshold?'#000000':'#ffffff';
  }
  const textInfo=drawName(context,label.displayText,config,ink,false,outline);
  textInfo.frames={art:artFrame,text:textInfo.textFrame||null,mark:markFrame};
  textInfo.clearanceWarnings=['text','mark'].filter(key=>touchesMask(textInfo.frames[key],profileFor(config),config.side==='front'));
  finishMask(color, mask);
  const layers = { color };
  if (config.mode === 'laser') {
    const laser = canvas(draft), source = context.getImageData(0, 0, color.width, color.height);
    const target = laser.getContext('2d');
    target.putImageData(new ImageData(convertLaserPixels(source.data, mask, color.width, color.height, config.laser), color.width, color.height), 0, 0);
    return { layers: { laser }, mask, ...textInfo };
  }
  if(draft)return {layers,mask,...textInfo};
  if (config.layers.white || config.layers.varnish === 'full') {
    const white = canvas(), ctx = mmContext(white); ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, 32, 17); finishMask(white, mask);
    if (config.layers.white) layers.white = white;
    if (config.layers.varnish === 'full') layers.varnish = white;
  }
  if (config.layers.varnish === 'name') {
    const varnish = canvas(); drawName(mmContext(varnish), label.displayText, config, '#ffffff', true, outline); finishMask(varnish, mask); layers.varnish = varnish;
  }
  return { layers, mask, ...textInfo };
}

function svgFromPng(dataUrl, title, mode, layer) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="32mm" height="17mm" viewBox="0 0 32 17"><title>${xml(title)}</title><desc>${xml(`${mode}; ${layer}; raster-backed SVG, 1512 x 803 pixels at 1200 dpi; fixed project print contour. Functional exclusions ${mode === 'laser' ? 'white (no engraving)' : 'transparent'}.`)}</desc><image x="0" y="0" width="32" height="17" preserveAspectRatio="none" href="${dataUrl}"/></svg>`;
}
async function prepared(input) {
  const config = normalizeConfig(input), { catalog, geometry } = await loadAssets();
  const style = catalog.find(item => item.id === config.styleId);
  if (!style) throw new Error(t('Der ausgewählte Designstil ist nicht im Katalog.'));
  if(config.mode==='laser' && style.ink && !config.artDataUrl && !config.mark?.dataUrl)config.laser={invert:config.laser.invert,dither:'threshold',threshold:128};
  return { config, style, geometry, labels: expandLabels(config), ...fitStatus(config) };
}

export async function renderPreview(input, { draft=false }={}) {
  const preparedJob = await prepared(input), { config, style, labels } = preparedJob;
  const rendered = await renderLayers(config, labels[0], style, draft), layer = config.mode === 'laser' ? 'laser' : 'color';
  const dataUrl = rendered.layers[layer].toDataURL('image/png');
  // A separate placement proof makes the empty ring and sensor visible on
  // screen. The production raster above retains solid white for these areas.
  const placementUrl=config.mode==='laser'?finishMask(rendered.layers[layer],rendered.mask).toDataURL('image/png'):dataUrl;
  const warnings=rendered.clearanceWarnings.map(key=>key==='text'
    ?t('Die Schrift könnte am Rand oder an einer Aussparung abgeschnitten werden.')
    :t('Das Symbol könnte am Rand oder an einer Aussparung abgeschnitten werden.'));
  if(config.fontFamily==='brush' && !config.lettering && labels.some(l=>l.displayText && !brushSupports(l.displayText)))warnings.push(t('Atelier Pinsel deckt einzelne Zeichen dieser Serie nicht ab. Die betreffenden Namen erscheinen vollständig in der lokalen Standardschrift.'));
  if(config.mode==='laser'&&!style.ink&&!config.artDataUrl)warnings.push(t('Übernommenes Motiv aus einem älteren Projekt. Wähle im Archiv eine Zeichnung für die Gravur.'));
  return {
    minimumNamePercent: rendered.textHeightMm
      ? Math.max(25, Math.ceil(100 * MIN_LETTERING_HEIGHT_MM * config.placement.text.scale / rendered.textHeightMm))
      : 25,
    frames:rendered.frames,placementUrl,dataUrl, svg: svgFromPng(dataUrl, labels[0].displayText, config.mode, layer), label: labels[0].displayText,
    labels, productionAllowed: !draft && preparedJob.productionAllowed, requirements: preparedJob.requirements,
    physical: { widthMm: 32, heightMm: 17 }, textHeightMm: rendered.textHeightMm, textBoundsMm: rendered.textBoundsMm,
    warnings,
  };
}

export async function exportJob(input, format = 'zip', selectedLayer = null) {
  const sticker=['sticker-svg','sticker-zip'].includes(format);
  if(sticker)format=format.slice(8);
  if (!['png', 'svg', 'zip'].includes(format)) throw new Error(t('Exportformat muss PNG, SVG oder ZIP sein.'));
  const { config, style, labels, productionAllowed, requirements } = await prepared(input);
  if(sticker){
    if(config.mode!=='uv')throw new Error(t('Sticker benötigen den UV-Modus.'));
    config.layers={white:false,varnish:'none'};
  }
  if (!productionAllowed) throw new Error(requirements.join(' '));
  if (format !== 'zip' && labels.length !== 1) throw new Error(t('Für mehrere Namen oder Nummern bitte ZIP exportieren.'));
  const files = [], entries = [], seenNames = new Set();
  let single;
  for (const label of labels) {
    const rendered = await renderLayers(config, label, style);
    let stem = `${safeFilename(label.displayText)}_${safeFilename(config.styleId)}_${config.model}_${config.side}_${config.geometryProfile}_${config.mode}_32x17mm`;
    if(sticker)stem+='_sticker';
    const originalStem = stem;
    for (let n = 2; seenNames.has(stem.normalize('NFC').toLowerCase()); n++) stem = `${originalStem}_${n}`;
    seenNames.add(stem.normalize('NFC').toLowerCase());
    const outputLayers = [];
    const wantedLayer = selectedLayer || (config.mode === 'laser' ? 'laser' : 'color');
    if (format !== 'zip' && !rendered.layers[wantedLayer]) throw new Error(t('Die angeforderte Druckebene ist nicht aktiviert.'));
    for (const [layer, target] of Object.entries(rendered.layers)) {
      if (format !== 'zip' && layer !== wantedLayer) continue;
      const png = withPngDpi(dataUrlBytes(target.toDataURL('image/png')));
      const svg = sticker?stickerSvg(profileFor(config),config.side==='front','data:image/png;base64,'+bytesBase64(png)):svgFromPng(`data:image/png;base64,${bytesBase64(png)}`, label.displayText, config.mode, layer);
      const pngName = `${stem}_${layer}.png`, svgName = `${stem}_${layer}.svg`;
      files.push({ name: pngName, data: png }, { name: svgName, data: svg });
      outputLayers.push({ layer, png: pngName, svg: svgName });
      if (format !== 'zip') single = { blob: new Blob([format === 'png' ? png : svg], { type: format === 'png' ? 'image/png' : 'image/svg+xml' }), filename: format === 'png' ? pngName : svgName };
    }
    entries.push({ ...label, clearanceWarnings:rendered.clearanceWarnings, textSource:rendered.textSource, textHeightMm: rendered.textHeightMm, textBoundsMm: rendered.textBoundsMm, files: outputLayers });
  }
  const manifest = {
    schemaVersion: 1, generator: 'keytatou-browser', mode: config.mode,
    styleId: config.styleId, model: config.model, side: config.side, geometryProfile: config.geometryProfile,
    dimensionsMm: [32, 17], dimensionsPx: [1512, 803], densityDpi: 1200,
    geometry: profileFor(config), confirmation: { front: config.side === 'front' && config.frontConfirmed,
      body: config.side === 'back' ? (config.geometryProfile === 'original-v1' ? 'legacy-layout' : config.geometryConfirmed) : config.frontConfirmed },
    placement:config.placement,mark:config.mark?.styleId||(config.mark?'user-provided-raster':null),
    svgType: sticker?'raster-print-vector-cut':'raster-backed', text: { source: config.lettering?'single-label-alpha':config.fontFamily==='brush'?'original-brush-with-system-fallback':'browser-canvas-local-font', fontFamily: config.fontFamily },
    layers: config.mode === 'laser' ? { laser: 'Black engraves; white does not engrave. All protected regions are white, including when inverted.' }
      : { color: 'Visible UV artwork with transparent exclusions.', white: 'Optional white-underbase coverage mask.', varnish: 'Optional name/full varnish coverage mask.' },
    laser: config.mode === 'laser' ? config.laser : null, numbering: config.numbering,
    artSource: config.artDataUrl ? 'user-provided-raster' : style.plate?'generated-illustration':style.ink?'hand-drawn-silhouette':'original-procedural-style',
    notes: ['Print/import at 32 x 17 mm; do not resize to the complete key dimensions.', 'Profiles are project clearances, not manufacturer-certified dielines.',
      'Confirm actual fit and align each placed key. Browser exports use the locally rendered font visible in the preview.',
      'SVG contains the same raster image as PNG. Use the CLI for vector outlined lettering.'], entries,
  };
  if(sticker){
    files.push({name:'cut.svg',data:stickerSvg(profileFor(config),config.side==='front')});
    manifest.layers={Print:'Print PNG at 32 × 17 mm. No bleed.',Cut:'Closed vector paths. Disable Cut when printing. Verify scale and alignment on a sample.'};
    if(format==='zip')manifest.cut='cut.svg';
    manifest.notes.pop();
  }
  if (format !== 'zip') return { ...single, manifest };
  files.push({ name: 'manifest.json', data: JSON.stringify(manifest, null, 2) + '\n' });
  return { blob: await makeZip(files), filename: `YubiKey_${sticker?'sticker_':''}${safeFilename(config.styleId)}_${config.mode}_${labels.length}_32x17mm.zip`, manifest };
}

export async function exportCalibration(input, format = 'svg') {
  const config = normalizeConfig(input); await loadAssets();
  const profile = profileFor(config);
  const circle = (shape, color) => `<circle cx="${shape.x}" cy="${shape.y}" r="${shape.radius}" fill="none" stroke="${color}" stroke-width="0.08"/>`;
  const extra = config.side === 'front' ? circle(profile.contact, '#fa2488') + profile.extraExclusions.map(shape => `<rect x="${shape.x}" y="${shape.y}" width="${shape.width}" height="${shape.height}" rx="${shape.cornerRadius}" fill="none" stroke="#ff9d1c" stroke-width="0.08"/>`).join('') : '';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="32mm" height="17mm" viewBox="0 0 32 17"><title>Passschablone — NICHT DRUCKEN</title><desc>32 x 17 mm. Nur zur Ausrichtung. Kein Motivdruck.</desc><rect x="0.04" y="0.04" width="31.92" height="16.92" rx="0.96" fill="none" stroke="#32c666" stroke-width="0.08"/>${circle(profile.hole, '#15c6ed')}${extra}</svg>`;
  const stem = `${safeFilename(t('Passschablone'))}_${config.model}_${config.side}_${config.geometryProfile}_32x17mm_${t('NICHT DRUCKEN').replaceAll(' ','_')}`;
  if (format === 'svg') return { blob: new Blob([svg], { type: 'image/svg+xml' }), filename: `${stem}.svg`, productionAllowed: false };
  if (format !== 'png') throw new Error(t('Passschablonen können als SVG oder PNG exportiert werden.'));
  const target = canvas(), context = target.getContext('2d');
  context.drawImage(await svgImage(svg.replace('width="32mm" height="17mm"', 'width="1512" height="803"')), 0, 0);
  return { blob: new Blob([withPngDpi(dataUrlBytes(target.toDataURL('image/png')))], { type: 'image/png' }), filename: `${stem}.png`, productionAllowed: false };
}

export function serializeProject(input) {
  const config = normalizeConfig(input);
  // A design file does not establish that a newly placed physical key fits.
  config.frontConfirmed = false; config.geometryConfirmed = false;
  return JSON.stringify({ projectType: 'yubikey-designer', schemaVersion: 1, config }, null, 2) + '\n';
}
export function parseProject(text) {
  if (typeof text !== 'string' || text.length > MAX_IMAGE_CHARS + 8_500_000) throw new Error(t('Die Projektdatei ist zu groß.'));
  let project;
  try { project = JSON.parse(text); } catch { throw new Error(t('Die Datei enthält kein gültiges JSON-Projekt.')); }
  if (!plainObject(project) || project.projectType !== 'yubikey-designer' || project.schemaVersion !== 1 || !plainObject(project.config)) throw new Error(t('Unbekanntes Projektformat.'));
  const config = normalizeConfig(project.config); config.frontConfirmed = false; config.geometryConfirmed = false;
  return config;
}

// Callable from the browser console and UI integration tests, without a test
// framework or automated browser launched through a shell.
export async function runBrowserSelfTest() {
  const { catalog } = await loadAssets();
  const config = normalizeConfig({ name: 'Mira', number: 2, styleId: catalog[0].id,
    model: 'bio', side: 'front', geometryProfile: 'scan-v2', frontConfirmed: true, layers: { white: true, varnish: 'name' } });
  const label = expandLabels(config)[0], rendered = await renderLayers(config, label, catalog[0]);
  const assert = (condition, message) => { if (!condition) throw new Error(message); };
  const coordinates = [[4, 8.5], [17.8, 8.5], [28.2, 8.5], [30, 8.5]];
  for (const [layer, target] of Object.entries(rendered.layers)) {
    const pixels = target.getContext('2d').getImageData(0, 0, target.width, target.height).data;
    for (const [x, y] of coordinates) assert(pixels[(Math.floor(y / 17 * target.height) * target.width + Math.floor(x / 32 * target.width)) * 4 + 3] === 0, `Ink in ${layer} protected region.`);
  }
  assert(rendered.textBoundsMm.x >= 7.45 - 1e-6 && rendered.textBoundsMm.x + rendered.textBoundsMm.width <= 9.35 + 1e-6, 'Bio label leaves its safe strip.');
  for (const invert of [false, true]) {
    const laser = await renderLayers({ ...config, mode: 'laser', laser: { ...config.laser, invert, dither: 'floyd-steinberg' } }, label, catalog[0]);
    const pixels = laser.layers.laser.getContext('2d').getImageData(0, 0, 1512, 803).data;
    for (let i = 0; i < laser.mask.length; i++) {
      assert(pixels[i * 4] === 0 || pixels[i * 4] === 255, 'Laser output is not binary.');
      assert(pixels[i * 4] === pixels[i * 4 + 1] && pixels[i * 4] === pixels[i * 4 + 2] && pixels[i * 4 + 3] === 255, 'Laser color/alpha error.');
      if (!laser.mask[i]) assert(pixels[i * 4] === 255, 'Laser engraved a protected pixel.');
    }
  }
  const preview = await renderPreview(config), exported = await exportJob(config, 'png');
  const previewBytes = withPngDpi(dataUrlBytes(preview.dataUrl));
  const exportedBytes = new Uint8Array(await exported.blob.arrayBuffer());
  assert(previewBytes.length === exportedBytes.length && previewBytes.every((b,i) => b === exportedBytes[i]), 'Preview and exported PNG bytes differ: ' + previewBytes.length + ', ' + exportedBytes.length);
  const exportedImage = await imageFromUrl(`data:image/png;base64,${bytesBase64(new Uint8Array(await exported.blob.arrayBuffer()))}`);
  const target = canvas(); target.getContext('2d', {willReadFrequently:true}).drawImage(exportedImage, 0, 0);
  const exportedPixels = target.getContext('2d').getImageData(0, 0, 1512, 803).data;
  const previewImage = await imageFromUrl(preview.dataUrl); target.getContext('2d').clearRect(0, 0, 1512, 803); target.getContext('2d').drawImage(previewImage, 0, 0);
  const previewPixels = target.getContext('2d').getImageData(0, 0, 1512, 803).data;
  assert(exportedPixels.every((value, i) => value === previewPixels[i]), 'Preview and exported pixels differ.');
  return { passed: true, label: label.displayText, styles: catalog.length, checks: ['Bio color/white/varnish exclusions', 'Bio name bounds', 'binary laser and inverted exclusions', 'preview/export pixel identity'] };
}
