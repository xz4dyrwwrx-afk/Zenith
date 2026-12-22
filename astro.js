// Moteur astronomique. Vecteurs en équatorial J2000 sauf mention contraire. Angles en radians.
const R=Math.PI/180, TAU=2*Math.PI, OBL=23.4392911*R;
const mod=(a,b)=>((a%b)+b)%b;
const jdOf=ms=>ms/86400000+2440587.5, msOf=jd=>(jd-2440587.5)*86400000;
const vec=(ra,de)=>[Math.cos(de)*Math.cos(ra),Math.cos(de)*Math.sin(ra),Math.sin(de)];
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2], len=a=>Math.hypot(a[0],a[1],a[2]);
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]], unit=a=>{const l=len(a);return[a[0]/l,a[1]/l,a[2]/l]};
const mul=(m,v)=>[dot(m[0],v),dot(m[1],v),dot(m[2],v)], tr=m=>[0,1,2].map(i=>[m[0][i],m[1][i],m[2][i]]);
const mm=(a,b)=>{const t=tr(b);return a.map(r=>t.map(c=>dot(r,c)))};
const radec=v=>({ra:mod(Math.atan2(v[1],v[0]),TAU),de:Math.asin(v[2]/len(v))});
const sep=(a,b)=>Math.acos(Math.max(-1,Math.min(1,dot(unit(a),unit(b)))));
const ecl2eq=v=>{const c=Math.cos(OBL),s=Math.sin(OBL);return[v[0],c*v[1]-s*v[2],s*v[1]+c*v[2]]};
// Précession J2000 -> date
function prec(jd){const T=(jd-2451545)/36525,s=R/3600,z=(2306.2181*T+1.09468*T*T)*s,ze=(2306.2181*T+.30188*T*T)*s,t=(2004.3109*T-.42665*T*T)*s;
 const c=Math.cos,n=Math.sin;return[[c(ze)*c(t)*c(z)-n(ze)*n(z),-n(ze)*c(t)*c(z)-c(ze)*n(z),-n(t)*c(z)],[c(ze)*c(t)*n(z)+n(ze)*c(z),-n(ze)*c(t)*n(z)+c(ze)*c(z),-n(t)*n(z)],[c(ze)*n(t),-n(ze)*n(t),c(t)]]}
const gmst=jd=>{const d=jd-2451545,T=d/36525;return mod(280.46061837+360.98564736629*d+.000387933*T*T,360)*R};
// Matrice équatorial-de-date -> Est, Nord, Zénith
function enuOfDate(jd,lat,lon){const t=gmst(jd)+lon*R,p=lat*R,c=Math.cos(t),s=Math.sin(t);
 return[[-s,c,0],[-Math.sin(p)*c,-Math.sin(p)*s,Math.cos(p)],[Math.cos(p)*c,Math.cos(p)*s,Math.sin(p)]]}
const enuM=(jd,lat,lon)=>mm(enuOfDate(jd,lat,lon),prec(jd));
const altaz=e=>({alt:Math.asin(e[2]/len(e)),az:mod(Math.atan2(e[0],e[1]),TAU)});
// Planètes : éléments JPL (1800-2050) a,e,I,L,peri,noeud + variations par siècle
const EL={Mercure:[.38709927,.20563593,7.00497902,252.2503235,77.45779628,48.33076593,.00000037,.00001906,-.00594749,149472.67411175,.16047689,-.12534081],
'Vénus':[.72333566,.00677672,3.39467605,181.9790995,131.60246718,76.67984255,.0000039,-.00004107,-.0007889,58517.81538729,.00268329,-.27769418],
Terre:[1.00000261,.01671123,-.00001531,100.46457166,102.93768193,0,.00000562,-.00004392,-.01294668,35999.37244981,.32327364,0],
Mars:[1.52371034,.0933941,1.84969142,-4.55343205,-23.94362959,49.55953891,.00001847,.00007882,-.00813131,19140.30268499,.44441088,-.29257343],
Jupiter:[5.202887,.04838624,1.30439695,34.39644051,14.72847983,100.47390909,-.00011607,-.00013253,-.00183714,3034.74612775,.21252668,.20469106],
Saturne:[9.53667594,.05386179,2.48599187,49.95424423,92.59887831,113.66242448,-.0012506,-.00050991,.00193609,1222.49362201,-.41897216,-.28867794],
Uranus:[19.18916464,.04725744,.77263783,313.23810451,170.9542763,74.01692503,-.00196176,-.00004397,-.00242939,428.48202785,.40805281,.04240589],
Neptune:[30.06992276,.00859048,1.77004347,-55.12002969,44.96476227,131.78422574,.00026291,.00005105,.00035372,218.45945325,-.32241464,-.00508664]};
function orient(x,y,w,om,i){const c=Math.cos,s=Math.sin;
 return[(c(w)*c(om)-s(w)*s(om)*c(i))*x+(-s(w)*c(om)-c(w)*s(om)*c(i))*y,(c(w)*s(om)+s(w)*c(om)*c(i))*x+(-s(w)*s(om)+c(w)*c(om)*c(i))*y,s(w)*s(i)*x+c(w)*s(i)*y]}
