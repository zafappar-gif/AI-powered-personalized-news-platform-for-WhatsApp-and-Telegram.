import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile, stat} from 'node:fs/promises';

test('production pages reference packaged scripts and styles',async()=>{
  for(const page of ['index.html','manchita/index.html']){
    const file=new URL('../dist/'+page,import.meta.url);
    const html=await readFile(file,'utf8');
    for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
      const target=new URL(match[1],file);
      if(target.protocol==='file:') assert.ok(await stat(target));
    }
  }
});
test('the production character bundle has no CDN import',async()=>{
  const html=await readFile('dist/manchita/index.html','utf8');
  assert.doesNotMatch(html,/cdn.jsdelivr.net/);
  assert.match(html,/scene.bundle.js/);
});
