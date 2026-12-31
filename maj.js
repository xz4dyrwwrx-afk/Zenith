// Lancé chaque jour par GitHub : comètes (Minor Planet Center) + catalogue d'étoiles (d3-celestial, licence BSD-3)
const fs=require('fs'),A=require('./astro.js');fs.mkdirSync('data',{recursive:true});
const D3='https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/';
const get=async(u,t)=>{const r=await fetch(u,{headers:{'User-Agent':'voute-app'},signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error(r.status+' '+u);return t?r.text():r.json()};
function comets(txt,now){const j=A.jdOf(now),L=txt.split('\n').map(A.parseMPC).filter(c=>c&&Math.abs(c.T-j)<1100).map(c=>{let b=99;for(let t=j-30;t<j+400;t+=15)b=Math.min(b,A.comet(c,t).mag);return{c,b}}).filter(x=>x.b<17).sort((a,b)=>a.b-b.b).slice(0,150);
 if(!L.length)throw Error('aucune comète lue');return{updated:new Date(now).toISOString(),comets:L.map(x=>x.c)}}
const stars=g=>({stars:g.features.map(f=>[...f.geometry.coordinates,+f.properties.mag,parseFloat(f.properties.bv)||.5])});
const lines=g=>({lines:g.features.flatMap(f=>f.geometry.coordinates),ids:g.features.flatMap(f=>f.geometry.coordinates.map(()=>f.id))});
async function run(){const J=[['comets',async()=>comets(await get('https://www.minorplanetcenter.net/iau/MPCORB/CometEls.txt',1),Date.now())],['stars',async()=>stars(await get(D3+'stars.6.json'))],['lines',async()=>lines(await get(D3+'constellations.lines.json'))]];
 for(const[n,f]of J){let d;try{d=await f()}catch(e){console.log(n,'échec :',e.message);try{d=await get(`${process.env.SITE}/data/${n}.json`);console.log(n,'version précédente gardée')}catch(_){continue}}fs.writeFileSync(`data/${n}.json`,JSON.stringify(d));console.log(n,'ok')}}
if(require.main===module)run();module.exports={comets,stars,lines};
