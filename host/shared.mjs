// File access belongs to the host. Classification and analysis use MoonBit.
import { audit, audit_merge, file_kind, scan } from '../_build/js/release/build/guidtrail.js';
export const capacity={files:100000,body:8*1024*1024,total:256*1024*1024,facts:48*1024*1024};
const decoder=new TextDecoder('utf-8',{fatal:true});
const encoder=new TextEncoder();
export function collector(limit=capacity.body){
  let bytes=0,volume=2,used=0;
  const rows=[];
  const keep=fact=>{
    volume+=encoder.encode(fact).length+1;
    if(volume>capacity.facts)throw Error('fact-limit');
    rows.push(fact);
  };
  function add(name,data,state=''){
    if(state){keep(scan(name,'',state));return;}
    bytes+=data.byteLength;
    if(bytes>capacity.total)throw Error('text-limit');
    if(data.includes(0)){keep(scan(name,'','binary'));return;}
    let text;
    try{text=decoder.decode(data);}catch{keep(scan(name,'','encoding'));return;}
    keep(scan(name,text,''));
  }
  return {
    need(name,size){
      if(++used>capacity.files)throw Error('file-limit');
      const kind=file_kind(name);
      if(kind==='invalid')throw Error('invalid-path');
      if(!['meta','yaml'].includes(kind)){keep(scan(name,'',''));return false;}
      if(size>limit){keep(scan(name,'','large'));return false;}
      return true;
    },
    add,
    finish(){return '['+rows.join(',')+']';},
    size(){return {files:used,bytes,volume};},
  };
}
export function compare(before,after){
  const report=JSON.parse(audit(before,after));
  if(report.failure)throw Error(report.failure);
  if(!report.summary.assets&&!report.summary.metadata&&!report.findings.length)throw Error('empty-input');
  return report;
}
function sampleRows(variant){
  const rows=[];
  const gid=n=>n.repeat(32);
  function put(name,id,text=''){
    rows.push(['Assets/'+name,text],['Assets/'+name+'.meta','fileFormatVersion: 2\nguid: '+gid(id)+'\n']);
  }
  function yaml(type,id,body){return '%YAML 1.1\n--- !u!'+type+' &'+id+'\nUnit:\n  '+body+'\n';}
  function ref(id,n){return '{fileID: '+n+', guid: '+gid(id)+', type: 2}';}
  put(variant==='move'?'Art/Bay.png':'Art/Sea.png',variant==='loss'?'f':'a');
  put('Art/Wake.mat','b',yaml(21,2100000,
    'm_Name: Wake\n  m_Texture: '+ref('a',2800000)));
  put('Parts/Beacon.prefab','c',yaml(1,'9007199254740993',
    'm_Name: Beacon\n  m_Glass: '+ref('b',2100000)));
  put('Port.unity','d',yaml(1,1,'m_Name: Port\n  m_Prop: '+ref('c','9007199254740993')+
    '\n  m_Palette: '+ref('e',11400000)));
  if(variant==='duplicate')put('Art/SeaCopy.png','a');
  if(variant==='object')rows.find(v=>v[0]==='Assets/Parts/Beacon.prefab')[1]=
    yaml(1,'9007199254740992','m_Name: Beacon\n  m_Glass: '+ref('b',2100000));
  return rows;
}
export function compareMerge(base,left,right,tree){
  const result=JSON.parse(audit_merge(base,left,right,tree));
  if(result.failure)throw Error(result.failure);
  if(!result.merged.summary.assets&&!result.merged.summary.metadata&&!result.merged.findings.length)
    throw Error('empty-input');
  return result;
}
export function mergeExample(keepIdentity=false){
  const make=(variant,textureOnly)=>{
    const rows=sampleRows(variant);
    return '['+(textureOnly?rows.slice(0,2):rows).map(([name,body])=>scan(name,body,'')).join(',')+']';
  };
  const edit=keepIdentity?'move':'loss';
  return compareMerge(make('baseline',true),make('baseline',false),make(edit,true),make(edit,false));
}
export function plainMerge(r){
  const lines=['GuidTrail  |  Merge preview'+(r.git?'':' (example)')];
  if(r.git)lines.push('  base '+r.git.base+'\n  left '+r.git.left+'\n  right '+r.git.right+'\n  tree '+r.git.tree);
  for(const name of ['left','right']){
    const v=r[name];
    lines.push('  '+name+' vs base: '+v.errors+' error(s), '+v.warnings+' warning(s), '+v.outside+' outside');
  }
  lines.push(r.attribution_complete?r.cross_count+' proven cross-branch loss(es)':
    'Incomplete evidence. Cross-branch attribution skipped. Review all four snapshots.');
  for(const p of r.crossings){
    const e=p.issue;
    lines.push('  '+p.reference_side+' added '+p.reference.file+':'+p.reference.line+' -> '+p.target,
      '  '+p.changed_side+' removed '+(e.code==='lost-guid'?'GUID '+e.guid:'fileID '+e.file_id)+
      ' | merged '+e.file+':'+e.line+' ('+e.code+')');
  }
  if(r.omitted)lines.push('Additional crossings omitted: '+r.omitted);
  return lines.join('\n')+'\n\nFull merged snapshot vs base\n'+plain(r.merged);
}
export function example(kind){
  if(!['move','loss','duplicate','object'].includes(kind))throw Error('unknown-example');
  const facts=list=>'['+list.map(([name,body])=>scan(name,body,'')).join(',')+']';
  return compare(facts(sampleRows('baseline')),facts(sampleRows(kind)));
}
export function outcome(r,strict=false){
  if(r.summary.errors)return 1;
  return strict&&(r.summary.warnings||r.summary.outside)?1:0;
}
export const English={
  'lost-guid':'A previously unique asset is absent from the candidate scope',
  'lost-object':'A known object ID is missing from this text asset',
  'lost-local':'A local object disappeared from this file',
  'missing-meta':'No companion metadata was supplied for this file',
  'duplicate-guid':'Several asset paths claim this GUID',
  'ambiguous-ref':'A pointer has multiple possible targets',
  'replaced-guid':'The same path now has a different GUID',
  'uncertain-loss':'An old target is missing but incomplete metadata could hide it',
  'case-move':'Only the letter case of this path changed',
  'path-collision':'Paths differ only by letter case',
  'moved':'Same GUID at a new path',
  'coverage':'Part of this file could not be inspected',
  'bad-meta':'A single valid root GUID was expected',
  'folder-mismatch':'The sidecar describes a folder but a file occupies that path',
  'orphan-meta':'The companion file was not found in this scope',
  'conflict':'Unresolved merge markers',
  'invalid-input':'Repeated or invalid snapshot path',
  'baseline-gap':'Some baseline files were not fully readable',
};
export function plain(r){
  const x=r.summary;
  const lines=[
    'GuidTrail  |  '+(r.compared?'comparison':'one snapshot')+'  |  '+x.assets+' files, '+x.links+' pointers',
    x.errors+' error(s), '+x.warnings+' warning(s), '+x.notes+' note(s), '+x.outside+' outside both scopes',
  ];
  if(x.group_count)lines.push('','Inspect first (showing '+r.checks.length+' of '+x.group_count+' error groups)');
  for(const g of r.checks){
    lines.push('  '+g.code+'  '+g.target+(g.file_id?' #'+g.file_id:'')+'  |  '+g.reports+' error(s), '+
      g.affected_files+' direct source(s), '+g.scene_count+' linked scene(s)');
    if(g.scenes.length)lines.push('    '+g.scenes.join(', ')+(g.scene_count>g.scenes.length?' …':''));
  }
  for(const item of r.findings){
    const place=item.file+(item.line?':'+item.line:'');
    lines.push('',item.level.toUpperCase()+'  '+item.code+'  '+place,
      '  '+(English[item.code]||item.code)+(item.detail?' ('+item.detail+')':''));
    if(item.guid||item.file_id)lines.push('  '+[item.guid,item.file_id?'fileID '+item.file_id:''].filter(Boolean).join(' / '));
    if(item.previous)lines.push('  Before  '+item.previous);
    for(const path of item.related)lines.push('  Related '+path);
    for(const site of item.via)lines.push('  Used by '+site.file+':'+site.line);
  }
  if(x.omitted)lines.push('Additional findings omitted: '+x.omitted);
  if(r.unknown.length)lines.push('','Unresolved scope (packages and built-ins can appear here)');
  for(const group of r.unknown)lines.push('  '+group.guid+'  x'+group.uses+'  '+group.site.file+':'+group.site.line);
  return lines.join('\n')+'\n';
}
