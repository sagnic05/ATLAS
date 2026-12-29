import{step as back}from'./history.js';
import{session,kv,migrate,newId}from'./store.js';
import{CAMS,drawMesh,hidden}from'./iso.js';
import{PRESETS}from'./presets.js';
import{bodies}from'./engine.js';
import{DEFAULTS,RANGES,generate,biome,temperature,flow,stats,validate}from'./engine.js';
const $=id=>document.getElementById(id),C=$('map'),g=C.getContext('2d'),off=document.createElement('canvas'),KEY='atlas-worlds';
let p={...DEFAULTS},t,base,riv,undo=[],redo=[],view={z:1,x:0,y:0},ruler=[],drag,target,dirty=false,timer;
const say=s=>$('msg').textContent=s;
let tint=null,preset='',iso=false,rot=0,hover;
const TOGGLES=['contours','shade','rivers','grid'];
const look=()=>({mode:$('mode').value,tint,preset,name:$('name').textContent,...Object.fromEntries(TOGGLES.map(k=>[k,$(k).checked]))});
const hex=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));
const BIOME={Water:'#2c5560',Snow:'#eeeae0',Rock:'#8a7d70',Tundra:'#9c9a80',Desert:'#d0ad6e',Rainforest:'#2f5d35',Forest:'#4f7042',Grassland:'#93a05a'};
function ramp(v,cols){const s=Math.max(0,Math.min(.999,v))*(cols.length-1),i=s|0,a=hex(cols[i]),b=hex(cols[i+1]);return a.map((c,k)=>c+(b[k]-c)*(s-i))}
function paint(cv,t,p,o,accent){const{n,h}=t,d=new ImageData(n,n);cv.width=cv.height=n;
for(let i=0;i<n*n;i++){const v=h[i],x=i%n,wet=v<p.water;let c;
if(wet)c=ramp(v/p.water,['#102a33','#4b7c80']);else if(o.mode==='Hydrology')c=hex('#bdb6a4');else if(o.mode==='Monochrome')c=ramp(v,['#33332f','#e4ddd0']);else if(o.mode==='Night Survey')c=ramp(v,['#10100f','#40301f','#d97732']);else if(o.mode==='Expedition')c=ramp(v,['#e6d3a8','#c9925a','#7a4b30']);else if(o.mode==='Topographic')c=hex('#e8dcc0');else if(o.mode==='Climate')c=ramp(temperature(t,p,i),['#dfe5e0','#8b9a62','#d9a441','#a83c1f']);else if(o.mode==='Geological')c=hex(['#7a4a32','#b5763f','#c9ad7f','#6d5a4c','#a04a2a','#d8c49a'][(v*14|0)%6]);else if(o.mode==='Biome'||o.mode==='Satellite')c=hex(BIOME[biome(t,p,i)]);else c=ramp((v-p.water)/(1-p.water),['#56633a','#b59a5e',accent||'#8a4f2d','#f1e8d6']);
const e=x<n-1?h[i+1]:v,s=i<n*n-n?h[i+n]:v;
if(o.shade&&!wet){const k=1+Math.max(-.45,Math.min(.45,((v-(x?h[i-1]:v))+(v-(i>=n?h[i-n]:v)))*n*(o.mode==='Satellite'?.09:.06)));c=c.map(q=>q*k)}
if(o.contours&&!wet&&(Math.floor(v/p.contour)!==Math.floor(e/p.contour)||Math.floor(v/p.contour)!==Math.floor(s/p.contour)))c=c.map(q=>q*.55);
if(wet!==(e<p.water)||wet!==(s<p.water))c=[58,35,22];d.data.set([...c,255],i*4)}
const q=cv.getContext('2d');q.putImageData(d,0,0);return q}
function render(){if(!t)return;const q=paint(off,t,p,{mode:$('mode').value,shade:$('shade').checked,contours:$('contours').checked},tint);
if($('rivers').checked){q.strokeStyle='#5f9ea6';q.lineCap='round';const min=t.n*t.n/900;riv.acc.forEach((a,i)=>{const j=riv.down[i];if(a<min||j<0)return;q.lineWidth=Math.min(4,.6*Math.sqrt(a/min));q.beginPath();q.moveTo(i%t.n+.5,(i/t.n|0)+.5);q.lineTo(j%t.n+.5,(j/t.n|0)+.5);q.stroke()})}draw()}
const scale=()=>Math.min(C.width,C.height)/t.n*view.z;
let cam={yaw:CAMS.isometric[0],pitch:CAMS.isometric[1]},moving=false,frame=0,settle;
const later=()=>{frame||=requestAnimationFrame(()=>{frame=0;draw()})};
function drawIso(){const s=Math.min(C.width,C.height)*.68*view.z,c={...cam,ex:+$('ex').value/150},px=off.getContext('2d').getImageData(0,0,t.n,t.n).data;
const{P,height}=drawMesh(g,{t,water:p.water,px,m:moving?48:+prefs.detail,cam:c,size:s,cx:C.width/2+view.x,cy:C.height/2+view.y});
if($('labels').checked)paintNotes(g,(x,y)=>hidden(c,height,x-.5,y-.5)?null:P(x-.5,y-.5,height(x-.5,y-.5)),12)}
function draw(){if(!t)return;C.width=C.clientWidth;C.height=C.clientHeight;if(iso)return drawIso();const s=scale();g.imageSmoothingEnabled=false;g.setTransform(s,0,0,s,C.width/2+view.x-t.n*s/2,C.height/2+view.y-t.n*s/2);g.drawImage(off,0,0);
if(ruler.length){g.strokeStyle='#ff8a2a';g.lineWidth=2/s;g.beginPath();ruler.forEach(([x,y],i)=>{i?g.lineTo(x,y):g.moveTo(x,y);g.fillStyle='#ff8a2a';g.fillRect(x-3/s,y-3/s,6/s,6/s)});g.stroke()}
if($('grid').checked){g.strokeStyle='#f1e8d655';g.lineWidth=1/s;g.beginPath();for(let i=0;i<=t.n;i+=t.n/8){g.moveTo(i,0);g.lineTo(i,t.n);g.moveTo(0,i);g.lineTo(t.n,i)}g.stroke()}
if(hover&&!['pan','ruler','note'].includes($('tool').value)){g.strokeStyle='#ff8a2a';g.lineWidth=1.5/s;g.beginPath();g.arc(...hover,+$('rad').value,0,7);g.stroke()}
g.resetTransform();if($('labels').checked)paintNotes(g,(x,y)=>[C.width/2+view.x+(x-.5)*t.n*s,C.height/2+view.y+(y-.5)*t.n*s],12);g.fillStyle='#f1e8d6';g.fillRect(14,C.height-18,100,3);g.fillText((100/s*384/t.n*.1).toFixed(1)+' simulated km',14,C.height-24)}
function chart(id,vals,line){const c=$(id),q=c.getContext('2d');q.clearRect(0,0,c.width,c.height);const max=line?1:Math.max(...vals);q.fillStyle=q.strokeStyle='#d0631c';q.beginPath();vals.forEach((v,i)=>{const x=i*c.width/vals.length,y=c.height*(1-v/max);line?(i?q.lineTo(x,y):q.moveTo(x,y)):q.fillRect(x,y,c.width/vals.length-1,c.height-y)});line&&q.stroke()}
function analyse(){queueMicrotask(mark);$('cmp').textContent='Compare original';riv=flow(t,p.water);const s=stats(t,p),pc=v=>(v*100).toFixed(1)+'%';$('stats').textContent=`Min / max: ${(s.min*4000|0)} / ${(s.max*4000|0)} m (simulated)\nMean: ${s.mean*4000|0} m\nLand: ${pc(1-s.water)}\nWater: ${pc(s.water)}\nMean slope index: ${s.slope.toFixed(1)}°\n\n`+Object.entries(s.biomes).map(([k,v])=>k+': '+pc(v/t.h.length)).join('\n');const n=bodies(t,p.water);$('stats').textContent+=`\n\nIslands / landmasses (est.): ${n.islands}\nLakes (est.): ${n.lakes}`;chart('hist',s.hist);profile();render()}
let notes=[],held,saver,touched=false,restored=false;
const prefs={detail:'96',auto:true,restore:true,still:false,compass:true,legend:true};try{Object.assign(prefs,JSON.parse(localStorage.getItem('atlas-prefs')||'{}'))}catch{}
let job=0,worker,busy=false;
function build(edits=[],marks=[]){const id=++job,q={...p};busy=true;say('Generating…');worker?.terminate();
const done=r=>{if(id!==job)return;busy=false;t=r;base=t.h.slice();for(const[i,v]of edits)t.h[i]=v;undo=[];redo=[];ruler=[];notes=marks;listNotes();analyse();if(edits.length||marks.length)dirty=restored;restored=false;say('World ready.')},main=()=>setTimeout(()=>id===job&&done(generate(q)),20);
try{worker=new Worker(new URL('./worker.js',import.meta.url),{type:'module'});worker.onmessage=e=>done(e.data);worker.onerror=main;worker.postMessage(q)}catch{main()}}
const edited=()=>t.h.some((v,i)=>v!==base[i]);
const keep=()=>!(dirty&&(edited()||notes.length))||confirm('Discard unsaved terrain edits?');
function regen(next){if(Object.keys(next).every(k=>['water','temperature','contour'].includes(k))){Object.assign(p,next);dirty=true;sync();return analyse()}if(!keep())return sync();Object.assign(p,next);dirty=false;sync();$('name').textContent=p.seed;build()}
function sync(){$('seed').value=p.seed;for(const k in RANGES){$('p-'+k).value=p[k];$('v-'+k).textContent=p[k]}}
for(const[k,[a,b,s]]of Object.entries(RANGES)){const l=document.createElement('label');l.innerHTML=`${k} <output id="v-${k}"></output><input id="p-${k}" type="range" min="${a}" max="${b}" step="${s}">`;$('params').append(l);l.oninput=e=>{$('v-'+k).textContent=e.target.value;clearTimeout(timer);timer=setTimeout(()=>regen({[k]:+e.target.value}),350)}}
for(const[name,desc,cfg,accent]of PRESETS){const b=document.createElement('button'),c=document.createElement('canvas'),q={...DEFAULTS,...cfg,seed:name,size:64};paint(c,generate(q),q,{mode:accent?'Elevation':'Biome',shade:true},accent);b.title=desc;b.append(c,name);b.onclick=()=>{if(!keep())return;dirty=false;tint=accent;if(accent)$('mode').value='Elevation';p={...DEFAULTS,...cfg,seed:name};preset=name;$('name').textContent=name;sync();build();say(desc)};$('presets').append(b)}
function profile(){$('csv').disabled=ruler.length<2;if(ruler.length<2)return chart('prof',[],true);const[[a,b],[c,d]]=ruler,v=Array.from({length:120},(_,i)=>t.h[Math.round(b+(d-b)*i/119)*t.n+Math.round(a+(c-a)*i/119)]);chart('prof',v,true);$('measure').textContent=`Distance: ${(Math.hypot(c-a,d-b)*384/t.n*.1).toFixed(2)} simulated km`}
const cell=e=>{const r=C.getBoundingClientRect(),s=scale();return[(e.clientX-r.left-C.width/2-view.x)/s+t.n/2|0,(e.clientY-r.top-C.height/2-view.y)/s+t.n/2|0]};
const inside=([x,y])=>x>=0&&y>=0&&x<t.n&&y<t.n;
function brush([cx,cy]){const tool=$('tool').value,R=+$('rad').value,k=+$('str').value/100,src=t.h.slice(),n=t.n;
for(let y=Math.max(1,cy-R);y<Math.min(n-1,cy+R);y++)for(let x=Math.max(1,cx-R);x<Math.min(n-1,cx+R);x++){const f=Math.min(1,(1-Math.hypot(x-cx,y-cy)/R)/+$('fall').value);if(f<=0)continue;const i=y*n+x,v=src[i],w=f*f*(3-2*f),to=(a)=>v+(a-v)*w*k*5;
let r=tool==='raise'?v+k*w*.5:tool==='lower'?v-k*w*.5:tool==='smooth'?to((src[i-1]+src[i+1]+src[i-n]+src[i+n])/4):tool==='flatten'?to(target):tool==='water'?to(Math.min(v,p.water-.03)):to(base[i]);t.h[i]=Math.max(0,Math.min(1,r))}render()}
C.onpointerdown=e=>{C.setPointerCapture(e.pointerId);const c=cell(e),tool=iso?'pan':$('tool').value;if(tool==='pan')drag=[e.clientX,e.clientY];else if(!inside(c))return;else if(tool==='note')noteDown(c);else if(tool==='ruler'){if(ruler.length>1)ruler=[];ruler.push(c);profile();draw()}else{undo.push(t.h.slice());if(undo.length>20)undo.shift();redo=[];target=t.h[c[1]*t.n+c[0]];drag='edit';dirty=true;brush(c)}};
C.onpointermove=e=>{const c=cell(e);if(iso){if(drag){const dx=e.clientX-drag[0],dy=e.clientY-drag[1];if(e.shiftKey){view.x+=dx;view.y+=dy}else{cam.yaw=(cam.yaw+dx*.01)%(Math.PI*2);cam.pitch=Math.max(.2,Math.min(Math.PI/2,cam.pitch+dy*.006))}drag=[e.clientX,e.clientY];moving=true;clearTimeout(settle);settle=setTimeout(()=>{moving=false;later()},200);later()}return}hover=c;if(inside(c)){const i=c[1]*t.n+c[0];$('status').textContent=`X ${c[0]}  Y ${c[1]}  ${t.h[i]*4000|0} m  ${biome(t,p,i)}  Zoom ${view.z.toFixed(1)}×  Layer ${$('mode').value}`}
if(drag==='note'){if(inside(c)){held.x=(c[0]+.5)/t.n;held.y=(c[1]+.5)/t.n;draw()}}else if(drag==='edit')brush(c);else if(drag){view.x+=e.clientX-drag[0];view.y+=e.clientY-drag[1];drag=[e.clientX,e.clientY];draw()}else draw()};
C.onpointerup=C.onpointercancel=()=>{if(drag==='edit')analyse();if(drag==='note')mark();drag=null};
const zoom=(f,cx=0,cy=0)=>{const z=Math.max(.5,Math.min(12,view.z*f)),r=z/view.z;view={z,x:cx-(cx-view.x)*r,y:cy-(cy-view.y)*r};draw()};
C.onwheel=e=>{e.preventDefault();const r=C.getBoundingClientRect();zoom(e.deltaY<0?1.15:.87,e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)};
C.onkeydown=e=>{const m={ArrowLeft:[30,0],ArrowRight:[-30,0],ArrowUp:[0,30],ArrowDown:[0,-30]}[e.key];if(m){e.preventDefault();view.x+=m[0];view.y+=m[1];draw()}if(e.key==='+'||e.key==='=')zoom(1.2);if(e.key==='-')zoom(.8)};
function step(from,to){const st={h:t.h,notes};if(!back(from,to,st))return say('Nothing to apply.');notes=st.notes;dirty=true;listNotes();analyse()}
$('undo').onclick=()=>step(undo,redo);$('redo').onclick=()=>step(redo,undo);
$('revert').onclick=()=>{undo.push(t.h.slice());redo=[];t.h.set(base);analyse()};
const world=()=>({app:'ATLAS',notes,schema:2,view:look(),params:{...p},edits:[...t.h.keys()].filter(i=>t.h[i]!==base[i]).map(i=>[i,t.h[i]])});
let lib=null;
const read=()=>{if(!lib)say('Library unavailable. Use Export JSON to keep this world.');return lib};
function list(){$('saves').replaceChildren(...(lib||[]).map(w=>new Option(w.name,w.id)))}
async function write(change){$('auto').textContent='Saving…';try{const next=change(await kv('worlds')||[]);await kv('worlds',next);lib=next;list();$('auto').textContent='Saved';return true}catch{$('auto').textContent='Save failed';say('Storage is full or blocked. The world is still open: use Export JSON.');return false}}
$('save').onclick=async()=>{if(busy)return say('Still generating.');if(!read())return;const name=prompt('World name',p.seed);if(!name)return;const entry={id:newId(),name,...structuredClone(world()),view:{...look(),name}};if(await write(a=>[...a,entry])){$('saves').value=entry.id;$('name').textContent=name;dirty=false;say('World saved.');if(prefs.auto)session(world()).catch(()=>{})}};
migrate(()=>kv('worlds'),v=>kv('worlds',v),(()=>{try{return localStorage.getItem('atlas-worlds')}catch{return null}})()).then(a=>{lib=a;list()}).catch(()=>say('Library unavailable. Use Export JSON to keep worlds.'));
function open(d){const w=validate(d);if(!keep())return;p=w.params;const v=w.view;tint=v.tint;preset=v.preset;$('mode').value=v.mode;TOGGLES.forEach(k=>$(k).checked=v[k]);$('name').textContent=v.name||p.seed;dirty=false;sync();build(w.edits,w.notes)}
const pick=()=>read()?.find(w=>w.id===$('saves').value);
$('load').onclick=()=>{try{const w=pick();w?open(w):say('No saved world selected.')}catch(e){say(e.message)}};
$('ren').onclick=()=>{const w=pick(),name=w&&prompt('New name',w.name);if(name)write(a=>a.map(o=>o.id===w.id?{...o,name}:o))};
$('del').onclick=()=>{const w=pick();if(w&&confirm('Delete '+w.name+'?'))write(a=>a.filter(o=>o.id!==w.id))};
$('dup').onclick=()=>{const w=pick();if(w)write(a=>[...a,{...w,id:newId(),name:w.name+' copy'}])};
const download=(href,name)=>{const a=document.createElement('a');a.href=href;a.download=name;a.click()};
$('png').onclick=()=>{if(busy)return say('Still generating.');const S=+$('res').value;if(S>2048&&!confirm('A 4096 px export uses a lot of memory. Continue?'))return;
const c=document.createElement('canvas'),q=c.getContext('2d'),u=S/100,on=id=>$(id).checked;c.width=c.height=S;q.imageSmoothingEnabled=false;q.drawImage(off,0,0,S,S);
if(on('xn'))paintNotes(q,(x,y)=>[x*S,y*S],u*1.6);
const text=(v,x,y)=>{q.font=`${u*2}px Georgia`;q.lineWidth=u/2;q.strokeStyle='#10100f';q.fillStyle='#f1e6d2';q.strokeText(v,x,y);q.fillText(v,x,y)};
if(on('xt'))text($('name').textContent,u*2,u*4);if(on('xs'))text('Seed: '+p.seed,u*2,u*7);if(on('xc'))text('N ▲',S-u*8,u*4);
if(on('xr')){const w=S/10;q.fillStyle='#f1e6d2';q.fillRect(u*2,S-u*3,w,u/2);text((w/S*38.4).toFixed(1)+' simulated km',u*2,S-u*4)}
if(on('xl')){['#56633a','#b59a5e','#8a4f2d','#f1e8d6'].forEach((k,i)=>{q.fillStyle=k;q.fillRect(S-u*30+i*u*7,S-u*4,u*7,u*2)});text('Low → High',S-u*30,S-u*5)}
download(c.toDataURL(),'atlas-map.png')};
$('json').onclick=()=>!busy&&download('data:application/json,'+encodeURIComponent(JSON.stringify(world())),'atlas-world.json');
$('imp').onchange=async e=>{try{open(JSON.parse(await e.target.files[0].text()))}catch(x){say('Import failed: '+x.message)}e.target.value=''};
$('gen').onclick=()=>regen({seed:$('seed').value.slice(0,80)});
$('rand').onclick=()=>regen({seed:Math.random().toString(36).slice(2,9)});
$('reset').onclick=()=>{tint=null;preset='';regen({...DEFAULTS,seed:p.seed})};
for(const id of['mode',...TOGGLES])$(id).onchange=render;
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();
$('skip').onclick=()=>$('intro').hidden=true;
$('replay').onclick=()=>{const i=$('intro'),c=i.cloneNode(true);c.hidden=false;i.replaceWith(c);$('skip').onclick=()=>c.hidden=true};
$('tl').onclick=()=>document.body.classList.toggle('noleft');$('tr').onclick=()=>document.body.classList.toggle('noright');
new ResizeObserver(()=>t&&draw()).observe(C);
addEventListener('beforeunload',e=>{if(dirty)e.preventDefault()});
$('zin').onclick=()=>zoom(1.3);$('zout').onclick=()=>zoom(.77);$('fit').onclick=()=>{view={z:1,x:0,y:0};cam={yaw:CAMS.isometric[0],pitch:CAMS.isometric[1]};$('cam').value='isometric';draw()};
$('iso').onclick=()=>{iso=!iso;$('compass').style.visibility=iso?'hidden':'';$('tool').disabled=iso;$('cam').disabled=!iso;$('iso').textContent=iso?'2D map':'3D preview';view={z:1,x:0,y:0};draw()};$('cam').onchange=()=>{const[yaw,pitch]=CAMS[$('cam').value];cam={yaw,pitch};draw()};$('ex').oninput=draw;$('tool').onchange=draw;
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}});
const small=matchMedia('(max-width:800px)');if(small.matches)document.body.classList.add('noleft','noright');
for(const[b,o]of[['tl','noright'],['tr','noleft']])$(b).addEventListener('click',()=>small.matches&&document.body.classList.add(o));
try{if(localStorage.getItem('atlas-nointro'))$('intro').hidden=true}catch{}
document.addEventListener('click',e=>{if(e.target.id==='skip')try{localStorage.setItem('atlas-nointro','1')}catch{}});
$('name').textContent=p.seed;sync();

