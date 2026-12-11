import { t, currentLanguage } from './i18n.js';
import { identity, cutPaths, stickerSvg } from './composition.js';
import { profileFor, renderPreview } from './render-core.js';

const $=id=>document.getElementById(id);
const targets=()=>document.querySelectorAll('button[data-target]');
const fields=['x','y','scale','rotation'];
const clamp=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
const offset=(n,limit)=>clamp(Math.round(n*10)/10,-limit,limit);
async function raster(file,size){
  if(file.size>20_000_000)throw Error(t('Bitte ein Bild mit höchstens 20 MB auswählen.'));
  if(!/^image\/(png|jpeg|webp)$/.test(file.type))throw Error(t('Das Motiv muss eine PNG-, JPG- oder WebP-Datei sein.'));
  const url=URL.createObjectURL(file), im=new Image();
  try{
    im.src=url;
    await im.decode().catch(()=>{throw Error(t('Dieses Bild konnte nicht geöffnet werden.'))});
    const w=im.naturalWidth,h=im.naturalHeight;
    if(!w||w*h>40_000_000)throw Error(t('Das Bild ist leer oder größer als 40 Megapixel.'));
    const f=Math.min(1,size/Math.max(w,h)),c=document.createElement('canvas');
    c.width=Math.max(1,Math.round(w*f));c.height=Math.max(1,Math.round(h*f));
    c.getContext('2d').drawImage(im,0,0,c.width,c.height);
    return c;
  }finally{URL.revokeObjectURL(url)}
}

