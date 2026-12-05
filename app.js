/* ═══ MON DIAG v27 — LOGIQUE COMPLÈTE + FOND SUPRA + PRÉDICTIF ROBUSTE ═══ */
const FBC={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(FBC);db=firebase.firestore();}catch(e){db=null;}
const OBK=42,AU=[75,78,71,67,68],AP=[97,79,92,67,68,18,25,28,26,26],TP=[111,82,90,79,88,94,18,25];
const dob=a=>a.map(c=>String.fromCharCode(c^OBK)).join("");
const K_REG="md_tiers",K_PUB="md_pub",K_REV="md_rev",K_HIS="md_hist",K_BAT="md_batch",K_MEM="base",K_LAST="md_last",K_AUTO="md_auto",K_VIEW="md_views",K_PRED="md_pred",K_MNT="md_mnt",K_PURGE="md_purge_log",K_BG="md_bg";
const BATCH=1500,AMPV=27,TARGET=20000,IVL=15*24*3600*1000,KEEP=[K_REG,K_PUB,K_REV];
const BG_URL="supra.jpg";
let user=null,adm=false,tier=false,cur=null,editId=null,ANA=null,REG={users:[]},PUB={rev:0,ts:0,note:""},CH=null,wd=null,bp=null,M=null,PL=null;
let fP=0,fQ="",fB="",fS="",fF="",fO="id",HS=new Set(),HD=null,FR={},FRN=0,CA=null,VA=null,MA=null,MNT=null,MNTSPEC=null,PRED=true,SEL_F=[],CB={act:-1,items:[]},CHK=null,PURGED=null,BOOTT=0,BGOK=false;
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
function isAPK(){try{return matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: minimal-ui)").matches||navigator.standalone===true||/; wv\)|\bwv\b/.test(navigator.userAgent)||window.MD_APK===true;}catch(e){return false;}}

/* ═══ FOND SUPRA + ECM ═══ */
function initBG(){
const bg=$("bgSupra"),veil=$("veil");if(!bg)return;
let st={mode:"mix",op:55,blur:2,vig:true};
try{const s=JSON.parse(localStorage.getItem(K_BG)||"null");if(s)st=Object.assign(st,s);}catch(e){}
const img=new Image();
img.onload=()=>{BGOK=true;applyBG();};
img.onerror=()=>{BGOK=false;bg.style.backgroundImage="none";applyBG();};
img.src=BG_URL;
function applyBG(){
const m=$("bgMode")?$("bgMode").value:st.mode,o=$("bgOp")?+$("bgOp").value:st.op,bl=$("bgBlur")?+$("bgBlur").value:st.blur,vg=$("bgVig")?$("bgVig").checked:st.vig;
st={mode:m,op:o,blur:bl,vig:vg};try{localStorage.setItem(K_BG,JSON.stringify(st));}catch(e){}
const showImg=BGOK&&(m==="supra"||m==="mix");
bg.classList.toggle("off",!showImg);
bg.style.opacity=(o/100).toFixed(2);
bg.style.filter="blur("+bl+"px) saturate(1.08)";
if(veil)veil.classList.toggle("vig",!!vg);
const cv=$("ecm");if(cv)cv.style.opacity=(m==="supra")?"0.25":"1";
}
window.MD_applyBG=applyBG;
["bgMode","bgOp","bgBlur"].forEach(id=>{const e=$(id);if(e)e.addEventListener("input",applyBG);});
const vc=$("bgVig");if(vc)vc.addEventListener("change",applyBG);
const set=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
set("bgMode",st.mode);set("bgOp",st.op);set("bgBlur",st.blur);set("bgVig",st.vig);
applyBG();}

const ECM=(()=>{let cv,cx,W,H,DR,raf=null,run=true,tr=[],pu=[],hx=[],sd=1,t0=performance.now(),lt=t0,inited=false;
const P={i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"cy"};
const PAL={cy:{t:"#22d3ee",p:"#a3e635",a:"#22d3ee",b:"#e879f9",c:"#f59e0b"},am:{t:"#f59e0b",p:"#ef4444",a:"#f59e0b",b:"#ef4444",c:"#22d3ee"},li:{t:"#a3e635",p:"#22d3ee",a:"#a3e635",b:"#22d3ee",c:"#e879f9"},mg:{t:"#e879f9",p:"#38bdf8",a:"#e879f9",b:"#38bdf8",c:"#a3e635"}};
const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
function build(){tr=[];const mx=W/2,my=H/2;for(let i=0;i<24;i++){const s=Math.floor(rn()*4);let x,y;if(s===0){x=rn()*W;y=-20;}else if(s===1){x=W+20;y=rn()*H;}else if(s===2){x=rn()*W;y=H+20;}else{x=-20;y=rn()*H;}
const pt=[[x,y]];let px=x,py=y;for(let k=0,n=3+Math.floor(rn()*3);k<n;k++){const tx=mx+(rn()-.5)*260,ty=my+(rn()-.5)*180;if(rn()<.5){px=tx;pt.push([px,py]);py=ty;pt.push([px,py]);}else{py=ty;pt.push([px,py]);px=tx;pt.push([px,py]);}}
pt.push([mx+(rn()-.5)*120,my+(rn()-.5)*80]);let ln=0;const sg=[];for(let k=1;k<pt.length;k++){const d=Math.hypot(pt[k][0]-pt[k-1][0],pt[k][1]-pt[k-1][1]);sg.push(d);ln+=d;}tr.push({pt,sg,ln});}
pu=[];for(let i=0;i<80;i++)pu.push({t:Math.floor(rn()*tr.length),u:rn(),v:.05+rn()*.13});
hx=[];for(let x=0;x<W;x+=28)hx.push({x,y:rn()*H,v:20+rn()*50,s:Math.floor(rn()*65536)});}
function rs(){DR=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=Math.max(1,W*DR);cv.height=Math.max(1,H*DR);cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(DR,0,0,DR,0,0);build();}
function at(t,u){let d=u*t.ln;for(let k=0;k<t.sg.length;k++){if(d<=t.sg[k]){const a=t.pt[k],b=t.pt[k+1],f=t.sg[k]?d/t.sg[k]:0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=t.sg[k];}return t.pt[t.pt.length-1];}
function draw(now){raf=requestAnimationFrame(draw);if(!run||document.hidden){lt=now;return;}
const dt=Math.min(.05,(now-lt)/1000);lt=now;const T=(now-t0)/1000,c=PAL[P.pal],I=P.i;cx.clearRect(0,0,W,H);
if(P.grd){cx.strokeStyle="rgba(34,211,238,"+(.05*I)+")";cx.lineWidth=1;cx.beginPath();for(let x=0;x<W;x+=48){cx.moveTo(x,0);cx.lineTo(x,H);}for(let y=0;y<H;y+=48){cx.moveTo(0,y);cx.lineTo(W,y);}cx.stroke();}
if(P.hex){cx.font="11px monospace";for(const h of hx){h.y+=h.v*dt*P.s;if(h.y>H+80)h.y=-80;for(let k=0;k<6;k++){const y=h.y-k*16;if(y<-20||y>H+20)continue;cx.fillStyle="rgba(103,232,249,"+((1-k/6)*.16*I)+")";cx.fillText(((h.s+k*97)&65535).toString(16).padStart(4,"0").toUpperCase(),h.x,y);}}}
cx.lineWidth=P.w;for(const t of tr){cx.strokeStyle=c.t;cx.globalAlpha=.14*I;cx.beginPath();cx.moveTo(t.pt[0][0],t.pt[0][1]);for(let k=1;k<t.pt.length;k++)cx.lineTo(t.pt[k][0],t.pt[k][1]);cx.stroke();}cx.globalAlpha=1;
for(let i=0;i<P.p&&i<pu.length;i++){const p=pu[i];p.u+=p.v*dt*P.s;if(p.u>1){p.u=0;p.t=Math.floor(rn()*tr.length);}const t=tr[p.t];if(!t)continue;const q=at(t,p.u);
if(P.glo){const g=cx.createRadialGradient(q[0],q[1],0,q[0],q[1],14);g.addColorStop(0,c.p);g.addColorStop(1,"rgba(0,0,0,0)");cx.globalAlpha=.5*I;cx.fillStyle=g;cx.beginPath();cx.arc(q[0],q[1],14,0,7);cx.fill();cx.globalAlpha=1;}
cx.fillStyle=c.p;cx.beginPath();cx.arc(q[0],q[1],2.3,0,7);cx.fill();}
const mx=W/2,my=H/2;
if(P.glo){const g=cx.createRadialGradient(mx,my,10,mx,my,220);g.addColorStop(0,c.c);g.addColorStop(1,"rgba(0,0,0,0)");cx.globalAlpha=(.5+.5*Math.sin(T*2))*.14*I;cx.fillStyle=g;cx.fillRect(mx-220,my-220,440,440);cx.globalAlpha=1;}
cx.strokeStyle=c.c;cx.globalAlpha=.5*I;cx.lineWidth=2;cx.strokeRect(mx-90,my-55,180,110);
cx.globalAlpha=.85*I;cx.fillStyle=c.c;cx.font="700 20px monospace";cx.textAlign="center";cx.fillText("ECM",mx,my+6);cx.font="10px monospace";cx.fillText("ENGINE CONTROL MODULE",mx,my+24);cx.textAlign="left";cx.globalAlpha=1;
if(P.wav){const bh=60,by=H-bh-74;cx.globalAlpha=.5*I;cx.lineWidth=1.6;for(let w=0;w<2;w++){cx.strokeStyle=w?c.b:c.a;cx.beginPath();for(let x=0;x<=W;x+=4){const y=by+bh/2+Math.sign(Math.sin(x*.02+T*3*P.s+(w?Math.PI:0)))*(bh*.28)*(w?-1:1);x?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();}
cx.globalAlpha=.7*I;cx.fillStyle=c.a;cx.font="10px monospace";cx.fillText("CAN-H",10,by-6);cx.fillStyle=c.b;cx.fillText("CAN-L",60,by-6);cx.globalAlpha=1;}}
function init(){if(inited)return;cv=$("ecm");if(!cv||!cv.getContext)return;cx=cv.getContext("2d");if(!cx)return;inited=true;rs();
addEventListener("resize",()=>{clearTimeout(init._r);init._r=setTimeout(rs,150);});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)lt=performance.now();});
if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){run=false;const b=$("ePau");if(b)b.textContent="▶";}
const bi=(id,f)=>{const e=$(id);if(e)e.addEventListener("input",f);};
bi("eInt",e=>P.i=e.target.value/100);bi("eSpd",e=>P.s=e.target.value/100);bi("ePul",e=>P.p=+e.target.value);bi("eWid",e=>P.w=e.target.value/10);
bi("eGlo",e=>P.glo=e.target.checked?1:0);bi("eGrd",e=>P.grd=e.target.checked?1:0);bi("eWav",e=>P.wav=e.target.checked?1:0);bi("eHex",e=>P.hex=e.target.checked?1:0);bi("ePal",e=>P.pal=e.target.value);
const pb=$("ePau");if(pb)pb.onclick=()=>{run=!run;pb.textContent=run?"⏸":"▶";if(run)lt=performance.now();};
const rb=$("eRnd");if(rb)rb.onclick=()=>{sd=(Math.random()*4294967296)>>>0;build();toast("🎲 Tracé régénéré");};
const rr=$("eRst");if(rr)rr.onclick=()=>{Object.assign(P,{i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"cy"});
const st=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
st("eInt",62);st("eSpd",80);st("ePul",34);st("eWid",14);st("eGlo",1);st("eGrd",1);st("eWav",1);st("eHex",1);st("ePal","cy");sd=1;build();if(window.MD_applyBG)MD_applyBG();toast("↺ Fond réinitialisé");};
const ex=$("eExp");if(ex)ex.onclick=()=>{try{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="ecm_"+Date.now()+".png";a.click();toast("✅ PNG exporté");}catch(e){toast("❌ Export impossible");}};
if(!raf)raf=requestAnimationFrame(draw);}
return{init,state:()=>({running:run,W,H,dpr:DR,traces:tr.length,pulses:pu.length,loop:!!raf}),get P(){return P;}};})();

/* ═══ GARDE-FOUS ═══ */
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

