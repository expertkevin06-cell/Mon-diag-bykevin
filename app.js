/* ═══ MON DIAG v23 — LOGIQUE CORRIGÉE ═══ */
const FBC={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(FBC);db=firebase.firestore();}catch(e){db=null;}
const OBK=42,AU=[75,78,71,67,68],AP=[97,79,92,67,68,18,25,28,26,26],TP=[111,82,90,79,88,94,18,25];
const dob=a=>a.map(c=>String.fromCharCode(c^OBK)).join("");
const K_REG="md_tiers",K_PUB="md_pub",K_REV="md_rev",K_HIS="md_hist",K_BAT="md_batch",K_MEM="base",K_LAST="md_last",K_AUTO="md_auto",K_VIEW="md_views",K_PRED="md_pred",K_MNT="md_mnt",K_PURGE="md_purge_log";
const BATCH=1500,AMPV=23,TARGET=20000,IVL=15*24*3600*1000,KEEP=[K_REG,K_PUB,K_REV];
let user=null,adm=false,tier=false,cur=null,editId=null,ANA=null,REG={users:[]},PUB={rev:0,ts:0,note:""},CH=null,wd=null,bp=null,M=null,PL=null;
let fP=0,fQ="",fB="",fS="",fF="",fO="id",HS=new Set(),HD=null,FR={},FRN=0,CA=null,VA=null,MA=null,MNT=null,MNTSPEC=null,PRED=true,SEL_F=[],CB={act:-1,items:[]},CHK=null,PURGED=null,BOOTT=0;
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

