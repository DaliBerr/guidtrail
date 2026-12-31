// Read-only optional cross-check for the pinned PickAndPlaceProject fixture.
// No Unity code runs. No extracted file, asset content, link or path is saved.
import { readdirSync,readFileSync } from 'node:fs';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { collector,compare,compareMerge } from '../host/shared.mjs';
const root=process.argv[2];
assert.ok(root,'Pass the path to the PickAndPlaceProject folder.');
const c=collector(), reference=new Map(), meta=new Map();
let headers=0, pointers=0, scenes=0;
function visit(dir){
  for(const entry of readdirSync(join(root,dir),{withFileTypes:true})){
    assert.equal(entry.isSymbolicLink(),false);
    const path=dir+'/'+entry.name;
    if(entry.isDirectory()){visit(path);continue;}
    assert.ok(entry.isFile());
    if(!/\.(unity|prefab|asset|mat|meta)$/i.test(path)){
      assert.equal(c.need(path,0),false);
      continue;
    }
    const bytes=readFileSync(join(root,path));
    assert.ok(c.need(path,bytes.length));
    c.add(path,bytes);
    // Intentionally narrower, independent pattern for this one fixture only.
    const raw=bytes.toString('utf8').replace(/^\uFEFF/,'');
    if(path.endsWith('.unity'))scenes++;
    if(path.endsWith('.meta')){
      const g=raw.match(/^guid: ([a-f0-9]{32})\s*$/m)?.[1];
      assert.ok(g);
      assert.ok(!meta.has(g));meta.set(g,path.slice(0,-5));
    }
    headers+=Array.from(raw.matchAll(/^--- !u!\d+ &-?\d+/gm)).length;
    const refs=[];
    for(const found of raw.matchAll(/\{\s*fileID:\s*(-?\d+)(?:,\s*guid:\s*([a-f0-9]{32}),\s*type:\s*-?\d+)?\s*\}/g)){
      if(found[1]==='0'||/^0{32}$/.test(found[2]))continue;
      pointers++;
      refs.push([raw.slice(0,found.index).split('\n').length,found[1],found[2]||'']);
    }
    reference.set(path,refs);
  }
}
visit('Assets');
const baseline=c.finish(), entries=JSON.parse(baseline), report=compare('',baseline);
for(const row of entries){
  if(reference.has(row.path))assert.deepEqual(row.links.map(x=>[x.line,x.file_id,x.guid]),reference.get(row.path),
    'Independent pointer list differs in '+row.path);
  if(row.kind==='meta')assert.equal(meta.get(row.guid)+'.meta',row.path);
}
assert.equal(report.summary.objects,headers);
assert.equal(report.summary.links,pointers);
assert.equal(report.summary.metadata,meta.size);
assert.equal(report.summary.errors+report.summary.warnings,0);
assert.deepEqual(compare(baseline,JSON.stringify(entries.toReversed())),{...report,compared:true});
let targets=0, lost=0, chains=0, outside=0, local=0, inScope=0;
const observed=new Map();
for(const [path,refs] of reference){
  for(const [line,id,g] of refs){
    if(!g){local++;continue;}
    if(!meta.has(g)){outside++;continue;}
    inScope++;
    if(!observed.has(g))observed.set(g,[]);
    observed.get(g).push(JSON.stringify([path,line,id]));
  }
}
assert.equal(outside,report.summary.outside);
assert.equal(inScope,report.summary.in_scope);
// Independent forward traversal per scene, instead of the core's reverse
// traversal per error group. Record the GUIDs each scene uses transitively.
const perScene=[];
for(const name of reference.keys()){
  if(!name.endsWith('.unity'))continue;
  const found=new Set(),pending=[name],visited=new Set();
  while(pending.length){
    const key=pending.pop();
    if(visited.has(key))continue;
    visited.add(key);
    for(const k of [key,key+'.meta']){
      for(const [, ,g] of reference.get(k)||[]){
        if(!g||!meta.has(g))continue;
        found.add(g);pending.push(meta.get(g));
      }
    }
  }
  perScene.push(found);
}
let linkedScenes=0, crossLosses=0, moveFalsePositives=0;
for(const [g,expected] of observed){
  const target=meta.get(g), fake='Assets/Probe/'+target.slice(7);
  const old=entries.find(x=>x.path===target+'.meta');
  assert.equal(old.folder,false);
  const fresh='f'.repeat(32);
  assert.ok(!meta.has(fresh)&&!observed.has(fresh));
  const mutated=JSON.stringify(entries.map(x=>x===old?{...x,guid:fresh}:x));
  const diff=compare(baseline,mutated);
  const missing=diff.findings.filter(e=>e.code==='lost-guid');
  assert.deepEqual(missing.map(e=>JSON.stringify([e.file,e.line,e.file_id])).sort(),expected.sort());
  assert.equal(diff.summary.errors,expected.length);
  assert.equal(diff.summary.group_count,1);
  const reachable=perScene.filter(set=>set.has(g)).length;
  assert.equal(diff.checks[0].scene_count,reachable);
  assert.equal(diff.checks[0].reports,expected.length);
  linkedScenes+=reachable;
  assert.equal(diff.summary.warnings,1);
  assert.ok(missing.every(e=>e.guid===g&&e.previous===target));
  assert.equal(diff.summary.outside,outside);
  lost+=missing.length;chains+=missing.filter(x=>x.via.length).length;
  const relocated=JSON.stringify(entries.map(x=>x.path===target||x===old?
    {...x,path:x.path.replace(target,fake)}:x));
  const move=compare(baseline,relocated);
  assert.equal(move.findings.length,1);
  assert.equal(move.findings[0].code,'moved');
  assert.equal(move.findings[0].previous,target);
  assert.equal(move.summary.in_scope,inScope);
  // Model the moment just before a whole set of pointers was added. This
  // transformation is made only on in-memory facts, never on project files.
  const withoutLinks=entries.map(x=>({...x,links:x.links.filter(y=>y.guid!==g)}));
  const ancestor=JSON.stringify(withoutLinks);
  const change=JSON.stringify(withoutLinks.map(x=>x.path===old.path?{...x,guid:fresh}:x));
  const safe=JSON.stringify(withoutLinks.map(x=>x.path===target||x.path===old.path?
    {...x,path:x.path.replace(target,fake)}:x));
  const preview=compareMerge(ancestor,baseline,change,mutated);
  assert.equal(preview.attribution_complete,true);
  assert.equal(preview.left.errors+preview.right.errors,0);
  assert.equal(preview.cross_count,expected.length);
  assert.equal(preview.omitted+preview.crossings.length,expected.length);
  assert.ok(preview.crossings.every(c=>c.reference_side==='left'&&c.changed_side==='right'&&
    c.target===target&&expected.includes(JSON.stringify([c.issue.file,c.issue.line,c.issue.file_id]))));
  assert.deepEqual(preview.merged,diff);
  crossLosses+=preview.cross_count;
  const preserved=compareMerge(ancestor,baseline,safe,relocated);
  assert.equal(preserved.attribution_complete,true);
  assert.equal(preserved.merged.summary.errors,0);
  assert.equal(preserved.cross_count,0);
  moveFalsePositives+=preserved.cross_count;
  targets++;
}
assert.ok(targets&&lost);
console.log(JSON.stringify({scenes,...c.size(),headers,pointers,local,inScope,outside,targets,lost,chains,
  moves:targets,linkedScenes,crossLosses,moveFalsePositives,
  originalErrors:report.summary.errors,originalWarnings:report.summary.warnings}));
