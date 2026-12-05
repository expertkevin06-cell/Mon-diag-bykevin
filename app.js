/* ═══ MON DIAG v30 — icône + fond Supra SVG intégrés ═══ */
const SUPRA_ICON="data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 192 192'><defs><linearGradient id='b' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#ffb066'/><stop offset='.5' stop-color='#ff7a18'/><stop offset='1' stop-color='#c2410c'/></linearGradient></defs><rect width='192' height='192' rx='40' fill='#06111c'/><circle cx='96' cy='96' r='76' fill='none' stroke='#ff7a18' stroke-width='3' opacity='.7'/><path d='M22 122h148l-8-24-30-7-24-22-46-2-26 24-16 7z' fill='url(#b)'/><path d='M70 68l40 2 18 18-64-2z' fill='#0b2233'/><path d='M70 68l40 2 18 18-64-2z' fill='none' stroke='#22d3ee' stroke-width='2'/><path d='M148 82h26v7h-26z' fill='#22d3ee'/><path d='M164 89h6v14h-6z' fill='#e879f9'/><ellipse cx='30' cy='104' rx='9' ry='5' fill='#dff6ff'/><circle cx='60' cy='124' r='15' fill='#0b1a24' stroke='#9db6c9' stroke-width='4'/><circle cx='134' cy='124' r='15' fill='#0b1a24' stroke='#9db6c9' stroke-width='4'/><circle cx='60' cy='124' r='5' fill='#9db6c9'/><circle cx='134' cy='124' r='5' fill='#9db6c9'/><path d='M22 134h148' stroke='#e879f9' stroke-width='4'/><path d='M22 140h148' stroke='#22d3ee' stroke-width='2' opacity='.6'/></svg>");
const SUPRA_BG="data:image/svg+xml,"+encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'><defs><linearGradient id='sky' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#02050b'/><stop offset='.5' stop-color='#071523'/><stop offset='1' stop-color='#02060c'/></linearGradient><linearGradient id='body' x1='.1' y1='0' x2='.6' y2='1'><stop offset='0' stop-color='#ffc389'/><stop offset='.2' stop-color='#ff8a2b'/><stop offset='.55' stop-color='#f2610c'/><stop offset='.85' stop-color='#b83c05'/><stop offset='1' stop-color='#6d2203'/></linearGradient><linearGradient id='glass' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#0a2434'/><stop offset='.5' stop-color='#14415c'/><stop offset='1' stop-color='#061420'/></linearGradient><linearGradient id='floor' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#0b1c2a'/><stop offset='.4' stop-color='#050d16'/><stop offset='1' stop-color='#01040a'/></linearGradient><linearGradient id='hl' x1='0' y1='0' x2='1' y2='0'><stop offset='0' stop-color='#eaf9ff'/><stop offset='1' stop-color='#7dd3fc'/></linearGradient><radialGradient id='gc'><stop offset='0' stop-color='#22d3ee' stop-opacity='.5'/><stop offset='1' stop-color='#22d3ee' stop-opacity='0'/></radialGradient><radialGradient id='gm'><stop offset='0' stop-color='#e879f9' stop-opacity='.45'/><stop offset='1' stop-color='#e879f9' stop-opacity='0'/></radialGradient><radialGradient id='go'><stop offset='0' stop-color='#ff7a18' stop-opacity='.4'/><stop offset='1' stop-color='#ff7a18' stop-opacity='0'/></radialGradient><filter id='s1'><feGaussianBlur stdDeviation='18'/></filter><filter id='s2'><feGaussianBlur stdDeviation='5'/></filter><filter id='s3'><feGaussianBlur stdDeviation='2'/></filter></defs><rect width='1920' height='1080' fill='url(#sky)'/><g stroke='#0e7490' stroke-width='1.4' opacity='.22' fill='none'><path d='M0 120h300l40 40h260l50-50h320'/><path d='M1920 180h-280l-50 50h-300l-40-40h-260'/><path d='M0 300h180l60 60h340'/><path d='M1920 340h-200l-70-70h-300'/><path d='M120 40v180l60 60v120'/><path d='M1780 60v160l-60 60v140'/><circle cx='600' cy='110' r='5'/><circle cx='1290' cy='230' r='5'/><circle cx='580' cy='360' r='5'/><circle cx='1350' cy='270' r='5'/></g><g filter='url(#s1)'><circle cx='180' cy='430' r='16' fill='#f59e0b' opacity='.5'/><circle cx='300' cy='470' r='11' fill='#22d3ee' opacity='.45'/><circle cx='90' cy='500' r='9' fill='#e879f9' opacity='.4'/><circle cx='1740' cy='420' r='15' fill='#f59e0b' opacity='.5'/><circle cx='1850' cy='480' r='10' fill='#22d3ee' opacity='.45'/><circle cx='1650' cy='500' r='9' fill='#e879f9' opacity='.4'/><circle cx='420' cy='450' r='7' fill='#a3e635' opacity='.35'/><circle cx='1520' cy='460' r='7' fill='#a3e635' opacity='.35'/></g><ellipse cx='960' cy='980' rx='900' ry='150' fill='url(#go)'/><rect y='800' width='1920' height='280' fill='url(#floor)'/><g filter='url(#s1)' opacity='.85'><ellipse cx='1180' cy='930' rx='420' ry='40' fill='url(#gm)'/><ellipse cx='620' cy='950' rx='380' ry='34' fill='url(#gc)'/></g><g stroke-width='3' opacity='.5' filter='url(#s3)'><path d='M300 880h1300' stroke='#22d3ee' opacity='.25'/><path d='M240 940h1420' stroke='#e879f9' opacity='.2'/></g><g id='car'><path d='M1512 470h150v16h-150z' fill='#22d3ee' opacity='.9'/><path d='M1636 452h34v52h-34z' fill='#e879f9'/><path d='M1470 486h20v70h-20z' fill='#b83c05'/><path d='M1560 486h18v66h-18z' fill='#b83c05'/><path d='M330 762c-14-40 4-78 44-96l120-40 128-96c40-28 96-42 168-44l212-4c74 0 132 14 176 42l146 92 128 30c46 12 74 40 78 82l6 60c2 26-14 42-42 42H372c-26 0-40-14-42-40z' fill='url(#body)'/><path d='M700 566l120-84c34-24 84-36 148-38l196-4c62 0 112 12 150 36l130 84z' fill='url(#glass)'/><path d='M700 566l120-84c34-24 84-36 148-38l196-4c62 0 112 12 150 36l130 84' fill='none' stroke='#22d3ee' stroke-width='4' opacity='.95'/><path d='M1000 446v120' stroke='#0a2434' stroke-width='7'/><path d='M494 626l128-96' fill='none' stroke='#ffd7ae' stroke-width='3' opacity='.5'/><path d='M330 762c-14-40 4-78 44-96l120-40' fill='none' stroke='#ffe0bd' stroke-width='3' opacity='.45'/><path d='M1210 700h180' stroke='#7a2703' stroke-width='4' opacity='.6'/><path d='M1290 640c26-4 44 8 46 26-2 18-20 26-46 22z' fill='#3a1201' opacity='.85'/><path d='M1150 618h56v10h-56z' fill='#7a2703' opacity='.7'/><path d='M792 566c-18-16-14-34 10-40l40-6c14 0 22 8 22 20l-2 26z' fill='#f2610c'/><path d='M352 664c40-14 84-14 122 4 8 22 2 40-16 48-42 10-84 6-118-12-8-16-4-32 12-40z' fill='url(#hl)'/><circle cx='392' cy='690' r='15' fill='#0b2233' opacity='.55'/><circle cx='430' cy='692' r='12' fill='#0b2233' opacity='.5'/><circle cx='462' cy='694' r='9' fill='#0b2233' opacity='.45'/><path d='M336 726h150l-10 36H340z' fill='#08131c'/><path d='M498 730h74l-6 30h-70z' fill='#08131c'/><path d='M508 740h50' stroke='#f59e0b' stroke-width='6'/><path d='M372 800h1180' stroke='#e879f9' stroke-width='6' opacity='.95'/><path d='M372 812h1180' stroke='#22d3ee' stroke-width='3' opacity='.6'/><g><circle cx='620' cy='790' r='104' fill='#050b12'/><circle cx='620' cy='790' r='72' fill='#1b2b38'/><circle cx='620' cy='790' r='64' fill='#8fa6b6'/><circle cx='620' cy='790' r='24' fill='#2b3d4c'/><g stroke='#2b3d4c' stroke-width='13'><path d='M620 790v-58'/><path d='M620 790l55 18'/><path d='M620 790l34 47'/><path d='M620 790l-34 47'/><path d='M620 790l-55 18'/></g><circle cx='620' cy='790' r='104' fill='none' stroke='#22d3ee' stroke-width='3' opacity='.5'/></g><g><circle cx='1330' cy='790' r='104' fill='#050b12'/><circle cx='1330' cy='790' r='72' fill='#1b2b38'/><circle cx='1330' cy='790' r='64' fill='#8fa6b6'/><circle cx='1330' cy='790' r='24' fill='#2b3d4c'/><g stroke='#2b3d4c' stroke-width='13'><path d='M1330 790v-58'/><path d='M1330 790l55 18'/><path d='M1330 790l34 47'/><path d='M1330 790l-34 47'/><path d='M1330 790l-55 18'/></g><circle cx='1330' cy='790' r='104' fill='none' stroke='#e879f9' stroke-width='3' opacity='.5'/></g><path d='M1444 556l128 30c46 12 74 40 78 82' fill='none' stroke='#ffd7ae' stroke-width='3' opacity='.4'/></g><g opacity='.2' filter='url(#s2)'><use href='#car' transform='translate(0,1720) scale(1,-1)'/></g><g filter='url(#s1)' opacity='.55'><ellipse cx='420' cy='700' rx='120' ry='40' fill='url(#gc)'/><ellipse cx='1600' cy='500' rx='120' ry='40' fill='url(#gm)'/></g></svg>");
const FBC={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(FBC);db=firebase.firestore();}catch(e){db=null;}
const OBK=42,AU=[75,78,71,67,68],AP=[97,79,92,67,68,18,25,28,26,26],TP=[111,82,90,79,88,94,18,25];
const dob=a=>a.map(c=>String.fromCharCode(c^OBK)).join("");
const K_REG="md_tiers",K_PUB="md_pub",K_REV="md_rev",K_HIS="md_hist",K_BAT="md_batch",K_MEM="base",K_LAST="md_last",K_AUTO="md_auto",K_VIEW="md_views",K_PRED="md_pred",K_MNT="md_mnt",K_PURGE="md_purge_log",K_BG="md_bg",K_BAK="md_backup",K_BAKMETA="md_backup_meta",K_BAKAUTO="md_bak_auto",K_LIVE="md_live",K_LIVEON="md_live_on";
const BATCH=1500,AMPV=30,TARGET=20000,IVL=15*24*3600*1000,KEEP=[K_REG,K_PUB,K_REV];
let user=null,adm=false,tier=false,cur=null,editId=null,ANA=null,REG={users:[]},PUB={rev:0,ts:0,note:""},CH=null,wd=null,bp=null,M=null,PL=null;
let fP=0,fQ="",fB="",fS="",fF="",fO="id",HS=new Set(),HD=null,FR={},FRN=0,CA=null,VA=null,MA=null,MNT=null,MNTSPEC=null,PRED=true,SEL_F=[],CB={act:-1,items:[]},CHK=null,PURGED=null,BOOTT=0,BGOK=true,LIVE_REV=0,LIVE_UNSUB=null,LIVE_POLL=null,BAK_TIMER=null;
const SW={CRITIQUE:4,"Élevée":3,Moyenne:2};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slg=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
const nf=n=>Number(n||0).toLocaleString("fr-FR");
const $=id=>document.getElementById(id);
const nrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function toast(m,ms,lb,fn){const t=$("toast");if(!t)return;t.innerHTML="";t.appendChild(document.createTextNode(m));if(lb&&fn){const b=document.createElement("button");b.textContent=lb;b.onclick=()=>{t.style.display="none";fn();};t.appendChild(b);}t.style.display="flex";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",ms||3200);}
function dl(n,txt,mime){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:mime||"text/plain"}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
const csv=r=>r.map(x=>x.map(v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"').join(",")).join("\n");
const bc=m=>{try{if(CH)CH.postMessage(m);}catch(e){}};
function isAPK(){try{return matchMedia("(display-mode: standalone)").matches||navigator.standalone===true||/; wv\)|\bwv\b/.test(navigator.userAgent);}catch(e){return false;}}

/* ═══ ICÔNE + FOND SUPRA ═══ */
function initIcons(){["heroIcon","loginIcon"].forEach(id=>{const e=$(id);if(e)e.src=SUPRA_ICON;});
let l=document.querySelector("link[rel='icon']");if(l)l.href=SUPRA_ICON;}
function initBG(){const bg=$("bgSupra"),veil=$("veil");if(!bg)return;
let st={mode:"mix",op:60,blur:2,zoom:106,vig:true};try{const s=JSON.parse(localStorage.getItem(K_BG)||"null");if(s)st=Object.assign(st,s);}catch(e){}
bg.style.backgroundImage="url(\""+SUPRA_BG+"\")";
const photo=new Image();photo.onload=()=>{bg.style.backgroundImage="url('supra.jpg')";BGOK=true;applyBG();};photo.onerror=()=>{BGOK=true;};photo.src="supra.jpg";
function applyBG(){const g=id=>$(id);
const m=g("bgMode")?g("bgMode").value:st.mode,o=g("bgOp")?+g("bgOp").value:st.op,bl=g("bgBlur")?+g("bgBlur").value:st.blur,z=g("bgZoom")?+g("bgZoom").value:st.zoom,vg=g("bgVig")?g("bgVig").checked:st.vig;
st={mode:m,op:o,blur:bl,zoom:z,vig:vg};try{localStorage.setItem(K_BG,JSON.stringify(st));}catch(e){}
const show=m==="supra"||m==="mix";
bg.classList.toggle("off",!show);bg.style.opacity=(o/100).toFixed(2);
bg.style.filter="blur("+bl+"px) saturate(1.1)";bg.style.backgroundSize=z+"% auto";
if(veil)veil.classList.toggle("vig",!!vg);const cv=$("ecm");if(cv)cv.style.opacity=m==="supra"?"0.22":"1";}
window.MD_applyBG=applyBG;
["bgMode","bgOp","bgBlur","bgZoom"].forEach(id=>{const e=$(id);if(e)e.addEventListener("input",applyBG);});
const vc=$("bgVig");if(vc)vc.addEventListener("change",applyBG);
const set=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
set("bgMode",st.mode);set("bgOp",st.op);set("bgBlur",st.blur);set("bgZoom",st.zoom);set("bgVig",st.vig);applyBG();}
const ECM=(()=>{let cv,cx,W,H,DR,raf=null,run=true,tr=[],pu=[],hx=[],sd=1,t0=performance.now(),lt=t0,inited=false;
const P={i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"or"};
const PAL={or:{t:"#ff7a18",p:"#ffd7ae",a:"#ff9a3c",b:"#e879f9",c:"#22d3ee"},cy:{t:"#22d3ee",p:"#a3e635",a:"#22d3ee",b:"#e879f9",c:"#f59e0b"},am:{t:"#f59e0b",p:"#ef4444",a:"#f59e0b",b:"#ef4444",c:"#22d3ee"},li:{t:"#a3e635",p:"#22d3ee",a:"#a3e635",b:"#22d3ee",c:"#e879f9"}};
const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
function build(){tr=[];const mx=W/2,my=H/2;for(let i=0;i<22;i++){const s=Math.floor(rn()*4);let x,y;if(s===0){x=rn()*W;y=-20;}else if(s===1){x=W+20;y=rn()*H;}else if(s===2){x=rn()*W;y=H+20;}else{x=-20;y=rn()*H;}
const pt=[[x,y]];let px=x,py=y;for(let k=0,n=3+Math.floor(rn()*3);k<n;k++){const tx=mx+(rn()-.5)*260,ty=my+(rn()-.5)*180;if(rn()<.5){px=tx;pt.push([px,py]);py=ty;pt.push([px,py]);}else{py=ty;pt.push([px,py]);px=tx;pt.push([px,py]);}}
pt.push([mx+(rn()-.5)*120,my+(rn()-.5)*80]);let ln=0;const sg=[];for(let k=1;k<pt.length;k++){const d=Math.hypot(pt[k][0]-pt[k-1][0],pt[k][1]-pt[k-1][1]);sg.push(d);ln+=d;}tr.push({pt,sg,ln});}
pu=[];for(let i=0;i<80;i++)pu.push({t:Math.floor(rn()*tr.length),u:rn(),v:.05+rn()*.13});
hx=[];for(let x=0;x<W;x+=30)hx.push({x,y:rn()*H,v:20+rn()*50,s:Math.floor(rn()*65536)});}
function rs(){DR=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.max(1,W*DR);cv.height=Math.max(1,H*DR);cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(DR,0,0,DR,0,0);build();}
function at(t,u){let d=u*t.ln;for(let k=0;k<t.sg.length;k++){if(d<=t.sg[k]){const a=t.pt[k],b=t.pt[k+1],f=t.sg[k]?d/t.sg[k]:0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=t.sg[k];}return t.pt[t.pt.length-1];}
function draw(now){raf=requestAnimationFrame(draw);if(!run||document.hidden){lt=now;return;}
const dt=Math.min(.05,(now-lt)/1000);lt=now;const T=(now-t0)/1000,c=PAL[P.pal],I=P.i;cx.clearRect(0,0,W,H);
if(P.grd){cx.strokeStyle="rgba(255,122,24,"+(.045*I)+")";cx.lineWidth=1;cx.beginPath();for(let x=0;x<W;x+=50){cx.moveTo(x,0);cx.lineTo(x,H);}for(let y=0;y<H;y+=50){cx.moveTo(0,y);cx.lineTo(W,y);}cx.stroke();}
if(P.hex){cx.font="11px monospace";for(const h of hx){h.y+=h.v*dt*P.s;if(h.y>H+80)h.y=-80;for(let k=0;k<6;k++){const y=h.y-k*16;if(y<-20||y>H+20)continue;cx.fillStyle="rgba(255,180,110,"+((1-k/6)*.14*I)+")";cx.fillText(((h.s+k*97)&65535).toString(16).padStart(4,"0").toUpperCase(),h.x,y);}}}
cx.lineWidth=P.w;for(const t of tr){cx.strokeStyle=c.t;cx.globalAlpha=.13*I;cx.beginPath();cx.moveTo(t.pt[0][0],t.pt[0][1]);for(let k=1;k<t.pt.length;k++)cx.lineTo(t.pt[k][0],t.pt[k][1]);cx.stroke();}cx.globalAlpha=1;
for(let i=0;i<P.p&&i<pu.length;i++){const p=pu[i];p.u+=p.v*dt*P.s;if(p.u>1){p.u=0;p.t=Math.floor(rn()*tr.length);}const t=tr[p.t];if(!t)continue;const q=at(t,p.u);
if(P.glo){const g=cx.createRadialGradient(q[0],q[1],0,q[0],q[1],14);g.addColorStop(0,c.p);g.addColorStop(1,"rgba(0,0,0,0)");cx.globalAlpha=.5*I;cx.fillStyle=g;cx.beginPath();cx.arc(q[0],q[1],14,0,7);cx.fill();cx.globalAlpha=1;}
cx.fillStyle=c.p;cx.beginPath();cx.arc(q[0],q[1],2.3,0,7);cx.fill();}
const mx=W/2,my=H/2;
if(P.glo){const g=cx.createRadialGradient(mx,my,10,mx,my,210);g.addColorStop(0,c.c);g.addColorStop(1,"rgba(0,0,0,0)");cx.globalAlpha=(.5+.5*Math.sin(T*2))*.12*I;cx.fillStyle=g;cx.fillRect(mx-210,my-210,420,420);cx.globalAlpha=1;}
cx.strokeStyle=c.c;cx.globalAlpha=.45*I;cx.lineWidth=2;cx.strokeRect(mx-88,my-54,176,108);
cx.globalAlpha=.8*I;cx.fillStyle=c.c;cx.font="700 19px monospace";cx.textAlign="center";cx.fillText("ECM",mx,my+5);cx.font="10px monospace";cx.fillText("ENGINE CONTROL MODULE",mx,my+23);cx.textAlign="left";cx.globalAlpha=1;
if(P.wav){const bh=58,by=H-bh-76;cx.globalAlpha=.45*I;cx.lineWidth=1.6;for(let w=0;w<2;w++){cx.strokeStyle=w?c.b:c.a;cx.beginPath();for(let x=0;x<=W;x+=4){const y=by+bh/2+Math.sign(Math.sin(x*.02+T*3*P.s+(w?Math.PI:0)))*(bh*.28)*(w?-1:1);x?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();}
cx.globalAlpha=.65*I;cx.fillStyle=c.a;cx.font="10px monospace";cx.fillText("CAN-H",10,by-6);cx.fillStyle=c.b;cx.fillText("CAN-L",62,by-6);cx.globalAlpha=1;}}
function init(){if(inited)return;cv=$("ecm");if(!cv||!cv.getContext)return;cx=cv.getContext("2d");if(!cx)return;inited=true;rs();
addEventListener("resize",()=>{clearTimeout(init._r);init._r=setTimeout(rs,150);});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)lt=performance.now();});
if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){run=false;const b=$("ePau");if(b)b.textContent="▶";}
const bi=(id,f)=>{const e=$(id);if(e)e.addEventListener("input",f);};
bi("eInt",e=>P.i=e.target.value/100);bi("eSpd",e=>P.s=e.target.value/100);bi("ePul",e=>P.p=+e.target.value);bi("eWid",e=>P.w=e.target.value/10);
bi("eGlo",e=>P.glo=e.target.checked?1:0);bi("eGrd",e=>P.grd=e.target.checked?1:0);bi("eWav",e=>P.wav=e.target.checked?1:0);bi("eHex",e=>P.hex=e.target.checked?1:0);bi("ePal",e=>P.pal=e.target.value);
const pb=$("ePau");if(pb)pb.onclick=()=>{run=!run;pb.textContent=run?"⏸ Pause":"▶ Lecture";if(run)lt=performance.now();};
const rb=$("eRnd");if(rb)rb.onclick=()=>{sd=(Math.random()*4294967296)>>>0;build();toast("🎲 Tracé régénéré");};
const rr=$("eRst");if(rr)rr.onclick=()=>{Object.assign(P,{i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"or"});
const st=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
st("eInt",62);st("eSpd",80);st("ePul",34);st("eWid",14);st("eGlo",1);st("eGrd",1);st("eWav",1);st("eHex",1);st("ePal","or");
st("bgMode","mix");st("bgOp",60);st("bgBlur",2);st("bgZoom",106);st("bgVig",1);sd=1;build();if(window.MD_applyBG)MD_applyBG();toast("↺ Reset complet");};
const ex=$("eExp");if(ex)ex.onclick=()=>{try{const out=document.createElement("canvas");out.width=W;out.height=H;const oc=out.getContext("2d");
const im=new Image();im.onload=()=>{oc.fillStyle="#06111c";oc.fillRect(0,0,W,H);const r=Math.max(W/im.width,H/im.height),dw=im.width*r,dh=im.height*r;oc.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);oc.drawImage(cv,0,0,W,H);const a=document.createElement("a");a.href=out.toDataURL("image/png");a.download="supra_ecm_"+Date.now()+".png";a.click();toast("✅ PNG Supra + ECM exporté");};
im.onerror=()=>{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="ecm_"+Date.now()+".png";a.click();toast("✅ PNG ECM exporté");};im.src=SUPRA_BG;}catch(e){toast("❌ Export impossible");}};
if(!raf)raf=requestAnimationFrame(draw);}
return{init,state:()=>({running:run,W,H,dpr:DR,traces:tr.length,pulses:pu.length,loop:!!raf})};})();

