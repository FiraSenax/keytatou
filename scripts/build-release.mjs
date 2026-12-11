// Deterministic, dependency-free downloads. Neither inventory walks the working directory.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import policy from './site-policy.cjs';
import integrity from './site-integrity.cjs';
import {makeZip} from '../web/export-utils.js';

const here=fileURLToPath(import.meta.url);
const root=path.resolve(path.dirname(here),'..');
const names=Object.freeze(['keytatou-offline.html','keytatou.zip']);
const digest=bytes=>createHash('sha256').update(bytes).digest('hex');

// Include the complete skill runtime, 44 illustrations and their provenance.
export const inventory=Object.freeze([
  ...policy.files,
  'docs/deployment.md','README.md','SECURITY.md','CONTRIBUTING.md','.npmrc','SKILL.md','agents/openai.yaml','package.json','package-lock.json','requirements.txt',
  ...['geometry','illustrations','styles','thumbnails'].map(f=>'assets/'+f+'.json'),
  ...['artwork-and-personalization','geometry-and-front','image-tools','local-ai-and-laser',
    'model-profiles','rights-and-provenance','scan-v2','skill-de','skill-en','skill-es','skill-fr',
    'skill-sv','skill-tools','styles','xtool-omni'].map(f=>'references/'+f+'.md'),
  ...['atelier','calibrate_front','imprints','laser','lettering','local_ai','render','style_recipes',
    'styles','test_laser'].map(f=>'scripts/'+f+'.cjs'),
  'scripts/image-brief.mjs','scripts/skill-language.mjs','scripts/studio-project.mjs','scripts/studio-preview.mjs','scripts/text_paths.py',
  'local-ai/server.cjs','local-ai/test_server.cjs',
  'scripts/build-release.mjs',
  ...['build_standalone','build_web','site-integrity','site-policy','verify-live',
    'test_geometry','test_numbering','test_standalone','test_styles'].map(f=>'scripts/'+f+'.cjs'),
  'scripts/test_web_state.mjs',
  'tests/site-integrity.cjs','tests/test_web_core.cjs','tests/check_batch.py',
  ...['atelier','browser-examples','browser-languages','browser-workbench','composition','browser','build-release','image-tools','languages','skill-languages'].map(f=>'tests/'+f+'.mjs')
].sort());

export async function makeSkill(source=root) {
  const files=inventory.map(f=>({name:'keytatou/'+f,data:integrity.readRegular(source,f)}));
  const zip=await makeZip(files);
  assert(zip.size<30_000_000,'Skill exceeds upload limit');
  return Buffer.from(await zip.arrayBuffer());
}
export async function build(dir){
  const offline=path.join(dir,names[0]);
  const skill=await makeSkill();
  fs.mkdirSync(dir,{mode:0o700}); // fresh destination
  fs.writeFileSync(path.join(dir,names[1]),skill,{flag:'wx'});
  execFileSync(process.execPath,[path.join(root,'scripts/build_standalone.cjs'),'--out',offline]);
  const sums=names.map(f=>digest(fs.readFileSync(path.join(dir,f)))+'  '+f+'\n').join('');
  fs.writeFileSync(path.join(dir,'SHA256SUMS'),sums,{flag:'wx'});
  return sums;
}
if(process.argv[1] && path.resolve(process.argv[1])===here){
  assert(process.argv[2] && process.argv.length===3,'Usage: node scripts/build-release.mjs NEW_DIRECTORY');
  process.stdout.write(await build(path.resolve(process.argv[2])));
}
