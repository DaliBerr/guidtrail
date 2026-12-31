// Produce two single-file releases with the same MoonBit module.
// Stop on an unknown ESM shape instead of silently publishing broken files.
import { readFileSync,writeFileSync,mkdirSync } from 'node:fs';
import { Script } from 'node:vm';
import assert from 'node:assert/strict';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8').replace(/\r\n/g,'\n').trimEnd()+'\n';
const generated=read('_build/js/release/build/guidtrail.js');
const list=/^export \{ ([^{}\n]+) \}\s*$/m.exec(generated);
assert.ok(list,'Expected an ESM named export list');
const pairs=list[1].split(',').map(p=>p.trim().split(/\s+as\s+/));
assert.deepEqual(pairs.map(p=>p[1]).sort(),['audit','audit_merge','file_kind','scan']);
const source=generated.slice(0,list.index)+'\nreturn {'+pairs.map(([v,k])=>k+':'+v).join(',')+'};';
assert.ok(!generated.slice(list.index+list[0].length).trim());
const {version}=JSON.parse(read('package.json'));
assert.ok(read('moon.mod').includes('version = "'+version+'"'));
assert.equal(JSON.parse(read('package-lock.json')).version,version);
const notices='GuidTrail '+version+' by DaliBerr\n'+read('LICENSE')+'\nMoonBit core\n'+read('licenses/core.LICENSE')+read('licenses/core.NOTICE');
const prelude='// GuidTrail | Apache-2.0 | https://github.com/DaliBerr/guidtrail\n'+
  'void '+JSON.stringify(notices).replaceAll('<','\\u003c')+';\n'+
  'const {file_kind,scan,audit,audit_merge}=(()=>{\n'+source+'\n})();\n';
const shared=read('host/shared.mjs').replace(/^import .*guidtrail\.js';\s*$/m,'').replace(/^export /gm,'');
const js="(()=>{\n'use strict';\n"+prelude+shared+read('host/lang.js')+read('host/window.js')+'})();\n';
assert.doesNotMatch(js,/<\/script\b|<!--/i);
new Script(js,{filename:'guidtrail-inline.js'});
const html=read('host/index.tpl').replace('{{VERSION}}',version)
  .replace('/*STYLE*/',()=>read('host/site.css')).replace('/*BUNDLE*/',()=>js);
const cliHost=read('host/cli.mjs').replace(/^#!.*\n/,'').replace(/^import .*shared\.mjs';\s*$/m,'');
const cli='#!/usr/bin/env node\n'+prelude+shared+cliHost;
assert.doesNotMatch(cli,/^import (?!.*from 'node:)/m);
assert.doesNotMatch(html+cli,/[A-Za-z]:[\\/]Users[\\/]|\/home\/\w+\/|\/Users\/\w+\/|\/\*BUNDLE\*\//);
mkdirSync(new URL('../docs/',import.meta.url),{recursive:true});
writeFileSync(new URL('../docs/index.html',import.meta.url),html);
writeFileSync(new URL('../docs/cli.mjs',import.meta.url),cli);
console.log('HTML bytes',Buffer.byteLength(html),'| CLI bytes',Buffer.byteLength(cli));