function helio(n,jd){const T=(jd-2451545)/36525,p=EL[n],q=[0,1,2,3,4,5].map(i=>p[i]+p[i+6]*T),[a,e,I,L,P,O]=q;
 const M=(mod(L-P+180,360)-180)*R;let E=M+e*Math.sin(M);for(let k=0;k<8;k++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
 return ecl2eq(orient(a*(Math.cos(E)-e),a*Math.sqrt(1-e*e)*Math.sin(E),(P-O)*R,O*R,I*R))}
const MAG={Mercure:[-.42,.038],'Vénus':[-4.4,.0009],Mars:[-1.52,.016],Jupiter:[-9.4,.005],Saturne:[-8.88,.044],Uranus:[-7.19,0],Neptune:[-6.87,0]};
const DIAM={Mercure:6.74,'Vénus':16.92,Mars:9.36,Jupiter:196.94,Saturne:165.6,Uranus:70.5,Neptune:68.3}; // secondes d'arc à 1 UA
function geo(f,jd){const E=helio('Terre',jd);let h=f(jd),d=len(sub(h,E));h=f(jd-d*.0057755);const g=sub(h,E);return{v:unit(g),d:len(g),r:len(h),h,E}}
function planet(n,jd){const o=geo(t=>helio(n,t),jd),RE=len(o.E),ph=Math.acos(Math.max(-1,Math.min(1,(o.r**2+o.d**2-RE**2)/(2*o.r*o.d))))/R,m=MAG[n];
 let mag=m[0]+5*Math.log10(o.r*o.d)+m[1]*ph;if(n==='Vénus')mag+=2.39e-4*ph*ph-6.5e-7*ph**3;if(n==='Mercure')mag+=-2.73e-4*ph*ph+2e-6*ph**3;if(n==='Saturne')mag-=.5;
 return{...o,mag,phase:(1+Math.cos(ph*R))/2,diam:DIAM[n]/o.d}}
function sun(jd){const E=helio('Terre',jd);return{v:unit(E.map(x=>-x)),d:len(E)}}
// Lune (Meeus, termes principaux), position topocentrique si lat/lon fournis
function moon(jd,lat,lon){const T=(jd+.0008-2451545)/36525,L=218.3164477+481267.88123421*T,D=(297.8501921+445267.1114034*T)*R,M=(357.5291092+35999.0502909*T)*R,m=(134.9633964+477198.8675055*T)*R,F=(93.272095+483202.0175233*T)*R,s=Math.sin,c=Math.cos;
 const l=L+6.288774*s(m)+1.274027*s(2*D-m)+.658314*s(2*D)+.213618*s(2*m)-.185116*s(M)-.114332*s(2*F)+.058793*s(2*D-2*m)+.057066*s(2*D-M-m)+.053322*s(2*D+m)+.045758*s(2*D-M)-.040923*s(M-m)-.03472*s(D)-.030383*s(M+m)+.015327*s(2*D-2*F)-.012528*s(m+2*F)+.01098*s(m-2*F)+.010675*s(4*D-m)+.010034*s(3*m)+.008548*s(4*D-2*m)-.007888*s(2*D+M-m)-.006766*s(2*D+M)-.005163*s(D-m);
 const b=5.128122*s(F)+.280602*s(m+F)+.277693*s(m-F)+.173237*s(2*D-F)+.055413*s(2*D-m+F)+.046271*s(2*D-m-F)+.032573*s(2*D+F)+.017198*s(2*m+F)+.009266*s(2*D+m-F)+.008822*s(2*m-F)+.008216*s(2*D-M-F)+.004324*s(2*D-2*m-F);
 const r=385000.56-20905.355*c(m)-3699.111*c(2*D-m)-2955.968*c(2*D)-569.925*c(2*m)+48.888*c(M)+246.158*c(2*D-2*m)-152.138*c(2*D-M-m)-170.733*c(2*D+m)-204.586*c(2*D-M)-129.62*c(M-m)+108.743*c(D)+104.755*c(M+m);
 const e=(23.4393-.0130042*T)*R,lo=l*R,la=b*R,x=r*c(la)*c(lo),y0=r*c(la)*s(lo),z0=r*s(la);let g=[x,c(e)*y0-s(e)*z0,s(e)*y0+c(e)*z0];
 const su=sun(jd),P=tr(prec(jd)),v0=mul(P,g),el=sep(v0,su.v);
 if(lat!=null){const o=site(jd,lat,lon);g=sub(g,o)}
 const v=mul(P,g);return{v:unit(v),km:len(v),illum:(1-Math.cos(el))/2,el,age:mod(l-su_lon(jd),360)}}
function su_lon(jd){const v=mul(prec(jd),sun(jd).v),e=OBL;return mod(Math.atan2(v[1]*Math.cos(e)+v[2]*Math.sin(e),v[0])/R,360)}
function site(jd,lat,lon,h=.1){const t=gmst(jd)+lon*R,p=lat*R,f=1/298.257,C=1/Math.sqrt(Math.cos(p)**2+(1-f)**2*Math.sin(p)**2),S=(1-f)**2*C;
 return[(6378.137*C+h)*Math.cos(p)*Math.cos(t),(6378.137*C+h)*Math.cos(p)*Math.sin(t),(6378.137*S+h)*Math.sin(p)]}
// Comètes : variables universelles, valable pour toute excentricité
const GM=.01720209895**2;
function stumpff(x){let c1=0,c2=0,c3=0,t=1;for(let k=0;k<28;k++){c1+=t/fact(2*k+1);c2+=t/fact(2*k+2);c3+=t/fact(2*k+3);t*=-x}return[c1,c2,c3]}
const FA=[1];function fact(n){while(FA.length<=n)FA.push(FA[FA.length-1]*FA.length);return FA[n]}
function cometH(c,jd){let t=jd-c.T;const al=GM*(1-c.e)/c.q;if(c.e<1){const P=TAU*Math.sqrt((c.q/(1-c.e))**3/GM);t=mod(t+P/2,P)-P/2}
 const f=s=>{const[,,c3]=stumpff(al*s*s);return c.q*s+GM*c.e*s**3*c3-t};let lo=-1,hi=1;while(f(lo)>0)lo*=1.5;while(f(hi)<0)hi*=1.5;
 let s=(lo+hi)/2;for(let k=0;k<60;k++){const v=f(s);if(v>0)hi=s;else lo=s;const[,c2]=stumpff(al*s*s);let n=s-v/(c.q+GM*c.e*s*s*c2);if(!(n>lo&&n<hi))n=(lo+hi)/2;if(Math.abs(n-s)<1e-9*(1+Math.abs(s))){s=n;break}s=n}
 const[c1,c2]=stumpff(al*s*s);return ecl2eq(orient(c.q-GM*s*s*c2,s*c1*Math.sqrt(GM*c.q*(1+c.e)),c.w*R,c.om*R,c.i*R))}
function comet(c,jd){const o=geo(t=>cometH(c,t),jd);o.mag=c.H+5*Math.log10(o.d)+c.K*Math.log10(o.r);return o}
// ISS : éléments moyens + J2 (précision de quelques dizaines de km sur quelques jours)
function parseTLE(a,b){a=a.trim();b=b.trim();if(a[0]!=='1'||b[0]!=='2'||b.length<63)return null;const y=+a.slice(18,20),day=+a.slice(20,32);
 const o={ep:jdOf(Date.UTC(y<57?2000+y:1900+y,0,1))+day-1,nd:+a.slice(33,43),i:+b.slice(8,16)*R,om:+b.slice(17,25)*R,e:+('.'+b.slice(26,33).trim()),w:+b.slice(34,42)*R,M:+b.slice(43,51)*R,n:+b.slice(52,63)};
 return Object.values(o).some(v=>!isFinite(v))?null:o}
function sat(s,jd){const dt=jd-s.ep,n=s.n*TAU,a=(398600.4418/((n/86400)**2))**(1/3),p=a*(1-s.e**2),k=1.5*.00108263*(6378.137/p)**2*n,ci=Math.cos(s.i);
 const om=s.om-k*ci*dt,w=s.w+k*(2-2.5*Math.sin(s.i)**2)*dt,M=mod(s.M+n*dt+TAU*s.nd*dt*dt,TAU);let E=M;for(let j=0;j<6;j++)E-=(E-s.e*Math.sin(E)-M)/(1-s.e*Math.cos(E));
 const g=orient(a*(Math.cos(E)-s.e),a*Math.sqrt(1-s.e**2)*Math.sin(E),w,om,s.i);return{g,a,period:1440/s.n}}
function satLook(s,jd,lat,lon){const o=sat(s,jd),d=sub(o.g,site(jd,lat,lon)),e=mul(enuOfDate(jd,lat,lon),d),u=mul(prec(jd),sun(jd).v),pr=dot(o.g,u);
 const lit=pr>0||Math.sqrt(Math.max(0,dot(o.g,o.g)-pr*pr))>6378,q=radec(o.g);return{e:unit(e),km:len(d),...altaz(e),lit,h:len(o.g)-6371,slat:q.de/R,slon:mod((q.ra-gmst(jd))/R+180,360)-180}}
function passes(s,jd0,days,lat,lon){const out=[],st=20/86400;let cur=null;for(let t=jd0;t<jd0+days;t+=cur?st:st*2){const o=sat(s,t),up=dot(o.g,site(t,lat,lon))/6371/6371;
  if(up<.9){if(cur){fin();}continue}
  const l=satLook(s,t,lat,lon);if(l.alt>10*R){if(!cur)cur={a:t,az0:l.az,max:-1};if(l.alt>cur.max){cur.max=l.alt;cur.tm=t;cur.km=l.km;cur.azm=l.az}if(l.lit)cur.lit=(cur.lit||0)+1;cur.b=t;cur.az1=l.az}else if(cur)fin()}
 function fin(){cur.sun=altaz(mul(enuM(cur.tm,lat,lon),sun(cur.tm).v)).alt;cur.vis=cur.lit>1&&cur.sun<-5*R;if(cur.vis&&cur.max<.99)cur.mag=-1.8+5*Math.log10(cur.km/1000);else cur.mag=-3.5;out.push(cur);cur=null}
 return out}
// Pollution lumineuse : loi de Walker
function skyGlow(lat,lon,C){let I=0;for(const c of C){const dx=(lon-c.lon)*111.3*Math.cos(lat*R),dy=(lat-c.lat)*111.2,r=10*(c.pop/1000)**.23,d=Math.sqrt(dx*dx+dy*dy+r*r);if(d<250)I+=.01*c.pop*1000/d**2.5}return 21.95-2.5*Math.log10(1+I)}
const bortle=q=>q>=21.85?1:q>=21.7?2:q>=21.4?3:q>=20.6?4:q>=19.8?5:q>=19.1?6:q>=18.5?7:q>=17.8?8:9;
// Éléments MPC (une ligne CometEls.txt)
function parseMPC(l){const f=(a,b)=>+l.slice(a-1,b),y=f(15,18),m=f(20,21),d=f(23,29),q=f(31,39),e=f(42,49),w=f(52,59),om=f(62,69),i=f(72,79);if(![y,m,d,q,e,w,om,i].every(isFinite)||!q||!y)return null;
 return{name:l.slice(102,158).trim()||l.slice(0,12).trim(),q,e,i,om,w,T:jdOf(Date.UTC(y,m-1,1))+d-1,H:l.slice(91,95).trim()?f(92,95):12,K:2.5*(l.slice(96,100).trim()?f(97,100):4)}}
if(typeof module!=='undefined')module.exports={R,jdOf,msOf,vec,radec,sep,planet,sun,moon,comet,parseTLE,sat,satLook,passes,skyGlow,bortle,altaz,enuM,mul,parseMPC};