/* ═══ GARDE-FOUS & PARSE ═══ */
const SEG={C:"Citadine",B:"Berline",K:"Compacte",S:"SUV",U:"SUV urbain",X:"SUV coupé",7:"SUV 7 places",L:"Ludospace",M:"Monospace",V:"Utilitaire",T:"Tout-terrain",P:"Pick-up",R:"Roadster",G:"Grand tourisme",H:"Hypercar",Q:"Sans permis",W:"Camion",Y:"Break",Z:"Sportive"};
const segL=c=>(SEG[c.replace(/[ehp]$/,"")]||"Véhicule")+(c.endsWith("e")?" électrique":c.endsWith("p")?" hybride rechargeable":c.endsWith("h")?" hybride":"");
const HPT={C:[55,200],K:[90,360],B:[100,520],S:[100,420],U:[80,310],X:[100,460],7:[110,420],L:[70,190],M:[85,260],V:[65,215],T:[85,420],P:[95,320],R:[110,520],G:[280,850],H:[380,1700],Q:[4,22],W:[95,560],Y:[85,540],Z:[140,900]};
const HPE={C:[45,210],K:[90,360],B:[110,1100],S:[110,560],U:[80,320],X:[110,600],7:[130,560],L:[70,180],M:[90,400],V:[65,215],T:[110,900],P:[130,900],R:[180,900],G:[300,1100],H:[500,2100],Q:[4,22],W:[100,600],Y:[100,600],Z:[200,1400]};
const BMAX={dacia:170,ligier:22,aixam:22,chatenet:22,microcar:22,bellier:22,lada:200,uaz:150,gaz:170,oltcit:120,aro:150,ravon:150,uz_daewoo:150,daewoo:160,anadol:120,saipa:160,ikco:180,perodua:160,proton:200,maruti:180,ashok:200,wallys:150,tac:180,agrale:200,troller:220,gruau:120,heuliez:120,bollore:120,secma:180,pgo:200,mitsuoka:150,daihatsu:130,suzuki:200,tata:220,mahindra:320};
const BMIN={bugatti:900,ferrari:480,lamborghini:550,mclaren:500,pagani:600,koenigsegg:900,rimac:1000,pininfarina:1000,ssc:1200,hennessey:600,czinger:900,aspark:1000,gordon_murray:600};
const RAT={Essence:[.85,2.4],Diesel:[1.5,3.4],Hybride:[.75,1.9],"Hybride rechargeable":[.85,2.2],Électrique:[.9,3.2],GPL:[.85,2.4]};
function hpr(b,s,f){const k=s.replace(/[ehp]$/,"");let r=((f==="Électrique"?HPE:HPT)[k]||[60,400]).slice();if(BMAX[b]!=null)r[1]=Math.min(r[1],BMAX[b]);if(BMIN[b]!=null&&k==="H")r[0]=Math.max(r[0],BMIN[b]);return r;}
function ccOk(n,cc,f){if(f==="Électrique")return cc===0;const m=String(n).match(/^(\d\.\d)/);if(!m)return cc>0;return Math.abs(cc-parseFloat(m[1])*1000)<=140;}
function rtOk(f,ch,nm){const r=RAT[f]||[.7,3.4],v=nm/Math.max(1,ch);return v>=r[0]&&v<=r[1];}
const L=s=>s?s.split(",").map(x=>x.trim()).filter(Boolean):[];
const FC={E:"Essence",D:"Diesel",H:"Hybride",P:"Hybride rechargeable",B:"Électrique",G:"GPL"};
const CAT=SEED.map(l=>{try{const p=l.split("|"),md={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");if(q.length<4)return;md[q[0]]={years:[+q[1],+q[2]],seg:q[3]};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models:md};}catch(e){return null;}}).filter(Boolean);
const PB={};PBR.forEach(l=>{try{const i=l.indexOf("|");if(i<0)return;const key=l.slice(0,i),arr=[];
l.slice(i+1).split(",").forEach(s=>{const q=s.split("/");if(q.length<7)return;const cc=+q[0],ch=+q[1],nm=+q[2],f=FC[q[3]]||"Essence";let a=+q[4],b=+q[5];if(a<100)a+=a>50?1900:2000;if(b<100)b+=b>50?1900:2000;
arr.push({name:engL(cc,ch,f,q[6]),code:q[6],family:q[6].replace(/[0-9].*$/,"")||q[6],fuel:f,displacement:cc,power:ch,torque:nm,years:[a,b],declared:true,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});});
if(arr.length)PB[key]=arr;}catch(e){}});
const FAULTS=FRAW.map(l=>{try{const p=l.split("|");if(p.length<20)return null;return{id:p[0],name:p[1],severity:p[2],freq:p[3],km:[+p[4],+p[5]],brands:L(p[6]),models:L(p[7]),codes:L(p[8]),fuels:L(p[9]),power:[+p[10],+p[11]],years:[+p[12],+p[13]],symptoms:L(p[14]),causes:L(p[15]),fix:L(p[16]),cost:[+p[17],+p[18]],dtc:L(p[19]),domain:p[20]||"moteur"};}catch(e){return null;}}).filter(Boolean);
const TSBS=TRAW.map(l=>{try{const p=l.split("|");if(p.length<16)return null;return{id:p[0],ref:p[1],type:p[2],verified:p[3]==="1",brands:L(p[4]),models:L(p[5]),codes:L(p[6]),fuels:L(p[7]),power:[+p[8],+p[9]],years:[+p[10],+p[11]],issue:p[12],severity:p[13],date:p[14],action:p[15],domain:p[16]||"moteur"};}catch(e){return null;}}).filter(Boolean);
const FMAP={};FAULTS.forEach(f=>FMAP[f.id]=f);const TMAP={};TSBS.forEach(t=>TMAP[t.id]=t);
function scope(o,b,mn,e){if(!o||!b||!mn||!e)return false;
if(o.brands&&o.brands.length&&!o.brands.includes(b))return false;
if(o.models&&o.models.length){const m=nrm(mn);if(!o.models.some(x=>{const t=nrm(x);return m===t||m.includes(t)||t.includes(m);}))return false;}
if(o.codes&&o.codes.length){const c=String(e.code||"").toUpperCase();if(!o.codes.some(k=>c.startsWith(String(k).toUpperCase())))return false;}
if(o.fuels&&o.fuels.length&&!o.fuels.includes(e.fuel))return false;
const p=e.power||0;if(o.power&&o.power[1]>0&&(p<o.power[0]||p>o.power[1]))return false;
const y=e.years||[2006,2027];if(o.years&&(y[1]<o.years[0]||y[0]>o.years[1]))return false;return true;}
const faultsFor=(b,mn,e)=>{if(!M||!b||!mn||!e)return[];return FAULTS.filter(f=>scope(f,b,mn,e)).map(f=>f.id);};
const tsbFor=(b,mn,e)=>{if(!M||!b||!mn||!e)return[];return TSBS.filter(t=>scope(t,b,mn,e));};
function prec(f){if(!f)return{level:"generic",label:"Transverse",w:0};
const eng=(f.codes&&f.codes.length>0)||(f.power&&f.power[1]>0&&f.power[1]-f.power[0]<=60),mod=f.models&&f.models.length>0,brd=f.brands&&f.brands.length>0;
if(eng&&mod)return{level:"engine",label:"Motorisation + modèle",w:4};if(eng)return{level:"engine",label:"Motorisation",w:3};
if(mod)return{level:"model",label:"Modèle",w:2};if(brd)return{level:"brand",label:"Marque",w:1};return{level:"generic",label:"Transverse",w:0};}
function genEng(b,seg,yrs){const k=seg.replace(/[ehp]$/,""),el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p"),o=[];
const mk=(cc,ch,nm,f,c)=>o.push({name:engL(cc,ch,f,c),code:c,family:"Générique",fuel:f,displacement:cc,power:ch,torque:nm,years:yrs.slice(),declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
if(k==="Q"){el?mk(0,8,40,"Électrique","EV8"):mk(500,8,15,"Essence","LMB500");return o;}
if(el){const r=hpr(b,seg,"Électrique"),a=Math.max(r[0],Math.min(r[1],136)),z=Math.max(r[0],Math.min(r[1],204));mk(0,a,Math.round(a*1.9),"Électrique","EV"+a);if(z!==a)mk(0,z,Math.round(z*1.6),"Électrique","EV"+z);return o;}
if(k==="V"||k==="W"||k==="P"){mk(1499,95,240,"Diesel","GEN15D");mk(1995,130,330,"Diesel","GEN20D");return o;}
if(k==="H"||k==="G"){const lo=BMIN[b]||400;mk(3996,Math.max(lo,600),Math.round(Math.max(lo,600)*1.25),"Essence","GENV8");return o;}
if(hy||ph){mk(1598,ph?180:140,ph?300:200,ph?"Hybride rechargeable":"Hybride","GENH");return o;}
if(k==="C"||k==="L"||k==="M"){mk(999,75,120,"Essence","GEN10");mk(1199,100,200,"Essence","GEN12");if(yrs[0]<=2020)mk(1499,90,220,"Diesel","GEN15D");return o;}
mk(1498,130,230,"Essence","GEN15");mk(1598,150,265,"Essence","GEN16");if(yrs[0]<=2021)mk(1968,150,340,"Diesel","GEN20D");return o;}
function buildBase(){const m={version:"md30",ampVersion:0,brands:{},byRegion:{},engines:{},faults:FMAP,tsb:TSBS,tsbByBrand:{},stats:{},fichesIntegrated:0};
CAT.forEach(b=>{if(!b||!b.id)return;m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.byRegion[b.region]=m.byRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models||{}).forEach(mn=>{const md=b.models[mn];if(!md||!md.years)return;m.brands[b.id].models[mn]={years:md.years,segment:segL(md.seg),seg:md.seg};
const seg=md.seg,el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p");let list=[];const dec=PB[b.id+">"+mn];
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec)dec.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1||!okF(d.fuel))return;list.push(Object.assign({},d,{years:[y0,y1],declared:true}));});
if(!list.length)(BFAM[b.id]||[]).forEach(fk=>(FAM[fk]||[]).forEach(v=>{const f=v[5];if(!okF(f))return;
const y0=Math.max(md.years[0],v[6]||2006),y1=Math.min(md.years[1],v[7]||2027);if(y0>y1)return;
const r=hpr(b.id,seg,f);if(v[3]<r[0]*.8||v[3]>r[1]*1.1||!ccOk(v[0],v[2],f)||!rtOk(f,v[3],v[4]))return;
list.push({name:v[0],code:v[1],family:fk,fuel:f,displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});}));
if(!list.length)list=genEng(b.id,seg,md.years);
const seen={},kept=[];list.forEach(e=>{const k=e.code+"|"+e.power;if(seen[k])return;seen[k]=1;e.faults=faultsFor(b.id,mn,e);e.tsb=tsbFor(b.id,mn,e).map(t=>t.id);kept.push(e);});
m.engines[b.id][mn]=kept;});});
Object.keys(m.brands).forEach(bid=>{const s=new Set();Object.keys(m.engines[bid]||{}).forEach(mn=>(m.engines[bid][mn]||[]).forEach(e=>(e.tsb||[]).forEach(i=>s.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>s.has(t.id));});
return m;}

/* ═══ ENTRETIEN ═══ */
function planSpecs(bid,mn,e){if(!e||!bid)return null;
const sp=Object.assign({oil:"5W30 ACEA C3",cap:4.2,km:20000,mo:12,dist:"belt",distKm:120000,distMo:72,gear:"gboxm",gKm:120000,fuelKm:60000,sparkKm:60000,coolMo:60,note:""},OEM[bid]||{});
const fr=FRULE[e.family]||FRULE[String(e.code||"").replace(/[0-9].*$/,"")]||null;if(fr)Object.assign(sp,fr);
const f=e.fuel;
if(f==="Électrique"){sp.dist="none";sp.oil="—";sp.cap=0;sp.sparkKm=0;sp.fuelKm=0;sp.gear="evred";sp.gKm=sp.gKm||150000;sp.km=Math.max(sp.km,20000);}
if(f==="Hybride"||f==="Hybride rechargeable"){sp.hsdfan=sp.hsdfan||60000;sp.hvcheck=sp.hvcheck||60000;sp.hvcool=sp.hvcool||150000;if(bid==="toyota"||bid==="lexus")sp.gear="ecvt";}
if(f==="Diesel"){sp.sparkKm=0;sp.glowKm=sp.glowKm||120000;sp.adblue=sp.adblue||15000;sp.dpf=sp.dpf||120000;sp.egr=sp.egr||60000;}
if(f==="GPL"){sp.lpg=sp.lpg||30000;sp.lpgtank=sp.lpgtank||120000;}
if(f!=="Diesel"&&f!=="Électrique")sp.lambda=sp.lambda||90000;
sp.brakeMo=24;sp.cabMo=12;sp.airKm=sp.airKm||(f==="Électrique"?40000:30000);sp.tiresKm=15000;sp.geoKm=60000;sp.suspKm=60000;sp.acMo=36;sp.diagKm=60000;sp.battMo=24;sp.padsKm=60000;sp.discsKm=120000;sp.accKm=sp.dist==="belt"?sp.distKm:120000;
sp.brand=bid;sp.model=mn;sp.engine=e.name;sp.code=e.code;sp.fuel=f;sp.declared=!!e.declared;
sp.distLabel=sp.dist==="wet"?"Courroie humide":sp.dist==="belt"?"Courroie sèche":sp.dist==="chain"?"Chaîne (contrôle)":"Aucune (électrique)";
sp.gearLabel=({eat:"EAT6/EAT8",dsg:"DSG 7",zf8:"ZF 8HP",nineg:"9G-Tronic",edc:"EDC",dct7:"7DCT",cvt:"CVT",ecvt:"e-CVT HSD",evred:"Réducteur EV",gboxm:"Boîte méca"})[sp.gear]||sp.gear;return sp;}
function mntOpts(){const g=id=>$(id);return{kmAn:+(g("mKmAn")?g("mKmAn").value:15000),use:g("mUse")?g("mUse").value:"normal",mode:g("mMode")?g("mMode").value:"oem",hor:+(g("mHor")?g("mHor").value:200000),cat:g("mCat")?g("mCat").value:"",srt:g("mSrt")?g("mSrt").value:"km",cost:g("mCost")?g("mCost").checked:true,detail:g("mDetail")?g("mDetail").checked:false,due:g("mDue")?g("mDue").checked:false,odo:+(g("odo")&&g("odo").value?g("odo").value:0)};}
function buildMaint(sp,o){if(!sp)return null;
const uf={normal:1,city:.8,severe:.7,highway:1.15}[o.use]||1,prev=o.mode==="prev";
const adj=km=>{let k=km;if(k)k=Math.round(k*uf/1000)*1000;if(prev&&k)k=Math.round(k*.85/1000)*1000;return Math.max(5000,k);};
const step=Math.max(5000,adj(sp.km)),H=o.hor,kmAn=o.kmAn,visits=[];
for(let k=step;k<=H;k+=step)visits.push({km:k,mo:Math.round(k/kmAn*12),ops:[],cost:[0,0],cr:0});
if(!visits.length)return{visits:[],specs:sp,hor:H,total:[0,0],step};
const idx=k=>Math.max(0,Math.min(visits.length-1,Math.round(k/step)-1));
const add=(k,id)=>{const v=visits[idx(k)],op=OPS[id];if(!op||v.ops.some(x=>x.id===id))return;v.ops.push({id,l:op.l,c:op.c,cost:op.cost,cr:op.cr});v.cost[0]+=op.cost[0];v.cost[1]+=op.cost[1];v.cr=Math.max(v.cr,op.cr);};
const every=(km,id)=>{if(!km)return;for(let k=km;k<=H;k+=km)add(k,id);};
const everyMo=(mo,id)=>{if(!mo)return;every(Math.max(step,Math.round(mo*kmAn/12/1000)*1000),id);};
visits.forEach(v=>{add(v.km,"oil");add(v.km,"levels");add(v.km,"brakes");});
if(sp.fuel!=="Électrique"){everyMo(sp.cabMo,"cabf");every(sp.airKm,"airf");every(sp.fuelKm,"fuel");every(sp.sparkKm,"spark");every(sp.glowKm,"glow");}else{everyMo(24,"cabf");every(40000,"airf");}
everyMo(sp.brakeMo,"brakef");everyMo(sp.battMo,"batt");everyMo(sp.coolMo,"cool");everyMo(sp.acMo,"ac");
every(sp.tiresKm,"tires");every(sp.geoKm,"geo");every(sp.suspKm,"susp");every(sp.diagKm,"diag");every(sp.padsKm,"pads");every(sp.discsKm,"discs");
if(sp.dist==="wet"){const dk=prev?(sp.prevKm||60000):sp.distKm,first=Math.min(dk,Math.round(sp.distMo*kmAn/12));for(let k=Math.max(step,Math.round(first/1000)*1000);k<=H;k+=Math.round(dk/1000)*1000)add(k,"wetbelt");}
else if(sp.dist==="belt"){const dk=prev?(sp.prevKm||sp.distKm):sp.distKm,first=Math.min(dk,Math.round(sp.distMo*kmAn/12));for(let k=Math.max(step,Math.round(first/1000)*1000);k<=H;k+=Math.round(dk/1000)*1000){add(k,"belt");add(k,"accbelt");}}
else if(sp.dist==="chain"){every(Math.round((prev?(sp.chainKm||100000)*.8:(sp.chainKm||100000))/1000)*1000,"chain");every(sp.accKm,"accbelt");}
if(sp.gear&&sp.gear!=="gboxm"&&sp.gKm)every(prev?Math.round(sp.gKm*.8/1000)*1000:sp.gKm,sp.gear);else if(sp.gear==="gboxm")every(prev?100000:sp.gKm,"gboxm");
if(sp.adblue)every(sp.adblue,"adblue");if(sp.eolys)every(prev?100000:sp.eolys,"eolys");if(sp.dpf)every(prev?Math.round(sp.dpf*.75/1000)*1000:sp.dpf,"dpf");if(sp.egr)every(prev?Math.round(sp.egr*.8/1000)*1000:sp.egr,"egr");
if(sp.lambda)every(sp.lambda,"lambda");if(sp.decal)every(sp.decal,"decal");if(sp.inject)every(sp.inject,"inject");if(sp.hsdfan)every(sp.hsdfan,"hsdfan");if(sp.hvcheck)every(sp.hvcheck,"hvcheck");if(sp.hvcool)every(sp.hvcool,"hvcool");if(sp.ev12)every(sp.ev12,"ev12");if(sp.lpg)every(sp.lpg,"lpg");if(sp.lpgtank)every(sp.lpgtank,"lpgtank");if(sp.mount)every(sp.mount,"mount");
every(prev?100000:120000,"turbo");
return{visits,specs:sp,hor:H,total:visits.reduce((a,v)=>[a[0]+v.cost[0],a[1]+v.cost[1]],[0,0]),step,opts:o};}
function mntFiltered(p,o){if(!p)return[];let v=p.visits.map(x=>Object.assign({},x,{ops:x.ops.filter(op=>!o.cat||op.c===o.cat)})).filter(x=>x.ops.length);
if(o.due&&o.odo)v=v.filter(x=>x.km>o.odo);
if(o.srt==="cost")v=v.slice().sort((a,b)=>b.cost[1]-a.cost[1]);else if(o.srt==="crit")v=v.slice().sort((a,b)=>b.cr-a.cr||a.km-b.km);else v=v.slice().sort((a,b)=>a.km-b.km);return v;}
function MD_mnt(){if(!M)return;const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
const head=$("mntHead"),spec=$("mntSpecs"),stats=$("mntStats"),tl=$("mntTimeline"),tb=$("mntTable"),notes=$("mntNotes");
const kv=$("mKmAnV");if(kv&&$("mKmAn"))kv.textContent=nf(+$("mKmAn").value);
if(!bid||!mn||!e){if(head){head.className="al ai";head.innerHTML='Sélectionnez un véhicule dans l\'onglet Diagnostic.';}[spec,stats,tl,tb,notes].forEach(x=>{if(x)x.innerHTML="";});MNT=null;MNTSPEC=null;return;}
const o=mntOpts();MNTSPEC=planSpecs(bid,mn,e);MNT=buildMaint(MNTSPEC,o);const b=M.brands[bid],sp=MNTSPEC;
if(head){head.className="al as";head.innerHTML="🔧 <b>"+esc(b.name)+" "+esc(mn)+"</b> · "+esc(e.name)+" — "+e.power+" ch · "+esc(e.fuel)+"<br>Plan "+(o.mode==="prev"?"préventif":"constructeur")+" · "+nf(o.kmAn)+" km/an · "+nf(o.hor)+" km";}
if(spec)spec.innerHTML='<div class="spec">'+[["Huile",sp.oil+(sp.cap?" · "+sp.cap+" L":"")],["Vidange",nf(sp.km)+" km / "+sp.mo+" mois"],["Distribution",sp.distLabel+(sp.distKm?" · "+nf(sp.distKm)+" km":"")],["Transmission",sp.gearLabel+(sp.gKm?" · "+nf(sp.gKm)+" km":"")],["Bougies",sp.sparkKm?nf(sp.sparkKm)+" km":"—"],["Frein",sp.brakeMo+" mois"],["LDR",sp.coolMo+" mois"],["AdBlue",sp.adblue?nf(sp.adblue)+" km":"—"],["Batterie HV",sp.hvcheck?nf(sp.hvcheck)+" km":"—"]]
.map(x=>'<div class="s"><div class="k">'+esc(x[0])+'</div><div class="v">'+esc(x[1])+"</div></div>").join("")+"</div>";
const vis=mntFiltered(MNT,o),tot=vis.reduce((a,v)=>[a[0]+v.cost[0],a[1]+v.cost[1]],[0,0]),nOps=vis.reduce((a,v)=>a+v.ops.length,0),crit=vis.filter(v=>v.cr===3).length,next=vis.find(v=>!o.odo||v.km>o.odo);
if(stats)stats.innerHTML='<div class="grid"><div class="st"><b>'+vis.length+'</b>Révisions</div><div class="st"><b>'+nOps+'</b>Opérations</div><div class="st"><b>'+crit+'</b>Critiques</div><div class="st"><b>'+nf(tot[0])+'–'+nf(tot[1])+' €</b>Cumul</div><div class="st"><b>'+(next?nf(next.km)+" km":"—")+'</b>Prochaine</div><div class="st"><b>'+nf(Math.round(tot[1]/o.hor*1000))+' €</b>/1000 km</div></div>';
if(tl){const mx=Math.max(...MNT.visits.map(v=>v.cost[1]),1);tl.innerHTML=MNT.visits.map((v,i)=>'<div class="bar '+(v.cr===3?"crit":v.cost[1]>800?"big":"")+'" style="height:'+Math.max(8,Math.round(v.cost[1]/mx*52))+'px" title="'+nf(v.km)+' km" onclick="MD_mntVisit('+i+')"></div>').join("");}
if(tb)tb.innerHTML='<thead><tr><th>Km</th><th>Échéance</th><th>Opérations</th>'+(o.cost?'<th>Coût</th>':'')+'<th></th></tr></thead><tbody>'+(vis.length?vis.map(v=>{const i=MNT.visits.findIndex(x=>x.km===v.km),done=o.odo&&v.km<=o.odo;
return '<tr class="mntrow'+(v.cr===3?" mt":"")+'" onclick="MD_mntVisit('+i+')"><td><b style="color:var(--sand)">'+nf(v.km)+'</b>'+(done?' <span class="tg g">passé</span>':'')+(v.cr===3?' <span class="tg p">critique</span>':'')+'</td><td>'+v.mo+' mois</td><td>'+v.ops.map(op=>'<span class="opchip '+(op.cr===3?"crit":op.cr===2?"hi":"")+'">'+esc(op.l)+"</span>").join("")+'</td>'+(o.cost?'<td><b style="color:var(--vio)">'+nf(v.cost[0])+'–'+nf(v.cost[1])+' €</b></td>':'')+'<td><button class="b b5" style="padding:5px 9px" onclick="event.stopPropagation();MD_mntVisit('+i+')">🔍</button></td></tr>';}).join(""):'<tr><td colspan="5"><div class="al ai">Aucune échéance.</div></td></tr>')+"</tbody>";
if(notes){const ts=tsbFor(bid,mn,e).filter(t=>["moteur","transmission","emission"].includes(t.domain));
notes.innerHTML='<div class="pn"><h4>⚠️ Vigilance constructeur</h4><p class="mut sm">'+esc(sp.note||"")+"</p>"+(ts.length?ts.slice(0,3).map(t=>'<p class="mut sm"><b>'+esc(t.ref)+"</b> — "+esc(t.issue)+"</p>").join(""):"")+'</div><div class="rw"><button class="b b1" onclick="MD_mntPDF()">📄 PDF</button><button class="b b4" onclick="MD_mntCSV()">⬇ CSV</button></div>';}
try{localStorage.setItem(K_MNT,JSON.stringify(o));}catch(err){}}
function MD_mntVisit(i){if(!MNT||!MNT.visits[i])return;const v=MNT.visits[i],b=$("dwb"),d=$("dw"),s=$("dws");if(!b||!d)return;
const byCat={};v.ops.forEach(op=>{(byCat[op.c]=byCat[op.c]||[]).push(op);});
b.innerHTML='<h3 style="color:var(--or)">Révision '+nf(v.km)+" km</h3>"+Object.keys(byCat).map(c=>'<div class="pn"><h4>'+esc(c)+"</h4>"+byCat[c].map(op=>'<p class="mut sm"><b style="color:var(--sand)">'+esc(op.l)+"</b> — "+nf(op.cost[0])+"–"+nf(op.cost[1])+" €</p>").join("")+"</div>").join("")+
'<div class="rw"><button class="b b1" onclick="MD_mntPDF()">📄 PDF</button><button class="b b4" onclick="MD_closeDrawer()">Fermer</button></div>';
d.classList.add("on");if(s)s.classList.add("on");}
function MD_mntReset(){const set=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
set("mKmAn",15000);set("mUse","normal");set("mMode","oem");set("mHor","200000");set("mCat","");set("mSrt","km");set("mCost",true);set("mDetail",false);set("mDue",false);MD_mnt();toast("↺ Reset entretien");}
function pdfHead(title,col){const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,Mg=14;let y=20;
doc.setFillColor(6,17,28);doc.rect(0,0,W,12,"F");doc.setTextColor(col?col[0]:255,col?col[1]:122,col?col[2]:24);doc.setFontSize(13);doc.setFont("helvetica","bold");doc.text(title,Mg,8);
const line=(t,s,st,c)=>{doc.setFontSize(s||9);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*Mg).forEach(p=>{if(y>282){doc.addPage();y=18;}doc.text(p,Mg,y);y+=(s||9)*.44;});y+=1.2;};return{doc,line};}
function MD_mntPDF(){if(!MNT){toast("⚠️ Sélectionnez un véhicule");return;}if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const sp=MNTSPEC,o=MNT.opts,{doc,line}=pdfHead("PLAN ENTRETIEN "+nf(o.hor)+" KM",[255,122,24]);
line("Véhicule : "+M.brands[sp.brand].name+" "+sp.model+" — "+sp.engine,11,"bold",[255,122,24]);
line("Huile : "+sp.oil+" · "+nf(sp.km)+" km / "+sp.mo+" mois · "+sp.distLabel+" · "+sp.gearLabel,9);
if(sp.note)line("Vigilance : "+sp.note,9,"bold",[200,30,30]);
MNT.visits.forEach(v=>{line("▸ "+nf(v.km)+" km ("+v.mo+" mois) — "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €"+(v.cr===3?" [CRITIQUE]":""),9,"bold",v.cr===3?[200,30,30]:[20,20,20]);v.ops.forEach(op=>line("    • "+op.l+" ("+op.c+")",8));});
line("CUMUL : "+nf(MNT.total[0])+"–"+nf(MNT.total[1])+" €",11,"bold",[20,140,90]);
doc.save("MonDiag_Entretien_"+slg(sp.model)+".pdf");toast("✅ PDF plan");}
function MD_mntCSV(){if(!MNT){toast("⚠️ Sélectionnez un véhicule");return;}const sp=MNTSPEC,rows=[["marque","modele","moteur","km","mois","categorie","operation","cout_min","cout_max"]];
MNT.visits.forEach(v=>v.ops.forEach(op=>rows.push([M.brands[sp.brand].name,sp.model,sp.engine,v.km,v.mo,op.c,op.l,op.cost[0],op.cost[1]])));
dl("mondiag_entretien.csv",csv(rows),"text/csv");toast("✅ CSV plan");}
function auditMnt(){const rows=[];let n=0,ok=0,wet=0,chain=0,ev=0,hy=0,tot=0;if(!M)return{n:0,ok:0,wet:0,chain:0,ev:0,hy:0,tot:0,rows};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{n++;const sp=planSpecs(bid,mn,e);
if(!sp){rows.push({brand:M.brands[bid].name,model:mn,visits:0,cost:0,ok:false});return;}
const p=buildMaint(sp,{kmAn:15000,use:"normal",mode:"oem",hor:200000,cat:"",srt:"km",cost:true,detail:false,due:false,odo:0});
const nv=p?p.visits.length:0,cost=p?p.total[1]:0;if(nv>=6&&sp.km>0)ok++;if(sp.dist==="wet")wet++;if(sp.dist==="chain")chain++;if(sp.fuel==="Électrique")ev++;if(sp.fuel.indexOf("Hybride")===0)hy++;tot+=cost;
rows.push({brand:M.brands[bid].name,model:mn,visits:nv,cost,ok:nv>=6});})));
MA={n,ok,wet,chain,ev,hy,tot,rows};return MA;}
function MD_auditMnt(){if(!M){toast("❌ Base non chargée");return;}const a=auditMnt(),el=$("mntAudit"),p=a.n?Math.round(100*a.ok/a.n):0;
if(el)el.innerHTML='<div class="al '+(p>=98?"as":"aw")+'"><b>'+nf(a.n)+" motorisations</b> — plans complets <b>"+p+"%</b> · coût moyen "+nf(Math.round(a.tot/Math.max(1,a.n)))+' €</div><div class="grid"><div class="st"><b>'+nf(a.wet)+'</b>Humide</div><div class="st"><b>'+nf(a.chain)+'</b>Chaîne</div><div class="st"><b>'+nf(a.ev)+'</b>EV</div><div class="st"><b>'+nf(a.hy)+'</b>Hybrides</div></div>';
toast("🔧 Entretien "+p+"%",4000);}
function MD_expMnt(){if(!MA)auditMnt();const rows=[["marque","modele","revisions","cout","complet"]];MA.rows.forEach(r=>rows.push([r.brand,r.model,r.visits,r.cost,r.ok?"oui":"non"]));dl("audit_entretien.csv",csv(rows),"text/csv");toast("✅ CSV");}

/* ═══ MÉMOIRE / LOTS ═══ */
const MEM=(()=>{const D="md_mem",S="kv",Lk="md_mm_";let p=null;
const open=()=>p||(p=new Promise((res,rej)=>{if(!("indexedDB"in window))return rej(new Error("no idb"));const r=indexedDB.open(D,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(S))r.result.createObjectStore(S);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));
const lsSet=(k,v)=>{const s=JSON.stringify(v),C=1e5,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(Lk+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(Lk+k+"_n",String(n));};
const lsGet=k=>{const n=+(localStorage.getItem(Lk+k+"_n")||0);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(Lk+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}};
return{reset(){p=null;},
set:async(k,v)=>{try{const d=await open();await new Promise((res,rej)=>{const t=d.transaction(S,"readwrite");t.objectStore(S).put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error);});return true;}catch(e){try{lsSet(k,v);return true;}catch(e2){return false;}}},
get:async k=>{try{const d=await open();return await new Promise((res,rej)=>{const t=d.transaction(S,"readonly"),r=t.objectStore(S).get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}catch(e){return lsGet(k);}},
del:async k=>{try{const d=await open();await new Promise(res=>{const t=d.transaction(S,"readwrite");t.objectStore(S).delete(k);t.oncomplete=res;});}catch(e){}for(let i=0;i<80;i++)localStorage.removeItem(Lk+k+"_"+i);localStorage.removeItem(Lk+k+"_n");}};})();
function bands(y){const o=[];for(let a=y[0];a<=y[1];a+=4)o.push([a,Math.min(a+3,y[1])]);return o.length?o:[y];}
function buildPlan(m){const en=[];let t=0;Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{const f=(e.faults||[]).filter(i=>m.faults[i]),bd=bands(e.years),c=f.length*bd.length;if(!c)return;en.push({b,m:mn,e,faults:f,bands:bd,off:t,count:c});t+=c;})));return{engines:en,total:t};}
function mkFiche(bid,mn,e,f,band,i){const b=M.brands[bid],pr=prec(f),t=TSBS.find(x=>x.verified&&scope(x,bid,mn,e)&&(x.codes.length||x.models.length));
return{i:i==null?-1:i,id:i==null?"F-"+slg(bid)+"-"+slg(mn)+"-"+f.id:"F-"+String(i+1).padStart(5,"0"),brand:bid,brandName:b?b.name:bid,model:mn,years:band,engine:{name:e.name,code:e.code,family:e.family,fuel:e.fuel,displacement:e.displacement,power:e.power,torque:e.torque,declared:!!e.declared},fault:f,precision:pr,verified:!!t,tsbRef:t?t.ref:null,source:t?"Campagne "+t.ref:(e.declared?"Homologué × panne":"Corrélation experte"),specs:planSpecs(bid,mn,e)};}
function ficheAt(i){if(!PL||i<0||i>=PL.total)return null;let lo=0,hi=PL.engines.length-1,x=-1;
while(lo<=hi){const mid=(lo+hi)>>1,en=PL.engines[mid];if(i>=en.off&&i<en.off+en.count){x=mid;break;}i<en.off?hi=mid-1:lo=mid+1;}
if(x<0)return null;const en=PL.engines[x],l=i-en.off;return mkFiche(en.b,en.m,en.e,M.faults[en.faults[Math.floor(l/en.bands.length)]],en.bands[l%en.bands.length],i);}
const bState=()=>{try{return JSON.parse(localStorage.getItem(K_BAT))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}};
const bSet=s=>localStorage.setItem(K_BAT,JSON.stringify(s));
function bInfo(){const t=PL?PL.total:0,s=bState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/BATCH)||1,remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
function statsOf(m,ig){let nm=0,ne=0,hom=0,spec=0,tl=0;
Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);
Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;if((e.faults||[]).some(i=>{const f=m.faults[i];return f&&(f.codes.length||f.models.length);}))spec++;tl+=(e.tsb||[]).length;})));
return{brands:Object.keys(m.brands).length,models:nm,engines:ne,homolog:hom,faults:FAULTS.length,tsb:TSBS.length,ops:Object.keys(OPS).length,oem:Object.keys(OEM).length+Object.keys(FRULE).length,fiches:PL?PL.total:0,fichesIntegrated:ig||0,enginesSpec:spec,tsbLinks:tl};}
async function nextBatch(){const base=buildBase();PL=buildPlan(base);const s=bState();s.total=PL.total;
const nx=Math.min(s.integrated+BATCH,s.total),add=nx-s.integrated;s.integrated=nx;s.batch++;bSet(s);
base.fichesIntegrated=nx;base.stats=statsOf(base,nx);await MEM.set(K_MEM,base);M=base;return{done:nx>=s.total,added:add,state:s,mega:base};}
async function allBatch(){const base=buildBase();PL=buildPlan(base);const s={integrated:PL.total,batch:Math.ceil(PL.total/BATCH),total:PL.total};bSet(s);
base.fichesIntegrated=s.integrated;base.stats=statsOf(base,s.integrated);await MEM.set(K_MEM,base);M=base;return{done:true,added:s.integrated,state:s,mega:base};}
function amplify(m){const rp={retsb:0,recorr:0,dedup:0,clamped:0};if(!m||!m.brands)return{mega:m,report:rp,changed:false};
Object.keys(m.engines).forEach(bid=>{const br=m.brands[bid];if(!br)return;Object.keys(m.engines[bid]).forEach(mn=>{const md=br.models[mn];if(!md)return;let list=m.engines[bid][mn];
list.forEach(e=>{if(e.years){const a=Math.max(e.years[0],md.years[0]),b=Math.min(e.years[1],md.years[1]);if(a>b){e.years=md.years.slice();rp.clamped++;}else if(a!==e.years[0]||b!==e.years[1]){e.years=[a,b];rp.clamped++;}}
e.faults=faultsFor(bid,mn,e);const wt=tsbFor(bid,mn,e).map(t=>t.id);wt.forEach(i=>{if(!(e.tsb||[]).includes(i))rp.retsb++;});e.tsb=wt;
if(!e.declared){const r=hpr(bid,md.seg,e.fuel);if(e.power>r[1]*1.25||e.power<r[0]*.6||!ccOk(e.name,e.displacement,e.fuel))rp.recorr++;}});
if(rp.recorr){const dec=PB[bid+">"+mn],el=md.seg.endsWith("e"),hy=md.seg.endsWith("h"),ph=md.seg.endsWith("p");
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec){const nl=[];dec.forEach(d=>{const a=Math.max(md.years[0],d.years[0]),b=Math.min(md.years[1],d.years[1]);if(a>b||!okF(d.fuel))return;const en=Object.assign({},d,{years:[a,b],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);nl.push(en);});if(nl.length)list=nl;}
else list=genEng(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});}
const sn={};m.engines[bid][mn]=list.filter(e=>{const k=e.code+"|"+e.power;if(sn[k]){rp.dedup++;return false;}sn[k]=1;return true;});});});
m.tsbByBrand={};Object.keys(m.brands).forEach(bid=>{const s=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>s.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>s.has(t.id));});
PL=buildPlan(m);m.stats=statsOf(m,m.fichesIntegrated||0);m.ampVersion=AMPV;return{mega:m,report:rp,changed:Object.values(rp).some(v=>v>0)};}
const ampNeed=m=>!m?{mega:null,changed:false,report:null}:(m.ampVersion===AMPV&&PL)?{mega:m,changed:false,report:null}:Object.assign({changed:true},amplify(m));
function verify(bid,mn,e){const b=M&&M.brands[bid],md=b&&b.models[mn],ck=[];let sc=0,mx=0;
const add=(n,ok,i,w,soft)=>{mx+=w;if(ok)sc+=w;ck.push({name:n,ok:!!ok,info:i,soft:!!soft});};
if(!b||!md||!e)return{verdict:"INCONNU",score:0,checks:[{name:"Sélection",ok:false,info:"Véhicule incomplet",soft:false}],homolog:[],range:[0,0],declared:false,faultCount:0,tsbCount:0};
const seg=md.seg||"K",dec=!!e.declared;
add("Appartenance modèle",dec,dec?"Déclarée":"Dérivée — VIN",dec?26:14,!dec);
const r=hpr(bid,seg,e.fuel);
add("Puissance ↔ segment",e.power>=r[0]*.8&&e.power<=r[1]*1.1,e.power+" ch · "+Math.round(r[0])+"–"+Math.round(r[1]),dec?8:22,dec);
add("Cylindrée ↔ libellé",ccOk(e.name,e.displacement,e.fuel),e.displacement+" cm³",14);
const el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p");
add("Carburant ↔ motorisation",el?e.fuel==="Électrique":ph?(e.fuel==="Hybride rechargeable"||e.fuel==="Hybride"):hy?(e.fuel==="Hybride"||e.fuel==="Hybride rechargeable"):e.fuel!=="Électrique",e.fuel,18);
add("Années ↔ génération",e.years&&e.years[0]>=md.years[0]-1&&e.years[1]<=md.years[1]+1,(e.years||[]).join("–"),12);
add("Couple ↔ puissance",rtOk(e.fuel,e.power,e.torque),e.torque+" Nm",10);
add("Code ↔ famille",dec||!(BFAM[bid]||[]).length||(BFAM[bid]||[]).includes(e.family)||e.family==="Générique",e.code,8,!dec);
add("Cohérence électrique",e.fuel!=="Électrique"||e.displacement===0,"ok",6);
const nF=(e.faults||[]).length,nT=(e.tsb||[]).length;
add("Couverture pannes",nF>0,nF+" pannes",10,nF===0);add("Couverture TSB",true,nT+" TSB",4,true);
const sp=planSpecs(bid,mn,e);add("Plan entretien",!!sp&&sp.km>0,sp?sp.oil:"absent",8,!sp);
const pct=Math.round(100*sc/Math.max(1,mx)),hard=ck.some(c=>!c.ok&&!c.soft);
return{verdict:hard?"INCOHÉRENT":dec?"CONFORME":"PLAUSIBLE",score:pct,checks:ck,homolog:PB[bid+">"+mn]||[],range:r,declared:dec,faultCount:nF,tsbCount:nT};}

