import { writeFile } from 'node:fs/promises';
const url = 'https://geo.api.gouv.fr/communes?fields=nom,code,codeDepartement,codesPostaux,centre,population&format=json&geometry=centre';
const response = await fetch(url, { signal: AbortSignal.timeout(45000) });
if (!response.ok) throw new Error('Geo API HTTP ' + response.status);
const communes = await response.json();
const origin = communes.find(c => c.code === '83061');
if (!origin || communes.length < 30000) throw new Error('Incomplete geography response');
function distance(city) {
 const [lon1, lat1] = origin.centre.coordinates.map(v=>v*Math.PI/180);
 const [lon2, lat2] = city.centre.coordinates.map(v=>v*Math.PI/180);
 const a = Math.sin((lat2-lat1)/2)**2 + Math.cos(lat1)*Math.cos(lat2)*Math.sin((lon2-lon1)/2)**2;
 return 6371.0088*2*Math.asin(Math.sqrt(Math.min(1,a)));
}
const rows=communes.filter(c=>c.centre?.coordinates?.length===2).map(c=>({...c,distanceKm:distance(c)})).filter(c=>c.distanceKm<=100).sort((a,b)=>a.distanceKm-b.distanceKm);
const studiedNames = 'Fréjus|Saint-Raphaël|Puget-sur-Argens|Roquebrune-sur-Argens|Les Adrets-de-l’Estérel|Sainte-Maxime|Saint-Tropez|Ramatuelle|Gassin|Cogolin|Grimaud|La Croix-Valmer|Cavalaire-sur-Mer|Le Muy|Draguignan|Trans-en-Provence|Les Arcs|Vidauban|Lorgues|Le Luc|Fayence|Tourrettes|Montauroux|Callian|Seillans|Bagnols-en-Forêt|Brignoles|Hyères|Toulon|La Garde|La Valette-du-Var|La Seyne-sur-Mer|Sanary-sur-Mer|Bandol|Le Lavandou|Bormes-les-Mimosas|Saint-Cyr-sur-Mer|Mandelieu-la-Napoule|Théoule-sur-Mer|Cannes|Le Cannet|Mougins|Grasse|Pégomas|Auribeau-sur-Siagne|Vallauris|Antibes|Valbonne|Biot|Villeneuve-Loubet|Cagnes-sur-Mer|Saint-Laurent-du-Var|Nice|Vence|Saint-Paul-de-Vence|Carros|La Trinité|Villefranche-sur-Mer|Beaulieu-sur-Mer|Saint-Jean-Cap-Ferrat|Menton'.split('|');
const normalize = name => name.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/gi,'').toLowerCase();
const studied = studiedNames.map(name=>{
 const match=communes.find(c=>['83','06'].includes(c.codeDepartement)&&normalize(c.nom)===normalize(name));
 if(!match) throw new Error('Unresolved requested locality: '+name);
 return {...match,distanceKm:distance(match)};
});
await writeFile('lib/seo/communes.json', JSON.stringify({source:url,retrievedAt:new Date().toISOString(),method:'Haversine; Earth mean radius 6371.0088 km; geographic commune centres; metropolitan and overseas French communes returned by API',reference:origin,totalFetched:communes.length,communes:rows,studied,aliases:[{name:'Golfe-Juan',commune:'Vallauris',code:'06155'},{name:'Juan-les-Pins',commune:'Antibes',code:'06004'}]},null,2)+'\n');
console.log(JSON.stringify({fetched:communes.length,within100km:rows.length,departments:[...new Set(rows.map(c=>c.codeDepartement))],reference:origin.centre}));
