export const DEFAULTS={seed:'meridian',size:384,freq:3,octaves:6,persistence:.5,lacunarity:2,mountain:.4,water:.42,moisture:.5,temperature:.5,contour:.08};
export const RANGES={size:[128,512,128],freq:[1,8,.25],octaves:[1,8,1],persistence:[.2,.8,.05],lacunarity:[1.5,3,.1],mountain:[0,1,.05],water:[0,.8,.01],moisture:[0,1,.05],temperature:[0,1,.05],contour:[.02,.2,.01]};
function noise(seed){let s=2166136261;for(const c of seed)s=Math.imul(s^c.charCodeAt(0),16777619);
const at=(x,y)=>{let h=Math.imul(x,374761393)^Math.imul(y,668265263)^s;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
return(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g),a=at(i,j),b=at(i,j+1);return(a+(at(i+1,j)-a)*u)*(1-v)+(b+(at(i+1,j+1)-b)*u)*v}}
export function generate(p){const n=p.size,h=new Float32Array(n*n),m=new Float32Array(n*n),N=noise(p.seed),M=noise(p.seed+'~wet');let lo=1e9,hi=-1e9;
for(let y=0;y<n;y++)for(let x=0;x<n;x++){let a=1,f=p.freq,sum=0,ridge=0,norm=0;for(let o=0;o<p.octaves;o++){const v=N(x/n*f+o*17,y/n*f+o*31);sum+=v*a;ridge+=(1-Math.abs(2*v-1))**2*a;norm+=a;a*=p.persistence;f*=p.lacunarity}
const i=y*n+x,e=(sum*(1-p.mountain)+ridge*p.mountain)/norm;h[i]=e;lo=Math.min(lo,h[i]);hi=Math.max(hi,h[i]);m[i]=Math.max(0,Math.min(1,M(x/n*4,y/n*4)+p.moisture-.5))}
for(let i=0;i<h.length;i++)h[i]=(h[i]-lo)/(hi-lo||1);return{n,h,m}}
export const temperature=(t,p,i)=>p.temperature+.35*(Math.floor(i/t.n)/t.n-.5)-.45*Math.max(0,t.h[i]-p.water);
export function biome(t,p,i){const h=t.h[i],m=t.m[i],c=temperature(t,p,i);if(h<p.water)return'Water';if(c<.25)return'Snow';if(h>.8)return'Rock';if(c<.4)return'Tundra';if(m<.3)return'Desert';if(m>.65)return c>.6?'Rainforest':'Forest';return'Grassland'}
/* D8 flow: each land cell drains to its steepest lower neighbour. Pits end as sinks. */
export function flow(t,water){const{n,h}=t,acc=new Float32Array(n*n).fill(1),down=new Int32Array(n*n).fill(-1),order=Array.from(h.keys()).sort((a,b)=>h[b]-h[a]);
for(const i of order){if(h[i]<water)continue;const x=i%n,y=i/n|0;let best=0;for(let dy=-1;dy<2;dy++)for(let dx=-1;dx<2;dx++){const X=x+dx,Y=y+dy;if(X<0||Y<0||X>=n||Y>=n)continue;const j=Y*n+X,d=(h[i]-h[j])/Math.hypot(dx,dy);if(d>best){best=d;down[i]=j}}
if(down[i]>=0)acc[down[i]]+=acc[i]}return{acc,down}}
export function stats(t,p){const{n,h}=t,hist=Array(20).fill(0),biomes={};let min=1,max=0,sum=0,wet=0,slope=0;
h.forEach((v,i)=>{min=Math.min(min,v);max=Math.max(max,v);sum+=v;if(v<p.water)wet++;hist[Math.min(19,v*20|0)]++;const b=biome(t,p,i);biomes[b]=(biomes[b]||0)+1;if(i%n<n-1&&i<n*n-n)slope+=Math.atan(Math.hypot(h[i+1]-v,h[i+n]-v)*n/4)});
return{min,max,mean:sum/h.length,water:wet/h.length,slope:slope/(n-1)**2*180/Math.PI,hist,biomes}}
export const MODES=['Elevation','Topographic','Satellite','Geological','Climate','Biome','Hydrology','Monochrome','Night Survey','Expedition'];
export function validate(d){if(!d||d.app!=='ATLAS'||!d.params||typeof d.params.seed!=='string'||d.params.seed.length>80)throw Error('Not an ATLAS world file.');
const p={seed:d.params.seed};for(const[k,[a,b,s]]of Object.entries(RANGES)){const v=d.params[k];if(!Number.isFinite(v)||v<a||v>b||((k==='size'||k==='octaves')&&v%s))throw Error('Invalid value for '+k);p[k]=v}
if(!Array.isArray(d.edits)||!d.edits.every(e=>Array.isArray(e)&&Number.isInteger(e[0])&&e[0]>=0&&e[0]<p.size**2&&e[1]>=0&&e[1]<=1))throw Error('Invalid terrain edits.');const v=d.view||{};if(v.tint!=null&&!/^#[0-9a-f]{6}$/i.test(v.tint))throw Error('Invalid palette colour.');
const view={mode:MODES.includes(v.mode)?v.mode:'Elevation',contours:v.contours!==false,shade:v.shade!==false,rivers:v.rivers!==false,grid:v.grid===true,tint:v.tint??null,preset:String(v.preset??'').slice(0,40),name:String(v.name??'').slice(0,80)};const ns=d.notes??[];if(!Array.isArray(ns)||ns.length>200||!ns.every(o=>o&&o.x>=0&&o.x<=1&&o.y>=0&&o.y<=1&&typeof o.text==='string'&&typeof o.type==='string'))throw Error('Invalid annotations.');
const notes=ns.map(o=>({x:o.x,y:o.y,text:o.text.slice(0,60),type:o.type.slice(0,20),hidden:o.hidden===true}));return{params:p,edits:d.edits,view,notes}}
/* Connected regions of at least 8 cells. A lake is water that does not touch the map edge. */
export function bodies({n,h},water){const seen=new Uint8Array(n*n);let lakes=0,islands=0;
for(let s=0;s<n*n;s++){if(seen[s])continue;const wet=h[s]<water,q=[s];let edge=false;seen[s]=1;
for(let k=0;k<q.length;k++){const i=q[k],x=i%n,y=i/n|0;if(!x||!y||x===n-1||y===n-1)edge=true;for(const j of[x?i-1:-1,x<n-1?i+1:-1,i-n,i+n])if(j>=0&&j<n*n&&!seen[j]&&(h[j]<water)===wet){seen[j]=1;q.push(j)}}
if(q.length>=8){if(!wet)islands++;else if(!edge)lakes++}}return{lakes,islands}}