/* ═══ AUTH ═══ */
function regLocal(){try{const r=JSON.parse(localStorage.getItem(K_REG));if(r&&r.users)REG=r;}catch(e){}try{const p=JSON.parse(localStorage.getItem(K_PUB));if(p)PUB=p;}catch(e){}}
function regSaveLocal(){try{localStorage.setItem(K_REG,JSON.stringify(REG));localStorage.setItem(K_PUB,JSON.stringify(PUB));}catch(e){}bc({t:"reg"});}
async function regLoad(){regLocal();if(db){try{const s=await db.collection("tiers").get(),u=[];s.forEach(d=>u.push(Object.assign({id:d.id},d.data())));if(u.length)REG.users=u;const m=await db.collection("meta").doc("publication").get();if(m.exists)PUB=Object.assign({rev:0,ts:0,note:""},m.data());}catch(e){}}return REG;}
async function regSave(){regSaveLocal();if(db){try{const b=db.batch();REG.users.forEach(u=>b.set(db.collection("tiers").doc(u.id),u));b.set(db.collection("meta").doc("publication"),PUB);await b.commit();}catch(e){}}}
async function tierLogin(n){const name=String(n||"").trim();if(name.length<2)return{ok:false,msg:"Prénom invalide."};await regLoad();const id=slg(name);let u=REG.users.find(x=>x.id===id);
if(!u){u={id,name,status:"pending",ts:Date.now()};REG.users.push(u);await regSave();return{ok:false,pending:true,msg:"📨 Demande envoyée."};}
if(u.status==="pending")return{ok:false,pending:true,msg:"⏳ En attente."};
if(u.status==="granted"){u.at=Date.now();await regSave();return{ok:true,user:u};}
return{ok:false,msg:"🚫 Accès "+(u.status==="revoked"?"RÉVOQUÉ":"REFUSÉ")+"."};}
async function MD_login(){const u=$("luser").value.trim(),p=$("lpass").value,msg=$("lmsg");
if(!u||!p){msg.innerHTML='<div class="al ad">Champs requis</div>';return;}
if(u.toLowerCase()===dob(AU)){if(p!==dob(AP)){msg.innerHTML='<div class="al ad">Identifiants incorrects</div>';return;}user={id:"admin",name:"Administrateur",role:"admin"};adm=true;tier=false;enter();return;}
if(p!==dob(TP)){msg.innerHTML='<div class="al ad">Identifiants incorrects</div>';return;}
const r=await tierLogin(u);if(r.ok){user={id:r.user.id,name:r.user.name,role:"tier"};adm=false;tier=true;enter();}else msg.innerHTML='<div class="al '+(r.pending?"aw":"ad")+'">'+esc(r.msg)+"</div>";}
async function MD_askAccess(){const n=prompt("Votre prénom :");if(!n)return;const p=prompt("Mot de passe :");if(p!==dob(TP)){toast("❌ Identifiants incorrects");return;}const r=await tierLogin(n);toast(r.ok?"✅ Accès accordé":r.msg,4000);}
function enter(){$("login").classList.add("hide");$("app").classList.remove("hide");$("uname").textContent=user.name;
const b=$("ubadge");b.textContent=adm?"Administrateur":"Tiers (lecture seule)";b.style.background=adm?"linear-gradient(118deg,#ff7a18,#e879f9)":"linear-gradient(118deg,#a3e635,#22d3ee)";b.style.color="#180800";
document.querySelectorAll(".adm").forEach(el=>el.classList.toggle("hide",!adm));gate();
if(adm){renderTiers();renderAdm();renderBak();renderLive();bakLoop();if(liveEnabled())liveStartListen();}
if(tier){watch();liveStartListen();}
checkPub();MD_live();renderCorr();renderHist();MD_tsb();MD_mnt();}
function MD_logout(){user=null;adm=false;tier=false;if(wd){clearInterval(wd);wd=null;}liveStop();
document.querySelectorAll(".adm").forEach(el=>el.classList.add("hide"));$("app").classList.add("hide");$("login").classList.remove("hide");
$("luser").value="";$("lpass").value="";$("lmsg").innerHTML="";}
function watch(){if(wd)clearInterval(wd);wd=setInterval(async()=>{if(!tier||!user)return;await regLoad();const u=REG.users.find(x=>x.id===user.id);if(!u||u.status!=="granted"){toast("🚫 Accès révoqué",4000);MD_logout();}},12000);}
function renderAdm(){const el=$("admStats");if(!el)return;const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked").length;
el.innerHTML='<div class="grid"><div class="st"><b>'+g+'</b>Autorisés</div><div class="st"><b>'+p+'</b>Attente</div><div class="st"><b>'+r+'</b>Révoqués</div><div class="st"><b>'+(PUB.rev||0)+'</b>Rév</div><div class="st"><b>'+LIVE_REV+'</b>Live</div></div>';
const pr=$("pubRev");if(pr)pr.textContent="Révision : "+(PUB.rev||0)+(PUB.note?" · "+PUB.note:"");}
function renderTiers(){const el=$("tiers");if(!el)return;if(!REG.users.length){el.innerHTML='<div class="al ai">Aucun tiers.</div>';return;}
el.innerHTML=REG.users.map(u=>'<div class="hr" style="cursor:default"><div class="gr"><b>'+esc(u.name)+"</b> · "+(u.status==="granted"?"✅":u.status==="pending"?"⏳":"🚫")+"</div><div>"+(u.status!=="granted"?'<button class="b b2" style="padding:6px 11px" onclick="MD_grant(\''+esc(u.id)+'\')">Autoriser</button>':'<button class="b b3" style="padding:6px 11px" onclick="MD_revoke(\''+esc(u.id)+'\')">Révoquer</button>')+' <button class="b b4" style="padding:6px 11px" onclick="MD_delTier(\''+esc(u.id)+'\')">Suppr.</button></div></div>').join("");}
async function MD_grant(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="granted";await regSave();renderTiers();renderAdm();MD_livePublish("Tier autorisé : "+u.name);toast("✅ "+u.name);}
async function MD_revoke(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="revoked";await regSave();renderTiers();renderAdm();MD_livePublish("Tier révoqué : "+u.name);toast("🚫 "+u.name);}
async function MD_delTier(id){await regLoad();REG.users=REG.users.filter(x=>x.id!==id);await regSave();renderTiers();renderAdm();toast("🗑️ Supprimé");}
async function MD_pub(n){if(!adm){toast("❌ Réservé admin");return;}PUB.rev=(PUB.rev||0)+1;PUB.ts=Date.now();PUB.note=n||"";await regSave();bc({t:"pub",rev:PUB.rev});renderAdm();MD_livePublish("Diffusion rév "+PUB.rev);toast("📡 rév "+PUB.rev,3500);}
function MD_pubPrompt(){const n=prompt("Note de diffusion :","v30 Supra");if(n===null)return;MD_pub(n);}
async function checkPub(){await regLoad();const l=+(localStorage.getItem(K_REV)||0);if((PUB.rev||0)>l){localStorage.setItem(K_REV,String(PUB.rev));await applyBatch("Diffusion rév "+PUB.rev);return true;}return false;}