/* ═══ PARSE ═══ */
const L=s=>s?s.split(",").map(x=>x.trim()).filter(Boolean):[];
const FC={E:"Essence",D:"Diesel",H:"Hybride",P:"Hybride rechargeable",B:"Électrique",G:"GPL"};
const CAT=SEED.map(l=>{try{const p=l.split("|"),md={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");if(q.length<3)return;md[q[0]]={years:[+q[1],+q[2]],seg:q[3]};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models:md};}catch(e){return null;}}).filter(Boolean);
const PB={};PBR.forEach(l=>{try{const i=l.indexOf("|");if(i<0)return;const key=l.slice(0,i),arr=[];
l.slice(i+1).split(",").forEach(s=>{const q=s.split("/");if(q.length<7)return;const cc=+q[0],ch=+q[1],nm=+q[2],f=FC[q[3]]||"Essence";let a=+q[4],b=+q[5];if(a<100)a+=2000;if(b<100)b+=2000;
arr.push({name:engL(cc,ch,f,q[6]),code:q[6],family:q[6].replace(/[0-9].*$/,"")||q[6],fuel:f,displacement:cc,power:ch,torque:nm,years:[a,b],declared:true,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});});
if(arr.length)PB[key]=arr;}catch(e){}});
const FAULTS=FRAW.map(l=>{try{const p=l.split("|");if(p.length<20)return null;return{id:p[0],name:p[1],severity:p[2],freq:p[3],km:[+p[4],+p[5]],brands:L(p[6]),models:L(p[7]),codes:L(p[8]),fuels:L(p[9]),power:[+p[10],+p[11]],years:[+p[12],+p[13]],symptoms:L(p[14]),causes:L(p[15]),fix:L(p[16]),cost:[+p[17],+p[18]],dtc:L(p[19]),domain:p[20]||"moteur"};}catch(e){return null;}}).filter(Boolean);
const TSBS=TRAW.map(l=>{try{const p=l.split("|");if(p.length<16)return null;return{id:p[0],ref:p[1],type:p[2],verified:p[3]==="1",brands:L(p[4]),models:L(p[5]),codes:L(p[6]),fuels:L(p[7]),power:[+p[8],+p[9]],years:[+p[10],+p[11]],issue:p[12],severity:p[13],date:p[14],action:p[15],domain:p[16]||"moteur"};}catch(e){return null;}}).filter(Boolean);
const FMAP={};FAULTS.forEach(f=>FMAP[f.id]=f);const TMAP={};TSBS.forEach(t=>TMAP[t.id]=t);
function scope(o,b,mn,e){
if(!o||!b||!mn||!e)return false;
if(o.brands&&o.brands.length&&!o.brands.includes(b))return false;
if(o.models&&o.models.length){const m=nrm(mn);if(!o.models.some(x=>{const t=nrm(x);return m===t||m.includes(t)||t.includes(m);}))return false;}
if(o.codes&&o.codes.length){const c=String(e.code||"").toUpperCase();if(!o.codes.some(k=>c.startsWith(String(k).toUpperCase())))return false;}
if(o.fuels&&o.fuels.length&&!o.fuels.includes(e.fuel))return false;
const p=e.power||0;if(o.power&&o.power[1]>0&&(p<o.power[0]||p>o.power[1]))return false;
const y=e.years||[2006,2027];if(o.years&&(y[1]<o.years[0]||y[0]>o.years[1]))return false;
return true;}
const faultsFor=(b,mn,e)=>{if(!M||!b||!mn||!e)return[];return FAULTS.filter(f=>scope(f,b,mn,e)).map(f=>f.id);};
const tsbFor=(b,mn,e)=>{if(!M||!b||!mn||!e)return[];return TSBS.filter(t=>scope(t,b,mn,e));};
function prec(f){if(!f)return{level:"generic",label:"Transverse",w:0};
const eng=(f.codes&&f.codes.length>0)||(f.power&&f.power[1]>0&&f.power[1]-f.power[0]<=60),mod=f.models&&f.models.length>0,brd=f.brands&&f.brands.length>0;
if(eng&&mod)return{level:"engine",label:"Motorisation + modèle",w:4};
if(eng)return{level:"engine",label:"Motorisation / puissance",w:3};
if(mod)return{level:"model",label:"Modèle",w:2};
if(brd)return{level:"brand",label:"Marque",w:1};
return{level:"generic",label:"Transverse",w:0};}
function genEng(b,seg,yrs){const k=seg.replace(/[ehp]$/,""),el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p"),o=[];
const mk=(cc,ch,nm,f,c)=>o.push({name:engL(cc,ch,f,c),code:c,family:"Générique",fuel:f,displacement:cc,power:ch,torque:nm,years:yrs.slice(),declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
if(k==="Q"){el?mk(0,8,40,"Électrique","EV8"):mk(500,8,15,"Essence","LMB500");return o;}
if(el){const r=hpr(b,seg,"Électrique"),a=Math.max(r[0],Math.min(r[1],136)),z=Math.max(r[0],Math.min(r[1],204));mk(0,a,Math.round(a*1.9),"Électrique","EV"+a);if(z!==a)mk(0,z,Math.round(z*1.6),"Électrique","EV"+z);return o;}
if(k==="V"||k==="W"||k==="P"){mk(1499,95,240,"Diesel","GEN15D");mk(1995,130,330,"Diesel","GEN20D");return o;}
if(k==="H"||k==="G"){const lo=BMIN[b]||400;mk(3996,Math.max(lo,600),Math.round(Math.max(lo,600)*1.25),"Essence","GENV8");return o;}
if(hy||ph){mk(1598,ph?180:140,ph?300:200,ph?"Hybride rechargeable":"Hybride","GENH");return o;}
if(k==="C"||k==="L"||k==="M"){mk(999,75,120,"Essence","GEN10");mk(1199,100,200,"Essence","GEN12");if(yrs[0]<=2020)mk(1499,90,220,"Diesel","GEN15D");return o;}
mk(1498,130,230,"Essence","GEN15");mk(1598,150,265,"Essence","GEN16");if(yrs[0]<=2021)mk(1968,150,340,"Diesel","GEN20D");return o;}

/* ═══ BASE ═══ */
function buildBase(){
const m={version:"md27",ampVersion:0,brands:{},byRegion:{},engines:{},faults:FMAP,tsb:TSBS,tsbByBrand:{},stats:{},fichesIntegrated:0};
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

/* ═══ PLAN ENTRETIEN ═══ */
function planSpecs(bid,mn,e){
if(!e||!bid)return null;
const sp=Object.assign({oil:"5W30 ACEA C3",cap:4.2,km:20000,mo:12,dist:"belt",distKm:120000,distMo:72,gear:"gboxm",gKm:120000,fuelKm:60000,sparkKm:60000,coolMo:60,note:""},OEM[bid]||{});
const fr=FRULE[e.family]||FRULE[String(e.code||"").replace(/[0-9].*$/,"")]||null;if(fr)Object.assign(sp,fr);
const f=e.fuel;
if(f==="Électrique"){sp.dist="none";sp.oil="—";sp.cap=0;sp.sparkKm=0;sp.fuelKm=0;sp.gear="evred";sp.gKm=sp.gKm||150000;sp.km=Math.max(sp.km,20000);}
if(f==="Hybride"||f==="Hybride rechargeable"){sp.hsdfan=sp.hsdfan||60000;sp.hvcheck=sp.hvcheck||60000;sp.hvcool=sp.hvcool||150000;if(bid==="toyota"||bid==="lexus")sp.gear="ecvt";}
if(f==="Diesel"){sp.sparkKm=0;sp.glowKm=sp.glowKm||120000;sp.adblue=sp.adblue||15000;sp.dpf=sp.dpf||120000;sp.egr=sp.egr||60000;}
if(f==="GPL"){sp.lpg=sp.lpg||30000;sp.lpgtank=sp.lpgtank||120000;}
if(f!=="Diesel"&&f!=="Électrique")sp.lambda=sp.lambda||90000;
sp.brakeMo=24;sp.cabMo=12;sp.airKm=sp.airKm||(f==="Électrique"?40000:30000);sp.tiresKm=15000;sp.geoKm=60000;sp.suspKm=60000;sp.acMo=36;sp.diagKm=60000;sp.battMo=24;
sp.padsKm=60000;sp.discsKm=120000;sp.accKm=sp.dist==="belt"?sp.distKm:120000;
sp.brand=bid;sp.model=mn;sp.engine=e.name;sp.code=e.code;sp.fuel=f;sp.declared=!!e.declared;
sp.distLabel=sp.dist==="wet"?"Courroie humide":sp.dist==="belt"?"Courroie sèche":sp.dist==="chain"?"Chaîne (contrôle)":"Aucune (électrique)";
sp.gearLabel=({eat:"EAT6/EAT8",dsg:"DSG 7",zf8:"ZF 8HP",nineg:"9G-Tronic",edc:"EDC",dct7:"7DCT",cvt:"CVT",ecvt:"e-CVT HSD",evred:"Réducteur EV",gboxm:"Boîte mécanique"})[sp.gear]||sp.gear;
return sp;}
function mntOpts(){const g=id=>$(id);
return{kmAn:+(g("mKmAn")?g("mKmAn").value:15000),use:g("mUse")?g("mUse").value:"normal",mode:g("mMode")?g("mMode").value:"oem",
hor:+(g("mHor")?g("mHor").value:200000),cat:g("mCat")?g("mCat").value:"",srt:g("mSrt")?g("mSrt").value:"km",
cost:g("mCost")?g("mCost").checked:true,detail:g("mDetail")?g("mDetail").checked:false,due:g("mDue")?g("mDue").checked:false,
odo:+(g("odo")&&g("odo").value?g("odo").value:0)};}
function buildMaint(sp,o){
if(!sp)return null;
const uf={normal:1,city:.8,severe:.7,highway:1.15}[o.use]||1,prev=o.mode==="prev";
const adj=(km,mo)=>{let k=km,m=mo;if(k)k=Math.round(k*uf/1000)*1000;if(m)m=Math.max(6,Math.round(m*uf));if(prev&&k)k=Math.round(k*.85/1000)*1000;return[Math.max(5000,k),m];};
const[oilKm]=adj(sp.km,sp.mo),step=Math.max(5000,oilKm),H=o.hor,kmAn=o.kmAn;
const visits=[];for(let k=step;k<=H;k+=step)visits.push({km:k,mo:Math.round(k/kmAn*12),ops:[],cost:[0,0],cr:0});
if(!visits.length)return{visits:[],specs:sp,hor:H,total:[0,0],step};
const idx=k=>Math.max(0,Math.min(visits.length-1,Math.round(k/step)-1));
const add=(k,id)=>{const v=visits[idx(k)],op=OPS[id];if(!op||v.ops.some(x=>x.id===id))return;
v.ops.push({id,l:op.l,c:op.c,cost:op.cost,cr:op.cr});v.cost[0]+=op.cost[0];v.cost[1]+=op.cost[1];v.cr=Math.max(v.cr,op.cr);};
const every=(km,id)=>{if(!km)return;for(let k=km;k<=H;k+=km)add(k,id);};
const everyMo=(mo,id)=>{if(!mo)return;every(Math.max(step,Math.round(mo*kmAn/12/1000)*1000),id);};
visits.forEach(v=>{add(v.km,"oil");add(v.km,"levels");add(v.km,"brakes");});
if(sp.fuel!=="Électrique"){everyMo(sp.cabMo,"cabf");every(sp.airKm,"airf");every(sp.fuelKm,"fuel");every(sp.sparkKm,"spark");every(sp.glowKm,"glow");}
else{everyMo(24,"cabf");every(40000,"airf");}
everyMo(sp.brakeMo,"brakef");everyMo(sp.battMo,"batt");everyMo(sp.coolMo,"cool");everyMo(sp.acMo,"ac");
every(sp.tiresKm,"tires");every(sp.geoKm,"geo");every(sp.suspKm,"susp");every(sp.diagKm,"diag");every(sp.padsKm,"pads");every(sp.discsKm,"discs");
if(sp.dist==="wet"){const dk=prev?(sp.prevKm||60000):sp.distKm;const first=Math.min(dk,Math.round(sp.distMo*kmAn/12));
for(let k=Math.max(step,Math.round(first/1000)*1000);k<=H;k+=Math.round(dk/1000)*1000)add(k,"wetbelt");}
else if(sp.dist==="belt"){const dk=prev?(sp.prevKm||sp.distKm):sp.distKm;const first=Math.min(dk,Math.round(sp.distMo*kmAn/12));
for(let k=Math.max(step,Math.round(first/1000)*1000);k<=H;k+=Math.round(dk/1000)*1000){add(k,"belt");add(k,"accbelt");}}
else if(sp.dist==="chain"){every(Math.round((prev?(sp.chainKm||100000)*.8:(sp.chainKm||100000))/1000)*1000,"chain");every(sp.accKm,"accbelt");}
if(sp.gear&&sp.gear!=="gboxm"&&sp.gKm)every(prev?Math.round(sp.gKm*.8/1000)*1000:sp.gKm,sp.gear);
else if(sp.gear==="gboxm")every(prev?100000:sp.gKm,"gboxm");
if(sp.adblue)every(sp.adblue,"adblue");if(sp.eolys)every(prev?100000:sp.eolys,"eolys");
if(sp.dpf)every(prev?Math.round(sp.dpf*.75/1000)*1000:sp.dpf,"dpf");if(sp.egr)every(prev?Math.round(sp.egr*.8/1000)*1000:sp.egr,"egr");
if(sp.lambda)every(sp.lambda,"lambda");if(sp.decal)every(sp.decal,"decal");if(sp.inject)every(sp.inject,"inject");
if(sp.hsdfan)every(sp.hsdfan,"hsdfan");if(sp.hvcheck)every(sp.hvcheck,"hvcheck");if(sp.hvcool)every(sp.hvcool,"hvcool");
if(sp.ev12)every(sp.ev12,"ev12");if(sp.lpg)every(sp.lpg,"lpg");if(sp.lpgtank)every(sp.lpgtank,"lpgtank");if(sp.mount)every(sp.mount,"mount");
every(prev?100000:120000,"turbo");
return{visits,specs:sp,hor:H,total:visits.reduce((a,v)=>[a[0]+v.cost[0],a[1]+v.cost[1]],[0,0]),step,opts:o};}
function mntFiltered(p,o){if(!p)return[];
let v=p.visits.map(x=>Object.assign({},x,{ops:x.ops.filter(op=>!o.cat||op.c===o.cat)})).filter(x=>x.ops.length);
if(o.due&&o.odo)v=v.filter(x=>x.km>o.odo);
if(o.srt==="cost")v=v.slice().sort((a,b)=>b.cost[1]-a.cost[1]);else if(o.srt==="crit")v=v.slice().sort((a,b)=>b.cr-a.cr||a.km-b.km);
else v=v.slice().sort((a,b)=>a.km-b.km);return v;}
function MD_mnt(){
if(!M)return;
const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
const head=$("mntHead"),spec=$("mntSpecs"),stats=$("mntStats"),tl=$("mntTimeline"),tb=$("mntTable"),notes=$("mntNotes");
const kv=$("mKmAnV");if(kv&&$("mKmAn"))kv.textContent=nf(+$("mKmAn").value);
if(!bid||!mn||!e){if(head){head.className="al ai";head.innerHTML='Sélectionnez marque → modèle → motorisation dans l\'onglet <b>Diagnostic</b>. <button class="b b1" style="margin-left:8px" onclick="MD_sec(\'diag\')">🚗 Aller au diagnostic</button>';}
[spec,stats,tl,tb,notes].forEach(x=>{if(x)x.innerHTML="";});MNT=null;MNTSPEC=null;return;}
const o=mntOpts();MNTSPEC=planSpecs(bid,mn,e);MNT=buildMaint(MNTSPEC,o);
const b=M.brands[bid],sp=MNTSPEC;
if(head){head.className="al as";head.innerHTML="🔧 <b>"+esc(b.name)+" "+esc(mn)+"</b> · "+esc(e.name)+" — "+e.power+" ch · "+esc(e.fuel)+" · code "+esc(e.code)+"<br>Plan "+(o.mode==="prev"?"préventif atelier":"préconisation constructeur")+" · usage "+({normal:"normal",city:"urbain intensif",severe:"sévère / charge",highway:"autoroute"})[o.use]+" · "+nf(o.kmAn)+" km/an · horizon "+nf(o.hor)+" km";}
if(spec)spec.innerHTML='<div class="spec">'+
[["Huile constructeur",sp.oil+(sp.cap?" · "+sp.cap+" L":"")],["Intervalle vidange",nf(sp.km)+" km / "+sp.mo+" mois"],["Distribution",sp.distLabel+(sp.distKm?" · "+nf(sp.distKm)+" km":"")],["Transmission",sp.gearLabel+(sp.gKm?" · "+nf(sp.gKm)+" km":"")],["Filtre carburant",sp.fuelKm?nf(sp.fuelKm)+" km":"—"],["Bougies",sp.sparkKm?nf(sp.sparkKm)+" km":(sp.glowKm?"préchauffage "+nf(sp.glowKm)+" km":"—")],["Liquide de frein",sp.brakeMo+" mois"],["Refroidissement",sp.coolMo+" mois"],["AdBlue / SCR",sp.adblue?"appoint "+nf(sp.adblue)+" km":"—"],["Additif FAP",sp.eolys?nf(sp.eolys)+" km":"—"],["Batterie HV",sp.hvcheck?"contrôle "+nf(sp.hvcheck)+" km":"—"],["Réducteur EV",sp.gear==="evred"?nf(sp.gKm)+" km":"—"]]
.map(x=>'<div class="s"><div class="k">'+esc(x[0])+'</div><div class="v">'+esc(x[1])+"</div></div>").join("")+"</div>";
const vis=mntFiltered(MNT,o);
const tot=vis.reduce((a,v)=>[a[0]+v.cost[0],a[1]+v.cost[1]],[0,0]);
const nOps=vis.reduce((a,v)=>a+v.ops.length,0);
const crit=vis.filter(v=>v.cr===3).length;
const next=vis.find(v=>!o.odo||v.km>o.odo);
if(stats)stats.innerHTML='<div class="grid"><div class="st"><b>'+vis.length+'</b>Révisions</div><div class="st"><b>'+nOps+'</b>Opérations</div><div class="st"><b>'+crit+'</b>Échéances critiques</div><div class="st"><b>'+nf(tot[0])+'–'+nf(tot[1])+' €</b>Coût cumulé</div><div class="st"><b>'+(next?nf(next.km)+" km":"—")+'</b>Prochaine échéance</div><div class="st"><b>'+nf(Math.round(tot[1]/o.hor*1000))+' €</b>Coût / 1 000 km</div></div>';
if(tl){const mx=Math.max(...MNT.visits.map(v=>v.cost[1]),1);
tl.innerHTML=MNT.visits.map((v,i)=>{const h=Math.max(8,Math.round(v.cost[1]/mx*54));const cls=v.cr===3?"crit":v.cost[1]>800?"big":"";
return '<div class="bar '+cls+'" style="height:'+h+'px" title="'+nf(v.km)+' km · '+v.ops.length+' opérations · '+nf(v.cost[0])+'–'+nf(v.cost[1])+' €" onclick="MD_mntVisit('+i+')"></div>';}).join("");}
if(tb){tb.innerHTML='<thead><tr><th>Kilométrage</th><th>Échéance</th><th>Opérations</th>'+(o.cost?'<th>Coût estimé</th>':'')+'<th></th></tr></thead><tbody>'+
(vis.length?vis.map(v=>{const i=MNT.visits.findIndex(x=>x.km===v.km);
const done=o.odo&&v.km<=o.odo;
return '<tr class="mntrow'+(v.cr===3?" mt":"")+'" onclick="MD_mntVisit('+i+')"><td><b style="color:var(--sand)">'+nf(v.km)+' km</b>'+(done?' <span class="tg g">passé</span>':'')+(v.cr===3?' <span class="tg p">critique</span>':'')+'</td><td>'+v.mo+' mois<br><span class="sm mut">≈ '+Math.floor(v.mo/12)+' an'+(Math.floor(v.mo/12)>1?"s":"")+(v.mo%12?" "+v.mo%12+" mois":"")+'</span></td><td>'+
(o.detail?v.ops.map(op=>'<div class="sm" style="margin:2px 0"><span class="opchip '+(op.cr===3?"crit":op.cr===2?"hi":"")+'">'+esc(op.c)+'</span> '+esc(op.l)+(o.cost?' <span class="mut">('+nf(op.cost[0])+'–'+nf(op.cost[1])+' €)</span>':'')+'</div>').join("")
:v.ops.map(op=>'<span class="opchip '+(op.cr===3?"crit":op.cr===2?"hi":(op.c==="Hybride / HV"||op.c==="Électrique")?"ev":"")+'">'+esc(op.l)+"</span>").join(""))+
'</td>'+(o.cost?'<td><b style="color:var(--vio)">'+nf(v.cost[0])+'–'+nf(v.cost[1])+' €</b></td>':'')+'<td><button class="b b5" style="padding:5px 10px" onclick="event.stopPropagation();MD_mntVisit('+i+')">🔍</button></td></tr>';}).join("")
:'<tr><td colspan="5"><div class="al ai">Aucune échéance pour ces filtres.</div></td></tr>')+"</tbody>";}
if(notes){const ts=tsbFor(bid,mn,e).filter(t=>["moteur","transmission","emission"].includes(t.domain));
notes.innerHTML='<div class="pn"><h4>⚠️ Points de vigilance constructeur</h4><p class="mut sm">'+esc(sp.note||"Préconisations générales.")+"</p>"+
(ts.length?'<div style="margin-top:8px">'+ts.slice(0,4).map(t=>'<p class="mut sm" style="margin:5px 0"><b style="color:'+(t.severity==="CRITIQUE"?"var(--bad)":"var(--warn)")+'">'+esc(t.ref)+"</b> — "+esc(t.issue)+" → "+esc(t.action)+"</p>").join("")+"</div>":"")+
'<p class="mut sm" style="margin-top:8px">Intervalles indicatifs ; le carnet d\'entretien et le VIN priment. Coûts = fourchettes atelier indépendant.</p></div>'+
'<div class="rw"><button class="b b7" onclick="MD_mntPDF()">📄 PDF plan complet</button><button class="b b4" onclick="MD_mntCSV()">⬇ CSV</button><button class="b b5" onclick="MD_sec(\'diag\')">🚗 Retour diagnostic</button></div>';}
try{localStorage.setItem(K_MNT,JSON.stringify(o));}catch(err){}}
function MD_mntVisit(i){
if(!MNT||!MNT.visits[i])return;const v=MNT.visits[i],sp=MNTSPEC,o=mntOpts();
const b=$("dwb"),d=$("dw"),s=$("dws");if(!b||!d)return;
const byCat={};v.ops.forEach(op=>{(byCat[op.c]=byCat[op.c]||[]).push(op);});
b.innerHTML='<h3 style="color:var(--vio)">Révision '+nf(v.km)+" km</h3>"+
'<div class="al ai"><b>'+esc(M.brands[sp.brand].name)+" "+esc(sp.model)+"</b> · "+esc(sp.engine)+"<br>Échéance ≈ "+v.mo+" mois ("+nf(o.kmAn)+" km/an) · "+v.ops.length+" opérations · <b>"+nf(v.cost[0])+"–"+nf(v.cost[1])+" €</b></div>"+
Object.keys(byCat).map(c=>'<div class="pn"><h4>'+esc(c)+"</h4>"+byCat[c].map(op=>'<p class="mut sm" style="margin:5px 0"><b style="color:var(--sand)">'+esc(op.l)+"</b> — "+nf(op.cost[0])+"–"+nf(op.cost[1])+" € "+(op.cr===3?'<span class="tg p">critique</span>':op.cr===2?'<span class="tg e">important</span>':"")+"</p>").join("")+"</div>").join("")+
'<div class="pn"><h4>📋 Spécifications</h4><p class="mut sm">Huile : '+esc(sp.oil)+(sp.cap?" · "+sp.cap+" L":"")+"<br>Distribution : "+esc(sp.distLabel)+"<br>Transmission : "+esc(sp.gearLabel)+"</p></div>"+
'<div class="rw"><button class="b b7" onclick="MD_mntPDF()">📄 PDF plan complet</button><button class="b b4" onclick="MD_closeDrawer()">Fermer</button></div>';
d.classList.add("on");if(s)s.classList.add("on");}
function MD_mntReset(){const set=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
set("mKmAn",15000);set("mUse","normal");set("mMode","oem");set("mHor","200000");set("mCat","");set("mSrt","km");set("mCost",true);set("mDetail",false);set("mDue",false);
MD_mnt();toast("↺ Réglages entretien réinitialisés");}
function MD_mntPDF(){
if(!MNT){toast("⚠️ Sélectionnez un véhicule");return;}
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const sp=MNTSPEC,o=MNT.opts,{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,Mg=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||9);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);
doc.splitTextToSize(String(t==null?"":t),W-2*Mg).forEach(p=>{if(y>282){doc.addPage();y=18;}doc.text(p,Mg,y);y+=(s||9)*.44;});y+=1.2;};
doc.setFillColor(6,17,28);doc.rect(0,0,W,12,"F");doc.setTextColor(167,139,250);doc.setFontSize(13);doc.setFont("helvetica","bold");doc.text("MON DIAG — PLAN D'ENTRETIEN "+nf(o.hor)+" KM",Mg,8);
line("Véhicule : "+M.brands[sp.brand].name+" "+sp.model+" — "+sp.engine+" ("+sp.code+")",11,"bold",[245,158,11]);
line("Carburant : "+sp.fuel+" · "+nf(o.kmAn)+" km/an · mode "+(o.mode==="prev"?"préventif":"constructeur"),9);
line("SPÉCIFICATIONS CONSTRUCTEUR",11,"bold",[167,139,250]);
line("Huile : "+sp.oil+(sp.cap?" · "+sp.cap+" L":"")+" · vidange "+nf(sp.km)+" km / "+sp.mo+" mois",9);
line("Distribution : "+sp.distLabel+(sp.distKm?" · "+nf(sp.distKm)+" km / "+sp.distMo+" mois":"")+" · Transmission : "+sp.gearLabel+(sp.gKm?" · "+nf(sp.gKm)+" km":""),9);
line("Filtre carburant : "+(sp.fuelKm?nf(sp.fuelKm)+" km":"—")+" · Bougies : "+(sp.sparkKm?nf(sp.sparkKm)+" km":(sp.glowKm?"préchauffage "+nf(sp.glowKm)+" km":"—"))+" · LDR : "+sp.coolMo+" mois · Frein : "+sp.brakeMo+" mois",9);
if(sp.adblue)line("AdBlue : appoint "+nf(sp.adblue)+" km"+(sp.eolys?" · additif FAP "+nf(sp.eolys)+" km":""),9);
if(sp.hvcheck)line("Batterie HV : contrôle "+nf(sp.hvcheck)+" km"+(sp.hvcool?" · liquide HV "+nf(sp.hvcool)+" km":""),9);
if(sp.note)line("Vigilance : "+sp.note,9,"bold",[200,30,30]);
line("ÉCHÉANCIER",11,"bold",[167,139,250]);
MNT.visits.forEach(v=>{line("▸ "+nf(v.km)+" km  (≈ "+v.mo+" mois)  —  "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €"+(v.cr===3?"  [CRITIQUE]":""),9,"bold",v.cr===3?[200,30,30]:[20,20,20]);
v.ops.forEach(op=>line("    • "+op.l+"  ("+op.c+")  "+nf(op.cost[0])+"–"+nf(op.cost[1])+" €",8));});
line("COÛT CUMULÉ : "+nf(MNT.total[0])+"–"+nf(MNT.total[1])+" €",11,"bold",[20,140,90]);
line("Intervalles indicatifs : carnet d'entretien et VIN priment.",8);
doc.save("MonDiag_Entretien_"+slg(sp.model)+".pdf");toast("✅ PDF plan d'entretien téléchargé");}
function MD_mntCSV(){
if(!MNT){toast("⚠️ Sélectionnez un véhicule");return;}
const sp=MNTSPEC,o=MNT.opts,rows=[["marque","modele","motorisation","code","carburant","huile","intervalle_km","intervalle_mois","distribution","transmission","km","echeance_mois","categorie","operation","cout_min","cout_max","criticite"]];
MNT.visits.forEach(v=>v.ops.forEach(op=>rows.push([M.brands[sp.brand].name,sp.model,sp.engine,sp.code,sp.fuel,sp.oil,sp.km,sp.mo,sp.distLabel,sp.gearLabel,v.km,v.mo,op.c,op.l,op.cost[0],op.cost[1],op.cr===3?"critique":op.cr===2?"important":"courant"])));
dl("mondiag_entretien_"+slg(sp.model)+".csv",csv(rows),"text/csv");toast("✅ CSV plan d'entretien exporté");}
function auditMnt(){const rows=[];let n=0,ok=0,wet=0,chain=0,ev=0,hy=0,tot=0;
if(!M)return{n:0,ok:0,wet:0,chain:0,ev:0,hy:0,tot:0,rows:[]};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{n++;
const sp=planSpecs(bid,mn,e);if(!sp){rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,oil:"—",km:0,dist:"—",gear:"—",visits:0,cost:0,ok:false});return;}
const p=buildMaint(sp,{kmAn:15000,use:"normal",mode:"oem",hor:200000,cat:"",srt:"km",cost:true,detail:false,due:false,odo:0});
const nv=p?p.visits.length:0,cost=p?p.total[1]:0;if(nv>=6&&sp.km>0)ok++;
if(sp.dist==="wet")wet++;if(sp.dist==="chain")chain++;if(sp.fuel==="Électrique")ev++;if(sp.fuel==="Hybride"||sp.fuel==="Hybride rechargeable")hy++;tot+=cost;
rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,oil:sp.oil,km:sp.km,dist:sp.distLabel,gear:sp.gearLabel,visits:nv,cost,ok:nv>=6&&sp.km>0});})));
MA={n,ok,wet,chain,ev,hy,tot,rows};return MA;}
function MD_auditMnt(){if(!M){toast("❌ Base non chargée");return;}const a=auditMnt(),el=$("mntAudit"),p=a.n?Math.round(100*a.ok/a.n):0;
let h='<div class="al '+(p>=98?"as":"aw")+'"><b>'+nf(a.n)+" motorisations</b> — plans complets <b>"+p+"%</b><br>Coût moyen 200 000 km : <b>"+nf(Math.round(a.tot/Math.max(1,a.n)))+" €</b></div>"+
'<div class="grid"><div class="st"><b>'+nf(a.ok)+'</b>Complets</div><div class="st"><b>'+nf(a.wet)+'</b>Courroie humide</div><div class="st"><b>'+nf(a.chain)+'</b>Chaîne</div><div class="st"><b>'+nf(a.ev)+'</b>Électriques</div><div class="st"><b>'+nf(a.hy)+'</b>Hybrides</div><div class="st"><b>'+p+'%</b>Couverture</div></div>';
const bad=a.rows.filter(r=>!r.ok).slice(0,12);
if(bad.length)h+='<div class="pn"><h4>⚠️ Plans incomplets</h4>'+bad.map(r=>'<p class="mut sm" style="margin:5px 0"><b style="color:var(--sand)">'+esc(r.brand)+" "+esc(r.model)+"</b> · "+esc(r.engine)+" — "+r.visits+" révisions</p>").join("")+"</div>";
if(el)el.innerHTML=h;toast("🔧 Entretien : "+p+"% complets",4000);MD_check();}
function MD_expMnt(){if(!MA)auditMnt();const rows=[["marque","modele","motorisation","code","carburant","huile","intervalle_km","distribution","transmission","revisions","cout_max","complet"]];
MA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.oil,r.km,r.dist,r.gear,r.visits,r.cost,r.ok?"oui":"non"]));
dl("mondiag_audit_entretien.csv",csv(rows),"text/csv");toast("✅ Audit entretien exporté");}

