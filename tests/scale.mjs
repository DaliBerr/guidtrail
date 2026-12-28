// Bounded synthetic load test. One long chain, a missing target, and many
// outside references. No input files or network required.
import {compare,collector} from '../host/shared.mjs';
import assert from 'node:assert/strict';
const size=5000, end=200;
const started=performance.now();
const id=n=>n.toString(16).padStart(32,'0');
const enc=new TextEncoder();
const ref=n=>'{fileID: 1, guid: '+id(n)+', type: 2}';
function build(broken){
  const c=collector();
  function add(name,text){
    const data=enc.encode(text);
    if(c.need(name,data.length))c.add(name,data);
  }
  for(let i=1;i<=size;i++){
    const name='Assets/000'+i+(i===1?'.unity':'.asset');
    const target=i<=end?i+1:end+1;
    add(name,'--- !u!114 &1\nThing:\n  m_Item: '+ref(target)+'\n  m_Other: '+ref(2*size+i)+'\n');
    add(name+'.meta','guid: '+id(broken&&i===end+1?size+1:i));
  }
  return c.finish();
}
const a=build(false),b=build(true),done=performance.now();
const r=compare(a,b);
assert.equal(r.summary.assets,size);
assert.equal(r.summary.metadata,size);
assert.equal(r.summary.links,size*2);
assert.equal(r.summary.outside_groups,size);
assert.equal(r.unknown.length,25);
assert.equal(r.summary.errors,size-end+1);
assert.equal(r.summary.warnings,1);
assert.equal(r.findings.length,2000);
assert.equal(r.summary.omitted,size-end+2-2000);
assert.equal(r.summary.group_count,1);
assert.equal(r.checks[0].reports,size-end+1);
assert.equal(r.checks[0].scene_count,1);
assert.equal(r.findings.filter(e=>e.via.length===8).length,1);
console.log(JSON.stringify({assets:size,eachSnapshotFiles:size*2,links:size*2,errors:r.summary.errors,
  omitted:r.summary.omitted,readBothMs:Math.round(done-started),compareMs:Math.round(performance.now()-done),
  peakRSSMiB:Math.round(process.resourceUsage().maxRSS/1024)}));