const down=C.onpointerdown,move=C.onpointermove,up=C.onpointerup,pts=new Map(),span=()=>{const[a,b]=[...pts.values()];return[Math.hypot(a[0]-b[0],a[1]-b[1]),(a[0]+b[0])/2,(a[1]+b[1])/2]};
C.onpointerdown=e=>{if(!t||busy)return;pts.set(e.pointerId,[e.clientX,e.clientY]);if(pts.size>1){if(drag==='edit'){t.h.set(undo.pop());render()}drag=null;return}down(e)};
C.onpointermove=e=>{if(!t)return;if(pts.size===2&&pts.has(e.pointerId)){const[o]=span();pts.set(e.pointerId,[e.clientX,e.clientY]);const[d,x,y]=span(),r=C.getBoundingClientRect();return zoom(d/o,x-r.left-r.width/2,y-r.top-r.height/2)}move(e)};
C.onpointerup=C.onpointercancel=e=>{pts.delete(e.pointerId);up(e)};
$('find').oninput=e=>{for(const b of $('presets').children)b.hidden=!(b.textContent+b.title).toLowerCase().includes(e.target.value.toLowerCase())};
$('cmp').onclick=()=>{if(busy)return;if($('cmp').textContent==='Show edited')return analyse();const cur=t.h;t.h=base;riv=flow(t,p.water);render();t.h=cur;$('cmp').textContent='Show edited'};
$('csv').onclick=()=>{if(ruler.length<2)return say('Draw a ruler line first.');const[[a,b],[c,d]]=ruler,len=Math.hypot(c-a,d-b)*384/t.n*.1,rows=Array.from({length:120},(_,i)=>{const h=t.h[Math.round(b+(d-b)*i/119)*t.n+Math.round(a+(c-a)*i/119)];return`${(len*i/119).toFixed(3)},${Math.round(h*4000)},${h<p.water}`});download('data:text/csv,'+encodeURIComponent('distance_km_sim,elevation_m_sim,water\n'+rows.join('\n')),'atlas-profile.csv')};
$('hmap').onclick=()=>{if(busy)return;const c=document.createElement('canvas');c.width=c.height=t.n;const d=new ImageData(t.n,t.n);t.h.forEach((v,i)=>d.data.set([v*255,v*255,v*255,255],i*4));c.getContext('2d').putImageData(d,0,0);download(c.toDataURL(),'atlas-heightmap.png')};
$('sjson').onclick=()=>{if(busy)return;const{hist,...s}=stats(t,p);download('data:application/json,'+encodeURIComponent(JSON.stringify({units:'simulated; elevation 0-1',...s,...bodies(t,p.water),histogram:hist},null,2)),'atlas-statistics.json')};
addEventListener('keydown',e=>{const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;if(k==='escape')$('intro').hidden=true;if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;
if(mod){const id={s:'save',y:'redo'}[k];if(id){e.preventDefault();$(id).click()}return}
const id={g:'gen',r:'fit',e:'png'}[k];if(id)$(id).click();if(k==='f'){const b=document.body.classList,on=!(b.contains('noleft')&&b.contains('noright'));b.toggle('noleft',on);b.toggle('noright',on)}});

