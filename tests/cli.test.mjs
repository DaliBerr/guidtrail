import test,{after} from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import {writeFileSync,mkdtempSync,mkdirSync,renameSync,rmSync,symlinkSync,readFileSync} from 'node:fs';
import {dirname,join,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {example,outcome,collector,compare} from '../host/shared.mjs';
const repo=fileURLToPath(new URL('../',import.meta.url));
const dir=join(repo,'.test');
const entry=process.env.GUIDTRAIL_TEST_CLI||join(repo,'host','cli.mjs');
mkdirSync(dir,{recursive:true});
const tmp=mkdtempSync(join(dir,'case-'));
after(()=>{
  assert.equal(dirname(resolve(tmp)),resolve(dir));
  rmSync(tmp,{recursive:true,force:true});
});
const id='c'.repeat(32), another='d'.repeat(32);
const meta=guid=>'fileFormatVersion: 2\nguid: '+guid+'\n';
const scene='%YAML 1.1\n--- !u!1 &1\nObject:\n  ref: {fileID: 1, guid: '+id+', type: 3}\n';
function put(p,data){mkdirSync(dirname(p),{recursive:true});writeFileSync(p,data);}
function sample(name,guid=id){
  const root=join(tmp,name);
  const a=join(root,'Assets');
  put(join(a,'海 港.unity'),scene);
  put(join(a,'海 港.unity.meta'),meta('1'.repeat(32)));
  put(join(a,'Art/灯.glb'),Buffer.from([0,44,55]));
  put(join(a,'Art/灯.glb.meta'),meta(guid));
  put(join(root,'Library/ignore-me.unity'),scene);
  return root;
}
function cli(args,status=0,json=true){
  const run=spawnSync(process.execPath,[entry,...(json?['--json']:[]),...args],
    {encoding:'utf8',timeout:20000,windowsHide:true,cwd:tmp});
  assert.equal(run.status,status,run.stderr||run.stdout.slice(0,200));
  if(status===2){assert.equal(run.stdout,'');assert.equal(run.stderr.includes(tmp),false);}
  else assert.equal(run.stderr,'');
  const data=status===2?run.stderr:run.stdout;
  return json?JSON.parse(data):data;
}
function git(root,...args){
  const r=spawnSync('git',['-c','user.name=Unit Test','-c','user.email=test@example.invalid',
    '-c','commit.gpgsign=false','-c','core.autocrlf=false','-c','core.hooksPath=nonexistent-hooks',
    '-C',root,...args],{windowsHide:true,encoding:'utf8',timeout:15000});
  assert.equal(r.status,0,r.stderr);
  return r.stdout;
}
test('example names ship with deterministic machine and text results',()=>{
  for(const name of ['loss','object','duplicate','move']){
    const r=example(name);
    assert.deepEqual(cli(['--example',name],name==='move'?0:1),r);
    assert.equal(r.schema,'guidtrail/v1');
    assert.equal(outcome(r,true),1);
  }
  assert.match(cli(['--example','loss'],1,false),/Used by Assets\/Port\.unity:5/);
  assert.match(cli(['--help'],0,false),/--staged/);
});
test('two directories, project or Assets, preserve Unicode, detect changed IDs',()=>{
  const base=sample('before'), after=sample('选择 目标',another);
  const single=cli([join(after,'Assets')]);
  assert.equal(single.summary.assets,2);assert.equal(single.summary.outside,1);
  assert.equal(single.compared,false);
  assert.deepEqual(cli(['--strict',after],1),single);
  const pair=cli([base,after],1);
  assert.equal(pair.compared,true);
  assert.deepEqual(pair.findings.map(x=>x.code),['lost-guid','replaced-guid']);
  assert.equal(pair.findings[0].file,'Assets/海 港.unity');
  assert.equal(pair.findings[0].line,4);
  assert.equal(pair.findings[0].previous,'Assets/Art/灯.glb');
  assert.equal(JSON.stringify(pair).includes('fileFormatVersion'),false);
});
test('block pointers match flow pointers and retain the correct physical line',()=>{
  const base=sample('before block'), after=sample('after block',another);
  const scenePath=join(after,'Assets/海 港.unity');
  const report=cli([base,after],1);
  const block=scene.slice(0,scene.indexOf('  ref:'))+
    '  ref:\n    guid: '+id+'\n    type: 3\n    fileID: 1  # texture\n';
  put(scenePath,'\uFEFF'+block.replaceAll('\n','\r\n'));
  const r=cli([base,after],1);
  assert.deepEqual(r.summary,report.summary);
  assert.equal(r.findings[0].line,7);
  assert.equal(r.findings[0].guid,report.findings[0].guid);
  assert.equal(r.findings[0].code,'lost-guid');
  assert.equal(r.checks[0].scene_count,1);
  put(scenePath,block+'    guid: '+another+'\n');
  const gap=cli(['--strict',base,after],1);
  assert.equal(gap.summary.incomplete,1);
  assert.equal(gap.summary.errors,0);
  assert.ok(gap.findings.some(e=>e.code==='coverage'&&e.detail==='partial'));
});
test('disk move carrying the sidecar stays nonblocking in strict mode',()=>{
  const root=sample('rename'),other=sample('moved');
  for(const end of ['','.meta'])renameSync(join(other,'Assets/Art/灯.glb'+end),join(other,'Assets/灯.glb'+end));
  const result=cli(['--strict',root,other]);
  assert.equal(result.summary.notes,1);
  assert.equal(result.findings[0].code,'moved');
});
test('commit to disk and staged version are distinct in a nested project',()=>{
  const root=join(tmp,'git'), p=sample('git/child project');
  git(root,'init','--quiet');
  git(root,'add','.');
  git(root,'commit','-qm','Baseline');
  const target=join(p,'Assets/Art/灯.glb.meta');
  put(target,meta(another));
  git(root,'add','child project/Assets');
  put(target,meta(id));
  const before=git(root,'status','--porcelain=v1');
  const stage=cli(['--staged',join(p,'Assets')],1);
  assert.equal(stage.findings[0].code,'lost-guid');
  const live=cli(['--base','HEAD',p]);
  assert.equal(live.findings.length,0);
  assert.equal(live.compared,true);
  assert.equal(git(root,'status','--porcelain=v1'),before);
  assert.equal(readFileSync(target,'utf8'),meta(id));
  assert.equal(cli(['--base','not-an-existing-commit',p],2).failure,'git-read');
});
test('first commit scans the staged snapshot, never the later worktree',()=>{
  const p=sample('unborn project');
  git(p,'init','--quiet','-b','main');
  assert.equal(cli(['--staged',p],2).failure,'empty-input');
  git(p,'add','Assets');
  const target=join(p,'Assets/Art/灯.glb.meta');
  put(target,meta(another));
  const pending=git(p,'status','--porcelain=v1');
  const stage=cli(['--staged','--strict',p]);
  assert.equal(stage.compared,false);
  assert.equal(stage.summary.in_scope,1);
  assert.equal(stage.summary.outside,0);
  assert.equal(cli([p]).summary.outside,1);
  assert.equal(cli(['--base','HEAD',p],2).failure,'git-read');
  assert.equal(git(p,'status','--porcelain=v1'),pending);
  assert.equal(readFileSync(target,'utf8'),meta(another));
  git(p,'add','Assets');
  assert.equal(cli(['--staged','--strict',p],1).summary.outside,1);
});
test('a project added to an existing repository starts without a baseline',()=>{
  const p=sample('history/新工程'),root=dirname(p);
  git(root,'init','--quiet','-b','trunk');
  put(join(root,'readme.txt'),'A history without Unity assets');
  git(root,'add','readme.txt');
  git(root,'commit','-qm','Before the project existed');
  git(root,'add','新工程/Assets');
  const first=cli(['--staged',p]);
  assert.equal(first.compared,false);
  assert.equal(first.summary.in_scope,1);
  assert.equal(cli(['--base','HEAD',p],2).failure,'empty-input');
  git(root,'commit','-qm','Initial assets');
  assert.equal(cli(['--staged',p]).compared,true);
});
test('unreadable HEAD is never treated as an unborn branch',()=>{
  // An existing reference with a missing object must fail closed.
  const p=sample('damaged object database');
  git(p,'init','--quiet','-b','main');
  git(p,'add','Assets');
  put(join(p,'.git/refs/heads/main'),'f'.repeat(40)+'\n');
  assert.equal(cli(['--staged',p],2).failure,'git-read');
});
test('coverage distinguishes unreadable encodings, large assets, binary and LFS',()=>{
  const root=sample('coverage'), a=join(root,'Assets');
  const cases=[['encoding',Buffer.from([255,254,1])],['binary',Buffer.from([9,0,9])],
    ['large',Buffer.alloc(1024**2+1,35)],['lfs','version https://git-lfs.github.com/spec/v1\noid sha256:x']];
  for(const [i,[name,data]] of cases.entries()){
    put(join(a,name+'.asset'),data);
    put(join(a,name+'.asset.meta'),meta(String(i+2).repeat(32)));
  }
  const r=cli(['--max-mib','1',root]);
  // MoonBit orders strings by UTF-16 length, then code units at equal length.
  assert.deepEqual(r.findings.map(e=>e.detail),['lfs','large','binary','encoding']);
  assert.equal(r.summary.incomplete,4);
  assert.deepEqual(cli(['--max-mib','1','--strict',root],1),r);
});
test('bad inputs and mixed modes cannot be reported as a successful clean scan',()=>{
  const empty=join(tmp,'missing assets');mkdirSync(join(empty,'Assets'),{recursive:true});
  for(const [args,msg] of [
    [[], 'usage'],[[tmp],'missing-input'],[[empty],'empty-input'],
    [['--base','--help',tmp],'invalid-ref'],[['--staged','--base','HEAD',tmp],'usage'],
    [['--max-mib','65',tmp],'max-mib'],[['--example','other'],'unknown-example'],
    [['--bogus'],'unknown-option']])assert.equal(cli(args,2).failure,msg);
  assert.throws(()=>compare('','[]'),/empty-input/);
  assert.throws(()=>collector().need('Assets/../Other',0),/invalid-path/);
});
test('do not follow child links or junctions',()=>{
  const root=sample('link');
  symlinkSync(join(root,'Library'),join(root,'Assets/shortcut'),process.platform==='win32'?'junction':'dir');
  assert.equal(cli([root],2).failure,'link-in-tree');
});
