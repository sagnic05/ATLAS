export const CAMS={top:[0,Math.PI/2],isometric:[Math.PI/4,.62],survey:[0,.95],low:[.5,.32]};
// x,y in -0.5..0.5, h is height above water. Larger depth is nearer the viewer.
export function project({yaw,pitch,ex},x,y,h){const c=Math.cos(yaw),s=Math.sin(yaw),depth=x*s+y*c;return{x:x*c-y*s,y:depth*Math.sin(pitch)-h*ex*Math.cos(pitch),depth}}
export function hidden({yaw,pitch,ex},height,x,y){if(pitch>1.5)return false;const h=height(x,y),rise=Math.tan(pitch)/ex;for(let d=.02;d<1.5;d+=.01){const X=x+Math.sin(yaw)*d,Y=y+Math.cos(yaw)*d;if(Math.abs(X)>.5||Math.abs(Y)>.5)break;if(height(X,Y)>h+d*rise+.01)return true}return false}
export function drawMesh(g,{t,water,px,m,cam,size,cx,cy}){const n=t.n,at=v=>Math.min(n-1,Math.max(0,(v+.5)*n|0)),height=(x,y)=>Math.max(0,t.h[at(y)*n+at(x)]-water);
const P=(x,y,h)=>{const q=project(cam,x,y,h);return[cx+q.x*size,cy+q.y*size]},poly=(pts,c,k)=>{g.fillStyle=g.strokeStyle=`rgb(${c.map(v=>v*k|0)})`;g.beginPath();pts.forEach(q=>g.lineTo(...q));g.closePath();g.fill();g.stroke()};
const cells=[];for(let j=0;j<m;j++)for(let i=0;i<m;i++)cells.push([i,j,project(cam,(i+.5)/m-.5,(j+.5)/m-.5,0).depth]);cells.sort((a,b)=>a[2]-b[2]);g.lineWidth=.7;
for(const[i,j]of cells){const x=i/m-.5,y=j/m-.5,d=1/m,k=(at(y+d/2)*n+at(x+d/2))*4,c=[px[k],px[k+1],px[k+2]],a=height(x,y),b=height(x+d,y),e=height(x+d,y+d),f=height(x,y+d),A=P(x,y,a),B=P(x+d,y,b),E=P(x+d,y+d,e),F=P(x,y+d,f);
const light=a+b+e+f===0?1:Math.max(.55,Math.min(1.35,1+((b+e-a-f)+(f+e-a-b))*cam.ex*m*.22));poly([A,B,E,F],c,light);
for(const[edge,x1,y1,h1,x2,y2,h2,nx,ny]of[[j===0,x,y,a,x+d,y,b,0,-1],[j===m-1,x+d,y+d,e,x,y+d,f,0,1],[i===0,x,y+d,f,x,y,a,-1,0],[i===m-1,x+d,y,b,x+d,y+d,e,1,0]])if(edge&&nx*Math.sin(cam.yaw)+ny*Math.cos(cam.yaw)>0)poly([P(x1,y1,h1),P(x2,y2,h2),P(x2,y2,-.06),P(x1,y1,-.06)],[92,58,38],nx?.8:.6)}
return{P,height}}