function paintNotes(q,at,size){q.font=size+'px Georgia';q.lineWidth=size/4;for(const o of notes){if(o.hidden)continue;const spot=at(o.x,o.y);if(!spot)continue;const[x,y]=spot,label=o.text+' · '+o.type;q.fillStyle='#d97732';q.beginPath();q.arc(x,y,size/3,0,7);q.fill();q.strokeStyle='#10100f';q.strokeText(label,x+size/2,y);q.fillStyle='#f1e6d2';q.fillText(label,x+size/2,y)}}
function listNotes(){$('notes').replaceChildren(...notes.map((o,i)=>new Option(o.text+(o.hidden?' (hidden)':''),i)))}
const remember=()=>{undo.push({notes:structuredClone(notes)});if(undo.length>20)undo.shift();redo=[];dirty=true};
function noteDown([x,y]){const reach=14/scale();held=notes.find(o=>!o.hidden&&Math.hypot(o.x*t.n-x,o.y*t.n-y)<reach);
if(held){remember();drag='note';return}const text=prompt('Label name');if(!text)return;remember();notes.push({x:(x+.5)/t.n,y:(y+.5)/t.n,text:text.slice(0,60),type:$('ntype').value,hidden:false});listNotes();draw();mark()}
function change(fn){const i=+$('notes').value;if(!notes[i]||!$('notes').value)return say('No label selected.');remember();fn(i);listNotes();draw();mark()}
$('nren').onclick=()=>{const o=notes[$('notes').value],v=o&&prompt('Rename label',o.text);if(v)change(i=>notes[i].text=v.slice(0,60))};
$('nhide').onclick=()=>change(i=>notes[i].hidden=!notes[i].hidden);
$('ndel').onclick=()=>change(i=>notes.splice(i,1));
// autosave runs only after the user has touched something, so a fresh load never replaces a session
function mark(){if(!touched||!prefs.auto||busy)return;clearTimeout(saver);$('auto').textContent='Unsaved changes…';saver=setTimeout(async()=>{if(busy)return;$('auto').textContent='Saving…';try{await session(world());$('auto').textContent='Autosaved'}catch{$('auto').textContent='Autosave failed. Use Export JSON.'}},600)}
for(const ev of['pointerdown','keydown','input'])document.addEventListener(ev,()=>touched=true,true);
document.addEventListener('change',e=>{if(!e.target.closest('dialog'))mark()});
function applyPrefs(){document.body.classList.toggle('still',prefs.still);$('compass').hidden=!prefs.compass;$('legend').hidden=!prefs.legend;draw()}
for(const k in prefs){const el=$('s-'+k),box=el.type==='checkbox';box?el.checked=prefs[k]:el.value=prefs[k];el.onchange=()=>{prefs[k]=box?el.checked:el.value;try{localStorage.setItem('atlas-prefs',JSON.stringify(prefs))}catch{say('Settings could not be stored.')}applyPrefs()}}
$('opts').onclick=()=>$('settings').showModal();$('labels').onchange=draw;
applyPrefs();if(prefs.still)$('intro').hidden=true;
(async()=>{try{const w=prefs.restore&&await session();if(w){restored=true;open(w);say('Restoring last session…');return}}catch(e){restored=false;$('auto').textContent='Recovery unavailable: '+(e?.message||'storage blocked')}build()})();

