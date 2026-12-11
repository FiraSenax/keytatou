import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import policy from '../scripts/site-policy.cjs';

export async function checkExamples(page, url) {
  const samples = policy.files.filter(p => p.startsWith('web/examples/'));
  assert.equal(samples.length, 8);
  const saved = async () => {
    const [f] = await Promise.all([page.waitForEvent('download'), page.locator('#save-project').click()]);
    return JSON.parse(await readFile(await f.path(), 'utf8'));
  };
  const pixel = async () => page.locator('#key-preview').evaluate(async image => {
    await image.decode(); const c = document.createElement('canvas');
    c.width=image.naturalWidth; c.height=image.naturalHeight;
    const ctx=c.getContext('2d');ctx.drawImage(image,0,0);
    const data=ctx.getImageData(0,0,c.width,c.height).data;
    return Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data))).join(',');
  });
  const ready = () => page.locator('#key-preview:not(.updating)').waitFor();
  const open = async q => {
    await page.goto(url+'?lang=en'+q);
    await page.locator('#key-preview').waitFor();
    await page.waitForFunction(()=>!document.body.inert);
  };
  const record=[];
  const watch=req=>{if(req.url().includes('/web/examples/')) record.push(req.url())};
  page.on('request',watch);
  try {
    for (const sample of samples) {
      const id = sample.split('/').pop().slice(0,-5), photo=id==='cosmic-cliffs';
      const bytes = await readFile(new URL('../'+sample, import.meta.url));
      const expected=JSON.parse(bytes);
      await open('&example='+id);
      assert.equal(await page.locator('#example-error').isVisible(),false);
      const result = await saved();
      assert.deepEqual(result.config,expected.config,id);
      assert.deepEqual(result.artworkCredit,expected.artworkCredit);
      assert.equal(await page.locator('#photo-credit').isVisible(),photo);
      assert.equal(await page.locator('#fit-confirmed').isChecked(),false);
      if (photo) {
        assert.equal(await page.locator('#artwork-title').textContent(),'Cosmic Cliffs');
        const viewport = page.viewportSize();
        await page.setViewportSize({width:390,height:844});
        const back=page.getByRole('link',{name:/Design gallery.*frank\.cloud/i});
        assert.ok(await back.isVisible());
        assert.equal(await back.getAttribute('href'),'https://frank.cloud/projects/keytatou#kt-gallery-title');
        await back.click({trial:true});
        assert.ok((await back.boundingBox()).height>=44);
        const ratio=await page.locator('#photo-credit').evaluate(node=>{
          const {color,backgroundColor}=getComputedStyle(node);
          const luminance=rgb=>{
            const parts=rgb.match(/[\d.]+/g).map(Number);
            if(parts.length>3 && parts[3]!==1)throw Error('Use an opaque credit background');
            return parts.slice(0,3).map(c=>c/255).map(c=>c<=.04045?c/12.92:((c+.055)/1.055)**2.4)
              .reduce((n,c,i)=>n+c*[.2126,.7152,.0722][i],0);
          };
          const a=luminance(color),b=luminance(backgroundColor);
          return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);
        });
        assert.ok(ratio>=4.5,'Photo credit should be readable on the proof board');
        await page.setViewportSize(viewport);
        const linked = await pixel();
        await open('');
        await page.locator('#project-file').setInputFiles({name:'preview.json',mimeType:'application/json',buffer:bytes});
        await page.waitForFunction(()=>document.getElementById('artwork-title').textContent==='Cosmic Cliffs');
        await page.waitForFunction(()=>document.getElementById('preview-loading').hidden);
        // Preview updates are debounced. Wait for the imported raster.
        for (let i=0;i<50 && await pixel() !== linked;i++) await new Promise(r=>setTimeout(r,80));
        assert.equal(await pixel(),linked,'The linked project must match manual import');
        await page.locator('#name-input').fill('Test');
        const edited=await saved();
        assert.equal(edited.config.name,'Test');
        assert.deepEqual(edited.artworkCredit,expected.artworkCredit);
        await page.locator('#clear-art').click();
        assert.equal((await saved()).artworkCredit,undefined);
      }
    }
    await open('&example=hibiscus-night');
    const hibiscusPixels = await pixel();
    const centered = (await saved()).config.placement.text;
    const pickHibiscus = async () => {
      await page.locator('[data-style=atelier-hibiskus]').click();
      await page.locator('#name-input').fill('Valerie');
      await ready();
    };
    const photoFile = await readFile(new URL('../web/examples/cosmic-cliffs.json', import.meta.url));
    const photo = JSON.parse(photoFile);
    for (const source of ['link', 'file']) {
      await open(source === 'link' ? '&example=cosmic-cliffs' : '');
      if (source === 'file') {
        await page.locator('#project-file').setInputFiles({name:'gallery.json', mimeType:'application/json', buffer:photoFile});
        await page.waitForFunction(() => document.getElementById('photo-credit').hidden === false);
      }
      await page.locator('#name-input').fill('Valerie');
      assert.deepEqual((await saved()).config.placement.text, photo.config.placement.text);
      await pickHibiscus();
      assert.deepEqual((await saved()).config.placement.text, centered, source);
      assert.equal(await pixel(), hibiscusPixels, 'Valerie should occupy the same space as the original Hibiscus Night lettering');
    }
    // An edited photo project can have its own placement even after reopening it.
    photo.config.placement.text.x = -1;
    await page.locator('#project-file').setInputFiles({
      name:'my-photo.json', mimeType:'application/json', buffer:Buffer.from(JSON.stringify(photo))
    });
    await page.waitForFunction(() => document.getElementById('photo-credit').hidden === false);
    await pickHibiscus();
    assert.deepEqual((await saved()).config.placement.text, {...centered, x:-1, y:photo.config.placement.text.y});
    await open('&example=cosmic-cliffs');
    await page.locator('#name-scale').press('ArrowRight');
    await pickHibiscus();
    assert.deepEqual((await saved()).config.placement.text, {...centered, scale:.85});

    const start=record.length;
    for (const q of ['&example=unknown','&example=..%2Fother','&example=saturn&example=cosmic-cliffs']) {
      await open(q);
      assert.ok(await page.locator('#example-error').isVisible());
    }
    assert.equal(record.length,start,'Unrecognised links must not load any sample');
    await page.route('**/web/examples/saturn.json',r=>r.fulfill({contentType:'application/json',body:'{}'}));
    await open('&example=saturn');
    assert.ok(await page.locator('#example-error').isVisible());
    await page.unroute('**/web/examples/saturn.json');
    await page.goto(url+'?lang=de');
    await page.locator('#key-preview').waitFor();
    console.log('Eight linked examples, linked and imported photo layouts, centered Valerie proof, personal adjustments, attribution and invalid links checked.');
  } finally { page.off('request',watch); }
}