/* ═══ FOND ECM ═══ */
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
st("eInt",62);st("eSpd",80);st("ePul",34);st("eWid",14);st("eGlo",1);st("eGrd",1);st("eWav",1);st("eHex",1);st("ePal","cy");sd=1;build();toast("↺ Fond réinitialisé");};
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
if(o.brands.length&&!o.brands.includes(b))return false;
if(o.models.length){const m=nrm(mn);if(!o.models.some(x=>{const t=nrm(x);return m===t||m.includes(t)||t.includes(m);}))return false;}
if(o.codes.length){const c=String(e.code||"").toUpperCase();if(!o.codes.some(k=>c.startsWith(String(k).toUpperCase())))return false;}
if(o.fuels.length&&!o.fuels.includes(e.fuel))return false;
const p=e.power||0;if(o.power[1]>0&&(p<o.power[0]||p>o.power[1]))return false;
const y=e.years||[2006,2027];if(y[1]<o.years[0]||y[0]>o.years[1])return false;
return true;}
const faultsFor=(b,mn,e)=>FAULTS.filter(f=>scope(f,b,mn,e)).map(f=>f.id);
const tsbFor=(b,mn,e)=>TSBS.filter(t=>scope(t,b,mn,e));
function prec(f){const eng=f.codes.length>0||(f.power[1]>0&&f.power[1]-f.power[0]<=60),mod=f.models.length>0,brd=f.brands.length>0;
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
const m={version:"md23",ampVersion:0,brands:{},byRegion:{},engines:{},faults:FMAP,tsb:TSBS,tsbByBrand:{},stats:{},fichesIntegrated:0};
CAT.forEach(b=>{m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.byRegion[b.region]=m.byRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models).forEach(mn=>{const md=b.models[mn];m.brands[b.id].models[mn]={years:md.years,segment:segL(md.seg),seg:md.seg};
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
Object.keys(m.brands).forEach(bid=>{const s=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>s.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>s.has(t.id));});
return m;}

/* ═══ PLAN ENTRETIEN ═══ */
function planSpecs(bid,mn,e){
if(!e)return null;
const sp=Object.assign({oil:"5W30 ACEA C3",cap:4.2,km:20000,mo:12,dist:"belt",distKm:120000,distMo:72,gear:"gboxm",gKm:120000,fuelKm:60000,sparkKm:60000,coolMo:60,note:""},OEM[bid]||{});
const fr=FRULE[e.family]||FRULE[String(e.code||"").replace(/[0-9].*$/,"")]||null;if(fr)Object.assign(sp,fr);
const f=e.fuel;
if(f==="Électrique"){sp.dist="none";sp.oil="—";sp.cap=0;sp.sparkKm=0;sp.fuelKm=0;sp.gear=sp.gear==="evred"?sp.gear:"evred";sp.gKm=sp.gKm||150000;sp.km=Math.max(sp.km,20000);}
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
(vis.length?vis.map(v=>{const i=MNT.visits.indexOf(MNT.visits.find(x=>x.km===v.km));
const done=o.odo&&v.km<=o.odo;
return '<tr class="mntrow'+(v.cr===3?" mt":"")+'" onclick="MD_mntVisit('+i+')"><td><b style="color:var(--sand)">'+nf(v.km)+' km</b>'+(done?' <span class="tg g">passé</span>':'')+(v.cr===3?' <span class="tg p">critique</span>':'')+'</td><td>'+v.mo+' mois<br><span class="sm mut">≈ '+Math.floor(v.mo/12)+' an'+(Math.floor(v.mo/12)>1?"s":"")+(v.mo%12?" "+v.mo%12+" mois":"")+'</span></td><td>'+
(o.detail?v.ops.map(op=>'<div class="sm" style="margin:2px 0"><span class="opchip '+(op.cr===3?"crit":op.cr===2?"hi":"")+'">'+esc(op.c)+'</span> '+esc(op.l)+(o.cost?' <span class="mut">('+nf(op.cost[0])+'–'+nf(op.cost[1])+' €)</span>':'')+'</div>').join("")
:v.ops.map(op=>'<span class="opchip '+(op.cr===3?"crit":op.cr===2?"hi":(op.c==="Hybride / HV"||op.c==="Électrique")?"ev":"")+'">'+esc(op.l)+"</span>").join(""))+
'</td>'+(o.cost?'<td><b style="color:var(--vio)">'+nf(v.cost[0])+'–'+nf(v.cost[1])+' €</b></td>':'')+'<td><button class="b b5" style="padding:5px 10px" onclick="event.stopPropagation();MD_mntVisit('+i+')">🔍</button></td></tr>';}).join("")
:'<tr><td colspan="5"><div class="al ai">Aucune échéance pour ces filtres.</div></td></tr>')+"</tbody>";}
if(notes){const ts=tsbFor(bid,mn,e).filter(t=>t.domain==="moteur"||t.domain==="transmission"||t.domain==="emission");
notes.innerHTML='<div class="pn"><h4>⚠️ Points de vigilance constructeur</h4><p class="mut sm">'+esc(sp.note||"Préconisations générales.")+"</p>"+
(ts.length?'<div style="margin-top:8px">'+ts.slice(0,4).map(t=>'<p class="mut sm" style="margin:5px 0"><b style="color:'+(t.severity==="CRITIQUE"?"var(--bad)":"var(--warn)")+'">'+esc(t.ref)+"</b> — "+esc(t.issue)+" → "+esc(t.action)+"</p>").join("")+"</div>":"")+
'<p class="mut sm" style="margin-top:8px">Intervalles indicatifs issus des préconisations constructeur ; le carnet d\'entretien et le VIN du véhicule priment. Coûts = fourchettes atelier indépendant, pièces et main-d\'œuvre incluses.</p></div>'+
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
line("Carburant : "+sp.fuel+" · "+(sp.declared?"puissance homologuée":"puissance dérivée")+" · généré le "+new Date().toLocaleString("fr-FR"),9);
line("Usage : "+({normal:"normal",city:"urbain intensif",severe:"sévère / charge",highway:"autoroute"})[o.use]+" · "+nf(o.kmAn)+" km/an · mode "+(o.mode==="prev"?"préventif atelier":"préconisation constructeur"),9);
line("SPÉCIFICATIONS CONSTRUCTEUR",11,"bold",[167,139,250]);
line("Huile : "+sp.oil+(sp.cap?" · "+sp.cap+" L":"")+" · vidange "+nf(sp.km)+" km / "+sp.mo+" mois",9);
line("Distribution : "+sp.distLabel+(sp.distKm?" · "+nf(sp.distKm)+" km / "+sp.distMo+" mois":"")+" · Transmission : "+sp.gearLabel+(sp.gKm?" · "+nf(sp.gKm)+" km":""),9);
line("Filtre carburant : "+(sp.fuelKm?nf(sp.fuelKm)+" km":"—")+" · Bougies : "+(sp.sparkKm?nf(sp.sparkKm)+" km":(sp.glowKm?"préchauffage "+nf(sp.glowKm)+" km":"—"))+" · LDR : "+sp.coolMo+" mois · Frein : "+sp.brakeMo+" mois",9);
if(sp.adblue)line("AdBlue : appoint "+nf(sp.adblue)+" km"+(sp.eolys?" · additif FAP "+nf(sp.eolys)+" km":""),9);
if(sp.hvcheck)line("Batterie HV : contrôle "+nf(sp.hvcheck)+" km"+(sp.hvcool?" · liquide HV "+nf(sp.hvcool)+" km":""),9);
if(sp.note)line("Vigilance : "+sp.note,9,"bold",[200,30,30]);
line("ÉCHÉANCIER COMPLET",11,"bold",[167,139,250]);
MNT.visits.forEach(v=>{line("▸ "+nf(v.km)+" km  (≈ "+v.mo+" mois)  —  "+nf(v.cost[0])+"–"+nf(v.cost[1])+" €"+(v.cr===3?"  [CRITIQUE]":""),9,"bold",v.cr===3?[200,30,30]:[20,20,20]);
v.ops.forEach(op=>line("    • "+op.l+"  ("+op.c+")  "+nf(op.cost[0])+"–"+nf(op.cost[1])+" €",8));});
line("COÛT CUMULÉ "+nf(o.hor)+" KM : "+nf(MNT.total[0])+"–"+nf(MNT.total[1])+" €",11,"bold",[20,140,90]);
line("Coût moyen : "+nf(Math.round(MNT.total[1]/o.hor*1000))+" € / 1 000 km. Intervalles indicatifs : le carnet d'entretien et le VIN priment. Fourchettes atelier indépendant, pièces + main-d'œuvre.",8);
doc.save("MonDiag_Entretien_"+slg(sp.model)+"_"+o.hor+".pdf");toast("✅ PDF plan d'entretien téléchargé");}
function MD_mntCSV(){
if(!MNT){toast("⚠️ Sélectionnez un véhicule");return;}
const sp=MNTSPEC,o=MNT.opts,rows=[["marque","modele","motorisation","code","carburant","huile","intervalle_km","intervalle_mois","distribution","transmission","km","echeance_mois","categorie","operation","cout_min","cout_max","criticite"]];
MNT.visits.forEach(v=>v.ops.forEach(op=>rows.push([M.brands[sp.brand].name,sp.model,sp.engine,sp.code,sp.fuel,sp.oil,sp.km,sp.mo,sp.distLabel,sp.gearLabel,v.km,v.mo,op.c,op.l,op.cost[0],op.cost[1],op.cr===3?"critique":op.cr===2?"important":"courant"])));
dl("mondiag_entretien_"+slg(sp.model)+".csv",csv(rows),"text/csv");toast("✅ CSV plan d'entretien exporté");}
function auditMnt(){const rows=[];let n=0,ok=0,wet=0,chain=0,ev=0,hy=0,tot=0;
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{n++;
const sp=planSpecs(bid,mn,e);if(!sp){rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,oil:"—",km:0,dist:"—",gear:"—",visits:0,cost:0,ok:false});return;}
const p=buildMaint(sp,{kmAn:15000,use:"normal",mode:"oem",hor:200000,cat:"",srt:"km",cost:true,detail:false,due:false,odo:0});
const nv=p?p.visits.length:0,cost=p?p.total[1]:0;
if(nv>=6&&sp.km>0)ok++;
if(sp.dist==="wet")wet++;if(sp.dist==="chain")chain++;if(sp.fuel==="Électrique")ev++;if(sp.fuel==="Hybride"||sp.fuel==="Hybride rechargeable")hy++;
tot+=cost;
rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,oil:sp.oil,km:sp.km,dist:sp.distLabel,gear:sp.gearLabel,visits:nv,cost,ok:nv>=6&&sp.km>0});})));
MA={n,ok,wet,chain,ev,hy,tot,rows};return MA;}
function MD_auditMnt(){if(!M){toast("❌ Base non chargée");return;}const a=auditMnt(),el=$("mntAudit"),p=a.n?Math.round(100*a.ok/a.n):0;
let h='<div class="al '+(p>=98?"as":"aw")+'"><b>'+nf(a.n)+" motorisations</b> — plans complets ≥6 révisions : <b>"+p+"%</b><br>Coût cumulé moyen 200 000 km : <b>"+nf(Math.round(a.tot/Math.max(1,a.n)))+" €</b></div>"+
'<div class="grid"><div class="st"><b>'+nf(a.ok)+'</b>Plans complets</div><div class="st"><b>'+nf(a.wet)+'</b>Courroie humide</div><div class="st"><b>'+nf(a.chain)+'</b>Chaîne</div><div class="st"><b>'+nf(a.ev)+'</b>Électriques</div><div class="st"><b>'+nf(a.hy)+'</b>Hybrides</div><div class="st"><b>'+p+'%</b>Couverture</div></div>';
const bad=a.rows.filter(r=>!r.ok).slice(0,15);
if(bad.length){h+='<div class="pn"><h4>⚠️ Plans incomplets (15 premiers)</h4>'+bad.map(r=>'<p class="mut sm" style="margin:5px 0"><b style="color:var(--sand)">'+esc(r.brand)+" "+esc(r.model)+"</b> · "+esc(r.engine)+" — "+r.visits+" révisions</p>").join("")+"</div>";}
if(el)el.innerHTML=h;toast("🔧 Audit entretien : "+p+"% de plans complets",4000);MD_check();}
function MD_expMnt(){if(!MA)auditMnt();const rows=[["marque","modele","motorisation","code","carburant","huile","intervalle_km","distribution","transmission","revisions_200000","cout_max_200000","plan_complet"]];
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
fault:f,precision:pr,verified:!!t,tsbRef:t?t.ref:null,source:t?"Campagne/rappel public "+t.ref:(e.declared?"Puissance homologuée modèle × panne documentée":"Corrélation experte — à confirmer par VIN/TSB"),specs:planSpecs(bid,mn,e)};}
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
add("Couverture pannes ciblées",nF>0,nF+" panne(s) applicable(s)",10,nF===0);
add("Couverture TSB/rappels",true,nT+" TSB/rappel(s) applicable(s)",4,true);
const sp=planSpecs(bid,mn,e);
add("Plan d'entretien disponible",!!sp&&sp.km>0,sp?("huile "+sp.oil+" · "+nf(sp.km)+" km/"+sp.mo+" mois"):"absent",8,!sp);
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
if(adm){renderTiers();renderAdm();}if(tier)watch();checkPub();MD_check();MD_live();renderCorr();renderHist();MD_tsb();MD_mnt();}
function MD_logout(){user=null;adm=false;tier=false;if(wd){clearInterval(wd);wd=null;}
document.querySelectorAll(".adm").forEach(el=>el.classList.add("hide"));$("app").classList.add("hide");$("login").classList.remove("hide");
$("luser").value="";$("lpass").value="";$("lmsg").innerHTML="";}
function watch(){if(wd)clearInterval(wd);wd=setInterval(async()=>{if(!tier||!user)return;await regLoad();const u=REG.users.find(x=>x.id===user.id);if(!u||u.status!=="granted"){toast("🚫 Accès révoqué. Déconnexion.",4000);MD_logout();}},12000);}
function renderAdm(){const el=$("admStats");if(!el)return;const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked").length;
el.innerHTML='<div class="grid"><div class="st"><b>'+g+'</b>Autorisés</div><div class="st"><b>'+p+'</b>En attente</div><div class="st"><b>'+r+'</b>Révoqués</div><div class="st"><b>'+(PUB.rev||0)+'</b>Révision</div></div>';
const pr=$("pubRev");if(pr)pr.textContent="Révision diffusée : "+(PUB.rev||0)+(PUB.note?" · "+PUB.note:"");}
function renderTiers(){const el=$("tiers");if(!el)return;if(!REG.users.length){el.innerHTML='<div class="al ai">Aucun tiers enregistré.</div>';return;}
el.innerHTML=REG.users.map(u=>'<div class="hr" style="cursor:default"><div class="gr"><b>'+esc(u.name)+"</b> · "+(u.status==="granted"?"✅ Autorisé":u.status==="pending"?"⏳ En attente":"🚫 Révoqué")+" · "+new Date(u.ts).toLocaleDateString("fr-FR")+"</div><div>"+
(u.status!=="granted"?'<button class="b b2" style="padding:6px 12px" onclick="MD_grant(\''+esc(u.id)+'\')">Autoriser</button>':'<button class="b b3" style="padding:6px 12px" onclick="MD_revoke(\''+esc(u.id)+'\')">Révoquer</button>')+
' <button class="b b4" style="padding:6px 12px" onclick="MD_delTier(\''+esc(u.id)+'\')">Suppr.</button></div></div>').join("");}
async function MD_grant(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="granted";u.at=null;await regSave();renderTiers();renderAdm();toast("✅ Autorisé : "+u.name);}
async function MD_revoke(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="revoked";await regSave();renderTiers();renderAdm();toast("🚫 Révoqué : "+u.name);}
async function MD_delTier(id){await regLoad();REG.users=REG.users.filter(x=>x.id!==id);await regSave();renderTiers();renderAdm();toast("🗑️ Tiers supprimé");}
async function MD_pub(note){if(!adm){toast("❌ Réservé admin");return;}PUB.rev=(PUB.rev||0)+1;PUB.ts=Date.now();PUB.note=note||"";await regSave();bc({t:"pub",rev:PUB.rev});renderAdm();toast("📡 Diffusé rév "+PUB.rev,3500);}
function MD_pubPrompt(){const n=prompt("Note de diffusion :","Méga-base v23");if(n===null)return;MD_pub(n);}
async function checkPub(){await regLoad();const l=+(localStorage.getItem(K_REV)||0);if((PUB.rev||0)>l){localStorage.setItem(K_REV,String(PUB.rev));await applyBatch("Diffusion admin rév "+PUB.rev);return true;}return false;}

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
dl("mondiag_motorisations.csv",csv(rows),"text/csv");toast("✅ Export CSV motorisations + entretien");}
function MD_impJson(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");
M=m;PL=buildPlan(m);M.stats=statsOf(m,m.fichesIntegrated||0);await MEM.set(K_MEM,m);fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_mnt();MD_predict();MD_check();toast("✅ Import appliqué");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);}
function MD_impCsv(el){if(el)el.value="";toast("❌ Import CSV non disponible : utilisez Import JSON");}
function MD_expTsb(){const rows=[["reference","type","verifie","marques","modeles","codes","carburants","ch_min","ch_max","an_min","an_max","objet","severite","date","action","domaine"]];
TSBS.forEach(t=>rows.push([t.ref,t.type,t.verified?"oui":"non",t.brands.join("|"),t.models.join("|"),t.codes.join("|"),t.fuels.join("|"),t.power[0],t.power[1],t.years[0],t.years[1],t.issue,t.severity,t.date,t.action,t.domain]));
dl("mondiag_tsb.csv",csv(rows),"text/csv");toast("✅ Export TSB : "+TSBS.length+" entrées");}