export function workbench({state,ui,edit,schedule,availability,doExport,download,toast}){
  let target='text',drag=null,markVersion=0,selectKey='',group=null;
  let requestedDraft = null;
  let renderingDraft = false;
  const undo=[],redo=[],pos=()=>state.placement[target];
  const snap=()=>({placement:structuredClone(state.placement),mark:state.mark,target});
  const remember=before=>{undo.push(before);if(undo.length>24)undo.shift();redo.length=0;};
  function change(fn,key=null){
    if(!key||group!==key)remember(snap());group=key;
    fn();edit();sync(key);schedule();
  }
  function step(back){
    finish();group=null;
    const [from,to]=back?[undo,redo]:[redo,undo];
    if(!from.length)return;
    to.push(snap());const prev=from.pop();target=prev.target;
    state.placement=prev.placement;state.mark=prev.mark;edit();sync();schedule();
  }
  function reset(){
    finish();markVersion++;group=null;undo.length=0;redo.length=0;
  }
  function syncNameControls(proof) {
    const {x, y, scale} = state.placement.text;
    const percent = Math.round(scale * 100);
    const hasName = state.numbering.enabled || state.names.some(name => name.trim());
    const slider = $('name-scale');
    slider.min = Math.min(percent, proof?.minimumNamePercent ?? 25);
    slider.value = percent;
    slider.setAttribute('aria-valuetext', percent + ' %');
    $('name-scale-value').value = percent + ' %';
    slider.disabled = !ui.ready || !hasName;
    $('move-name').disabled = slider.disabled;
    $('center-name').disabled = slider.disabled || (x === 0 && y === 0);
  }
  function drawFrame(proof) {
    syncNameControls(proof);
    const box = proof?.frames?.[target];
    const direct = $('arrangement').hidden;
    const surface = $('drag-surface');
    surface.classList.toggle('direct-name', direct);
    surface.classList.toggle('dragging', Boolean(drag));
    surface.setAttribute('aria-label', direct ? t('Name verschieben') : t('Ebene verschieben'));
    $('arr-handle').title = direct ? t('Schriftgröße ändern') : t('Drehen und skalieren');
    surface.hidden = !box;
    const node = $('drag-frame');
    node.hidden = !box;
    if (!box) return;
    Object.assign(node.style, {
      left: (100 * box.cx / 32) + '%', top: (100 * box.cy / 17) + '%',
      width: (100 * box.width / 32) + '%', height: (100 * box.height / 17) + '%',
      transform: 'translate(-50%,-50%) rotate(' + box.angle + 'deg)'
    });
  }
  // Coalesce pointer and slider input. A newer final render invalidates a
  // pending low-resolution preview through the shared revision counter.
  async function draft() {
    requestedDraft = ui.previewRevision;
    if (renderingDraft) return;
    renderingDraft = true;
    try {
      while (requestedDraft !== null) {
        const revision = requestedDraft;
        requestedDraft = null;
        const proof = await renderPreview(state, {draft:true});
        if (revision !== ui.previewRevision) continue;
        const laserFile = state.mode === 'laser' && ui.view === 'hardware';
        $('key-preview').src = laserFile ? proof.dataUrl : proof.placementUrl;
        drawFrame(proof);
      }
    } catch { /* The full preview reports any input errors. */ }
    finally { renderingDraft = false; }
  }
  function finish(cancel=false){
    if(!drag)return;
    const {before,moved,id}=drag;drag=null;
    const node=$('drag-surface');
    if(node.hasPointerCapture(id))node.releasePointerCapture(id);
    if(moved){
      if(cancel)state.placement=before.placement;
      else {remember(before);edit();}
      sync();schedule();
    }
  }
  function sync(except){
    $('open-sticker').hidden=state.mode==='laser';
    const opened=!$('arrangement').hidden,mark=state.mark;
    if (!opened) target = 'text';
    const none = target === 'mark' && !mark;
    $('open-arrange').setAttribute('aria-expanded',String(opened));

    for(const button of targets())button.setAttribute('aria-pressed',String(button.dataset.target===target));
    $('mark-choices').hidden=$('mark-palette').hidden=target!=='mark';
    $('mark-color-field').hidden=target!=='mark'||!mark?.styleId||state.mode==='laser';
    $('mark-color').value=mark?.color||state.textColor||ui.catalog.find(s=>s.id===state.styleId)?.textColor||'#ffffff';
    const signature=[currentLanguage(),ui.catalog.length,!!mark?.dataUrl].join('/');
    const select=$('mark-library');
    if(selectKey!==signature){
      selectKey=signature;
      const chips=document.createDocumentFragment();
      for(const item of ui.catalog.filter(s=>s.emblem)){
        const b=document.createElement('button'),label=t(item.label);
        b.type='button';b.title=label;b.setAttribute('aria-label',label);b.dataset.symbol=item.id;
        const image=document.createElement('img');image.alt='';image.loading='lazy';
        image.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="100" height="60" viewBox="-4 -2.4 8 4.8"><g color="#382531" fill="#382531">'+item.emblem+'</g></svg>');
        b.append(image);chips.append(b);
      }
      $('mark-cards').replaceChildren(chips);
      select.replaceChildren(new Option(t('Kein Symbol'),''));
      if(mark?.dataUrl)select.add(new Option(t('Eigenes Symbol'),'private'));
      for(const s of ui.catalog.filter(s=>s.emblem).sort((a,b)=>t(a.label).localeCompare(t(b.label),currentLanguage())))select.add(new Option(t(s.label),s.id));
    }
    for(const [i,b] of Array.from($('mark-cards').children).entries()){
      const active=b.dataset.symbol===mark?.styleId;
      b.setAttribute('aria-pressed',String(active));b.tabIndex=active||(!mark?.styleId&&i===0)?0:-1;
    }
    select.value=mark?.styleId||(mark?'private':'');
    for(const k of fields){
      const node=$('place-'+k);
      if(k!==except)node.value=+(pos()[k]*(k==='scale'?100:1)).toFixed(4);
      node.disabled=none;
    }
    $('place-reset').disabled=none;
    $('arr-undo').disabled=!undo.length;$('arr-redo').disabled=!redo.length;
    if (drag) syncNameControls(ui.preview);
    else drawFrame(ui.preview);
  }
  function bind(){
    const node=$('drag-surface');
    const size = $('name-scale');
    size.oninput = () => {
      target = 'text';
      change(() => { state.placement.text.scale = size.valueAsNumber / 100; }, 'name-scale');
      draft();
    };
    size.onchange = size.onblur = () => { group = null; };
    $('move-name').onclick = () => {
      finish();
      group = null;
      target = 'text';
      $('arrangement').hidden = false;
      sync();
      $('key-wrap').scrollIntoView({block:'center', inline:'nearest'});
      node.focus({preventScroll:true});
    };
    $('center-name').onclick = () => {
      finish();
      target = 'text';
      change(() => {
        state.placement.text.x = 0;
        state.placement.text.y = 0;
      });
    };
    $('open-arrange').onclick=()=>{finish();$('arrangement').hidden=!$('arrangement').hidden;sync()};
    for(const b of targets())b.onclick=()=>{finish();group=null;target=b.dataset.target;sync()};
    for(const k of fields){
      const field=$('place-'+k);
      field.oninput=()=>{
        const n=field.valueAsNumber;
        if(Number.isFinite(n)&&n>=Number(field.min)&&n<=Number(field.max))change(()=>{pos()[k]=n/(k==='scale'?100:1)},k);
      };
      field.onblur=()=>{group=null;sync()};
    }
    $('mark-color').oninput=e=>change(()=>{state.mark={...state.mark,color:e.target.value}},'color');
    $('mark-color').onchange=()=>{group=null};
    $('mark-cards').onclick=e=>{
      const id=e.target.closest('[data-symbol]')?.dataset.symbol;
      if(id){$('mark-library').value=id;$('mark-library').dispatchEvent(new Event('change'));}
    };
    $('mark-cards').onkeydown=e=>{
      const cards=[...$('mark-cards').children],i=cards.indexOf(e.target);
      const cols=getComputedStyle($('mark-cards')).gridTemplateColumns.split(' ').length;
      const j={Home:0,End:cards.length-1,ArrowLeft:i-1,ArrowRight:i+1,ArrowUp:i-cols,ArrowDown:i+cols}[e.key];
      if(j!==undefined){e.preventDefault();cards[clamp(j,0,cards.length-1)]?.focus();}
    };
    $('mark-library').onchange=e=>{
      markVersion++;const id=e.target.value;
      if(id!=='private')change(()=>{state.mark=id?{styleId:id,...(state.mark?.color?{color:state.mark.color}:{})}:null});
    };
    $('mark-load').onclick=()=>$('mark-file').click();
    $('mark-file').onchange=async e=>{
      const file=e.target.files?.[0];e.target.value='';if(!file)return;
      const v=++markVersion;
      try{
        const image=await raster(file,800),dataUrl=image.toDataURL();
        if(v===markVersion)change(()=>{state.mark={dataUrl}});
      }catch(error){toast(error.message,true)}
    };
    $('arr-undo').onclick=()=>step(true);$('arr-redo').onclick=()=>step(false);
    $('place-reset').onclick=()=>change(()=>{state.placement[target]=identity()});
    node.onpointerdown=e=>{
      if(e.button!==0||drag||!ui.preview||!ui.preview.frames[target])return;
      group=null;node.focus({preventScroll:true});node.setPointerCapture(e.pointerId);
      const rect=node.getBoundingClientRect(),box=ui.preview.frames[target];
      const centre=e.target.id==='arr-handle'?{x:rect.left+rect.width*box.cx/32,y:rect.top+rect.height*box.cy/17}:null;
      drag={before:snap(),id:e.pointerId,x:e.clientX,y:e.clientY,rect,centre,moved:false,
        sizeOnly:centre && $('arrangement').hidden};
    };
    node.onpointermove=e=>{
      if(drag?.id!==e.pointerId)return;
      const start=drag.before.placement[target];
      if(drag.centre){
        const {x:cx,y:cy}=drag.centre,ax=drag.x-cx,ay=drag.y-cy,bx=e.clientX-cx,by=e.clientY-cy;
        if (!drag.sizeOnly) {
          const angle=Math.atan2(ax*by-ay*bx,ax*bx+ay*by)*180/Math.PI;
          pos().rotation=((Math.round(start.rotation+angle)+540)%360)-180;
        }
        if (drag.sizeOnly || !e.shiftKey) {
          const percent = Math.round(100 * start.scale * Math.hypot(bx,by) / Math.max(1,Math.hypot(ax,ay)));
          const minimum = drag.sizeOnly ? Number($('name-scale').min) : 25;
          pos().scale = clamp(percent, minimum, 300) / 100;
        }
      }else{
        const x=offset(start.x+32*(e.clientX-drag.x)/drag.rect.width,32),y=offset(start.y+17*(e.clientY-drag.y)/drag.rect.height,17);
        if(x===pos().x&&y===pos().y)return;
        pos().x=x;pos().y=y;
      }
      if(!drag.moved){drag.moved=true;ui.previewRevision++;clearTimeout(ui.previewTimer);availability(false);}
      sync();draft();
    };
    node.onpointerup=e=>{if(drag?.id===e.pointerId)finish()};
    node.onpointercancel=e=>{if(drag?.id===e.pointerId)finish(true)};
    node.onlostpointercapture=e=>{if(drag?.id===e.pointerId)finish()};
    node.onkeydown=e=>{
      if(e.key==='Escape'&&drag){finish(true);return}
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'){e.preventDefault();step(!e.shiftKey);return;}
      const move={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
      if(!move||drag)return;
      e.preventDefault();const v=e.shiftKey?1:.1;
      change(()=>{pos().x=offset(pos().x+move[0]*v,32);pos().y=offset(pos().y+move[1]*v,17)});
    };
    $('open-sticker').onclick=()=>{
      if(state.mode!=='uv'||!ui.preview)return;
      const p=profileFor(state),front=state.side==='front';
      $('sticker-art').src=ui.preview.dataUrl;
      $('sticker-lines').src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(stickerSvg(p,front,'',.15));
      $('cut-count').textContent=t('{0} Pfade',cutPaths(p,front).length);
      $('sticker-fit').textContent=[...ui.preview.requirements,...ui.preview.warnings,...ui.preview.labels.length>1?[t('Für mehrere Designs das Paket verwenden')]:[]].join(' ');
      $('sticker-dialog').showModal();
    };
    $('close-sticker').onclick=()=>$('sticker-dialog').close();
    $('sticker-dialog').onclose=()=>$('sticker-art').removeAttribute('src');
    for(const id of ['sticker-svg','sticker-zip'])$(id).onclick=()=>doExport(id);
    bindPhoto(state,ui,download);
  }
  return {bind,sync,reset,drawFrame};
}

function bindPhoto(state,ui,download){
  let photo=null,version=0;
  const dlg=$('photo-dialog'),canvas=$('photo-canvas'),design=$('photo-design'),status=$('photo-status');
  const defaults={zoom:100,angle:0,x:0,y:0};
  const reset=()=>{for(const [key,n] of Object.entries(defaults))$('photo-'+key).value=n;$('photo-lines').checked=false;};
  function draw(){
    const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
    g.clearRect(0,0,w,h);
    $('photo-empty').hidden=Boolean(photo);$('photo-fields').hidden=!photo;
    if(!photo)return;
    const val=k=>Number($('photo-'+k).value);
    const scale=Math.min(w/photo.width,h/photo.height)*val('zoom')/100;
    g.save();g.translate(w*(.5+val('x')/100),h*(.5+val('y')/100));g.rotate(val('angle')*Math.PI/180);g.scale(scale,scale);
    g.drawImage(photo,-photo.width/2,-photo.height/2);g.restore();
    if($('photo-lines').checked){
      g.save();g.scale(w/32,h/17);
      for(const [,d] of cutPaths(profileFor(state),state.side==='front')){
        const path=new Path2D(d);
        g.strokeStyle='#301929';g.lineWidth=.26;g.stroke(path);g.strokeStyle='#ffef97';g.lineWidth=.11;g.stroke(path);
      }
      g.restore();
    }
  }
  function clear(){
    version++;photo=null;design.removeAttribute('src');status.textContent='';reset();draw();$('photo-file').value='';
  }
  $('open-photo').onclick=()=>{if(!ui.preview)return;clear();design.src=ui.preview.placementUrl;dlg.showModal()};
  $('close-photo').onclick=()=>dlg.close();dlg.onclose=()=>{if(!dlg.open)clear()};
  window.addEventListener('pagehide',()=>{if(dlg.open)dlg.close();clear()});
  for(const id of ['photo-empty','photo-replace'])$(id).onclick=()=>$('photo-file').click();
  $('photo-file').onchange=async e=>{
    const file=e.target.files?.[0];e.target.value='';if(!file||!dlg.open)return;
    const key=++version;
    try{
      const image=await raster(file,2400);
      if(key===version&&dlg.open){photo=image;reset();draw();status.textContent=''}
    }catch(error){if(key===version)status.textContent=error.message}
  };
  for(const k of [...Object.keys(defaults),'lines'])$('photo-'+k).oninput=draw;
  $('photo-save').onclick=async()=>{
    const key=version;
    if(!dlg.open||!photo)return;
    try{
      await design.decode();
      if(!dlg.open||key!==version)return;
      const out=document.createElement('canvas');out.width=2016;out.height=636;
      const g=out.getContext('2d');g.fillStyle='#31232e';g.fillRect(0,0,2016,636);
      g.font='600 28px system-ui';g.fillStyle='#fff9ee';
      g.fillText('KeyTatou   /   '+t('Entwurf'),32,56);
      g.fillText(t('Dein Foto')+($('photo-lines').checked?'   /   '+t('Kontur'):''),1024,56);
      g.drawImage(design,32,86,960,510);g.drawImage(canvas,1024,86,960,510);
      out.toBlob(blob=>{if(blob&&dlg.open&&key===version)download(blob,'KeyTatou_Comparison.png')});
    }catch{if(key===version)status.textContent=t('Dieses Bild konnte nicht geöffnet werden.')}
  };
}