/* ═══ SAUVEGARDE LOCALE ADMIN ═══ */
function bakPayload(){return{v:1,ts:Date.now(),cfg:{pred:PRED,auto:localStorage.getItem(K_AUTO),mnt:localStorage.getItem(K_MNT),bg:localStorage.getItem(K_BG),views:vLoad()},hist:hLoad(),tiers:REG.users,pub:PUB,batch:bState(),rev:+(localStorage.getItem(K_REV)||0),base:{brands:M?Object.keys(M.brands).length:0,fiches:PL?PL.total:0,integrated:M?M.fichesIntegrated:0}};}
async function MD_backupSave(manual){if(!adm){toast("❌ Réservé admin");return false;}
const p=bakPayload();try{await MEM.set(K_BAK,p);}catch(e){}
try{localStorage.setItem(K_BAK,JSON.stringify(p));localStorage.setItem(K_BAKMETA,JSON.stringify({ts:p.ts,brands:p.base.brands,fiches:p.base.fiches,hist:p.hist.length,manual:!!manual}));}catch(e){}
renderBak();toast("💾 Sauvegarde : "+p.hist.length+" diagnostics, "+p.tiers.length+" tiers",3800);return true;}
async function MD_backupRestore(){if(!adm){toast("❌ Réservé admin");return;}
let p=null;try{p=await MEM.get(K_BAK);}catch(e){}if(!p){try{p=JSON.parse(localStorage.getItem(K_BAK)||"null");}catch(e){}}
if(!p||!p.ts){toast("⚠️ Aucune sauvegarde");return;}
try{if(Array.isArray(p.hist))hSave(p.hist.slice(0,150));
if(p.cfg){if(p.cfg.pred!=null){PRED=!!p.cfg.pred;const po=$("predOn");if(po)po.checked=PRED;}if(p.cfg.auto!=null)localStorage.setItem(K_AUTO,p.cfg.auto);if(p.cfg.mnt)localStorage.setItem(K_MNT,p.cfg.mnt);if(p.cfg.bg)localStorage.setItem(K_BG,p.cfg.bg);if(p.cfg.views)vSave(p.cfg.views);}
if(Array.isArray(p.tiers)){REG.users=p.tiers;await regSave();}if(p.pub)PUB=p.pub;if(p.batch)bSet(p.batch);if(p.rev)localStorage.setItem(K_REV,String(p.rev));}catch(e){toast("❌ "+e.message);return;}
fillB();fillStats();fillFB();fillTB();renderViews();renderChips();renderHist();renderUpd();renderTiers();renderAdm();renderBak();MD_mnt();MD_predict();MD_check();if(window.MD_applyBG)MD_applyBG();
toast("✅ Restaurée ("+new Date(p.ts).toLocaleString("fr-FR")+")",4500);}
function renderBak(){const el=$("bakInfo");if(!el)return;let meta=null;try{meta=JSON.parse(localStorage.getItem(K_BAKMETA)||"null");}catch(e){}
el.innerHTML=meta?("Dernière : "+new Date(meta.ts).toLocaleString("fr-FR")+(meta.manual?" (manuelle)":" (auto)")+" · "+meta.brands+" marques · "+meta.hist+" diagnostics"):"Aucune sauvegarde.";
const cb=$("bakAuto");if(cb){cb.disabled=!adm;cb.checked=localStorage.getItem(K_BAKAUTO)==="1";}}
function MD_setBakAuto(v){if(!adm){toast("❌ Réservé admin");return;}localStorage.setItem(K_BAKAUTO,v?"1":"0");toast(v?"💾 Auto-sauvegarde 5 min activée":"💾 désactivée");}
function bakLoop(){if(BAK_TIMER)clearInterval(BAK_TIMER);BAK_TIMER=setInterval(()=>{if(adm&&$("bakAuto")&&$("bakAuto").checked)MD_backupSave(false);},300000);}