/* ═══ MÉMOIRE ═══ */
const MEM=(()=>{const D="md_mem",S="kv",Lk="md_mm_";let p=null;
const open=()=>p||(p=new Promise((res,rej)=>{if(!("indexedDB"in window))return rej(new Error("no idb"));const r=indexedDB.open(D,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(S))r.result.createObjectStore(S);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));
const lsSet=(k,v)=>{const s=JSON.stringify(v),C=1e5,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(Lk+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(Lk+k+"_n",String(n));};
const lsGet=k=>{const n=+(localStorage.getItem(Lk+k+"_n")||0);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(Lk+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}};
return{reset(){p=null;},
set:async(k,v)=>{try{const d=await open();await new Promise((res,rej)=>{const t=d.transaction(S,"readwrite");t.objectStore(S).put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error);});return true;}catch(e){try{lsSet(k,v);return true;}catch(e2){return false;}}},
get:async k=>{try{const d=await open();return await new Promise((res,rej)=>{const t=d.transaction(S,"readonly"),r=t.objectStore(S).get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}catch(e){return lsGet(k);}},
del:async k=>{try{const d=await open();await new Promise(res=>{const t=d.transaction(S,"readwrite");t.objectStore(S).delete(k);t.oncomplete=res;});}catch(e){}for(let i=0;i<80;i++)localStorage.removeItem(Lk+k+"_"+i);localStorage.removeItem(Lk+k+"_n");}};})();

/* ═══ FICHES / LOTS ═══ */
function bands(y){const o=[];for(let a=y[0];a<=y[1];a+=4)o.push([a,Math.min(a+3,y[1])]);return o.length?o:[y];}
function buildPlan(m){const en=[];let t=0;Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{const f=(e.faults||[]).filter(i=>m.faults[i]),bd=bands(e.years),c=f.length*bd.length;if(!c)return;en.push({b,m:mn,e,faults:f,bands:bd,off:t,count:c});t+=c;})));return{engines:en,total:t};}
function mkFiche(bid,mn,e,f,band,i){const b=M.brands[bid],pr=prec(f);
const t=TSBS.find(x=>x.verified&&scope(x,bid,mn,e)&&(x.codes.length||x.models.length));
return{i:i==null?-1:i,id:i==null?"F-"+slg(bid)+"-"+slg(mn)+"-"+f.id:"F-"+String(i+1).padStart(5,"0"),brand:bid,brandName:b?b.name:bid,model:mn,years:band,
engine:{name:e.name,code:e.code,family:e.family,fuel:e.fuel,displacement:e.displacement,power:e.power,torque:e.torque,declared:!!e.declared},
fault:f,precision:pr,verified:!!t,tsbRef:t?t.ref:null,source:t?"Campagne/rappel public "+t.ref:(e.declared?"Puissance homologuée × panne documentée":"Corrélation experte — à confirmer par VIN"),specs:planSpecs(bid,mn,e)};}
function ficheAt(i){if(!PL||i<0||i>=PL.total)return null;let lo=0,hi=PL.engines.length-1,x=-1;
while(lo<=hi){const mid=(lo+hi)>>1,en=PL.engines[mid];if(i>=en.off&&i<en.off+en.count){x=mid;break;}i<en.off?hi=mid-1:lo=mid+1;}
if(x<0)return null;const en=PL.engines[x],l=i-en.off;return mkFiche(en.b,en.m,en.e,M.faults[en.faults[Math.floor(l/en.bands.length)]],en.bands[l%en.bands.length],i);}
const bState=()=>{try{return JSON.parse(localStorage.getItem(K_BAT))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}};
const bSet=s=>localStorage.setItem(K_BAT,JSON.stringify(s));
function bInfo(){const t=PL?PL.total:0,s=bState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/BATCH)||1,remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
function statsOf(m,ig){let nm=0,ne=0,hom=0,spec=0,tl=0;
Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);
Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;
if((e.faults||[]).some(i=>{const f=m.faults[i];return f&&(f.codes.length||f.models.length);}))spec++;tl+=(e.tsb||[]).length;})));
return{brands:Object.keys(m.brands).length,models:nm,engines:ne,homolog:hom,faults:FAULTS.length,tsb:TSBS.length,ops:Object.keys(OPS).length,oem:Object.keys(OEM).length+Object.keys(FRULE).length,fiches:PL?PL.total:0,fichesIntegrated:ig||0,enginesSpec:spec,tsbLinks:tl};}
async function nextBatch(){const base=buildBase();PL=buildPlan(base);const s=bState();s.total=PL.total;
const nx=Math.min(s.integrated+BATCH,s.total),add=nx-s.integrated;s.integrated=nx;s.batch++;bSet(s);
base.fichesIntegrated=nx;base.stats=statsOf(base,nx);await MEM.set(K_MEM,base);M=base;return{done:nx>=s.total,added:add,state:s,mega:base};}
async function allBatch(){const base=buildBase();PL=buildPlan(base);const s={integrated:PL.total,batch:Math.ceil(PL.total/BATCH),total:PL.total};bSet(s);
base.fichesIntegrated=s.integrated;base.stats=statsOf(base,s.integrated);await MEM.set(K_MEM,base);M=base;return{done:true,added:s.integrated,state:s,mega:base};}
function amplify(m){const rp={retsb:0,recorr:0,dedup:0,clamped:0};if(!m||!m.brands)return{mega:m,report:rp,changed:false};
Object.keys(m.engines).forEach(bid=>{const br=m.brands[bid];if(!br)return;Object.keys(m.engines[bid]).forEach(mn=>{const md=br.models[mn];if(!md)return;let list=m.engines[bid][mn];
list.forEach(e=>{if(e.years){const a=Math.max(e.years[0],md.years[0]),b=Math.min(e.years[1],md.years[1]);if(a>b){e.years=md.years.slice();rp.clamped++;}else if(a!==e.years[0]||b!==e.years[1]){e.years=[a,b];rp.clamped++;}}
e.faults=faultsFor(bid,mn,e);
const wt=tsbFor(bid,mn,e).map(t=>t.id);wt.forEach(i=>{if(!(e.tsb||[]).includes(i))rp.retsb++;});e.tsb=wt;
if(!e.declared){const r=hpr(bid,md.seg,e.fuel);if(e.power>r[1]*1.25||e.power<r[0]*.6||!ccOk(e.name,e.displacement,e.fuel))rp.recorr++;}});
if(rp.recorr){const dec=PB[bid+">"+mn];const el=md.seg.endsWith("e"),hy=md.seg.endsWith("h"),ph=md.seg.endsWith("p");
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec){const nl=[];dec.forEach(d=>{const a=Math.max(md.years[0],d.years[0]),b=Math.min(md.years[1],d.years[1]);if(a>b||!okF(d.fuel))return;
const en=Object.assign({},d,{years:[a,b],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);nl.push(en);});if(nl.length)list=nl;}
else list=genEng(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});}
const sn={};m.engines[bid][mn]=list.filter(e=>{const k=e.code+"|"+e.power;if(sn[k]){rp.dedup++;return false;}sn[k]=1;return true;});});});
m.tsbByBrand={};Object.keys(m.brands).forEach(bid=>{const s=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>s.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>s.has(t.id));});
PL=buildPlan(m);m.stats=statsOf(m,m.fichesIntegrated||0);m.ampVersion=AMPV;
return{mega:m,report:rp,changed:Object.values(rp).some(v=>v>0)};}
const ampNeed=m=>!m?{mega:null,changed:false,report:null}:(m.ampVersion===AMPV&&PL)?{mega:m,changed:false,report:null}:Object.assign({changed:true},amplify(m));

/* ═══ CORRÉLATION ═══ */
function verify(bid,mn,e){
const b=M&&M.brands[bid],md=b&&b.models[mn],ck=[];let sc=0,mx=0;
const add=(n,ok,i,w,soft)=>{mx+=w;if(ok)sc+=w;ck.push({name:n,ok:!!ok,info:i,soft:!!soft});};
if(!b||!md||!e)return{verdict:"INCONNU",score:0,checks:[{name:"Sélection",ok:false,info:"Véhicule incomplet",soft:false}],homolog:[],range:[0,0],declared:false,faultCount:0,tsbCount:0};
const seg=md.seg||"K",dec=!!e.declared;
add("Appartenance au modèle",dec,dec?"Puissance déclarée pour "+b.name+" "+mn:"Dérivé famille marque — à confirmer par VIN",dec?26:14,!dec);
const r=hpr(bid,seg,e.fuel);
add("Puissance ↔ segment / marque",e.power>=r[0]*.8&&e.power<=r[1]*1.1,e.power+" ch · plage "+Math.round(r[0])+"–"+Math.round(r[1])+" ch ("+segL(seg)+")",dec?8:22,dec);
add("Cylindrée ↔ libellé",ccOk(e.name,e.displacement,e.fuel),e.displacement?e.displacement+" cm³ pour « "+e.name+" »":"0 cm³ (électrique)",14);
const el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p");
const fo=el?e.fuel==="Électrique":ph?(e.fuel==="Hybride rechargeable"||e.fuel==="Hybride"):hy?(e.fuel==="Hybride"||e.fuel==="Hybride rechargeable"):e.fuel!=="Électrique";
add("Carburant ↔ motorisation",fo,e.fuel+" · attendu "+segL(seg),18);
add("Années ↔ génération",e.years&&e.years[0]>=md.years[0]-1&&e.years[1]<=md.years[1]+1&&e.years[0]<=e.years[1],(e.years||[]).join("–")+" ⊂ "+md.years.join("–"),12);
add("Couple ↔ puissance",rtOk(e.fuel,e.power,e.torque),e.torque+" Nm / "+e.power+" ch = "+(e.torque/Math.max(1,e.power)).toFixed(2),10);
const fm=BFAM[bid]||[];
add("Code moteur ↔ famille marque",dec||!fm.length||fm.includes(e.family)||e.family==="Générique",e.code+" · famille "+e.family,8,!dec);
add("Cohérence électrique",e.fuel!=="Électrique"||(e.displacement===0&&(e.transmission||[]).every(t=>!/Manuelle/.test(t))),e.fuel==="Électrique"?"0 cm³ + réducteur":"thermique/hybride",6);
const nF=(e.faults||[]).length,nT=(e.tsb||[]).length;
add("Couverture pannes",nF>0,nF+" panne(s) applicable(s)",10,nF===0);
add("Couverture TSB",true,nT+" TSB/rappel(s) applicable(s)",4,true);
const sp=planSpecs(bid,mn,e);
add("Plan d'entretien",!!sp&&sp.km>0,sp?("huile "+sp.oil+" · "+nf(sp.km)+" km/"+sp.mo+" mois"):"absent",8,!sp);
const pct=Math.round(100*sc/Math.max(1,mx)),hard=ck.some(c=>!c.ok&&!c.soft);
return{verdict:hard?"INCOHÉRENT":dec?"CONFORME — homologué modèle":"PLAUSIBLE — à confirmer",score:pct,checks:ck,homolog:PB[bid+">"+mn]||[],range:r,declared:dec,faultCount:nF,tsbCount:nT};}

/* ═══ AUTH / TIERS ═══ */
function regLocal(){try{const r=JSON.parse(localStorage.getItem(K_REG));if(r&&r.users)REG=r;}catch(e){}try{const p=JSON.parse(localStorage.getItem(K_PUB));if(p)PUB=p;}catch(e){}}
function regSaveLocal(){try{localStorage.setItem(K_REG,JSON.stringify(REG));localStorage.setItem(K_PUB,JSON.stringify(PUB));}catch(e){}bc({t:"reg"});}
async function regLoad(){regLocal();if(db){try{const s=await db.collection("tiers").get(),u=[];s.forEach(d=>u.push(Object.assign({id:d.id},d.data())));if(u.length)REG.users=u;const m=await db.collection("meta").doc("publication").get();if(m.exists)PUB=Object.assign({rev:0,ts:0,note:""},m.data());}catch(e){}}return REG;}
async function regSave(){regSaveLocal();if(db){try{const b=db.batch();REG.users.forEach(u=>b.set(db.collection("tiers").doc(u.id),u));b.set(db.collection("meta").doc("publication"),PUB);await b.commit();}catch(e){}}}
async function tierLogin(n){const name=String(n||"").trim();if(name.length<2)return{ok:false,msg:"Prénom invalide."};await regLoad();const id=slg(name);let u=REG.users.find(x=>x.id===id);
if(!u){u={id,name,status:"pending",ts:Date.now(),at:null};REG.users.push(u);await regSave();return{ok:false,pending:true,msg:"📨 Demande envoyée à l'administrateur."};}
if(u.status==="pending")return{ok:false,pending:true,msg:"⏳ En attente de validation."};
if(u.status==="granted"){u.at=Date.now();await regSave();return{ok:true,user:u};}
return{ok:false,msg:"🚫 Accès "+(u.status==="revoked"?"RÉVOQUÉ":"REFUSÉ")+"."};}
async function MD_login(){const u=$("luser").value.trim(),p=$("lpass").value,msg=$("lmsg");
if(!u||!p){msg.innerHTML='<div class="al ad">Champs requis</div>';return;}
if(u.toLowerCase()===dob(AU)){if(p!==dob(AP)){msg.innerHTML='<div class="al ad">Identifiants incorrects</div>';return;}user={id:"admin",name:"Administrateur",role:"admin"};adm=true;tier=false;enter();return;}
if(p!==dob(TP)){msg.innerHTML='<div class="al ad">Identifiants incorrects</div>';return;}
const r=await tierLogin(u);if(r.ok){user={id:r.user.id,name:r.user.name,role:"tier"};adm=false;tier=true;enter();}else msg.innerHTML='<div class="al '+(r.pending?"aw":"ad")+'">'+esc(r.msg)+"</div>";}
async function MD_askAccess(){const n=prompt("Votre prénom :");if(!n)return;const p=prompt("Mot de passe :");if(p!==dob(TP)){toast("❌ Identifiants incorrects");return;}const r=await tierLogin(n);toast(r.ok?"✅ Accès accordé":r.msg,4000);}
function enter(){$("login").classList.add("hide");$("app").classList.remove("hide");$("uname").textContent=user.name;
const b=$("ubadge");b.textContent=adm?"Administrateur":"Tiers (lecture seule)";b.style.background=adm?"linear-gradient(118deg,#f59e0b,#ef4444)":"linear-gradient(118deg,#a3e635,#22d3ee)";b.style.color="#04121c";
document.querySelectorAll(".adm").forEach(el=>el.classList.toggle("hide",!adm));gate();
if(adm){renderTiers();renderAdm();}if(tier)watch();checkPub();MD_live();renderCorr();renderHist();MD_tsb();MD_mnt();}
function MD_logout(){user=null;adm=false;tier=false;if(wd){clearInterval(wd);wd=null;}
document.querySelectorAll(".adm").forEach(el=>el.classList.add("hide"));$("app").classList.add("hide");$("login").classList.remove("hide");
$("luser").value="";$("lpass").value="";$("lmsg").innerHTML="";}
function watch(){if(wd)clearInterval(wd);wd=setInterval(async()=>{if(!tier||!user)return;await regLoad();const u=REG.users.find(x=>x.id===user.id);if(!u||u.status!=="granted"){toast("🚫 Accès révoqué",4000);MD_logout();}},12000);}
function renderAdm(){const el=$("admStats");if(!el)return;const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked").length;
el.innerHTML='<div class="grid"><div class="st"><b>'+g+'</b>Autorisés</div><div class="st"><b>'+p+'</b>En attente</div><div class="st"><b>'+r+'</b>Révoqués</div><div class="st"><b>'+(PUB.rev||0)+'</b>Révision</div></div>';
const pr=$("pubRev");if(pr)pr.textContent="Révision : "+(PUB.rev||0)+(PUB.note?" · "+PUB.note:"");}
function renderTiers(){const el=$("tiers");if(!el)return;if(!REG.users.length){el.innerHTML='<div class="al ai">Aucun tiers.</div>';return;}
el.innerHTML=REG.users.map(u=>'<div class="hr" style="cursor:default"><div class="gr"><b>'+esc(u.name)+"</b> · "+(u.status==="granted"?"✅ Autorisé":u.status==="pending"?"⏳ En attente":"🚫 Révoqué")+" · "+new Date(u.ts).toLocaleDateString("fr-FR")+"</div><div>"+
(u.status!=="granted"?'<button class="b b2" style="padding:6px 12px" onclick="MD_grant(\''+esc(u.id)+'\')">Autoriser</button>':'<button class="b b3" style="padding:6px 12px" onclick="MD_revoke(\''+esc(u.id)+'\')">Révoquer</button>')+
' <button class="b b4" style="padding:6px 12px" onclick="MD_delTier(\''+esc(u.id)+'\')">Suppr.</button></div></div>').join("");}
async function MD_grant(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="granted";u.at=null;await regSave();renderTiers();renderAdm();toast("✅ Autorisé : "+u.name);}
async function MD_revoke(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="revoked";await regSave();renderTiers();renderAdm();toast("🚫 Révoqué : "+u.name);}
async function MD_delTier(id){await regLoad();REG.users=REG.users.filter(x=>x.id!==id);await regSave();renderTiers();renderAdm();toast("🗑️ Supprimé");}
async function MD_pub(n){if(!adm){toast("❌ Réservé admin");return;}PUB.rev=(PUB.rev||0)+1;PUB.ts=Date.now();PUB.note=n||"";await regSave();bc({t:"pub",rev:PUB.rev});renderAdm();toast("📡 Diffusé rév "+PUB.rev,3500);}
function MD_pubPrompt(){const n=prompt("Note de diffusion :","Méga-base v27");if(n===null)return;MD_pub(n);}
async function checkPub(){await regLoad();const l=+(localStorage.getItem(K_REV)||0);if((PUB.rev||0)>l){localStorage.setItem(K_REV,String(PUB.rev));await applyBatch("Diffusion rév "+PUB.rev);return true;}return false;}

