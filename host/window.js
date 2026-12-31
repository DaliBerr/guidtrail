const get=id=>document.getElementById(id);
let en=['#en','#en-merge'].includes(location.hash), report=null, demo='', active='all', page=0, focus=0;
let preview=null, protectedMove=false;
let version=0, reading=false, shown=[], retrieved=[], message='';
const counts=10;
const tr=k=>uiWords[k]?.[en?1:0]||k;
const titleOf=x=>x.code==='unknown'?tr('outside'):en?English[x.code]||x.code:tips[x.code]?.[0]||x.code;
const place=x=>x.file+(x.line?':'+x.line:'');
function child(parent,tag,content='',cls=''){
  const n=document.createElement(tag);if(cls)n.className=cls;
  n.textContent=content;parent.append(n);return n;
}
function action(parent,name,handler,chosen){
  const b=child(parent,'button',name);b.type='button';
  if(chosen!==undefined)b.setAttribute('aria-pressed',String(chosen));
  b.addEventListener('click',handler);return b;
}
function announce(k='',bad=false,more=''){
  message=k;
  get('status').textContent=k?tr(k)+(more?' · '+more:''):'';
  get('status').dataset.bad=String(bad);
}
function pickInfo(){
  for(const key of ['before','after']){
    const list=get(key).files;
    const label=get(key+'Name');
    const name=list?.length?((list[0].webkitRelativePath||'').split('/')[0]||tr('pick'))+' · '+list.length:tr('pick');
    label.textContent=name;label.title=name;
  }
}
function controls(){
  get('run').disabled=reading||!get('after').files?.length;
  get('clear').textContent=tr(reading?'stop':'clear');
  for(const id of ['before','after','lang'])get(id).disabled=reading;
  get('export').disabled=!report||reading;
  get('report').hidden=!report;
  const target=get('examples');target.replaceChildren();
  for(const k of ['loss','move','object','duplicate','merge']){
    const b=action(target,tr(k),()=>loadExample(k),demo===k);
    b.dataset.kind=k;b.disabled=reading;
  }
  pickInfo();
}
function resetFilter(){
  active='all';page=focus=0;get('search').value='';
}
function dispose(){
  preview=null;protectedMove=false;get('preview').hidden=true;
  report=null;shown=[];retrieved=[];demo='';resetFilter();
  for(const id of ['items','detail','metrics','totals','pages','limits','mode','clusters','priorityTitle'])get(id).replaceChildren();
  get('priorities').open=false;
}
function reset(){
  const was=reading;
  version++;reading=false;
  get('before').value=get('after').value='';
  dispose();controls();announce(was?'cancelled':'');
}
function loadExample(k){
  reset();demo=k;
  if(k==='merge'){preview=mergeExample();report=preview.merged;}
  else report=example(k);
  controls();draw();
}
function drawPreview(){
  get('preview').hidden=!preview;
  if(!preview)return;
  const cards=get('branches');cards.replaceChildren();
  for(const [key,stats] of [['leftChange',preview.left],[protectedMove?'rightMove':'rightChange',preview.right],
    ['merged',report.summary]]){
    const tile=child(cards,'div','');tile.dataset.error=String(stats.errors>0);
    child(tile,'b',tr(key));
    child(tile,'span',en?stats.errors+' error(s) · '+stats.warnings+' warning(s)':
      stats.errors+' 个错误 · '+stats.warnings+' 条提醒');
  }
  const proof=preview.crossings[0];
  get('verdict').textContent=proof?(en?
    place(proof.issue)+' still uses the original GUID of '+proof.target+'.':
    place(proof.issue)+' 仍然引用 '+proof.target+' 的旧 GUID。'):tr('cleanMove');
  get('repair').textContent=tr(protectedMove?'undoRepair':'tryRepair');
}
function localize(){
  document.documentElement.lang=en?'en':'zh-CN';document.title='GuidTrail · '+tr('heading');
  get('lang').textContent=en?'简体中文':'English';
  document.querySelectorAll('[data-t]').forEach(n=>n.textContent=tr(n.dataset.t));
  get('search').placeholder=tr('pattern');
  controls();announce(message,get('status').dataset.bad==='true');
  if(report)draw();
}
function draw(){
  drawPreview();
  const s=report.summary;
  get('priorities').hidden=!s.group_count;
  get('priorityTitle').textContent=en?`Where to start · ${s.errors} errors in ${s.group_count} groups`:
    `优先检查 · ${s.errors} 条错误归为 ${s.group_count} 组`;
  const clusters=get('clusters');clusters.replaceChildren();
  for(const group of report.checks){
    const spot=child(clusters,'section');
    child(spot,'strong',group.target+(group.file_id?' #'+group.file_id:''));
    child(spot,'small',titleOf(group)+(en?
      ` · ${group.reports} error(s) · ${group.affected_files} direct source(s) · ${group.scene_count} linked scene(s)`:
      ` · ${group.reports} 条错误 · ${group.affected_files} 个直接来源 · ${group.scene_count} 个关联场景`));
    if(group.scenes.length)child(spot,'code',group.scenes.join(' · ')+(group.scene_count>group.scenes.length?' …':''));
  }
  get('mode').textContent=demo?tr('demo')+' / '+tr(demo):tr(report.compared?'modeBoth':'modeOne');
  get('totals').textContent=en?`${s.assets} assets · ${s.metadata} linked metadata · ${s.objects} objects · ${s.links} pointers`:
    `${s.assets} 个资源 · ${s.metadata} 份配对元数据 · ${s.objects} 个对象 · ${s.links} 处引用`;
  const metrics=get('metrics');metrics.replaceChildren();
  const data={all:s.errors+s.warnings+s.notes,error:s.errors,warning:s.warnings,info:s.notes,unknown:s.outside};
  for(const [k,count] of Object.entries(data)){
    const b=action(metrics,'',()=>{active=k;page=focus=0;draw();get('metrics').querySelector('[aria-pressed="true"]')?.focus();},active===k);
    b.dataset.level=k;
    child(b,'span',tr(k));child(b,'strong',String(count));
  }
  const limits=get('limits');
  limits.hidden=!s.omitted&&active!=='unknown';
  const warning=s.omitted?(en?`Showing the first 2,000 findings. ${s.omitted} omitted. `:`仅展开前 2,000 条，另有 ${s.omitted} 条未展开。`):'';
  limits.textContent=warning+(active==='unknown'?tr('unknownTip')+(en?' Showing ':' 已显示 ')+report.unknown.length+' / '+s.outside_groups+(en?' GUID groups.':' 组 GUID。'):'');
  retrieved=active==='unknown'?report.unknown.map(u=>({code:'unknown',level:'unknown',...u.site,
    uses:u.uses,guid:u.guid,file_id:'',owner:'',related:[],via:[],previous:'',detail:''})):
    report.findings.filter(x=>active==='all'||x.level===active);
  drawList();
}
function drawList(){
  const term=get('search').value.trim().toLowerCase();
  shown=term?retrieved.filter(x=>[x.file,x.code,titleOf(x),x.guid,x.file_id,x.owner,x.previous,x.detail,...x.related,...x.via.map(place)]
    .join(' ').toLowerCase().includes(term)):retrieved;
  const pages=Math.ceil(shown.length/counts);
  if(page>=pages)page=0;
  if(focus<page*counts||focus>=(page+1)*counts||focus>=shown.length)focus=page*counts;
  const list=get('items');list.replaceChildren();list.scrollTop=0;
  shown.slice(page*counts,page*counts+counts).forEach((x,i)=>{
    const at=i+page*counts;
    const b=action(list,'',()=>{
      focus=at;
      list.querySelectorAll('button').forEach(n=>n.setAttribute('aria-pressed',String(n===b)));
      drawDetail();
    },at===focus);
    b.dataset.level=x.level;
    const k=x.code==='unknown'?x.uses+' × '+x.guid.slice(0,12)+'…':titleOf(x);
    child(b,'span',k);child(b,'code',place(x));
  });
  const pager=get('pages');pager.replaceChildren();
  const jump=n=>{page=n;focus=n*counts;drawList();};
  if(pages>1)action(pager,tr('prev'),()=>jump(page-1)).disabled=page===0;
  child(pager,'span',pages>1?(page+1)+' / '+pages:shown.length?(shown.length+(en?' shown':' 条')):tr('none'));
  if(pages>1)action(pager,tr('next'),()=>jump(page+1)).disabled=page+1===pages;
  drawDetail();
}
function drawDetail(){
  const main=get('detail');main.replaceChildren();
  const x=shown[focus];
  if(!x){
    const blank=get('search').value||active!=='all'||report.summary.omitted;
    child(main,'h4',tr(blank?'none':'clean'));child(main,'p',tr(blank?'blank':'check'));return;
  }
  const line=child(main,'div','','titleline');
  const badge=child(line,'span',x.code,'badge');badge.dataset.level=x.level;
  if(x.code==='unknown')child(line,'small',tr('sampleSite'));
  const copy=action(line,tr('copy'),async()=>{
    try{await navigator.clipboard.writeText(place(x));copy.textContent=tr('copied');}
    catch{
      copy.textContent=tr('select');
      const sel=window.getSelection(), range=document.createRange();range.selectNodeContents(path);
      sel?.removeAllRanges();sel?.addRange(range);
    }
  });copy.className='copy';
  child(main,'h4',titleOf(x));
  const path=child(main,'code',place(x),'path');
  const fields=child(main,'dl');
  function row(k,v){if(!v)return;child(fields,'dt',tr(k));child(fields,'dd',String(v),'mono');}
  row('guid',x.guid);row('fileId',x.file_id);row('owner',x.owner);row('old',x.previous);
  row('uses',x.uses);row('hint',x.detail);
  for(const other of x.related)row('also',other);
  if(!fields.childElementCount)fields.remove();
  if(x.via.length){
    child(main,'b',tr('trace'),'subtitle');
    const ol=child(main,'ol');ol.dataset.level=x.level;
    for(const node of [x,...x.via])child(child(ol,'li'),'code',place(node));
    child(main,'small',tr('nearest'));
  }
  child(main,'p',x.code==='unknown'?tr('outsideHelp'):tips[x.code]?.[en?2:1]||tr('check'),'advice');
}
function collectPath(file){
  const p=file.webkitRelativePath||'';
  if(!p)throw Error('support');
  const parts=p.split('/');
  if(parts[0]!=='Assets')parts.shift();
  return parts[0]==='Assets'?parts.join('/'):'';
}
const yieldToPage=()=>new Promise(r=>setTimeout(r,0));
async function snapshot(id,ticket){
  const files=get(id).files;
  if(!files.length)return '';
  const c=collector(), seen=new Set();
  for(let i=0;i<files.length;i++){
    if(i%128===0){
      announce('busy',false,tr(id)+' '+(i+1)+' / '+files.length);
      await yieldToPage();
    }
    if(version!==ticket)throw Error('cancelled');
    const file=files[i],path=collectPath(file);
    if(!path)continue;
    if(seen.has(path))throw Error('invalid-path');seen.add(path);
    if(c.need(path,file.size)){
      const buffer=await file.arrayBuffer();
      if(version!==ticket)throw Error('cancelled');
      if(buffer.byteLength!==file.size)throw Error('changed');
      c.add(path,new Uint8Array(buffer));
    }
  }
  if(!c.size().files)throw Error('empty-input');
  return c.finish();
}
async function inspect(){
  if(reading||!get('after').files.length)return;
  const ticket=++version;
  reading=true;dispose();controls();
  try{
    const before=await snapshot('before',ticket);
    if(ticket!==version)return;
    const after=await snapshot('after',ticket);
    if(ticket!==version)return;
    announce('processing');await yieldToPage();
    if(ticket!==version)return;
    report=compare(before,after);draw();announce('ready');
  }catch(e){
    if(ticket!==version)return;
    dispose();
    announce(e.message.endsWith('-limit')?'limit':e.message==='empty-input'?'empty':
      e.message==='invalid-path'?'badPath':e.message==='support'?'support':'fail',true);
  }finally{if(ticket===version){reading=false;controls();}}
}
for(const id of ['before','after'])get(id).addEventListener('change',()=>{
  dispose();controls();announce('pending');
});
get('search').addEventListener('input',()=>{page=focus=0;drawList();});
get('lang').addEventListener('click',()=>{en=!en;localize();});
get('run').addEventListener('click',inspect);
get('repair').addEventListener('click',()=>{
  if(!preview)return;
  protectedMove=!protectedMove;preview=mergeExample(protectedMove);
  report=preview.merged;resetFilter();draw();
});
get('clear').addEventListener('click',reset);
get('export').addEventListener('click',()=>{
  if(!report)return;
  const blob=new Blob([JSON.stringify(preview||report,null,2)+'\n'],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);
  a.download='guidtrail-'+(demo?'demo-'+demo:'report')+'.json';
  a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);
});
localize();loadExample(['#merge','#en-merge'].includes(location.hash)?'merge':'loss');
