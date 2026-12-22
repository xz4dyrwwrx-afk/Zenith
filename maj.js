// Lancé chaque jour par GitHub : comètes (Minor Planet Center) + catalogue d'étoiles (d3-celestial, licence BSD-3)
const fs=require('fs'),A=require('./astro.js');fs.mkdirSync('data',{recursive:true});
const D3='https://raw.githubusercontent.com/ofrohn/d3-celestial/master/data/';
const get=async(u,t)=>{const r=await fetch(u,{headers:{'User-Agent':'voute-app'},signal:AbortSignal.timeout(60000)});if(!r.ok)throw Error(r.status+' '+u);return t?r.text():r.json()};
function comets(txt,now){const j=A.jdOf(now),L=txt.split('\n').map(A.parseMPC).filter(c=>c&&Math.abs(c.T-j)<1100).map(c=>{let b=99;for(let t=j-30;t<j+400;t+=15)b=Math.min(b,A.comet(c,t).mag);return{c,b}}).filter(x=>x.b<17).sort((a,b)=>a.b-b.b).slice(0,150);
 if(!L.length)throw Error('aucune comète lue');return{updated:new Date(now).toISOString(),comets:L.map(x=>x.c)}}
const stars=g=>({stars:g.features.map(f=>[...f.geometry.coordinates,+f.properties.mag,parseFloat(f.properties.bv)||.5])});
const lines=g=>({lines:g.features.flatMap(f=>f.geometry.coordinates)});
// Images DSS2 couleur : reprises du site déjà en ligne, sinon demandées au CDS (Strasbourg)
const CDS=['https://alasky.cds.unistra.fr','https://alaskybis.cds.unistra.fr'];
const jpg=async u=>{const r=await fetch(u,{headers:{'User-Agent':'zenith-app'},signal:AbortSignal.timeout(45000)});if(!r.ok)throw Error(r.status);const b=Buffer.from(await r.arrayBuffer());if(b.length<1500||b[0]!==255||b[1]!==216)throw Error('pas un JPEG');return b};
const hm=s=>{const v=Math.abs(s),d=Math.floor(v/100);return(d+(v-d*100)/60)*(String(s)[0]==='-'?-1:1)};
function plan(){return require('./data.js').DSO_RAW.split('\n').map(l=>{const p=l.split('|'),z=Math.max(.3,+(p[7]*1.8/60).toFixed(2));return{id:p[0],s:p[0].toLowerCase().replace(/[^a-z0-9]+/g,'-'),ra:(hm(p[4])*15).toFixed(4),de:hm(p[5]).toFixed(4),c:z>4?0:z}})}
async function images(site,limit=15*60000){fs.mkdirSync('img',{recursive:true});const t0=Date.now(),P=plan(),old=site?await get(site+'/data/img.json').catch(()=>null):null,ok={},Q=P.flatMap(o=>[[o,'w',7,700],...(o.c?[[o,'c',o.c,600]]:[])]);let by=0,neuf=0,ko=0;
 await Promise.all(Array.from({length:4},async()=>{while(Q.length){const[o,k,f,n]=Q.shift(),F=`img/${o.s}-${k}.jpg`;let b=null;if(old&&old.o&&old.o[o.id])b=await jpg(site+'/'+F).catch(()=>null);
  for(let i=0;!b&&i<3&&Date.now()-t0<limit;i++){b=await jpg(`${CDS[i%2]}/hips-image-services/hips2fits?hips=CDS%2FP%2FDSS2%2Fcolor&width=${n}&height=${n}&fov=${f}&projection=TAN&coordsys=icrs&ra=${o.ra}&dec=${o.de}&format=jpg`).catch(()=>null);if(b)neuf++;else await new Promise(r=>setTimeout(r,1500*(i+1)))}
  if(b){fs.writeFileSync(F,b);by+=b.length;ok[o.id+k]=1}else ko++}}));
 const R={mb:+(by/1048576).toFixed(1),o:{}};for(const o of P)if(ok[o.id+'w'])R.o[o.id]=[o.s,ok[o.id+'c']?o.c:0];console.log('images',Object.keys(R.o).length,'objets,',neuf,'nouvelles,',ko,'manquantes,',R.mb,'Mo');if(!Object.keys(R.o).length)throw Error('aucune image');return R}
async function run(){const J=[['comets',async()=>comets(await get('https://www.minorplanetcenter.net/iau/MPCORB/CometEls.txt',1),Date.now())],['stars',async()=>stars(await get(D3+'stars.6.json'))],['lines',async()=>lines(await get(D3+'constellations.lines.json'))],['img',()=>images(process.env.SITE)]];
 for(const[n,f]of J){let d;try{d=await f()}catch(e){console.log(n,'échec :',e.message);if(n==='img')continue;try{d=await get(`${process.env.SITE}/data/${n}.json`);console.log(n,'version précédente gardée')}catch(_){continue}}fs.writeFileSync(`data/${n}.json`,JSON.stringify(d));console.log(n,'ok')}}
if(require.main===module)run();module.exports={comets,stars,lines,images,plan};