const menu=(title,ids)=>{const d=document.createElement('details'),s=document.createElement('summary'),box=document.createElement('div');s.textContent=title;for(const id of ids)box.append(id==='imp'?$(id).parentElement:$(id));d.append(s,box);return d};
const act=(title,tool,panel)=>{const b=document.createElement('button');b.textContent=title;b.dataset.tool=tool;b.onclick=()=>{if(iso)$('iso').click();$('tool').value=tool;document.body.classList.remove(panel);if(matchMedia('(max-width:800px)').matches)document.body.classList.add(panel==='noleft'?'noright':'noleft');press();draw()};return b};
const press=()=>{for(const b of document.querySelectorAll('[data-tool]'))b.setAttribute('aria-pressed',b.dataset.tool===$('tool').value)};
document.querySelector('header').append($('gen'),act('Sculpt','raise','noleft'),act('Inspect','pan','noright'),menu('Library',['save','imp']),menu('Export',['png','json','hmap','sjson','csv']),menu('More',['rand','opts','full','replay']),$('tl'),$('tr'));
$('tool').addEventListener('change',press);press();$('cam').disabled=true;
document.addEventListener('click',e=>{for(const d of document.querySelectorAll('details'))if(!d.contains(e.target)||e.target.tagName==='BUTTON')d.open=false});
addEventListener('keydown',e=>{if(e.key==='Escape')for(const d of document.querySelectorAll('details'))d.open=false});
