// Optional DOM integration checks. Install jsdom 27.4.0 in a separate
// harness and set NODE_PATH to its node_modules. No runtime page dependency.
const {JSDOM,VirtualConsole,ResourceLoader}=require('jsdom');
const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const html=fs.readFileSync(process.env.GUIDTRAIL_TEST_HTML||path.join(__dirname,'../docs/index.html'),'utf8');
const errors=[],attempts=[];
class DenyRemote extends ResourceLoader{
  fetch(url){attempts.push(url);return null;}
}
function setup(hash=''){
  const messages=new VirtualConsole();
  messages.on('jsdomError',e=>errors.push(e.message));
  let saved=null,download='';
  const dom=new JSDOM(html,{url:'file:///offline.html'+hash,resources:new DenyRemote(),virtualConsole:messages,runScripts:'dangerously',
    beforeParse(w){
      Object.assign(w,{TextDecoder,TextEncoder,Blob});
      w.URL.createObjectURL=b=>{saved=b;return 'blob:local';};
      w.URL.revokeObjectURL=()=>{};
      w.HTMLAnchorElement.prototype.click=function(){download=this.download;};
      w.fetch=()=>{attempts.push('fetch');throw Error('offline');};
    }});
  const w=dom.window,d=w.document,get=id=>d.getElementById(id),click=s=>d.querySelector(s).click();
  const select=(id,files)=>{
    const node=get(id);
    Object.defineProperty(node,'files',{configurable:true,get:()=>files});
    Object.defineProperty(node,'value',{configurable:true,set:v=>{if(v==='')files=[];}});
    node.dispatchEvent(new w.Event('change'));
  };
  return {w,d,click,get,select,download:async()=>{click('#export');return {name:download,r:JSON.parse(await saved.text())};},
    close:()=>{w.close();assert.deepEqual(errors,[]);assert.deepEqual(attempts,[]);}};
}
async function settle(get){
  for(let i=0;i<100;i++){
    if(!get('after').disabled)return;
    await new Promise(resolve=>setTimeout(resolve,10));
  }
  assert.fail('scanner did not settle');
}
function file(name,body,read=true){
  const bytes=new TextEncoder().encode(body);
  return {webkitRelativePath:name,size:bytes.length,arrayBuffer:async()=>{
    assert.ok(read,'Unexpected payload read');return bytes.buffer;
  }};
}
function sample(name,guid){
  return [file(name+'Assets/art.png','discard',false),file(name+'Assets/art.png.meta','guid: '+guid.repeat(32)),
    file(name+'Assets/deck.unity','--- !u!1 &2\nname: DONT_EXPORT\nitem: {fileID: 1, guid: '+ 'a'.repeat(32)+', type: 2}'),
    file(name+'Assets/deck.unity.meta','guid: '+'c'.repeat(32))];
}
test('all examples, chain, high ID fidelity, language, unknown scope and download',async()=>{
  const {w,d,get,click,download,close}=setup();
  assert.equal(get('report').hidden,false);
  assert.match(get('detail').textContent,/旧资源/);
  assert.ok(!get('priorities').hidden);
  assert.match(get('clusters').textContent,/Assets\/Art\/Sea\.png/);
  assert.match(get('clusters').textContent,/1 个关联场景/);
  assert.deepEqual([...d.querySelectorAll('li code')].map(e=>e.textContent),
    ['Assets/Art/Wake.mat:5','Assets/Parts/Beacon.prefab:5','Assets/Port.unity:5']);
  click('.copy');await Promise.resolve();assert.equal(w.getSelection().toString(),'Assets/Art/Wake.mat:5');
  for(const [k,code] of [['loss','lost-guid'],['move','moved'],['object','lost-object'],['duplicate','duplicate-guid']]){
    click('#examples [data-kind='+k+']');
    assert.match(get('detail').textContent,new RegExp(code));
    const {name,r}=await download();assert.equal(name,'guidtrail-demo-'+k+'.json');
    assert.equal(r.findings[0].code,code);
    if(k==='object')assert.equal(r.findings[0].file_id,'9007199254740993');
  }
  click('#lang');assert.equal(d.documentElement.lang,'en');
  click('#metrics [data-level=unknown]');assert.match(get('detail').textContent,/Package Manager/);
  click('#clear');assert.equal(get('export').disabled,true);assert.equal(get('detail').textContent,'');close();
});
test('merge deep link, reversible example, bilingual evidence and reset of the export schema',async()=>{
  const {get,click,download,close}=setup('#merge');
  assert.equal(get('preview').hidden,false);
  assert.match(get('branches').textContent,/左分支.*0 个错误.*右分支.*0 个错误.*模拟合并.*1 个错误/);
  assert.match(get('verdict').textContent,/Wake\.mat:5/);
  const {name,r}=await download();
  assert.equal(name,'guidtrail-demo-merge.json');assert.equal(r.cross_count,1);
  assert.equal(r.schema,'guidtrail/merge-v1');
  click('#repair');click('#lang');
  assert.match(get('branches').textContent,/Move with .meta/);
  const fixed=(await download()).r;
  assert.equal(fixed.cross_count,0);assert.equal(fixed.merged.summary.errors,0);
  assert.equal(fixed.merged.findings[0].code,'moved');
  click('#repair');assert.deepEqual((await download()).r,r);
  click('#examples [data-kind=loss]');
  assert.ok(get('preview').hidden);assert.equal((await download()).r.schema,'guidtrail/v1');
  click('#examples [data-kind=merge]');click('#clear');
  assert.ok(get('preview').hidden);close();
});
test('compare root to Assets, keep source text private and avoid Library payloads',async()=>{
  const {get,click,select,download,close}=setup('#en');
  const files=sample('old/','a');files.push(file('old/Library/foreign.prefab','abc',false));
  select('before',files);
  select('after',sample('','b'));
  click('#run');await settle(get);
  const {r,name}=await download();
  assert.equal(name,'guidtrail-report.json');assert.equal(r.summary.assets,2);
  assert.equal(r.findings[0].code,'lost-guid');
  assert.equal(JSON.stringify(r).includes('DONT_EXPORT'),false);
  assert.match(get('detail').textContent,/deck\.unity:3/);
  select('after',sample('','a'));
  assert.ok(get('export').disabled);click('#run');await settle(get);
  assert.match(get('detail').textContent,/No blocking/);
  click('#clear');assert.ok(get('report').hidden);assert.ok(get('run').disabled);close();
});
test('render file names as text, filter and page independently',async()=>{
  const {w,d,get,click,select,download,close}=setup('#en');
  select('after',[file('Assets/<img src=x>.cs','',false),...Array.from({length:42},(_,i)=>file('Assets/Art'+i+'.png','',false))]);
  click('#run');await settle(get);
  assert.equal((await download()).r.summary.errors,43);
  assert.equal(get('clusters').children.length,10);
  assert.match(get('priorityTitle').textContent,/43 groups/);
  assert.equal(d.querySelectorAll('#items button').length,10);click('#pages button:last-child');
  assert.match(get('pages').textContent,/2 \/ 5/);
  get('search').value='src=x';get('search').dispatchEvent(new w.Event('input'));
  assert.equal(d.querySelectorAll('img').length,0);assert.equal(d.querySelectorAll('#items button').length,1);
  assert.match(get('detail').textContent,/<img src=x>/);close();
});
test('abandoning a slow read cannot restore an older report',async()=>{
  const {get,click,select,close}=setup('#en');
  let done;
  const wait=new Promise(resolve=>{done=resolve;});
  let entered=false;
  select('after',[{webkitRelativePath:'Assets/b.unity',size:5,arrayBuffer(){entered=true;return wait;}}]);
  click('#run');await new Promise(r=>setTimeout(r,20));assert.ok(entered);
  click('#clear');click('[data-kind=object]');done(new ArrayBuffer(5));
  await new Promise(r=>setTimeout(r,20));
  assert.match(get('detail').textContent,/lost-object/);close();
});
test('bad input, empty folder, repeated path and file-read failure never return clean',async()=>{
  const {get,click,select,close}=setup();
  const wrong=file('Demo/Assets/notready.mat','');
  wrong.arrayBuffer=async()=>{throw Error('private-path');};
  for(const list of [[file('Demo/Packages/foo.txt','')],[file('Assets/../a.txt','')],
    [file('Assets/a.cs',''),file('Assets/a.cs','')],[wrong],[file('','')]]){
    select('after',list);click('#run');await settle(get);
    assert.equal(get('status').dataset.bad,'true');assert.equal(get('status').textContent.includes('private-path'),false);
    assert.ok(get('report').hidden);assert.ok(get('export').disabled);
  }
  close();
});
if(process.env.GUIDTRAIL_FIELD){
  test('optional official sample, DOM file adapter and Git CLI agree on the entire report',async()=>{
    const root=process.env.GUIDTRAIL_FIELD;
    const files=[];
    function walk(dir){
      for(const entry of fs.readdirSync(path.join(root,dir),{withFileTypes:true})){
        const name=dir+'/'+entry.name;
        if(entry.isDirectory()){walk(name);continue;}
        assert.ok(entry.isFile());
        const full=path.join(root,name);
        files.push({webkitRelativePath:'demo/'+name,size:fs.statSync(full).size,arrayBuffer:async()=>{
          const b=fs.readFileSync(full);return b.buffer.slice(b.byteOffset,b.byteOffset+b.byteLength);
        }});
      }
    }
    walk('Assets');
    const {get,click,select,download,close}=setup();
    select('after',files);select('before',files.toReversed());
    click('#run');await settle(get);
    const expected=JSON.parse(require('node:child_process').execFileSync(process.execPath,[
      process.env.GUIDTRAIL_TEST_CLI||path.join(__dirname,'../docs/cli.mjs'),'--base','HEAD','--json',root],
      {windowsHide:true,encoding:'utf8'}));
    assert.deepEqual((await download()).r,expected);close();
  });
}
