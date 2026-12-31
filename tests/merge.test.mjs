import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {dirname,join,resolve} from 'node:path';
import {mkdtempSync,mkdirSync,readFileSync,readdirSync,renameSync,rmSync,writeFileSync} from 'node:fs';

const repo=fileURLToPath(new URL('../',import.meta.url));
const root=join(repo,'.test');
const entry=process.env.GUIDTRAIL_TEST_CLI||join(repo,'host','cli.mjs');
mkdirSync(root,{recursive:true});
const tmp=mkdtempSync(join(root,'branches-'));
const scratch=join(tmp,'Scratch space');
mkdirSync(scratch);
after(()=>{
  assert.equal(dirname(resolve(tmp)),resolve(root));
  rmSync(tmp,{recursive:true,force:true,maxRetries:3});
});
const env={...process.env,TMP:scratch,TEMP:scratch,TMPDIR:scratch};
for(const key of Object.keys(env))if(/^GIT_/i.test(key))delete env[key];
Object.assign(env,{GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'',GIT_ATTR_NOSYSTEM:'1'});
function git(cwd,...args){
  const r=spawnSync('git',['-c','user.name=GuidTrail Tests','-c','user.email=test@example.invalid',
    '-c','core.autocrlf=false','-c','commit.gpgsign=false','-c','core.hooksPath=nonexistent-hooks',...args],
    {cwd,env,encoding:'utf8',timeout:15000,windowsHide:true});
  assert.equal(r.status,0,r.stderr);
  return r.stdout.trim();
}
function cli(args,status=0,json=true){
  const result=spawnSync(process.execPath,[entry,...(json?['--json']:[]),...args],
    {cwd:tmp,env,encoding:'utf8',timeout:35000,windowsHide:true});
  assert.equal(result.status,status,result.stderr||result.stdout.slice(0,320));
  const body=status===2?result.stderr:result.stdout;
  assert.equal(result[status===2?'stdout':'stderr'],'');
  assert.equal(body.includes(tmp),false);
  assert.deepEqual(readdirSync(scratch).filter(s=>s.startsWith('guidtrail-merge-')),[]);
  return json?JSON.parse(body):body;
}
const oldID='a'.repeat(32), freshID='d'.repeat(32);
const meta=id=>'fileFormatVersion: 2\nguid: '+id+'\n';
const yaml=(owner,body)=>'%YAML 1.1\n--- !u!114 &'+owner+'\nUnit:\n  '+body+'\n';
const link=(id,no='2800000')=>'ref: {fileID: '+no+', guid: '+id+', type: 3}';
const put=(p,body)=>{mkdirSync(dirname(p),{recursive:true});writeFileSync(p,body);};
function commit(path,label){
  git(path,'add','-A');
  git(path,'commit','-qm',label);
  return git(path,'rev-parse','HEAD');
}
function branches({sub='',start=()=>{},left,right}){
  const cwd=mkdtempSync(join(tmp,'repo-')),project=join(cwd,sub),a=join(project,'Assets');
  const g=(...args)=>git(cwd,...args);
  g('init','--template=','-q','-b','base');
  put(join(a,'Sea.png'),Buffer.from([1,0,9]));
  put(join(a,'Sea.png.meta'),meta(oldID));
  start(a); const b=commit(cwd,'base assets');
  g('switch','-q','-c','left');left(a);const l=commit(cwd,'left edits');
  g('switch','-q','-c','right','base');right(a);const r=commit(cwd,'right edits');
  return {cwd,g,project,a,b,l,r};
}
function addScene(a){
  put(join(a,'雨 港.unity'),yaml('6',link(oldID)));
  put(join(a,'雨 港.unity.meta'),meta('b'.repeat(32)));
}
function replace(a){put(join(a,'Sea.png.meta'),meta(freshID));}
function state(p){
  return {
    refs:p.g('show-ref','--head'),
    branch:p.g('symbolic-ref','HEAD'),
    objects:p.g('count-objects','-v'),
    index:readFileSync(join(p.cwd,'.git','index')),
    files:readdirSync(p.a).sort().map(f=>[f,readFileSync(join(p.a,f))]),
  };
}
test('example is self-contained and distinguishes parent counts from a cross-branch loss',()=>{
  const ex=cli(['--example','merge'],1);
  assert.equal(ex.schema,'guidtrail/merge-v1');
  assert.equal(ex.left.errors+ex.right.errors,0);
  assert.equal(ex.merged.summary.errors,1);
  assert.equal(ex.crossings[0].issue.via[1].file,'Assets/Port.unity');
  assert.equal(ex.cross_count,1);
  assert.equal(ex.git,undefined);
  assert.match(cli(['--example','merge'],1,false),/left added Assets\/Art\/Wake.mat:5/);
});
test('clean parents, new loss: match a real merge, preserve staged and unstaged files, refs, index and objects',()=>{
  const p=branches({sub:'地图 [1]/Unity',left:addScene,right:replace});
  put(join(p.a,'Sea.png.meta'),meta('e'.repeat(32)));
  p.g('add','-A');
  put(join(p.a,'Sea.png.meta'),meta(oldID));
  put(join(p.a,'Untracked.unity'),'unrelated');
  const original=state(p);
  const r=cli(['--merge','left','right',p.a],1);
  assert.deepEqual(state(p),original);
  assert.deepEqual([r.git.base,r.git.left,r.git.right],[p.b,p.l,p.r]);
  assert.equal(r.left.errors+r.right.errors,0);
  assert.equal(r.cross_count,1);
  assert.equal(r.crossings[0].reference_side,'left');
  assert.equal(r.crossings[0].issue.file,'Assets/雨 港.unity');
  assert.equal(r.crossings[0].issue.line,4);
  const swapped=cli(['--merge',p.r,p.l,p.project],1);
  assert.equal(swapped.crossings[0].reference_side,'right');
  assert.equal(swapped.git.tree,r.git.tree);
  assert.deepEqual(state(p),original);
  // Only here, in a disposable test fixture, perform a real Git merge.
  p.g('restore','--source=HEAD','--staged','--worktree','.');
  rmSync(join(p.a,'Untracked.unity'));
  p.g('switch','-q','left');
  p.g('merge','--no-edit','--no-ff','right');
  assert.equal(r.git.tree,p.g('rev-parse','HEAD^{tree}'));
  assert.deepEqual(r.merged,cli(['--base','base',p.project],1));
});
test('a rename carrying the sidecar stays valid, even with a literal pathspec and a Unicode ref',()=>{
  const p=branches({left:addScene,right:a=>{
    for(const s of ['','.meta'])renameSync(join(a,'Sea.png'+s),join(a,'Bay.png'+s));
  }});
  p.g('branch','feature/潮汐','left');
  const r=cli(['--strict','--merge','feature/潮汐','right',p.project]);
  assert.equal(r.cross_count,0);
  assert.equal(r.merged.summary.in_scope,1);
  assert.equal(r.merged.findings[0].code,'moved');
  assert.equal(r.attribution_complete,true);
});
test('an inherited break after a line shift remains a failure without cross-branch blame',()=>{
  const p=branches({start:addScene,left:a=>put(join(a,'雨 港.unity'),yaml('6','name: New\n  '+link(oldID))),right:replace});
  const r=cli(['--merge','left','right',p.project],1);
  assert.equal(r.right.errors,1);assert.equal(r.cross_count,0);
  assert.equal(r.merged.summary.errors,1);assert.equal(r.merged.findings[0].line,5);
});
test('a real object removal with a 64-bit identifier can break a new scene',()=>{
  const n='9223372036854775806';
  const p=branches({
    start:a=>{
      put(join(a,'Wheel.asset'),yaml('9','alive: 1')+yaml(n,'old: 1'));
      put(join(a,'Wheel.asset.meta'),meta('c'.repeat(32)));
    },
    left:a=>put(join(a,'Wheel.asset'),yaml('9','alive: 1')),
    right:a=>{
      put(join(a,'Pit.unity'),yaml('9',link('c'.repeat(32),n)));
      put(join(a,'Pit.unity.meta'),meta('e'.repeat(32)));
    }
  });
  const r=cli(['--merge','left','right',p.project],1);
  assert.equal(r.cross_count,1);
  const c=r.crossings[0];
  assert.equal(c.issue.code,'lost-object');
  assert.equal(c.issue.file_id,n);assert.equal(c.changed_side,'left');
});
test('a textual conflict stops the scan without touching the actual branch or its object store',()=>{
  const p=branches({left:a=>put(join(a,'Sea.png.meta'),meta('f'.repeat(32))),right:replace});
  const old=state(p);
  assert.deepEqual(cli(['--merge','left','right',p.project],2),{failure:'merge-conflict'});
  assert.deepEqual(state(p),old);
});
test('invalid inputs, shallow history, unrelated branches and multiple best bases fail explicitly',()=>{
  const p=branches({left:addScene,right:replace});
  for(const [args,msg] of [
    [['--merge','left','missing'],'invalid-ref'],[['--merge','--help','right'],'invalid-ref'],
    [['--staged','--merge','left','right'],'usage'],[['--merge','left','right','--base','HEAD'],'usage'],
    [['--merge','left','right','--merge','left','right'],'usage'],
  ])assert.deepEqual(cli([...args,p.project],2),{failure:msg});
  const tree=p.g('rev-parse','base^{tree}');
  const orphan=p.g('commit-tree',tree,'-m','unrelated');
  assert.equal(cli(['--merge','left',orphan,p.project],2).failure,'unrelated-history');
  const a=p.g('commit-tree',tree,'-p',p.l,'-p',p.r,'-m','merge A');
  const b=p.g('commit-tree',tree,'-p',p.r,'-p',p.l,'-m','merge B');
  assert.equal(cli(['--merge',a,b,p.project],2).failure,'multiple-merge-bases');
  put(join(p.cwd,'.git/shallow'),p.b+'\n');
  assert.equal(cli(['--merge','left','right',p.project],2).failure,'shallow-history');
});
test('ambiguous sidecars with a clean merged tree withhold attribution and strict mode blocks it',()=>{
  const p=branches({left:addScene,right:a=>put(join(a,'Sea.png.meta'),meta(oldID)+'# retained\n'),
    start:a=>put(join(a,'Other.png'),Buffer.from([1]))});
  // Add the missing sidecar only on one side, then recover in the merged tree.
  put(join(p.a,'Other.png.meta'),meta(freshID));
  commit(p.cwd,'restore the sidecar');
  const args=['--merge','left','right',p.project];
  const r=cli(args);
  assert.equal(r.merged.summary.errors,0);assert.equal(r.left.errors,1);
  assert.equal(r.attribution_complete,false);
  assert.deepEqual(cli(['--strict',...args],1),r);
});