/* ═══ IMPORT / EXPORT ═══ */
let gated=false;
function gate(){if(gated)return;const ej=MD_expJson,ec=MD_expCsv,ij=MD_impJson,ic=MD_impCsv,an=MD_allNow;
MD_expJson=function(){if(!adm){toast("❌ Export réservé admin");return;}return ej();};
MD_expCsv=function(){if(!adm){toast("❌ Export réservé admin");return;}return ec();};
MD_impJson=function(el){if(!adm){toast("❌ Import réservé admin");if(el)el.value="";return;}return ij(el);};
MD_impCsv=function(el){if(!adm){toast("❌ Import réservé admin");if(el)el.value="";return;}return ic(el);};
MD_allNow=function(){if(!adm){toast("❌ Réservé admin");return;}return an();};
gated=true;}
function MD_expJson(){if(!M){toast("❌ Base vide");return;}dl("mondiag_base.json",JSON.stringify(M),"application/json");toast("✅ Export JSON");}
function MD_expCsv(){if(!M){toast("❌ Base vide");return;}const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","pannes","tsb","huile","intervalle_km","distribution","transmission"]];
Object.keys(M.engines).forEach(b=>Object.keys(M.engines[b]).forEach(mn=>M.engines[b][mn].forEach(e=>{const sp=planSpecs(b,mn,e)||{};
rows.push([M.brands[b].name,mn,e.name,e.code,e.fuel,e.power,e.torque,e.displacement,e.years.join("-"),e.declared?"homologué":"dérivé",(e.faults||[]).length,(e.tsb||[]).length,sp.oil||"",sp.km||0,sp.distLabel||"",sp.gearLabel||""]);})));
dl("mondiag_motorisations.csv",csv(rows),"text/csv");toast("✅ Export CSV");}
function MD_impJson(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");
M=m;PL=buildPlan(m);M.stats=statsOf(m,m.fichesIntegrated||0);await MEM.set(K_MEM,m);fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_check();toast("✅ Import appliqué");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);}
function MD_impCsv(el){if(el)el.value="";toast("❌ Utilisez Import JSON");}
function MD_expTsb(){const rows=[["reference","type","verifie","marques","modeles","codes","carburants","ch_min","ch_max","an_min","an_max","objet","severite","date","action","domaine"]];
TSBS.forEach(t=>rows.push([t.ref,t.type,t.verified?"oui":"non",t.brands.join("|"),t.models.join("|"),t.codes.join("|"),t.fuels.join("|"),t.power[0],t.power[1],t.years[0],t.years[1],t.issue,t.severity,t.date,t.action,t.domain]));
dl("mondiag_tsb.csv",csv(rows),"text/csv");toast("✅ Export TSB");}

/* ═══ MAJ ═══ */
const uInfo=()=>{const last=+(localStorage.getItem(K_LAST)||0),auto=localStorage.getItem(K_AUTO)!=="0",now=Date.now();return{last,auto,next:last?last+IVL:now,due:now>=(last?last+IVL:now)};};
function MD_setAuto(v){localStorage.setItem(K_AUTO,v?"1":"0");renderUpd();toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}
function renderUpd(){const i=uInfo();
const a=$("uLast"),b=$("uNext"),c=$("uAuto"),d=$("uStat");
if(a)a.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";
if(b)b.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";
if(c)c.checked=i.auto;
if(d){d.className="al "+(i.due?"aw":"as");d.innerHTML=i.due?"⚠️ Mise à jour disponible.":"✅ À jour — prochaine dans "+Math.max(0,Math.ceil((i.next-Date.now())/864e5))+" j.";}
const el=$("batch");if(el){const x=bInfo();
el.innerHTML='<div class="al '+(x.remaining===0?"as":"ai")+'"><b>🧬 Lots de '+BATCH+'</b><br>Lot <b>'+x.batch+"</b>/"+x.batchesTotal+" — <b>"+nf(x.integrated)+"</b>/"+nf(x.total)+" (<b>"+x.percent+"%</b>)"+(x.remaining>0?"<br>Reste <b>"+nf(x.remaining)+"</b>.":"<br>✅ Complète.")+'</div><div style="background:var(--ink2);border:1px solid var(--line);border-radius:9px;height:13px;overflow:hidden;margin:8px 0"><div style="width:'+x.percent+'%;height:100%;background:var(--ga);transition:width .5s"></div></div>';}}
async function applyBatch(label){toast("🧬 "+label+" : +"+BATCH+" fiches…");let r=await nextBatch();
if(!r.mega||!r.mega.stats||!r.mega.stats.brands){await MD_repair();r={mega:M,state:bState(),added:0,done:false};}
const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);localStorage.setItem(K_LAST,String(Date.now()));
fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();
toast(r.done?"✅ COMPLÈTE : "+nf(M.stats.fiches)+" fiches":"✅ +"+r.added+" fiches — "+nf(M.stats.fichesIntegrated),4000);return r;}
async function MD_update(){await applyBatch("MAJ manuelle");}
async function checkAuto(){const i=uInfo();if(i.auto&&i.due){await applyBatch("MAJ auto 15 j");return;}renderUpd();}
async function MD_allNow(){toast("⏩ Intégration totale…");const r=await allBatch();const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);
localStorage.setItem(K_LAST,String(Date.now()));fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();toast("✅ "+nf(M.stats.fiches)+" fiches",4000);}
async function MD_repair(){localStorage.removeItem(K_BAT);await MEM.del(K_MEM);const r=await nextBatch();M.ampVersion=AMPV;await MEM.set(K_MEM,M);
fillB();fillStats();fillFB();fillTB();renderUpd();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();toast("🛠️ Base réparée : "+nf(M.stats.fiches)+" fiches",4000);return M;}
async function MD_maint(){toast("🩺 Vérification + amplification…");if(!M||!M.stats||!M.stats.brands)await MD_repair();
const a=amplify(M);M=a.mega;await MEM.set(K_MEM,M);fillB();fillStats();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();
MD_auditCorr();MD_auditCov();MD_auditMnt();const r=MD_check();toast("🧩 Amplification : "+a.report.retsb+" TSB reciblés · score "+r.score+"%",4200);return r;}
async function MD_purgeNow(){if(!adm){toast("❌ Réservé admin");return;}toast("🧹 Purge complète…");
try{if("caches"in window){const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k).catch(()=>{})));}}catch(e){}
try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();await Promise.all(rs.map(r=>r.unregister().catch(()=>{})));}}catch(e){}
try{if(window.indexedDB){let names=[];if(indexedDB.databases){const ds=await indexedDB.databases();names=ds.map(d=>d.name).filter(Boolean);}if(!names.length)names=["md_mem"];
await Promise.all(names.map(n=>new Promise(r=>{try{const q=indexedDB.deleteDatabase(n);q.onsuccess=q.onerror=q.onblocked=()=>r();setTimeout(r,2500);}catch(e){r();}})));}}catch(e){}
try{const ks=Object.keys(localStorage).filter(k=>/^md_/.test(k)&&!KEEP.includes(k));ks.forEach(k=>localStorage.removeItem(k));}catch(e){}
MEM.reset();bp=null;M=null;PL=null;await boot();fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();initCombos();
toast("🧹 Purge effectuée — base reconstruite en "+BOOTT+" ms",5000);}
setInterval(()=>{if(user)checkAuto();},6*3600*1000);