/* ═══ DIFFUSION TEMPS RÉEL ═══ */
function liveEnabled(){return localStorage.getItem(K_LIVEON)==="1";}
function MD_setLive(v){if(!adm){toast("❌ Réservé admin");return;}localStorage.setItem(K_LIVEON,v?"1":"0");
if(v){liveStartListen();MD_livePublish("Activation temps réel");}else liveStop();
renderLive();toast(v?"📡 Temps réel ACTIVÉ":"📴 désactivé",3500);}
async function MD_livePublish(note){if(!adm||!liveEnabled())return;LIVE_REV++;
const payload={rev:LIVE_REV,ts:Date.now(),note:note||"",by:user?user.name:"admin",brands:M?Object.keys(M.brands).length:0,fiches:PL?PL.total:0,integrated:M?M.fichesIntegrated:0};
try{localStorage.setItem(K_LIVE,JSON.stringify(payload));}catch(e){}
bc({t:"live",payload});if(db){try{await db.collection("meta").doc("live").set(payload);}catch(e){}}
liveLog("📤 rév "+payload.rev+(note?" · "+note:""));renderLive();}
function liveLog(msg){const el=$("liveLog");if(!el)return;const d=document.createElement("div");d.className="mut sm";d.style.margin="3px 0";d.textContent=new Date().toLocaleTimeString("fr-FR")+" — "+msg;el.prepend(d);while(el.children.length>30)el.removeChild(el.lastChild);}
function liveStartListen(){liveStop();
if(db){try{LIVE_UNSUB=db.collection("meta").doc("live").onSnapshot(s=>{if(s.exists)handleLive(s.data(),"Firebase");},()=>livePoll());}catch(e){livePoll();}}else livePoll();
window.addEventListener("storage",onLiveStorage);}
function liveStop(){if(LIVE_UNSUB){try{LIVE_UNSUB();}catch(e){}LIVE_UNSUB=null;}if(LIVE_POLL){clearInterval(LIVE_POLL);LIVE_POLL=null;}window.removeEventListener("storage",onLiveStorage);}
function livePoll(){if(LIVE_POLL)clearInterval(LIVE_POLL);LIVE_POLL=setInterval(()=>{let p=null;try{p=JSON.parse(localStorage.getItem(K_LIVE)||"null");}catch(e){}if(p)handleLive(p,"local");},15000);}
function onLiveStorage(ev){if(ev.key===K_LIVE&&ev.newValue){try{handleLive(JSON.parse(ev.newValue),"storage");}catch(e){}}}
function handleLive(p,src){if(!p||!p.rev)return;if(p.rev<=LIVE_REV&&src!=="Firebase")return;LIVE_REV=p.rev;
liveLog("📥 rév "+p.rev+" via "+src);const lb=$("liveBadge");if(lb)lb.innerHTML='<span class="tg v">📡 '+p.rev+"</span>";
if(tier||!adm){toast("📡 rév "+p.rev+" — synchronisation…",4200);localStorage.setItem(K_REV,String(Math.max(+(localStorage.getItem(K_REV)||0),p.rev)));
applyBatch("Sync live rév "+p.rev).then(()=>{fillStats();renderFiches();MD_live();renderCorr();MD_mnt();MD_predict();MD_check();liveLog("✅ Synchronisé");});}
renderLive();}
function renderLive(){const st=$("liveStatus");if(st)st.innerHTML=liveEnabled()?'<span class="tg v">📡 ACTIF</span> rév '+LIVE_REV:'<span class="tg g">📴 inactif</span>';
const cb=$("liveOn");if(cb){cb.checked=liveEnabled();cb.disabled=!adm;}}

/* ═══ IMPORT/EXPORT & MAJ ═══ */
let gated=false;
function gate(){if(gated)return;const ej=MD_expJson,ec=MD_expCsv,ij=MD_impJson,ic=MD_impCsv,an=MD_allNow;
MD_expJson=function(){if(!adm){toast("❌ admin");return;}return ej();};MD_expCsv=function(){if(!adm){toast("❌ admin");return;}return ec();};
MD_impJson=function(el){if(!adm){toast("❌ admin");if(el)el.value="";return;}return ij(el);};MD_impCsv=function(el){if(!adm){toast("❌ admin");if(el)el.value="";return;}return ic(el);};
MD_allNow=function(){if(!adm){toast("❌ admin");return;}return an();};gated=true;}
function MD_expJson(){if(!M){toast("❌ vide");return;}dl("mondiag_base.json",JSON.stringify(M),"application/json");toast("✅ JSON");}
function MD_expCsv(){if(!M){toast("❌ vide");return;}const rows=[["marque","modele","moteur","code","carburant","ch","Nm"]];
Object.keys(M.engines).forEach(b=>Object.keys(M.engines[b]).forEach(mn=>M.engines[b][mn].forEach(e=>rows.push([M.brands[b].name,mn,e.name,e.code,e.fuel,e.power,e.torque]))));
dl("motorisations.csv",csv(rows),"text/csv");toast("✅ CSV");}
function MD_impJson(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("vide");
M=m;PL=buildPlan(m);M.stats=statsOf(m,m.fichesIntegrated||0);await MEM.set(K_MEM,m);refreshAll();MD_livePublish("Import JSON");toast("✅ Import");}catch(e){toast("❌ "+e.message);}el.value="";};rd.readAsText(f);}
function MD_impCsv(el){if(el)el.value="";toast("❌ Utilisez JSON");}
function MD_expTsb(){const rows=[["ref","type","verifie","objet"]];TSBS.forEach(t=>rows.push([t.ref,t.type,t.verified?"oui":"non",t.issue]));dl("tsb.csv",csv(rows),"text/csv");toast("✅ TSB");}
const uInfo=()=>{const last=+(localStorage.getItem(K_LAST)||0),auto=localStorage.getItem(K_AUTO)!=="0",now=Date.now();return{last,auto,next:last?last+IVL:now,due:now>=(last?last+IVL:now)};};
function MD_setAuto(v){localStorage.setItem(K_AUTO,v?"1":"0");renderUpd();toast(v?"✅ auto 15 j":"⏸️ désactivée");}
function renderUpd(){const i=uInfo(),a=$("uLast"),b=$("uNext"),c=$("uAuto"),d=$("uStat");
if(a)a.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";if(b)b.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";if(c)c.checked=i.auto;
if(d){d.className="al "+(i.due?"aw":"as");d.innerHTML=i.due?"⚠️ MAJ disponible.":"✅ À jour.";}
const el=$("batch");if(el){const x=bInfo();el.innerHTML='<div class="al '+(x.remaining===0?"as":"ai")+'">Lot <b>'+x.batch+"</b>/"+x.batchesTotal+" — <b>"+nf(x.integrated)+"</b>/"+nf(x.total)+" ("+x.percent+"%)</div>";}
const pi=$("purgeInfo");if(pi){let log=[];try{log=JSON.parse(localStorage.getItem(K_PURGE)||"[]");}catch(e){}
pi.innerHTML='<div class="al '+(isAPK()?"as":"ai")+'">'+(isAPK()?"📱 APK / PWA installée":"🌐 Navigateur")+' — purge auto à chaque lancement APK.</div>'+(log.length?'<p class="mut sm">Dernière purge : '+new Date(log[0].ts).toLocaleString("fr-FR")+" · "+log[0].ls+" clés · "+log[0].caches+" caches</p>":'<p class="mut sm">Aucune purge enregistrée.</p>');}}
function refreshAll(){fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();}
async function applyBatch(label){toast("🧬 "+label+"…");let r=await nextBatch();
if(!r.mega||!r.mega.stats||!r.mega.stats.brands){await MD_repair();r={mega:M,state:bState(),added:0,done:false};}
const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);localStorage.setItem(K_LAST,String(Date.now()));refreshAll();
if(adm&&liveEnabled())MD_livePublish(label+" — "+nf(M.fichesIntegrated)+" fiches");
if(adm&&$("bakAuto")&&$("bakAuto").checked)MD_backupSave(false);
toast(r.done?"✅ COMPLÈTE "+nf(M.stats.fiches):"✅ +"+r.added+" → "+nf(M.stats.fichesIntegrated),4000);return r;}
async function MD_update(){await applyBatch("MAJ manuelle");}
async function checkAuto(){const i=uInfo();if(i.auto&&i.due){await applyBatch("MAJ auto");return;}renderUpd();}
async function MD_allNow(){toast("⏩ Intégration totale…");const r=await allBatch();const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);localStorage.setItem(K_LAST,String(Date.now()));refreshAll();
if(liveEnabled())MD_livePublish("Intégration totale");toast("✅ "+nf(M.stats.fiches)+" fiches",4000);}
async function MD_repair(){localStorage.removeItem(K_BAT);await MEM.del(K_MEM);const r=await nextBatch();M.ampVersion=AMPV;await MEM.set(K_MEM,M);refreshAll();toast("🛠️ Base réparée "+nf(M.stats.fiches),4000);return M;}
async function MD_maint(){toast("🩺 Amplification…");if(!M||!M.stats||!M.stats.brands)await MD_repair();
const a=amplify(M);M=a.mega;await MEM.set(K_MEM,M);refreshAll();MD_auditCorr();MD_auditCov();MD_auditMnt();const r=MD_check();
if(adm&&liveEnabled())MD_livePublish("Amplification score "+r.score+"%");toast("🧩 score "+r.score+"%",4200);return r;}
async function purgeAll(){const rep={ts:Date.now(),apk:isAPK(),caches:0,sw:0,idb:0,ls:0,session:0};
try{if("caches"in window){const ks=await caches.keys();rep.caches=ks.length;await Promise.all(ks.map(k=>caches.delete(k).catch(()=>{})));}}catch(e){}
try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();rep.sw=rs.length;await Promise.all(rs.map(r=>r.unregister().catch(()=>{})));}}catch(e){}
try{if(window.indexedDB){let names=[];if(indexedDB.databases){const ds=await indexedDB.databases();names=ds.map(d=>d.name).filter(Boolean);}if(!names.length)names=["md_mem"];rep.idb=names.length;
await Promise.all(names.map(n=>new Promise(r=>{try{const q=indexedDB.deleteDatabase(n);q.onsuccess=q.onerror=q.onblocked=()=>r();setTimeout(r,2500);}catch(e){r();}})));}}catch(e){}
try{const ks=Object.keys(localStorage).filter(k=>/^md_/.test(k)&&!KEEP.includes(k));rep.ls=ks.length;ks.forEach(k=>localStorage.removeItem(k));}catch(e){}
try{rep.session=sessionStorage.length;sessionStorage.clear();}catch(e){}
MEM.reset();try{const log=JSON.parse(localStorage.getItem(K_PURGE)||"[]");log.unshift(rep);if(log.length>20)log.length=20;localStorage.setItem(K_PURGE,JSON.stringify(log));}catch(e){}
PURGED=rep;return rep;}
async function MD_purgeNow(){if(!adm){toast("❌ admin");return;}toast("🧹 Purge…");await purgeAll();bp=null;M=null;PL=null;await boot();refreshAll();initCombos();toast("🧹 Reconstruite "+BOOTT+" ms",5000);}
setInterval(()=>{if(user)checkAuto();},21600000);