/* ═══ MAJ ═══ */
const uInfo=()=>{const last=+(localStorage.getItem(K_LAST)||0),auto=localStorage.getItem(K_AUTO)!=="0",now=Date.now();return{last,auto,next:last?last+IVL:now,due:now>=(last?last+IVL:now)};};
function MD_setAuto(v){localStorage.setItem(K_AUTO,v?"1":"0");renderUpd();toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}
function renderUpd(){const i=uInfo();
const a=$("uLast"),b=$("uNext"),c=$("uAuto"),d=$("uStat");
if(a)a.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";
if(b)b.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";
if(c)c.checked=i.auto;
if(d){d.className="al "+(i.due?"aw":"as");d.innerHTML=i.due?"⚠️ Mise à jour disponible.":"✅ À jour — prochaine auto dans "+Math.max(0,Math.ceil((i.next-Date.now())/864e5))+" j.";}
const el=$("batch");if(el){const x=bInfo();
el.innerHTML='<div class="al '+(x.remaining===0?"as":"ai")+'"><b>🧬 Lots de '+BATCH+' fiches</b><br>Lot <b>'+x.batch+"</b>/"+x.batchesTotal+" — <b>"+nf(x.integrated)+"</b>/"+nf(x.total)+" (<b>"+x.percent+"%</b>)"+(x.remaining>0?"<br>Reste <b>"+nf(x.remaining)+"</b> fiches.":"<br>✅ Méga-base complète intégrée.")+'</div><div style="background:var(--ink2);border:1px solid var(--line);border-radius:9px;height:13px;overflow:hidden;margin:8px 0"><div style="width:'+x.percent+'%;height:100%;background:var(--ga);transition:width .5s"></div></div>';}}
async function applyBatch(label){toast("🧬 "+label+" :
