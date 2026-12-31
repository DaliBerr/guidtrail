// One local command and the public CI job use the same release gates.
// Do not compare timestamps. Both offline files must match a clean rebuild.
import {spawnSync} from 'node:child_process';
import {readFileSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {join} from 'node:path';
import {isDeepStrictEqual} from 'node:util';
import assert from 'node:assert/strict';

const repo=fileURLToPath(new URL('../',import.meta.url));
const node=process.execPath;
const moon=process.platform==='win32'?'moon.exe':'moon';
function run(name,cmd,args,override={}){
  console.log('\n>> '+name);
  const env={...process.env};
  for(const key of ['GUIDTRAIL_TEST_CLI','GUIDTRAIL_TEST_HTML','GUIDTRAIL_FIELD']) delete env[key];
  const result=spawnSync(cmd,args,{cwd:repo,env:{...env,...override},stdio:'inherit',
    windowsHide:true,timeout:240000});
  if(result.error)throw result.error;
  if(result.status!==0)throw Error(name+' failed (exit '+result.status+').');
}
const products=['docs/cli.mjs','docs/index.html'];
const snapshot=()=>products.map(f=>readFileSync(join(repo,f)));
const expected=snapshot();
run('Formatting',moon,['fmt','--check']);
for(const target of ['js','wasm-gc']){
  run('Check '+target,moon,['check','--target',target,'--deny-warn']);
  run('Test '+target,moon,['test','--target',target]);
}
run('Release build',moon,['build','--release','--target','js']);
run('Assemble offline HTML and CLI',node,['tools/pack.mjs']);
const actual=snapshot();
for(const [i,name] of products.entries()){
  assert.ok(isDeepStrictEqual(expected[i],actual[i]),
    name+' was stale. Rebuild with the documented toolchain and review the diff.');
}
const cliTests=['--test','tests/cli.test.mjs','tests/merge.test.mjs'];
run('CLI against source modules',node,cliTests);
run('CLI against standalone artifact',node,cliTests,{
  GUIDTRAIL_TEST_CLI:join(repo,'docs/cli.mjs'),
});
run('Offline page with simulated files',node,['--test','tests/window.cjs']);
run('Grouping and truncation at 5,000 assets',node,['tests/scale.mjs']);
console.log('\nGuidTrail verification complete. Both single-file builds reproduced byte for byte.');
