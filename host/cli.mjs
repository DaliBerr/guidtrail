#!/usr/bin/env node
import { collector, compare, example, plain, outcome, capacity, compareMerge, mergeExample, plainMerge } from './shared.mjs';
import { lstatSync, readFileSync, readdirSync, mkdtempSync, writeFileSync, rmSync, realpathSync } from 'node:fs';
import { basename, dirname, join, resolve, isAbsolute } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
const usage = `GuidTrail   Read-only checks of Unity text assets and their metadata

  node guidtrail.mjs PROJECT
  node guidtrail.mjs BEFORE AFTER
  node guidtrail.mjs --base HEAD PROJECT
  node guidtrail.mjs --staged PROJECT
  node guidtrail.mjs --merge LEFT RIGHT PROJECT
  node guidtrail.mjs --example loss

Use a project directory or its Assets directory. Two paths compare independent
snapshots. --base compares a local commit with files on disk. --staged compares
HEAD with the Git index. On a new branch without HEAD or when adding this
project's first assets it checks the index alone. Use a complete local checkout.
--merge previews two local commits in a disposable, isolated Git repository.
It ignores working files and the index. Use Git 2.38+ with complete history.
--example accepts loss, move, duplicate, object or merge. It never writes files.
--json emits guidtrail/v1 or guidtrail/merge-v1 for merge previews.
--strict fails on warnings, unknown GUIDs and incomplete attribution too.
--max-mib N sets a per-file text limit of 1–64 MiB (default 8).
Exit 0 = no blocking findings, 1 = findings, 2 = incomplete command or input.
`;
function parse(argv){
  const flags={dirs:[],limit:capacity.body};
  const items=argv.slice();
  while(items.length){
    const value=items.shift();
    if(value==='--json')flags.json=true;
    else if(value==='--strict')flags.strict=true;
    else if(value==='--help'||value==='-h')flags.help=true;
    else if(value==='--staged')flags.staged=true;
    else if(value==='--example')flags.demo=items.shift()||'?';
    else if(value==='--max-mib'){
      const limit=Number(items.shift());
      if(!Number.isInteger(limit)||limit<1||limit>64)throw Error('max-mib');
      flags.limit=limit*1024*1024;
    }else if(value==='--merge'){
      if(flags.merge)throw Error('usage');
      flags.merge=[items.shift(),items.shift()];
      if(flags.merge.some(v=>!v||!/^[\p{L}\p{N}_][\p{L}\p{M}\p{N}._/~^-]{0,255}$/u.test(v)))
        throw Error('invalid-ref');
    }else if(value==='--base'){
      flags.base=items.shift();
      if(!flags.base||!/^[a-zA-Z0-9_][a-zA-Z0-9._/~^-]{0,255}$/.test(flags.base))throw Error('invalid-ref');
    }else if(value==='--'){flags.dirs.push(...items);break;}
    else if(value.startsWith('-'))throw Error('unknown-option');
    else flags.dirs.push(value);
  }
  if(flags.help)return flags;
  const modes=[flags.staged,flags.base,flags.demo,flags.merge].filter(Boolean).length;
  if(modes>1||(flags.demo?flags.dirs.length!==0:flags.dirs.length<1||flags.dirs.length>(modes?1:2)))throw Error('usage');
  return flags;
}
function rootOf(input){
  const dir=resolve(input);
  return basename(dir)==='Assets'?dirname(dir):dir;
}
function readFolder(input,limit){
  const root=rootOf(input), c=collector(limit);
  const stack=['Assets'];
  while(stack.length){
    const name=stack.pop(),physical=join(root,name);
    const stat=lstatSync(physical);
    if(stat.isSymbolicLink())throw Error('link-in-tree');
    if(!stat.isDirectory())throw Error('not-a-folder');
    for(const entry of readdirSync(physical,{withFileTypes:true})){
      const path=name+'/'+entry.name;
      if(entry.isSymbolicLink())throw Error('link-in-tree');
      if(entry.isDirectory()){stack.push(path);continue;}
      if(!entry.isFile())throw Error('special-file');
      const full=join(physical,entry.name);
      const current=lstatSync(full);
      if(!current.isFile())throw Error('changed-during-scan');
      if(!c.need(path,current.size))continue;
      const body=readFileSync(full);
      if(body.length!==current.size)throw Error('changed-during-scan');
      c.add(path,body);
    }
  }
  return c.finish();
}
function git(root,args,input,missingOK=false){
  const cwd=typeof root==='string'?root:root.cwd;
  const env={...process.env};
  if(typeof root!=='string'){
    // Keep an enclosing hook, alternates or custom drivers from overriding
    // the selected repository or leaking into the temporary bare repository.
    for(const key of Object.keys(env))if(/^GIT_/i.test(key))delete env[key];
    Object.assign(env,{GIT_CONFIG_NOSYSTEM:'1',GIT_CONFIG_GLOBAL:'',GIT_ATTR_NOSYSTEM:'1'});
  }
  const child=spawnSync('git',['--no-replace-objects','--no-optional-locks','-c','core.fsmonitor=false','-C',cwd,...args],{
    input,windowsHide:true,maxBuffer:96*1024*1024,timeout:60000,
    env:{...env,GIT_NO_LAZY_FETCH:'1',GIT_TERMINAL_PROMPT:'0'},
  });
  if(args[0]==='merge-tree'&&!child.error&&child.status===1)throw Error('merge-conflict');
  if(missingOK&&!child.error&&child.status===1&&!child.stderr.length)return null;
  if(child.error||child.status!==0)throw Error('git-read');
  return child.stdout;
}
function text(bytes){
  try{return new TextDecoder('utf-8',{fatal:true}).decode(bytes);}
  catch{throw Error('git-path-encoding');}
}
// Only a symbolic HEAD pointing to an absent branch is an unborn branch.
// Never discard an unreadable commit, a detached HEAD or a failed Git process.
function indexBaseline(root){
  const oid=git(root,['rev-parse','--quiet','--verify','--end-of-options','HEAD^{commit}'],undefined,true);
  if(oid!==null){
    const hash=text(oid).trim();
    if(!/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(hash))throw Error('git-read');
    return hash;
  }
  const ref=text(git(root,['symbolic-ref','--quiet','HEAD'])).trim();
  if(!ref.startsWith('refs/heads/')||git(root,['show-ref','--verify','--quiet','--',ref],undefined,true)!==null)
    throw Error('git-read');
  return null;
}
function checkedHash(raw){
  const hash=text(raw).trim();
  if(!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(hash))throw Error('git-object');
  return hash;
}
function records(root,commit){
  let raw;
  const prefix=typeof root==='string'?'':root.prefix;
  if(typeof root!=='string'){
    // The bare preview uses pinned commit IDs or the synthetic tree ID.
    raw=git(root,['--literal-pathspecs','ls-tree','-rz',commit,'--',prefix+'Assets/']);
  }else if(commit){
    const hash=checkedHash(git(root,['rev-parse','--verify','--end-of-options',commit+'^{commit}']));
    raw=git(root,['ls-tree','-rz',hash,'--','Assets/']);
  }else raw=git(root,['ls-files','--stage','-z','--','Assets/']);
  return text(raw).split('\0').filter(Boolean).map(line=>{
    const i=line.indexOf('\t');
    if(i<0)throw Error('git-index');
    const [mode,v,w]=line.slice(0,i).split(' ');
    const id=commit?w:v;
    if(!/^100(644|755)$/.test(mode))throw Error('link-in-tree');
    if(!commit&&w!=='0')throw Error('unmerged-index');
    if(!/^[a-f0-9]{40,64}$/.test(id))throw Error('git-index');
    const path=line.slice(i+1);
    if(!path.startsWith(prefix+'Assets/'))throw Error('git-location');
    return {path:path.slice(prefix.length),id};
  });
}
function readGit(input,ref,limit,initial=false){
  const root=typeof input==='string'?rootOf(input):input, c=collector(limit);
  if(initial){
    ref=indexBaseline(root);
    if(ref===null)return '';
  }
  const list=records(root,ref);
  if(initial&&!list.length)return '';
  if(!list.length||list.length>capacity.files)throw Error(list.length?'file-limit':'empty-input');
  const sizes=text(git(root,['cat-file','--batch-check'],list.map(v=>v.id+'\n').join(''))).trim().split('\n');
  if(sizes.length!==list.length)throw Error('git-size');
  const todo=[];
  for(let i=0;i<list.length;i++){
    const [id,type,size]=sizes[i].trim().split(' '),file=list[i],n=Number(size);
    if(id!==file.id||type!=='blob'||!Number.isSafeInteger(n)||n<0)throw Error('git-size');
    if(c.need(file.path,n))todo.push({...file,n});
  }
  let at=0;
  while(at<todo.length){
    let size=0;const batch=[];
    while(at<todo.length&&batch.length<1024&&(size+todo[at].n<=16*1024*1024||!batch.length)){
      const file=todo[at++];batch.push(file);size+=file.n;
    }
    const bytes=git(root,['cat-file','--batch'],batch.map(v=>v.id+'\n').join(''));
    let begin=0;
    for(const row of batch){
      const end=bytes.indexOf(10,begin);
      if(end<0||text(bytes.subarray(begin,end))!==row.id+' blob '+row.n)throw Error('git-object');
      begin=end+1;
      if(bytes[begin+row.n]!==10)throw Error('git-object');
      c.add(row.path,bytes.subarray(begin,begin+row.n));
      begin+=row.n+1;
    }
    if(begin!==bytes.length)throw Error('git-object');
  }
  return c.finish();
}
function previewMerge(input,refs,limit){
  const source={cwd:rootOf(input)};
  const attr=name=>text(git(source,['rev-parse','--path-format=absolute',...name])).replace(/\r?\n$/,'');
  if(attr(['--is-shallow-repository'])!=='false')throw Error('shallow-history');
  const objects=attr(['--git-path','objects']), prefix=attr(['--show-prefix']);
  if(!isAbsolute(objects)||/[\r\n]/.test(objects+prefix))throw Error('git-location');
  const [left,right]=refs.map(ref=>{
    const raw=git(source,['rev-parse','--quiet','--verify','--end-of-options',ref+'^{commit}'],undefined,true);
    if(!raw)throw Error('invalid-ref');
    return checkedHash(raw);
  });
  const parent=realpathSync(tmpdir());
  const cwd=mkdtempSync(join(parent,'guidtrail-merge-'));
  if(dirname(cwd)!==parent||!basename(cwd).startsWith('guidtrail-merge-'))throw Error('temp-location');
  const temp={cwd,prefix};
  try{
    const algorithm=left.length===64?'sha256':'sha1';
    git(temp,['init','--bare','--template=','--quiet','--object-format='+algorithm]);
    // Only the disposable repository is writable. Even synthetic merge
    // blobs are absent from the source repository's object database.
    writeFileSync(join(cwd,'objects','info','alternates'),objects+'\n',{flag:'wx'});
    const bases=git(temp,['merge-base','--all',left,right],undefined,true);
    if(!bases)throw Error('unrelated-history');
    if(text(bases).trim().split('\n').length!==1)throw Error('multiple-merge-bases');
    const base=checkedHash(bases);
    const tree=checkedHash(git(temp,['merge-tree','--write-tree','--no-messages',left,right]));
    const rows=[base,left,right,tree].map(id=>readGit(temp,id,limit));
    const result=compareMerge(...rows);
    return {...result,git:{base,left,right,tree}};
  }finally{
    rmSync(cwd,{recursive:true,force:true,maxRetries:3});
  }
}
function execute(flags){
  if(flags.demo==='merge')return mergeExample();
  if(flags.demo)return example(flags.demo);
  const [first,second]=flags.dirs;
  if(flags.merge)return previewMerge(first,flags.merge,flags.limit);
  const before=flags.staged?readGit(first,null,flags.limit,true):
    flags.base?readGit(first,flags.base,flags.limit):
    second?readFolder(first,flags.limit):'';
  const after=flags.staged?readGit(first,null,flags.limit):readFolder(second||first,flags.limit);
  return compare(before,after);
}
const args=process.argv.slice(2);
try{
  const opts=parse(args);
  if(opts.help)process.stdout.write(usage);
  else{
    const report=execute(opts);
    const merge=report.schema==='guidtrail/merge-v1';
    process.stdout.write(opts.json?JSON.stringify(report,null,2)+'\n':merge?plainMerge(report):plain(report));
    process.exitCode=merge&&opts.strict&&!report.attribution_complete?1:outcome(merge?report.merged:report,opts.strict);
  }
}catch(e){
  const tag=e.code==='ENOENT'?'missing-input':e.code==='EACCES'?'permission':
    /^[a-z][a-z0-9-]{1,39}$/.test(e.message)?e.message:'scan-failed';
  // Paths in raw OS errors can include the user's local account or workspace.
  process.stderr.write(args.includes('--json')?JSON.stringify({failure:tag})+'\n':'GuidTrail: '+tag+'. Run with --help.\n');
  process.exitCode=2;
}