/* ═══ RÉPARATIONS MASSIVES ═══ */
const HEAL_IDS=["login","app","luser","lpass","lmsg","bgSupra","bgMode","bgOp","bgBlur","bgZoom","bgVig","heroIcon","loginIcon","cB","cBL","cM","cML","cE","cEL","cF","cFL","selB","selM","selE","predOn","autoFillBtn","faultChips","predPanel","predList","corr","vin","odo","sym","dtc","lvDom","lvPre","lvSrt","lvCnt","live","anaOut","mntHead","mntCtl","mKmAn","mKmAnV","mUse","mMode","mHor","mCat","mSrt","mCost","mDetail","mDue","mReset","mPdf","mCsv","mntSpecs","mntStats","mntTimeline","mntTable","mntNotes","tsbB","tsbQ","tsbT","tsbV","tsbInfo","tsbList","views","fQ","fB","fS","fF","fO","fInfo","fPrev","fNext","fList","hCnt","hList","stats","corrAudit","covAudit","mntAudit","uStat","uLast","uNext","uAuto","batch","purgeInfo","healBtn","fixBtn","healReport","check","checkDetail","chkScore","chkRun","chkExp","chkFix","impJ","impC","impOut","admStats","pubRev","tiers","bakAuto","bakSave","bakRestore","bakInfo","liveOn","liveStatus","liveLog","liveBadge","ecm","dock","dw","dwb","dws","toast"];
function healDOM(){const missing=[];HEAL_IDS.forEach(id=>{if(!$(id)){missing.push(id);const d=document.createElement("div");d.id=id;d.className="hide";document.body.appendChild(d);}});return missing;}
function healStorage(){let removed=0;Object.keys(localStorage).forEach(k=>{const m=k.match(/^md_mm_(.+)_(\d+)$/);if(m){const n=+(localStorage.getItem("md_mm_"+m[1]+"_n")||0);if(+m[2]>=n){localStorage.removeItem(k);removed++;}}});
const h=hLoad(),seen={},ded=h.filter(x=>{if(seen[x.id])return false;seen[x.id]=1;return true;});if(ded.length!==h.length)hSave(ded);return{removed,deduped:h.length-ded.length};}
async function MD_heal(){const t0=performance.now();const rep={dom:healDOM(),storage:healStorage(),base:false,plan:false,ms:0,score:0};
if(!M||!M.brands||!Object.keys(M.brands).length){await MD_repair();rep.base=true;}
if(!PL||PL.total<1){PL=buildPlan(M);rep.plan=true;}
fillB();fillFB();fillTB();initCombos();initIcons();if(window.MD_applyBG)MD_applyBG();
M.stats=statsOf(M,M.fichesIntegrated||bInfo().integrated);auditCorr();auditCov();auditMnt();refreshAll();
rep.ms=Math.round(performance.now()-t0);rep.score=CHK?CHK.score:0;
const el=$("healReport");if(el)el.innerHTML='<div class="al as"><b>Réparation massive : '+rep.ms+" ms · score "+rep.score+"%</b><br>DOM recréé "+rep.dom.length+" · stockage "+rep.storage.removed+" clés / "+rep.storage.deduped+" doublons · base "+(rep.base?"reconstruite":"ok")+" · plan "+(rep.plan?"recalculé":"ok")+"</div>";
toast("🩹 Réparation "+rep.ms+" ms",4200);return rep;}
function MD_fixAll(){["cB","cM","cE","cF"].forEach(id=>{const e=$(id);if(e)e._b=false;});initCombos();
SEL_F=SEL_F.filter(id=>FMAP[id]);renderChips();HS=new Set([...HS].filter(id=>hLoad().some(x=>x.id===id)));
fP=0;renderFiches();renderHist();renderViews();MD_live();renderCorr();MD_mnt();MD_predict();MD_check();toast("🛠️ Correctifs massifs appliqués",3500);}