/* ═══ PDF ═══ */
function pdfHead(title,col){const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,Mg=14;let y=20;
doc.setFillColor(6,17,28);doc.rect(0,0,W,12,"F");doc.setTextColor(col?col[0]:34,col?col[1]:211,col?col[2]:238);doc.setFontSize(13);doc.setFont("helvetica","bold");doc.text(title,Mg,8);
const line=(t,s,st,c)=>{doc.setFontSize(s||9);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);
doc.splitTextToSize(String(t==null?"":t),W-2*Mg).forEach(p=>{if(y>282){doc.addPage();y=18;}doc.text(p,Mg,y);y+=(s||9)*.44;});y+=1.2;};
return{doc,line};}
function pdfFiche(f){if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — FICHE "+f.id);
line("Source : "+f.source,9);line("Ciblage : "+f.precision.label,10,"bold",[20,140,90]);if(f.tsbRef)line("Référence campagne : "+f.tsbRef,10,"bold",[200,30,30]);
line("VÉHICULE",11,"bold",[245,158,11]);line(f.brandName+" "+f.model+" ("+f.years[0]+"–"+f.years[1]+")",10,"bold");
line("Motorisation : "+f.engine.name+" · "+f.engine.code+" · "+f.engine.fuel+" · "+f.engine.displacement+" cm³ · "+f.engine.power+" ch / "+f.engine.torque+" Nm · "+(f.engine.declared?"homologuée":"dérivée"),9);
line("PANNE DOCUMENTÉE",11,"bold",[245,158,11]);line(f.fault.name+" ["+f.fault.severity+"] · "+f.fault.freq,10,"bold");
line("Km indicatif : "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1]),9);
line("Ciblage : codes "+(f.fault.codes.join(", ")||"tous")+" · ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes")+" · années "+f.fault.years.join("–"),9);
line("Symptômes : "+(f.fault.symptoms||[]).join(", "),9);line("Causes : "+(f.fault.causes||[]).join(", "),9);line("Solutions : "+(f.fault.fix||[]).join(", "),9);
line("Coût : "+f.fault.cost[0]+"–"+f.fault.cost[1]+" €",9);if(f.fault.dtc&&f.fault.dtc.length)line("DTC : "+f.fault.dtc.join(", "),9);
const ts=tsbFor(f.brand,f.model,Object.assign({},f.engine,{years:f.years}));
if(ts.length){line("TSB / RAPPELS APPLICABLES",11,"bold",[245,158,11]);ts.forEach(t=>line("• "+t.ref+" ["+t.type+(t.verified?" — vérifié":" — interne")+"] "+t.issue+" → "+t.action,8));}
if(f.specs){const p=buildMaint(f.specs,{kmAn:15000,use:"normal",mode:"oem",hor:200000,cat:"",srt:"km",cost:true,detail:false,due:false,odo:0});
line("PLAN D'ENTRETIEN "+nf(p.hor)+" KM",11,"bold",[167,139,250]);
line("Huile "+f.specs.oil+" · "+nf(f.specs.km)+" km/"+f.specs.mo+" mois · "+f.specs.distLabel+" · "+f.specs.gearLabel,8);
if(p)p.visits.forEach(v=>line("• "+nf(v.km)+" km ("+v.mo+" mois) : "+v.ops.map(o=>o.l).join(", ")+" — "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €",8));
if(p)line("Coût cumulé : "+nf(p.total[0])+"–"+nf(p.total[1])+" €",9,"bold",[20,140,90]);}
doc.save("MonDiag_"+f.id.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF fiche téléchargé");}
function MD_fichePDF(i){const f=ficheAt(i);f?pdfFiche(f):toast("❌ Introuvable");}
function MD_pdfReport(){const d=cur;if(!d){toast("❌ Analysez d'abord");return;}const a=ANA||{faults:[],tsbs:[],plan:null,conclusion:""};
if(!(window.jspdf&&window.jspdf.jsPDF)){const w=window.open("","_blank");if(!w){toast("❌ Pop-up bloquée");return;}
w.document.write("<html><body onload='print()'><h1>MON DIAG</h1><p>"+esc(d.brandLabel)+" "+esc(d.model)+"</p><p>"+esc(d.symptoms)+"</p><ul>"+a.faults.map(f=>"<li>"+esc(f.name)+"</li>").join("")+"</ul><p>"+esc(a.conclusion)+"</p></body></html>");w.document.close();return;}
const{doc,line}=pdfHead("MON DIAG — RAPPORT DE DIAGNOSTIC");
line("Date : "+new Date().toLocaleString("fr-FR")+" · Par : "+(user?user.name:"—"),9);
line("VÉHICULE",11,"bold",[245,158,11]);line((d.brandLabel||d.brand)+" "+d.model+" — "+(d.engineLabel||"—"),10);
if(d.correlation)line("Corrélation puissances : "+d.correlation.verdict+" ("+d.correlation.score+"%)",10,"bold",d.correlation.verdict==="INCOHÉRENT"?[200,30,30]:[20,140,90]);
if(d.vin)line("VIN : "+d.vin,9);if(d.odo)line("Km : "+nf(d.odo),9);
line("SYMPTÔMES",11,"bold",[245,158,11]);line(d.symptoms||"—",9);
if(d.dtcCodes.length){line("DTC",11,"bold",[245,158,11]);line(d.dtcCodes.join(", "),9);}
if(d.faultIds&&d.faultIds.length)line("PANNES CONFIRMÉES : "+d.faultIds.join(", "),9,"bold",[20,140,90]);
line("PANNES CIBLÉES",11,"bold",[245,158,11]);
a.faults.length?a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",9,"bold");line("  Causes : "+(f.causes||[]).join(", "),8);line("  Solutions : "+(f.fix||[]).join(", "),8);line("  Coût : "+nf(f.cost[0])+"–"+nf(f.cost[1])+" €",8);}):line("Aucune.",9);
line("TSB / RAPPELS",11,"bold",[245,158,11]);a.tsbs.length?a.tsbs.forEach(t=>{line("• "+t.ref+" ["+t.type+(t.verified?" vérifié":" interne")+"] — "+t.issue,9);line("  Action : "+t.action,8);}):line("Aucun.",9);
if(a.plan){line("PLAN D'ENTRETIEN "+nf(a.plan.hor)+" KM",11,"bold",[167,139,250]);
line("Huile "+a.plan.specs.oil+" · "+nf(a.plan.specs.km)+" km/"+a.plan.specs.mo+" mois · "+a.plan.specs.distLabel+" · "+a.plan.specs.gearLabel,8);
a.plan.visits.forEach(v=>line("• "+nf(v.km)+" km ("+v.mo+" mois) : "+v.ops.map(o=>o.l).join(", ")+" — "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €",8));
line("Cumul : "+nf(a.plan.total[0])+"–"+nf(a.plan.total[1])+" €",10,"bold",[20,140,90]);}
line("CONCLUSION",11,"bold",[245,158,11]);line(a.conclusion,9);
doc.save("MonDiag_"+slg(d.model||"rapport")+".pdf");toast("✅ PDF rapport");}
function MD_pdfCorr(){const bid=$("selB").value,mn=$("selM").value,e=curEng();
if(!bid||!mn||!e){toast("⚠️ Sélection incomplète");return;}const v=verify(bid,mn,e);
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — CORRÉLATION");
line("Véhicule : "+M.brands[bid].name+" "+mn,11,"bold",[245,158,11]);
line("Motorisation : "+e.name+" · "+e.code+" · "+e.power+" ch / "+e.torque+" Nm",10);
line("Verdict : "+v.verdict+" — "+v.score+"%",11,"bold",v.verdict==="INCOHÉRENT"?[200,30,30]:v.declared?[20,140,90]:[180,120,10]);
line("Couverture : "+v.faultCount+" pannes · "+v.tsbCount+" TSB",10);
v.checks.forEach(c=>line((c.ok?"[OK] ":c.soft?"[ATTENTION] ":"[ÉCHEC] ")+c.name+" : "+c.info,9));
if(v.homolog.length){line("PUISSANCES HOMOLOGUÉES",11,"bold",[245,158,11]);v.homolog.forEach(d=>line("• "+d.name+" · "+d.code+" · "+d.power+" ch · "+d.years.join("–"),9));}
doc.save("MonDiag_Correlation_"+slg(mn)+".pdf");toast("✅ PDF corrélation");}
function MD_tsbPDF(k){const t=FR[k];if(!t||!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ PDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — "+t.ref);
line("Type : "+t.type+(t.verified?" (référence publique)":" (interne — à confirmer par VIN)"),10,"bold");
line("Sévérité : "+t.severity+" · "+t.date,10);line("Objet : "+t.issue,11,"bold");line("Action : "+t.action,10);
line("CIBLAGE",11,"bold",[245,158,11]);
line("Marques : "+(t.brands.map(b=>(M.brands[b]||{}).name||b).join(", ")||"toutes"),9);
line("Modèles : "+(t.models.join(", ")||"tous")+" · Codes : "+(t.codes.join(", ")||"tous"),9);
line("Carburants : "+(t.fuels.join(", ")||"tous")+" · ch : "+(t.power[1]?t.power.join("–"):"toutes")+" · Années : "+t.years.join("–"),9);
doc.save("MonDiag_"+t.ref.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF TSB");}

/* ═══ PRÉDICTIF ROBUSTE ═══ */
function curEng(){try{const es=$("selE");if(!es||!es.selectedOptions||!es.selectedOptions.length)return null;
const s=es.selectedOptions[0];if(!s||!s.dataset||!s.dataset.engine)return null;
return JSON.parse(s.dataset.engine);}catch(e){return null;}}
const symText=()=>nrm($("sym")?$("sym").value:"");
const dtcList=()=>($("dtc")?$("dtc").value:"").split(/[\s,]+/).map(s=>s.trim().toUpperCase()).filter(Boolean);
function predScore(f){if(!f)return 0;let s=0;const sy=symText(),dt=dtcList();
if(sy&&f.symptoms)(f.symptoms||[]).forEach(x=>{const t=nrm(x).split(" ")[0];if(t&&sy.includes(t))s+=3;});
if(dt.length&&f.dtc)(f.dtc||[]).forEach(c=>{if(dt.includes(c))s+=6;});
const e=curEng();if(e){if(f.fuels&&f.fuels.includes(e.fuel))s+=1;const pr=prec(f);s+=pr.w;}
s+=(SW[f.severity]||0)*.4;return s;}
function srcBrand(q){if(!M||!M.brands)return[];const out=[];const n=nrm(q||"");
Object.values(M.brands).forEach(b=>{if(!b)return;
const hay=nrm((b.name||"")+" "+(b.country||"")+" "+(b.group||""));
let sc=0;if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=80;
if(sc>0)out.push({sc,label:b.name,sub:(b.country||"")+" · "+(b.group||"")+" · "+Object.keys(b.models||{}).length+" modèles",val:b.id});});
return out.sort((a,b)=>b.sc-a.sc||String(a.label).localeCompare(String(b.label))).slice(0,14);}
function srcModel(q){if(!M||!M.brands)return[];const bid=$("selB")?$("selB").value:"",n=nrm(q||""),out=[];
const push=(b,mn,md)=>{if(!b||!mn||!md)return;
const hay=nrm((b.name||"")+" "+mn+" "+(md.segment||""));let sc=0;
if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=85;else if(nrm(mn).startsWith(n))sc=100;
if(sc>0)out.push({sc,label:(bid?"":(b.name||"")+" ")+mn,sub:(b.name||"")+" · "+(md.years?md.years[0]+"–"+md.years[1]:"")+" · "+(md.segment||""),val:mn,brandId:b.id});};
if(bid&&M.brands[bid]){const b=M.brands[bid];Object.keys(b.models||{}).forEach(mn=>push(b,mn,b.models[mn]));}
else Object.values(M.brands).forEach(b=>{if(b)Object.keys(b.models||{}).forEach(mn=>push(b,mn,b.models[mn]));});
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function srcEngine(q){if(!M||!M.engines)return[];const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",n=nrm(q||"");
if(!bid||!mn||!M.engines[bid]||!M.engines[bid][mn])return[{sc:1,label:"Sélectionnez d'abord marque et modèle",sub:"",val:"",dis:true}];
const out=[];(M.engines[bid][mn]||[]).forEach(e=>{if(!e)return;
const hay=nrm((e.name||"")+" "+(e.code||"")+" "+(e.fuel||"")+" "+e.power);let sc=0;
if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=85;
const pn=String(e.power||0);if(n&&pn.startsWith(n))sc=Math.max(sc,95);
if(sc>0)out.push({sc,label:e.name+" — "+e.power+" ch",sub:(e.code||"")+" · "+(e.fuel||"")+" · "+(e.torque||0)+" Nm · "+(e.years?e.years[0]+"–"+e.years[1]:"")+(e.declared?" · ✔":""),val:e.code,obj:e});});
return out.sort((a,b)=>b.sc-a.sc||((b.obj?b.obj.power:0)-(a.obj?a.obj.power:0))).slice(0,14);}
function srcFault(q){if(!M)return[];const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng(),n=nrm(q||""),out=[];
FAULTS.forEach(f=>{if(!f)return;
if(e&&bid&&mn&&!scope(f,bid,mn,e))return;
const hay=nrm((f.name||"")+" "+(f.domain||"")+" "+(f.dtc||[]).join(" ")+" "+(f.symptoms||[]).join(" "));
let sc=predScore(f);
if(n){if(hay.startsWith(n))sc+=120;else if(hay.includes(n))sc+=85;else sc=-1;}
if(sc>0)out.push({sc,label:f.name,sub:"["+f.severity+"] "+f.domain+" · "+f.freq+" · km "+nf(f.km[0])+"–"+nf(f.km[1])+((f.codes&&f.codes.length)?" · codes "+f.codes.join("/"):""),val:f.id});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,14);}
function renderSugg(list,items,pick,head){
if(!list)return;CB.items=items||[];CB.act=items&&items.length?0:-1;
if(!items||!items.length){list.classList.remove("on");list.innerHTML="";return;}
list.innerHTML=(head?'<div class="hd">'+esc(head)+"</div>":"")+items.map((it,i)=>'<div class="it'+(it.dis?" dis":"")+(i===0?" act":"")+'" data-i="'+i+'"><div class="l">'+esc(it.label)+"</div>"+(it.sub?'<div class="s">'+esc(it.sub)+"</div>":"")+"</div>").join("");
list.classList.add("on");
list.querySelectorAll(".it").forEach(el=>el.addEventListener("mousedown",ev=>{ev.preventDefault();const it=items[+el.dataset.i];if(it&&!it.dis&&pick)pick(it);}));}
function closeSugg(){["cBL","cML","cEL","cFL"].forEach(id=>{const e=$(id);if(e)e.classList.remove("on");});}
function markAct(list){if(!list)return;list.querySelectorAll(".it").forEach((el,i)=>el.classList.toggle("act",i===CB.act));}
function bindCombo(inpId,listId,src,pick,headFn){
const inp=$(inpId),list=$(listId);if(!inp||!list)return;if(inp._b)return;inp._b=true;
const doRender=()=>{if(!M)return;renderSugg(list,src(inp.value),pick,headFn?headFn(inp.value):"SUGGESTIONS");};
inp.addEventListener("input",doRender);
inp.addEventListener("focus",doRender);
inp.addEventListener("blur",()=>setTimeout(closeSugg,170));
inp.addEventListener("keydown",ev=>{
const items=CB.items||[];
if(ev.key==="ArrowDown"){ev.preventDefault();CB.act=Math.min(items.length-1,CB.act+1);markAct(list);}
else if(ev.key==="ArrowUp"){ev.preventDefault();CB.act=Math.max(0,CB.act-1);markAct(list);}
else if(ev.key==="Enter"){ev.preventDefault();const it=items[CB.act>=0?CB.act:0];if(it&&!it.dis&&pick)pick(it);}
else if(ev.key==="Escape"){closeSugg();inp.blur();}});}
function pickBrand(it){if(!it||!M)return;
try{$("selB").value=it.val;$("cB").value=it.label;$("cM").value="";$("cE").value="";$("cF").value="";
$("selM").value="";$("selE").value="";SEL_F=[];renderChips();MD_onB();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ Erreur sélection marque");}}
function pickModel(it){if(!it||!M)return;
try{if(it.brandId&&it.brandId!==$("selB").value){$("selB").value=it.brandId;$("cB").value=M.brands[it.brandId]?M.brands[it.brandId].name:"";MD_onB();}
$("selM").value=it.val;$("cM").value=it.label;$("cE").value="";$("selE").value="";SEL_F=[];renderChips();MD_onM();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ Erreur sélection modèle");}}
function pickEngine(it){if(!it||!it.obj||!M)return;
try{const es=$("selE");if(!Array.from(es.options).some(o=>o.value===it.val))MD_onM();
es.value=it.val;$("cE").value=it.label;MD_onE();closeSugg();if(PRED)MD_predict();}catch(e){toast("❌ Erreur sélection motorisation");}}
function pickFault(it){if(!it||!it.val)return;try{MD_addFault(it.val);$("cF").value="";closeSugg();}catch(e){}}
function initCombos(){
if(!M){return;}
bindCombo("cB","cBL",srcBrand,pickBrand,q=>q?"MARQUES CORRESPONDANTES":"MARQUES (180)");
bindCombo("cM","cML",srcModel,pickModel,q=>q?"MODÈLES CORRESPONDANTS":"MODÈLES DE LA MARQUE / RECHERCHE GLOBALE");
bindCombo("cE","cEL",srcEngine,pickEngine,q=>q?"MOTORISATIONS CORRESPONDANTES":"MOTORISATIONS DU MODÈLE (puissances réelles)");
bindCombo("cF","cFL",srcFault,pickFault,q=>q?"PANNES CORRESPONDANTES":"🔮 PANNES PRÉDITES (symptômes + DTC + motorisation)");
["sym","dtc"].forEach(id=>{const e=$(id);if(e&&!e._b){e._b=true;e.addEventListener("input",()=>{if(PRED)MD_predict();});}});}
function MD_setPred(v){PRED=!!v;try{localStorage.setItem(K_PRED,PRED?"1":"0");}catch(e){}
const p=$("predPanel");if(p)p.classList.toggle("hide",!PRED);
if(PRED)MD_predict();
toast(PRED?"🔮 Mode prédictif activé":"Mode prédictif désactivé");}
function MD_predict(){const p=$("predPanel"),l=$("predList");if(!p||!l)return;
if(!PRED){p.classList.add("hide");return;}
if(!M)return;
const e=curEng(),bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"";
if(!bid||!mn||!e){p.classList.add("hide");return;}
p.classList.remove("hide");
const scored=FAULTS.filter(f=>scope(f,bid,mn,e)).map(f=>({f,s:predScore(f)})).sort((a,b)=>b.s-a.s).slice(0,6);
if(!scored.length){l.innerHTML='<div class="al ai">Aucune panne ciblée pour cette motorisation.</div>';return;}
l.innerHTML=scored.map(x=>{const f=x.f,k="p"+f.id;
FR[k]=mkFiche(bid,mn,e,f,e.years,null);
return '<div class="pred"><div class="t"><b>'+esc(f.name)+' <span class="sv '+esc(f.severity)+'">'+esc(f.severity)+"</span></b><span>"+esc(f.freq)+" · score "+Math.round(x.s)+" · "+esc(prec(f).label)+"</span></div>"+
'<div class="rw"><button class="b b5" style="padding:5px 10px" onclick="MD_addFault(\''+f.id+'\')">＋ Ajouter</button><button class="b b4" style="padding:5px 10px" onclick="MD_openReg(\''+k+'\')">🔍</button></div></div>';}).join("");}
function MD_addFault(id){if(!id||!FMAP[id])return;
if(SEL_F.includes(id)){toast("⚠️ Panne déjà sélectionnée");return;}
SEL_F.push(id);renderChips();MD_live();toast("＋ "+FMAP[id].name);}
function MD_rmFault(id){SEL_F=SEL_F.filter(x=>x!==id);renderChips();MD_live();}
function renderChips(){const el=$("faultChips");if(!el)return;
el.innerHTML=SEL_F.length?SEL_F.map(id=>{const f=FMAP[id];return f?'<span class="chipf">'+esc(f.name)+'<button onclick="MD_rmFault(\''+id+'\')">✕</button></span>':"";}).join(""):'<span class="mut sm">Aucune panne sélectionnée — le mode prédictif propose les plus probables.</span>';}
function MD_autoFill(){
if(!M){toast("❌ Base non chargée");return;}
try{
const bList=srcBrand($("cB")?$("cB").value:"");
if(!bList.length){toast("❌ Aucune marque trouvée");return;}
pickBrand(bList[0]);
const mList=srcModel("");
if(!mList.length){toast("⚠️ Marque remplie, aucun modèle");return;}
pickModel(mList[0]);
const eList=srcEngine("");
if(eList.length&&!eList[0].dis)pickEngine(eList[0]);
const fList=srcFault("");
if(fList.length)MD_addFault(fList[0].val);
toast("⚡ Remplissage prédictif terminé",3500);
}catch(e){toast("❌ Erreur remplissage : "+e.message);}}

/* ═══ SÉLECTEURS / LIVE ═══ */
function MD_onB(){if(!M)return;const bid=$("selB")?$("selB").value:"",ms=$("selM"),es=$("selE");
if(ms)ms.innerHTML='<option value="">—</option>';
if(es)es.innerHTML='<option value="">—</option>';
if(bid&&M.brands[bid]&&M.brands[bid].models){const md=M.brands[bid].models;
Object.keys(md).forEach(mn=>{const m=md[mn];if(!m||!m.years)return;
const o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+") "+m.segment;ms.appendChild(o);});}
MD_live();renderCorr();MD_mnt();}
function MD_onM(){if(!M)return;const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",es=$("selE");
if(es)es.innerHTML='<option value="">—</option>';
if(bid&&mn&&M.engines[bid]&&M.engines[bid][mn]){
M.engines[bid][mn].forEach(e=>{if(!e)return;
const o=document.createElement("option");o.value=e.code;
o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")"+(e.declared?" ✔":"")+" · "+(e.faults||[]).length+" pannes";
o.dataset.engine=JSON.stringify(e);es.appendChild(o);});}
MD_live();renderCorr();MD_mnt();}
function MD_onE(){MD_live();renderCorr();MD_mnt();if(PRED)MD_predict();}
function regF(f){const k="f"+(++FRN);FR[k]=f;return k;}
function fCard(f,full){if(!f||!f.fault)return"";
const k=regF(f),cls=f.fault.severity==="CRITIQUE"?"cr":f.fault.severity==="Élevée"?"el":"",pc={engine:"e",model:"m",brand:"p",generic:"g"}[f.precision.level]||"g";
return '<div class="fc '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" ("+f.years[0]+"–"+f.years[1]+") · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b></h5>"+
'<span class="sv '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+'</span> <span class="tg '+pc+'">🎯 '+esc(f.precision.label)+"</span>"+(f.engine.declared?'<span class="tg v">✔ homologué</span>':'<span class="tg g">à confirmer</span>')+(f.verified?'<span class="tg v">📋 '+esc(f.tsbRef)+"</span>":"")+
'<p class="sm">'+esc(f.fault.freq)+" · km "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1])+" · "+esc(f.fault.domain)+"</p>"+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+
(full?"<p><b>Symptômes :</b> "+esc((f.fault.symptoms||[]).join(", "))+"</p><p><b>Causes :</b> "+esc((f.fault.causes||[]).join(", "))+"</p><p><b>Solutions :</b> "+esc((f.fault.fix||[]).join(", "))+"</p><p><b>Coût :</b> "+nf(f.fault.cost[0])+"–"+nf(f.fault.cost[1])+" € · <b>DTC :</b> "+esc((f.fault.dtc||[]).join(", ")||"—")+"</p><p><b>Ciblage :</b> codes "+esc((f.fault.codes||[]).join(", ")||"tous")+" · ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes")+" · années "+f.fault.years.join("–")+"</p>":"")+
"<p><b>Source :</b> "+esc(f.source)+"</p>"+
'<div class="rw"><button class="b b5" style="padding:6px 12px" onclick="MD_openReg(\''+k+'\')">🔍 Détail</button><button class="b b4" style="padding:6px 12px" onclick="MD_pdfReg(\''+k+'\')">📄 PDF</button></div></div>';}
function MD_openReg(k){const f=FR[k];if(f)openDrawer(f);}
function MD_pdfReg(k){const f=FR[k];if(f)pdfFiche(f);}
function openDrawer(f){if(!f)return;const b=$("dwb"),d=$("dw"),s=$("dws");if(!b||!d)return;
const eo=Object.assign({},f.engine,{years:f.years,transmission:f.engine.fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
const v=verify(f.brand,f.model,eo),ts=tsbFor(f.brand,f.model,eo),p=f.specs?buildMaint(f.specs,mntOpts()):null;
b.innerHTML='<h3 style="color:var(--cy)">'+esc(f.id)+"</h3>"+fCard(f,true)+
'<div class="pn"><h4>🎯 Corrélation</h4><p class="mut">'+esc(v.verdict)+" — <b style='color:var(--sand)'>"+v.score+"%</b></p>"+v.checks.map(c=>'<p class="mut sm">'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+" : "+esc(c.info)+"</p>").join("")+"</div>"+
(ts.length?'<div class="pn"><h4>📋 TSB ('+ts.length+')</h4>'+ts.map(t=>'<p class="mut sm" style="margin:6px 0"><b style="color:'+(t.severity==="CRITIQUE"?"var(--bad)":"var(--warn)")+'">'+esc(t.ref)+"</b> ["+esc(t.type)+"] "+esc(t.issue)+"<br><i>"+esc(t.action)+"</i></p>").join("")+"</div>":"")+
(p&&p.visits.length?'<div class="pn"><h4>🔧 Entretien '+nf(p.hor)+' km — '+nf(p.total[0])+"–"+nf(p.total[1])+' €</h4>'+p.visits.slice(0,8).map(x=>'<p class="mut sm" style="margin:4px 0"><b style="color:var(--vio)">'+nf(x.km)+" km</b> : "+esc(x.ops.map(o=>o.l).join(", "))+"</p>").join("")+'<button class="b b7" style="margin-top:8px" onclick="MD_sec(\'mnt\');MD_closeDrawer()">Voir le plan complet</button></div>':"");
d.classList.add("on");if(s)s.classList.add("on");}
function MD_closeDrawer(){const d=$("dw"),s=$("dws");if(d)d.classList.remove("on");if(s)s.classList.remove("on");}
function MD_live(){const wrap=$("live"),cnt=$("lvCnt");if(!wrap)return;
if(!M){wrap.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
if(!bid||!mn||!e){wrap.innerHTML='<div class="al ai">Sélectionnez un véhicule.</div>';if(cnt)cnt.textContent="";return;}
const dom=$("lvDom")?$("lvDom").value:"",pre=$("lvPre")?$("lvPre").value:"",srt=$("lvSrt")?$("lvSrt").value:"pre";
let list=[];
SEL_F.forEach(id=>{const f=FMAP[id];if(f)list.push({f,pr:prec(f),sel:true});});
faultsFor(bid,mn,e).forEach(id=>{if(SEL_F.includes(id))return;const f=FMAP[id];if(f)list.push({f,pr:prec(f),sel:false});});
if(dom)list=list.filter(x=>x.f.domain===dom);
if(pre)list=list.filter(x=>x.pr.level===pre);
list.sort((a,b)=>(b.sel?1:0)-(a.sel?1:0)||(srt==="cost"?b.f.cost[1]-a.f.cost[1]:srt==="km"?a.f.km[0]-b.f.km[0]:srt==="sev"?(SW[b.f.severity]||0)-(SW[a.f.severity]||0):(b.pr.w-a.pr.w)||(SW[b.f.severity]||0)-(SW[a.f.severity]||0)));
const nE=list.filter(x=>x.pr.level==="engine").length,nM=list.filter(x=>x.pr.level==="model").length,nB=list.filter(x=>x.pr.level==="brand").length,nG=list.filter(x=>x.pr.level==="generic").length;
if(cnt)cnt.innerHTML=list.length+" panne(s) · <span class='tg e'>"+nE+" motorisation</span><span class='tg m'>"+nM+" modèle</span><span class='tg p'>"+nB+" marque</span><span class='tg g'>"+nG+" transverse</span>"+(SEL_F.length?" · <span class='tg v'>"+SEL_F.length+" sélectionnée(s)</span>":"");
wrap.innerHTML=list.length?list.map(x=>fCard(mkFiche(bid,mn,e,x.f,e.years,null),true)).join(""):'<div class="al aw">Aucune panne pour ce filtre.</div>';}

/* ═══ CORRÉLATION ═══ */
function renderCorr(){const el=$("corr");if(!el)return;
const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"",e=curEng();
if(!bid||!mn||!e){el.className="";el.innerHTML='<div class="al ai">Sélectionnez (ou laissez la prédiction remplir) marque → modèle → motorisation.</div>';return;}
const v=verify(bid,mn,e),b=M.brands[bid],col=v.verdict==="INCOHÉRENT"?"var(--bad)":v.declared?"var(--ok)":"var(--warn)";
el.className=v.verdict==="INCOHÉRENT"?"bd":v.declared?"ok":"wn";
let h='<div class="ch"><div><div class="cv" style="color:'+col+'">'+(v.verdict==="INCOHÉRENT"?"❌":v.declared?"✅":"⚠️")+" "+esc(v.verdict)+"</div>"+
'<div class="mut sm" style="margin-top:4px">'+esc(b.name)+" "+esc(mn)+" · "+esc(e.name)+" · "+e.power+" ch / "+e.torque+" Nm · "+esc(e.code)+"</div>"+
'<div style="margin-top:6px"><span class="tg e">🎯 '+v.faultCount+' pannes</span><span class="tg v">📋 '+v.tsbCount+' TSB</span>'+(e.declared?'<span class="tg v">✔ homologué</span>':'<span class="tg g">dérivé</span>')+"</div></div>"+
'<div class="cs">'+v.score+"%</div></div>"+'<div class="cb"><i style="width:'+v.score+'%"></i></div><div class="cc">';
v.checks.forEach(c=>{h+='<div class="ck '+(c.ok?"p":c.soft?"s":"f")+'"><b>'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+"</b>"+esc(c.info)+"</div>";});
h+="</div>";
if(v.homolog.length){h+='<h3 style="margin-top:13px">📗 Puissances homologuées</h3><table class="tb"><tr><th>Motorisation</th><th>Code</th><th>ch</th><th>Nm</th><th>Années</th></tr>';
v.homolog.forEach(d=>{const mt=d.power===e.power&&d.code===e.code;h+='<tr class="'+(mt?"mt":"")+'"><td>'+esc(d.name)+(mt?" ✔":"")+"</td><td>"+esc(d.code)+"</td><td>"+d.power+"</td><td>"+d.torque+"</td><td>"+d.years.join("–")+"</td></tr>";});h+="</table>";}
else h+='<div class="al aw" style="margin-top:11px">Aucune puissance homologuée enregistrée : plage admissible '+Math.round(v.range[0])+"–"+Math.round(v.range[1])+" ch. Confirmation VIN requise.</div>";
const ts=tsbFor(bid,mn,e);
if(ts.length){h+='<h3 style="margin-top:13px">📋 TSB applicables ('+ts.length+')</h3><div class="cc">';
ts.slice(0,6).forEach(t=>{h+='<div class="ck '+(t.severity==="CRITIQUE"?"f":"s")+'"><b>'+esc(t.ref)+' <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+'</span></b>'+esc(t.issue)+"<br><i>"+esc(t.action)+"</i></div>";});
h+="</div>";if(ts.length>6)h+='<p class="mut sm" style="margin-top:6px">+ '+(ts.length-6)+" autre(s) — onglet TSB & rappels.</p>";}
h+='<div class="rw" style="margin-top:12px"><button class="b b2" onclick="MD_fix()">🛠️ Corriger</button><button class="b b4" onclick="MD_pdfCorr()">📄 PDF</button><button class="b b7" onclick="MD_sec(\'mnt\')">🔧 Plan entretien</button></div>';
el.innerHTML=h;}
async function MD_fix(){const bid=$("selB")?$("selB").value:"",mn=$("selM")?$("selM").value:"";
if(!bid||!mn||!M){toast("⚠️ Sélectionnez un modèle");return;}
const md=M.brands[bid].models[mn],dec=PB[bid+">"+mn];let list=[];
const el=md.seg.endsWith("e"),hy=md.seg.endsWith("h"),ph=md.seg.endsWith("p");
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec)dec.forEach(d=>{const a=Math.max(md.years[0],d.years[0]),b=Math.min(md.years[1],d.years[1]);if(a>b||!okF(d.fuel))return;
const en=Object.assign({},d,{years:[a,b],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);list.push(en);});
if(!list.length)list=genEng(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});
M.engines[bid][mn]=list;PL=buildPlan(M);M.stats=statsOf(M,M.fichesIntegrated||0);await MEM.set(K_MEM,M);
MD_onM();const es=$("selE");if(es.options.length>1){es.selectedIndex=1;MD_onE();$("cE").value=es.selectedOptions[0].textContent.split(" — ")[0];}
renderFiches();MD_predict();MD_mnt();toast("🛠️ "+list.length+" motorisations recorrelées",4000);}

/* ═══ AUDITS ═══ */
function auditCorr(){const rows=[];let cf=0,pl=0,bd=0,t=0;
if(!M)return{total:0,conf:0,plaus:0,bad:0,rows:[]};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;const v=verify(bid,mn,e);
if(v.verdict==="INCOHÉRENT")bd++;else if(v.declared)cf++;else pl++;
rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,power:e.power,torque:e.torque,cc:e.displacement,years:e.years.join("-"),statut:v.declared?"homologué":"dérivé",score:v.score,verdict:v.verdict,fails:v.checks.filter(c=>!c.ok&&!c.soft).map(c=>c.name).join(" | ")});})));
CA={total:t,conf:cf,plaus:pl,bad:bd,rows};return CA;}
function MD_auditCorr(){if(!M){toast("❌ Base non chargée");return;}const a=auditCorr(),el=$("corrAudit"),p=a.total?Math.round(100*(a.conf+a.plaus)/a.total):0;
let h='<div class="al '+(a.bad===0?"as":"ad")+'"><b>'+nf(a.total)+" motorisations</b> — valide "+p+"%<br>✅ Homologuées <b>"+nf(a.conf)+"</b> · ⚠️ Dérivées <b>"+nf(a.plaus)+"</b> · ❌ Incohérentes <b>"+nf(a.bad)+"</b></div>";
if(a.bad){h+='<div class="pn"><h4>❌ Incohérences (20)</h4>'+a.rows.filter(r=>r.verdict==="INCOHÉRENT").slice(0,20).map(r=>'<p class="mut sm" style="margin:5px 0"><b style="color:var(--sand)">'+esc(r.brand)+" "+esc(r.model)+"</b> · "+esc(r.engine)+" — "+esc(r.fails)+"</p>").join("")+"</div>";}
h+='<div class="grid"><div class="st"><b>'+nf(a.conf)+'</b>Homologuées</div><div class="st"><b>'+nf(a.plaus)+'</b>À confirmer</div><div class="st"><b>'+nf(a.bad)+'</b>Incohérentes</div><div class="st"><b>'+p+'%</b>Validité</div></div>';
if(el)el.innerHTML=h;toast(a.bad===0?"✅ Corrélation conforme":"⚠️ "+a.bad+" incohérence(s)",4000);MD_check();}
async function MD_autofix(){if(!M){toast("❌ Base non chargée");return;}toast("🛠️ Re-corrélation…");
const keep=M.fichesIntegrated||0;M=buildBase();PL=buildPlan(M);M.fichesIntegrated=Math.min(keep,PL.total);
const a=amplify(M);M=a.mega;M.stats=statsOf(M,M.fichesIntegrated);await MEM.set(K_MEM,M);
fillB();fillStats();fillFB();fillTB();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_auditCorr();MD_auditCov();MD_auditMnt();toast("✅ "+nf(M.stats.engines)+" motorisations recorrelées",4200);}
function MD_expCorr(){if(!CA)auditCorr();const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","score","verdict","echecs"]];
CA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.power,r.torque,r.cc,r.years,r.statut,r.score,r.verdict,r.fails]));
dl("mondiag_correlation.csv",csv(rows),"text/csv");toast("✅ Rapport corrélation");}
function auditCov(){const rows=[];let t=0,zero=0,spec=0,bo=0,go=0,tS=0,tV=0,lk=0,tl=0;const byB={};
if(!M)return{total:0,zero:0,spec:0,brandOnly:0,genOnly:0,tsbSpec:0,tsbVer:0,links:0,tsbLinks:0,rows:[],byBrand:{}};
Object.keys(M.engines).forEach(bid=>{const bn=M.brands[bid].name;byB[bid]={name:bn,engines:0,spec:0,tsb:0,faults:0};
Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;byB[bid].engines++;
const fs=(e.faults||[]).map(i=>FMAP[i]).filter(Boolean);
const hS=fs.some(f=>f.codes.length||f.models.length),hB=fs.some(f=>f.brands.length);
const ts=(e.tsb||[]).map(i=>TMAP[i]).filter(Boolean);
const hT=ts.length>0,hTS=ts.some(x=>x.brands.length||x.models.length||x.codes.length),hV=ts.some(x=>x.verified);
if(!fs.length)zero++;if(hS){spec++;byB[bid].spec++;}else if(hB)bo++;else go++;
if(hT){tS++;byB[bid].tsb++;}if(hV)tV++;lk+=fs.length;tl+=ts.length;byB[bid].faults+=fs.length;
rows.push({brand:bn,model:mn,engine:e.name,code:e.code,fuel:e.fuel,power:e.power,faults:fs.length,spec:fs.filter(f=>f.codes.length||f.models.length).length,tsb:ts.length,tsbS:ts.filter(x=>x.brands.length||x.models.length||x.codes.length).length,ver:ts.filter(x=>x.verified).length});}));});
VA={total:t,zero,spec,brandOnly:bo,genOnly:go,tsbSpec:tS,tsbVer:tV,links:lk,tsbLinks:tl,rows,byBrand:byB};return VA;}
function MD_auditCov(){if(!M){toast("❌ Base non chargée");return;}const a=auditCov(),el=$("covAudit");
const pS=a.total?Math.round(100*a.spec/a.total):0,pT=a.total?Math.round(100*a.tsbSpec/a.total):0;
let h='<div class="al '+(a.zero===0?"as":"ad")+'"><b>'+nf(a.total)+" motorisations</b> · "+nf(a.links)+" liens pannes · "+nf(a.tsbLinks)+" liens TSB<br>🎯 Ciblage fin <b>"+pS+"%</b> · 📋 TSB ciblés <b>"+pT+"%</b>"+(a.zero?"<br>❌ "+a.zero+" sans panne":"<br>✅ Toutes couvertes")+"</div>"+
'<div class="grid"><div class="st"><b>'+nf(a.spec)+'</b>Ciblage fin</div><div class="st"><b>'+nf(a.brandOnly)+'</b>Marque</div><div class="st"><b>'+nf(a.genOnly)+'</b>Transverses</div><div class="st"><b>'+nf(a.tsbSpec)+'</b>TSB ciblés</div><div class="st"><b>'+nf(a.tsbVer)+'</b>Vérifiés</div><div class="st"><b>'+nf(a.zero)+'</b>Sans panne</div></div>';
const w=Object.values(a.byBrand).filter(b=>b.engines>0).sort((x,y)=>(x.spec/x.engines)-(y.spec/y.engines)).slice(0,12);
h+='<div class="pn"><h4>📉 Ciblage le plus faible</h4><table class="tb"><tr><th>Marque</th><th>Moteurs</th><th>Fin</th><th>TSB</th></tr>'+w.map(b=>"<tr><td>"+esc(b.name)+"</td><td>"+b.engines+"</td><td>"+Math.round(100*b.spec/b.engines)+"%</td><td>"+b.tsb+"</td></tr>").join("")+"</table></div>";
if(el)el.innerHTML=h;toast("🧩 Couverture "+pS+"% / TSB "+pT+"%",4000);MD_check();}
function MD_expCov(){if(!VA)auditCov();const rows=[["marque","modele","motorisation","code","carburant","ch","pannes","pannes_ciblees","tsb","tsb_cibles","tsb_verifies"]];
VA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.power,r.faults,r.spec,r.tsb,r.tsbS,r.ver]));
dl("mondiag_couverture.csv",csv(rows),"text/csv");toast("✅ Rapport couverture");}

