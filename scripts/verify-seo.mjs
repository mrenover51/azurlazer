import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const base=process.env.TEST_SITE_URL??'http://localhost:3100';
const origin='https://www.azurlaser.fr';
const registry=JSON.parse(await readFile('lib/seo/pages.json','utf8'));
const published=registry.filter(p=>p.status==='published');
const routes=['/','/decapage-laser','/aerogommage','/professionnels','/realisations','/zone-intervention','/contact','/mentions-legales','/politique-confidentialite','/politique-cookies','/prestations','/secteurs','/conseils',...published.map(p=>`/${p.section}/${p.slug}`)];
const privateAddress=(await readFile('lib/company.ts','utf8')).match(/address: "([^"]+)"/)[1].split(',')[0];
const titles=new Set(),descriptions=new Set(),headings=new Set(),pages=new Map(),edges=new Map(),resources=new Set(),times=[];
const text=s=>s.replace(/<[^>]*>/g,'').replace(/&amp;/g,'&').trim();
const meta=(html,attr,key)=>html.match(new RegExp(`<meta ${attr}="${key}" content="([^"]*)"`))?.[1];
for(const route of routes){
 const start=performance.now();
 const response=await fetch(base+route,{redirect:'manual'});
 const html=await response.text();times.push(performance.now()-start);
 assert.equal(response.status,200,route);
 assert.equal(response.headers.get('location'),null,route);
 const title=html.match(/<title>(.*?)<\/title>/s)?.[1];
 const description=meta(html,'name','description');
 const h1=[...html.matchAll(/<h1[^>]*>(.*?)<\/h1>/gs)].map(m=>text(m[1]));
 assert.ok(title&&!titles.has(title),route+' unique title');titles.add(title);
 assert.ok(description&&!descriptions.has(description),route+' unique description');descriptions.add(description);
 assert.equal(h1.length,1,route+' H1 count');assert.ok(!headings.has(h1[0]),route+' unique H1');headings.add(h1[0]);
 const canonical=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
 assert.ok(canonical,route+' canonical missing');
 assert.equal(new URL(canonical).href,new URL(route,origin).href,route+' canonical');
 assert.ok(meta(html,'property','og:url')?.startsWith(origin));
 assert.equal(meta(html,'name','twitter:card'),'summary_large_image');
 assert.ok(html.includes('href="tel:+33683639845"')&&html.includes('href="mailto:contact@azurlaser.fr"'));
 assert.equal(html.includes(privateAddress),route==='/mentions-legales',route+' address exposure');
 assert.ok(!html.includes('https://azurlaser.fr'));
 const robots=meta(html,'name','robots');assert.equal(robots,['/mentions-legales','/politique-cookies'].includes(route)?'noindex, follow':'index, follow');
 const schemas=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
 const nodes=schemas.flatMap(s=>s['@graph']??[s]);
 assert.ok(nodes.some(n=>n['@type']==='Organization'));
 assert.ok(!JSON.stringify(schemas).includes(privateAddress));
 const editorialPage=published.find(p=>`/${p.section}/${p.slug}`===route);
 if(editorialPage){
  assert.ok(html.includes(`alt="${editorialPage.alt}"`),route+' descriptive illustration ALT');
  assert.ok(nodes.some(n=>n['@type']==='BreadcrumbList'));
  assert.ok(nodes.some(n=>n['@type']==='WebPage'&&n.url===origin+route));
  assert.ok(nodes.some(n=>n['@type']===(route.startsWith('/conseils/')?'Article':'Service')));
 }
 const links=[...html.matchAll(/href="(\/(?!\/)[^"]*)"/g)].map(m=>new URL(m[1].replace(/&amp;/g,'&'),base).pathname).filter(p=>!p.startsWith('/_next/')&&!p.includes('.'));
 edges.set(route,new Set(links));pages.set(route,html);
 for(const match of html.matchAll(/(?:src|href)="(\/(?!\/)[^"]*)"/g)){
  const url=match[1].replaceAll('&amp;','&');
  if(url.startsWith('/_next/static/')||url.startsWith('/_next/image')) resources.add(url);
 }
 console.log('PASS SEO',route);
}
const visited=new Set(['/']),queue=['/'];
while(queue.length)for(const link of edges.get(queue.shift())??[])if(!visited.has(link)&&edges.has(link)){visited.add(link);queue.push(link);}
assert.equal(visited.size,routes.length,'orphan pages');
for(const [route,links]of edges)for(const link of links)assert.ok(routes.includes(link),route+' -> broken internal path '+link);
for(const draft of registry.filter(p=>p.status!=='published')){
 const response=await fetch(`${base}/${draft.section}/${draft.slug}`,{redirect:'manual'});
 assert.equal(response.status,404,'draft route '+draft.slug);
}
assert.equal((await fetch(base+'/prestations/inconnue')).status,404);
const sitemap=await(await fetch(base+'/sitemap.xml')).text();
const locations=[...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
assert.equal(locations.length,routes.length-2);
assert.equal(new Set(locations).size,locations.length);
for(const route of routes.filter(r=>!['/mentions-legales','/politique-cookies'].includes(r)))assert.ok(locations.includes(origin+(route==='/'?'':route))||locations.includes(origin+route),route+' sitemap');
assert.ok(!sitemap.includes('lastmod'),'no artificial update dates');
const google=await fetch(base+'/google858f8f08aecc6f3b.html',{redirect:'manual'});
assert.equal(google.status,200);assert.equal(google.headers.get('location'),null);
const googleBytes=Buffer.from(await google.arrayBuffer());
assert.ok(googleBytes.equals(await readFile('public/google858f8f08aecc6f3b.html')));
assert.equal(createHash('sha256').update(googleBytes).digest('hex'),'98f29d15b643b202ecc8d4fc9d63bc51c2a915efa13631d820fb797fb07198d1');
const prefilled=await(await fetch(base+'/contact?projet=decapage-volets-bois')).text();
assert.ok(prefilled.includes('Projet : Volets en bois.'));
assert.ok(/<option[^>]*selected=""[^>]*>Bois<\/option>/.test(prefilled));
assert.ok(/<option[^>]*selected=""[^>]*>Aérogommage<\/option>/.test(prefilled));
const unsafe=await(await fetch(base+'/contact?projet=%3Cscript%3E')).text();assert.ok(!unsafe.includes('Projet : &lt;script'));
for(const resource of resources){const res=await fetch(base+resource);assert.equal(res.status,200,'resource '+resource);}
const baseline=(await readFile('components/before-after-slider.tsx','utf8')).includes('setPointerCapture');assert.ok(baseline,'existing slider interaction retained');
const result={pages:routes.length,indexable:locations.length,planned404:registry.filter(p=>p.status!=='published').length,orphanPages:routes.length-visited.size,uniqueTitles:titles.size,uniqueDescriptions:descriptions.size,uniqueH1:headings.size,checkedResources:resources.size,googleValidation:'200, exact bytes and SHA256 preserved',formPrefill:'passed',localPageResponseMs:{min:Math.round(Math.min(...times)),max:Math.round(Math.max(...times))},coreWebVitals:'Not measured; real browser and field data required'};
await writeFile('lib/seo/verification.json',JSON.stringify(result,null,2)+'\n');
console.log(result);