/* ═══ PDF ═══ */
function pdfFiche(f){if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF");return;}const{doc,line}=pdfHead("FICHE "+f.id,[255,122,24]);
line(f.brandName+" "+f.model+" · "+f.engine.name+" · "+f.engine.power+" ch",10,"bold",[255,122,24]);
line(f.fault.name+" ["+f.fault.severity+"] · "+f.fault.freq,10,"bold");
line("Symptômes : "+f.fault.symptoms.join(", "),9);line("Causes : "+f.fault.causes.join(", "),9);line("Solutions : "+f.fault.fix.join(", "),9);
line("Coût : "+nf(f.fault.cost[0])+"–"+nf(f.fault.cost[1])+" € · DTC : "+(f.fault.dtc.join(", ")||"—"),9);line("Source : "+f.source,9);
if(f.specs){const p=buildMaint(f.specs,mntOpts());if(p){line("ENTRETIEN "+nf(p.hor)+" KM",11,"bold",[167,139,250]);p.visits.forEach(v=>line("• "+nf(v.km)+" km : "+v.ops.map(o=>o.l).join(", "),8));line("Cumul "+nf(p.total[0])+"–"+nf(p.total[1])+" €",9,"bold");}}
doc.save("MonDiag_"+f.id+".pdf");toast("✅ PDF fiche");}
function MD_fichePDF(i){const f=ficheAt(i);f?pdfFiche(f):toast("❌ Introuvable");}
function MD_pdfReg(k){const f=FR[k];if(f)pdfFiche(f);}
function MD_pdfReport(){const d=cur;if(!d){toast("❌ Analysez d'abord");return;}const a=ANA||{faults:[],tsbs:[],plan:null,conclusion:""};
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF");return;}const{doc,line}=pdfHead("RAPPORT DIAGNOSTIC",[255,122,24]);
line((d.brandLabel||d.brand)+" "+d.model+" — "+(d.engineLabel||"—"),10,"bold",[255,122,24]);
line("Symptômes : "+(d.symptoms||"—"),9);if(d.dtcCodes.length)line("DTC : "+d.dtcCodes.join(", "),9);
a.faults.forEach(f=>line("• "+f.name+" ["+f.severity+"] — "+f.fix.join(", "),9));
a.tsbs.forEach(t=>line("• "+t.ref+" : "+t.issue,9));
if(a.plan){line("ENTRETIEN",11,"bold",[167,139,250]);a.plan.visits.forEach(v=>line("• "+nf(v.km)+" km : "+v.ops.map(o=>o.l).join(", "),8));}
line(a.conclusion,9,"bold");doc.save("MonDiag_rapport.pdf");toast("✅ PDF rapport");}
function MD_pdfCorr(){const bid=$("selB").value,mn=$("selM").value,e=curEng();if(!bid||!mn||!e){toast("⚠️ Sélection incomplète");return;}
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF");return;}const v=verify(bid,mn,e),{doc,line}=pdfHead("CORRÉLATION",[255,122,24]);
line(M.brands[bid].name+" "+mn+" · "+e.name,10,"bold");line(v.verdict+" — "+v.score+"%",11,"bold");
v.checks.forEach(c=>line((c.ok?"[OK] ":"[KO] ")+c.name+" : "+c.info,9));doc.save("correlation.pdf");toast("✅ PDF");}
function MD_tsbPDF(k){const t=FR[k];if(!t||!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF");return;}const{doc,line}=pdfHead(t.ref,[255,122,24]);
line(t.issue,11,"bold");line(t.action,10);line("Ciblage : "+(t.brands.join(", ")||"toutes")+" · "+(t.models.join(", ")||"tous"),9);doc.save(t.ref+".pdf");toast("✅ PDF TSB");}

/* ═══ PRÉDICTIF ═══ */
function curEng(){try{const es=$("selE");if(!es||!es.selectedOptions||!es.selectedOptions.length)return null;const s=es.selectedOptions[0];if(!s||!s.dataset||!s.dataset.engine)return null;return JSON.parse(s.dataset.engine);}catch(e){return null;}}
const symText=()=>nrm($("sym")?$("sym").value:"");
const dtcList=()=>($("dtc")?$("dtc").value:"").split(/[\s,]+/).map(s=>s.trim().toUpperCase()).filter(Boolean);
function predScore(f){if(!f)return 0;let s=0;const sy=symText(),dt=dtcList();
if(sy&&f.symptoms)f.symptoms.forEach(x=>{const t=nrm(x).split(" ")[0];if(t&&sy.includes(t))s+=3;});
if(dt.length&&f.dtc)f.dtc.forEach(c=>{if(dt.includes(c))s+=6;});
const e=curEng();if(e){if(f.fuels&&f.fuels.includes(e.fuel))s+=1;s+=prec(f).w;}
s+=(SW[f.severity]||0)*.4;return s;}
function srcBrand(q){if(!M||!M.brands)return[];const n=nrm(q||""),out=[];
Object.values(M.brands).forEach(b=>{if(!b)return;const hay=nrm(b.name+" "+b.country+" "+b.group);
let sc=!n?1:hay.startsWith(n)?120:hay.includes(n)?80:0;if(sc)out.push({sc,label:b.name,sub:b.country+" · "+Object.keys(b.models||{}).length+" modèles",val:b.id});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function srcModel(q){if(!M||!M.brands)return[];const bid=$("selB")?$("selB").value:"",n=nrm(q||""),out=[];
const push=(b,mn,md)=>{if(!b||!mn||!md)return;const hay=nrm(b.name+" "+mn+" "+(md.segment||""));
let sc=!n?1:hay.startsWith(n)?120:nrm(mn).startsWith(n)?100:hay.includes(n)?85:0;
if(sc)out.push({sc,label:(bid?"":b.name+" ")+mn,sub:b.name+" · "+(md.years?md.years[0]+"–"+md.years[1]:""),val:mn,brandId:b.id});};
if(bid&&M.brands[bid])Object.keys(M.brands[bid].models||{}).forEach(mn=>push(M.brands[bid],mn,M.brands[bid].models[mn]));
else Object.values(M.brands).forEach(b=>Object.keys(b.models||{}).forEach(mn=>push(b,mn,b.models[mn])));
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function srcEngine(q){if(!M||!M.engines)return[];const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",n=nrm(q||"");
if(!bid||!mn||!M.engines[bid]||!M.engines[bid][mn])return[{sc:1,label:"Sélectionnez marque et modèle",sub:"",val:"",dis:true}];
const out=[];(M.engines[bid][mn]||[]).forEach(e=>{if(!e)return;const hay=nrm(e.name+" "+e.code+" "+e.fuel+" "+e.power);
let sc=!n?1:hay.startsWith(n)?120:String(e.power).startsWith(n)?110:hay.includes(n)?85:0;
if(sc)out.push({sc,label:e.name+" — "+e.power+" ch",sub:e.code+" · "+e.fuel+" · "+e.torque+" Nm"+(e.declared?" · ✔":""),val:e.code,obj:e});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function srcFault(q){if(!M)return[];const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng(),n=nrm(q||""),out=[];
FAULTS.forEach(f=>{if(!f)return;if(e&&bid&&mn&&!scope(f,bid,mn,e))return;
const hay=nrm(f.name+" "+f.domain+" "+(f.dtc||[]).join(" ")+" "+(f.symptoms||[]).join(" "));let sc=predScore(f);
if(n){if(hay.startsWith(n))sc+=120;else if(hay.includes(n))sc+=85;else sc=-1;}
if(sc>0)out.push({sc,label:f.name,sub:"["+f.severity+"] "+f.domain+" · "+f.freq,val:f.id});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function renderSugg(list,items,pick,head){if(!list)return;CB.items=items||[];CB.act=items&&items.length?0:-1;
if(!items||!items.length){list.classList.remove("on");list.innerHTML="";return;}
list.innerHTML=(head?'<div class="hd">'+esc(head)+"</div>":"")+items.map((it,i)=>'<div class="it'+(it.dis?" dis":"")+(i===0?" act":"")+'" data-i="'+i+'"><div class="l">'+esc(it.label)+"</div>"+(it.sub?'<div class="s">'+esc(it.sub)+"</div>":"")+"</div>").join("");
list.classList.add("on");
list.querySelectorAll(".it").forEach(el=>el.addEventListener("mousedown",ev=>{ev.preventDefault();const it=items[+el.dataset.i];if(it&&!it.dis&&pick)pick(it);}));}
function closeSugg(){["cBL","cML","cEL","cFL"].forEach(id=>{const e=$(id);if(e)e.classList.remove("on");});}
function markAct(list){if(!list)return;list.querySelectorAll(".it").forEach((el,i)=>el.classList.toggle("act",i===CB.act));}
function bindCombo(inpId,listId,src,pick,headFn){const inp=$(inpId),list=$(listId);if(!inp||!list||inp._b)return;inp._b=true;
const dr=()=>{if(!M)return;renderSugg(list,src(inp.value),pick,headFn?headFn(inp.value):"SUGGESTIONS");};
inp.addEventListener("input",dr);inp.addEventListener("focus",dr);inp.addEventListener("blur",()=>setTimeout(closeSugg,170));
inp.addEventListener("keydown",ev=>{const it=CB.items||[];
if(ev.key==="ArrowDown"){ev.preventDefault();CB.act=Math.min(it.length-1,CB.act+1);markAct(list);}
else if(ev.key==="ArrowUp"){ev.preventDefault();CB.act=Math.max(0,CB.act-1);markAct(list);}
else if(ev.key==="Enter"){ev.preventDefault();const x=it[CB.act>=0?CB.act:0];if(x&&!x.dis&&pick)pick(x);}
else if(ev.key==="Escape"){closeSugg();inp.blur();}});}
function pickBrand(it){if(!it||!M)return;try{$("selB").value=it.val;$("cB").value=it.label;$("cM").value="";$("cE").value="";$("cF").value="";$("selM").value="";$("selE").value="";SEL_F=[];renderChips();MD_onB();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ marque");}}
function pickModel(it){if(!it||!M)return;try{if(it.brandId&&it.brandId!==$("selB").value){$("selB").value=it.brandId;$("cB").value=M.brands[it.brandId]?M.brands[it.brandId].name:"";MD_onB();}
$("selM").value=it.val;$("cM").value=it.label;$("cE").value="";$("selE").value="";SEL_F=[];renderChips();MD_onM();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ modèle");}}
function pickEngine(it){if(!it||!it.obj||!M)return;try{const es=$("selE");if(!Array.from(es.options).some(o=>o.value===it.val))MD_onM();es.value=it.val;$("cE").value=it.label;MD_onE();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ motorisation");}}
function pickFault(it){if(!it||!it.val)return;try{MD_addFault(it.val);$("cF").value="";closeSugg();}catch(e){}}
function initCombos(){if(!M)return;
bindCombo("cB","cBL",srcBrand,pickBrand,q=>q?"MARQUES":"MARQUES (180)");
bindCombo("cM","cML",srcModel,pickModel,q=>q?"MODÈLES":"MODÈLES");
bindCombo("cE","cEL",srcEngine,pickEngine,q=>q?"MOTORISATIONS":"MOTORISATIONS");
bindCombo("cF","cFL",srcFault,pickFault,q=>q?"PANNES":"🔮 PANNES PRÉDITES");
["sym","dtc"].forEach(id=>{const e=$(id);if(e&&!e._b){e._b=true;e.addEventListener("input",()=>{if(PRED)MD_predict();});}});}
function MD_setPred(v){PRED=!!v;try{localStorage.setItem(K_PRED,PRED?"1":"0");}catch(e){}const p=$("predPanel");if(p)p.classList.toggle("hide",!PRED);if(PRED)MD_predict();toast(PRED?"🔮 Prédictif activé":"désactivé");}
function MD_predict(){const p=$("predPanel"),l=$("predList");if(!p||!l)return;if(!PRED){p.classList.add("hide");return;}if(!M)return;
const e=curEng(),bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"";
if(!bid||!mn||!e){p.classList.add("hide");return;}p.classList.remove("hide");
const sc=FAULTS.filter(f=>scope(f,bid,mn,e)).map(f=>({f,s:predScore(f)})).sort((a,b)=>b.s-a.s).slice(0,6);
l.innerHTML=sc.length?sc.map(x=>{const f=x.f,k="p"+f.id;FR[k]=mkFiche(bid,mn,e,f,e.years,null);
return '<div class="pred"><div class="t"><b>'+esc(f.name)+' <span class="sv '+esc(f.severity)+'">'+esc(f.severity)+"</span></b><span>score "+Math.round(x.s)+" · "+esc(prec(f).label)+'</span></div><div class="rw"><button class="b b5" style="padding:5px 10px" onclick="MD_addFault(\''+f.id+'\')">＋</button><button class="b b4" style="padding:5px 10px" onclick="MD_openReg(\''+k+'\')">🔍</button></div></div>';}).join(""):'<div class="al ai">Aucune panne ciblée.</div>';}
function MD_addFault(id){if(!id||!FMAP[id])return;if(SEL_F.includes(id)){toast("⚠️ déjà sélectionnée");return;}SEL_F.push(id);renderChips();MD_live();toast("＋ "+FMAP[id].name);}
function MD_rmFault(id){SEL_F=SEL_F.filter(x=>x!==id);renderChips();MD_live();}
function renderChips(){const el=$("faultChips");if(!el)return;
el.innerHTML=SEL_F.length?SEL_F.map(id=>{const f=FMAP[id];return f?'<span class="chipf">'+esc(f.name)+'<button onclick="MD_rmFault(\''+id+'\')">✕</button></span>':"";}).join(""):'<span class="mut sm">Aucune panne — prédiction active.</span>';}
function MD_autoFill(){if(!M){toast("❌ base non chargée");return;}try{
const b=srcBrand($("cB")?$("cB").value:"");if(!b.length){toast("❌ aucune marque");return;}pickBrand(b[0]);
const mo=srcModel("");if(!mo.length){toast("⚠️ aucun modèle");return;}pickModel(mo[0]);
const en=srcEngine("");if(en.length&&!en[0].dis)pickEngine(en[0]);
const fa=srcFault("");if(fa.length)MD_addFault(fa[0].val);
toast("⚡ Remplissage prédictif terminé",3500);}catch(e){toast("❌ "+e.message);}}

/* ═══ UI ═══ */
function MD_onB(){if(!M)return;const bid=$("selB")?$("selB").value:"",ms=$("selM"),es=$("selE");
if(ms)ms.innerHTML='<option value="">—</option>';if(es)es.innerHTML='<option value="">—</option>';
if(bid&&M.brands[bid]&&M.brands[bid].models)Object.keys(M.brands[bid].models).forEach(mn=>{const m=M.brands[bid].models[mn];if(!m||!m.years)return;const o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+")";ms.appendChild(o);});
MD_live();renderCorr();MD_mnt();}
function MD_onM(){if(!M)return;const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",es=$("selE");if(es)es.innerHTML='<option value="">—</option>';
if(bid&&mn&&M.engines[bid]&&M.engines[bid][mn])M.engines[bid][mn].forEach(e=>{if(!e)return;const o=document.createElement("option");o.value=e.code;o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")";o.dataset.engine=JSON.stringify(e);es.appendChild(o);});
MD_live();renderCorr();MD_mnt();}
function MD_onE(){MD_live();renderCorr();MD_mnt();if(PRED)MD_predict();}
function regF(f){const k="f"+(++FRN);FR[k]=f;return k;}
function fCard(f,full){if(!f||!f.fault)return"";const k=regF(f),cls=f.fault.severity==="CRITIQUE"?"cr":f.fault.severity==="Élevée"?"el":"",pc={engine:"e",model:"m",brand:"p",generic:"g"}[f.precision.level]||"g";
return '<div class="fc '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b></h5>"+
'<span class="sv '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+'</span> <span class="tg '+pc+'">🎯 '+esc(f.precision.label)+"</span>"+(f.verified?' <span class="tg v">📋 '+esc(f.tsbRef)+"</span>":"")+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+(full?"<p><b>Symptômes :</b> "+esc(f.fault.symptoms.join(", "))+"</p><p><b>Solutions :</b> "+esc(f.fault.fix.join(", "))+"</p><p><b>Coût :</b> "+nf(f.fault.cost[0])+"–"+nf(f.fault.cost[1])+" €</p>":"")+
'<div class="rw"><button class="b b5" style="padding:6px 12px" onclick="MD_openReg(\''+k+'\')">🔍</button><button class="b b4" style="padding:6px 12px" onclick="MD_pdfReg(\''+k+'\')">📄</button></div></div>';}
function MD_openReg(k){const f=FR[k];if(f)openDrawer(f);}
function openDrawer(f){if(!f)return;const b=$("dwb"),d=$("dw"),s=$("dws");if(!b||!d)return;
const eo=Object.assign({},f.engine,{years:f.years}),v=verify(f.brand,f.model,eo),p=f.specs?buildMaint(f.specs,mntOpts()):null;
b.innerHTML='<h3 style="color:var(--or)">'+esc(f.id)+"</h3>"+fCard(f,true)+
'<div class="pn"><h4>🎯 Corrélation '+v.score+"%</h4>"+v.checks.map(c=>'<p class="mut sm">'+(c.ok?"✅":"❌")+" "+esc(c.name)+"</p>").join("")+"</div>"+
(p&&p.visits.length?'<div class="pn"><h4>🔧 Entretien '+nf(p.hor)+" km — "+nf(p.total[0])+"–"+nf(p.total[1])+' €</h4>'+p.visits.slice(0,6).map(x=>'<p class="mut sm"><b>'+nf(x.km)+" km</b> : "+esc(x.ops.map(o=>o.l).join(", "))+"</p>").join("")+"</div>":"");
d.classList.add("on");if(s)s.classList.add("on");}
function MD_closeDrawer(){const d=$("dw"),s=$("dws");if(d)d.classList.remove("on");if(s)s.classList.remove("on");}
function MD_live(){const wrap=$("live"),cnt=$("lvCnt");if(!wrap)return;if(!M){wrap.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
if(!bid||!mn||!e){wrap.innerHTML='<div class="al ai">Sélectionnez un véhicule.</div>';if(cnt)cnt.textContent="";return;}
const dom=$("lvDom")?$("lvDom").value:"",pre=$("lvPre")?$("lvPre").value:"",srt=$("lvSrt")?$("lvSrt").value:"pre";let list=[];
SEL_F.forEach(id=>{const f=FMAP[id];if(f)list.push({f,pr:prec(f),sel:true});});
faultsFor(bid,mn,e).forEach(id=>{if(SEL_F.includes(id))return;const f=FMAP[id];if(f)list.push({f,pr:prec(f),sel:false});});
if(dom)list=list.filter(x=>x.f.domain===dom);if(pre)list=list.filter(x=>x.pr.level===pre);
list.sort((a,b)=>(b.sel?1:0)-(a.sel?1:0)||(srt==="cost"?b.f.cost[1]-a.f.cost[1]:srt==="sev"?(SW[b.f.severity]||0)-(SW[a.f.severity]||0):(b.pr.w-a.pr.w)));
if(cnt)cnt.innerHTML=list.length+" panne(s) · "+list.filter(x=>x.pr.level==="engine").length+" au niveau motorisation";
wrap.innerHTML=list.length?list.map(x=>fCard(mkFiche(bid,mn,e,x.f,e.years,null),true)).join(""):'<div class="al aw">Aucune panne.</div>';}
function renderCorr(){const el=$("corr");if(!el)return;const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
if(!bid||!mn||!e){el.className="";el.innerHTML='<div class="al ai">Sélectionnez marque → modèle → motorisation.</div>';return;}
const v=verify(bid,mn,e);el.className=v.verdict==="INCOHÉRENT"?"bd":v.declared?"ok":"wn";
el.innerHTML='<div class="ch"><div><div class="cv">'+esc(v.verdict)+'</div><div class="mut sm">'+esc(M.brands[bid].name)+" "+esc(mn)+" · "+esc(e.name)+'</div></div><div class="cs">'+v.score+'%</div></div><div class="cb"><i style="width:'+v.score+'%"></i></div><div class="cc">'+v.checks.map(c=>'<div class="ck '+(c.ok?"p":c.soft?"s":"f")+'"><b>'+esc(c.name)+"</b>"+esc(c.info)+"</div>").join("")+'</div><div class="rw" style="margin-top:11px"><button class="b b2" onclick="MD_fix()">🛠️ Corriger</button><button class="b b4" onclick="MD_pdfCorr()">📄 PDF</button><button class="b b1" onclick="MD_sec(\'mnt\')">🔧 Entretien</button></div>';}
async function MD_fix(){const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"";if(!bid||!mn||!M){toast("⚠️ Sélectionnez un modèle");return;}
const md=M.brands[bid].models[mn],dec=PB[bid+">"+mn];let list=[];
const el=md.seg.endsWith("e"),hy=md.seg.endsWith("h"),ph=md.seg.endsWith("p");
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec)dec.forEach(d=>{const a=Math.max(md.years[0],d.years[0]),b=Math.min(md.years[1],d.years[1]);if(a>b||!okF(d.fuel))return;const en=Object.assign({},d,{years:[a,b],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);list.push(en);});
if(!list.length)list=genEng(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});
M.engines[bid][mn]=list;PL=buildPlan(M);await MEM.set(K_MEM,M);MD_onM();refreshAll();toast("🛠️ "+list.length+" motorisations recorrelées",4000);}
function auditCorr(){const rows=[];let cf=0,pl=0,bd=0,t=0;if(!M)return{total:0,conf:0,plaus:0,bad:0,rows};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;const v=verify(bid,mn,e);
if(v.verdict==="INCOHÉRENT")bd++;else if(v.declared)cf++;else pl++;rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,verdict:v.verdict,score:v.score});})));
CA={total:t,conf:cf,plaus:pl,bad:bd,rows};return CA;}
function MD_auditCorr(){if(!M)return;const a=auditCorr(),el=$("corrAudit"),p=a.total?Math.round(100*(a.conf+a.plaus)/a.total):0;
if(el)el.innerHTML='<div class="al '+(a.bad===0?"as":"ad")+'">'+nf(a.total)+" motorisations · valide "+p+"% · incohérentes "+nf(a.bad)+"</div>";toast(a.bad?"⚠️ "+a.bad+" incohérence(s)":"✅ corrélation conforme",4000);}
async function MD_autofix(){if(!M)return;toast("🛠️ Re-corrélation…");const keep=M.fichesIntegrated||0;M=buildBase();PL=buildPlan(M);M.fichesIntegrated=Math.min(keep,PL.total);
const a=amplify(M);M=a.mega;M.stats=statsOf(M,M.fichesIntegrated);await MEM.set(K_MEM,M);refreshAll();toast("✅ "+nf(M.stats.engines)+" recorrelées",4200);}
function MD_expCorr(){if(!CA)auditCorr();const rows=[["marque","modele","moteur","verdict","score"]];CA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.verdict,r.score]));dl("correlation.csv",csv(rows),"text/csv");toast("✅ CSV");}
function auditCov(){let t=0,zero=0,spec=0,tS=0,lk=0,tl=0;if(!M)return{total:0,zero:0,spec:0,tsbSpec:0,links:0,tsbLinks:0,rows:[]};const rows=[];
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;
const fs=(e.faults||[]).map(i=>FMAP[i]).filter(Boolean),ts=(e.tsb||[]).map(i=>TMAP[i]).filter(Boolean);
if(!fs.length)zero++;if(fs.some(f=>f.codes.length||f.models.length))spec++;if(ts.some(x=>x.brands.length||x.models.length))tS++;lk+=fs.length;tl+=ts.length;
rows.push({brand:M.brands[bid].name,model:mn,faults:fs.length,tsb:ts.length});})));
VA={total:t,zero,spec,tsbSpec:tS,links:lk,tsbLinks:tl,rows};return VA;}
function MD_auditCov(){if(!M)return;const a=auditCov(),el=$("covAudit"),pS=a.total?Math.round(100*a.spec/a.total):0;
if(el)el.innerHTML='<div class="al '+(a.zero===0?"as":"ad")+'">'+nf(a.total)+" motorisations · ciblage fin "+pS+"% · "+nf(a.links)+" liens pannes · "+nf(a.tsbLinks)+" liens TSB</div>";toast("🧩 couverture "+pS+"%",4000);}
function MD_expCov(){if(!VA)auditCov();const rows=[["marque","modele","pannes","tsb"]];VA.rows.forEach(r=>rows.push([r.brand,r.model,r.faults,r.tsb]));dl("couverture.csv",csv(rows),"text/csv");toast("✅ CSV");}
function fillB(){const sel=$("selB");if(!sel||!M)return;const pb=sel.value;sel.innerHTML='<option value="">—</option>';
Object.keys(M.byRegion).sort().forEach(r=>{const g=document.createElement("optgroup");g.label=r;
M.byRegion[r].forEach(bid=>{const b=M.brands[bid];if(!b)return;const o=document.createElement("option");o.value=bid;o.textContent=b.name;g.appendChild(o);});sel.appendChild(g);});
if(pb&&M.brands[pb]){sel.value=pb;if($("cB")&&!$("cB").value)$("cB").value=M.brands[pb].name;}}
function fillFB(){const sel=$("fB");if(!sel||!M)return;sel.innerHTML='<option value="">Toutes marques</option>';Object.values(M.brands).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});}
function fillTB(){const sel=$("tsbB");if(!sel||!M)return;sel.innerHTML='<option value="">Toutes marques</option>';Object.values(M.brands).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});}
function fillStats(){const s=M&&M.stats,el=$("stats");if(!el)return;if(!s){el.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
el.innerHTML='<div class="grid"><div class="st"><b>'+s.brands+'</b>Marques</div><div class="st"><b>'+nf(s.models)+'</b>Modèles</div><div class="st"><b>'+nf(s.engines)+'</b>Moteurs</div><div class="st"><b>'+nf(s.homolog)+'</b>Homologuées</div><div class="st"><b>'+s.faults+'</b>Pannes</div><div class="st"><b>'+s.tsb+'</b>TSB</div><div class="st"><b>'+s.ops+'</b>Opérations</div><div class="st"><b>'+nf(s.fiches)+'</b>Fiches</div><div class="st"><b>'+nf(s.fichesIntegrated)+'</b>Intégrées</div></div>';
const set=(id,t)=>{const e=$(id);if(e)e.textContent=t;};set("pBrand",s.brands+" marques");set("pFault",s.faults+" pannes");set("pTsb",s.tsb+" TSB");set("pMnt",s.ops+" ops");set("pFiche",nf(s.fichesIntegrated)+" fiches");}
function MD_new(){editId=null;cur=null;ANA=null;SEL_F=[];renderChips();["selB","selM","selE","cB","cM","cE","cF","vin","sym","dtc","odo"].forEach(id=>{const e=$(id);if(e)e.value="";});MD_onB();toast("＋ Nouveau diagnostic");}
function MD_save(){const e=curEng(),bid=$("selB").value,mn=$("selM").value,b=bid?M.brands[bid]:null,co=bid&&mn&&e?verify(bid,mn,e):null;
const d={id:editId||Date.now(),date:new Date().toISOString(),brand:bid,brandLabel:b?b.name:bid,model:mn,engineCode:e?e.code:"",engineLabel:e?e.name:"",engineJSON:e?JSON.stringify(e):"",faultIds:SEL_F.slice(),correlation:co?{verdict:co.verdict,score:co.score}:null,odo:+($("odo").value||0),vin:$("vin").value.trim().toUpperCase(),symptoms:$("sym").value.trim(),dtcCodes:dtcList()};
if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
const l=hLoad(),ix=l.findIndex(x=>x.id===d.id);if(ix>=0)l[ix]=d;else l.push(d);if(l.length>150)l.splice(0,l.length-150);hSave(l);cur=d;editId=null;renderHist();
if(adm&&$("bakAuto")&&$("bakAuto").checked)MD_backupSave(false);toast("✅ Enregistré");}
function MD_analyze(){if(!cur){const l=hLoad();if(l.length)cur=l[l.length-1];}if(!cur){toast("⚠️ Enregistrez d'abord");return;}
const d=cur,e=d.engineJSON?JSON.parse(d.engineJSON):null,forced=(d.faultIds||[]).map(i=>FMAP[i]).filter(Boolean),scoped=e?faultsFor(d.brand,d.model,e).map(i=>FMAP[i]).filter(Boolean):[];
const all=[...forced,...scoped.filter(f=>!forced.some(x=>x.id===f.id))],sy=nrm(d.symptoms),dt=d.dtcCodes||[];
const scored=all.map(f=>{let s=forced.some(x=>x.id===f.id)?8:0;f.symptoms.forEach(x=>{if(sy.includes(nrm(x).split(" ")[0]))s+=2;});f.dtc.forEach(c=>{if(dt.includes(c))s+=4;});s+=prec(f).w;return Object.assign({},f,{score:s});}).sort((a,b)=>b.score-a.score);
const ts=e?tsbFor(d.brand,d.model,e):[],sp=e?planSpecs(d.brand,d.model,e):null,plan=sp?buildMaint(sp,mntOpts()):null;
ANA={faults:scored,tsbs:ts,plan,conclusion:scored.length+" pannes ciblées · "+ts.length+" TSB"+(plan?" · entretien "+nf(plan.total[0])+"–"+nf(plan.total[1])+" €":"")};
$("anaOut").innerHTML='<div class="al ai"><b>'+esc(d.brandLabel)+" "+esc(d.model)+"</b></div>"+scored.map(f=>fCard(mkFiche(d.brand,d.model,e,f,e.years,null),true)).join("")+(plan?'<div class="pn"><h4>🔧 Entretien</h4>'+plan.visits.slice(0,5).map(v=>'<p class="mut sm"><b>'+nf(v.km)+" km</b> : "+esc(v.ops.map(o=>o.l).join(", "))+"</p>").join("")+"</div>":"")+'<div class="al as">'+esc(ANA.conclusion)+"</div>";
MD_sec("ana");}
const hLoad=()=>{try{return JSON.parse(localStorage.getItem(K_HIS))||[];}catch(e){return[];}};
const hSave=l=>{try{localStorage.setItem(K_HIS,JSON.stringify(l));}catch(e){}};
function renderHist(){const el=$("hList"),c=$("hCnt");if(!el)return;const l=hLoad();if(c)c.textContent=l.length+" diagnostic(s)";
el.innerHTML=l.length?l.map(d=>'<div class="hr" draggable="true" ondragstart="MD_hDS(event,'+d.id+')" ondragover="MD_hDO(event)" ondrop="MD_hDR(event,'+d.id+')"><input type="checkbox" '+(HS.has(d.id)?"checked":"")+' onchange="MD_hTog('+d.id+',this.checked)"><div class="gr"><b>'+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+'</b><br><span class="mut sm">'+new Date(d.date).toLocaleString("fr-FR")+'</span></div><div><button class="b b5" style="padding:6px 11px" onclick="MD_hEdit('+d.id+')">✏️</button><button class="b b3" style="padding:6px 11px" onclick="MD_hDel('+d.id+')">🗑</button></div></div>').join(""):'<div class="al ai">Aucun diagnostic.</div>';}
function MD_hTog(id,on){on?HS.add(id):HS.delete(id);}
function MD_hEdit(id){const d=hLoad().find(x=>x.id===id);if(!d)return;editId=id;cur=d;
$("selB").value=d.brand||"";MD_onB();$("selM").value=d.model||"";MD_onM();const es=$("selE");if(d.engineCode&&es.querySelector('option[value="'+CSS.escape(d.engineCode)+'"]'))es.value=d.engineCode;
$("cB").value=d.brandLabel||"";$("cM").value=d.model||"";$("cE").value=d.engineLabel||"";SEL_F=(d.faultIds||[]).slice();renderChips();
$("vin").value=d.vin||"";$("sym").value=d.symptoms||"";$("dtc").value=(d.dtcCodes||[]).join("\n");$("odo").value=d.odo||"";MD_onE();MD_sec("diag");}
function MD_hDel(id){const l=hLoad(),ix=l.findIndex(x=>x.id===id);if(ix<0)return;const rm=l.splice(ix,1)[0];hSave(l);renderHist();
toast("🗑 Supprimé",5200,"Annuler",()=>{const ll=hLoad();ll.splice(Math.min(ix,ll.length),0,rm);hSave(ll);renderHist();});}
function MD_hDelSel(){if(!HS.size){toast("⚠️ Aucune sélection");return;}const l=hLoad(),rm=[];for(let i=l.length-1;i>=0;i--)if(HS.has(l[i].id)){rm.push({item:l[i],index:i});l.splice(i,1);}hSave(l);HS.clear();renderHist();
toast("🗑 "+rm.length+" supprimé(s)",6000,"Annuler",()=>{const ll=hLoad();rm.slice().reverse().forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));hSave(ll);renderHist();});}
function MD_hDS(ev,id){HD=id;ev.dataTransfer.effectAllowed="move";ev.currentTarget.classList.add("dg");}
function MD_hDO(ev){ev.preventDefault();}
function MD_hDR(ev,id){ev.preventDefault();if(HD==null||HD===id)return;const l=hLoad(),f=l.findIndex(x=>x.id===HD),t=l.findIndex(x=>x.id===id);if(f<0||t<0)return;const[m]=l.splice(f,1);l.splice(t,0,m);hSave(l);HD=null;renderHist();}
const vLoad=()=>{try{return JSON.parse(localStorage.getItem(K_VIEW))||[];}catch(e){return[];}};
const vSave=v=>{try{localStorage.setItem(K_VIEW,JSON.stringify(v));}catch(e){}};
function renderViews(){const el=$("views");if(!el)return;const v=vLoad();el.innerHTML=v.length?v.map(x=>'<span class="vc" onclick="MD_applyView(\''+esc(x.name)+'\')">'+esc(x.name)+'<button onclick="event.stopPropagation();MD_delView(\''+esc(x.name)+'\')">✕</button></span>').join(""):'<span class="mut sm">Aucune vue enregistrée.</span>';}
function MD_saveView(){const n=prompt("Nom de la vue :","Ma vue");if(!n)return;const v=vLoad(),e={name:n,q:fQ,brand:fB,sev:fS,fuel:fF,sort:fO},ix=v.findIndex(x=>x.name===n);if(ix>=0)v[ix]=e;else v.push(e);vSave(v);renderViews();toast("💾 Vue : "+n);}
function MD_applyView(n){const v=vLoad().find(x=>x.name===n);if(!v)return;fQ=v.q||"";fB=v.brand||"";fS=v.sev||"";fF=v.fuel||"";fO=v.sort||"id";fP=0;
const st=(id,val)=>{const e=$(id);if(e)e.value=val;};st("fQ",fQ);st("fB",fB);st("fS",fS);st("fF",fF);st("fO",fO);renderFiches();}
function MD_delView(n){vSave(vLoad().filter(x=>x.name!==n));renderViews();}
function MD_fSearch(){fQ=nrm($("fQ").value);fB=$("fB").value;fS=$("fS").value;fF=$("fF").value;fO=$("fO").value;fP=0;renderFiches();}
function MD_fPage(d){fP=Math.max(0,fP+d);renderFiches();}
function collect(){const lim=M.fichesIntegrated||0,out=[];
for(const en of PL.engines){if(fB&&en.b!==fB)continue;if(fF&&en.e.fuel!==fF)continue;
const hay=nrm((M.brands[en.b]||{}).name+" "+en.m+" "+en.e.name+" "+en.e.code);let ok=!fQ||hay.includes(fQ);
if(!ok)for(const fid of en.faults){const f=FMAP[fid];if(f&&nrm(f.name).includes(fQ)){ok=true;break;}}
if(!ok)continue;
for(let k=0;k<en.count;k++){const i=en.off+k;if(i>=lim)break;const f=FMAP[en.faults[Math.floor(k/en.bands.length)]];if(!f)continue;if(fS&&f.severity!==fS)continue;out.push({i,sev:SW[f.severity]||0,cost:f.cost[1],km:f.km[0]});}}
if(fO==="sev")out.sort((a,b)=>b.sev-a.sev||a.i-b.i);else if(fO==="cost")out.sort((a,b)=>b.cost-a.cost||a.i-b.i);else if(fO==="km")out.sort((a,b)=>a.km-b.km||a.i-b.i);else out.sort((a,b)=>a.i-b.i);return out;}
function renderFiches(){const list=$("fList"),info=$("fInfo");if(!list)return;if(!M||!PL){list.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
const lim=M.fichesIntegrated||0,PG=40;let idx;const filt=fQ||fB||fS||fF||fO!=="id";
if(!filt){const s=fP*PG;idx=[];for(let i=s;i<Math.min(s+PG,lim);i++)idx.push({i});if(info)info.textContent=nf(lim)+" intégrées / "+nf(PL.total)+" totales";}
else{const all=collect(),s=fP*PG;idx=all.slice(s,s+PG);if(info)info.textContent=nf(all.length)+" fiche(s) · page "+(fP+1);}
const res=idx.map(x=>ficheAt(x.i)).filter(Boolean);
list.innerHTML=res.length?res.map(f=>fCard(f,false)).join(""):'<div class="al ai">Aucune fiche.</div>';
const p=$("fPrev"),n=$("fNext");if(p)p.disabled=fP===0;if(n)n.disabled=res.length<PG;}
function MD_tsb(){const el=$("tsbList"),info=$("tsbInfo");if(!el)return;const bid=$("tsbB").value,q=nrm($("tsbQ").value),ty=$("tsbT").value,vf=$("tsbV").value;
let list=TSBS.slice();if(bid)list=list.filter(t=>!t.brands.length||t.brands.includes(bid));if(ty)list=list.filter(t=>t.type===ty);if(vf!=="")list=list.filter(t=>t.verified===(vf==="1"));
if(q)list=list.filter(t=>nrm(t.ref+" "+t.issue+" "+t.models.join(" ")).includes(q));
if(info)info.innerHTML=list.length+" TSB · "+list.filter(t=>t.verified).length+" vérifiés";
el.innerHTML=list.length?list.map(t=>{const k="t"+t.id;FR[k]=t;return '<div class="fc '+(t.severity==="CRITIQUE"?"cr":"el")+'"><h5>'+esc(t.ref)+' <span class="sv '+esc(t.severity)+'">'+esc(t.severity)+'</span> <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+'</span></h5><p><b>'+esc(t.issue)+"</b></p><p>"+esc(t.action)+'</p><div class="rw"><button class="b b4" style="padding:6px 12px" onclick="MD_tsbPDF(\''+k+'\')">📄 PDF</button></div></div>';}).join(""):'<div class="al ai">Aucun TSB.</div>';}
function MD_sec(n){document.querySelectorAll(".sec").forEach(s=>s.classList.remove("on"));
const map={diag:"diagSec",mnt:"mntSec",ana:"anaSec",tsb:"tsbSec",fic:"ficSec",his:"hisSec",bas:"basSec",maj:"majSec",adm:"admSec"};
const s=$(map[n]);if(s)s.classList.add("on");
document.querySelectorAll(".tab").forEach(t=>{const oc=t.getAttribute("onclick")||"";t.classList.toggle("on",oc.indexOf("'"+n+"'")>-1);});
if(n==="adm"&&adm){renderTiers();renderAdm();renderBak();renderLive();}
if(n==="maj"){renderUpd();MD_check();}
if(n==="bas"){fillStats();if(!CA)MD_auditCorr();if(!VA)MD_auditCov();if(!MA)MD_auditMnt();}
if(n==="fic"){renderViews();renderFiches();}
if(n==="his")renderHist();if(n==="tsb")MD_tsb();if(n==="mnt")MD_mnt();if(n==="diag"){MD_live();renderCorr();MD_predict();}
window.scrollTo({top:0,behavior:"smooth"});}

/* ═══ AUTO-VÉRIFICATION ═══ */
function MD_check(){const G=[],add=(g,n,ok,i,lv)=>G.push({g,n,ok:!!ok,info:i==null?"":String(i),lv:lv||"error"});
const md=HEAL_IDS.filter(i=>!$(i));add("Structure","DOM ("+(HEAL_IDS.length-md.length)+"/"+HEAL_IDS.length+")",md.length===0,md.join(",")||"tous présents");
const FNS=["MD_login","MD_logout","MD_sec","MD_save","MD_analyze","MD_new","MD_pdfReport","MD_mntPDF","MD_mntCSV","MD_expJson","MD_impJson","MD_update","MD_allNow","MD_maint","MD_repair","MD_purgeNow","MD_heal","MD_fixAll","MD_backupSave","MD_backupRestore","MD_setLive","MD_livePublish","MD_check","MD_checkExp","MD_checkFix","MD_autoFill","MD_predict","MD_addFault","MD_mnt","MD_auditCorr","MD_auditCov","MD_auditMnt","MD_tsb","MD_live","MD_applyBG"];
const mf=FNS.filter(f=>typeof window[f]!=="function");add("Structure","Fonctions ("+(FNS.length-mf.length)+"/"+FNS.length+")",mf.length===0,mf.join(",")||"toutes présentes");
add("Sécurité","Identifiants intègres",dob(AU).length===5&&dob(AP).length===10&&dob(TP).length===8,"déchiffrement valide");
add("Sécurité","Aucune fuite DOM",!/Kevin83600|Expert83/.test(document.body.innerHTML),"ok");
add("Sécurité","Gates admin actifs",gated,"ok","warn");
add("Icône","Supra intégrée (data URI)",SUPRA_ICON.indexOf("data:image/svg+xml")===0,nf(SUPRA_ICON.length)+" octets");
add("Icône","Hero + login affichés",!!($("heroIcon")&&$("heroIcon").src)&&!!($("loginIcon")&&$("loginIcon").src),"ok");
add("Fond","Supra intégré (data URI)",SUPRA_BG.indexOf("data:image/svg+xml")===0,nf(SUPRA_BG.length)+" octets");
add("Fond","Fond appliqué",!!$("bgSupra")&&$("bgSupra").style.backgroundImage.length>10,BGOK?"actif":"—");
add("Fond","Contrôles fond ≥5",["bgMode","bgOp","bgBlur","bgZoom","bgVig"].filter(i=>$(i)).length>=5,["bgMode","bgOp","bgBlur","bgZoom","bgVig"].filter(i=>$(i)).length+" outils");
add("Données","Marques ≥150",M&&Object.keys(M.brands).length>=150,M?Object.keys(M.brands).length:0);
add("Données","Modèles ≥600",M&&M.stats&&M.stats.models>=600,M&&M.stats?M.stats.models:0);
add("Données","Moteurs ≥1200",M&&M.stats&&M.stats.engines>=1200,M&&M.stats?M.stats.engines:0);
add("Données","Pannes ≥45",FAULTS.length>=45,FAULTS.length);add("Données","TSB ≥28",TSBS.length>=28,TSBS.length);
add("Données","Opérations ≥40",Object.keys(OPS).length>=40,Object.keys(OPS).length);
add("Données","OEM+FRULE ≥60",Object.keys(OEM).length+Object.keys(FRULE).length>=60,Object.keys(OEM).length+Object.keys(FRULE).length);
add("Données","Fiches ≥20000",PL&&PL.total>=TARGET,PL?nf(PL.total):0);add("Données","Intégrées >0",bInfo().integrated>0,nf(bInfo().integrated));
if(M&&PL){const ca=CA||auditCorr();add("Intégrité","Zéro incohérence",ca.bad===0,nf(ca.bad)+" / "+nf(ca.total));
const cv=VA||auditCov();add("Couverture","Zéro moteur sans panne",cv.zero===0,cv.zero);
const ma=MA||auditMnt();add("Entretien","Plans ≥98%",ma.n?ma.ok/ma.n>=.98:true,Math.round(100*ma.ok/Math.max(1,ma.n))+"%");
const smp=ficheAt(Math.max(0,bInfo().integrated-1));add("Fiches","Échantillon valide",!!(smp&&smp.fault&&smp.specs),smp?smp.id:"—");}
add("Prédictif","4 combos actifs",!!$("cB")&&!!$("cM")&&!!$("cE")&&!!$("cF"),"ok");
add("Prédictif","Sources peuplées",M&&srcBrand("").length>0&&srcModel("").length>0,M?srcBrand("").length+" marques":"—");
add("Prédictif","Remplissage auto",typeof MD_autoFill==="function","ok");
const es=ECM.state();add("Canvas ECM","Boucle unique",es.loop,es.W+"×"+es.H);
add("Canvas ECM","DPR plafonné",es.dpr<=1.5,"DPR "+es.dpr);
add("Canvas ECM","Contrôles ≥7",["eInt","eSpd","ePul","eWid","eGlo","eGrd","eWav","eHex","ePal","ePau","eRnd","eRst","eExp"].filter(i=>$(i)).length>=7,["eInt","eSpd","ePul","eWid","eGlo","eGrd","eWav","eHex","ePal","ePau","eRnd","eRst","eExp"].filter(i=>$(i)).length+" outils");
add("Sauvegarde","Admin disponible",typeof MD_backupSave==="function","ok");
add("Diffusion","Temps réel configurable",typeof MD_setLive==="function"&&typeof MD_livePublish==="function",liveEnabled()?"actif":"inactif","warn");
add("Stockage","localStorage",(()=>{try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return true;}catch(e){return false;}})(),"ok");
add("Stockage","Purge APK",!isAPK()||!!PURGED,isAPK()?(PURGED?"effectuée":"non"):"navigateur","warn");
add("Performance","Boot <6000 ms",BOOTT<6000,BOOTT+" ms");add("Performance","jsPDF",!!(window.jspdf&&window.jspdf.jsPDF),"ok","warn");
const groups={};G.forEach(c=>{(groups[c.g]=groups[c.g]||[]).push(c);});
const errs=G.filter(c=>!c.ok&&c.lv==="error"),score=Math.round(100*G.filter(c=>c.ok).length/G.length);
CHK={ts:Date.now(),score,ok:errs.length===0,errors:errs.length,total:G.length,checks:G,groups,boot:BOOTT};
const sc=$("chkScore");if(sc)sc.textContent=score+"%";
const el=$("check");if(el){el.className="al "+(CHK.ok?"as":"ad");el.innerHTML="<b>"+G.length+" contrôles</b> — score <b>"+score+"%</b> · "+(CHK.ok?"✅ aucune erreur bloquante":"❌ "+errs.length+" erreur(s)");}
const det=$("checkDetail");if(det)det.innerHTML=Object.keys(groups).map(g=>{const cs=groups[g],ok=cs.filter(c=>c.ok).length;return '<div class="pn"><h4>'+esc(g)+" "+ok+"/"+cs.length+'</h4>'+cs.map(c=>'<p class="mut sm">'+(c.ok?"✅":c.lv==="warn"?"⚠️":"❌")+" "+esc(c.n)+" — "+esc(c.info)+"</p>").join("")+"</div>";}).join("");
return CHK;}
function MD_checkExp(){if(!CHK)MD_check();dl("autoverif.json",JSON.stringify(CHK,null,1),"application/json");toast("✅ Rapport exporté");}
async function MD_checkFix(){toast("🛠️ Correction…");await MD_repair();MD_auditCorr();MD_auditCov();MD_auditMnt();const r=MD_check();toast("🛠️ score "+r.score+"%",4500);}

/* ═══ BOOT ═══ */
async function boot(){if(bp)return bp;bp=(async()=>{const t0=performance.now();
if(isAPK())await purgeAll();
let m=null;try{m=await MEM.get(K_MEM);}catch(e){}
if(m&&m.brands&&Object.keys(m.brands).length&&m.faults&&Object.keys(m.faults).length>=45){M=m;PL=buildPlan(M);}
else{const r=await nextBatch();M=r.mega;localStorage.setItem(K_LAST,String(Date.now()));}
if(!M||!M.brands||!Object.keys(M.brands).length){localStorage.removeItem(K_BAT);const r=await nextBatch();M=r.mega;}
const a=ampNeed(M);if(a.changed){M=a.mega;await MEM.set(K_MEM,M);}
M.stats=statsOf(M,M.fichesIntegrated||bInfo().integrated);auditCorr();auditCov();auditMnt();
BOOTT=Math.round(performance.now()-t0);return M;})();return bp;}
window.MD_ficheAt=ficheAt;
addEventListener("DOMContentLoaded",async()=>{try{
initIcons();ECM.init();initBG();regLocal();gate();
PRED=localStorage.getItem(K_PRED)!=="0";const po=$("predOn");if(po)po.checked=PRED;
const cs=$("mCat");if(cs)cs.innerHTML='<option value="">Toutes</option>'+OPCS.map(c=>'<option value="'+esc(c)+'">'+esc(c)+"</option>").join("");
try{const o=JSON.parse(localStorage.getItem(K_MNT)||"null");if(o){const st=(id,v)=>{const e=$(id);if(e&&v!=null){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};st("mKmAn",o.kmAn);st("mUse",o.use);st("mMode",o.mode);st("mHor",o.hor);}}catch(e){}
try{if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag");CH.onmessage=ev=>{const m=ev.data||{};if(m.t==="reg"&&adm)regLoad().then(()=>{renderTiers();renderAdm();});if(m.t==="pub")checkPub();if(m.t==="live")handleLive(m.payload,"broadcast");};}}catch(e){}
addEventListener("storage",ev=>{if(ev.key===K_REG&&adm)regLoad().then(()=>{renderTiers();renderAdm();});if(ev.key===K_HIS)renderHist();if(ev.key===K_VIEW)renderViews();});
["luser","lpass"].forEach(id=>{const e=$(id);if(e)e.addEventListener("keydown",ev=>{if(ev.key==="Enter")MD_login();});});
document.addEventListener("click",ev=>{if(!ev.target.closest(".cbox"))closeSugg();});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")MD_closeDrawer();});
await boot();
fillB();fillStats();fillFB();fillTB();renderViews();renderChips();initCombos();
const l=hLoad();if(l.length)cur=l[l.length-1];
refreshAll();checkAuto();await checkPub();renderBak();renderLive();bakLoop();
toast(PURGED?("🧹 Purge APK · base reconstruite "+BOOTT+" ms"):("🏁 Supra intégrée · "+nf(M.stats.fiches)+" fiches · "+BOOTT+" ms"),4500);
if("serviceWorker" in navigator&&!isAPK())navigator.serviceWorker.register("sw.js").catch(()=>{});
}catch(err){console.error(err);toast("❌ Démarrage : "+err.message,6000);}});
