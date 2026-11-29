<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Steam Family</title>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@600&display=swap" rel="stylesheet">
<style>
:root{--bg:#06080f;color-scheme:dark}
html,body{margin:0;height:100%;overflow:hidden;background:var(--bg)}
body{background:radial-gradient(900px 600px at 82% 6%,rgba(60,140,150,.17),transparent 70%),radial-gradient(1000px 700px at 6% 100%,rgba(190,110,60,.14),transparent 70%),linear-gradient(#06080f,#0a0f1d 60%,#0d0f1a)}
canvas{position:fixed;inset:0;width:100%;height:100%;touch-action:none}
.vg{position:fixed;inset:0;pointer-events:none;background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,.6))}
header{position:fixed;top:0;left:0;right:0;z-index:5;display:flex;align-items:center;justify-content:space-between;gap:12px 24px;flex-wrap:wrap;padding:calc(14px + env(safe-area-inset-top,0px)) clamp(14px,3vw,32px) 24px;background:linear-gradient(rgba(6,8,15,.9),rgba(6,8,15,.5) 60%,transparent);font:600 15px "Chakra Petch",system-ui,sans-serif}
.logo{display:flex;align-items:center;gap:10px;color:#e6f0f8;letter-spacing:.14em}
.logo svg{width:26px;height:26px}
nav{display:flex;gap:clamp(14px,2.6vw,32px)}
nav a{position:relative;color:#8fa3b8;text-decoration:none;padding:6px 2px;cursor:default;opacity:.7}
nav a[aria-current]{color:#e6f0f8;cursor:pointer;opacity:1}
nav a[aria-current]::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#78d7cd;box-shadow:0 0 10px rgba(120,215,205,.6)}
header{justify-content:flex-start;gap:12px 36px}
nav a{cursor:pointer}
#pg{--a:120,215,205;position:fixed;left:0;right:0;bottom:0;top:68px;z-index:4;overflow:auto;padding:22px clamp(14px,4vw,48px) 90px;background:linear-gradient(rgba(6,8,15,.74),rgba(6,8,15,.5));backdrop-filter:blur(3px);font:600 16px/1.45 "Chakra Petch",system-ui,sans-serif;color:#e6f0f8}
#pg[hidden]{display:none}
.pw{max-width:940px;margin:0 auto}
.ph{display:flex;align-items:center;gap:14px;margin:0 0 6px}
.ph svg{width:34px;height:34px;flex:none}
.ph h2{margin:0;font:600 28px "Chakra Petch",sans-serif;letter-spacing:.06em;white-space:nowrap}
.ph::after{content:"";flex:1;height:1px;background:linear-gradient(90deg,rgba(var(--a),.7),transparent)}
.sub{color:#8fa3b8;margin:0 0 18px;max-width:64ch}
.who{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:0 0 16px;color:#8fa3b8}
.who button{font:inherit;color:#e6f0f8;background:rgba(6,8,15,.7);border:1px solid rgba(var(--c),.5);padding:4px 12px;cursor:pointer}
.who button.on{background:rgba(var(--c),.22);border-color:rgb(var(--c));box-shadow:0 0 10px rgba(var(--c),.4)}
.who a{margin-left:auto;color:rgb(var(--a));text-decoration:none;border-bottom:1px solid rgba(var(--a),.5)}
#pg input{width:100%;max-width:420px;margin:0 0 18px;font:inherit;color:#e6f0f8;background:rgba(6,8,15,.7);border:1px solid rgba(var(--a),.4);padding:9px 12px}
#pg button:focus-visible,#pg a:focus-visible,#pg input:focus-visible{outline:2px solid rgb(var(--a));outline-offset:2px}
.tree{list-style:none;margin:0;padding:0 0 0 30px;position:relative;display:flex;flex-direction:column;gap:10px}
.tree::before{content:"";position:absolute;left:9px;top:10px;bottom:10px;width:1px;background:linear-gradient(rgba(var(--a),.65),rgba(var(--a),.08))}
.row{position:relative;display:grid;grid-template-columns:auto 1fr auto auto;gap:6px 16px;align-items:center;padding:10px 14px;background:rgba(10,14,26,.8);border:1px solid rgba(var(--a),.22);border-left:3px solid rgb(var(--a))}
.row::before{content:"";position:absolute;left:-28px;top:50%;width:25px;height:1px;background:rgba(var(--a),.55)}
.row::after{content:"";position:absolute;left:-33px;top:calc(50% - 3px);width:6px;height:6px;background:rgb(var(--a))}
.ic{width:46px;height:46px;display:grid;place-items:center;font-size:15px;color:hsl(var(--h) 60% 72%);background:hsl(var(--h) 45% 24%/.55);clip-path:polygon(25% 4%,75% 4%,100% 50%,75% 96%,25% 96%,0 50%)}
.mn{display:flex;flex-direction:column;gap:3px;min-width:0}
.mn b{font-weight:600;overflow-wrap:anywhere}
.mn a{color:#8fa3b8;font-size:13px;width:fit-content}
.pr{display:grid;gap:1px;font-size:14px;min-width:168px}
.pr span{display:flex;justify-content:space-between;gap:12px;color:#8fa3b8}
.pr em{font-style:normal;color:#e6f0f8}.pr .lo em{color:#78d7cd}
.add{font:inherit;color:#e6f0f8;background:none;border:1px solid rgba(var(--a),.7);padding:6px 12px;cursor:pointer;white-space:nowrap}
.add:hover{background:rgba(var(--a),.14)}.add.on{background:rgba(var(--a),.24);border-color:rgb(var(--a))}
.chips{display:flex;gap:6px;flex-wrap:wrap}
.chips span{font-size:13px;padding:0 9px;border:1px solid rgb(var(--c));color:rgb(var(--c))}
.empty{color:#8fa3b8;padding:18px;border:1px dashed #4a5a70}
#toast{position:fixed;left:50%;bottom:calc(46px + env(safe-area-inset-bottom,0px));transform:translate(-50%,12px);opacity:0;pointer-events:none;z-index:9;display:flex;gap:6px 16px;flex-wrap:wrap;align-items:center;max-width:calc(100% - 28px);padding:10px 16px;background:rgba(10,14,26,.96);border:1px solid #78d7cd;font:600 15px "Chakra Petch",system-ui,sans-serif;color:#e6f0f8;transition:opacity .25s,transform .25s}
#toast.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
#toast a{color:#78d7cd}
@media (max-width:640px){.row{grid-template-columns:auto 1fr}.pr,.add{grid-column:1/-1}.ph h2{font-size:22px;white-space:normal}}
@media (prefers-reduced-motion:reduce){#toast{transition:none}}
.ver{position:fixed;right:14px;bottom:calc(10px + env(safe-area-inset-bottom,0px));font:600 12px "Chakra Petch",system-ui,sans-serif;letter-spacing:.08em;color:#e6f0f8;opacity:.28;pointer-events:none;user-select:none}
@media (max-width:620px){header{padding-bottom:14px}nav{width:100%;overflow-x:auto;gap:20px}}
.hint{position:fixed;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));text-align:center;font:14px system-ui,sans-serif;color:rgba(160,185,205,.7);pointer-events:none;animation:out 1s 8s forwards}
@keyframes out{to{opacity:0}}
@media (prefers-reduced-motion:reduce){.hint{animation:none}}
.rt{margin-left:auto;display:flex;gap:clamp(14px,2.6vw,32px)}
.hist{position:relative;color:#8fa3b8;text-decoration:none;padding:6px 2px;opacity:.7;cursor:pointer}
.hist[aria-current]{color:#e6f0f8;opacity:1}
.hist[aria-current]::after{content:"";position:absolute;left:0;right:0;bottom:0;height:2px;background:#78d7cd;box-shadow:0 0 10px rgba(120,215,205,.6)}
.who button.chg{border:1px solid rgba(var(--a),.6);background:none}
.tt{display:flex;gap:10px;align-items:center;flex-wrap:wrap}
.mx{font-size:13px;padding:0 8px;border:1px solid #ffb35c;color:#ffb35c}
.tk,.bd{font-size:13px;color:#8fa3b8}
.row.bought{opacity:.8;border-left-color:#8fa3b8}
.ac{display:flex;flex-direction:column;gap:6px;align-items:stretch}
.ac .ghost{font:inherit;font-size:13px;color:#8fa3b8;background:none;border:1px solid rgba(143,163,184,.45);padding:3px 10px;cursor:pointer}
.bo{grid-template-columns:34px 130px 1fr auto}
.bo.me{background:rgba(var(--a),.12)}
.rk{font-size:22px;color:rgb(var(--a))}
.bar{height:6px;background:rgba(143,163,184,.2)}.bar i{display:block;height:100%}
.ev{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline}
.dt{color:#8fa3b8;font-size:14px}
#md,#lg{position:fixed;inset:0;z-index:10;display:grid;place-items:center;background:rgba(4,6,12,.7);backdrop-filter:blur(4px);padding:18px}
#md[hidden]{display:none}
.mb{width:min(460px,100%);background:rgba(10,14,26,.97);border:1px solid #78d7cd;padding:22px;font:600 16px/1.45 "Chakra Petch",system-ui,sans-serif;color:#e6f0f8}
.mb h3{margin:0 0 4px;font:600 24px "Chakra Petch",sans-serif}
.mb .sub{margin:0}
.pick{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:14px 0}
.pick button{font:inherit;color:#e6f0f8;background:rgba(6,8,15,.7);border:1px solid rgba(var(--c),.6);border-left:4px solid rgb(var(--c));padding:10px 12px;cursor:pointer;text-align:left}
.pick button:hover,.pick button:focus-visible{background:rgba(var(--c),.2);outline:2px solid rgb(var(--c));outline-offset:2px}
.rem{display:flex;gap:8px;align-items:center;color:#8fa3b8;font-size:14px;margin-bottom:12px}
.skip{font:inherit;background:none;border:0;color:#8fa3b8;text-decoration:underline;cursor:pointer;padding:0}
@media (max-width:640px){.bo{grid-template-columns:30px 1fr}.bo .bar,.bo>b{grid-column:1/-1}}
</style>
</head>
<body>
<canvas id="c" aria-hidden="true"></canvas>
<div class="vg"></div>
<header>
<div class="logo"><svg viewBox="0 0 26 26" aria-hidden="true"><path d="M13 2l9.5 5.5v11L13 24 3.5 18.5v-11z" fill="none" stroke="#78d7cd" stroke-width="1.6"/><path d="M13 8.5l4 4.5-4 4.5-4-4.5z" fill="#ffb35c"/></svg>STEAM FAMILY</div>
<nav aria-label="Navigation principale"><a href="#accueil" data-p="accueil" aria-current="page">Accueil</a><a href="#catalogue" data-p="catalogue">Catalogue</a><a href="#wishlist" data-p="wishlist">Wishlist commune</a><a href="#tokens" data-p="tokens">Tokens</a></nav>
<div class="rt"><a class="hist" href="#historique" data-p="historique">Historique</a><a class="hist" href="#themes" data-p="themes">Thèmes</a></div>
</header>
<main id="pg" hidden aria-live="polite"></main>
<div class="ver" aria-hidden="true">v0.2.2</div>
<p class="hint">Clique sur une balise pour ouvrir ses branches. Clique ailleurs pour envoyer une impulsion.</p>
<script src="config.js"></script>
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js"></script>
<script src="adapter.js"></script>
<script>
const cv=document.getElementById("c"),x=cv.getContext("2d"),RM=matchMedia("(prefers-reduced-motion: reduce)").matches;
// Une couleur douce par membre du groupe (à personnaliser plus tard).
const MC=["95,215,230","224,112,159","227,211,106","127,214,138","224,146,90","155,134,224"];
// Pseudos, dans l’ordre des couleurs : bleue, rose, jaune, verte, orange, violette.
const NAMES=["Calulu","Yuko","Midas","no3.png","Mathricce","Ishii"];
// Profils Steam, même ordre que NAMES : le nom de l’URL personnalisée (steamcommunity.com/id/NOM) ou le SteamID64 (17 chiffres). Laisse "" si inconnu.
const STEAM=["76561199566352950","LordYuko","76561198434880591","Naroki_971","76561199166543849","76561199421105870"];
function openProfile(i){
const id=STEAM[i],web=id?`https://steamcommunity.com/${/^\d{17}$/.test(id)?"profiles":"id"}/${id}`:"https://steamcommunity.com/login/home/";
if(matchMedia("(pointer:coarse)").matches||/Android|iPhone|iPad/i.test(navigator.userAgent)){window.open(web,"_blank","noopener");return}
let left=false;const bl=()=>{left=true};addEventListener("blur",bl,{once:true});
try{location.href="steam://openurl/"+web}catch(e){}
setTimeout(()=>{removeEventListener("blur",bl);if(!left)window.open(web,"_blank","noopener")},1500)}
let W,H,L,P,B,mx,my,px,py,moved=0,t0=0,R=[],sel=-1;
function build(){
const D=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;x.setTransform(D,0,0,D,0,0);
let s=11;const r=()=>(s=s*16807%2147483647)/2147483647;
L=[{d:.35,g:140,a:.55},{d:1,g:80,a:1}].map(l=>{
const c=Math.ceil(W/l.g)+3,w=Math.ceil(H/l.g)+3,N=[],E=[];
for(let j=0;j<w;j++)for(let i=0;i<c;i++)N.push({x:(i-1)*l.g+(r()-.5)*l.g*.3,y:(j-1)*l.g+(r()-.5)*l.g*.3,n:[]});
const k=(a,b)=>{E.push([a,b]);N[a].n.push(b);N[b].n.push(a)};
for(let j=0;j<w;j++)for(let i=0;i<c;i++){const a=j*c+i;
if(i<c-1&&r()<.6)k(a,a+1);if(j<w-1&&r()<.6)k(a,a+c);if(i<c-1&&j<w-1&&r()<.1)k(a,a+c+1)}
return{...l,N,E}});
const n=L[1].N;
B=[[.14,.3],[.33,.74],[.5,.2],[.67,.8],[.85,.3],[.9,.66]].map(([fx,fy],q)=>{
let b=0,m=1e9;n.forEach((o,i)=>{if(!o.n.length)return;const d=Math.hypot(o.x-fx*W,o.y-fy*H);if(d<m){m=d;b=i}});
return{i:b,c:MC[q],nm:NAMES[q],p:0,h:0,g:0,pin:0,tab:-1}});
P=[];for(let q=0;q<56;q++){const li=q<16?0:1,M=L[li].N;let a;do{a=(r()*M.length)|0}while(!M[a].n.length);
P.push({li,a,b:M[a].n[(r()*M[a].n.length)|0],t:r(),sp:40+r()*60})}
}
const TABS=["Profil","Liste de souhaits"];
function geo(X,Y,nm){
x.font='600 15px "Chakra Petch",ui-monospace,monospace';
const a=Math.atan2(H/2-Y,W/2-X),up=Math.sin(a)>=0,tw=x.measureText(nm).width+22,th=26,tx=Math.max(8,Math.min(W-tw-8,X-tw/2)),ty=up?Y-58:Y+32;
x.font='600 14px "Chakra Petch",ui-monospace,monospace';
const lw=TABS.map(t=>x.measureText(t).width),need=22+86+26+Math.max(...lw),room=d=>d>0?W-(tx+tw)-10:tx-10;
let dir=X<W/2?1:-1;if(room(dir)<need&&room(-dir)>room(dir))dir=-dir;
const k=Math.max(.5,Math.min(1,room(dir)/need)),ax=dir>0?tx+tw:tx,ay=ty+th/2,off=62*k,jy=Math.min(Math.max(ay,off+30),H-off-30),jx=ax+dir*22*k,nx=jx+dir*(off+24*k);
return{X,Y,tx,ty,tw,th,up,dir,ax,ay,off,jx,jy,nx,n:[-1,1].map((s,i)=>({s,x:nx,y:jy+s*off,x0:Math.min(nx,nx+dir*(26+lw[i]))-16,x1:Math.max(nx,nx+dir*(26+lw[i]))+16}))}}
function hit(X,Y){for(const b of B){const g=b.geo;if(!g)continue;if(Math.hypot(X-g.X,Y-g.Y)<22)return{b,k:-1};
if(b.g>.9)for(let k=0;k<2;k++)if(X>=g.n[k].x0&&X<=g.n[k].x1&&Math.abs(Y-g.n[k].y)<20)return{b,k}}return 0}
function hex(X,Y,r){x.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;x.lineTo(X+r*Math.cos(a),Y+r*Math.sin(a))}x.closePath()}
function tree(b){const g=b.geo,e=b.g;if(e<.01)return;
const ez=v=>1-(1-v)**3,cl=v=>Math.max(0,Math.min(1,v)),d=g.dir,p1=ez(cl(e/.3)),r=g.off;
const seg=(p,u)=>{const ls=[];let tot=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);ls.push(l);tot+=l}
let rem=tot*u;x.beginPath();x.moveTo(p[0][0],p[0][1]);
for(let i=1;i<p.length&&rem>0;i++){const f=Math.min(1,rem/(ls[i-1]||1));x.lineTo(p[i-1][0]+(p[i][0]-p[i-1][0])*f,p[i-1][1]+(p[i][1]-p[i-1][1])*f);rem-=ls[i-1]}x.stroke()};
x.save();x.lineCap="round";x.lineJoin="round";x.lineWidth=1.5;x.strokeStyle=`rgba(${b.c},.7)`;
seg([[g.ax,g.ay],[g.jx,g.ay],[g.jx,g.jy]],p1);
if(p1>=1){x.fillStyle=`rgba(${b.c},.9)`;x.fillRect(g.jx-2.5,g.jy-2.5,5,5)}
g.n.forEach((n,i)=>{const s=n.s,u=ez(cl((e-.25-i*.07)/.45));if(u<=0)return;
x.strokeStyle=`rgba(${b.c},.7)`;seg(s?[[g.jx,g.jy],[g.jx+d*r,g.jy+s*r],[n.x,n.y]]:[[g.jx,g.jy],[n.x,n.y]],u);
if(u>.5){x.fillStyle=`rgba(${b.c},.85)`;x.fillRect((s?g.jx+d*r:(g.jx+n.x)/2)-2,n.y-2,4,4)}});
x.font='600 14px "Chakra Petch",ui-monospace,monospace';x.textBaseline="middle";x.textAlign=d>0?"left":"right";
g.n.forEach((n,i)=>{const v=ez(cl((e-.7-i*.06)/.3));if(v<=0)return;
const on=b.tab===i,hv=px>=n.x0&&px<=n.x1&&Math.abs(py-n.y)<20,R0=15*v;
x.save();x.globalAlpha=v;
hex(n.x,n.y,R0);x.fillStyle=on?`rgba(${b.c},.3)`:"rgba(6,8,15,.92)";x.fill();x.strokeStyle=`rgb(${b.c})`;x.lineWidth=hv||on?2.2:1.5;x.stroke();
hex(n.x,n.y,R0-5);x.strokeStyle=`rgba(${b.c},.4)`;x.lineWidth=1;x.stroke();
if(on){hex(n.x,n.y,R0+5);x.strokeStyle=`rgba(${b.c},.45)`;x.stroke()}
x.strokeStyle=`rgb(${b.c})`;x.lineWidth=1.4;x.beginPath();
if(i===0){x.arc(n.x,n.y-3.5*v,2.6*v,0,6.283);x.moveTo(n.x-5.5*v,n.y+7*v);x.arc(n.x,n.y+7*v,5.5*v,Math.PI,0)}
else if(i===1){for(let q=0;q<10;q++){const rr=(q%2?2.6:6)*v,aa=-Math.PI/2+q*Math.PI/5;x.lineTo(n.x+rr*Math.cos(aa),n.y+rr*Math.sin(aa))}x.closePath()}
else{x.arc(n.x,n.y,5.5*v,0,6.283);x.moveTo(n.x,n.y-2.4*v);x.lineTo(n.x+2.4*v,n.y);x.lineTo(n.x,n.y+2.4*v);x.lineTo(n.x-2.4*v,n.y);x.closePath()}
x.stroke();
x.fillStyle=on||hv?`rgb(${b.c})`:"rgb(214,228,240)";x.fillText(TABS[i],n.x+d*26,n.y+1);x.restore()});
x.restore()}
function draw(dt,ts){
x.clearRect(0,0,W,H);
R=R.filter(q=>(q.r+=420*dt,q.a=Math.max(0,.9-q.r/1000))>0);
const lit=(X,Y)=>{let v=0;const d=Math.hypot(X-px,Y-py);if(d<230)v=(1-d/230)**2;
for(const q of R){const k=Math.abs(Math.hypot(X-q.x,Y-q.y)-q.r);if(k<60)v+=(1-k/60)*q.a}return Math.min(v,1.3)};
L.forEach((l,li)=>{
const ox=-(px-W/2)*l.d*.03,oy=-(py-H/2)*l.d*.03,N=l.N;
x.lineWidth=1;
for(const[a,b]of l.E){const A=N[a],C=N[b],ax=A.x+ox,ay=A.y+oy,bx=C.x+ox,by=C.y+oy,v=lit((ax+bx)/2,(ay+by)/2);
x.strokeStyle=`rgba(${v>.04?"120,215,205":"120,150,190"},${l.a*(.08+.55*v)})`;
x.beginPath();x.moveTo(ax,ay);x.lineTo(bx,by);x.stroke()}
for(const o of N){const X=o.x+ox,Y=o.y+oy,v=lit(X,Y);x.fillStyle=`rgba(150,200,215,${l.a*(.14+.7*v)})`;x.fillRect(X-1,Y-1,2,2)}
for(const p of P){if(p.li!==li)continue;
let A=N[p.a],C=N[p.b],dx=C.x-A.x,dy=C.y-A.y,len=Math.hypot(dx,dy)||1;
p.t+=p.sp*dt/len;
if(p.t>=1){const prev=p.a;p.a=p.b;const nb=N[p.a].n;let nx=nb[(Math.random()*nb.length)|0];
if(nb.length>1)while(nx===prev)nx=nb[(Math.random()*nb.length)|0];
p.b=nx;p.t=0;if(li===1){const bb=B.find(q=>q.i===p.a);if(bb)bb.p=1}
A=N[p.a];C=N[p.b];dx=C.x-A.x;dy=C.y-A.y;len=Math.hypot(dx,dy)||1}
const X=A.x+dx*p.t+ox,Y=A.y+dy*p.t+oy,v=lit(X,Y);
x.strokeStyle=`rgba(255,179,92,${l.a*(.22+.5*v)})`;x.lineWidth=1.4;
x.beginPath();x.moveTo(X,Y);x.lineTo(X-dx/len*14,Y-dy/len*14);x.stroke();
x.fillStyle=`rgba(255,200,130,${l.a*(.5+.4*v)})`;x.fillRect(X-1.2,Y-1.2,2.4,2.4)}
});
const ox=-(px-W/2)*.03,oy=-(py-H/2)*.03;
B.forEach((b,q)=>{const o=L[1].N[b.i],X=o.x+ox,Y=o.y+oy,d=Math.hypot(X-px,Y-py);
b.geo=geo(X,Y,b.nm);b.h+=((d<80?1:0)-b.h)*Math.min(1,dt*6);b.g+=((q===sel?1:0)-b.g)*Math.min(1,dt*(q===sel?3.5:9));b.p=Math.max(0,b.p-dt*1.2);
const br=Math.sin(ts/1400+q*1.7)*.5+.5,a=.2+.16*br+.3*b.p+.25*b.h;
const g=x.createRadialGradient(X,Y,0,X,Y,60);g.addColorStop(0,`rgba(${b.c},${a})`);g.addColorStop(1,`rgba(${b.c},0)`);
x.fillStyle=g;x.fillRect(X-60,Y-60,120,120);
x.strokeStyle=`rgba(${b.c},${.5+.4*b.h})`;x.lineWidth=1.2;x.beginPath();x.arc(X,Y,8+6*b.h+br*1.5,0,6.283);x.stroke();
if(b.h>.05){x.setLineDash([3,5]);x.strokeStyle=`rgba(${b.c},${b.h*.5})`;x.beginPath();x.arc(X,Y,22,0,6.283);x.stroke();x.setLineDash([])}
x.fillStyle=`rgb(${b.c})`;x.beginPath();x.moveTo(X,Y-3.5);x.lineTo(X+3.5,Y);x.lineTo(X,Y+3.5);x.lineTo(X-3.5,Y);x.fill();tree(b,X,Y);
const vis=sel>=0&&q!==sel?0:Math.max(b.h,b.g);if(vis>.03){x.save();x.globalAlpha=Math.min(1,vis);x.font='600 15px "Chakra Petch",ui-monospace,monospace';
const{tw,th,up,tx,ty}=b.geo;
x.strokeStyle=`rgb(${b.c})`;x.lineWidth=1;x.beginPath();x.moveTo(X,up?Y-9:Y+9);x.lineTo(X,up?ty+th:ty);x.stroke();
x.fillStyle="rgba(6,8,15,.88)";x.beginPath();x.moveTo(tx,ty);x.lineTo(tx+tw-8,ty);x.lineTo(tx+tw,ty+8);x.lineTo(tx+tw,ty+th);x.lineTo(tx,ty+th);x.closePath();x.fill();x.stroke();
x.fillStyle=`rgb(${b.c})`;x.textBaseline="middle";x.fillText(b.nm,tx+11,ty+th/2+1);x.restore()}});
if(moved){const a=ts/2200;x.strokeStyle="rgba(150,230,220,.4)";x.lineWidth=1.3;
[0,Math.PI].forEach(o=>{x.beginPath();x.arc(px,py,24,a+o,a+o+1.1);x.stroke()});
x.fillStyle="rgba(150,230,220,.6)";x.fillRect(px-1,py-1,2,2)}
}
function tick(ts){
const dt=RM?.016:Math.min((ts-t0)/1000,.05);t0=ts;
if(!moved){mx=W*.5+Math.cos(ts/5000)*W*.22;my=H*.45+Math.sin(ts/6500)*H*.18}
const e=RM?1:.08;px+=(mx-px)*e;py+=(my-py)*e;
draw(dt,ts);if(!RM)requestAnimationFrame(tick)}
document.fonts&&document.fonts.load('600 15px "Chakra Petch"');build();mx=px=W*.5;my=py=H*.45;R.push({x:W/2,y:H/2,r:0,a:.9});
addEventListener("resize",build);
addEventListener("pointermove",e=>{mx=e.clientX;my=e.clientY;cv.style.cursor=hit(mx,my)?"pointer":"";moved=1;if(RM)tick(performance.now())});
addEventListener("pointerdown",e=>{if(e.target.closest("header,#pg,#md,#lg,#toast"))return;mx=e.clientX;my=e.clientY;moved=1;const h=hit(mx,my);if(!h){sel=-1;B.forEach(y=>y.tab=-1);R.push({x:mx,y:my,r:0,a:.9})}else if(h.k<0){const q=B.indexOf(h.b);sel=sel===q?-1:q;B.forEach(y=>y.tab=-1);if(sel>=0)R.push({x:h.b.geo.X,y:h.b.geo.Y,r:0,a:.6})}else{h.b.tab=h.b.tab===h.k?-1:h.k;if(h.k===0)openProfile(B.indexOf(h.b));else if(h.k===1)location.hash="liste-"+B.indexOf(h.b)}if(RM)tick(performance.now())});
addEventListener("keydown",e=>{if(e.key==="Escape"){sel=-1;B.forEach(y=>y.tab=-1);if(RM)tick(performance.now())}});
requestAnimationFrame(tick);
// ---- Pages : catalogue, wishlists, tokens, historique ----
const PG=document.getElementById("pg"),TO=document.createElement("div"),MD=document.createElement("div");
TO.id="toast";TO.setAttribute("role","status");MD.id="md";MD.hidden=true;document.body.append(TO,MD);
let SR=[],SQ="",ST=0,page="accueil",LM=0,DB=null,DBS=0,OWNER=false,CAT={},WISH={},BOUGHT={},EV=[],META=null,ME=-1,Q="",LIST=null,INFO=null,TT=0;

const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const eur=p=>p==null?"—":p===0?"Gratuit":(p/100).toFixed(2).replace(".",",")+" €";
const fmt=n=>Math.round(n).toLocaleString("fr-FR"),dt=t=>new Date(t).toLocaleString("fr-FR",{dateStyle:"short",timeStyle:"short"});
const hue=id=>{let h=0;for(const ch of String(id))h=(h*31+ch.charCodeAt(0))%360;return h};
const col=(i,t)=>{const s=el("b","",t||NAMES[i]);s.style.color="rgb("+MC[i]+")";return s};
// Valeur en tokens : celle fixée à la main (champ tk) sinon calculée à partir du prix, avec une petite variation propre à chaque jeu.
const auto=(id,p)=>{if(p==null)return null;if(p===0)return 0;let h=0;for(const c of String(id))h=(h*17+c.charCodeAt(0))%15;return Math.max(50,Math.min(5000,Math.round((35*p/100+25)*(.93+h/100)/10)*10))};
const tk=id=>{const g=CAT[id]||{};return g.tk!=null?g.tk:auto(id,g.p)};
const req=id=>((WISH[id]||{}).by||[]).length;
const totals=()=>{const t=[0,0,0,0,0,0];Object.values(BOUGHT).forEach(b=>t[b.by]+=b.gain||0);return t};
function toast(msg,links){TO.replaceChildren(el("span","",msg));if(links&&ME>=0)[["Ma liste","#liste-"+ME],["Wishlist commune","#wishlist"]].forEach(([t,h])=>{const a=el("a","",t);a.href=h;TO.append(a)});
TO.classList.add("on");clearTimeout(TT);TT=setTimeout(()=>TO.classList.remove("on"),5000)}
function pick(title,sub,cb,rem){MD.replaceChildren();MD.hidden=false;const b=el("div","mb"),g=el("div","pick");let r=null;b.setAttribute("role","dialog");b.setAttribute("aria-modal","true");
NAMES.forEach((n,i)=>{const x=el("button","",n);x.style.setProperty("--c",MC[i]);x.onclick=()=>{MD.hidden=true;cb(i,r&&r.checked)};g.append(x)});
b.append(el("h3","",title),el("p","sub",sub),g);
if(rem){const l=el("label","rem");r=el("input");r.type="checkbox";l.append(r," Se souvenir de moi sur cet appareil (facultatif)");b.append(l)}
const s=el("button","skip",rem?"Juste regarder":"Annuler");s.onclick=()=>{MD.hidden=true};b.append(s);MD.append(b);g.firstChild.focus()}
function ask(){pick("Qui es-tu ?","Choisis ton pseudo. Il sera lié à ton compte Discord.",async i=>{if(DB&&!(await SF.claim(i))){toast("Ce pseudo est déjà lié à un autre compte.");return}ME=i;view()})}
addEventListener("keydown",e=>{if(e.key==="Escape")MD.hidden=true});
function who(){const w=el("div","who",ME<0?"Non connecté":"Connecté :");if(ME>=0)w.append(col(ME));
if(ME<0){const c=el("button","chg","Qui es-tu ?");c.onclick=ask;w.append(c)}
if(ME>=0){const a=el("a","","Ma liste");a.href="#liste-"+ME;w.append(a)}return w}
function chips(by){const d=el("div","chips");by.forEach(i=>{const s=el("span","",NAMES[i]);s.style.setProperty("--c",MC[i]);d.append(s)});return d}
function log(ev){const d={...ev,t:Date.now()};if(DB)DB.collection("events").doc(d.t+"-"+((Math.random()*1e4)|0)).set(d).catch(()=>{});else EV.unshift(d)}
function card(id,n,extra){const g=CAT[id]||{},b=BOUGHT[id],rq=req(id),t=tk(id),mine=((WISH[id]||{}).by||[]).includes(ME),r=el("li","row"+(b?" bought":"")),
ic=el("div","ic",(n.match(/[A-Za-z0-9]/g)||["?"]).slice(0,2).join("").toUpperCase()),m=el("div","mn"),tt=el("div","tt"),pr=el("div","pr"),
s=g.p,i=g.ig,lo=s!=null&&i!=null?(i<s?"ig":"st"):"",l1=el("span",lo==="st"?"lo":""),l2=el("span",lo==="ig"?"lo":"");
ic.style.setProperty("--h",hue(id));tt.append(el("b","",n));if(rq&&!b)tt.append(el("span","mx","×"+rq));m.append(tt);
if(b){const d=el("span","bd","Acheté par ");d.append(col(b.by)," · "+dt(b.t)+" · +"+fmt(b.gain)+" tokens");m.append(d)}
else m.append(el("span","tk",t==null?"Valeur en tokens à définir":t===0?"Gratuit : pas de tokens":fmt(t)+" tokens"+(rq?" × "+rq+" = "+fmt(t*rq):"")));
if(extra)m.append(extra);
const a=el("a","","Fiche Steam");a.href="https://store.steampowered.com/app/"+encodeURIComponent(id);a.target="_blank";a.rel="noopener";m.append(a);
l1.append(el("i","","Steam"),el("em","",eur(s)));l2.append(el("i","","Instant Gaming"),el("em","",eur(i)));pr.append(l1,l2);
const ac=el("div","ac");
if(!b){const bt=el("button","add"+(mine?" on":""),mine?"Dans ma wishlist":"Ajouter à ma wishlist");bt.onclick=()=>toggle(id,n);ac.append(bt);
if(OWNER){const x=el("button","ghost","Marquer comme acheté");x.onclick=()=>buy(id,n);ac.append(x)}}
else if(OWNER){const x=el("button","ghost","Annuler l’achat");x.onclick=()=>cancel(id);ac.append(x)}
r.append(ic,m,pr,ac);return r}
function toggle(id,n){if(ME<0){ask();return}if(BOUGHT[id])return;const by=[...((WISH[id]||{}).by||[])],k=by.indexOf(ME),ref=DB&&DB.collection("wish").doc(String(id));
k<0?by.push(ME):by.splice(k,1);
if(by.length){WISH[id]={n,by};if(ref)ref.set({n,by}).catch(()=>{})}else{delete WISH[id];if(ref)ref.delete().catch(()=>{})}
log({k:"w",who:ME,id,n,a:k<0?1:0});fill();if(k<0)toast("« "+n+" » ajouté à ta wishlist",1)}
function buy(id,n){const t=tk(id),rq=req(id);if(!t){toast("Valeur en tokens inconnue ou nulle pour ce jeu.");return}
pick("Qui a acheté « "+n+" » ?",fmt(t)+" tokens × "+rq+" membre"+(rq>1?"s":"")+" = "+fmt(t*rq)+" tokens pour l’acheteur.",i=>{
const rec={n,by:i,rq,tk:t,gain:t*rq,t:Date.now(),w:[...((WISH[id]||{}).by||[])]};BOUGHT[id]=rec;
if(DB)DB.collection("bought").doc(String(id)).set(rec).catch(()=>{});log({k:"b",who:i,id,n,rq,gain:rec.gain});fill()})}
function cancel(id){const b=BOUGHT[id];if(!b)return;delete BOUGHT[id];if(DB)DB.collection("bought").doc(String(id)).delete().catch(()=>{});log({k:"c",who:b.by,id,n:b.n,gain:b.gain});fill()}
function evRow(e){const r=el("li","row ev");r.append(el("span","dt",dt(e.t)),col(e.who));
const tx={w:()=>e.a?" a ajouté « "+e.n+" » à sa wishlist":" a retiré « "+e.n+" » de sa wishlist",b:()=>" a acheté « "+e.n+" » et gagné "+fmt(e.gain)+" tokens (×"+e.rq+")",c:()=>" : achat annulé de « "+e.n+" » (−"+fmt(e.gain)+" tokens)"}[e.k];
r.append(el("span","",tx?tx():""));return r}
function view(){PG.hidden=page==="accueil";document.querySelectorAll("header a[data-p]").forEach(a=>a.toggleAttribute("aria-current",a.dataset.p===page));
if(page==="accueil")return;PG.replaceChildren();LIST=INFO=null;PG.style.setProperty("--a",page==="liste"?MC[LM]:"120,215,205");
const T={catalogue:"Catalogue",wishlist:"Wishlist commune",tokens:"Tokens",historique:"Historique",themes:"Thèmes",liste:"Liste de souhaits · "+NAMES[LM]}[page],
S={catalogue:"",wishlist:"Les jeux voulus par la bande, avec les membres qui les ont ajoutés.",liste:"Les jeux que "+NAMES[LM]+" a ajoutés à sa wishlist.",tokens:"Chaque achat rapporte les tokens du jeu multipliés par le nombre de membres qui le voulaient.",historique:"Tout ce qui se passe dans la bande, avec la date.",themes:""}[page];
const w=el("div","pw"),h=el("div","ph");
h.innerHTML='<svg viewBox="0 0 34 34" aria-hidden="true"><path d="M17 2l13 7.5v15L17 32 4 24.5v-15z" fill="none" stroke-width="1.6" style="stroke:rgb(var(--a))"/><path d="M17 11l6 6-6 6-6-6z" style="fill:rgb(var(--a))"/></svg>';
h.append(el("h2","",T));w.append(h);INFO=el("p","sub",S);w.append(INFO);
if(["catalogue","wishlist","liste"].includes(page))w.append(who());
if(page==="catalogue"){const i=el("input");i.type="search";i.placeholder="Rechercher un jeu";i.setAttribute("aria-label","Rechercher un jeu");i.value=Q;i.oninput=()=>{Q=i.value;fill();if(DB&&window.SF&&Q.trim().length>2){clearTimeout(ST);ST=setTimeout(async()=>{const t=Q.trim(),r=await SF.search(t);r.forEach(x=>CAT[x.id]=x.data);SR=r.map(x=>x.id);SQ=t;fill()},300)}};w.append(i)}
if(page!=="themes"){LIST=el("ul","tree");w.append(LIST)}PG.append(w);fill()}
function fill(){if(!LIST)return;LIST.replaceChildren();
const none=t=>LIST.append(el("li","empty",DBS===0?"Chargement…":DBS===2&&page==="catalogue"?"Base de données indisponible : vérifie ta connexion.":t));
if(page==="tokens"){const T=totals(),mx=Math.max(1,...T);[0,1,2,3,4,5].sort((a,b)=>T[b]-T[a]||a-b).forEach((i,k)=>{
const r=el("li","row bo"+(i===ME?" me":"")),bar=el("div","bar"),f=el("i");r.style.setProperty("--a",MC[i]);f.style.width=(100*T[i]/mx)+"%";f.style.background="rgb("+MC[i]+")";bar.append(f);
r.append(el("span","rk",String(k+1)),col(i),bar,el("b","",fmt(T[i])+" tokens"));LIST.append(r)});return}
if(page==="historique"){if(!EV.length)none("Aucun événement pour l’instant.");EV.forEach(e=>LIST.append(evRow(e)));return}
if(page==="catalogue"){INFO.textContent=META?"Prix mis à jour le "+new Date(META).toLocaleString("fr-FR")+".":"Prix non synchronisés pour l’instant : la mise à jour automatique (toutes les 1 h 30) n’est pas encore branchée.";
const q=Q.trim().toLowerCase(),rk=n=>{n=(n||"").toLowerCase();return n===q?0:n.startsWith(q)?1:n.includes(" "+q)?2:3},nm=g=>g.n||"",a=(q&&SQ.toLowerCase()===q)?SR.filter(id=>CAT[id]).map(id=>[id,CAT[id]]):Object.entries(CAT).filter(([,g])=>q?nm(g).toLowerCase().includes(q):g.tk!=null).sort((x,y)=>q?rk(x[1].n)-rk(y[1].n)||(y[1].p!=null)-(x[1].p!=null)||nm(x[1]).length-nm(y[1]).length||nm(x[1]).localeCompare(nm(y[1])):nm(x[1]).localeCompare(nm(y[1]))).slice(0,60);
if(!a.length)none(q?"Aucun jeu ne correspond.":"Tape le nom d’un jeu dans la barre de recherche.");
a.forEach(([id,g])=>LIST.append(card(id,g.n||id)))}
else{const a=Object.entries(WISH).filter(([,g])=>page!=="liste"||(g.by||[]).includes(LM)).sort((x,y)=>y[1].by.length-x[1].by.length||(x[1].n||"").localeCompare(y[1].n||""));
if(!a.length)none(page==="liste"?"Aucun jeu dans cette liste pour l’instant.":"Aucun jeu pour l’instant. Ajoute-en depuis le catalogue.");
a.forEach(([id,g])=>LIST.append(card(id,g.n||id,chips(g.by||[]))))}}
function route(){const p=location.hash.slice(1),m=/^liste-([0-5])$/.exec(p);page=m?"liste":["catalogue","wishlist","tokens","historique","themes"].includes(p)?p:"accueil";if(m)LM=+m[1];Q="";view()}
addEventListener("hashchange",route);route();
(async()=>{try{const c=window.claude&&await claude.use("db"),U=window.claude&&await claude.use("user");
try{OWNER=!!(U&&await U.isOwner())}catch(e){}
if(!c){DBS=2;fill();return}DB=c;DBS=1;{const m=await SF.me();ME=m!=null?m:-1;if(ME<0)ask();else view()}SF.curated().then(r=>{r.forEach(x=>CAT[x.id]=x.data);fill()});
const need=()=>{const ids=[...new Set([...Object.keys(WISH),...Object.keys(BOUGHT)])].filter(i=>!CAT[i]);if(ids.length)SF.byIds(ids).then(r=>{r.forEach(x=>CAT[x.id]=x.data);fill()})};
const sub=(n,f)=>c.collection(n).onSnapshot(s=>{f(s.docs);fill();need()},()=>{});
sub("wish",d=>{WISH={};d.forEach(x=>WISH[x.id]=x.data())});sub("bought",d=>{BOUGHT={};d.forEach(x=>BOUGHT[x.id]=x.data())});
c.collection("catalog").limit(500).onSnapshot(s=>{CAT={};s.docs.forEach(x=>CAT[x.id]=x.data());fill()},()=>{});
c.collection("events").orderBy("t","desc").limit(200).onSnapshot(s=>{EV=s.docs.map(x=>x.data());fill()},()=>{});
c.doc("meta/catalog").onSnapshot(s=>{META=s.exists?s.data().updated:null;fill()},()=>{});fill()}catch(e){DBS=2;fill()}})();
</script>
</body>
</html>
