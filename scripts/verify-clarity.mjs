import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import vm from 'node:vm';
const require=createRequire(import.meta.url);
const ts=require('typescript');
const origin='https://www.azurlaser.fr';
const allowed=['/','/aerogommage','/realisations','/contact','/mentions-legales','/zone-intervention','/prestations/decapage-meubles'];
function fixture(start='/',referrer=''){
 let current=new URL(start,origin);const storage=new Map(),cookies=new Map(),requests=[],commands=[],events={},nodes=new Map(),moves=[],deletions=[];
 const location={get href(){return current.href;},get hostname(){return current.hostname;},get pathname(){return current.pathname;},get protocol(){return current.protocol;},assign(url){moves.push(url);},reload(){moves.push('reload');}};
 const first={parentNode:{insertBefore(tag){requests.push(tag.src);nodes.set(tag.id,tag);}}};
 const document={referrer,get cookie(){return [...cookies].map(([key,value])=>key+'='+value).join('; ');},set cookie(value){const [pair]=value.split(';');const [key,val]=pair.split('=');if(/Max-Age=0/.test(value)){cookies.delete(key);deletions.push(value);}else cookies.set(key,val);},getElementById(id){return nodes.get(id);},createElement(){const node={remove(){nodes.delete(node.id);}};return node;},getElementsByTagName(){return [first];},addEventListener(name,fn){(events['document:'+name]??=[]).push(fn);}};
 const window={location,history:{pushState(data,title,url){if(url)current=new URL(url,current);},replaceState(data,title,url){if(url)current=new URL(url,current);}},addEventListener(name,fn){(events[name]??=[]).push(fn);}};
 const localStorage={getItem(key){return storage.get(key)??null;},setItem(key,value){storage.set(key,value);},removeItem(key){storage.delete(key);}};
 const context=vm.createContext({window,document,localStorage,URL,Date,Set,console});
 const cache=new Map();
 function load(file){
  file=path.resolve(file);if(cache.has(file))return cache.get(file).exports;
  const compiledModule={exports:{}};cache.set(file,compiledModule);
  const js=ts.transpileModule(readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2020}}).outputText;
  const factory=new vm.Script('(function(exports,require,module){'+js+'\n})',{filename:file}).runInContext(context);
  factory(compiledModule.exports,specifier=>load(path.resolve(path.dirname(file),specifier+'.ts')),compiledModule);
  return compiledModule.exports;
 }
 const consent=load('lib/analytics/consent.ts');const runtime=load('lib/analytics/clarity.ts').createClarityController(origin,allowed);
 return{consent,runtime,requests,commands,events,window,storage,cookies,deletions,nodes,moves,accept(){const value=consent.newConsent(true);localStorage.setItem(consent.CONSENT_KEY,JSON.stringify(value));return value;},refuse(){const value=consent.newConsent(false);localStorage.setItem(consent.CONSENT_KEY,JSON.stringify(value));return value;},sdk(){window.clarity=(...args)=>commands.push(args);}};
}
let total=0;
function test(name,fn){fn();total++;console.log('PASS',name);}
test('first visit: no tag, no vendor command, no request',()=>{const f=fixture();f.runtime.stop();f.runtime.start(null);assert.equal(f.requests.length,0);assert.equal(f.window.clarity,undefined);});
test('explicit refusal does not load Microsoft',()=>{const f=fixture();f.runtime.start(f.refuse());assert.equal(f.requests.length,0);});
test('acceptance after initial denial loads the official project once',()=>{const f=fixture();f.runtime.stop();const c=f.accept();f.runtime.start(c);f.runtime.start(c);assert.deepEqual(f.requests,['https://www.clarity.ms/tag/zrkywsv07n']);assert.equal(f.window.clarity.q[0][0],'consentv2');assert.equal(f.window.clarity.q[0][1].ad_Storage,'denied');assert.equal(f.window.clarity.q[0][1].analytics_Storage,'granted');});
test('no stored grant means no load even with fabricated in-memory approval',()=>{const f=fixture();f.runtime.start(f.consent.newConsent(true));assert.equal(f.requests.length,0);});
test('necessary-only customization remains untracked',()=>{const f=fixture();f.runtime.start(f.refuse());assert.equal(f.requests.length,0);});
test('stored grant reload starts a fresh instance once',()=>{const f=fixture();f.runtime.start(f.consent.parseConsent(JSON.stringify(f.accept())));assert.equal(f.requests.length,1);});
test('stored refusal reload remains untracked',()=>{const f=fixture();f.runtime.start(f.consent.parseConsent(JSON.stringify(f.refuse())));assert.equal(f.requests.length,0);});
test('six calendar months, including end of month and expiration',()=>{const f=fixture();const now=Date.UTC(2026,7,31,12);const c=f.consent.newConsent(true,now);assert.equal(c.expiresAt,Date.UTC(2027,1,28,12));assert.ok(f.consent.parseConsent(JSON.stringify(c),c.expiresAt-1));assert.equal(f.consent.parseConsent(JSON.stringify(c),c.expiresAt),null);});
test('malformed, future and overlong approvals fail closed',()=>{const f=fixture();assert.equal(f.consent.parseConsent('{bad'),null);const c=f.consent.newConsent(true);assert.equal(f.consent.parseConsent(JSON.stringify({...c,analytics:'true'})),null);assert.equal(f.consent.parseConsent(JSON.stringify({...c,decidedAt:Date.now()+10000})),null);assert.equal(f.consent.parseConsent(JSON.stringify({...c,expiresAt:c.expiresAt+1})),null);});
for(const target of ['/contact','/mentions-legales','/zone-intervention','/?email=person@example.invalid','/#private-address','/unknown/person-name'])test('sensitive URL excluded: '+target,()=>{const f=fixture(target);f.runtime.start(f.accept());assert.equal(f.requests.length,0);});
test('unsafe referrer is not transmitted through initial tag loading',()=>{const f=fixture('/','https://www.azurlaser.fr/contact?email=person@example.invalid');f.runtime.start(f.accept());assert.equal(f.requests.length,0);});
test('ordinary App Router navigation does not duplicate the tag or add custom events',()=>{const f=fixture();f.runtime.start(f.accept());f.sdk();f.window.history.pushState({},'','/aerogommage');f.window.history.replaceState({},'','/realisations');assert.equal(f.requests.length,1);assert.equal(f.commands.length,0);assert.equal(f.window.location.pathname,'/realisations');});
test('sensitive history navigation stops before updating the current URL',()=>{const f=fixture();f.runtime.start(f.accept());f.sdk();f.window.history.pushState({},'','/contact?description=private');assert.equal(f.window.location.pathname,'/');assert.equal(f.commands[0][0],'consentv2');assert.equal(f.commands[0][1].analytics_Storage,'denied');assert.equal(f.commands[1][0],'stop');assert.equal(f.moves.length,1);});
test('withdrawal invokes V2 denial, stop, cookie cleanup and removes tag',()=>{const f=fixture();f.runtime.start(f.accept());f.sdk();f.cookies.set('_clck','id');f.cookies.set('_clsk','session');f.cookies.set('unrelated','keep');f.refuse();assert.equal(f.runtime.stop(),true);assert.equal(f.commands[0][1].ad_Storage,'denied');assert.equal(f.commands[0][1].analytics_Storage,'denied');assert.equal(f.commands[1][0],'stop');assert.equal(f.cookies.has('_clck'),false);assert.equal(f.cookies.has('_clsk'),false);assert.equal(f.cookies.get('unrelated'),'keep');assert.ok(f.deletions.some(v=>v.includes('domain=azurlaser.fr;')));assert.equal(f.nodes.size,0);f.runtime.start(f.accept());assert.equal(f.requests.length,1,'terminated instance cannot silently restart');});
test('back-forward cache checks revoked approval before resuming',()=>{const f=fixture();f.runtime.start(f.accept());f.sdk();f.refuse();f.events.pageshow[0]();assert.ok(f.moves.includes('reload'));assert.ok(f.commands.some(c=>c[0]==='stop'));});
test('cross-tab refusal is rechecked before a navigation',()=>{const f=fixture();f.runtime.start(f.accept());f.sdk();f.refuse();f.window.history.pushState({},'','/aerogommage');assert.equal(f.commands[0][1].analytics_Storage,'denied');assert.equal(f.requests.length,1);});
console.log(total+' deterministic scenarios passed against the actual TypeScript modules. DOM/network are simulated; no Microsoft request or recording was made.');