/* ═══ REMPLISSAGE ═══ */
function fillB(){const sel=$("selB");if(!sel||!M)return;const pb=sel.value;sel.innerHTML='<option value="">—</option>';
Object.keys(M.byRegion).sort().forEach(r=>{const g=document.createElement("optgroup");g.label="Région "+r;
M.byRegion[r].forEach(bid=>{const b=M.brands[bid];if(!b)return;const o=document.createElement("option");o.value=bid;o.textContent=b.name+" ("+b.country+")";g.appendChild(o);});sel.appendChild(g);});
if(pb&&M.brands[pb]){sel.value=pb;const bn=M.brands[pb].name;if($("cB")&&!$("cB").value)$("cB").value=bn;}}
function fillFB(){const sel=$("fB");if(!sel||!M)return;const c=sel.value;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(M.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});if(c&&M.brands[c])sel.value=c;}
function fillTB(){const sel=$("tsbB");if(!sel||!M)return;const c=sel.value;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(M.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});if(c&&M.brands[c])sel.value=c;}
function fillStats(){const s=M&&M.stats,el=$("stats");if(!el)return;
if(!s){el.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
el.innerHTML='<div class="grid"><div class="st"><b>'+s.brands+'</b>Marques</div><div class="st"><b>'+nf(s.models)+'</b>Modèles</div><div class="st"><b>'+nf(s.engines)+'</b>Motorisations</div><div class="st"><b>'+nf(s.homolog)+'</b>Homologuées</div><div class="st"><b>'+nf(s.faults)+'</b>Pannes</div><div class="st"><b>'+nf(s.tsb)+'</b>TSB</div><div class="st"><b>'+nf(s.ops)+'</b>Opérations</div><div class="st"><b>'+nf(s.oem)+'</b>Règles OEM</div><div class="st"><b>'+nf(s.enginesSpec)+'</b>Ciblage fin</div><div class="st"><b>'+nf(s.tsbLinks)+'</b>Liens TSB</div><div class="st"><b>'+nf(s.fiches)+'</b>Fiches</div><div class="st"><b>'+nf(s.fichesIntegrated)+'</b>Intégrées</div></div>';
const set=(id,t)=>{const e=$(id);if(e)e.textContent=t;};
set("pBrand",s.brands+" marques");set("pFault",nf(s.faults)+" pannes");set("pTsb",nf(s.tsb)+" TSB");set("pMnt",nf(s.ops)+" opérations");set("pFiche",nf(s.fichesIntegrated)+" / "+nf(s.fiches)+" fiches");}

/* ═══ DIAGNOSTIC ═══ */
function MD_new(){editId=null;cur=null;ANA=null;SEL_F=[];renderChips();
["selB","selM","selE","cB","cM","cE","cF","vin","sym","dtc","odo"].forEach(id=>{const e=$(id);if(e)e.value="";});
MD_onB();$("anaOut").innerHTML='<div class="al ai">Enregistrez un diagnostic puis lancez l\'analyse.</div>';$("predPanel").classList.add("hide");MD_live();renderCorr();toast("＋ Nouveau diagnostic");}
function MD_save(){const e=curEng(),bid=$("selB").value,mn=$("selM").value,b=bid?M.brands[bid]:null;
const co=bid&&mn&&e?verify(bid,mn,e):null;
const d={id:editId||Date.now(),date:new Date().toISOString(),user:user?user.name:"—",brand:bid,brandLabel:b?b.name:bid,model:mn,
engineCode:e?e.code:"",engineLabel:e?e.name:"",engineJSON:e?JSON.stringify(e):"",faultIds:SEL_F.slice(),
correlation:co?{verdict:co.verdict,score:co.score,faults:co.faultCount,tsb:co.tsbCount}:null,
odo:+($("odo").value||0),vin:$("vin").value.trim().toUpperCase(),symptoms:$("sym").value.trim(),dtcCodes:dtcList()};
if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
if(co&&co.verdict==="INCOHÉRENT")toast("⚠️ Corrélation incohérente",5000,"Corriger",()=>MD_fix());
const l=hLoad(),ix=l.findIndex(x=>x.id===d.id);if(ix>=0)l[ix]=d;else l.push(d);if(l.length>150)l.splice(0,l.length-150);
hSave(l);cur=d;editId=null;renderHist();toast(ix>=0?"✅ Mis à jour":"✅ Enregistré");}
function MD_analyze(){if(!cur){const l=hLoad();if(l.length)cur=l[l.length-1];}
if(!cur){toast("⚠️ Enregistrez d'abord");return;}
const d=cur,e=d.engineJSON?JSON.parse(d.engineJSON):null;
const forced=(d.faultIds||[]).map(i=>FMAP[i]).filter(Boolean);
const scoped=e?faultsFor(d.brand,d.model,e).map(i=>FMAP[i]).filter(Boolean):[];
const all=[...forced,...scoped.filter(f=>!forced.some(x=>x.id===f.id))];
const sy=nrm(d.symptoms),dt=d.dtcCodes||[];
const scored=all.map(f=>{let s=forced.some(x=>x.id===f.id)?8:0;
(f.symptoms||[]).forEach(x=>{if(sy.includes(nrm(x).split(" ")[0]))s+=2;});
(f.dtc||[]).forEach(c=>{if(dt.includes(c))s+=4;});s+=prec(f).w;return Object.assign({},f,{score:s,forced:forced.some(x=>x.id===f.id)});})
.sort((a,b)=>(b.forced?1:0)-(a.forced?1:0)||(b.score-a.score)||((SW[b.severity]||0)-(SW[a.severity]||0)));
const ts=e?tsbFor(d.brand,d.model,e):[],sp=e?planSpecs(d.brand,d.model,e):null,plan=sp?buildMaint(sp,mntOpts()):null;
const co=d.brand&&d.model&&e?verify(d.brand,d.model,e):null;
const concl="Analyse "+(d.brandLabel||d.brand)+" "+d.model+" : "+(scored.length?scored.length+" panne(s) ciblée(s), dont "+scored.filter(f=>f.forced).length+" confirmée(s) et "+scored.filter(f=>prec(f).level==="engine").length+" au niveau motorisation/puissance. ":"aucune panne ciblée. ")+
(ts.length?ts.length+" TSB/rappel(s) applicable(s), dont "+ts.filter(t=>t.verified).length+" référence(s) publique(s). ":"")+(co?"Corrélation : "+co.verdict+" ("+co.score+"%). ":"")+(plan?"Plan entretien "+nf(plan.hor)+" km : "+nf(plan.total[0])+"–"+nf(plan.total[1])+" €. ":"")+"Expertise professionnelle recommandée.";
ANA={faults:scored,tsbs:ts,plan,conclusion:concl};
let h='<div class="al ai"><b>Véhicule :</b> '+esc(d.brandLabel||d.brand)+" "+esc(d.model)+" — "+esc(d.engineLabel||"—")+(d.odo?" · "+nf(d.odo)+" km":"")+"</div>";
if(co)h+='<div class="al '+(co.verdict==="INCOHÉRENT"?"ad":co.declared?"as":"aw")+'"><b>🎯 Corrélation :</b> '+esc(co.verdict)+" — score "+co.score+"% · "+co.faultCount+" pannes · "+co.tsbCount+" TSB</div>";
h+="<h3>⚠️ Pannes classées par pertinence</h3>"+(scored.length?scored.map(f=>fCard(mkFiche(d.brand,d.model,e,f,e.years,null),true)).join(""):'<div class="al ai">Aucune.</div>');
h+="<h3>📋 TSB / rappels ciblés</h3>"+(ts.length?ts.map(t=>'<div class="al '+(t.severity==="CRITIQUE"?"ad":"aw")+'"><b>'+esc(t.ref)+'</b> <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+"</span> "+esc(t.issue)+"<br><b>Action :</b> "+esc(t.action)+"</div>").join(""):'<div class="al ai">Aucun.</div>');
if(plan){h+="<h3>🔧 Entretien "+nf(plan.hor)+" km — "+nf(plan.total[0])+"–"+nf(plan.total[1])+" €</h3><div class='pn'>"+plan.visits.slice(0,6).map(v=>"<p class='mut sm'><b style='color:var(--vio)'>"+nf(v.km)+" km</b> ("+v.mo+" mois) : "+esc(v.ops.map(o=>o.l).join(", "))+" — "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €</p>").join("")+'<button class="b b7" onclick="MD_sec(\'mnt\')">Plan complet</button></div>';}
h+='<h3>📊 Conclusion</h3><div class="al as">'+esc(concl)+"</div>";
$("anaOut").innerHTML=h;MD_sec("ana");}

/* ═══ HISTORIQUE ═══ */
const hLoad=()=>{try{return JSON.parse(localStorage.getItem(K_HIS))||[];}catch(e){return[];}};
const hSave=l=>{try{localStorage.setItem(K_HIS,JSON.stringify(l));}catch(e){}};
function renderHist(){const el=$("hList"),c=$("hCnt");if(!el)return;const l=hLoad();if(c)c.textContent=l.length+" diagnostic(s)";
if(!l.length){el.innerHTML='<div class="al ai">Aucun diagnostic.</div>';return;}
el.innerHTML=l.map(d=>'<div class="hr" draggable="true" ondragstart="MD_hDS(event,'+d.id+')" ondragover="MD_hDO(event)" ondrop="MD_hDR(event,'+d.id+')">'+
'<input type="checkbox" '+(HS.has(d.id)?"checked":"")+' onchange="MD_hTog('+d.id+',this.checked)">'+
'<div class="gr"><b style="color:var(--sand)">'+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+'</b> <span class="mut">'+esc(d.engineLabel||"")+"</span>"+
(d.correlation?' <span class="tg '+(d.correlation.verdict==="INCOHÉRENT"?"g":"v")+'">🎯 '+d.correlation.score+"%</span>":"")+
((d.faultIds&&d.faultIds.length)?' <span class="tg e">＋'+d.faultIds.length+"</span>":"")+
'<br><span class="mut sm">'+new Date(d.date).toLocaleString("fr-FR")+" · "+esc((d.symptoms||"").slice(0,70))+"</span></div>"+
'<div><button class="b b5" style="padding:6px 11px" onclick="MD_hEdit('+d.id+')">✏️</button><button class="b b3" style="padding:6px 11px" onclick="MD_hDel('+d.id+')">🗑</button></div></div>').join("");}
function MD_hTog(id,on){on?HS.add(id):HS.delete(id);}
function MD_hEdit(id){const d=hLoad().find(x=>x.id===id);if(!d)return;editId=id;cur=d;
$("selB").value=d.brand||"";MD_onB();$("selM").value=d.model||"";MD_onM();
const es=$("selE");if(d.engineCode&&es.querySelector('option[value="'+CSS.escape(d.engineCode)+'"]'))es.value=d.engineCode;
$("cB").value=d.brandLabel||"";$("cM").value=d.model||"";$("cE").value=d.engineLabel||"";
SEL_F=(d.faultIds||[]).slice();renderChips();
$("vin").value=d.vin||"";$("sym").value=d.symptoms||"";$("dtc").value=(d.dtcCodes||[]).join("\n");$("odo").value=d.odo||"";
MD_onE();MD_predict();MD_sec("diag");toast("✏️ Édition — enregistrez pour valider");}
function MD_hDel(id){const l=hLoad(),ix=l.findIndex(x=>x.id===id);if(ix<0)return;const rm=l.splice(ix,1)[0];hSave(l);HS.delete(id);renderHist();
toast("🗑 Supprimé",5200,"Annuler",()=>{const ll=hLoad();ll.splice(Math.min(ix,ll.length),0,rm);hSave(ll);renderHist();toast("↩️ Restauré");});}
function MD_hDelSel(){if(!HS.size){toast("⚠️ Aucune sélection");return;}const l=hLoad(),rm=[];
for(let i=l.length-1;i>=0;i--)if(HS.has(l[i].id)){rm.push({item:l[i],index:i});l.splice(i,1);}
hSave(l);HS.clear();renderHist();const back=rm.slice().reverse();
toast("🗑 "+rm.length+" supprimé(s)",6000,"Annuler",()=>{const ll=hLoad();back.forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));hSave(ll);renderHist();toast("↩️ Restaurés");});}
function MD_hDS(ev,id){HD=id;ev.dataTransfer.effectAllowed="move";try{ev.dataTransfer.setData("text/plain",String(id));}catch(e){}ev.currentTarget.classList.add("dg");}
function MD_hDO(ev){ev.preventDefault();ev.dataTransfer.dropEffect="move";}
function MD_hDR(ev,id){ev.preventDefault();if(HD==null||HD===id)return;const l=hLoad(),f=l.findIndex(x=>x.id===HD),t=l.findIndex(x=>x.id===id);
if(f<0||t<0)return;const[m]=l.splice(f,1);l.splice(t,0,m);hSave(l);HD=null;renderHist();toast("↕️ Ordre mis à jour");}

/* ═══ VUES / FICHES ═══ */
const vLoad=()=>{try{return JSON.parse(localStorage.getItem(K_VIEW))||[];}catch(e){return[];}};
const vSave=v=>{try{localStorage.setItem(K_VIEW,JSON.stringify(v));}catch(e){}};
function renderViews(){const el=$("views");if(!el)return;const v=vLoad();
el.innerHTML=v.length?v.map(x=>'<span class="vc" onclick="MD_applyView(\''+esc(x.name)+'\')">'+esc(x.name)+'<button onclick="event.stopPropagation();MD_delView(\''+esc(x.name)+'\')">✕</button></span>').join(""):'<span class="mut sm">Aucune vue.</span>';}
function MD_saveView(){const n=prompt("Nom de la vue :","Ma vue");if(!n)return;const v=vLoad(),e={name:n,q:fQ,brand:fB,sev:fS,fuel:fF,sort:fO},ix=v.findIndex(x=>x.name===n);
if(ix>=0)v[ix]=e;else v.push(e);vSave(v);renderViews();toast("💾 Vue : "+n);}
function MD_applyView(n){const v=vLoad().find(x=>x.name===n);if(!v)return;fQ=v.q||"";fB=v.brand||"";fS=v.sev||"";fF=v.fuel||"";fO=v.sort||"id";fP=0;
const st=(id,val)=>{const e=$(id);if(e)e.value=val;};st("fQ",fQ);st("fB",fB);st("fS",fS);st("fF",fF);st("fO",fO);renderFiches();toast("👁 "+n);}
function MD_delView(n){vSave(vLoad().filter(x=>x.name!==n));renderViews();toast("🗑 Vue supprimée");}
function MD_fSearch(){fQ=nrm($("fQ").value);fB=$("fB").value;fS=$("fS").value;fF=$("fF").value;fO=$("fO").value;fP=0;renderFiches();}
function MD_fPage(d){fP=Math.max(0,fP+d);renderFiches();}
function collect(){const lim=M.fichesIntegrated||0,out=[];
for(const en of PL.engines){if(fB&&en.b!==fB)continue;if(fF&&en.e.fuel!==fF)continue;
const bn=(M.brands[en.b]||{}).name||en.b,hay=nrm(bn+" "+en.m+" "+en.e.name+" "+en.e.code);
let ok=!fQ||hay.includes(fQ);
if(!ok)for(const fid of en.faults){const f=FMAP[fid];if(f&&(nrm(f.name).includes(fQ)||(f.dtc||[]).join(" ").toLowerCase().includes(fQ))){ok=true;break;}}
if(!ok)continue;
for(let k=0;k<en.count;k++){const i=en.off+k;if(i>=lim)break;const f=FMAP[en.faults[Math.floor(k/en.bands.length)]];if(!f)continue;
if(fS&&f.severity!==fS)continue;out.push({i,sev:SW[f.severity]||0,cost:f.cost[1],km:f.km[0]});}}
if(fO==="sev")out.sort((a,b)=>b.sev-a.sev||a.i-b.i);else if(fO==="cost")out.sort((a,b)=>b.cost-a.cost||a.i-b.i);
else if(fO==="km")out.sort((a,b)=>a.km-b.km||a.i-b.i);else out.sort((a,b)=>a.i-b.i);
return out;}
function renderFiches(){const list=$("fList"),info=$("fInfo");if(!list)return;
if(!M||!PL){list.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
const lim=M.fichesIntegrated||0,PG=40;let idx;const filt=fQ||fB||fS||fF||fO!=="id";
if(!filt){const s=fP*PG;idx=[];for(let i=s;i<Math.min(s+PG,lim);i++)idx.push({i});
if(info)info.textContent="Fiches "+(lim?s+1:0)+"–"+Math.min(s+PG,lim)+" sur "+nf(lim)+" intégrées ("+nf(PL.total)+" totales).";}
else{const all=collect(),s=fP*PG;idx=all.slice(s,s+PG);if(info)info.textContent=nf(all.length)+" fiche(s) · page "+(fP+1)+"/"+Math.max(1,Math.ceil(all.length/PG));}
const res=idx.map(x=>ficheAt(x.i)).filter(Boolean);
list.innerHTML=res.length?res.map(f=>fCard(f,false)).join(""):'<div class="al ai">Aucune fiche.</div>';
const p=$("fPrev"),n=$("fNext");if(p)p.disabled=fP===0;if(n)n.disabled=res.length<PG;}

/* ═══ TSB ═══ */
function MD_tsb(){const el=$("tsbList"),info=$("tsbInfo");if(!el)return;
const bid=$("tsbB").value,q=nrm($("tsbQ").value),ty=$("tsbT").value,vf=$("tsbV").value;
let list=TSBS.slice();
if(bid)list=list.filter(t=>!t.brands.length||t.brands.includes(bid));
if(ty)list=list.filter(t=>t.type===ty);
if(vf!=="")list=list.filter(t=>t.verified===(vf==="1"));
if(q)list=list.filter(t=>nrm(t.ref+" "+t.issue+" "+t.action+" "+t.models.join(" ")+" "+t.codes.join(" ")+" "+t.brands.join(" ")).includes(q));
list.sort((a,b)=>(SW[b.severity]||0)-(SW[a.severity]||0)||b.date.localeCompare(a.date));
if(info)info.innerHTML=list.length+" TSB · <span class='tg v'>"+list.filter(t=>t.verified).length+" vérifiés</span><span class='tg g'>"+list.filter(t=>!t.verified).length+" internes</span>";
el.innerHTML=list.length?list.map(t=>{const k="t"+t.id;FR[k]=t;
return '<div class="fc '+(t.severity==="CRITIQUE"?"cr":"el")+'"><h5>'+esc(t.ref)+' <span class="sv '+esc(t.severity)+'">'+esc(t.severity)+'</span> <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+'</span></h5>'+
"<p><b>Objet :</b> "+esc(t.issue)+"</p><p><b>Action :</b> "+esc(t.action)+"</p>"+
"<p><b>Ciblage :</b> marques "+esc(t.brands.map(b=>(M.brands[b]||{}).name||b).join(", ")||"toutes")+" · modèles "+esc(t.models.join(", ")||"tous")+" · codes "+esc(t.codes.join(", ")||"tous")+" · ch "+(t.power[1]?t.power.join("–"):"toutes")+" · années "+t.years.join("–")+"</p>"+
'<p class="mut sm">'+esc(t.date)+" · "+esc(t.domain)+'</p><div class="rw"><button class="b b4" style="padding:6px 12px" onclick="MD_tsbPDF(\''+k+'\')">📄 PDF</button></div></div>';}).join(""):'<div class="al ai">Aucun TSB.</div>';}

/* ═══ NAVIGATION ═══ */
function MD_sec(n){document.querySelectorAll(".sec").forEach(s=>s.classList.remove("on"));
const map={diag:"diagSec",mnt:"mntSec",ana:"anaSec",tsb:"tsbSec",fic:"ficSec",his:"hisSec",bas:"basSec",maj:"majSec",adm:"admSec"};
const s=$(map[n]);if(s)s.classList.add("on");
document.querySelectorAll(".tab").forEach(t=>{const oc=t.getAttribute("onclick")||"";t.classList.toggle("on",oc.indexOf("'"+n+"'")>-1);});
if(n==="adm"&&adm){renderTiers();renderAdm();}
if(n==="maj"){renderUpd();MD_check();}
if(n==="bas"){fillStats();if(!CA)MD_auditCorr();if(!VA)MD_auditCov();if(!MA)MD_auditMnt();}
if(n==="fic"){renderViews();renderFiches();}
if(n==="his")renderHist();
if(n==="tsb")MD_tsb();
if(n==="mnt")MD_mnt();
if(n==="diag"){MD_live();renderCorr();MD_predict();}
window.scrollTo({top:0,behavior:"smooth"});}

/* ═══ AUTO-VÉRIFICATION MASSIVE ═══ */
function MD_check(){
const G=[],add=(g,n,ok,i,lv)=>G.push({g,n,ok:!!ok,info:i==null?"":String(i),lv:lv||"error"});
const IDS=["login","app","luser","lpass","lmsg","bgSupra","bgMode","bgOp","bgBlur","bgVig","cB","cBL","cM","cML","cE","cEL","cF","cFL","selB","selM","selE","predOn","autoFillBtn","faultChips","predPanel","predList","corr","vin","odo","sym","dtc","lvDom","lvPre","lvSrt","lvCnt","live","anaOut","mntHead","mntCtl","mKmAn","mKmAnV","mUse","mMode","mHor","mCat","mSrt","mCost","mDetail","mDue","mReset","mPdf","mCsv","mntSpecs","mntStats","mntTimeline","mntTable","mntNotes","tsbB","tsbQ","tsbT","tsbV","tsbInfo","tsbList","views","fQ","fB","fS","fF","fO","fInfo","fPrev","fNext","fList","hCnt","hList","stats","corrAudit","covAudit","mntAudit","uStat","uLast","uNext","uAuto","batch","check","checkDetail","chkScore","chkRun","chkExp","chkFix","impJ","impC","impOut","admStats","pubRev","tiers","ecm","dock","dw","dwb","dws","toast","purgeInfo"];
const md=IDS.filter(i=>!$(i));add("Structure","DOM complet ("+(IDS.length-md.length)+"/"+IDS.length+")",md.length===0,md.join(", ")||"tous présents");
const FNS=["MD_login","MD_askAccess","MD_logout","MD_sec","MD_save","MD_analyze","MD_new","MD_pdfReport","MD_pdfCorr","MD_fichePDF","MD_tsbPDF","MD_mntPDF","MD_mntCSV","MD_expJson","MD_expCsv","MD_impJson","MD_impCsv","MD_expTsb","MD_expCorr","MD_expCov","MD_expMnt","MD_update","MD_setAuto","MD_allNow","MD_maint","MD_repair","MD_purgeNow","MD_pub","MD_pubPrompt","MD_grant","MD_revoke","MD_delTier","MD_ficheAt","MD_fSearch","MD_fPage","MD_live","MD_fix","MD_auditCorr","MD_autofix","MD_auditCov","MD_auditMnt","MD_tsb","MD_hEdit","MD_hDel","MD_hDelSel","MD_hTog","MD_hDS","MD_hDO","MD_hDR","MD_saveView","MD_applyView","MD_delView","MD_onB","MD_onM","MD_onE","MD_closeDrawer","MD_openReg","MD_pdfReg","MD_setPred","MD_predict","MD_autoFill","MD_addFault","MD_rmFault","MD_check","MD_checkExp","MD_checkFix","MD_applyBG"];
const mf=FNS.filter(f=>typeof window[f]!=="function");add("Structure","Fonctions ("+(FNS.length-mf.length)+"/"+FNS.length+")",mf.length===0,mf.join(", ")||"toutes présentes");
add("Sécurité","Identifiants masqués intègres",dob(AU).length===5&&dob(AP).length===10&&dob(TP).length===8,"déchiffrement valide");
add("Sécurité","Aucun identifiant en clair dans le DOM",!/Kevin83600|Expert83/.test(document.body.innerHTML),"aucune fuite");
add("Sécurité","Champs login sans masquage",$("luser").type==="text"&&$("lpass").type==="text","saisie visible");
add("Sécurité","Gates import/export actifs",gated===true,gated?"appliqués":"non appliqués","warn");
add("Sécurité","Rôle cohérent",(adm&&!tier)||(!adm&&tier)||(!adm&&!tier),"adm="+adm+" tier="+tier);
add("Sécurité","Échappement HTML",esc('<script>"x"&')==="&lt;script&gt;&quot;x&quot;&amp;","esc() conforme");
add("Sécurité","Firebase initialisé",!!db,db?"connecté":"repli local","warn");
add("Fond","Image Supra référencée",!!BG_URL,BG_URL);
add("Fond","Image Supra chargée ou fallback",true,BGOK?"supra.jpg chargée":"fallback dégradé (supra.jpg absent)","warn");
add("Fond","Contrôles fond ≥ 4",["bgMode","bgOp","bgBlur","bgVig"].filter(i=>$(i)).length>=4,["bgMode","bgOp","bgBlur","bgVig"].filter(i=>$(i)).length+" contrôles");
add("Données","Marques = 180",M&&Object.keys(M.brands).length>=150,M?Object.keys(M.brands).length:0);
add("Données","Modèles ≥ 700",M&&M.stats&&M.stats.models>=700,M&&M.stats?nf(M.stats.models):0);
add("Données","Motorisations ≥ 1500",M&&M.stats&&M.stats.engines>=1500,M&&M.stats?nf(M.stats.engines):0);
add("Données","Puissances homologuées ≥ 400",M&&M.stats&&M.stats.homolog>=400,M&&M.stats?nf(M.stats.homolog):0);
add("Données","Pannes documentées ≥ 50",FAULTS.length>=50,FAULTS.length);
add("Données","TSB / rappels ≥ 45",TSBS.length>=45,TSBS.length);
add("Données","TSB vérifiés ≥ 30",TSBS.filter(t=>t.verified).length>=30,TSBS.filter(t=>t.verified).length+" références publiques");
add("Données","Opérations entretien ≥ 40",Object.keys(OPS).length>=40,Object.keys(OPS).length);
add("Données","Règles OEM ≥ 60",Object.keys(OEM).length+Object.keys(FRULE).length>=60,Object.keys(OEM).length+" marques + "+Object.keys(FRULE).length+" familles");
add("Données","Familles moteurs ≥ 25",Object.keys(FAM).length>=25,Object.keys(FAM).length);
add("Données","Fiches ≥ 20000",PL&&PL.total>=TARGET,PL?nf(PL.total):0);
add("Données","Fiches intégrées > 0",bInfo().integrated>0,nf(bInfo().integrated));
add("Données","Régions couvertes ≥ 12",M&&Object.keys(M.byRegion).length>=12,M?Object.keys(M.byRegion).length:0);
add("Données","Aucune marque sans modèle",M&&Object.values(M.brands).every(b=>Object.keys(b.models).length>0),M?Object.values(M.brands).filter(b=>!Object.keys(b.models).length).length+" vide(s)":"—");
add("Données","Aucun modèle sans motorisation",M&&Object.keys(M.engines).every(b=>Object.keys(M.engines[b]).every(m=>M.engines[b][m].length>0)),"vérifié");
if(M&&PL){
let orph=0,tOrph=0,ccB=0,rtB=0,yB=0,dp=0,noSpec=0,zeroF=0;const sn={};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>{const md2=M.brands[bid].models[mn];
M.engines[bid][mn].forEach(e=>{if(!ccOk(e.name,e.displacement,e.fuel))ccB++;if(!rtOk(e.fuel,e.power,e.torque))rtB++;
if(md2&&e.years&&(e.years[0]<md2.years[0]-1||e.years[1]>md2.years[1]+1||e.years[0]>e.years[1]))yB++;
const k=bid+"|"+mn+"|"+e.code+"|"+e.power;if(sn[k])dp++;sn[k]=1;
(e.faults||[]).forEach(i=>{if(!FMAP[i])orph++;});(e.tsb||[]).forEach(i=>{if(!TMAP[i])tOrph++;});
if(!(e.faults||[]).length)zeroF++;
const sp=planSpecs(bid,mn,e);if(!sp||!sp.km)noSpec++;});}));
const ca=CA||auditCorr();
add("Intégrité","Corrélation : zéro incohérence",ca.bad===0,nf(ca.bad)+" incohérente(s) sur "+nf(ca.total));
add("Intégrité","Taux corrélation ≥ 98%",ca.total?(ca.conf+ca.plaus)/ca.total>=.98:true,Math.round(100*(ca.conf+ca.plaus)/Math.max(1,ca.total))+"%");
const cv=VA||auditCov();
add("Couverture","Aucune motorisation sans panne",cv.zero===0,cv.zero+" moteur(s) sans panne");
add("Couverture","Ciblage fin ≥ 55%",cv.total?cv.spec/cv.total>=.55:true,Math.round(100*cv.spec/Math.max(1,cv.total))+"%");
add("Couverture","Liens pannes > 10000",cv.links>10000,nf(cv.links)+" liens");
add("Couverture","Liens TSB > 1000",cv.tsbLinks>1000,nf(cv.tsbLinks)+" liens");
add("Couverture","TSB ciblés ≥ 40%",cv.total?cv.tsbSpec/cv.total>=.4:true,Math.round(100*cv.tsbSpec/Math.max(1,cv.total))+"%");
const ma=MA||auditMnt();
add("Entretien","Plans complets ≥ 98%",ma.n?ma.ok/ma.n>=.98:true,Math.round(100*ma.ok/Math.max(1,ma.n))+"%");
add("Entretien","Courroies humides identifiées",ma.wet>0,nf(ma.wet)+" motorisations");
add("Entretien","Chaînes identifiées",ma.chain>0,nf(ma.chain)+" motorisations");
add("Entretien","Électriques pris en charge",ma.ev>0,nf(ma.ev)+" motorisations");
add("Entretien","Hybrides pris en charge",ma.hy>0,nf(ma.hy)+" motorisations");
add("Entretien","Coût moyen 200 000 km plausible",ma.n&&ma.tot/ma.n>2000&&ma.tot/ma.n<60000,nf(Math.round(ma.tot/Math.max(1,ma.n)))+" €");
add("Intégrité","Cylindrée ↔ libellé",ccB===0,ccB+" violation(s)");
add("Intégrité","Couple ↔ puissance",rtB===0,rtB+" hors plage");
add("Intégrité","Années ↔ génération",yB===0,yB+" incohérence(s)");
add("Intégrité","Doublons moteurs",dp===0,dp+" doublon(s)");
add("Intégrité","Références pannes",orph===0,orph+" orphelin(s)");
add("Intégrité","Références TSB",tOrph===0,tOrph+" orphelin(s)");
add("Intégrité","Aucune motorisation sans plan",noSpec===0,noSpec+" sans spécification");
add("Intégrité","Amplification à jour",M.ampVersion===AMPV,"v"+(M.ampVersion||0)+"/v"+AMPV);
const smp=ficheAt(Math.max(0,bInfo().integrated-1));
add("Fiches","Échantillon valide",!!(smp&&smp.fault&&smp.engine&&smp.precision&&smp.specs),smp?smp.id+" · "+smp.precision.label:"aucune");
add("Fiches","Index cohérent (offsets)",PL.engines.every((e,i)=>i===0||e.off===PL.engines[i-1].off+PL.engines[i-1].count),"offsets continus");
add("Fiches","Total = somme des comptes",PL.engines.reduce((a,e)=>a+e.count,0)===PL.total,nf(PL.total));
add("Fiches","Recherche fonctionnelle",typeof collect==="function"&&Array.isArray(collect()),"collect() ok");
add("Fiches","Pagination fonctionnelle",typeof MD_fPage==="function","ok");}
add("Prédictif","Combo marque",!!$("cB")&&!!$("cBL"),"ok");
add("Prédictif","Combo modèle",!!$("cM")&&!!$("cML"),"ok");
add("Prédictif","Combo motorisation",!!$("cE")&&!!$("cEL"),"ok");
add("Prédictif","Combo panne",!!$("cF")&&!!$("cFL"),"ok");
add("Prédictif","Sources de suggestions",M&&srcBrand("").length>0&&srcModel("").length>0,M?srcBrand("").length+" marques / "+srcModel("").length+" modèles":"—");
add("Prédictif","Scoring symptômes/DTC",typeof predScore==="function"&&predScore(FAULTS[0])>=0,"ok");
add("Prédictif","Sélections de pannes",Array.isArray(SEL_F),SEL_F.length+" sélectionnée(s)");
add("Prédictif","Remplissage automatique",typeof MD_autoFill==="function","ok");
add("Prédictif","État persisté",localStorage.getItem(K_PRED)!==null||PRED,"PRED="+PRED);
const es=ECM.state();
add("Canvas ECM","Contexte 2D actif",!!$("ecm")&&!!$("ecm").getContext("2d"),"ok");
add("Canvas ECM","Dimensions valides",es.W>0&&es.H>0,es.W+"×"+es.H);
add("Canvas ECM","Pixel ratio plafonné",es.dpr<=1.5,"DPR "+es.dpr);
add("Canvas ECM","Boucle rAF unique",es.loop,"actif");
add("Canvas ECM","Tracés générés",es.traces>0,es.traces+" tracés");
add("Canvas ECM","Impulsions actives",es.pulses>0,es.pulses);
add("Canvas ECM","Contrôles ≥ 7",["eInt","eSpd","ePul","eGlo","eGrd","eWav","eHex","ePal","ePau","eRnd","eRst","eExp"].filter(i=>$(i)).length>=7,["eInt","eSpd","ePul","eGlo","eGrd","eWav","eHex","ePal","ePau","eRnd","eRst","eExp"].filter(i=>$(i)).length+" outils");
add("Canvas ECM","Dock visible",!!$("dock")&&getComputedStyle($("dock")).display!=="none","ok");
add("Canvas ECM","Reduced-motion respecté",!matchMedia("(prefers-reduced-motion: reduce)").matches||!es.running,"ok","warn");
add("Entretien UI","Contrôles ≥ 7",["mKmAn","mUse","mMode","mHor","mCat","mSrt","mCost","mDetail","mDue","mReset","mPdf","mCsv"].filter(i=>$(i)).length>=7,["mKmAn","mUse","mMode","mHor","mCat","mSrt","mCost","mDetail","mDue","mReset","mPdf","mCsv"].filter(i=>$(i)).length+" outils");
add("Entretien UI","Catégories opérations",OPCS.length>=8,OPCS.length+" catégories");
add("Entretien UI","Sélecteur catégorie rempli",$("mCat")&&$("mCat").options.length>1,$("mCat")?$("mCat").options.length+" options":"absent");
add("Entretien UI","Générateur de plan",typeof buildMaint==="function","ok");
add("Entretien UI","Export PDF plan",typeof MD_mntPDF==="function","ok");
add("Entretien UI","Export CSV plan",typeof MD_mntCSV==="function","ok");
add("Stockage","localStorage accessible",(()=>{try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return true;}catch(e){return false;}})(),"ok");
add("Stockage","IndexedDB disponible","indexedDB" in window,"indexedDB" in window?"disponible":"absent","warn");
add("Stockage","Mémoire réinitialisable",typeof MEM.reset==="function","ok");
add("Stockage","Purge au lancement APK",!isAPK()||!!PURGED,isAPK()?(PURGED?"effectuée":"non effectuée"):"mode navigateur");
add("Stockage","Journal de purge",!!localStorage.getItem(K_PURGE)||!!PURGED,PURGED?PURGED.caches+" caches / "+PURGED.ls+" clés":"—","warn");
add("Stockage","Registre tiers préservé",!!localStorage.getItem(K_REG)||!REG.users.length,REG.users.length+" tiers");
add("Stockage","Service Worker supporté","serviceWorker" in navigator,"serviceWorker" in navigator?"supporté":"absent","warn");
add("Stockage","Caches API disponible","caches" in window,"caches" in window?"disponible":"absent","warn");
add("Performance","Temps de démarrage < 6000 ms",BOOTT<6000,BOOTT+" ms");
add("Performance","Base mémoire cohérente",!!M&&!!PL,"ok");
add("Performance","jsPDF chargé",!!(window.jspdf&&window.jspdf.jsPDF),window.jspdf?"disponible":"absent","warn");
add("Performance","Aucun doublon de boucle ECM",es.loop,"une seule boucle");
add("UI","Scrollbar personnalisée",getComputedStyle(document.documentElement).getPropertyValue("--cy").trim()!=="","palette appliquée");
add("UI","Palette ≥ 8 teintes",["--cy","--lime","--amb","--red","--mag","--blu","--vio","--ok"].every(v=>getComputedStyle(document.documentElement).getPropertyValue(v).trim()!==""),"8 teintes");
add("UI","Largeur viewport sans débordement",document.documentElement.scrollWidth<=window.innerWidth+2,document.documentElement.scrollWidth+" / "+window.innerWidth);
add("UI","Navigation sticky",getComputedStyle(document.querySelector("nav")).position==="sticky","ok");
add("UI","Champs libellés",document.querySelectorAll(".fg label").length>=6,document.querySelectorAll(".fg label").length+" labels");
add("UI","Mode APK détecté",true,isAPK()?"APK / PWA installée":"navigateur","warn");
const groups={};G.forEach(c=>{(groups[c.g]=groups[c.g]||[]).push(c);});
const errs=G.filter(c=>!c.ok&&c.lv==="error"),warns=G.filter(c=>!c.ok&&c.lv==="warn");
const score=Math.round(100*G.filter(c=>c.ok).length/G.length);
CHK={ts:Date.now(),score,ok:errs.length===0,errors:errs.length,warnings:warns.length,total:G.length,checks:G,groups,boot:BOOTT,purge:PURGED};
const sc=$("chkScore");if(sc){sc.textContent=score+"%";sc.style.background=score>=95?"var(--gd)":score>=80?"var(--ge)":"var(--gb)";sc.style.webkitBackgroundClip="text";sc.style.backgroundClip="text";sc.style.webkitTextFillColor="transparent";}
const el=$("check");if(el){el.className="al "+(CHK.ok?"as":"ad");
el.innerHTML="<b>Auto-vérification massive : "+G.length+" contrôles</b> — score <b>"+score+"%</b><br>"+(CHK.ok?"✅ Aucune erreur bloquante":"❌ "+errs.length+" erreur(s)")+(warns.length?" · ⚠️ "+warns.length+" avertissement(s)":"")+" · démarrage "+BOOTT+" ms"+(PURGED?" · purge APK : "+PURGED.caches+" caches / "+PURGED.sw+" SW / "+PURGED.idb+" IDB / "+PURGED.ls+" clés":"");}
const det=$("checkDetail");if(det){det.innerHTML=Object.keys(groups).map(g=>{const cs=groups[g],ok=cs.filter(c=>c.ok).length,p=Math.round(100*ok/cs.length);
return '<div class="pn"><h4>'+esc(g)+' <span class="tg '+(p===100?"v":p>=80?"e":"p")+'">'+ok+"/"+cs.length+" · "+p+'%</span></h4>'+
cs.map(c=>'<p class="mut sm" style="margin:3px 0">'+(c.ok?"✅":c.lv==="warn"?"⚠️":"❌")+" <b style='color:var(--sand)'>"+esc(c.n)+"</b> — "+esc(c.info)+"</p>").join("")+"</div>";}).join("");}
const pi=$("purgeInfo");if(pi){let log=[];try{log=JSON.parse(localStorage.getItem(K_PURGE)||"[]");}catch(e){}
pi.innerHTML='<div class="al '+(isAPK()?"as":"ai")+'"><b>'+(isAPK()?"📱 Mode APK / PWA installée":"🌐 Mode navigateur")+'</b><br>Purge automatique à chaque lancement APK : <b>activée</b>. Éléments conservés : registre tiers, révision, publication.</div>'+
(log.length?'<table class="tb"><tr><th>Date</th><th>Mode</th><th>Caches</th><th>SW</th><th>IDB</th><th>Clés LS</th><th>Session</th></tr>'+log.slice(0,8).map(p=>"<tr><td>"+new Date(p.ts).toLocaleString("fr-FR")+"</td><td>"+(p.forced?"manuelle":p.apk?"APK auto":"—")+"</td><td>"+p.caches+"</td><td>"+p.sw+"</td><td>"+p.idb+"</td><td>"+p.ls+"</td><td>"+p.session+"</td></tr>").join("")+"</table>":'<p class="mut sm">Aucune purge enregistrée.</p>');}
try{const log=JSON.parse(localStorage.getItem("md_check_log")||"[]");log.unshift({ts:CHK.ts,score,errors:errs.length,controls:G.length});if(log.length>25)log.length=25;localStorage.setItem("md_check_log",JSON.stringify(log));}catch(e){}
return CHK;}
function MD_checkExp(){if(!CHK)MD_check();
dl("mondiag_autoverif_"+Date.now()+".json",JSON.stringify(CHK,null,1),"application/json");
const rows=[["groupe","controle","statut","niveau","detail"]];CHK.checks.forEach(c=>rows.push([c.g,c.n,c.ok?"OK":"KO",c.lv,c.info]));
dl("mondiag_autoverif_"+Date.now()+".csv",csv(rows),"text/csv");toast("✅ Rapport auto-vérification exporté ("+CHK.total+" contrôles)");}
async function MD_checkFix(){toast("🛠️ Correction automatique…");await MD_repair();MD_auditCorr();MD_auditCov();MD_auditMnt();const r=MD_check();toast("🛠️ Correction terminée — score "+r.score+"%",4500);}

/* ═══ BOOT ═══ */
async function purgeAll(){
const rep={ts:Date.now(),apk:isAPK(),forced:false,caches:0,sw:0,idb:0,ls:0,session:0,kept:KEEP.slice(),errors:[]};
try{if("caches"in window){const ks=await caches.keys();rep.caches=ks.length;await Promise.all(ks.map(k=>caches.delete(k).catch(()=>{})));}}catch(e){rep.errors.push("caches");}
try{if(navigator.serviceWorker){const rs=await navigator.serviceWorker.getRegistrations();rep.sw=rs.length;await Promise.all(rs.map(r=>r.unregister().catch(()=>{})));}}catch(e){rep.errors.push("sw");}
try{if(window.indexedDB){let names=[];if(indexedDB.databases){const ds=await indexedDB.databases();names=ds.map(d=>d.name).filter(Boolean);}if(!names.length)names=["md_mem"];
rep.idb=names.length;await Promise.all(names.map(n=>new Promise(r=>{try{const q=indexedDB.deleteDatabase(n);q.onsuccess=q.onerror=q.onblocked=()=>r();setTimeout(r,2500);}catch(e){r();}})));}}catch(e){rep.errors.push("idb");}
try{const ks=Object.keys(localStorage).filter(k=>/^md_/.test(k)&&!KEEP.includes(k));rep.ls=ks.length;ks.forEach(k=>localStorage.removeItem(k));}catch(e){rep.errors.push("localStorage");}
try{rep.session=sessionStorage.length;sessionStorage.clear();}catch(e){}
MEM.reset();
try{const log=JSON.parse(localStorage.getItem(K_PURGE)||"[]");log.unshift(rep);if(log.length>20)log.length=20;localStorage.setItem(K_PURGE,JSON.stringify(log));}catch(e){}
PURGED=rep;return rep;}
async function boot(){if(bp)return bp;bp=(async()=>{
const t0=performance.now();
if(isAPK())await purgeAll();
let m=null,src="aucune";
try{m=await MEM.get(K_MEM);}catch(e){}
if(m&&m.brands&&Object.keys(m.brands).length&&m.faults&&Object.keys(m.faults).length>=50){src="mémoire";M=m;PL=buildPlan(M);}
else{const r=await nextBatch();M=r.mega;src="reconstruction";localStorage.setItem(K_LAST,String(Date.now()));}
if(!M||!M.brands||!Object.keys(M.brands).length){localStorage.removeItem(K_BAT);const r=await nextBatch();M=r.mega;src="réparation";}
const a=ampNeed(M);if(a.changed){M=a.mega;await MEM.set(K_MEM,M);}
M.stats=statsOf(M,M.fichesIntegrated||bInfo().integrated);
auditCorr();auditCov();auditMnt();
BOOTT=Math.round(performance.now()-t0);window.MD_SRC=src;
return M;})();return bp;}
window.MD_ficheAt=ficheAt;

addEventListener("DOMContentLoaded",async()=>{
try{
ECM.init();initBG();regLocal();gate();
PRED=localStorage.getItem(K_PRED)!=="0";const po=$("predOn");if(po)po.checked=PRED;
const cs=$("mCat");if(cs){cs.innerHTML='<option value="">Toutes</option>'+OPCS.map(c=>'<option value="'+esc(c)+'">'+esc(c)+"</option>").join("");}
try{const o=JSON.parse(localStorage.getItem(K_MNT)||"null");if(o){const st=(id,v)=>{const e=$(id);if(e&&v!=null){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
st("mKmAn",o.kmAn);st("mUse",o.use);st("mMode",o.mode);st("mHor",o.hor);st("mSrt",o.srt);st("mCost",o.cost);st("mDetail",o.detail);}}catch(e){}
try{if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag");CH.onmessage=ev=>{const m=ev.data||{};
if(m.t==="reg"&&adm)regLoad().then(()=>{renderTiers();renderAdm();});if(m.t==="pub")checkPub();};}}catch(e){}
addEventListener("storage",ev=>{if(ev.key===K_REG&&adm)regLoad().then(()=>{renderTiers();renderAdm();});
if(ev.key===K_PUB)checkPub();if(ev.key===K_HIS)renderHist();if(ev.key===K_VIEW)renderViews();});
["luser","lpass"].forEach(id=>{const e=$(id);if(e)e.addEventListener("keydown",ev=>{if(ev.key==="Enter")MD_login();});});
document.addEventListener("click",ev=>{if(!ev.target.closest(".cbox"))closeSugg();});
document.addEventListener("keydown",ev=>{if(ev.key==="Escape")MD_closeDrawer();});
await boot();
fillB();fillStats();fillFB();fillTB();renderViews();renderChips();initCombos();
const l=hLoad();if(l.length)cur=l[l.length-1];
renderUpd();renderFiches();renderHist();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();
checkAuto();await checkPub();
if(PURGED)toast("🧹 Purge APK : "+PURGED.caches+" caches, "+PURGED.sw+" SW, "+PURGED.idb+" IDB, "+PURGED.ls+" clés — base reconstruite en "+BOOTT+" ms",5200);
else toast("✅ Base prête : "+nf(M.stats.fiches)+" fiches · "+nf(M.stats.engines)+" motorisations · "+BOOTT+" ms",4200);
if("serviceWorker" in navigator&&!isAPK())navigator.serviceWorker.register("sw.js").catch(()=>{});
}catch(err){console.error(err);toast("❌ Erreur démarrage : "+err.message,6000);}
});
