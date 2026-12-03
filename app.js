/* ═══════════ MON DIAG v20 — saisie PRÉDICTIVE + méga-base ciblée ═══════════ */
const FBC={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(FBC);db=firebase.firestore();}catch(e){db=null;}
const OBK=42,AU=[75,78,71,67,68],AP=[97,79,92,67,68,18,25,28,26,26],TP=[111,82,90,79,88,94,18,25];
const dob=a=>a.map(c=>String.fromCharCode(c^OBK)).join("");
const K_REG="md_tiers",K_PUB="md_pub",K_REV="md_rev",K_HIS="md_hist",K_BAT="md_batch",K_MEM="base",K_LAST="md_last",K_AUTO="md_auto",K_VIEW="md_views",K_PRED="md_pred";
const BATCH=1500,AMPV=20,TARGET=20000,IVL=15*24*3600*1000;
let user=null,adm=false,tier=false,cur=null,editId=null,ANA=null,REG={users:[],log:[]},PUB={rev:0,ts:0,note:""},CH=null,wd=null,bp=null,M=null,PL=null;
let fP=0,fQ="",fB="",fS="",fF="",fO="id",HS=new Set(),HD=null,FR={},FRN=0,CA=null,VA=null;
let PRED=true,SEL_F=[],CB={act:-1,items:[]};
const SW={CRITIQUE:4,"Élevée":3,Moyenne:2,Faible:1};
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const slg=s=>String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");
const nf=n=>Number(n||0).toLocaleString("fr-FR");
const $=id=>document.getElementById(id);
const nrm=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function toast(m,ms,lb,fn){const t=$("toast");if(!t)return;t.innerHTML="";t.appendChild(document.createTextNode(m));if(lb&&fn){const b=document.createElement("button");b.textContent=lb;b.onclick=()=>{t.style.display="none";fn();};t.appendChild(b);}t.style.display="flex";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",ms||3200);}
function dl(n,txt,mime){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:mime||"text/plain"}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000);}
const csv=r=>r.map(x=>x.map(v=>'"'+String(v==null?"":v).replace(/"/g,'""')+'"').join(",")).join("\n");
const bc=m=>{try{if(CH)CH.postMessage(m);}catch(e){}};

/* ═══ FOND CANVAS ECM ═══ */
const ECM=(()=>{let cv,cx,W,H,DR,raf=null,run=true,tr=[],pu=[],hx=[],sd=1,t0=performance.now(),lt=t0;
const P={i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"cy"};
const PAL={cy:{t:"#22d3ee",p:"#a3e635",a:"#22d3ee",b:"#e879f9",c:"#f59e0b"},am:{t:"#f59e0b",p:"#ef4444",a:"#f59e0b",b:"#ef4444",c:"#22d3ee"},li:{t:"#a3e635",p:"#22d3ee",a:"#a3e635",b:"#22d3ee",c:"#e879f9"},mg:{t:"#e879f9",p:"#38bdf8",a:"#e879f9",b:"#38bdf8",c:"#a3e635"}};
const rn=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296;};
function build(){tr=[];const mx=W/2,my=H/2;for(let i=0;i<26;i++){const s=Math.floor(rn()*4);let x,y;if(s===0){x=rn()*W;y=-20;}else if(s===1){x=W+20;y=rn()*H;}else if(s===2){x=rn()*W;y=H+20;}else{x=-20;y=rn()*H;}
const pt=[[x,y]];let px=x,py=y;for(let k=0,n=3+Math.floor(rn()*3);k<n;k++){const tx=mx+(rn()-.5)*270,ty=my+(rn()-.5)*190;if(rn()<.5){px=tx;pt.push([px,py]);py=ty;pt.push([px,py]);}else{py=ty;pt.push([px,py]);px=tx;pt.push([px,py]);}}
pt.push([mx+(rn()-.5)*130,my+(rn()-.5)*90]);let ln=0;const sg=[];for(let k=1;k<pt.length;k++){const d=Math.hypot(pt[k][0]-pt[k-1][0],pt[k][1]-pt[k-1][1]);sg.push(d);ln+=d;}tr.push({pt,sg,ln});}
pu=[];for(let i=0;i<80;i++)pu.push({t:Math.floor(rn()*tr.length),u:rn(),v:.05+rn()*.13});
hx=[];for(let x=0;x<W;x+=26)hx.push({x,y:rn()*H,v:20+rn()*52,s:Math.floor(rn()*65536)});}
function rs(){DR=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DR;cv.height=H*DR;cv.style.width=W+"px";cv.style.height=H+"px";cx.setTransform(DR,0,0,DR,0,0);build();}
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
cx.globalAlpha=.35*I;for(let k=0;k<8;k++){const px=mx-76+k*152/7;cx.beginPath();cx.moveTo(px,my-55);cx.lineTo(px,my-67);cx.moveTo(px,my+55);cx.lineTo(px,my+67);cx.stroke();}
cx.globalAlpha=.85*I;cx.fillStyle=c.c;cx.font="700 20px monospace";cx.textAlign="center";cx.fillText("ECM",mx,my+6);cx.font="10px monospace";cx.fillText("ENGINE CONTROL MODULE",mx,my+24);cx.textAlign="left";cx.globalAlpha=1;
if(P.wav){const bh=62,by=H-bh-74;cx.globalAlpha=.5*I;cx.lineWidth=1.6;for(let w=0;w<2;w++){cx.strokeStyle=w?c.b:c.a;cx.beginPath();for(let x=0;x<=W;x+=4){const y=by+bh/2+Math.sign(Math.sin(x*.02+T*3*P.s+(w?Math.PI:0)))*(bh*.28)*(w?-1:1);x?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();}
cx.globalAlpha=.7*I;cx.fillStyle=c.a;cx.font="10px monospace";cx.fillText("CAN-H",10,by-6);cx.fillStyle=c.b;cx.fillText("CAN-L",60,by-6);cx.globalAlpha=1;}}
function init(){cv=$("ecm");if(!cv||!cv.getContext)return;cx=cv.getContext("2d");if(!cx)return;rs();
addEventListener("resize",()=>{clearTimeout(init._r);init._r=setTimeout(rs,150);});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)lt=performance.now();});
if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){run=false;const b=$("ePau");if(b)b.textContent="▶ Lecture";}
const bi=(id,f)=>{const e=$(id);if(e)e.addEventListener("input",f);};
bi("eInt",e=>P.i=e.target.value/100);bi("eSpd",e=>P.s=e.target.value/100);bi("ePul",e=>P.p=+e.target.value);bi("eWid",e=>P.w=e.target.value/10);
bi("eGlo",e=>P.glo=e.target.checked?1:0);bi("eGrd",e=>P.grd=e.target.checked?1:0);bi("eWav",e=>P.wav=e.target.checked?1:0);bi("eHex",e=>P.hex=e.target.checked?1:0);bi("ePal",e=>P.pal=e.target.value);
const pb=$("ePau");if(pb)pb.onclick=()=>{run=!run;pb.textContent=run?"⏸ Pause":"▶ Lecture";if(run)lt=performance.now();};
const rb=$("eRnd");if(rb)rb.onclick=()=>{sd=(Math.random()*4294967296)>>>0;build();toast("🎲 Tracé ECM régénéré");};
const rr=$("eRst");if(rr)rr.onclick=()=>{Object.assign(P,{i:.62,s:.8,p:34,w:1.4,glo:1,grd:1,wav:1,hex:1,pal:"cy"});
const st=(id,v)=>{const e=$(id);if(e){if(e.type==="checkbox")e.checked=!!v;else e.value=v;}};
st("eInt",62);st("eSpd",80);st("ePul",34);st("eWid",14);st("eGlo",1);st("eGrd",1);st("eWav",1);st("eHex",1);st("ePal","cy");sd=1;build();toast("↺ Fond ECM réinitialisé");};
const ex=$("eExp");if(ex)ex.onclick=()=>{try{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="mondiag_ecm_"+Date.now()+".png";a.click();toast("✅ Fond ECM exporté en PNG");}catch(e){toast("❌ Export impossible");}};
if(!raf)raf=requestAnimationFrame(draw);}
return{init};})();

/* ═══ SEGMENTS & GARDE-FOUS ═══ */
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

/* ═══ CATALOGUE 180 MARQUES ═══ */
const SEED=[
"peugeot|Peugeot|France|Stellantis|FR|108:2014:2021:C;208:2012:2026:C;2008:2013:2026:U;308:2013:2026:K;3008:2016:2026:S;5008:2017:2026:7;508:2018:2026:B;Rifter:2018:2026:L;Partner:2008:2026:V;Traveller:2016:2026:M;e-208:2019:2026:Ce;e-2008:2019:2026:Ue;e-308:2022:2027:Ke;e-3008:2024:2027:Se;407:2006:2011:B;RCZ:2010:2015:Z",
"citroen|Citroën|France|Stellantis|FR|C1:2014:2021:C;C3:2016:2026:C;C3 Aircross:2017:2026:U;C4:2020:2026:K;C4 X:2022:2026:B;C5 Aircross:2018:2026:S;C5 X:2021:2026:B;Berlingo:2008:2026:L;SpaceTourer:2016:2026:M;ë-C4:2020:2026:Ke;ë-Berlingo:2021:2026:Le;Ami:2020:2026:Qe;C4 Cactus:2014:2020:K;C-Elysée:2012:2020:B;DS3:2010:2019:C",
"renault|Renault|France|Renault|FR|Twingo:2014:2024:C;Clio:2019:2026:C;Captur:2019:2026:U;Megane:2015:2022:K;Megane E-Tech:2022:2026:Ke;Scenic:2016:2022:M;Scenic E-Tech:2024:2027:Se;Kadjar:2015:2022:S;Austral:2022:2026:S;Arkana:2021:2026:X;Rafale:2024:2027:X;Espace:2023:2026:7;Zoe:2012:2024:Ce;Twingo Electric:2020:2024:Ce;5 E-Tech:2024:2027:Ce;Kangoo:2021:2026:V;Master:2019:2026:V;Trafic:2014:2026:V;Talisman:2015:2022:B;Koleos:2016:2022:S",
"ds|DS Automobiles|France|Stellantis|FR|DS 3:2015:2019:C;DS 3 Crossback:2018:2026:U;DS 4:2021:2026:K;DS 5:2015:2018:B;DS 7:2022:2026:S;DS 9:2020:2026:B",
"alpine|Alpine|France|Renault|FR|A110:2017:2026:Z;A290:2024:2027:Ce;A390:2025:2027:Xe",
"bugatti|Bugatti|France|VAG|FR|Veyron:2006:2015:H;Chiron:2016:2024:H;Tourbillon:2024:2027:Hh",
"pgo|PGO|France|Indépendant|FR|Cévennes:2010:2020:R;Hemera:2010:2020:Z","secma|Secma|France|Indépendant|FR|F16:2006:2024:R;Fun:2006:2020:T",
"venturi|Venturi|Monaco|Indépendant|FR|Fetish:2007:2015:Ze;Atlantique:2015:2020:Z",
"ligier|Ligier|France|Indépendant|FR|JS50:2014:2026:Q;JS60:2018:2026:Q;Pulse 3:2020:2026:Q",
"aixam|Aixam|France|Indépendant|FR|City:2013:2026:Q;Crossover:2018:2026:Q;e-City:2020:2026:Qe",
"chatenet|Chatenet|France|Indépendant|FR|CH30:2010:2022:Q;CH40:2015:2026:Q","microcar|Microcar|France|Indépendant|FR|M.Go:2016:2026:Q;Dué:2018:2026:Q;M.Cargo:2015:2026:V",
"bellier|Bellier|France|Indépendant|FR|Jade:2012:2024:Q;Opale:2015:2024:Q","gruau|Gruau|France|Indépendant|FR|Microbus:2015:2026:Ve;Electron:2018:2026:Ve",
"auverland|Auverland|France|Indépendant|FR|A3:2006:2018:T;A4:2006:2015:T","delage|Delage|France|Indépendant|FR|D12:2023:2027:Hh",
"heuliez|Heuliez|France|Indépendant|FR|Friendly:2008:2013:Ce;WX:2010:2015:W","bollore|Bolloré|France|Indépendant|FR|Bluecar:2011:2020:Ce;Bluesummer:2015:2023:Ce;Bluebus:2016:2026:We",
"hopium|Hopium|France|Indépendant|FR|Machina:2025:2027:Bh","namx|NamX|France|Indépendant|FR|HUV:2025:2027:Sh",
"volkswagen|Volkswagen|Allemagne|VAG|DE|Up!:2011:2023:C;Polo:2017:2026:C;Golf:2019:2026:K;Golf Variant:2019:2026:Y;Passat:2023:2026:B;Arteon:2017:2023:B;T-Roc:2017:2026:U;Taigo:2021:2026:X;T-Cross:2018:2026:U;Tiguan:2023:2026:S;Touareg:2018:2026:S;Touran:2015:2026:M;Multivan:2021:2026:M;Caddy:2020:2026:L;Transporter:2019:2026:V;ID.3:2020:2026:Ke;ID.4:2021:2026:Se;ID.5:2021:2026:Xe;ID.7:2024:2026:Be;ID.Buzz:2022:2026:Me;Scirocco:2008:2017:Z",
"audi|Audi|Allemagne|VAG|DE|A1:2018:2026:C;A3:2020:2026:K;A4:2024:2026:B;A5:2024:2026:B;A6:2018:2026:B;A7:2018:2026:B;A8:2017:2026:B;Q2:2016:2026:U;Q3:2018:2026:S;Q4 e-tron:2021:2026:Se;Q5:2024:2026:S;Q6 e-tron:2024:2026:Se;Q7:2019:2026:S;Q8:2018:2026:X;Q8 e-tron:2022:2026:Se;e-tron GT:2021:2026:Be;TT:2014:2023:Z;R8:2015:2023:H",
"bmw|BMW|Allemagne|BMW|DE|Série 1:2019:2026:K;Série 2:2021:2026:Z;Série 2 Active Tourer:2021:2026:M;Série 3:2019:2026:B;Série 4:2020:2026:Z;Série 5:2023:2026:B;Série 7:2022:2026:B;Série 8:2018:2026:G;X1:2022:2026:U;X2:2024:2026:X;X3:2024:2026:S;X4:2018:2026:X;X5:2023:2026:S;X6:2023:2026:X;X7:2022:2026:S;XM:2022:2026:Sh;iX1:2022:2026:Ue;iX3:2021:2026:Se;i4:2021:2026:Be;i5:2023:2026:Be;i7:2022:2026:Be;iX:2021:2026:Se;Z4:2019:2026:R;i3:2013:2022:Ce;Série 1 E87:2006:2013:K;Série 3 E90:2006:2013:B;X3 E83:2006:2010:S",
"mercedes|Mercedes-Benz|Allemagne|Mercedes|DE|Classe A:2018:2026:K;Classe B:2019:2026:M;Classe C:2021:2026:B;Classe E:2023:2026:B;Classe S:2020:2026:B;CLA:2019:2026:B;CLS:2018:2023:B;GLA:2020:2026:U;GLB:2019:2026:S;GLC:2022:2026:S;GLE:2019:2026:S;GLS:2019:2026:S;Classe G:2018:2026:T;EQA:2021:2026:Ue;EQB:2021:2026:Se;EQC:2019:2023:Se;EQE:2022:2026:Be;EQE SUV:2023:2026:Se;EQS:2021:2026:Be;EQS SUV:2022:2026:Se;AMG GT:2022:2026:Z;Classe V:2019:2026:M;Sprinter:2018:2026:V;Vito:2014:2026:V;Classe C W204:2007:2014:B;Classe E W212:2009:2016:B",
"porsche|Porsche|Allemagne|VAG|DE|911:2019:2026:Z;718 Cayman:2016:2026:Z;718 Boxster:2016:2026:R;Taycan:2019:2026:Be;Macan:2024:2026:S;Macan Electric:2024:2026:Se;Cayenne:2023:2026:S;Panamera:2023:2026:B",
"opel|Opel|Allemagne|Stellantis|DE|Corsa:2019:2026:C;Astra:2021:2026:K;Astra Sports Tourer:2021:2026:Y;Mokka:2020:2026:U;Crossland:2017:2026:U;Grandland:2017:2026:S;Insignia:2017:2022:B;Combo Life:2018:2026:L;Zafira Life:2019:2026:M;Corsa-e:2019:2026:Ce;Mokka-e:2020:2026:Ue;Astra Electric:2023:2026:Ke;Frontera:2024:2026:S;Adam:2013:2019:C",
"smart|Smart|Allemagne|Mercedes-Geely|DE|Fortwo:2014:2024:C;Forfour:2014:2021:C;#1:2022:2026:Ue;#3:2023:2026:Xe;#5:2024:2027:Se",
"maybach|Maybach|Allemagne|Mercedes|DE|S 580:2021:2026:B;GLS 600:2020:2026:S;EQS 680 SUV:2023:2026:Se",
"alpina|Alpina|Allemagne|BMW|DE|B3:2020:2026:B;B4:2021:2026:Z;B5:2020:2026:B;XB7:2020:2026:S;XD3:2018:2026:S",
"brabus|Brabus|Allemagne|Indépendant|DE|700:2018:2026:B;800:2021:2026:B","ruf|Ruf|Allemagne|Indépendant|DE|CTR:2017:2026:H;RGT:2018:2026:Z",
"wiesmann|Wiesmann|Allemagne|Indépendant|DE|MF4:2006:2014:R;Thunderball:2023:2027:Re","borgward|Borgward|Allemagne|Indépendant|DE|BX7:2016:2022:S;BX5:2017:2022:S",
"fiat|Fiat|Italie|Stellantis|IT|500:2015:2026:C;Panda:2011:2026:C;Tipo:2015:2026:K;500X:2014:2023:U;500L:2012:2022:M;500e:2020:2026:Ce;600e:2023:2026:Ue;Topolino:2023:2026:Qe;Ducato:2014:2026:V;Doblo:2010:2026:L;Punto:2006:2018:C;Grande Panda:2024:2027:C",
"alfa_romeo|Alfa Romeo|Italie|Stellantis|IT|Giulia:2016:2026:B;Stelvio:2017:2026:S;Tonale:2022:2026:S;Junior:2024:2026:U;Giulietta:2010:2020:K;MiTo:2008:2018:C;4C:2013:2020:Z",
"lancia|Lancia|Italie|Stellantis|IT|Ypsilon:2011:2026:C;Ypsilon EV:2024:2026:Ce;Delta:2008:2014:K",
"ferrari|Ferrari|Italie|Ferrari|IT|Roma:2020:2026:G;296 GTB:2022:2026:Hh;SF90:2019:2026:Hh;Purosangue:2022:2026:S;12Cilindri:2024:2027:G;Portofino:2017:2023:R;F8 Tributo:2019:2023:H;812:2017:2024:G",
"lamborghini|Lamborghini|Italie|VAG|IT|Huracán:2014:2024:H;Revuelto:2023:2027:Hh;Urus:2018:2026:S;Temerario:2024:2027:Hh;Aventador:2011:2022:H",
"maserati|Maserati|Italie|Stellantis|IT|Ghibli:2013:2023:B;Levante:2016:2026:S;Grecale:2022:2026:S;MC20:2021:2026:H;GranTurismo:2023:2026:G;Quattroporte:2013:2026:B",
"abarth|Abarth|Italie|Stellantis|IT|595:2016:2023:C;695:2016:2023:C;500e:2023:2026:Ce;600e:2024:2026:Ue;124 Spider:2016:2020:R",
"iveco|Iveco|Italie|Indépendant|IT|Daily:2014:2026:V;S-Way:2019:2026:W;eDaily:2022:2026:Ve",
"pagani|Pagani|Italie|Indépendant|IT|Huayra:2012:2024:H;Utopia:2023:2027:H;Zonda:2006:2019:H",
"de_tomaso|De Tomaso|Italie|Indépendant|IT|P72:2023:2027:H","bertone|Bertone|Italie|Indépendant|IT|GB110:2024:2027:H",
"dr_motor|DR Motor|Italie|Indépendant|IT|DR 3.0:2020:2026:C;DR 4.0:2017:2026:U;DR 5.0:2019:2026:S;DR 6.0:2022:2026:S",
"evo|EVO|Italie|Indépendant|IT|Evo3:2021:2026:C;Evo4:2022:2026:U;Evo6:2023:2026:S",
"jaguar|Jaguar|Royaume-Uni|Tata|UK|XE:2015:2024:B;XF:2015:2024:B;XJ:2009:2019:B;F-Type:2013:2024:Z;E-Pace:2017:2024:U;F-Pace:2016:2024:S;I-Pace:2018:2024:Se",
"land_rover|Land Rover|Royaume-Uni|Tata|UK|Defender:2020:2026:T;Discovery:2017:2026:S;Discovery Sport:2015:2026:S;Range Rover:2022:2026:S;Range Rover Sport:2022:2026:S;Range Rover Velar:2017:2026:S;Range Rover Evoque:2019:2026:U",
"mini|Mini|Royaume-Uni|BMW|UK|Mini 3 portes:2024:2026:C;Mini 5 portes:2024:2026:C;Clubman:2015:2024:Y;Countryman:2023:2026:S;Mini Electric:2024:2026:Ce;Aceman:2024:2026:Ue;Cooper SE:2020:2024:Ce",
"aston_martin|Aston Martin|Royaume-Uni|Indépendant|UK|Vantage:2018:2026:Z;DB11:2016:2023:G;DB12:2023:2026:G;DBS:2018:2026:G;DBX:2020:2026:S;Valhalla:2024:2027:Hh",
"bentley|Bentley|Royaume-Uni|VAG|UK|Continental GT:2018:2026:G;Flying Spur:2019:2026:B;Bentayga:2020:2026:S",
"rolls_royce|Rolls-Royce|Royaume-Uni|BMW|UK|Ghost:2020:2026:B;Phantom:2017:2026:B;Cullinan:2018:2026:S;Spectre:2023:2026:Ge",
"mclaren|McLaren|Royaume-Uni|Indépendant|UK|GT:2019:2026:G;720S:2017:2023:H;750S:2023:2026:H;Artura:2022:2026:Hh",
"lotus|Lotus|Royaume-Uni|Geely|UK|Emira:2022:2026:Z;Eletre:2023:2026:Se;Emeya:2024:2026:Be;Evija:2023:2026:He",
"mg|MG|Royaume-Uni/Chine|SAIC|UK|MG3:2024:2026:C;MG4:2022:2026:Ke;MG5:2020:2026:Ye;ZS:2017:2026:U;HS:2019:2026:S;Marvel R:2020:2026:Se;Cyberster:2024:2026:Re",
"morgan|Morgan|Royaume-Uni|Indépendant|UK|Plus Four:2020:2026:R;Plus Six:2019:2026:R;Super 3:2022:2026:R",
"caterham|Caterham|Royaume-Uni|Indépendant|UK|Seven:2006:2026:R;Project V:2025:2027:Ze","tvr|TVR|Royaume-Uni|Indépendant|UK|Sagaris:2006:2010:Z;Griffith:2023:2027:Z",
"vauxhall|Vauxhall|Royaume-Uni|Stellantis|UK|Corsa:2019:2026:C;Astra:2021:2026:K;Mokka:2020:2026:U;Crossland:2017:2026:U;Grandland:2017:2026:S",
"seat|SEAT|Espagne|VAG|ES|Ibiza:2017:2026:C;Leon:2020:2026:K;Arona:2017:2026:U;Ateca:2016:2026:S;Tarraco:2018:2024:7;Alhambra:2010:2020:M;Mii:2011:2020:C",
"cupra|Cupra|Espagne|VAG|ES|Leon:2020:2026:K;Formentor:2020:2026:X;Ateca:2020:2026:S;Born:2021:2026:Ke;Tavascan:2024:2026:Se;Terramar:2024:2027:S",
"santana|Santana|Espagne|Indépendant|ES|Anibal:2006:2011:T;PS-10:2006:2011:T",
"volvo|Volvo|Suède|Geely|SE|XC40:2017:2026:U;XC60:2017:2026:S;XC90:2014:2026:S;S60:2018:2026:B;S90:2016:2026:B;V60:2018:2026:Y;V90:2016:2026:Y;EX30:2023:2026:Ue;EX40:2024:2026:Ue;EC40:2024:2026:Xe;EX90:2024:2026:Se;EM90:2024:2026:Me;C40:2021:2024:Xe",
"saab|Saab|Suède|Indépendant|SE|9-3:2007:2014:B;9-5:2010:2012:B;9-4X:2011:2012:S",
"koenigsegg|Koenigsegg|Suède|Indépendant|SE|Regera:2016:2021:Hh;Jesko:2022:2026:H;Gemera:2024:2027:Hh;CC850:2024:2027:H",
"polestar|Polestar|Suède/Chine|Geely-Volvo|SE|Polestar 1:2019:2021:Zh;Polestar 2:2020:2026:Be;Polestar 3:2024:2026:Se;Polestar 4:2024:2026:Xe;Polestar 5:2025:2027:Ge",
"skoda|Škoda|Tchéquie|VAG|EST|Fabia:2021:2026:C;Scala:2019:2026:K;Octavia:2020:2026:K;Superb:2023:2026:B;Kamiq:2019:2026:U;Karoq:2017:2026:S;Kodiaq:2024:2026:7;Enyaq:2021:2026:Se;Elroq:2024:2026:Se;Epiq:2025:2027:Ue;Rapid:2012:2019:B;Yeti:2009:2017:S",
"tatra|Tatra|Tchéquie|Indépendant|EST|T815:2006:2026:W;Phoenix:2011:2026:W",
"dacia|Dacia|Roumanie|Renault|EST|Sandero:2020:2026:C;Logan:2020:2026:B;Duster:2024:2026:S;Jogger:2022:2026:Y;Spring:2021:2026:Ce;Bigster:2025:2027:S;Lodgy:2012:2022:M;Dokker:2012:2021:V",
"aro|ARO|Roumanie|Indépendant|EST|24:2006:2008:T;10:2006:2008:T","oltcit|Oltcit|Roumanie|Indépendant|EST|Special:2006:2010:C;Club:2006:2010:C",
"lada|Lada|Russie|Avtovaz|EST|Vesta:2015:2026:B;Granta:2011:2026:B;Niva:2006:2026:T;Largus:2012:2026:Y;XRAY:2016:2022:U",
"gaz|GAZ|Russie|Indépendant|EST|Gazelle:2010:2026:V;Sobol:2010:2026:V","uaz|UAZ|Russie|Indépendant|EST|Patriot:2006:2026:T;Hunter:2006:2026:T;Pickup:2008:2026:P",
"moskvitch|Moskvitch|Russie|Indépendant|EST|3:2022:2026:B;3e:2023:2026:Be;6:2024:2026:S","aurus|Aurus|Russie|Indépendant|EST|Senat:2018:2026:B;Komendant:2022:2026:S",
"ravon|Ravon|Ouzbékistan|GM|EST|R2:2016:2022:C;R4:2017:2022:B","uz_daewoo|Uz-Daewoo|Ouzbékistan|GM|EST|Matiz:2006:2015:C;Nexia:2006:2016:B;Spark:2010:2018:C",
"toyota|Toyota|Japon|Toyota|JP|Aygo X:2021:2026:C;Yaris:2020:2026:C;Yaris Cross:2021:2026:U;Corolla:2019:2026:K;Corolla Cross:2022:2026:S;C-HR:2023:2026:X;RAV4:2019:2026:S;Highlander:2020:2026:7;Land Cruiser:2023:2026:T;Hilux:2024:2026:P;Prius:2023:2026:Bh;bZ4X:2022:2026:Se;Proace:2016:2026:V;Proace City:2019:2026:L;Camry:2018:2026:B;Supra:2019:2026:Z;GR86:2021:2026:Z;GR Yaris:2020:2026:C",
"lexus|Lexus|Japon|Toyota|JP|LBX:2023:2026:U;UX:2018:2026:U;NX:2021:2026:S;RX:2022:2026:S;RZ:2023:2026:Se;ES:2018:2026:B;IS:2013:2024:B;LS:2017:2026:B;LC:2017:2026:G;LX:2021:2026:S;GX:2023:2026:S",
"honda|Honda|Japon|Honda|JP|Jazz:2020:2026:C;Civic:2022:2026:K;HR-V:2022:2026:U;CR-V:2023:2026:S;ZR-V:2023:2026:S;e:2020:2024:Ce;e:Ny1:2023:2026:Se;NSX:2016:2022:Hh;Civic Type R:2023:2026:K",
"acura|Acura|Japon|Honda|JP|Integra:2022:2026:B;TLX:2020:2026:B;RDX:2019:2026:S;MDX:2022:2026:S;ZDX:2024:2026:Se",
"nissan|Nissan|Japon|Renault-Nissan|JP|Micra:2017:2026:C;Juke:2019:2026:U;Qashqai:2021:2026:S;X-Trail:2022:2026:7;Ariya:2022:2026:Se;Leaf:2017:2026:Ce;Navara:2014:2026:P;Townstar:2021:2026:V;GT-R:2017:2024:H;Z:2022:2026:Z;Note:2013:2021:M",
"infiniti|Infiniti|Japon|Renault-Nissan|JP|Q30:2015:2019:K;Q50:2014:2024:B;Q60:2016:2022:Z;QX50:2018:2024:S;QX60:2022:2026:S;QX80:2024:2026:S",
"mazda|Mazda|Japon|Mazda|JP|Mazda2:2019:2026:C;Mazda3:2019:2026:K;CX-30:2019:2026:U;CX-5:2017:2026:S;CX-60:2022:2026:S;CX-80:2024:2026:S;MX-5:2015:2026:R;MX-30:2020:2026:Ue;Mazda6:2013:2024:B",
"subaru|Subaru|Japon|Subaru|JP|Impreza:2017:2026:K;Crosstrek:2023:2026:S;Forester:2024:2026:S;Outback:2020:2026:Y;Levorg:2021:2026:Y;BRZ:2021:2026:Z;Solterra:2022:2026:Se;WRX:2021:2026:B",
"suzuki|Suzuki|Japon|Suzuki|JP|Swift:2024:2026:C;Ignis:2016:2026:U;Vitara:2015:2026:U;S-Cross:2021:2026:S;Swace:2020:2026:Y;Across:2020:2026:S;Jimny:2018:2026:T;Fronx:2024:2026:X",
"mitsubishi|Mitsubishi|Japon|Renault-Nissan|JP|Space Star:2019:2026:C;Colt:2023:2026:C;ASX:2023:2026:U;Eclipse Cross:2017:2026:X;Outlander:2021:2026:S;L200:2019:2026:P",
"daihatsu|Daihatsu|Japon|Toyota|JP|Rocky:2019:2023:U;Sirion:2006:2015:C;Terios:2006:2017:S",
"isuzu|Isuzu|Japon|Indépendant|JP|D-Max:2020:2026:P;MU-X:2021:2026:S","mitsuoka|Mitsuoka|Japon|Indépendant|JP|Viewt:2006:2024:C;Buddy:2021:2026:S",
"aspark|Aspark|Japon|Indépendant|JP|Owl:2020:2026:He",
"hyundai|Hyundai|Corée du Sud|Hyundai-Kia|KR|i10:2019:2026:C;i20:2020:2026:C;i30:2017:2026:K;i40:2011:2019:B;Bayon:2021:2026:U;Kona:2023:2026:U;Tucson:2021:2026:S;Santa Fe:2024:2026:7;Palisade:2024:2026:S;Ioniq 5:2021:2026:Se;Ioniq 6:2022:2026:Be;Ioniq 9:2024:2027:Se;Nexo:2018:2026:Sh;Staria:2021:2026:M;Inster:2024:2026:Ce",
"kia|Kia|Corée du Sud|Hyundai-Kia|KR|Picanto:2024:2026:C;Rio:2017:2023:C;Ceed:2018:2026:K;XCeed:2019:2026:X;Stonic:2017:2026:U;Niro:2022:2026:U;Sportage:2022:2026:S;Sorento:2020:2026:7;EV3:2024:2026:Se;EV4:2025:2027:Be;EV5:2024:2026:Se;EV6:2021:2026:Se;EV9:2023:2026:Se;Stinger:2017:2023:B;Carnival:2020:2026:M",
"genesis|Genesis|Corée du Sud|Hyundai-Kia|KR|G70:2017:2026:B;G80:2020:2026:B;G90:2022:2026:B;GV60:2022:2026:Se;GV70:2020:2026:S;GV80:2020:2026:S;Electrified G80:2022:2026:Be",
"kgm|KGM (SsangYong)|Corée du Sud|Indépendant|KR|Tivoli:2015:2026:U;Korando:2019:2026:S;Rexton:2017:2026:S;Torres:2022:2026:S;Torres EVX:2023:2026:Se;Musso:2018:2026:P",
"renault_korea|Renault Korea|Corée du Sud|Renault|KR|SM6:2016:2024:B;Arkana:2020:2026:X;Grand Koleos:2024:2026:S",
"daewoo|Daewoo|Corée du Sud|GM|KR|Matiz:2006:2011:C;Kalos:2006:2011:C;Lacetti:2006:2013:K",
"byd|BYD|Chine|BYD|CN|Dolphin:2022:2026:Ce;Atto 2:2024:2026:Ue;Atto 3:2022:2026:Se;Seal:2023:2026:Be;Seal U:2023:2026:Se;Sealion 7:2024:2026:Se;Han:2021:2026:Be;Tang:2021:2026:Se",
"nio|NIO|Chine|NIO|CN|ET5:2022:2026:Be;ET7:2022:2026:Be;ET9:2025:2027:Be;EL6:2023:2026:Se;EL7:2023:2026:Se;ES8:2023:2026:Se",
"xpeng|XPeng|Chine|XPeng|CN|G3:2018:2023:Se;P5:2021:2024:Be;P7:2020:2026:Be;Mona M03:2024:2026:Be;G6:2023:2026:Se;G9:2022:2026:Se;X9:2023:2026:Me",
"li_auto|Li Auto|Chine|Li Auto|CN|L6:2024:2026:S;L7:2023:2026:S;L8:2022:2026:S;L9:2022:2026:S;MEGA:2024:2026:Me",
"geely|Geely|Chine|Geely|CN|Coolray:2019:2026:U;Atlas:2022:2026:S;Emgrand:2022:2026:B;Geometry C:2022:2026:Se;Starray:2024:2026:S",
"lynk_co|Lynk & Co|Chine|Geely|CN|01:2017:2026:S;02:2019:2026:X;03:2018:2026:B;05:2021:2026:7;08:2023:2026:S;09:2021:2026:S",
"zeekr|Zeekr|Chine|Geely|CN|001:2021:2026:Ye;007:2024:2026:Be;009:2022:2026:Me;X:2023:2026:Ue;7X:2024:2026:Se",
"chery|Chery|Chine|Chery|CN|Tiggo 4:2019:2026:U;Tiggo 7:2020:2026:S;Tiggo 8:2020:2026:7;Tiggo 9:2023:2026:S;Arrizo 8:2022:2026:B",
"jetour|Jetour|Chine|Chery|CN|X70:2018:2026:S;X90:2019:2026:7;Dashing:2022:2026:S;T2:2023:2026:T",
"exeed|Exeed|Chine|Chery|CN|LX:2019:2026:S;TXL:2019:2026:S;RX:2023:2026:S;VX:2023:2026:S",
"omoda|Omoda|Chine|Chery|CN|5:2022:2026:S;E5:2024:2026:Se;9:2024:2026:Se;7:2025:2027:S",
"great_wall|Great Wall|Chine|GWM|CN|Wingle:2006:2020:P;Poer:2020:2026:P","haval|Haval|Chine|GWM|CN|Jolion:2021:2026:U;H6:2020:2026:S;Dargo:2022:2026:T;H9:2015:2026:7",
"wey|Wey|Chine|GWM|CN|Coffee 01:2022:2026:S;Coffee 02:2022:2026:X;Lanshan:2023:2026:7","tank|Tank|Chine|GWM|CN|300:2020:2026:T;400:2023:2026:T;500:2022:2026:T",
"ora|Ora|Chine|GWM|CN|Good Cat:2020:2026:Ce;03:2022:2026:Ce;07:2023:2026:Be","saic|SAIC|Chine|SAIC|CN|iMAX8:2021:2026:M;R7:2022:2026:Se",
"roewe|Roewe|Chine|SAIC|CN|i5:2018:2026:B;i6:2017:2026:B;RX5:2016:2026:S;Marvel X:2018:2022:Se",
"maxus|Maxus|Chine|SAIC|CN|Euniq 5:2020:2026:Me;Mifa 9:2022:2026:Me;T90:2021:2026:P;Deliver 9:2020:2026:V",
"faw|FAW|Chine|FAW|CN|Bestune T77:2019:2026:S;Bestune T90:2023:2026:S;Bestune B70:2020:2026:B",
"hongqi|Hongqi|Chine|FAW|CN|HS5:2019:2026:S;H9:2020:2026:B;E-HS9:2021:2026:Se;EH7:2024:2026:Be",
"dongfeng|Dongfeng|Chine|Dongfeng|CN|Aeolus Yixuan:2019:2026:B;Forthing T5:2018:2026:S;Rich 6:2019:2026:P;M-Hero 1:2023:2026:Te",
"voyah|Voyah|Chine|Dongfeng|CN|Free:2021:2026:S;Dream:2022:2026:M;Passion:2023:2026:Be;Courage:2024:2026:Se",
"gac|GAC|Chine|GAC|CN|Aion S:2019:2026:Be;Aion Y:2021:2026:Se;Trumpchi GS3:2019:2026:U;Trumpchi GS8:2021:2026:S",
"aion|Aion|Chine|GAC|CN|S Plus:2021:2026:Be;V Plus:2021:2026:Se;Hyper GT:2023:2026:Be;UT:2024:2026:Ce",
"jac|JAC|Chine|JAC|CN|Sehol E10X:2021:2026:Ce;JS4:2021:2026:S;Refine M4:2017:2026:M;T8:2019:2026:P",
"neta|Neta|Chine|Hozon|CN|U:2019:2024:Se;V:2020:2026:Ue;S:2022:2026:Be;GT:2023:2026:Ze",
"leapmotor|Leapmotor|Chine|Leapmotor|CN|T03:2021:2026:Ce;C01:2022:2026:Be;C10:2024:2026:Se;C11:2021:2026:Se;B10:2025:2027:Se",
"avatr|Avatr|Chine|Changan-CATL|CN|11:2022:2026:Se;12:2023:2026:Be;07:2024:2026:Se","xiaomi|Xiaomi|Chine|Xiaomi|CN|SU7:2024:2027:Be;YU7:2025:2027:Se",
"vinfast|VinFast|Vietnam|Vingroup|ASIA|VF 3:2024:2026:Ue;VF 5:2023:2026:Ue;VF 6:2024:2026:Se;VF 7:2024:2026:Se;VF 8:2022:2026:Se;VF 9:2024:2026:Se",
"proton|Proton|Malaisie|Geely|ASIA|Saga:2019:2026:C;Persona:2019:2026:B;X50:2020:2026:U;X70:2019:2026:S;X90:2022:2026:7;e.MAS 7:2024:2026:Se",
"perodua|Perodua|Malaisie|Daihatsu|ASIA|Axia:2023:2026:C;Myvi:2017:2026:C;Bezza:2016:2026:B;Ativa:2021:2026:U;Alza:2022:2026:M",
"tata|Tata|Inde|Tata|ASIA|Tiago:2016:2026:C;Altroz:2020:2026:C;Punch:2021:2026:U;Nexon:2024:2026:U;Harrier:2023:2026:S;Safari:2021:2026:7;Curvv:2024:2026:X",
"mahindra|Mahindra|Inde|Mahindra|ASIA|XUV400:2023:2026:Se;XUV700:2021:2026:S;Thar:2020:2026:T;Scorpio-N:2022:2026:T;BE 6:2025:2027:Se;XEV 9e:2025:2027:Se",
"maruti|Maruti Suzuki|Inde|Suzuki|ASIA|Swift:2024:2026:C;Baleno:2022:2026:C;Brezza:2022:2026:U;Fronx:2023:2026:X;Grand Vitara:2022:2026:S;Jimny:2023:2026:T",
"ashok|Ashok Leyland|Inde|Hinduja|ASIA|Dost:2011:2026:V;Partner:2015:2026:V",
"ikco|Iran Khodro|Iran|Indépendant|ASIA|Samand:2006:2020:B;Runna:2010:2020:B;Dena:2015:2026:B;Tara:2021:2026:B",
"saipa|Saipa|Iran|Indépendant|ASIA|Saina:2014:2026:C;Quick:2017:2026:C;Shahin:2021:2026:B",
"togg|Togg|Turquie|Indépendant|ASIA|T10X:2023:2026:Se;T10F:2025:2027:Be","karsan|Karsan|Turquie|Indépendant|ASIA|Jest Electric:2019:2026:Ve;e-ATA:2022:2026:We",
"anadol|Anadol|Turquie|Indépendant|ASIA|A1:2006:2008:B;A2:2006:2008:B",
"ford|Ford|États-Unis|Ford|AM|Fiesta:2017:2023:C;Focus:2018:2025:K;Mondeo:2014:2022:B;Puma:2019:2026:U;Kuga:2019:2026:S;Explorer:2020:2026:S;EcoSport:2013:2022:U;Galaxy:2006:2023:M;S-Max:2006:2023:M;Tourneo Connect:2013:2026:L;Tourneo Custom:2023:2026:M;Transit:2019:2026:V;Ranger:2022:2026:P;Mustang:2023:2026:Z;Mustang Mach-E:2021:2026:Se;F-150 Lightning:2022:2026:Pe;Bronco:2021:2026:T",
"chevrolet|Chevrolet|États-Unis|GM|AM|Spark:2010:2022:C;Cruze:2009:2019:K;Malibu:2016:2024:B;Camaro:2016:2024:Z;Corvette:2020:2026:H;Equinox:2024:2026:S;Blazer:2019:2026:S;Traverse:2024:2026:7;Tahoe:2021:2026:S;Silverado:2022:2026:P;Bolt EV:2017:2023:Ce;Bolt EUV:2022:2023:Ue;Equinox EV:2024:2026:Se;Blazer EV:2024:2026:Se",
"gmc|GMC|États-Unis|GM|AM|Terrain:2025:2026:S;Acadia:2024:2026:7;Yukon:2021:2026:S;Sierra:2022:2026:P;Canyon:2023:2026:P;Hummer EV:2022:2026:Pe",
"cadillac|Cadillac|États-Unis|GM|AM|CT4:2020:2026:B;CT5:2020:2026:B;XT4:2019:2026:S;XT5:2024:2026:S;XT6:2020:2026:S;Escalade:2021:2026:S;Lyriq:2022:2026:Se;Optiq:2024:2026:Se;Celestiq:2024:2026:Be",
"buick|Buick|États-Unis|GM|AM|Encore:2024:2026:U;Envista:2024:2026:X;Envision:2021:2026:S;Enclave:2025:2026:S",
"lincoln|Lincoln|États-Unis|Ford|AM|Corsair:2019:2026:S;Nautilus:2024:2026:S;Aviator:2019:2026:S;Navigator:2017:2026:S",
"chrysler|Chrysler|États-Unis|Stellantis|AM|300:2011:2023:B;Pacifica:2016:2026:M;Voyager:2020:2026:M",
"dodge|Dodge|États-Unis|Stellantis|AM|Challenger:2008:2023:Z;Charger:2024:2026:Be;Durango:2024:2026:S;Hornet:2023:2026:U",
"jeep|Jeep|États-Unis|Stellantis|AM|Renegade:2014:2026:U;Compass:2017:2026:S;Cherokee:2013:2023:S;Grand Cherokee:2021:2026:S;Wrangler:2017:2026:T;Gladiator:2019:2026:P;Avenger:2022:2026:U;Wagoneer S:2024:2026:Se;Recon:2025:2027:Se",
"ram|RAM|États-Unis|Stellantis|AM|1500:2019:2026:P;2500:2019:2026:P;ProMaster:2013:2026:V;1500 REV:2025:2027:Pe",
"tesla|Tesla|États-Unis|Tesla|AM|Model 3:2017:2026:Be;Model Y:2020:2026:Se;Model S:2012:2026:Be;Model X:2015:2026:Se;Cybertruck:2023:2026:Pe;Semi:2023:2026:We;Roadster:2025:2027:Re",
"rivian|Rivian|États-Unis|Rivian|AM|R1T:2021:2026:Pe;R1S:2022:2026:Se;R2:2026:2027:Se;R3:2026:2027:Ue",
"lucid|Lucid|États-Unis|Lucid|AM|Air:2021:2026:Be;Gravity:2024:2026:Se",
"fisker|Fisker|États-Unis|Indépendant|AM|Karma:2011:2016:Bh;Ocean:2023:2024:Se",
"karma|Karma|États-Unis|Indépendant|AM|Revero:2016:2024:Bh;GS-6:2020:2024:Bh;GSe-6:2021:2024:Be",
"canoo|Canoo|États-Unis|Indépendant|AM|Lifestyle:2023:2025:Me;Pickup:2023:2025:Pe",
"holden|Holden|Australie|GM|AUS|Commodore:2018:2020:B;Colorado:2012:2020:P;Astra:2015:2020:K",
"fpv|FPV|Australie|Ford|AUS|GT:2008:2014:Z;F6:2008:2014:B","bolwell|Bolwell|Australie|Indépendant|AUS|Nagari:2009:2018:Z;MK X:2015:2020:Z",
"troller|Troller|Brésil|Ford|AMSUD|T4:2009:2021:T;TX4:2014:2021:T","caoa|Caoa Chery|Brésil|Chery|AMSUD|Tiggo 7:2019:2026:S;Tiggo 8:2020:2026:7;Arrizo 6:2020:2026:B",
"agrale|Agrale|Brésil|Indépendant|AMSUD|Marruá:2006:2020:T;SXT:2015:2024:V","tac|TAC|Brésil|Indépendant|AMSUD|Stark:2009:2016:T",
"laraki|Laraki|Maroc|Indépendant|AF|Fulgura:2006:2010:H;Epitome:2013:2017:H","wallys|Wallys|Tunisie|Indépendant|AF|Iris:2016:2026:T;Car:2018:2026:V",
"rimac|Rimac|Croatie|Indépendant|NICHE|Concept_One:2013:2016:He;Nevera:2021:2026:He",
"pininfarina|Pininfarina|Italie|Mahindra|NICHE|Battista:2022:2026:He;B95:2024:2027:Re",
"gordon_murray|Gordon Murray|Royaume-Uni|Indépendant|NICHE|T.50:2022:2026:H;T.33:2024:2027:H",
"czinger|Czinger|États-Unis|Indépendant|NICHE|21C:2023:2026:Hh","ssc|SSC|États-Unis|Indépendant|NICHE|Tuatara:2020:2026:H",
"hennessey|Hennessey|États-Unis|Indépendant|NICHE|Venom GT:2011:2017:H;Venom F5:2022:2026:H",
"rezvani|Rezvani|États-Unis|Indépendant|NICHE|Beast:2015:2024:R;Tank:2020:2026:T;Vengeance:2022:2026:S",
"panoz|Panoz|États-Unis|Indépendant|NICHE|Esperante:2006:2010:Z;Avezzano:2017:2024:Z",
"saleen|Saleen|États-Unis|Indépendant|NICHE|S7:2006:2010:H;S1:2018:2024:Z",
"shelby|Shelby|États-Unis|Indépendant|NICHE|GT500:2007:2014:Z;GT350:2015:2020:Z;Super Snake:2015:2026:Z",
"vector|Vector|États-Unis|Indépendant|NICHE|W8:2006:2009:H;M12:2006:2009:H","mosler|Mosler|États-Unis|Indépendant|NICHE|MT900:2006:2013:H;Raptor:2006:2010:H",
"drako|Drako|États-Unis|Indépendant|NICHE|GTE:2021:2025:Be","bollinger|Bollinger|États-Unis|Indépendant|NICHE|B1:2023:2026:Se;B2:2023:2026:Pe;B4:2024:2026:Ve"
];

/* ═══ POWERBOOK ═══ */
const PBR=[
"peugeot>208|999/68/95/E/12/19/EB0,1199/82/118/E/12/20/EB2,1199/110/205/E/14/20/EB2ADTD,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/23/DV5RC,1560/75/230/D/15/18/DV6F",
"peugeot>2008|1199/100/205/E/19/26/EB2ADTS,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/23/DV5RUC",
"peugeot>308|1199/110/205/E/13/21/EB2ADTD,1199/130/230/E/13/26/EB2ADTX,1598/156/240/E/13/15/EP6CDT,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/13/20/DW10FC",
"peugeot>3008|1199/130/230/E/16/26/EB2ADTX,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/16/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/300/520/P/19/23/EP6PSE4",
"peugeot>5008|1199/130/230/E/17/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/17/23/DW10FC",
"peugeot>508|1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/18/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/360/520/P/20/26/EP6PSE",
"peugeot>e-208|0/136/260/B/19/23/EV136,0/156/260/B/23/26/EV156","peugeot>e-2008|0/136/260/B/19/23/EV136,0/156/260/B/23/26/EV156",
"peugeot>e-308|0/156/270/B/22/27/EV156","peugeot>e-3008|0/210/345/B/24/27/EV210,0/230/345/B/24/27/EV230",
"peugeot>Rifter|1199/110/205/E/18/26/EB2ADTD,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"peugeot>Partner|1499/75/200/D/08/18/DV5,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"peugeot>Traveller|1997/150/370/D/16/26/DW10,1997/180/400/D/16/26/DW10FC","peugeot>108|998/68/95/E/14/21/1KR",
"peugeot>RCZ|1598/156/240/E/10/15/EP6CDT,1598/200/275/E/10/15/EP6CDTM,1598/270/330/E/13/15/EP6RCZ",
"citroen>C3|1199/82/118/E/16/26/EB2,1199/110/205/E/16/26/EB2ADTD,1499/100/250/D/16/20/DV5RC",
"citroen>C3 Aircross|1199/110/205/E/17/26/EB2ADTD,1199/130/230/E/17/21/EB2ADTX,1499/100/250/D/17/26/DV5RC",
"citroen>C4|1199/130/230/E/20/26/EB2ADTX,1499/130/300/D/20/26/DV5RUC",
"citroen>C5 Aircross|1199/130/230/E/18/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/18/23/DW10FC,1598/225/360/P/20/26/EP6FADTXD",
"citroen>ë-C4|0/136/260/B/20/23/EV136,0/156/260/B/23/26/EV156","citroen>Ami|0/8/40/B/20/26/AMI8",
"citroen>Berlingo|1199/110/205/E/18/26/EB2ADTD,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"renault>Clio|999/65/95/E/19/26/BR10,999/90/160/E/19/26/H4D,999/100/160/E/19/26/H4Dt,1332/140/260/E/19/23/H5Ht,1598/140/205/H/20/26/H4Me",
"renault>Captur|999/90/160/E/19/26/H4D,999/100/160/E/19/26/H4Dt,1332/130/240/E/19/26/H5Ht,1332/140/260/E/19/26/H5Ht,1332/150/270/E/19/23/H5Ht,1598/160/205/P/20/26/H4MP",
"renault>Megane|1332/115/220/E/18/22/H5H,1332/140/260/E/18/22/H5Ht,1332/160/270/E/18/22/H5Ht,1461/110/260/D/15/22/K9K,1461/115/270/D/18/22/K9K,1798/300/420/E/18/22/M5MR",
"renault>Megane E-Tech|0/130/250/B/22/26/EV130,0/220/300/B/22/26/EV220",
"renault>Austral|1199/130/205/H/22/26/HR12,1199/160/205/H/22/26/HR12,1199/200/205/H/22/26/HR12",
"renault>Arkana|1332/140/260/E/21/26/H5Ht,1332/160/270/E/21/26/H5Ht,1598/145/205/H/21/26/H4Me",
"renault>Zoe|0/88/220/B/12/19/R110,0/108/225/B/19/24/R110,0/135/245/B/19/24/R135",
"renault>Twingo Electric|0/82/160/B/20/24/EV82","renault>5 E-Tech|0/95/215/B/24/27/EV95,0/122/225/B/24/27/EV122,0/150/245/B/24/27/EV150",
"renault>Scenic E-Tech|0/170/280/B/24/27/EV170,0/220/300/B/24/27/EV220",
"renault>Kadjar|1332/140/240/E/18/22/H5Ht,1332/160/270/E/18/22/H5Ht,1461/115/270/D/15/22/K9K,1798/150/340/D/15/22/M9R",
"renault>Kangoo|1461/75/200/D/21/26/K9K,1461/95/240/D/21/26/K9K,1461/115/270/D/21/26/K9K",
"renault>Trafic|1997/110/300/D/14/26/M9R,1997/130/330/D/14/26/M9R,1997/150/350/D/14/26/M9R,1997/170/380/D/14/26/M9R",
"renault>Master|2299/130/330/D/19/26/M9T,2299/150/350/D/19/26/M9T,2299/180/400/D/19/26/M9T",
"dacia>Sandero|999/65/95/E/20/26/BR10,999/90/160/E/20/26/H4Dt,999/100/170/G/20/26/H4Dg,1598/102/145/E/20/22/HR16",
"dacia>Duster|999/100/160/E/24/26/H4Dt,1199/130/230/H/24/26/HR12,1461/115/260/D/24/26/K9K",
"dacia>Jogger|999/110/200/E/22/26/H4Dt,1598/140/205/H/22/26/H4Me","dacia>Spring|0/45/125/B/21/24/EV45,0/65/113/B/22/26/EV65",
"ds>DS 3 Crossback|1199/100/205/E/18/26/EB2ADTS,1199/130/230/E/18/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC",
"ds>DS 4|1199/130/230/E/21/26/EB2ADTX,1499/130/300/D/21/26/DV5RUC,1598/225/360/P/21/26/EP6FADTXD",
"ds>DS 7|1499/130/300/D/22/26/DV5RUC,1997/180/400/D/22/23/DW10FC,1598/225/360/P/22/26/EP6FADTXD,1598/300/520/P/22/26/EP6PSE4,1598/360/520/P/22/26/EP6PSE",
"volkswagen>Polo|999/65/95/E/17/26/CHY,999/80/128/E/17/26/CHY,999/95/175/E/17/26/CHZD,999/110/200/E/17/26/CHZD,1498/150/250/E/17/22/DPCA,1984/200/320/E/17/21/CZPC",
"volkswagen>Golf|999/110/200/E/19/26/CHZD,1498/130/200/E/19/26/DPCA,1498/150/250/E/19/26/DPCA,1968/115/280/D/19/26/DSUA,1968/150/340/D/19/26/DSRA,1984/190/320/E/19/23/CZPB,1984/245/370/E/20/26/DKZA,1984/300/400/E/19/26/DJHA,1395/204/350/P/20/26/DGEA",
"volkswagen>T-Roc|999/110/200/E/17/26/CHZD,1498/150/250/E/17/26/DPCA,1968/115/280/D/17/26/DSUA,1968/150/340/D/17/26/DSRA,1984/190/320/E/17/22/CZPB,1984/300/400/E/21/26/DJHA",
"volkswagen>Taigo|999/95/175/E/21/26/CHZD,999/110/200/E/21/26/CHZD,1498/150/250/E/21/26/DPCA",
"volkswagen>T-Cross|999/95/175/E/18/26/CHZD,999/110/200/E/18/26/CHZD,1498/150/250/E/18/23/DPCA",
"volkswagen>Tiguan|1498/130/200/E/23/26/DPCA,1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA,1395/272/400/P/23/26/DGEA",
"volkswagen>Passat|1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA",
"volkswagen>ID.3|0/150/310/B/20/26/APP310,0/204/310/B/20/26/APP310,0/326/545/B/24/26/APP550",
"volkswagen>ID.4|0/170/310/B/21/26/APP310,0/204/310/B/21/26/APP310,0/286/545/B/21/26/APP550,0/299/679/B/21/26/APP550D",
"volkswagen>ID.7|0/286/545/B/24/26/APP550,0/340/679/B/24/26/APP550D","volkswagen>Transporter|1968/90/230/D/19/26/DSU,1968/110/280/D/19/26/DSUA,1968/150/340/D/19/26/DSRA",
"audi>A3|999/110/200/E/20/26/CHZD,1498/150/250/E/20/26/DPCA,1968/150/340/D/20/26/DSRA,1984/190/320/E/20/23/CZPB,1984/310/400/E/20/26/DNFB,1395/204/350/P/20/26/DGEA",
"audi>A4|1984/150/270/E/24/26/DMS,1984/204/320/E/24/26/DMS,1968/163/370/D/24/26/DEU,1984/265/400/E/24/26/DNNA",
"audi>Q3|1498/150/250/E/18/26/DPCA,1968/150/340/D/18/26/DSRA,1984/190/320/E/18/23/CZPB,1984/230/350/E/18/23/DKTA",
"audi>Q4 e-tron|0/170/310/B/21/26/APP310,0/204/310/B/21/26/APP310,0/286/545/B/21/26/APP550,0/299/679/B/21/26/APP550D",
"audi>Q5|1984/204/340/E/24/26/DMS,1968/204/400/D/24/26/DEU,1984/265/400/E/24/26/DNNA,1984/299/450/P/24/26/DGEB",
"audi>e-tron GT|0/476/630/B/21/26/EV476,0/530/640/B/21/26/EV530,0/598/830/B/21/26/EV598,0/646/830/B/21/26/EV646",
"bmw>Série 1|1499/109/190/E/19/26/B38,1499/136/220/E/19/26/B38,1998/178/280/E/19/26/B48,1998/265/400/E/20/26/B48,1995/150/350/D/19/26/B47",
"bmw>Série 3|1998/156/250/E/19/26/B48,1998/184/300/E/19/26/B48,1998/258/400/E/19/26/B48,1995/150/350/D/19/26/B47,1995/190/400/D/19/26/B47,2993/340/500/E/19/26/B58,1998/292/420/P/20/26/B48P",
"bmw>Série 5|1998/208/330/E/23/26/B48,1998/258/400/E/23/26/B48,1995/197/400/D/23/26/B47,2993/381/540/E/23/26/B58,1998/299/450/P/23/26/B48P",
"bmw>X1|1499/136/230/E/22/26/B38,1998/170/280/E/22/26/B48,1995/150/360/D/22/26/B47,1995/197/400/D/22/26/B47",
"bmw>X3|1998/197/320/E/24/26/B48,1995/197/400/D/24/26/B47,2993/394/580/E/24/26/B58,1998/299/450/P/24/26/B48P",
"bmw>X5|2993/381/540/E/23/26/B58,2993/352/700/D/23/26/B57,2998/489/700/P/23/26/B58P",
"bmw>i4|0/286/365/B/21/26/EV286,0/340/430/B/21/26/EV340,0/544/795/B/21/26/EV544",
"bmw>iX|0/326/630/B/21/26/EV326,0/523/765/B/21/26/EV523,0/619/1100/B/22/26/EV619","bmw>iX3|0/286/400/B/21/26/EV286",
"bmw>Série 3 E90|1995/143/350/D/06/13/N47D20,1995/177/380/D/07/13/N47D20,1998/170/210/E/06/11/N46",
"mercedes>Classe A|1332/136/200/E/18/26/M282,1332/163/250/E/18/26/M282,1991/224/350/E/18/26/M260,1991/306/400/E/18/26/M260,1950/116/280/D/18/26/OM608,1950/150/320/D/18/26/OM654",
"mercedes>Classe C|1496/170/250/E/21/26/M254,1999/204/300/E/21/26/M254,1999/258/400/E/21/26/M254,1993/163/380/D/21/26/OM654,1993/200/440/D/21/26/OM654,1999/313/550/P/21/26/M254P",
"mercedes>Classe E|1999/204/320/E/23/26/M254,1993/197/440/D/23/26/OM654,2999/367/500/E/23/26/M256,1999/312/550/P/23/26/M254P",
"mercedes>GLA|1332/136/200/E/20/26/M282,1332/163/250/E/20/26/M282,1950/150/320/D/20/26/OM654",
"mercedes>GLC|1999/204/320/E/22/26/M254,1993/197/440/D/22/26/OM654,1999/313/550/P/23/26/M254P",
"mercedes>EQA|0/190/375/B/21/26/EV190,0/228/390/B/21/26/EV228,0/292/520/B/21/26/EV292",
"mercedes>EQS|0/333/568/B/21/26/EV333,0/523/855/B/21/26/EV523,0/658/950/B/22/26/EV658",
"mercedes>EQE|0/245/530/B/22/26/EV245,0/292/565/B/22/26/EV292,0/626/950/B/22/26/EV626",
"mercedes>Classe C W204|2143/136/360/D/07/14/OM651,2143/170/400/D/08/14/OM651,2143/204/500/D/09/14/OM651,1796/156/250/E/07/12/M271",
"porsche>911|2981/385/450/E/19/26/9A2,2981/450/530/E/19/26/9A2,2981/480/570/E/19/26/9A2,3745/510/670/E/21/26/9A2,3996/525/470/E/21/26/9A2",
"porsche>Taycan|0/408/585/B/19/26/EV408,0/476/650/B/19/26/EV476,0/598/850/B/19/26/EV598,0/761/1050/B/24/26/EV761,0/1034/1340/B/24/26/EV1034",
"porsche>Macan Electric|0/360/650/B/24/26/EV360,0/408/650/B/24/26/EV408,0/639/1130/B/24/26/EV639",
"porsche>Cayenne|2995/353/500/E/23/26/V6T,3996/474/600/E/23/26/EA825,3996/659/850/P/23/26/EA825P",
"skoda>Octavia|999/110/200/E/20/26/CHZD,1498/150/250/E/20/26/DPCA,1968/115/280/D/20/26/DSUA,1968/150/340/D/20/26/DSRA,1984/190/320/E/20/23/CZPB,1395/204/350/P/20/26/DGEA",
"skoda>Fabia|999/80/128/E/21/26/CHY,999/95/175/E/21/26/CHZD,999/110/200/E/21/26/CHZD,1498/150/250/E/21/26/DPCA",
"skoda>Superb|1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA",
"skoda>Kodiaq|1498/150/250/E/24/26/DPCA,1968/150/340/D/24/26/DSRA,1968/190/400/D/24/26/DSRB,1395/204/350/P/24/26/DGEA",
"skoda>Enyaq|0/148/310/B/21/26/APP310,0/179/310/B/21/26/APP310,0/204/310/B/21/26/APP310,0/286/545/B/21/26/APP550,0/299/679/B/21/26/APP550D",
"skoda>Elroq|0/170/310/B/24/26/APP310,0/204/310/B/24/26/APP310,0/286/545/B/24/26/APP550",
"seat>Ibiza|999/80/128/E/17/26/CHY,999/95/175/E/17/26/CHZD,999/110/200/E/17/26/CHZD,1498/150/250/E/17/26/DPCA",
"seat>Leon|999/110/200/E/20/26/CHZD,1498/150/250/E/20/26/DPCA,1968/150/340/D/20/26/DSRA,1984/190/320/E/20/23/CZPB,1395/204/350/P/20/26/DGEA",
"cupra>Formentor|1498/150/250/E/20/26/DPCA,1984/190/320/E/20/23/CZPB,1984/245/370/E/20/26/DKZA,1984/310/400/E/20/26/DNFB,1395/204/350/P/20/26/DGEA,1395/245/400/P/20/26/DGEA",
"cupra>Born|0/150/310/B/21/26/APP310,0/204/310/B/21/26/APP310,0/231/310/B/21/26/APP310",
"opel>Corsa|1199/75/118/E/19/26/EB2,1199/100/205/E/19/26/EB2ADTS,1199/130/230/E/19/26/EB2ADTX",
"opel>Corsa-e|0/136/260/B/19/23/EV136,0/156/260/B/23/26/EV156",
"opel>Astra|1199/110/205/E/21/26/EB2ADTD,1199/130/230/E/21/26/EB2ADTX,1499/130/300/D/21/26/DV5RUC,1598/180/360/P/21/26/EP6P,1598/225/360/P/21/26/EP6FADTXD",
"opel>Mokka|1199/100/205/E/20/26/EB2ADTS,1199/130/230/E/20/26/EB2ADTX,1499/110/250/D/20/26/DV5",
"opel>Mokka-e|0/136/260/B/20/23/EV136,0/156/260/B/23/26/EV156",
"opel>Grandland|1199/130/230/E/17/26/EB2ADTX,1499/130/300/D/17/26/DV5RUC,1598/225/360/P/19/26/EP6FADTXD,1598/300/520/P/19/23/EP6PSE4",
"fiat>500|999/65/102/E/15/26/FireFly,1199/85/145/H/20/26/T4H,1242/69/102/E/15/20/FIRE",
"fiat>500e|0/95/220/B/20/26/EV95,0/118/220/B/20/26/EV118","fiat>600e|0/156/260/B/23/26/EV156",
"fiat>Panda|999/65/102/E/11/26/FireFly,1199/85/145/H/20/26/T4H","fiat>Tipo|1368/95/127/E/15/26/FIRE,999/100/190/E/20/26/T3,1598/120/320/D/15/26/MJT",
"fiat>Topolino|0/8/44/B/23/26/AMI8",
"alfa_romeo>Giulia|1995/200/330/E/16/26/GME,2891/510/600/E/16/26/690T,2143/150/380/D/16/21/JTDm,2143/180/450/D/16/21/JTDm",
"alfa_romeo>Stelvio|1995/200/330/E/17/26/GME,1995/280/400/E/17/26/GME,2891/510/600/E/17/26/690T,2143/180/450/D/17/21/JTDm",
"alfa_romeo>Tonale|1469/130/240/H/22/26/T4H,1469/160/240/H/22/26/T4H,1598/190/340/P/22/26/T4P,1598/280/350/P/22/26/T4P4",
"toyota>Yaris|1490/116/120/H/20/26/M15A,1490/130/185/H/24/26/M15A,1618/280/390/E/20/26/G16E",
"toyota>Yaris Cross|1490/116/120/H/21/26/M15A,1490/130/185/H/24/26/M15A",
"toyota>Corolla|1798/122/142/H/19/23/2ZR,1798/140/185/H/23/26/2ZR,1987/180/190/H/19/23/M20A,1987/196/205/H/23/26/M20A",
"toyota>C-HR|1798/140/185/H/23/26/2ZR,1987/197/190/H/23/26/M20A,1987/223/205/P/23/26/M20AP",
"toyota>RAV4|2487/218/221/H/19/26/A25A,2487/222/221/H/19/26/A25A,2487/306/227/P/19/26/A25AP",
"toyota>Prius|1987/194/190/H/23/26/M20A,1987/223/190/P/23/26/M20AP",
"toyota>bZ4X|0/204/266/B/22/26/EV204,0/218/337/B/22/26/EV218,0/343/438/B/22/26/EV343",
"toyota>Hilux|2393/150/400/D/24/26/2GD,2755/204/500/D/24/26/1GD",
"toyota>Supra|1998/258/400/E/19/26/B48,2998/340/500/E/19/26/B58,2998/381/500/E/19/26/B58",
"lexus>UX|1987/184/190/H/18/26/M20A,1987/199/190/H/23/26/M20A","lexus>NX|2487/244/270/H/21/26/A25A,2487/309/227/P/21/26/A25AP",
"lexus>RZ|0/204/266/B/23/26/EV204,0/313/435/B/23/26/EV313",
"honda>Civic|1996/184/315/H/22/26/LFB,1498/182/240/E/22/26/L15,1996/329/420/E/23/26/K20C",
"honda>Jazz|1498/109/253/H/20/26/LEB","honda>HR-V|1498/131/253/H/22/26/LEB",
"honda>CR-V|1996/184/335/H/23/26/LFB,1996/177/335/P/23/26/LFBP","honda>e|0/136/315/B/20/24/EV136,0/154/315/B/20/24/EV154",
"nissan>Qashqai|1332/140/240/E/21/26/HR13,1332/158/270/E/21/26/HR13,1497/190/330/H/22/26/KR15",
"nissan>Juke|999/114/200/E/19/26/HR10,1598/143/205/H/19/26/HR16",
"nissan>X-Trail|1497/204/330/H/22/26/KR15,1497/213/525/H/22/26/KR15e",
"nissan>Leaf|0/150/320/B/17/26/EV150,0/218/340/B/19/26/EV218",
"nissan>Ariya|0/218/300/B/22/26/EV218,0/242/300/B/22/26/EV242,0/306/600/B/22/26/EV306,0/394/600/B/22/26/EV394",
"nissan>Micra|999/92/160/E/17/23/HR10,1461/90/220/D/17/20/K9K",
"mazda>Mazda3|1998/122/213/E/19/26/PE,1998/186/240/E/19/26/PE,1998/150/213/E/19/26/SKYX",
"mazda>CX-5|1998/165/213/E/17/26/PE,2191/150/380/D/17/22/SH,2191/184/445/D/17/22/SH",
"mazda>CX-60|3283/254/550/D/22/26/KL,2488/327/500/P/22/26/PY","mazda>MX-5|1496/132/152/E/15/26/PE,1998/184/205/E/19/26/PE",
"subaru>Forester|1995/150/194/H/24/26/FB20","subaru>Solterra|0/218/337/B/22/26/EV218,0/343/438/B/22/26/EV343","subaru>BRZ|2387/234/250/E/21/26/FA24",
"suzuki>Swift|1197/83/107/H/24/26/K12,1197/90/112/H/17/24/K12","suzuki>Vitara|1373/129/235/E/15/26/K14,1373/115/170/H/19/26/K14H","suzuki>Jimny|1462/102/130/E/18/26/K15",
"hyundai>i10|998/67/96/E/19/26/G3LA,1197/84/118/E/19/26/G4LA",
"hyundai>i20|998/100/172/E/20/26/G3LE,998/120/200/E/20/26/G3LE,1482/160/253/E/20/26/G4LE",
"hyundai>i30|998/120/172/E/17/26/G3LE,1482/140/242/E/17/26/G4LD,1482/160/253/E/17/26/G4LE,1598/136/320/D/17/22/D4FB",
"hyundai>Tucson|1598/150/265/E/21/26/G4FJ,1598/180/265/E/21/26/G4FJ,1598/230/350/H/21/26/G4FT,1598/265/350/P/21/26/G4FTP,1598/136/320/D/21/23/D4FB",
"hyundai>Kona|998/120/200/E/23/26/G3LE,1598/141/265/H/23/26/G4LE,0/156/255/B/23/26/EV156,0/218/255/B/23/26/EV218",
"hyundai>Ioniq 5|0/170/350/B/21/26/EV170,0/218/350/B/21/26/EV218,0/229/350/B/21/26/EV229,0/325/605/B/21/26/EV325,0/650/770/B/24/26/EV650",
"hyundai>Ioniq 6|0/151/350/B/22/26/EV151,0/229/350/B/22/26/EV229,0/325/605/B/22/26/EV325",
"kia>Ceed|998/120/172/E/18/26/G3LE,1482/140/242/E/18/26/G4LD,1598/136/265/E/18/26/G4FJ,1598/136/320/D/18/22/D4FB",
"kia>Sportage|1598/150/265/E/22/26/G4FJ,1598/180/265/E/22/26/G4FJ,1598/230/350/H/22/26/G4FT,1598/265/350/P/22/26/G4FTP,1598/136/320/D/22/23/D4FB",
"kia>Niro|1580/141/265/H/22/26/G4LE,1580/183/265/P/22/26/G4LEP,0/204/255/B/22/26/EV204",
"kia>EV6|0/170/350/B/21/26/EV170,0/229/350/B/21/26/EV229,0/325/605/B/21/26/EV325,0/585/770/B/22/26/EV585",
"kia>EV9|0/204/350/B/23/26/EV204,0/215/605/B/23/26/EV215,0/380/700/B/23/26/EV380","kia>EV3|0/204/283/B/24/26/EV204",
"genesis>GV60|0/228/350/B/22/26/EV228,0/318/605/B/22/26/EV318,0/490/740/B/22/26/EV490",
"byd>Dolphin|0/95/180/B/22/26/EV95,0/177/290/B/22/26/EV177,0/204/310/B/23/26/EV204","byd>Atto 3|0/204/310/B/22/26/EV204",
"byd>Seal|0/204/310/B/23/26/EV204,0/313/360/B/23/26/EV313,0/530/670/B/23/26/EV530",
"byd>Seal U|0/218/330/B/23/26/EV218,1498/218/300/P/23/26/BYDP","byd>Han|0/245/350/B/21/26/EV245,0/517/700/B/21/26/EV517","byd>Tang|0/517/700/B/21/26/EV517",
"mg>MG4|0/170/250/B/22/26/EV170,0/204/250/B/22/26/EV204,0/245/350/B/22/26/EV245,0/435/600/B/23/26/EV435",
"mg>ZS|1498/106/141/E/17/26/15S4C,999/111/180/E/20/26/10E4E,0/143/280/B/19/26/EV143,0/156/280/B/22/26/EV156",
"mg>HS|1490/162/250/E/19/26/15E4E,1490/258/370/P/20/26/15E4EP","mg>MG3|1498/194/425/H/24/26/HYB194",
"tesla>Model 3|0/283/420/B/17/26/RWD,0/350/493/B/17/26/LR,0/510/660/B/17/26/PERF",
"tesla>Model Y|0/299/420/B/20/26/RWD,0/450/493/B/20/26/LR,0/514/660/B/20/26/PERF",
"tesla>Model S|0/670/850/B/12/26/DUAL,0/1020/1420/B/21/26/PLAID","tesla>Model X|0/670/850/B/15/26/DUAL,0/1020/1420/B/21/26/PLAID",
"tesla>Cybertruck|0/600/1000/B/23/26/AWD,0/845/1200/B/23/26/CYBERBEAST",
"ford>Fiesta|999/100/170/E/17/23/SFJE,999/125/170/E/17/23/SFJE,999/155/190/E/17/20/SFJE,1499/85/215/D/17/22/XWJA",
"ford>Focus|999/100/170/E/18/25/SFJE,999/125/170/E/18/25/SFJE,1497/150/240/E/18/25/JQJA,1995/115/280/D/18/25/YMJA,1995/150/370/D/18/22/T7JA",
"ford>Puma|999/125/170/E/19/26/SFJE,999/155/190/E/19/23/SFJE,999/125/210/H/19/26/SFJH",
"ford>Kuga|1497/150/240/E/19/26/JQJA,2488/225/200/H/19/26/Duratec,2488/243/200/P/20/26/DuratecP,1995/150/370/D/19/23/T7JA",
"ford>Mustang Mach-E|0/269/430/B/21/26/EV269,0/294/430/B/21/26/EV294,0/351/580/B/21/26/EV351,0/487/860/B/21/26/EV487",
"ford>Mustang|2261/315/475/E/23/26/EcoBoost23,5038/453/570/E/23/26/Coyote,5038/500/570/E/24/26/DarkHorse",
"ford>Ranger|1996/170/405/D/22/26/EcoBlue20,2993/240/600/D/22/26/V6Diesel,2261/281/450/P/23/26/PHEV23",
"chevrolet>Bolt EV|0/204/360/B/17/23/EV204","chevrolet>Corvette|6162/495/637/E/20/26/LT2,5462/670/623/E/23/26/LT6,5462/645/800/H/24/26/LT7E",
"chevrolet>Camaro|1998/275/400/E/16/24/LTG,6162/455/617/E/16/24/LT1,6162/650/881/E/17/23/LT4",
"jeep>Renegade|999/120/190/E/18/26/GSE,1332/150/270/E/18/26/GSET4,1598/120/320/D/18/23/MJT,1332/190/300/P/19/23/GSEP,1332/240/330/P/19/23/GSEP4",
"jeep>Avenger|1199/100/205/E/22/26/EB2,1199/100/205/H/23/26/EB2H,0/156/260/B/22/26/EV156",
"jeep>Compass|1332/130/190/E/18/26/GSET4,1332/150/270/E/18/26/GSET4,1598/130/320/D/18/23/MJT,1332/190/300/P/20/26/GSEP,1332/240/330/P/20/26/GSEP4",
"jeep>Wrangler|1995/272/400/E/17/26/GME,1995/380/470/P/21/26/GMEP,2143/200/450/D/17/22/VM",
"volvo>XC40|1498/129/245/E/17/26/B3,1969/190/300/E/17/26/B4,1969/211/350/P/19/26/B4P,1969/261/350/P/19/23/B4P",
"volvo>XC60|1969/250/350/E/17/26/B4,1969/310/400/P/17/26/B4P,1969/455/709/P/22/26/T8P",
"volvo>EX30|0/272/343/B/23/26/EV272,0/428/543/B/23/26/EV428","volvo>EX90|0/408/770/B/24/26/EV408,0/517/910/B/24/26/EV517",
"polestar>Polestar 2|0/231/330/B/20/26/EV231,0/272/490/B/20/26/EV272,0/299/490/B/24/26/EV299,0/408/660/B/20/23/EV408,0/476/740/B/24/26/EV476",
"jaguar>I-Pace|0/400/696/B/18/24/EV400",
"land_rover>Defender|1997/200/430/D/20/26/Ingenium,1997/240/500/D/20/26/Ingenium,2996/300/650/E/20/26/Ingenium6,1997/404/640/P/20/26/P400e,4999/525/625/E/21/26/V8",
"land_rover>Range Rover Evoque|1997/150/380/D/19/26/Ingenium,1997/200/430/D/19/26/Ingenium,1997/249/365/E/19/26/P250,1498/309/540/P/19/26/P300e",
"mini>Mini Electric|0/184/290/B/24/26/EV184,0/218/330/B/24/26/EV218","mini>Cooper SE|0/184/270/B/20/24/EV184",
"mini>Countryman|1499/136/220/E/23/26/B38,1998/218/360/E/23/26/B48,1499/163/250/E/23/26/B38",
"cupra>Tavascan|0/286/545/B/24/26/APP550,0/340/679/B/24/26/APP550D","xpeng>P7|0/267/440/B/20/26/EV267,0/473/717/B/20/26/EV473",
"xpeng>G6|0/296/440/B/23/26/EV296,0/487/660/B/23/26/EV487","nio>ET5|0/490/700/B/22/26/EV490","nio>ET7|0/653/850/B/22/26/EV653",
"zeekr>001|0/272/384/B/21/26/EV272,0/544/768/B/21/26/EV544","xiaomi>SU7|0/299/400/B/24/27/EV299,0/673/838/B/24/27/EV673",
"leapmotor>T03|0/95/158/B/21/26/EV95","leapmotor>C10|0/218/320/B/24/26/EV218","ora>03|0/143/210/B/22/26/EV143,0/171/250/B/22/26/EV171",
"aion>S Plus|0/204/350/B/21/26/EV204","vinfast>VF 8|0/349/500/B/22/26/EV349,0/402/620/B/22/26/EV402","togg>T10X|0/218/350/B/23/26/EV218,0/435/700/B/23/26/EV435",
"ferrari>Roma|3855/620/760/E/20/26/F154","ferrari>296 GTB|2992/830/740/P/22/26/F163","ferrari>SF90|3990/1000/800/P/19/26/F154P",
"ferrari>Purosangue|6496/725/716/E/22/26/F140","ferrari>12Cilindri|6496/830/678/E/24/27/F140",
"lamborghini>Huracán|5204/610/560/E/14/24/F140,5204/640/600/E/17/24/F140","lamborghini>Revuelto|6498/1015/807/P/23/27/L545",
"lamborghini>Urus|3996/650/850/E/18/26/EA825,3996/666/850/E/22/26/EA825,3996/730/950/P/24/26/EA825P","lamborghini>Temerario|3996/920/800/P/24/27/L411",
"mclaren>750S|3994/750/800/E/23/26/M840T","mclaren>Artura|2993/680/720/P/22/26/M630","bugatti>Chiron|7993/1500/1600/E/16/24/W16",
"bugatti>Tourbillon|8300/1800/1000/P/24/27/V16H","bugatti>Veyron|7993/1001/1250/E/06/15/W16","rimac>Nevera|0/1914/2360/B/21/26/EV1914",
"pininfarina>Battista|0/1900/2340/B/22/26/EV1900","lotus>Evija|0/2000/1704/B/23/26/EV2000","lotus>Eletre|0/612/710/B/23/26/EV612,0/918/985/B/23/26/EV918",
"koenigsegg>Jesko|5000/1600/1500/E/22/26/V8TT","ssc>Tuatara|5900/1750/1735/E/20/26/V8TT","hennessey>Venom F5|6600/1817/1617/E/22/26/Fury",
"aspark>Owl|0/1985/2000/B/20/26/EV1985","gordon_murray>T.50|3994/663/467/E/22/26/V12","czinger>21C|2880/1250/1400/P/23/26/V8H",
"rolls_royce>Spectre|0/585/900/B/23/26/EV585","bentley>Continental GT|3996/659/850/E/18/26/EA825,2894/782/1000/P/24/26/V8H",
"aston_martin>DB12|3982/680/800/E/23/26/M177","aston_martin>Vantage|3982/665/800/E/18/26/M177","maserati>MC20|3000/630/730/E/21/26/Nettuno",
"maserati>Grecale|1995/300/450/E/22/26/GME,2995/530/620/E/22/26/Nettuno","porsche>Panamera|2894/353/500/E/23/26/V6T,3996/680/850/P/23/26/V8H",
"smart>#1|0/272/343/B/22/26/EV272,0/428/543/B/22/26/EV428","smart>Fortwo|0/82/160/B/17/24/EV82",
"abarth>595|1368/145/206/E/16/23/TJet,1368/165/230/E/16/23/TJet,1368/180/250/E/16/23/TJet",
"abarth>500e|0/155/235/B/23/26/EV155","lancia>Ypsilon EV|0/156/260/B/24/26/EV156","drako>GTE|0/1200/1900/B/21/25/EV1200",
"rivian>R1T|0/835/1231/B/21/26/EV835","rivian>R1S|0/835/1231/B/22/26/EV835",
"lucid>Air|0/480/650/B/21/26/EV480,0/819/1200/B/21/26/EV819,0/1234/1939/B/22/26/EV1234",
"gmc>Hummer EV|0/1000/1500/B/22/26/EV1000","cadillac>Lyriq|0/340/440/B/22/26/EV340,0/500/610/B/22/26/EV500","cadillac>Escalade|6162/420/624/E/21/26/L87",
"ram>1500|5654/395/556/E/19/26/HEMI,2993/420/635/E/25/26/Hurricane","bollore>Bluecar|0/68/210/B/11/20/EV68","aixam>e-City|0/8/45/B/20/26/EV8",
"ligier>JS50|500/8/15/D/14/26/Lombardini","microcar>M.Go|500/8/15/D/16/26/Lombardini","chatenet>CH40|500/8/15/D/15/26/Lombardini",
"lada>Niva|1690/83/129/E/06/26/21214,1774/83/129/E/20/26/21214M","lada>Vesta|1598/106/148/E/15/26/21129,1774/122/170/E/15/26/21179",
"uaz>Patriot|2693/135/210/E/06/26/ZMZ409","toyota>Land Cruiser|2755/204/500/D/23/26/1GD,3346/415/650/D/23/26/F33A",
"honda>Civic Type R|1996/329/420/E/23/26/K20C1","nissan>GT-R|3799/570/637/E/17/24/VR38,3799/600/652/E/17/24/VR38N","nissan>Z|2997/405/475/E/22/26/VR30",
"subaru>WRX|2387/275/350/E/21/26/FA24","mazda>MX-30|0/145/271/B/20/26/EV145","suzuki>Across|2487/306/227/P/20/26/A25AP",
"mitsubishi>Outlander|2360/248/450/P/21/26/4B12P","mitsubishi>Eclipse Cross|1499/163/250/E/17/26/4B40,2360/188/300/P/17/26/4B12P",
"isuzu>D-Max|1898/163/360/D/20/26/RZ4E","kgm>Torres EVX|0/207/339/B/23/26/EV207","hyundai>Nexo|0/163/395/B/18/26/FCEV163",
"hopium>Machina|0/500/700/B/25/27/FCEV500","namx>HUV|0/550/700/B/25/27/FCEV550"
];

/* ═══ FAMILLES DÉRIVÉES ═══ */
const FAM={EB2:[["1.2 PureTech 82","EB2",1199,82,118,"Essence"],["1.2 PureTech 110","EB2ADTD",1199,110,205,"Essence"],["1.2 PureTech 130","EB2ADTX",1199,130,230,"Essence"]],
EP6:[["1.6 THP 156","EP6CDT",1598,156,240,"Essence",2006,2015],["1.6 PureTech 180","EP6FADTX",1598,180,250,"Essence"]],
DV5:[["1.5 BlueHDi 100","DV5RC",1499,100,250,"Diesel"],["1.5 BlueHDi 130","DV5RUC",1499,130,300,"Diesel"]],
DW10:[["2.0 BlueHDi 160","DW10FC",1997,160,400,"Diesel"],["2.0 BlueHDi 180","DW10FC",1997,180,400,"Diesel"]],
EA211:[["1.0 TSI 95","CHZD",999,95,175,"Essence"],["1.0 TSI 110","CHZD",999,110,200,"Essence"],["1.5 TSI 130","DPCA",1498,130,200,"Essence"],["1.5 TSI 150","DPCA",1498,150,250,"Essence"]],
EA888:[["2.0 TSI 190","CZPB",1984,190,320,"Essence"],["2.0 TSI 245","DKZA",1984,245,370,"Essence"]],
EA288:[["2.0 TDI 115","DSUA",1968,115,280,"Diesel"],["2.0 TDI 150","DSRA",1968,150,340,"Diesel"]],
H4D:[["1.0 TCe 90","H4D",999,90,160,"Essence"],["1.0 TCe 100","H4Dt",999,100,160,"Essence"]],
H5H:[["1.3 TCe 130","H5Ht",1332,130,240,"Essence"],["1.3 TCe 140","H5Ht",1332,140,260,"Essence"]],
K9K:[["1.5 dCi 90","K9K",1461,90,220,"Diesel"],["1.5 Blue dCi 115","K9K",1461,115,270,"Diesel"]],
SFJE:[["1.0 EcoBoost 100","SFJE",999,100,170,"Essence"],["1.0 EcoBoost 125","SFJE",999,125,170,"Essence"]],
B38:[["1.5 B38 136","B38",1499,136,220,"Essence"]],B48:[["2.0 B48 184","B48",1998,184,300,"Essence"]],
B47:[["2.0 B47 150","B47",1995,150,350,"Diesel"],["2.0 B47 190","B47",1995,190,400,"Diesel"]],
N47:[["2.0 N47 143","N47D20",1995,143,350,"Diesel",2007,2014]],
M282:[["1.3 M282 136","M282",1332,136,200,"Essence"],["1.3 M282 163","M282",1332,163,250,"Essence"]],
M254:[["2.0 M254 204","M254",1999,204,300,"Essence"]],OM654:[["2.0 OM654 150","OM654",1950,150,320,"Diesel"],["2.0 OM654 190","OM654",1950,190,400,"Diesel"]],
OM651:[["2.2 OM651 170","OM651",2143,170,400,"Diesel",2008,2018]],NR2:[["1.5 Hybrid 116","M15A",1490,116,120,"Hybride"]],
ZR2:[["1.8 Hybrid 140","2ZR",1798,140,185,"Hybride"]],M20A:[["2.0 Hybrid 197","M20A",1987,197,190,"Hybride"]],
A25A:[["2.5 Hybrid 222","A25A",2487,222,221,"Hybride"]],G4FJ:[["1.6 T-GDi 150","G4FJ",1598,150,265,"Essence"],["1.6 T-GDi 180","G4FJ",1598,180,265,"Essence"]],
G4LE:[["1.5 T-GDi 160","G4LE",1482,160,253,"Essence"]],D4FB:[["1.6 CRDi 136","D4FB",1598,136,320,"Diesel"]],
EV:[["Électrique 136 ch","EV136",0,136,260,"Électrique"],["Électrique 204 ch","EV204",0,204,310,"Électrique"]]};
const BFAM={peugeot:["EB2","EP6","DV5","DW10","EV"],citroen:["EB2","EP6","DV5","DW10","EV"],ds:["EB2","EP6","DV5","DW10","EV"],opel:["EB2","EP6","DV5","DW10","EV"],vauxhall:["EB2","EP6","DV5","DW10","EV"],fiat:["EB2","EV"],lancia:["EB2","EV"],abarth:["EB2","EV"],volkswagen:["EA211","EA888","EA288","EV"],audi:["EA211","EA888","EA288","EV"],seat:["EA211","EA888","EA288"],cupra:["EA211","EA888","EV"],skoda:["EA211","EA888","EA288","EV"],renault:["H4D","H5H","K9K","EV"],dacia:["H4D","H5H","K9K","EV"],ford:["SFJE","EV"],bmw:["B38","B48","B47","N47","EV"],mini:["B38","B48","EV"],mercedes:["M282","M254","OM654","OM651","EV"],toyota:["NR2","ZR2","M20A","A25A","EV"],lexus:["ZR2","M20A","A25A","EV"],hyundai:["G4FJ","G4LE","D4FB","EV"],kia:["G4FJ","G4LE","D4FB","EV"],nissan:["H5H","K9K","EV"],volvo:["EA211","EA288","EV"]};
const FLAB=[[/^EB/,"PureTech"],[/^EP6/,"THP"],[/^DV/,"BlueHDi"],[/^DW/,"BlueHDi"],[/^CHZ|^CHY|^CJZ|^DPC/,"TSI"],[/^CZP|^DKZ|^DNN|^DJH|^DNF|^CZPC/,"TSI"],[/^DSR|^DSU|^DEU|^DTU/,"TDI"],[/^H4D/,"TCe"],[/^H5H/,"TCe"],[/^K9K/,"dCi"],[/^M9R/,"dCi"],[/^SFJ/,"EcoBoost"],[/^BCA|^YMA/,"EcoBlue"],[/^B38|^B48|^B58/,"TwinPower"],[/^B47|^N47/,"diesel"],[/^M25|^M26|^M28/,"essence"],[/^OM6/,"diesel"],[/^2NR|^2ZR|^M15A|^M20A|^A25A|^LFB|^LEB|^H4M|^HR1/,"Hybrid"],[/^G4F|^G4L|^G3L/,"T-GDi"],[/^D4F/,"CRDi"],[/^EV|^APP/,"Électrique"]];
const famL=c=>{for(const[r,l]of FLAB)if(r.test(c))return l;return "moteur";};
const engL=(cc,ch,f,c)=>f==="Électrique"?"Électrique "+ch+" ch":(cc/1000).toFixed(1)+" "+famL(c)+" "+ch;

/* ═══ PANNES CIBLÉES ═══ */
const FRAW=[
"M01|Courroie humide PureTech — désintégration|CRITIQUE|Très fréquent|40000|120000|peugeot,citroen,ds,opel,vauxhall||EB2|Essence|60|140|2012|2026|Voyant pression huile,Claquement moteur,Perte puissance,Fumée bleue|Courroie désintégrée,Crépine colmatée,Huile non conforme|Kit distribution URGENT,Nettoyage circuit huile,Pompe à huile + crépine,Huile 0W30 C2|800|4000|P0016,P0520,P0522|moteur",
"M02|Bougies défectueuses TSB Stellantis 21.07.2026|Élevée|Fréquent|0|60000|peugeot,citroen,ds,opel,fiat,alfa_romeo,jeep,abarth,lancia||EB2,GSE,TJet|Essence|60|180|2017|2026|Voyant moteur,Ratés allumage,À-coups,Surconsommation|Écartement électrode incorrect usine|Remplacement GRATUIT 4 bougies TSB,Bougies NGK/Bosch spécifiques|0|200|P0300,P0301,P0302,P0303,P0304|moteur",
"M03|PureTech 110/130 — wastegate turbo grippée|Élevée|Fréquent|50000|150000|peugeot,citroen,ds,opel|208,2008,308,3008,C3,C4,C5 Aircross,DS 3 Crossback,DS 4,DS 7,Corsa,Mokka,Grandland|EB2ADTD,EB2ADTX,EB2ADTS|Essence|100|135|2014|2026|Perte puissance,Mode dégradé,Sifflement turbo|Wastegate grippée,Actionneur turbo HS,Tringlerie encrassée|Nettoyage/remplacement wastegate,Contrôle actionneur,Test dépression|450|1600|P0299,P2563,P0234|moteur",
"M04|PureTech — calamine soupapes admission|Élevée|Fréquent|60000|160000|peugeot,citroen,ds,opel||EB2|Essence|80|135|2012|2026|Ralenti instable,Ratés à froid,Perte puissance|Injection directe,Calamine soupapes,Usage urbain|Décalaminage hydrogène,Nettoyage admission,Additif curatif|250|800|P0300,P0171|moteur",
"M05|THP 156/165 — chaîne distribution allongée|CRITIQUE|Très fréquent|60000|160000|peugeot,citroen,ds,mini|308,508,RCZ,C4,DS3,DS 5,Mini 3 portes,Clubman|EP6|Essence|150|200|2006|2016|Bruit chaîne à froid,Calage,Ratés,Voyant moteur|Allongement chaîne,Tendeur hydraulique HS,Guides usés|Kit chaîne complet,Tendeur + guides,Contrôle déphaseurs|1200|3000|P0016,P0017,P0011|moteur",
"M06|THP — consommation huile segments|Élevée|Fréquent|60000|180000|peugeot,citroen,ds,mini||EP6|Essence|150|200|2006|2018|Baisse niveau huile,Fumée bleue,Bougies encrassées|Segments usés,Joints queues soupape,Déshuileur HS|Test compression,Remplacement segments,Déshuileur neuf|1200|4000|P0301,P0302|moteur",
"M07|THP — pompe haute pression défaillante|Élevée|Moyen|70000|170000|peugeot,citroen,ds,mini||EP6|Essence|150|200|2007|2018|Démarrage long,Perte puissance,Calage à chaud|Pompe HP usée,Poussoir came usé|Remplacement pompe HP,Contrôle poussoir,Vidange|600|1500|P0087,P0088|moteur",
"M08|BlueHDi — pompe AdBlue cristallisée|Élevée|Très fréquent|40000|150000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Voyant AdBlue,Compte à rebours démarrage,Mode dégradé|Pompe cristallisée,Injecteur urée bouché,Capteur NOx HS|Pompe AdBlue neuve,Injecteur urée,Capteur NOx,Réinitialisation|400|1500|P2458,P249C,P20EE|emission",
"M09|BlueHDi 130 — FAP colmaté usage urbain|Élevée|Fréquent|60000|180000|peugeot,citroen,ds,opel|308,3008,5008,C4,C5 Aircross,DS 4,DS 7,Astra,Grandland|DV5RUC|Diesel|120|140|2017|2026|Voyant FAP,Mode dégradé,Régénération impossible|Trajets courts,Capteur pression HS,Additif Eolys épuisé|Régénération forcée,Nettoyage FAP,Recharge additif,Capteur neuf|250|2200|P2463,P2002,P244B|emission",
"M10|BlueHDi — vanne EGR encrassée|Élevée|Fréquent|50000|170000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Perte puissance,Fumée noire,Ralenti instable|Suies EGR,Actionneur grippé,Refroidisseur encrassé|Nettoyage EGR,Remplacement vanne,Adaptation calculateur|250|800|P0401,P0402,P0403|emission",
"M11|BlueHDi — injecteurs fuite retour|Élevée|Moyen|90000|200000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|100|190|2014|2026|Démarrage difficile,Claquement,Fumée noire|Injecteur usé,Fuite retour excessive|Test retour,Remplacement injecteurs,Codage IMA|500|2200|P0201,P0202,P0203,P0204|moteur",
"M12|EAT8 — à-coups à froid et mécatronique|Élevée|Fréquent|40000|160000|peugeot,citroen,ds,opel|308,3008,5008,508,C5 Aircross,DS 4,DS 7,Astra,Grandland|EB2ADTX,EP6FADTX,DV5RUC,DW10FC|Essence,Diesel,Hybride rechargeable|120|230|2017|2026|À-coups à froid,Vibrations,Passages brutaux,Mode dégradé boîte|Huile ATF usée,Mécatronique HS,Logiciel TCM obsolète|Mise à jour TCM,Vidange ATF AW-1,Mécatronique neuve|250|3800|P1735,P0700,P0715|transmission",
"M13|EAT6 — convertisseur / patinage|Élevée|Moyen|70000|180000|peugeot,citroen,ds,opel|308,3008,508,DS 5|EP6,DV6|Essence,Diesel|110|180|2013|2020|Patinage,À-coups,Surchauffe boîte|Convertisseur usé,Huile dégradée|Vidange EAT6,Remplacement convertisseur|600|2800|P0730,P0741|transmission",
"M14|Hybride rechargeable 225/300 — onduleur HV|CRITIQUE|Moyen|30000|150000|peugeot,citroen,ds,opel|3008,508,5008,C5 Aircross,DS 4,DS 7,Grandland|EP6FADTXD,EP6PSE|Hybride rechargeable|180|370|2019|2026|Voyant hybride,Perte assistance électrique,Mode thermique seul|Onduleur HV HS,Batterie déséquilibrée,Refroidissement HV|Diagnostic HV,Onduleur neuf,Équilibrage cellules|1500|5000|P0A08,P0A1F|batterie",
"M15|VE Stellantis — chargeur embarqué OBC|Élevée|Moyen|20000|140000|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV136,EV156|Électrique|130|160|2019|2026|Charge AC impossible,Charge très lente,Voyant charge|OBC HS,Fusible OBC,Prise Type2 usée|Remplacement OBC,Contrôle prise,Test autre borne|600|2400||electrique",
"M16|VE Stellantis — batterie 12V auxiliaire HS|Moyenne|Très fréquent|30000|110000|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV|Électrique|130|160|2019|2026|Ne démarre pas,Multiples voyants,Électronique instable|Batterie 12V usée 3-5 ans,DC-DC HS|Batterie 12V neuve,Test DC-DC|150|600||electrique",
"M17|Partner/Rifter — EGR + FAP utilitaire|Élevée|Fréquent|60000|200000|peugeot,citroen|Partner,Rifter,Berlingo|DV5|Diesel|75|135|2008|2026|Perte puissance,Fumée,Voyant antipollution|Usage urbain intensif,EGR/FAP saturés|Nettoyage EGR + FAP,Régénération forcée|300|2000|P0401,P2463|emission",
"M20|1.2 TCe H5F — consommation huile excessive|CRITIQUE|Très fréquent|30000|120000|renault,dacia,nissan|Clio,Captur,Megane,Kadjar,Duster,Qashqai|H5F|Essence|110|135|2012|2018|Baisse niveau huile rapide,Fumée bleue,Casse moteur|Segments défectueux,Pression huile insuffisante,Carter poreux|Test compression,Remplacement moteur sous campagne,Contrôle niveau fréquent|1500|6000|P0522,P0301|moteur",
"M21|1.3 TCe H5Ht — courroie distribution huile|CRITIQUE|Fréquent|50000|130000|renault,dacia,nissan,mercedes|Clio,Captur,Megane,Kadjar,Arkana,Austral,Duster,Classe A,GLA,Qashqai|H5H,HR13,M282|Essence|110|165|2018|2026|Voyant pression huile,Claquement,Perte puissance|Courroie immergée désintégrée,Crépine colmatée|Kit distribution URGENT,Nettoyage circuit,Huile conforme RN17|900|3500|P0016,P0520,P0522|moteur",
"M22|1.0 TCe H4Dt — turbo wastegate|Élevée|Moyen|50000|150000|renault,dacia|Clio,Captur,Sandero,Duster,Jogger|H4D|Essence|85|115|2019|2026|Perte puissance,Mode dégradé,Sifflement|Wastegate grippée,Actionneur HS|Contrôle actionneur,Remplacement turbo|500|1500|P0299,P2563|moteur",
"M23|1.5 dCi K9K — injecteurs / limaille|CRITIQUE|Fréquent|80000|200000|renault,dacia,nissan|Clio,Megane,Scenic,Kangoo,Duster,Logan,Micra|K9K|Diesel|70|120|2006|2022|Démarrage difficile,Claquement,Fumée,Limaille|Injecteurs usés,Limaille circuit HP,Pompe HP usée|Test retour,Remplacement injecteurs,Rinçage circuit HP,Pompe HP|600|3000|P0201,P0087,P0088|moteur",
"M24|1.5 dCi — FAP + vanne EGR|Élevée|Très fréquent|60000|180000|renault,dacia,nissan|Clio,Megane,Captur,Kadjar,Duster,Logan,Qashqai|K9K|Diesel|75|120|2010|2026|Voyant antipollution,Mode dégradé,Fumée noire|EGR encrassée,FAP saturé,Capteur pression HS|Nettoyage EGR,Régénération FAP,Capteur neuf|250|2000|P0401,P2463,P244B|emission",
"M25|EDC 6/7 — mécatronique et double embrayage|Élevée|Très fréquent|40000|160000|renault,dacia|Clio,Captur,Megane,Kadjar,Sandero,Jogger|H4D,H5H,K9K|Essence,Diesel|90|165|2013|2026|À-coups,Perte de rapport,Voyant boîte,Patinage|Mécatronique EDC HS,Embrayage double usé,Actionneurs|Mécatronique neuve,Kit double embrayage,Adaptation TCM|1000|3200|P1735,P0700,P0730|transmission",
"M26|E-Tech — boîte crabot multimode|Élevée|Moyen|30000|150000|renault,dacia|Clio,Captur,Arkana,Austral,Jogger|H4Me,HR12|Hybride|130|205|2020|2026|À-coups,Perte de rapport,Bruit crabot,Voyant hybride|Actionneurs crabot,Logiciel HV,Embrayage|Mise à jour calculateur,Remplacement boîte crabot|600|3500|P0A1F,P1735|transmission",
"M27|Zoe — dégradation batterie / chargeur caméléon|Élevée|Fréquent|60000|200000|renault|Zoe|R110,R135|Électrique|80|140|2012|2024|Perte autonomie,Charge AC impossible,Barres batterie|Cellules vieillissantes,Chargeur caméléon HS,BMS|Test SOH batterie,Remplacement chargeur,Mise à jour BMS|800|9000|P0A08,P0A1F|batterie",
"M28|Megane/5 E-Tech — charge AC limitée|Élevée|Moyen|10000|120000|renault|Megane E-Tech,5 E-Tech,Scenic E-Tech|EV|Électrique|95|225|2022|2027|Charge lente,Charge interrompue,Voyant charge|OBC défaillant,Logiciel BMS,Prise véhicule|Mise à jour BMS,Remplacement OBC|400|2400||electrique",
"M29|1.6 dCi R9M — chaîne distribution|CRITIQUE|Moyen|80000|200000|renault,nissan,mercedes|Scenic,Kadjar,Talisman,Espace,X-Trail,Qashqai,Classe A,Classe C|R9M,OM607,OM608|Diesel|110|165|2011|2022|Bruit chaîne,Voyant moteur,Calage|Allongement chaîne,Tendeur HS|Kit chaîne complet,Tendeur neuf|1300|3000|P0016,P0017|moteur",
"M30|2.0 dCi M9R — turbo + FAP|Élevée|Fréquent|80000|200000|renault,nissan|Trafic,Master,Espace,Koleos,X-Trail|M9R|Diesel|110|190|2006|2026|Perte puissance,Fumée,Mode dégradé|Turbo géométrie grippée,FAP saturé|Nettoyage turbo,Régénération FAP,Remplacement turbo|500|2200|P0299,P2463|moteur",
"M31|Dacia Spring — puissance limitée / batterie|Élevée|Moyen|20000|120000|dacia|Spring|EV45,EV65|Électrique|40|70|2021|2026|Puissance réduite,Charge lente,Autonomie faible|Batterie LFP déséquilibrée,BMS,Refroidissement passif|Mise à jour BMS,Équilibrage cellules,Contrôle HV|300|4000|P0A08|batterie",
"M40|1.0 TSI EA211 — courroie humide|CRITIQUE|Fréquent|50000|140000|volkswagen,audi,seat,skoda,cupra|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Q2,Ibiza,Leon,Arona,Fabia,Scala,Kamiq|CHZD,CHY,DLAA|Essence|60|120|2017|2026|Voyant pression huile,Claquement,Perte puissance|Courroie immergée désintégrée,Crépine colmatée|Kit distribution,Nettoyage circuit,Huile VW 508 00|800|3000|P0016,P0520,P0522|moteur",
"M41|1.5 TSI EVO — à-coups à froid (kangaroo)|Élevée|Très fréquent|10000|120000|volkswagen,audi,seat,skoda,cupra|Golf,Polo,T-Roc,Taigo,Tiguan,Passat,A3,Q3,Leon,Octavia,Karoq,Ateca,Formentor|DPCA,DADA|Essence|125|155|2017|2023|À-coups à froid,Calage au ralenti,Perte puissance intermittente|Logiciel ECM,Injection lean burn,Capteur pression rail|Mise à jour ECM TPI,Contrôle injecteurs,Nettoyage admission|150|900|P0300,P0171,P2196|moteur",
"M42|2.0 TSI EA888 Gen3 — consommation huile|Élevée|Fréquent|60000|180000|volkswagen,audi,seat,skoda,cupra|Golf,Tiguan,Passat,Arteon,A3,A4,A5,Q3,Q5,Leon,Octavia,Superb,Formentor|CZPB,DKZA,DNNA,DJHA,CZPC|Essence|180|320|2013|2026|Baisse niveau huile,Fumée bleue,Bougies encrassées|Segments usés,Déshuileur HS,Joints queues soupape|Test compression,Segments neufs,Déshuileur|1500|5000||moteur",
"M43|2.0 TSI EA888 — chaîne distribution allongée|CRITIQUE|Moyen|80000|200000|volkswagen,audi,seat,skoda|Golf,A3,A4,Q3,Leon,Octavia|CZPB,CJXC,CDNC|Essence|180|265|2008|2018|Bruit chaîne à froid,Voyant moteur,Calage|Allongement chaîne,Tendeur HS|Kit chaîne complet,Tendeur + guides|1200|3200|P0016,P0017|moteur",
"M44|2.0 TDI EA288 — vanne EGR + refroidisseur|Élevée|Très fréquent|60000|180000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,Touran,A3,A4,Q3,Q5,Leon,Octavia,Superb,Kodiaq,Ateca|DSRA,DSRB,DSUA,DTUA,DEU|Diesel|110|205|2012|2026|Perte puissance,Fumée,Voyant antipollution,Fuite LDR|EGR encrassée,Refroidisseur EGR fissuré,Actionneur|Nettoyage/remplacement EGR,Refroidisseur neuf,Adaptation|350|1600|P0401,P0402,P049D|emission",
"M45|2.0 TDI — FAP saturé + capteur pression|Élevée|Fréquent|70000|200000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,A4,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DEU|Diesel|110|205|2012|2026|Voyant FAP,Mode dégradé,Régénération impossible|Trajets courts,Capteur pression différentielle HS|Capteur neuf,Régénération forcée,Nettoyage FAP|250|2300|P2463,P2002,P244B|emission",
"M46|2.0 TDI — système AdBlue SCR|Élevée|Fréquent|50000|170000|volkswagen,audi,skoda,seat|Golf,Passat,Tiguan,A4,A6,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DEU|Diesel|110|205|2014|2026|Voyant AdBlue,Démarrage bloqué compte à rebours|Pompe AdBlue HS,Injecteur urée,Capteur NOx|Module AdBlue neuf,Capteur NOx,Réinitialisation|500|1700|P2458,P20EE,P202B|emission",
"M47|DSG7 DQ200 — mécatronique défaillante|CRITIQUE|Très fréquent|40000|160000|volkswagen,audi,seat,skoda|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Ibiza,Leon,Arona,Fabia,Scala,Octavia,Kamiq|CHZD,DPCA,DSUA,CZCA|Essence,Diesel|90|155|2008|2026|À-coups,Perte de rapport,Mode dégradé,Voyant boîte clignotant|Mécatronique DQ200 HS,Accumulateur pression,Électrovannes|Mécatronique neuve,Vidange DSG,Adaptation|1500|3500|P1735,P0700,P17BF|transmission",
"M48|DSG6 DQ250 — embrayage multidisque usé|Élevée|Fréquent|80000|200000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,Q3,Leon,Octavia,Superb|CZPB,DSRA,CFFB|Essence,Diesel|140|205|2006|2022|Patinage,À-coups,Odeur brûlé|Embrayages usés,Huile DSG dégradée|Kit embrayages,Vidange DQ250 tous 60 000 km|1200|3000|P0730,P0741|transmission",
"M49|DSG7 DQ381 — à-coups / logiciel|Élevée|Moyen|30000|150000|volkswagen,audi,skoda,cupra|Golf,Tiguan,Passat,A3,Q3,Octavia,Superb,Formentor|DKZA,DNNA,DJHA,DSRB|Essence,Diesel|150|320|2017|2026|À-coups à froid,Passages brusques|Logiciel TCM,Huile DSG|MAJ TCM,Vidange DQ381|250|1200|P1735|transmission",
"M50|ID/MEB — bugs logiciels 12V et HV|Élevée|Très fréquent|5000|120000|volkswagen,skoda,audi,cupra|ID.3,ID.4,ID.5,ID.7,Enyaq,Elroq,Q4 e-tron,Born,Tavascan|APP310,APP550,EV|Électrique|140|350|2020|2026|Écran figé,Perte de puissance,Charge interrompue,Voyants multiples|Logiciel ICAS,Batterie 12V faible,BMS|MAJ logiciel 3.x,Batterie 12V neuve,Reset calculateurs|150|1500||electrique",
"M51|ID/MEB — chargeur OBC et prise CCS|Élevée|Moyen|20000|150000|volkswagen,skoda,audi|ID.3,ID.4,ID.5,Enyaq,Q4 e-tron|APP|Électrique|140|350|2020|2026|Charge DC impossible,Charge AC lente,Échauffement prise|OBC HS,Contacteur CCS,Verrouillage prise|OBC neuf,Prise CCS,Contrôle contacteurs|700|3000||electrique",
"M52|e-tron / Q8 e-tron — modules batterie HV|CRITIQUE|Moyen|40000|180000|audi|e-tron GT,Q8 e-tron,Q6 e-tron|EV|Électrique|300|700|2019|2026|Perte autonomie,Charge limitée,Voyant batterie rouge|Module cellules défectueux,Refroidissement HV,BMS|Diagnostic HV,Remplacement module,MAJ BMS|2500|20000|P0A08,P0A1F|batterie",
"M53|1.4 TSI EA211 — chaîne / tendeur|CRITIQUE|Fréquent|70000|180000|volkswagen,audi,seat,skoda|Golf,Polo,A1,A3,Ibiza,Leon,Fabia,Octavia|CAXA,CJZD,CMBA|Essence|110|160|2008|2016|Bruit chaîne démarrage,Calage,Ratés|Chaîne allongée,Tendeur défaillant|Kit chaîne + tendeur,Contrôle guides|1100|2800|P0016,P0011|moteur",
"M60|N47 — chaîne distribution côté boîte|CRITIQUE|Très fréquent|80000|200000|bmw,mini|Série 1,Série 3,Série 5,X1,X3,Série 1 E87,Série 3 E90,X3 E83,Clubman,Countryman|N47|Diesel|110|210|2007|2015|Bruit chaîne côté boîte,Calage,Casse moteur|Allongement chaîne,Guides cassés,Tendeur HS|Kit chaîne complet dépose boîte/moteur,Guides + tendeur|1800|4500|P0016,P0017|moteur",
"M61|B47 — refroidisseur EGR fissuré (rappel incendie)|CRITIQUE|Rappel|60000|200000|bmw,mini|Série 1,Série 2,Série 3,Série 5,X1,X2,X3,X4,Clubman,Countryman|B47|Diesel|140|235|2014|2026|Fuite LDR,Fumée blanche,Odeur brûlé,Surchauffe|Fissure refroidisseur EGR,Fuite glycol vers échappement|REMPLACEMENT GRATUIT refroidisseur EGR (rappel),Contrôle VIN|0|0|P0401,P0217|emission",
"M62|B48/B58 — fuite huile cache-culbuteurs|Élevée|Fréquent|60000|180000|bmw,mini,toyota|Série 1,Série 3,Série 5,X1,X3,X5,Z4,Supra,Countryman|B48,B58|Essence|150|400|2015|2026|Odeur huile brûlée,Fuite sur échappement,Fumée habitacle|Joint cache-culbuteurs durci,Déshuileur intégré HS|Remplacement cache-culbuteurs complet,Joint neuf|400|1200||moteur",
"M63|B47/B57 — système AdBlue SCR|Élevée|Fréquent|50000|180000|bmw|Série 3,Série 5,Série 7,X3,X5,X7|B47,B57|Diesel|150|400|2014|2026|Voyant AdBlue,Démarrage bloqué,Mode dégradé|Pompe AdBlue,Injecteur urée,Capteur NOx|Module AdBlue,Capteur NOx,Réinitialisation|600|1900|P2458,P20EE|emission",
"M64|B48 — chaîne distribution / VANOS|Élevée|Moyen|80000|200000|bmw,mini|Série 1,Série 3,X1,X3,Clubman,Countryman|B48|Essence|150|310|2014|2026|Bruit chaîne,Voyant moteur,Perte puissance|Chaîne allongée,VANOS encrassé|Kit chaîne,Nettoyage VANOS|1300|3200|P0016,P0011|moteur",
"M65|ZF8HP — à-coups / huile usée|Élevée|Fréquent|80000|200000|bmw,audi,jaguar,land_rover,alfa_romeo,rolls_royce|Série 3,Série 5,Série 7,X3,X5,X7,A6,A8,Q7,Q8,XF,F-Pace,Discovery,Giulia,Stelvio,Ghost|B48,B58,B47,B57,M256,OM654,GME|Essence,Diesel|150|600|2010|2026|À-coups à froid,Passages brusques,Patinage|Huile ZF8 usée,Mécatronique,Logiciel TCM|Vidange ZF8 LifeGuard 8,MAJ TCM,Mécatronique|350|3500|P0730,P0741|transmission",
"M66|BMW i — batterie HV et charge|CRITIQUE|Moyen|30000|180000|bmw|i3,i4,iX,iX1,iX3,i5,i7|EV|Électrique|170|650|2013|2026|Perte autonomie,Charge impossible,Voyant HV|Modules cellules,BMS,SME,Refroidissement|Diagnostic HV,Remplacement module,MAJ BMS|2000|18000|P0A08,P0A1F|batterie",
"M67|Mini Cooper SE — OBC et pompe thermique HV|Élevée|Moyen|25000|140000|mini|Cooper SE,Mini Electric,Aceman|EV|Électrique|180|225|2020|2026|Charge AC impossible,Charge lente,Voyant charge|OBC HS,Pompe refroidissement batterie|OBC neuf,Pompe thermique HV|700|2600||electrique",
"M68|B38 3 cylindres — support moteur / vibrations|Moyenne|Fréquent|40000|150000|bmw,mini|Série 1,Série 2 Active Tourer,X1,X2,Mini 3 portes,Countryman|B38|Essence|100|145|2014|2026|Vibrations au ralenti,Claquement,Support affaissé|Support moteur hydraulique HS,Silentbloc|Remplacement support moteur,Contrôle silentblocs|300|900||moteur",
"M70|OM651 — injecteurs piézo|CRITIQUE|Fréquent|80000|200000|mercedes|Classe C W204,Classe E W212,Classe C,Classe E,GLC,GLE,Vito,Sprinter|OM651|Diesel|130|210|2008|2018|Claquement,Démarrage difficile,Fumée,Casse moteur|Injecteurs piézo HS,Limaille circuit|Remplacement injecteurs,Rinçage circuit HP,Pompe HP|1200|4500|P0201,P0202,P0087|moteur",
"M71|OM651 — chaîne distribution allongée|CRITIQUE|Moyen|100000|220000|mercedes|Classe C W204,Classe E W212,Classe C,GLC,Vito|OM651|Diesel|130|210|2008|2018|Bruit chaîne,Voyant moteur,Calage|Allongement chaîne,Tendeur|Kit chaîne complet|1500|3800|P0016,P0017|moteur",
"M72|OM654/OM608 — AdBlue + capteur NOx|Élevée|Très fréquent|40000|170000|mercedes|Classe A,Classe B,Classe C,Classe E,GLA,GLB,GLC,GLE,Vito|OM654,OM608|Diesel|110|270|2016|2026|Voyant AdBlue,Compte à rebours,Mode dégradé|Pompe AdBlue,Injecteur urée,Capteur NOx amont/aval|Module AdBlue,Capteurs NOx,Réinitialisation SCN|500|1900|P2458,P20EE,P202B|emission",
"M73|M282 1.3 — courroie humide / segments|CRITIQUE|Moyen|50000|150000|mercedes,renault,dacia,nissan|Classe A,Classe B,GLA,GLB,CLA,Clio,Captur,Qashqai|M282,H5H,HR13|Essence|110|170|2018|2026|Voyant pression huile,Perte puissance,Fumée bleue|Courroie immergée,Segments|Kit distribution,Nettoyage circuit,Test compression|900|3800|P0016,P0522|moteur",
"M74|M256 — EQ Boost 48V|Élevée|Moyen|40000|160000|mercedes|Classe E,Classe S,GLE,GLS,CLS,AMG GT|M256|Essence|330|450|2017|2026|Voyant 48V,Perte assistance,Démarrage impossible|Batterie 48V HS,Démarreur-alternateur,Convertisseur DC/DC|Batterie 48V neuve,Remplacement RSG,Diagnostic 48V|1200|4000|P0A1F,P0562|electrique",
"M75|9G-Tronic — à-coups / logiciel TCM|Élevée|Fréquent|50000|180000|mercedes|Classe C,Classe E,Classe S,GLC,GLE,GLS,Classe V|M254,M256,OM654|Essence,Diesel|150|450|2013|2026|À-coups à froid,Passages brusques,Vibrations|Huile 9G usée,Logiciel TCM,Convertisseur|Vidange 9G ATF,MAJ TCM SCN,Contrôle convertisseur|400|3000|P0730,P0741|transmission",
"M76|Mercedes EQ — batterie HV / charge|CRITIQUE|Moyen|30000|180000|mercedes|EQA,EQB,EQC,EQE,EQE SUV,EQS,EQS SUV|EV|Électrique|180|700|2019|2026|Perte autonomie,Charge impossible,Voyant HV rouge|Modules cellules,BMS,Refroidissement HV,Contacteurs|Diagnostic HV Xentry,Remplacement module,MAJ BMS|2500|22000|P0A08,P0A1F|batterie",
"M77|OM642 V6 — fuite refroidisseur huile|Élevée|Fréquent|100000|220000|mercedes|Classe E,Classe S,GLE,GLS,Classe G,Sprinter|OM642|Diesel|190|265|2006|2020|Fuite huile dans le V moteur,Odeur brûlé,Niveau huile baisse|Joints refroidisseur huile durcis|Remplacement joints refroidisseur,Dépose admission|1200|3000||moteur",
"M80|1.0 EcoBoost — courroie wet belt désintégrée|CRITIQUE|Très fréquent|60000|150000|ford|Fiesta,Focus,Puma,EcoSport,Kuga,Tourneo Connect|SFJE|Essence|95|160|2012|2024|Voyant pression huile,Claquement,Casse moteur,Perte puissance|Courroie humide désintégrée,Crépine colmatée,Huile non conforme|Kit wet belt URGENT,Nettoyage circuit,Pompe à huile,Huile WSS-M2C948-B|900|3500|P0016,P0520,P0522|moteur",
"M81|1.0 EcoBoost — fuite LDR durite / surchauffe|CRITIQUE|Fréquent|50000|150000|ford|Fiesta,Focus,Puma,EcoSport|SFJE|Essence|95|160|2012|2022|Surchauffe,Perte LDR,Joint culasse|Durite dégazage fragile,Fuite radiateur|Durite renforcée,Contrôle circuit,Joint culasse si atteint|300|3000|P0217,P0128|moteur",
"M82|1.5 EcoBoost — infiltration LDR cylindre|CRITIQUE|Moyen|60000|160000|ford|Focus,Kuga,Mondeo|JQJA,M8DA|Essence|145|185|2014|2022|Perte LDR,Fumée blanche,Ratés démarrage|Rainure bloc ouverte,Infiltration LDR|Remplacement bloc court ou chemisage,Joint culasse|2000|6000|P0217,P0301|moteur",
"M83|Powershift DPS6 — mécatronique / embrayage sec|CRITIQUE|Très fréquent|40000|160000|ford|Fiesta,Focus,EcoSport|SFJE,Duratec|Essence|90|180|2010|2019|À-coups,Perte de mouvement,Immobilisation,Voyant boîte|Mécatronique HS,Embrayage sec usé,Fuite huile sur disque|REMPLACEMENT mécatronique (extension garantie),Kit embrayage sec|0|3000|P1735,P0700,P0810|transmission",
"M84|2.0 EcoBlue — courroie humide pompe huile|CRITIQUE|Moyen|70000|180000|ford|Transit,Ranger,Kuga|BCAA,YMAA,EcoBlue|Diesel|105|195|2016|2026|Voyant pression huile,Claquement,Perte puissance|Courroie pompe huile désintégrée|Kit courroie pompe huile,Nettoyage circuit|900|2800|P0520,P0522|moteur",
"M85|2.0 TDCi — FAP + AdBlue|Élevée|Fréquent|60000|200000|ford|Focus,Mondeo,Kuga,Transit,Ranger|T7JA,XWJA,YMJA|Diesel|85|195|2014|2026|Voyant antipollution,Mode dégradé,Compte à rebours|FAP saturé,Pompe AdBlue,Capteur NOx|Régénération FAP,Module AdBlue,Capteur NOx|350|2200|P2463,P2458,P20EE|emission",
"M86|Mustang Mach-E — contacteur HV / perte puissance|CRITIQUE|Rappel|5000|120000|ford|Mustang Mach-E|EV|Électrique|260|500|2021|2026|Perte puissance soudaine,Véhicule immobilisé,Voyant HV|Contacteur HV HS,Boîtier jonction batterie|REMPLACEMENT contacteur HV (rappel),MAJ BMS|0|3000|P0A08,P0A1F|batterie",
"M87|Kuga PHEV — batterie HV risque incendie|CRITIQUE|Rappel|0|80000|ford|Kuga|DuratecP|Hybride rechargeable|220|250|2020|2023|Odeur brûlé,Fumée sous véhicule,Voyant HV|Cellules batterie surchauffe,Court-circuit interne|REMPLACEMENT batterie HV (rappel),Ne pas charger avant intervention|0|0|P0A08|batterie",
"M90|Hybride HSD — batterie traction|Élevée|Fréquent|120000|250000|toyota,lexus|Yaris,Yaris Cross,Corolla,C-HR,RAV4,Prius,Camry,UX,NX,RX,ES,LS|M15A,2ZR,M20A,A25A|Hybride|110|250|2006|2026|Voyant hybride,Perte assistance,Consommation élevée,Ventilateur bruyant|Cellules déséquilibrées,Ventilateur encrassé,Bloc batterie usé|Test blocs batterie,Nettoyage ventilateur,Remplacement modules|800|4000|P0A80,P3000,P0A7F|batterie",
"M91|bZ4X / Solterra / RZ — boulons roues|CRITIQUE|Rappel|0|30000|toyota,subaru,lexus|bZ4X,Solterra,RZ|EV|Électrique|200|350|2022|2026|Bruit roue,Vibration,Risque perte de roue|Boulons moyeu desserrés|REMPLACEMENT moyeux (rappel),Ne pas conduire avant intervention|0|0||chassis",
"M92|bZ4X — charge DC limitée / thermique batterie|Élevée|Fréquent|10000|140000|toyota,subaru|bZ4X,Solterra|EV|Électrique|200|350|2022|2026|Charge DC très lente,Charge interrompue,Autonomie réduite|Gestion thermique batterie,Logiciel BMS|MAJ BMS,Contrôle circuit thermique,Diagnostic HV|300|3000||electrique",
"M93|Hybrid Toyota — vanne EGR encrassée|Élevée|Fréquent|80000|200000|toyota,lexus|Corolla,Prius,C-HR,RAV4,UX,NX,ES|2ZR,M20A,A25A|Hybride|120|250|2016|2026|Ratés à froid,Voyant moteur,Claquement,Perte puissance|EGR encrassée,Refroidisseur EGR|Nettoyage EGR + refroidisseur,Remplacement vanne|350|1200|P0401,P0300,P0302|emission",
"M94|D-4D Hilux/Land Cruiser — FAP + injecteurs|Élevée|Fréquent|80000|220000|toyota|Hilux,Land Cruiser|1GD,2GD|Diesel|150|210|2015|2026|Fumée noire,Perte puissance,Voyant FAP|FAP saturé,Injecteurs usés,Encrassement admission|Régénération FAP,Test injecteurs,Nettoyage admission|500|2800|P2463,P0201|emission",
"M95|1.5 Turbo L15 — dilution huile carburant|CRITIQUE|Fréquent|20000|140000|honda,acura|Civic,CR-V,HR-V,Integra,TLX|L15|Essence|130|200|2016|2024|Niveau huile qui monte,Odeur essence,Ratés à froid|Injection directe,Trajets courts à froid,Logiciel ECM|MAJ ECM,Vidanges rapprochées,Contrôle niveau|200|2500|P0172,P0300|moteur",
"M96|CVT Nissan JATCO — chaîne / patinage|CRITIQUE|Très fréquent|60000|180000|nissan|Qashqai,X-Trail,Juke,Micra,Note|HR16,MR20,HR10|Essence|90|180|2007|2022|Patinage,Bruit métallique,Perte de mouvement,Mode dégradé|Chaîne CVT usée,Poulies rayées,Surchauffe huile CVT|Remplacement CVT,Vidange NS-3 rapprochée,Radiateur CVT|2000|5500|P0730,P0746,P17F0|transmission",
"M97|1.5 dCi Nissan — injecteurs + turbo|Élevée|Fréquent|80000|200000|nissan|Qashqai,Micra,Juke,Note,Navara|K9K|Diesel|85|120|2007|2020|Démarrage difficile,Fumée,Perte puissance|Injecteurs usés,Turbo géométrie grippée|Test retour injecteurs,Remplacement turbo|600|2500|P0201,P0299|moteur",
"M98|Leaf — dégradation batterie sans refroidissement actif|Élevée|Très fréquent|60000|200000|nissan|Leaf|EV150,EV218|Électrique|140|220|2011|2026|Perte autonomie rapide,Barres capacité,Charge lente|Absence refroidissement actif,Cellules vieillissantes|Test SOH,Remplacement modules,Recharge limitée à 80%|1500|12000|P0A80,P0A7F|batterie",
"M99|2.2 Skyactiv-D — dilution huile + FAP|CRITIQUE|Fréquent|40000|160000|mazda|Mazda3,Mazda6,CX-5,CX-30|SH|Diesel|145|190|2012|2022|Niveau huile qui monte,Voyant FAP,Ratés,Perte puissance|Régénération FAP incomplète,Dilution gazole|MAJ PCM,Vidanges rapprochées,Nettoyage admission + FAP|300|2500|P2463,P0172|emission",
"M100|Skyactiv-G — calamine admission|Élevée|Moyen|70000|180000|mazda|Mazda3,Mazda6,CX-5,CX-30,CX-60,MX-5|PE,PY,SKYX|Essence|120|200|2012|2026|Ratés à froid,Ralenti instable,Perte puissance|Injection directe,Calamine soupapes|Décalaminage,Nettoyage admission|300|900|P0300,P0171|moteur",
"M101|CVT Subaru Lineartronic — chaîne / convertisseur|Élevée|Moyen|80000|200000|subaru|Impreza,Crosstrek,Forester,Outback,Levorg|FB20,FB25|Essence|145|200|2010|2026|Patinage,Vibrations,Mode dégradé,Voyant AT|Chaîne CVT usée,Convertisseur,Surchauffe|Remplacement CVT,Vidange CVTF-II|2500|6000|P0730,P0741|transmission",
"M102|Boxer FB/FA — consommation huile segments|Élevée|Fréquent|60000|180000|subaru|Impreza,Forester,Outback,Crosstrek,BRZ,WRX|FB20,FB25,FA24|Essence|145|280|2011|2026|Baisse niveau huile,Fumée bleue,Ratés|Segments usés,Conception boxer|Test compression,Remplacement bloc court,Contrôle niveau|1500|6000||moteur",
"M103|Suzuki Boosterjet — turbo / chaîne|Élevée|Moyen|60000|170000|suzuki|Vitara,S-Cross,Swift,Ignis|K14,K10|Essence|100|145|2015|2026|Perte puissance,Bruit chaîne,Sifflement|Chaîne allongée,Turbo wastegate|Kit chaîne,Contrôle turbo|900|2200|P0016,P0299|moteur",
"M110|Theta II GDi — coussinets bielles|CRITIQUE|Rappel|60000|200000|hyundai,kia|Tucson,Santa Fe,Sorento,Sportage,i40|G4KD,G4KE,G4KJ,G4KH|Essence|150|280|2011|2021|Claquement moteur,Casse moteur,Voyant huile,Calage|Débris usinage vilebrequin,Coussinets bielles usés|REMPLACEMENT moteur sous campagne,Contrôle VIN,Analyse huile|0|6000|P0522,P0301|moteur",
"M111|1.6 T-GDi G4FJ — cliquetis / coussinets|CRITIQUE|Moyen|50000|160000|hyundai,kia|Tucson,Sportage,Ceed,i30,XCeed,Stonic|G4FJ|Essence|130|185|2016|2026|Claquement,Perte puissance,Voyant moteur|Coussinets bielles,Cliquetis LSPI,Huile inadaptée|Test compression,Remplacement moteur,Huile SP3 conforme|1500|6000|P0301,P0522|moteur",
"M112|1.6 CRDi D4FB — injecteurs + FAP|Élevée|Fréquent|70000|200000|hyundai,kia|i30,Ceed,Tucson,Sportage,XCeed|D4FB|Diesel|110|140|2011|2023|Démarrage difficile,Fumée,Voyant FAP|Injecteurs usés,FAP saturé,EGR|Test retour,Régénération FAP,Nettoyage EGR|500|2400|P0201,P2463,P0401|emission",
"M113|7DCT — double embrayage sec à-coups|Élevée|Fréquent|40000|160000|hyundai,kia|Tucson,Sportage,Ceed,i30,XCeed|G4FJ,G4LE,D4FB|Essence,Diesel|110|185|2015|2026|À-coups à froid,Patinage,Voyant boîte,Surchauffe|Embrayage sec usé,Actionneurs,Logiciel TCM|Kit embrayage,MAJ TCM,Adaptation|1000|3200|P1735,P0730|transmission",
"M114|E-GMP — ICCU charge 800V|CRITIQUE|Rappel|5000|150000|hyundai,kia,genesis|Ioniq 5,Ioniq 6,EV6,EV9,GV60,Electrified G80|EV|Électrique|150|650|2021|2026|Charge impossible,Perte puissance,Claquement ICCU,Batterie 12V déchargée|ICCU HS,Fusible ICCU,Transistor|REMPLACEMENT ICCU + MAJ BMS (rappel),Contrôle batterie 12V|0|2800||electrique",
"M115|E-GMP — batterie HV modules / refroidissement|CRITIQUE|Moyen|30000|180000|hyundai,kia,genesis|Ioniq 5,Ioniq 6,Ioniq 9,EV6,EV9,EV3,EV5,GV60|EV|Électrique|150|650|2021|2027|Perte autonomie,Charge limitée,Voyant HV|Modules cellules,BMS,Refroidissement liquide|Diagnostic HV,Remplacement module,MAJ BMS|2500|20000|P0A08,P0A1F|batterie",
"M116|Kona Electric — batterie LG risque incendie|CRITIQUE|Rappel|0|120000|hyundai|Kona|EV156,EV218|Électrique|150|220|2018|2022|Odeur brûlé,Fumée,Voyant HV|Cellules LG court-circuit interne|REMPLACEMENT batterie (rappel),Charge limitée à 80%,Stationner extérieur|0|0|P0A08|batterie",
"M117|Nexo hydrogène — pile à combustible|Élevée|Rare|40000|200000|hyundai|Nexo|FCEV|Électrique|150|170|2018|2026|Perte puissance,Voyant FCEV,Remplissage H2 impossible|Membrane pile,Électrovanne réservoir,Capteur pression H2|Diagnostic FCEV,Remplacement vanne,Contrôle pile|1500|12000||electrique",
"M120|Volvo Drive-E — consommation huile|Élevée|Fréquent|60000|180000|volvo|XC40,XC60,XC90,S60,S90,V60,V90|B3,B4|Essence|120|320|2014|2022|Baisse niveau huile,Fumée bleue,Voyant huile|Segments usés,Déshuileur|Test compression,Segments neufs|1500|5000||moteur",
"M121|Volvo T8 Twin Engine — batterie HV / charge|Élevée|Moyen|40000|180000|volvo|XC60,XC90,S60,V60,S90|B4P,T8P|Hybride rechargeable|300|460|2016|2026|Charge impossible,Perte assistance,Voyant HV|Batterie HV,BMS,OBC|Diagnostic HV,Remplacement module,OBC|1800|12000|P0A08|batterie",
"M122|EX30/EX90/Polestar — logiciel et charge|Élevée|Fréquent|5000|120000|volvo,polestar|EX30,EX40,EC40,EX90,Polestar 2,Polestar 3,Polestar 4|EV|Électrique|200|550|2020|2027|Écran figé,Charge interrompue,Perte fonctions,Clé non détectée|Logiciel buggy,BMS,OBC|MAJ OTA complète,OBC si nécessaire,Reset calculateurs|200|2500||electrique",
"M123|Ingenium diesel — chaîne distribution|CRITIQUE|Fréquent|80000|200000|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque,Defender|Ingenium|Diesel|150|245|2015|2026|Bruit chaîne,Voyant moteur,Calage,Casse moteur|Chaîne allongée côté boîte,Guides usés|Kit chaîne complet,Dépose moteur/boîte|1800|4500|P0016,P0017|moteur",
"M124|Ingenium — FAP / dilution huile|Élevée|Fréquent|50000|170000|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque|Ingenium|Diesel|150|245|2015|2026|Niveau huile qui monte,Voyant FAP,Perte puissance|Régénération incomplète,Dilution gazole|MAJ PCM,Vidanges rapprochées,Nettoyage FAP|300|2200|P2463,P0172|emission",
"M125|I-Pace — batterie HV incendie / charge|CRITIQUE|Rappel|20000|150000|jaguar|I-Pace|EV400|Électrique|390|410|2018|2024|Odeur brûlé,Charge limitée,Voyant HV|Modules LG surchauffe,Court-circuit|Limitation charge logicielle puis remplacement modules (rappel),Stationner extérieur|0|15000|P0A08|batterie",
"M126|ZF8 JLR — à-coups / mécatronique|Élevée|Moyen|70000|200000|jaguar,land_rover|XF,F-Pace,Discovery,Range Rover,Range Rover Sport|Ingenium,V8|Diesel,Essence|180|550|2013|2026|À-coups,Passages brusques,Mode dégradé|Huile ZF8 usée,Mécatronique|Vidange ZF8,Mécatronique|400|3500|P0730,P0741|transmission",
"M130|Model 3/Y — bras suspension avant|Élevée|Fréquent|30000|150000|tesla|Model 3,Model Y|RWD,LR,PERF|Électrique|280|520|2017|2026|Claquement suspension,Usure pneus irrégulière,Vibrations|Bras supérieurs usés,Rotules|Remplacement bras (rappel selon VIN),Géométrie|300|1200||chassis",
"M131|Model S/X — MCU eMMC écran noir|Élevée|Très fréquent|60000|200000|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2021|Écran noir,Reboot,Perte caméras,Bluetooth HS|eMMC usée 8 Go,Logiciel|Remplacement MCU upgrade eMMC 64 Go,MAJ OTA|500|2000||carrosserie",
"M132|Tesla — batterie HV modules / contacteurs|CRITIQUE|Moyen|60000|220000|tesla|Model 3,Model Y,Model S,Model X|RWD,LR,PERF,DUAL,PLAID|Électrique|280|1050|2017|2026|Perte autonomie brutale,Charge impossible,Voyant HV|Modules déséquilibrés,Contacteur pyrofuse,BMS|Diagnostic HV,Remplacement module pack,MAJ BMS|3000|20000|P0A08,P0A1F|batterie",
"M133|Model S/X — poignées de portes / 12V|Élevée|Fréquent|40000|180000|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2026|Poignées ne sortent pas,Porte bloquée,Véhicule mort|Actionneur poignée HS,Batterie 12V usée|Remplacement poignée,Batterie 12V neuve|250|900||carrosserie",
"M134|Cybertruck — pédale accélérateur / direction|CRITIQUE|Rappel|0|60000|tesla|Cybertruck|AWD,CYBERBEAST|Électrique|590|850|2023|2026|Accélération bloquée,Direction assistée HS,Perte puissance|Cache pédale décollé,Rack direction,Logiciel|Rappels cache pédale + rack direction,MAJ logiciel|0|4000||chassis",
"M135|Bolt EV/EUV — batterie LG incendie|CRITIQUE|Rappel|0|150000|chevrolet|Bolt EV,Bolt EUV|EV204|Électrique|200|210|2017|2023|Odeur brûlé,Fumée,Voyant HV|Cellules LG défaut anode/cathode|REMPLACEMENT modules batterie (rappel),Charge limitée 80%,Stationner extérieur|0|0|P0A08|batterie",
"M136|GM 6.2 V8 — coussinets bielles|CRITIQUE|Moyen|20000|150000|chevrolet,gmc,cadillac|Corvette,Camaro,Tahoe,Yukon,Silverado,Sierra,Escalade|LT1,LT2,LT4,LT6,L87|Essence|420|700|2020|2026|Claquement moteur,Casse moteur,Limaille huile|Coussinets bielles usés,Débris usinage|Remplacement moteur sous campagne,Analyse huile|0|9000|P0522,P0301|moteur",
"M137|GM 10L80/10L90 — à-coups / convertisseur|Élevée|Moyen|50000|180000|chevrolet,gmc,cadillac|Silverado,Sierra,Tahoe,Yukon,Escalade,Camaro|LT1,LT4,L87,HEMI|Essence|280|700|2017|2026|À-coups,Vibrations,Patinage|Convertisseur,Logiciel TCM,Corps de vanne|MAJ TCM,Remplacement convertisseur,Vidange ATF|600|4000|P0741,P0730|transmission",
"M138|Rivian — batterie HV / suspension pneumatique|Élevée|Moyen|20000|150000|rivian|R1T,R1S,R2,R3|EV|Électrique|600|900|2021|2027|Perte autonomie,Hauteur véhicule incorrecte,Voyant suspension|Modules HV,Compresseur air,Capteur hauteur|Diagnostic HV,Compresseur neuf,MAJ logiciel|800|15000||electrique",
"M139|Lucid — charge 900V / modules HV|Élevée|Moyen|20000|150000|lucid|Air,Gravity|EV|Électrique|480|1250|2021|2026|Charge DC lente,Voyant HV,Perte autonomie|Modules,BMS,Refroidissement|Diagnostic HV,MAJ BMS,Remplacement module|2500|25000|P0A08|batterie",
"M140|BYD Blade LFP — équilibrage / autonomie hivernale|Élevée|Fréquent|20000|160000|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang,Sealion 7|EV|Électrique|90|550|2021|2026|Autonomie réduite à froid,Charge lente,Voyant batterie|LFP sensible au froid,Équilibrage cellules,Pompe thermique|MAJ BMS,Préconditionnement batterie,Équilibrage|300|6000|P0A08|batterie",
"M141|BYD — écran rotatif / logiciel ADAS|Élevée|Fréquent|5000|120000|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang|EV|Électrique|90|550|2021|2026|Écran figé,ADAS indisponible,Caméra 360 HS|Logiciel DiLink,Capteur,Calibration|MAJ OTA,Recalibration ADAS,Reset unité|150|1200||carrosserie",
"M142|NIO/XPeng/Zeekr — logiciel et charge DC|Élevée|Fréquent|5000|140000|nio,xpeng,zeekr,li_auto,avatr,xiaomi|ET5,ET7,EL6,EL7,ES8,P7,G6,G9,X9,001,007,009,11,12,SU7|EV|Électrique|200|700|2020|2027|Charge DC interrompue,Écran figé,ADAS indisponible|Logiciel,BMS,OBC,Calibration capteurs|MAJ OTA,OBC si nécessaire,Recalibration|200|3000||electrique",
"M143|MG ZS EV / MG4 — charge AC et 12V|Élevée|Fréquent|15000|140000|mg|MG4,MG5,ZS,HS,Marvel R,Cyberster|EV|Électrique|140|450|2019|2026|Charge AC impossible,Batterie 12V à plat,Voyants multiples|OBC HS,Batterie 12V,Logiciel BMS|OBC neuf,Batterie 12V,MAJ BMS|400|2400||electrique",
"M144|Chery/Haval — DCT 7 et turbo|Élevée|Moyen|40000|160000|chery,omoda,jetour,exeed,haval,caoa|Tiggo 7,Tiggo 8,Tiggo 9,5,E5,X70,Dashing,H6,Jolion,Dargo|SQRF4J16,GW4B15|Essence|140|200|2019|2026|À-coups,Perte puissance,Voyant boîte|DCT7 embrayage,Turbo wastegate,Logiciel|MAJ TCM,Kit embrayage,Contrôle turbo|700|2800|P1735,P0299|transmission",
"M145|VinFast — logiciel et batterie|Élevée|Fréquent|5000|120000|vinfast|VF 6,VF 7,VF 8,VF 9|EV|Électrique|200|450|2022|2026|Écran noir,Perte ADAS,Charge interrompue,Voyant HV|Logiciel,BMS,Modules HV|MAJ OTA,Diagnostic HV,Remplacement module|300|12000||electrique",
"M146|Leapmotor/Neta/Ora — charge et BMS|Élevée|Moyen|10000|140000|leapmotor,neta,ora,aion,jac|T03,C10,C11,V,S,03,07,S Plus,E10X|EV|Électrique|90|350|2020|2027|Charge lente,Voyant batterie,Autonomie réduite|BMS,OBC,Équilibrage|MAJ BMS,OBC,Équilibrage cellules|300|5000||electrique",
"M150|Takata — airbag gonfleur|CRITIQUE|Rappel|0|300000|honda,toyota,nissan,mazda,subaru,mitsubishi,bmw,ford,chevrolet,mercedes,audi,volkswagen|||Essence,Diesel,Hybride,Électrique|0|2000|2006|2020|Voyant airbag,Risque projection métal au déploiement|Gonfleur Takata nitrate d'ammonium dégradé|REMPLACEMENT GRATUIT gonfleur airbag (rappel),Contrôle VIN impératif|0|0||chassis",
"M151|ABS/ESP — module hydraulique / capteurs roue|Élevée|Fréquent|80000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2000|2006|2027|Voyant ABS/ESP,Freinage dégradé,Régulation impossible|Module ABS HS,Capteur roue,Faisceau|Diagnostic ABS,Capteur/module neuf,Purge freins|300|1900|C0035,C0040,C0561|chassis",
"M152|Airbag — contacteur tournant volant|Élevée|Moyen|70000|200000||||Essence,Diesel,Hybride,Électrique|0|2000|2006|2027|Voyant airbag,Klaxon HS,Commandes volant HS|Contacteur tournant usé,Connecteur sous volant|Contacteur tournant neuf,Diagnostic SRS,Effacement|250|900|B0001,B0002,B1000|chassis",
"M153|ADAS — calibration caméra/radar|Élevée|Très fréquent|0|250000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2012|2027|Voyant ADAS,Régulateur/LKA indisponible,Freinage automatique intempestif|Pare-brise remplacé,Choc avant,Géométrie modifiée|Calibration caméra/radar constructeur,Contrôle supports|150|700|U0401,U0428,C1A00|chassis",
"M154|Sonde lambda amont/aval HS|Élevée|Fréquent|70000|200000||||Essence,Hybride,Hybride rechargeable,GPL|0|2000|2006|2027|Surconsommation,Voyant moteur,Ralenti irrégulier,Échec CT|Sonde vieillissante,Faisceau,Contamination huile|Test valeurs temps réel,Remplacement sonde|150|450|P0130,P0135,P0171,P0172|emission",
"M155|Catalyseur colmaté / détruit|Élevée|Moyen|90000|220000||||Essence,Hybride,GPL|0|2000|2006|2027|Perte puissance,Odeur soufre,Échec CT,Voyant moteur|Imbrûlés répétés,Vieillissement,Contamination|Catalyseur neuf,Correction cause amont|500|2200|P0420,P0430|emission",
"M156|Bobines / bougies usées|Élevée|Très fréquent|30000|150000||||Essence,Hybride,Hybride rechargeable,GPL|0|2000|2006|2027|Ratés,À-coups,Voyant moteur clignotant,Démarrage difficile|Bobine HS,Bougie usée,Connecteur oxydé|Test bobines,Remplacement bougies/bobines|80|500|P0300,P0301,P0302,P0303,P0304,P0351|moteur",
"M157|Joint de culasse / surchauffe|CRITIQUE|Moyen|100000|250000||||Essence,Diesel|0|2000|2006|2027|Surchauffe,LDR qui baisse,Fumée blanche,Mayonnaise huile|Surchauffe répétée,Joint vieilli|Joint culasse neuf,Rectification,Contrôle planéité|1200|3500|P0217,P0116|moteur",
"M158|Thermostat / pompe à eau|Élevée|Fréquent|70000|200000||||Essence,Diesel,Hybride|0|2000|2006|2027|Température instable,Chauffage froid,Fuite LDR|Thermostat bloqué,Pompe à eau usée|Thermostat neuf,Pompe à eau + courroie,Purge|250|1300|P0128,P0217,P0116|moteur",
"M159|Volant moteur bi-masse + embrayage|Élevée|Fréquent|90000|220000||||Diesel,Essence|0|2000|2006|2027|Vibrations ralenti,Claquement,Patinage,À-coups démarrage|Volant bi-masse usé,Disque usé|Kit embrayage + volant bi-masse|800|2400||transmission",
"M160|Batterie 12V auxiliaire HS|Élevée|Très fréquent|30000|140000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2000|2006|2027|Ne démarre pas,Multiples voyants,Électronique instable|Batterie 12V usée 3-5 ans,Alternateur/DC-DC|Batterie 12V neuve,Test charge alternateur/DC-DC|150|600|P0562|electrique",
"M161|Silentblocs / bras de suspension usés|Élevée|Fréquent|70000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Claquement suspension,Usure pneus,Vibrations,Flou direction|Silentblocs usés,Rotules,Bras déformé|Bras/silentblocs neufs,Géométrie parallélisme|300|1400||chassis",
"M162|Infiltration eau habitacle / calculateurs|Élevée|Moyen|60000|220000||||Essence,Diesel,Hybride,Électrique|0|2000|2006|2027|Odeur humidité,Buée persistante,Calculateurs oxydés|Drains toit ouvrant bouchés,Joint pare-brise,Évents clim|Débouchage drains,Recherche fuite,Remplacement calculateurs oxydés|200|2500|U0100,U0121|carrosserie",
"M163|Écran multimédia / eMMC / reboot|Élevée|Fréquent|40000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2012|2027|Écran figé,Reboot,Perte Bluetooth/Caméra,Navigation HS|eMMC usée,Logiciel,Surchauffe unité|MAJ logiciel,Remplacement unité/eMMC,Reset|200|2000||carrosserie",
"M164|Fuite huile cache-culbuteurs / carter|Élevée|Fréquent|80000|220000||||Essence,Diesel|0|2000|2006|2027|Odeur huile brûlée,Fuite visible,Niveau baisse|Joint durci,Carter fissuré,Déshuileur|Joint cache-culbuteurs,Carter,Déshuileur|250|1200||moteur",
"M165|Pompe haute pression diesel / limaille|CRITIQUE|Moyen|90000|220000||||Diesel|0|2000|2006|2027|Démarrage impossible,Calage,Limaille circuit|Pompe HP usée,Carburant contaminé|Rinçage complet circuit HP,Pompe + injecteurs,Filtre|1500|5000|P0087,P0088,P0191|moteur",
"M166|Vanne EGR diesel encrassée|Élevée|Très fréquent|50000|180000||||Diesel|0|2000|2006|2027|Perte puissance,Fumée noire,Ralenti instable|Suies EGR,Actionneur grippé,Refroidisseur encrassé|Nettoyage EGR,Remplacement vanne,Adaptation|250|900|P0401,P0402,P0403|emission",
"M167|FAP/DPF saturé|Élevée|Très fréquent|60000|200000||||Diesel|0|2000|2006|2027|Voyant FAP,Mode dégradé,Régénération impossible,Surconsommation|Trajets courts,Capteur pression HS,Additif épuisé|Régénération forcée,Nettoyage FAP,Capteur/additif|250|2500|P2463,P2002,P244B|emission",
"M168|Système AdBlue SCR Euro6|Élevée|Très fréquent|40000|180000||||Diesel|0|2000|2014|2027|Voyant AdBlue,Compte à rebours démarrage,Mode dégradé|Pompe cristallisée,Injecteur urée,Capteur NOx|Module AdBlue,Capteur NOx,Réinitialisation|400|1900|P2458,P249C,P20EE|emission",
"M169|Turbo géométrie variable grippée|Élevée|Fréquent|70000|200000||||Diesel,Essence|0|2000|2006|2027|Perte puissance,Mode dégradé,Sifflement,Fumée|Géométrie encrassée,Actionneur HS,Dépression|Nettoyage géométrie,Turbo neuf,Contrôle dépression|500|2000|P0299,P2563,P0234|moteur",
"M170|Batterie HV — déséquilibrage cellules|CRITIQUE|Moyen|60000|220000||||Électrique,Hybride,Hybride rechargeable|0|2500|2010|2027|Perte autonomie,Charge impossible,Mode dégradé,Voyant HV|Cellules déséquilibrées,BMS,Refroidissement,Contacteurs|Diagnostic HV,Équilibrage,Module neuf,MAJ BMS|2000|25000|P0A08,P0A09,P0A0F,P0A1F|batterie",
"M171|Chargeur embarqué OBC|Élevée|Fréquent|20000|160000||||Électrique,Hybride rechargeable|0|2500|2012|2027|Charge AC impossible,Charge très lente,Voyant charge|OBC HS,Fusible,Prise Type2 usée|OBC neuf,Contrôle prise/câble,Test autre borne|600|2800||electrique",
"M172|Système thermique batterie HV|Élevée|Moyen|40000|200000||||Électrique,Hybride,Hybride rechargeable|0|2500|2012|2027|Charge lente,Perte puissance chaud/froid,Voyant température|Pompe LDR HS,Radiateur batterie,Capteur|Pompe neuve,Contrôle circuit,Diagnostic thermique|400|2200||batterie",
"M173|DC-DC converter HS|Élevée|Moyen|40000|180000||||Électrique,Hybride,Hybride rechargeable|0|2500|2012|2027|Batterie 12V ne charge pas,Panne électronique,Voyant batterie|DC-DC HS|Remplacement DC-DC|500|2200|P0562|electrique",
"M174|Prise de charge CCS / Type2 échauffement|Élevée|Moyen|20000|180000||||Électrique,Hybride rechargeable|0|2500|2014|2027|Charge interrompue,Échauffement prise,Verrouillage HS|Broches oxydées,Verrouillage prise,Capteur température|Prise véhicule neuve,Contrôle broches,MAJ logiciel charge|400|2200||electrique",
"M175|GPL — injecteurs gaz / détendeur|Élevée|Fréquent|60000|200000|dacia,renault,fiat,opel,hyundai,kia|||GPL|0|200|2008|2027|Perte puissance en mode gaz,Ratés,Passage essence forcé|Injecteurs gaz encrassés,Détendeur,Filtre gaz|Nettoyage/remplacement injecteurs gaz,Détendeur,Filtres|300|1200|P0171,P0300|moteur",
"M176|Utilitaire — embrayage / boîte surcharge|Élevée|Fréquent|80000|220000|peugeot,citroen,renault,ford,fiat,iveco,volkswagen,mercedes|Partner,Berlingo,Rifter,Kangoo,Trafic,Master,Transit,Ducato,Transporter,Sprinter,Vito,Daily,Caddy||Diesel|0|250|2006|2027|Embrayage patine,À-coups,Bruit boîte|Surcharge urbaine,Embrayage usé,Huile boîte|Kit embrayage renforcé,Vidange boîte,Contrôle volant moteur|900|3000|P0730,P0810|transmission",
"M177|Sportive/Hypercar — DCT haute performance|Élevée|Moyen|20000|120000|ferrari,lamborghini,mclaren,porsche,aston_martin,maserati,bugatti,koenigsegg,audi,bmw,mercedes|||Essence,Hybride rechargeable|400|2000|2010|2027|À-coups à chaud,Passages refusés,Mode dégradé piste|Embrayages DCT usés,Huile surchauffée,Logiciel|Vidange DCT rapprochée,Kit embrayages,MAJ TCM|2000|12000|P1735,P0730|transmission",
"M178|Freins — étriers grippés / capteur ABS|Élevée|Fréquent|70000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Freinage déséquilibré,Voyant ABS,Bruit métallique|Étrier grippé,Coulisseaux,Capteur ABS|Nettoyage/remplacement étrier,Capteur ABS,Purge|250|1200|C0035,C0040|chassis",
"M179|Direction assistée électrique — couple / capteur|Élevée|Moyen|60000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2008|2027|Direction dure,Voyant direction,Assistance intermittente|Moteur DAE,Capteur couple,Calculateur DAE|Diagnostic DAE,Remplacement colonne/moteur,MAJ logiciel|500|2200|C1A00,U0126|chassis",
"M180|Climatisation — compresseur / fuite réfrigérant|Moyenne|Fréquent|60000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Climatisation inefficace,Bruit compresseur,Odeur|Compresseur HS,Fuite condenseur,Recharge insuffisante|Recherche fuite UV,Compresseur,Recharge R134a/R1234yf|250|1600||carrosserie"
];

/* ═══ TSB / RAPPELS CIBLÉS ═══ */
const TRAW=[
"T01|PSA-STELLANTIS-2020-012|Rappel|1|peugeot,citroen,ds,opel,vauxhall||EB2|Essence|60|140|2012|2026|Courroie distribution humide — désintégration et casse moteur|CRITIQUE|2020-06-15|Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire. Contrôle VIN.|moteur",
"T02|STELLANTIS-TSB-2026-07-21-001|TSB|1|peugeot,citroen,ds,opel,fiat,alfa_romeo,jeep,abarth,lancia||EB2,GSE,TJet|Essence|60|180|2017|2026|Bougies d'allumage — écartement électrode non conforme|Élevée|2026-07-21|Remplacement GRATUIT des 4 bougies (NGK/Bosch référence constructeur).|moteur",
"T03|FORD-SSM-2020-001|Rappel|1|ford|Fiesta,Focus,Puma,EcoSport|SFJE|Essence|95|160|2012|2024|Courroie wet belt — désintégration, perte pression huile|CRITIQUE|2020-03-10|Remplacement courroie wet belt + nettoyage circuit. Huile WSS-M2C948-B exclusive.|moteur",
"T04|FORD-19S29|Rappel|1|ford|Fiesta,Focus,EcoSport|SFJE|Essence|95|160|2012|2019|Fuite liquide refroidissement — surchauffe et joint culasse|CRITIQUE|2019-07-20|Remplacement durite dégazage + contrôle circuit, joint culasse si atteint.|moteur",
"T05|FORD-20S31|Rappel|1|ford|Focus,Kuga,Mondeo|JQJA,M8DA|Essence|145|185|2014|2019|Infiltration LDR dans cylindre — bloc moteur|CRITIQUE|2020-06-01|Remplacement bloc court / chemisage selon VIN.|moteur",
"T06|FORD-14S17|Campagne|1|ford|Fiesta,Focus,EcoSport|SFJE,Duratec|Essence|90|180|2010|2016|Powershift DPS6 — mécatronique et embrayage sec|CRITIQUE|2014-10-05|Extension garantie mécatronique/embrayage, remplacement selon symptômes.|transmission",
"T07|FORD-22S27|Rappel|1|ford|Kuga|DuratecP|Hybride rechargeable|220|250|2020|2022|Batterie HV PHEV — risque incendie en charge|CRITIQUE|2022-06-23|Remplacement batterie HV. Ne pas charger avant intervention.|batterie",
"T08|FORD-22S47|Rappel|1|ford|Mustang Mach-E|EV|Électrique|260|500|2021|2022|Contacteur HV batterie — perte de puissance|CRITIQUE|2022-09-14|Remplacement boîtier jonction / contacteurs HV.|batterie",
"T09|BMW-EGR-COOLER|Rappel|1|bmw,mini|Série 1,Série 2,Série 3,Série 5,X1,X2,X3,X4,Clubman,Countryman|B47,B57|Diesel|140|400|2014|2026|Refroidisseur EGR fissuré — risque incendie|CRITIQUE|2019-08-15|REMPLACEMENT GRATUIT refroidisseur EGR. Contrôle VIN obligatoire.|emission",
"T10|BMW-N47-CHAIN|Campagne|1|bmw,mini|Série 1,Série 3,Série 5,X1,X3,Série 1 E87,Série 3 E90,X3 E83|N47|Diesel|110|210|2007|2015|Chaîne distribution N47 — allongement côté boîte|CRITIQUE|2013-05-10|Remplacement kit chaîne, guides et tendeur selon bruit/kilométrage.|moteur",
"T11|VAG-DSG7-DQ200|Campagne|1|volkswagen,audi,seat,skoda|Polo,Golf,A1,A3,Ibiza,Leon,Fabia,Octavia,T-Roc,Taigo|CHZD,DPCA,DSUA,CZCA|Essence,Diesel|90|155|2008|2020|DSG7 DQ200 — mécatronique / accumulateur|CRITIQUE|2013-03-20|Remplacement mécatronique, mise à jour logiciel, vidange DSG.|transmission",
"T12|VAG-EA211-BELT|Rappel|1|volkswagen,audi,seat,skoda,cupra|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Ibiza,Leon,Fabia,Scala,Kamiq|CHZD,CHY,DLAA|Essence|60|120|2017|2026|Courroie distribution immergée 1.0 TSI|CRITIQUE|2020-09-15|Remplacement préventif kit distribution + huile VW 508 00.|moteur",
"T13|VAG-TPI-15TSI|TSB|1|volkswagen,audi,seat,skoda,cupra|Golf,Polo,T-Roc,Taigo,Tiguan,A3,Q3,Leon,Octavia,Karoq,Formentor|DPCA,DADA|Essence|125|155|2017|2023|1.5 TSI EVO — à-coups à froid (kangaroo)|Élevée|2019-11-08|Mise à jour logiciel ECM (TPI), contrôle injecteurs.|moteur",
"T14|VAG-ID-SOFTWARE|Campagne|1|volkswagen,audi,skoda,cupra|ID.3,ID.4,ID.5,ID.7,Q4 e-tron,Enyaq,Elroq,Born,Tavascan|APP,EV|Électrique|140|350|2020|2026|Logiciel ID/MEB — écrans, 12V, charge|Élevée|2021-04-12|Mise à jour logicielle complète + batterie 12V si faible.|electrique",
"T15|RENAULT-12TCE|Campagne|1|renault,dacia,nissan|Clio,Captur,Megane,Kadjar,Duster,Qashqai|H5F|Essence|110|135|2012|2018|1.2 TCe — consommation huile / casse moteur|CRITIQUE|2016-07-01|Remplacement moteur sous conditions, contrôle niveau rapproché.|moteur",
"T16|RENAULT-13TCE-BELT|Rappel|1|renault,dacia,nissan,mercedes|Clio,Captur,Megane,Arkana,Duster,Qashqai,Classe A,GLA|H5H,HR13,M282|Essence|110|165|2018|2026|Courroie distribution immergée 1.3 TCe|CRITIQUE|2021-04-20|Contrôle et remplacement préventif courroie + huile RN17.|moteur",
"T17|RENAULT-EDC|Campagne|1|renault,dacia|Clio,Captur,Megane,Kadjar,Sandero,Jogger|H4D,H5H,K9K|Essence,Diesel|90|165|2013|2026|Boîte EDC — mécatronique / double embrayage|Élevée|2017-02-14|Remplacement mécatronique / kit embrayage, adaptation TCM.|transmission",
"T18|RENAULT-ZOE-BATT|Campagne|1|renault|Zoe|R110,R135|Électrique|80|140|2012|2024|Batterie Zoe — dégradation / chargeur caméléon|Élevée|2019-09-05|Test SOH, remplacement chargeur, mise à jour BMS.|batterie",
"T19|MERCEDES-OM651-INJ|Campagne|1|mercedes|Classe C W204,Classe E W212,Classe C,GLC,Vito,Sprinter|OM651|Diesel|130|210|2008|2018|Injecteurs piézo OM651 — défaillance|CRITIQUE|2011-06-18|Remplacement injecteurs + rinçage circuit HP.|moteur",
"T20|MERCEDES-ADBLUE|TSB|1|mercedes,maybach,smart|Classe A,Classe B,Classe C,Classe E,GLA,GLB,GLC,GLE,Vito|OM654,OM608|Diesel|110|270|2016|2026|Système AdBlue / capteurs NOx|Élevée|2021-05-18|Remplacement module AdBlue / capteurs NOx, réinitialisation SCN.|emission",
"T21|TOYOTA-BZ4X-WHEEL|Rappel|1|toyota,subaru,lexus|bZ4X,Solterra,RZ|EV|Électrique|200|350|2022|2024|Boulons de roues — risque de perte de roue|CRITIQUE|2023-06-15|Remplacement moyeux/boulons. Ne pas conduire avant intervention.|chassis",
"T22|TAKATA-AIRBAG|Rappel|1|honda,toyota,nissan,mazda,subaru,mitsubishi,bmw,ford,chevrolet,mercedes|||||0|2000|2006|2020|Airbag Takata — gonfleur nitrate d'ammonium|CRITIQUE|2015-05-20|REMPLACEMENT GRATUIT gonfleur airbag. Contrôle VIN impératif.|chassis",
"T23|HONDA-15T-OIL|TSB|1|honda,acura|Civic,CR-V,HR-V,Integra|L15|Essence|130|200|2016|2022|1.5 Turbo — dilution huile par carburant|CRITIQUE|2018-11-02|Mise à jour ECM, vidanges rapprochées, contrôle niveau.|moteur",
"T24|NISSAN-CVT-JATCO|Campagne|1|nissan|Qashqai,X-Trail,Juke,Micra,Note|HR16,MR20,HR10|Essence|90|180|2007|2022|CVT JATCO — chaîne / poulies / surchauffe|CRITIQUE|2013-08-11|Extension garantie CVT, remplacement selon symptômes, vidange NS-3.|transmission",
"T25|NISSAN-LEAF-BATT|Campagne|1|nissan|Leaf|EV150,EV218|Électrique|140|220|2011|2022|Batterie Leaf — dégradation capacité|Élevée|2019-01-30|Test SOH, remplacement modules selon capacité résiduelle.|batterie",
"T26|MAZDA-SKYACTIVD-DPF|TSB|1|mazda|Mazda3,Mazda6,CX-5,CX-30|SH|Diesel|145|190|2012|2022|2.2 Skyactiv-D — dilution huile / FAP|CRITIQUE|2016-03-22|Mise à jour PCM, vidanges rapprochées, nettoyage admission/FAP.|emission",
"T27|SUBARU-CVT|Campagne|1|subaru|Impreza,Forester,Outback,Crosstrek,Levorg|FB20,FB25|Essence|145|200|2010|2020|CVT Lineartronic — chaîne / convertisseur|Élevée|2017-07-19|Extension garantie CVT, remplacement selon symptômes.|transmission",
"T28|HYUNDAI-KIA-THETA|Rappel|1|hyundai,kia|Tucson,Santa Fe,Sorento,Sportage,i40|G4KD,G4KE,G4KJ,G4KH|Essence|150|280|2011|2021|Theta II — coussinets bielles / casse moteur|CRITIQUE|2015-09-25|Remplacement moteur sous campagne après contrôle VIN + analyse huile.|moteur",
"T29|HYUNDAI-KIA-ICCU|Rappel|1|hyundai,kia,genesis|Ioniq 5,Ioniq 6,EV6,EV9,GV60,Electrified G80|EV|Électrique|150|650|2021|2026|ICCU — perte de puissance / charge 800V|CRITIQUE|2024-03-08|Remplacement ICCU + mise à jour BMS, contrôle batterie 12V.|electrique",
"T30|HYUNDAI-KONA-BATT|Rappel|1|hyundai|Kona|EV156,EV218|Électrique|150|220|2018|2022|Batterie LG — risque incendie|CRITIQUE|2020-10-08|Remplacement batterie HV, charge limitée à 80% en attente.|batterie",
"T31|GM-BOLT-BATT|Rappel|1|chevrolet|Bolt EV,Bolt EUV|EV204|Électrique|200|210|2017|2023|Batterie LG — risque incendie en charge|CRITIQUE|2021-08-20|Remplacement modules batterie. Charge limitée 80%, stationner extérieur.|batterie",
"T32|GM-62-V8|Rappel|1|chevrolet,gmc,cadillac|Silverado,Sierra,Tahoe,Yukon,Escalade,Camaro,Corvette|LT1,LT2,LT4,L87|Essence|420|700|2020|2026|6.2 V8 — coussinets bielles / débris usinage|CRITIQUE|2025-04-25|Contrôle VIN, remplacement moteur sous campagne.|moteur",
"T33|TESLA-MCU-EMMC|Campagne|1|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2021|MCU eMMC 8 Go — écran noir / reboot|Élevée|2020-11-10|Remplacement MCU avec upgrade eMMC 64 Go.|carrosserie",
"T34|TESLA-SUSPENSION|Rappel|1|tesla|Model 3,Model Y|RWD,LR,PERF|Électrique|280|520|2017|2024|Bras suspension avant — usure prématurée|Élevée|2021-11-15|Remplacement bras selon VIN, contrôle géométrie.|chassis",
"T35|TESLA-CYBERTRUCK|Rappel|1|tesla|Cybertruck|AWD,CYBERBEAST|Électrique|590|850|2023|2025|Pédale accélérateur / rack direction|CRITIQUE|2024-04-19|Rappels cache pédale + rack direction, mise à jour logiciel.|chassis",
"T36|JLR-INGENIUM-CHAIN|TSB|1|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque,Defender|Ingenium|Diesel|150|245|2015|2026|Chaîne distribution Ingenium — allongement|CRITIQUE|2019-02-11|Remplacement kit chaîne selon bruit et kilométrage.|moteur",
"T37|JAGUAR-IPACE-BATT|Rappel|1|jaguar|I-Pace|EV400|Électrique|390|410|2018|2024|Batterie HV — surchauffe modules LG|CRITIQUE|2023-05-12|Limitation charge logicielle puis remplacement modules.|batterie",
"T38|VOLVO-T8-BATT|Campagne|1|volvo|XC60,XC90,S60,V60,S90|B4P,T8P|Hybride rechargeable|300|460|2016|2024|Batterie HV T8 — charge / modules|Élevée|2021-08-30|Diagnostic HV, remplacement module selon code.|batterie",
"T39|STELLANTIS-ADBLUE|TSB|1|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Réservoir / pompe AdBlue — cristallisation|Élevée|2019-04-03|Remplacement module AdBlue, réinitialisation calculateur.|emission",
"T40|STELLANTIS-EAT8|TSB|1|peugeot,citroen,ds,opel|308,3008,5008,508,C5 Aircross,DS 4,DS 7,Astra,Grandland|EB2ADTX,EP6FADTX,DV5RUC,DW10FC|Essence,Diesel,Hybride rechargeable|120|230|2017|2026|EAT8 — à-coups à froid / logiciel TCM|Élevée|2021-01-22|Mise à jour TCM + vidange ATF AW-1.|transmission",
"T41|STELLANTIS-HV-INVERTER|TSB|1|peugeot,citroen,ds,opel|3008,508,C5 Aircross,DS 7,Grandland|EP6FADTXD,EP6PSE|Hybride rechargeable|180|370|2019|2026|Onduleur HV — perte assistance électrique|CRITIQUE|2022-06-10|Diagnostic HV, remplacement onduleur.|batterie",
"T42|STELLANTIS-OBC|TSB|1|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV136,EV156|Électrique|130|160|2019|2026|Chargeur embarqué OBC — charge AC impossible|Élevée|2021-11-05|Remplacement OBC, contrôle prise véhicule.|electrique",
"T43|BYD-BMS-COLD|TSB|0|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang|EV|Électrique|90|550|2021|2026|Batterie LFP Blade — autonomie hivernale / équilibrage|Élevée|2023-12-01|Mise à jour BMS, préconditionnement batterie avant charge DC.|batterie",
"T44|MG-OBC-12V|TSB|0|mg|MG4,MG5,ZS,HS|EV|Électrique|140|450|2019|2026|OBC et batterie 12V — charge AC / voyants|Élevée|2023-05-17|Remplacement OBC / batterie 12V, mise à jour BMS.|electrique",
"T45|CHERY-DCT7|TSB|0|chery,omoda,jetour,exeed,haval|Tiggo 7,Tiggo 8,5,E5,X70,Dashing,H6,Jolion|SQRF4J16,GW4B15|Essence|140|200|2019|2026|DCT 7 rapports — à-coups / logiciel|Élevée|2023-08-22|Mise à jour TCM, contrôle kit embrayage.|transmission",
"T46|VINFAST-SW|Campagne|0|vinfast|VF 6,VF 7,VF 8,VF 9|EV|Électrique|200|450|2022|2026|Logiciel véhicule — écrans / ADAS / charge|Élevée|2024-02-14|Mise à jour OTA complète, recalibration capteurs.|electrique",
"T47|POLESTAR-EX30-SW|Campagne|0|polestar,volvo|Polestar 2,Polestar 3,Polestar 4,EX30,EX90|EV|Électrique|200|550|2020|2027|Logiciel / clé numérique / charge|Élevée|2024-06-03|Mise à jour OTA, remplacement module si nécessaire.|electrique",
"T48|FORD-ECOBLUE-BELT|TSB|1|ford|Transit,Ranger,Kuga|BCAA,YMAA,EcoBlue|Diesel|105|195|2016|2026|Courroie humide pompe à huile 2.0 EcoBlue|CRITIQUE|2022-01-19|Remplacement courroie pompe huile + nettoyage circuit.|moteur",
"T49|VAG-EA888-OIL|TSB|1|volkswagen,audi,seat,skoda,cupra|Golf,Tiguan,A3,A4,Q3,Q5,Leon,Octavia,Superb,Formentor|CZPB,DKZA,DNNA,DJHA|Essence|180|320|2013|2026|EA888 Gen3 — consommation huile segments|Élevée|2018-05-14|Test compression, remplacement segments selon consommation mesurée.|moteur",
"T50|VAG-EA288-EGR|TSB|1|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,A4,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DSUA,DEU|Diesel|110|205|2012|2026|Refroidisseur / vanne EGR EA288|Élevée|2019-10-07|Remplacement refroidisseur EGR, adaptation calculateur.|emission",
"T51|BMW-B48-VALVECOVER|TSB|0|bmw,mini,toyota|Série 1,Série 3,X1,X3,Z4,Supra,Countryman|B48,B58|Essence|150|400|2015|2026|Cache-culbuteurs / déshuileur — fuite huile|Élevée|2020-04-16|Remplacement cache-culbuteurs complet avec déshuileur intégré.|moteur",
"T52|ZF8HP-SERVICE|TSB|1|bmw,audi,jaguar,land_rover,alfa_romeo,rolls_royce|Série 3,Série 5,X3,X5,A6,A8,Q7,Q8,XF,F-Pace,Discovery,Giulia,Stelvio,Ghost|B48,B58,B47,B57,M256,GME|Essence,Diesel|150|600|2010|2026|ZF 8HP — vidange huile / à-coups|Élevée|2016-09-21|Vidange ZF LifeGuard 8 à 80–120 000 km, mise à jour TCM.|transmission",
"T53|MERCEDES-9G|TSB|1|mercedes|Classe C,Classe E,Classe S,GLC,GLE,GLS,Classe V|M254,M256,OM654|Essence,Diesel|150|450|2013|2026|9G-Tronic — à-coups / logiciel|Élevée|2018-12-04|Vidange 9G ATF, mise à jour TCM SCN.|transmission",
"T54|MERCEDES-48V|TSB|0|mercedes|Classe E,Classe S,GLE,GLS,CLS,AMG GT|M256|Essence|330|450|2017|2026|Système 48V EQ Boost — batterie / RSG|Élevée|2020-07-28|Diagnostic 48V, remplacement batterie ou démarreur-alternateur.|electrique",
"T55|TOYOTA-HSD-BATT|Campagne|1|toyota,lexus|Prius,Corolla,C-HR,RAV4,Camry,UX,NX,RX,ES,LS|2ZR,M20A,A25A|Hybride|110|250|2006|2026|Batterie traction HSD — cellules / ventilateur|Élevée|2018-03-15|Test blocs, nettoyage ventilateur, remplacement modules.|batterie",
"T56|SUZUKI-K14-CHAIN|TSB|0|suzuki|Vitara,S-Cross,Swift|K14,K10|Essence|100|145|2015|2026|Chaîne distribution Boosterjet|Élevée|2021-02-09|Remplacement kit chaîne selon bruit à froid.|moteur",
"T57|DACIA-SPRING-BMS|TSB|0|dacia|Spring|EV45,EV65|Électrique|40|70|2021|2026|BMS / puissance limitée à froid|Élevée|2023-11-20|Mise à jour BMS, préconditionnement, équilibrage cellules.|batterie",
"T58|RENAULT-ETECH-CRABOT|TSB|0|renault,dacia|Clio,Captur,Arkana,Austral,Jogger|H4Me,HR12|Hybride|130|205|2020|2026|Boîte crabot E-Tech — à-coups / actionneurs|Élevée|2022-09-12|Mise à jour calculateur hybride, remplacement boîte si nécessaire.|transmission",
"T59|JEEP-GSE-PHEV|TSB|0|jeep,alfa_romeo|Renegade,Compass,Tonale|GSET4,GSEP,T4P|Essence,Hybride rechargeable|130|280|2018|2026|GSE T4 — turbo / système PHEV|Élevée|2023-04-05|Contrôle turbo, diagnostic HV, mise à jour logiciel.|moteur",
"T60|GENERIC-12V|TSB|0||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2500|2006|2027|Batterie 12V auxiliaire — durée de vie 3–5 ans|Élevée|2020-01-01|Remplacement batterie 12V, test alternateur / DC-DC.|electrique"
];

/* ═══ ENTRETIEN ═══ */
const MAINT={
Essence:{oil:"5W30 C3",services:[[30000,["Vidange huile","Filtre à huile","Contrôle niveaux"],[150,250]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle","Bougies","Contrôle freins"],[300,500]],[90000,["Vidange + filtres","Contrôle courroie accessoire"],[200,350]],[120000,["Vidange + filtres","Liquide de frein","Courroie accessoire","Diagnostic"],[400,700]],[150000,["Vidange + filtres","Bougies","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Liquide refroidissement","Amortisseurs"],[400,800]],[200000,["Vidange complète","Distribution","Pompe à eau"],[800,1500]]]},
Diesel:{oil:"5W30 C3 Low SAPS",services:[[30000,["Vidange","Filtres huile + gazole","Contrôles"],[180,280]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle"],[350,550]],[90000,["Vidange + filtres","Contrôle FAP/EGR"],[250,450]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic complet"],[450,800]],[150000,["Vidange + filtres","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Nettoyage FAP","Liquide refroidissement"],[500,1000]],[200000,["Vidange complète","Distribution","Pompe à eau","Injecteurs"],[1000,2000]]]},
Hybride:{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[150,250]],[60000,["Vidange + filtres","Bougies","Contrôle HV"],[300,500]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[400,700]],[180000,["Vidange + filtres","Liquide refroidissement HV"],[450,850]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[600,1200]]]},
Électrique:{oil:"N/A",services:[[30000,["Contrôle général","Liquide de frein","Filtre habitacle"],[100,200]],[60000,["Contrôle batterie HV","Liquide refroidissement","Filtre habitacle"],[150,300]],[120000,["Diagnostic batterie","Liquide de frein","Filtre habitacle"],[200,400]],[180000,["Diagnostic batterie approfondi","Liquide refroidissement"],[250,500]],[200000,["Contrôle majeur","Tous fluides","Diagnostic complet"],[300,600]]]},
"Hybride rechargeable":{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[160,260]],[60000,["Vidange + filtres","Bougies","Contrôle HV + chargeur"],[320,520]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[420,720]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[650,1250]]]},
GPL:{oil:"5W30 C3",services:[[30000,["Vidange","Filtre huile","Contrôle système GPL"],[170,270]],[60000,["Vidange + filtres","Filtre GPL","Bougies"],[330,530]],[120000,["Vidange + filtres","Contrôle réservoir GPL","Liquide frein"],[450,750]],[200000,["Vidange complète","Révision GPL","Distribution"],[900,1600]]]}
};

/* ═══ PARSE & MATCHING ═══ */
const L=s=>s?s.split(",").map(x=>x.trim()).filter(Boolean):[];
const FC={E:"Essence",D:"Diesel",H:"Hybride",P:"Hybride rechargeable",B:"Électrique",G:"GPL"};
const CAT=SEED.map(l=>{const p=l.split("|"),md={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");md[q[0]]={years:[+q[1],+q[2]],seg:q[3],phase:1};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models:md};});
const PB={};PBR.forEach(l=>{const i=l.indexOf("|");if(i<0)return;const key=l.slice(0,i),arr=[];
l.slice(i+1).split(",").forEach(s=>{const q=s.split("/");if(q.length<7)return;const cc=+q[0],ch=+q[1],nm=+q[2],f=FC[q[3]]||"Essence";let a=+q[4],b=+q[5];if(a<100)a+=2000;if(b<100)b+=2000;
arr.push({name:engL(cc,ch,f,q[6]),code:q[6],family:q[6].replace(/[0-9].*$/,"")||q[6],fuel:f,displacement:cc,power:ch,torque:nm,years:[a,b],declared:true,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});});
if(arr.length)PB[key]=arr;});
const FAULTS=FRAW.map(l=>{const p=l.split("|");return{id:p[0],name:p[1],severity:p[2],freq:p[3],km:[+p[4],+p[5]],brands:L(p[6]),models:L(p[7]),codes:L(p[8]),fuels:L(p[9]),power:[+p[10],+p[11]],years:[+p[12],+p[13]],symptoms:L(p[14]),causes:L(p[15]),fix:L(p[16]),cost:[+p[17],+p[18]],dtc:L(p[19]),domain:p[20]||"moteur"};});
const TSBS=TRAW.map(l=>{const p=l.split("|");return{id:p[0],ref:p[1],type:p[2],verified:p[3]==="1",brands:L(p[4]),models:L(p[5]),codes:L(p[6]),fuels:L(p[7]),power:[+p[8],+p[9]],years:[+p[10],+p[11]],issue:p[12],severity:p[13],date:p[14],action:p[15],domain:p[16]||"moteur"};});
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

/* ═══ GÉNÉRIQUES ═══ */
function genEng(b,seg,yrs){const k=seg.replace(/[ehp]$/,""),el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p"),o=[];
const mk=(cc,ch,nm,f,c)=>o.push({name:engL(cc,ch,f,c),code:c,family:"Générique",fuel:f,displacement:cc,power:ch,torque:nm,years:yrs.slice(),declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
if(k==="Q"){el?mk(0,8,40,"Électrique","EV8"):mk(500,8,15,"Essence","LMB500");return o;}
if(el){const r=hpr(b,seg,"Électrique"),a=Math.max(r[0],Math.min(r[1],136)),z=Math.max(r[0],Math.min(r[1],204));mk(0,a,Math.round(a*1.9),"Électrique","EV"+a);if(z!==a)mk(0,z,Math.round(z*1.6),"Électrique","EV"+z);return o;}
if(k==="V"||k==="W"||k==="P"){mk(1499,95,240,"Diesel","GEN15D");mk(1995,130,330,"Diesel","GEN20D");if(k!=="W")mk(1995,170,400,"Diesel","GEN20DH");return o;}
if(k==="H"||k==="G"){const lo=BMIN[b]||400;mk(3996,Math.max(lo,600),Math.round(Math.max(lo,600)*1.25),"Essence","GENV8");if(ph)mk(3996,Math.max(lo,780),Math.round(Math.max(lo,780)*1.1),"Hybride rechargeable","GENV8P");return o;}
if(hy||ph){mk(1598,ph?180:140,ph?300:200,ph?"Hybride rechargeable":"Hybride","GENH");if(ph)mk(1598,225,360,"Hybride rechargeable","GENHP");return o;}
if(k==="C"||k==="L"||k==="M"){mk(999,75,120,"Essence","GEN10");mk(1199,100,200,"Essence","GEN12");if(yrs[0]<=2020)mk(1499,90,220,"Diesel","GEN15D");return o;}
mk(1498,130,230,"Essence","GEN15");mk(1598,150,265,"Essence","GEN16");if(yrs[0]<=2021)mk(1968,150,340,"Diesel","GEN20D");if(k==="Z"||k==="X")mk(1984,245,370,"Essence","GEN20T");return o;}

/* ═══ BASE ═══ */
function buildBase(){
const m={version:"md20",ampVersion:0,brands:{},byRegion:{},engines:{},faults:FMAP,faultsByDomain:{},tsb:TSBS,tsbByBrand:{},maintenance:MAINT,stats:{},fichesIntegrated:0};
CAT.forEach(b=>{m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.byRegion[b.region]=m.byRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models).forEach(mn=>{const md=b.models[mn];m.brands[b.id].models[mn]={years:md.years,segment:segL(md.seg),seg:md.seg,phase:1};
const seg=md.seg,el=seg.endsWith("e"),hy=seg.endsWith("h"),ph=seg.endsWith("p");let list=[];const dec=PB[b.id+">"+mn];
const fuelOk=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec)dec.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1||!fuelOk(d.fuel))return;list.push(Object.assign({},d,{years:[y0,y1],declared:true}));});
if(!list.length)(BFAM[b.id]||[]).forEach(fk=>(FAM[fk]||[]).forEach(v=>{const f=v[5];if(!fuelOk(f))return;
const y0=Math.max(md.years[0],v[6]||2006,2006),y1=Math.min(md.years[1],v[7]||2027,2027);if(y0>y1)return;
const r=hpr(b.id,seg,f);if(v[3]<r[0]*.8||v[3]>r[1]*1.1||!ccOk(v[0],v[2],f)||!rtOk(f,v[3],v[4]))return;
list.push({name:v[0],code:v[1],family:fk,fuel:f,displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});}));
if(!list.length)list=genEng(b.id,seg,md.years);
const seen={},kept=[];list.forEach(e=>{const k=e.code+"|"+e.power;if(seen[k])return;seen[k]=1;e.faults=faultsFor(b.id,mn,e);e.tsb=tsbFor(b.id,mn,e).map(t=>t.id);kept.push(e);});
m.engines[b.id][mn]=kept;});});
FAULTS.forEach(f=>(m.faultsByDomain[f.domain]=m.faultsByDomain[f.domain]||[]).push(f));
Object.keys(m.brands).forEach(bid=>{const s=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>s.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>s.has(t.id));});
return m;}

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
const pct=Math.round(100*sc/Math.max(1,mx)),hard=ck.some(c=>!c.ok&&!c.soft);
return{verdict:hard?"INCOHÉRENT":dec?"CONFORME — homologué modèle":"PLAUSIBLE — à confirmer",score:pct,checks:ck,homolog:PB[bid+">"+mn]||[],range:r,declared:dec,faultCount:nF,tsbCount:nT};}

/* ═══ MÉMOIRE ═══ */
const MEM=(()=>{const D="md_mem",S="kv",Lk="md_mm_";let p=null;
const open=()=>p||(p=new Promise((res,rej)=>{if(!("indexedDB"in window))return rej(new Error("no idb"));const r=indexedDB.open(D,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(S))r.result.createObjectStore(S);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);}));
const lsSet=(k,v)=>{const s=JSON.stringify(v),C=1e5,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(Lk+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(Lk+k+"_n",String(n));};
const lsGet=k=>{const n=+(localStorage.getItem(Lk+k+"_n")||0);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(Lk+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}};
return{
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
fault:f,precision:pr,verified:!!t,tsbRef:t?t.ref:null,source:t?"Campagne/rappel public "+t.ref:(e.declared?"Puissance homologuée modèle × panne documentée":"Corrélation experte — à confirmer par VIN/TSB"),maintenance:MAINT[e.fuel]||null};}
function ficheAt(i){if(!PL||i<0||i>=PL.total)return null;let lo=0,hi=PL.engines.length-1,x=-1;
while(lo<=hi){const mid=(lo+hi)>>1,en=PL.engines[mid];if(i>=en.off&&i<en.off+en.count){x=mid;break;}i<en.off?hi=mid-1:lo=mid+1;}
if(x<0)return null;const en=PL.engines[x],l=i-en.off;return mkFiche(en.b,en.m,en.e,M.faults[en.faults[Math.floor(l/en.bands.length)]],en.bands[l%en.bands.length],i);}
const bState=()=>{try{return JSON.parse(localStorage.getItem(K_BAT))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}};
const bSet=s=>localStorage.setItem(K_BAT,JSON.stringify(s));
function bInfo(){const t=PL?PL.total:0,s=bState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/BATCH),remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
function statsOf(m,ig){let nm=0,ne=0,hom=0,spec=0,tl=0;
Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);
Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;
if((e.faults||[]).some(i=>{const f=m.faults[i];return f&&(f.codes.length||f.models.length);}))spec++;tl+=(e.tsb||[]).length;})));
return{brands:Object.keys(m.brands).length,models:nm,engines:ne,homolog:hom,faults:FAULTS.length,tsb:TSBS.length,maintenance:Object.keys(MAINT).length,fiches:PL?PL.total:0,fichesIntegrated:ig||0,enginesSpec:spec,tsbLinks:tl};}
async function nextBatch(){const base=buildBase();PL=buildPlan(base);const s=bState();s.total=PL.total;
const nx=Math.min(s.integrated+BATCH,s.total),add=nx-s.integrated;s.integrated=nx;s.batch++;bSet(s);
base.fichesIntegrated=nx;base.stats=statsOf(base,nx);await MEM.set(K_MEM,base);M=base;return{done:nx>=s.total,added:add,state:s,mega:base};}
async function allBatch(){const base=buildBase();PL=buildPlan(base);const s={integrated:PL.total,batch:Math.ceil(PL.total/BATCH),total:PL.total};bSet(s);
base.fichesIntegrated=s.integrated;base.stats=statsOf(base,s.integrated);await MEM.set(K_MEM,base);M=base;return{done:true,added:s.integrated,state:s,mega:base};}
function amplify(m){const rp={relinked:0,retsb:0,recorr:0,dedup:0,clamped:0};if(!m||!m.brands)return{mega:m,report:rp,changed:false};
Object.keys(m.engines).forEach(bid=>{const br=m.brands[bid];if(!br)return;Object.keys(m.engines[bid]).forEach(mn=>{const md=br.models[mn];if(!md)return;let list=m.engines[bid][mn];
list.forEach(e=>{if(e.years){const a=Math.max(e.years[0],md.years[0]),b=Math.min(e.years[1],md.years[1]);if(a>b){e.years=md.years.slice();rp.clamped++;}else if(a!==e.years[0]||b!==e.years[1]){e.years=[a,b];rp.clamped++;}}
const wf=faultsFor(bid,mn,e);e.faults=wf;
const wt=tsbFor(bid,mn,e).map(t=>t.id);wt.forEach(i=>{if(!(e.tsb||[]).includes(i))rp.retsb++;});e.tsb=wt;
wf.forEach(i=>{if(!(e.faults||[]).includes(i))rp.relinked++;});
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
if(adm){renderTiers();renderAdm();}if(tier)watch();checkPub();renderCheck();MD_live();renderCorr();renderHist();MD_tsb();initCombos();}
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
function MD_pubPrompt(){const n=prompt("Note de diffusion :","Méga-base prédictive");if(n===null)return;MD_pub(n);}
async function checkPub(){await regLoad();const l=+(localStorage.getItem(K_REV)||0);if((PUB.rev||0)>l){localStorage.setItem(K_REV,String(PUB.rev));await applyBatch("Diffusion admin rév "+PUB.rev);return true;}return false;}

/* ═══ IMPORT / EXPORT (admin) ═══ */
let gated=false;
function gate(){if(gated)return;const ej=MD_expJson,ec=MD_expCsv,ij=MD_impJson,ic=MD_impCsv;
MD_expJson=function(){if(!adm){toast("❌ Export réservé admin");return;}return ej();};
MD_expCsv=function(){if(!adm){toast("❌ Export réservé admin");return;}return ec();};
MD_impJson=function(el){if(!adm){toast("❌ Import réservé admin");if(el)el.value="";return;}return ij(el);};
MD_impCsv=function(el){if(!adm){toast("❌ Import réservé admin");if(el)el.value="";return;}return ic(el);};
gated=true;}
function MD_expJson(){if(!M){toast("❌ Base vide");return;}dl("mondiag_megabase.json",JSON.stringify(M),"application/json");toast("✅ Export JSON de la méga-base");}
function MD_expCsv(){if(!M){toast("❌ Base vide");return;}const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","pannes","tsb"]];
Object.keys(M.engines).forEach(b=>Object.keys(M.engines[b]).forEach(mn=>M.engines[b][mn].forEach(e=>rows.push([M.brands[b].name,mn,e.name,e.code,e.fuel,e.power,e.torque,e.displacement,e.years.join("-"),e.declared?"homologué":"dérivé",(e.faults||[]).length,(e.tsb||[]).length]))));
dl("mondiag_motorisations.csv",csv(rows),"text/csv");toast("✅ Export CSV motorisations");}
function MD_impJson(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");
M=m;PL=buildPlan(m);M.stats=statsOf(m,m.fichesIntegrated||0);await MEM.set(K_MEM,m);fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();await renderCheck();toast("✅ Import appliqué — audits disponibles");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);}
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
async function applyBatch(label){toast("🧬 "+label+" : +"+BATCH+" fiches…");let r=await nextBatch();
if(!r.mega||!r.mega.stats||!r.mega.stats.brands){await MD_repair();r={mega:M,state:bState(),added:0,done:false};}
const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);localStorage.setItem(K_LAST,String(Date.now()));
fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_predict();await renderCheck();
toast(r.done?"✅ Méga-base COMPLÈTE : "+nf(M.stats.fiches)+" fiches":"✅ +"+r.added+" fiches — intégré "+nf(M.stats.fichesIntegrated),4000);return r;}
async function MD_update(){await applyBatch("MAJ manuelle");}
async function checkAuto(){const i=uInfo();if(i.auto&&i.due){await applyBatch("MAJ auto 15 j");return;}renderUpd();}
async function MD_allNow(){if(!adm){toast("❌ Réservé admin");return;}toast("⏩ Intégration totale…");const r=await allBatch();const a=amplify(r.mega);M=a.mega;await MEM.set(K_MEM,M);
localStorage.setItem(K_LAST,String(Date.now()));fillB();fillStats();fillFB();fillTB();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_predict();await renderCheck();toast("✅ Complet : "+nf(M.stats.fiches)+" fiches ciblées",4000);}
async function MD_repair(){localStorage.removeItem(K_BAT);await MEM.del(K_MEM);const r=await nextBatch();M.ampVersion=AMPV;await MEM.set(K_MEM,M);
fillB();fillStats();fillFB();fillTB();renderUpd();MD_live();renderCorr();MD_tsb();MD_predict();await renderCheck();toast("🛠️ Base réparée : "+nf(M.stats.fiches)+" fiches",4000);return M;}
async function MD_maint(){toast("🩺 Vérification + amplification…");if(!M||!M.stats||!M.stats.brands)await MD_repair();
const a=amplify(M);M=a.mega;await MEM.set(K_MEM,M);fillB();fillStats();renderUpd();renderFiches();MD_live();renderCorr();MD_tsb();MD_predict();
const sc=await renderCheck();MD_auditCorr();MD_auditCov();toast("🧩 "+a.report.relinked+" pannes recorrelées · "+a.report.retsb+" TSB reciblés",4200);return sc;}
setInterval(()=>{if(user)checkAuto();},6*3600*1000);

/* ═══ PDF ═══ */
function pdfHead(title){const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,Mg=14;let y=20;
doc.setFillColor(6,17,28);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text(title,Mg,8);
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);
doc.splitTextToSize(String(t==null?"":t),W-2*Mg).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,Mg,y);y+=(s||10)*.45;});y+=1.5;};
return{doc,line};}
function pdfFiche(f){if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — FICHE "+f.id);
line("Source : "+f.source,9);line("Précision du ciblage : "+f.precision.label,10,"bold",[20,140,90]);if(f.tsbRef)line("Référence campagne : "+f.tsbRef,10,"bold",[200,30,30]);
line("VÉHICULE",12,"bold",[245,158,11]);line(f.brandName+" "+f.model+" ("+f.years[0]+"–"+f.years[1]+")",11,"bold");
line("Motorisation : "+f.engine.name+" · "+f.engine.code+" · "+f.engine.fuel+" · "+f.engine.displacement+" cm³ · "+f.engine.power+" ch / "+f.engine.torque+" Nm · "+(f.engine.declared?"homologuée":"dérivée"),10);
line("PANNE DOCUMENTÉE",12,"bold",[245,158,11]);line(f.fault.name+" ["+f.fault.severity+"] · "+f.fault.freq,11,"bold");
line("Km indicatif : "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1]),10);
line("Ciblage : codes "+(f.fault.codes.join(", ")||"tous")+" · ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes")+" · années "+f.fault.years.join("–"),9);
line("Symptômes : "+(f.fault.symptoms||[]).join(", "),10);line("Causes : "+(f.fault.causes||[]).join(", "),10);line("Solutions : "+(f.fault.fix||[]).join(", "),10);
line("Coût : "+f.fault.cost[0]+"–"+f.fault.cost[1]+" €",10);if(f.fault.dtc&&f.fault.dtc.length)line("DTC : "+f.fault.dtc.join(", "),10);
const ts=tsbFor(f.brand,f.model,Object.assign({},f.engine,{years:f.years}));
if(ts.length){line("TSB / RAPPELS APPLICABLES",12,"bold",[245,158,11]);ts.forEach(t=>line("• "+t.ref+" ["+t.type+(t.verified?" — vérifié":" — interne")+"] "+t.issue+" → "+t.action,9));}
if(f.maintenance){line("ENTRETIEN "+f.engine.fuel,12,"bold",[245,158,11]);f.maintenance.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
doc.save("MonDiag_"+f.id.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF fiche téléchargé");}
function MD_fichePDF(i){const f=ficheAt(i);f?pdfFiche(f):toast("❌ Fiche introuvable");}
function MD_pdfReport(){const d=cur;if(!d){toast("❌ Analysez d'abord un diagnostic");return;}const a=ANA||{faults:[],tsbs:[],plan:null,conclusion:""};
if(!(window.jspdf&&window.jspdf.jsPDF)){const w=window.open("","_blank");if(!w){toast("❌ Pop-up bloquée");return;}
w.document.write("<html><body onload='print()'><h1>MON DIAG</h1><p>"+esc(d.brandLabel)+" "+esc(d.model)+"</p><p>"+esc(d.symptoms)+"</p><ul>"+a.faults.map(f=>"<li>"+esc(f.name)+"</li>").join("")+"</ul><p>"+esc(a.conclusion)+"</p></body></html>");w.document.close();return;}
const{doc,line}=pdfHead("MON DIAG — RAPPORT DE DIAGNOSTIC");
line("Date : "+new Date().toLocaleString("fr-FR")+" · Par : "+(user?user.name:"—"),9);
line("VÉHICULE",12,"bold",[245,158,11]);line((d.brandLabel||d.brand)+" "+d.model+" — "+(d.engineLabel||"—"),10);
if(d.correlation)line("Corrélation puissances : "+d.correlation.verdict+" ("+d.correlation.score+"%)",10,"bold",d.correlation.verdict==="INCOHÉRENT"?[200,30,30]:[20,140,90]);
if(d.vin)line("VIN : "+d.vin,10);line("SYMPTÔMES",12,"bold",[245,158,11]);line(d.symptoms||"—",10);
if(d.dtcCodes.length){line("DTC",12,"bold",[245,158,11]);line(d.dtcCodes.join(", "),10);}
if(d.faultIds&&d.faultIds.length)line("PANNES SÉLECTIONNÉES (prédiction confirmée) : "+d.faultIds.join(", "),10,"bold",[20,140,90]);
line("PANNES CIBLÉES",12,"bold",[245,158,11]);
a.faults.length?a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",10,"bold");line("  Causes : "+(f.causes||[]).join(", "),9);line("  Solutions : "+(f.fix||[]).join(", "),9);line("  Coût : "+f.cost[0]+"–"+f.cost[1]+" €",9);}):line("Aucune.",10);
line("TSB / RAPPELS CIBLÉS",12,"bold",[245,158,11]);a.tsbs.length?a.tsbs.forEach(t=>{line("• "+t.ref+" ["+t.type+(t.verified?" vérifié":" interne")+"] — "+t.issue,10);line("  Action : "+t.action,9);}):line("Aucun.",10);
if(a.plan){line("ENTRETIEN 200 000 km",12,"bold",[245,158,11]);a.plan.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
line("CONCLUSION",12,"bold",[245,158,11]);line(a.conclusion||"",10);
doc.save("MonDiag_"+slg(d.model||"rapport")+"_"+Date.now()+".pdf");toast("✅ PDF rapport téléchargé");}
function MD_pdfCorr(){const bid=$("selB").value,mn=$("selM").value,e=curEng();
if(!bid||!mn||!e){toast("⚠️ Sélection incomplète");return;}const v=verify(bid,mn,e);
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — CORRÉLATION & CIBLAGE");
line("Véhicule : "+M.brands[bid].name+" "+mn,12,"bold",[245,158,11]);
line("Motorisation : "+e.name+" · "+e.code+" · "+e.fuel+" · "+e.displacement+" cm³ · "+e.power+" ch / "+e.torque+" Nm",10);
line("Verdict : "+v.verdict+" — score "+v.score+"%",12,"bold",v.verdict==="INCOHÉRENT"?[200,30,30]:v.declared?[20,140,90]:[180,120,10]);
line("Couverture : "+v.faultCount+" panne(s) ciblée(s) · "+v.tsbCount+" TSB/rappel(s)",10,"bold");
line("CONTRÔLES",12,"bold",[245,158,11]);v.checks.forEach(c=>line((c.ok?"[OK] ":c.soft?"[ATTENTION] ":"[ÉCHEC] ")+c.name+" : "+c.info,9));
if(v.homolog.length){line("PUISSANCES HOMOLOGUÉES",12,"bold",[245,158,11]);v.homolog.forEach(d=>line("• "+d.name+" · "+d.code+" · "+d.power+" ch / "+d.torque+" Nm · "+d.years.join("–"),9));}
doc.save("MonDiag_Correlation_"+slg(mn)+".pdf");toast("✅ PDF corrélation téléchargé");}
function MD_tsbPDF(k){const t=FR[k];if(!t||!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ PDF indisponible");return;}
const{doc,line}=pdfHead("MON DIAG — "+t.ref);
line("Type : "+t.type+(t.verified?" (référence publique)":" (référence interne — à confirmer par VIN)"),10,"bold");
line("Sévérité : "+t.severity+" · Publié le "+t.date,10);line("Objet : "+t.issue,11,"bold");line("Action : "+t.action,10);
line("CIBLAGE",12,"bold",[245,158,11]);
line("Marques : "+(t.brands.map(b=>(M.brands[b]||{}).name||b).join(", ")||"toutes"),9);
line("Modèles : "+(t.models.join(", ")||"tous"),9);line("Codes moteur : "+(t.codes.join(", ")||"tous"),9);
line("Carburants : "+(t.fuels.join(", ")||"tous"),9);line("Puissance : "+(t.power[1]?t.power.join("–")+" ch":"toutes"),9);line("Années : "+t.years.join("–"),9);
doc.save("MonDiag_"+t.ref.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF TSB téléchargé");}

/* ═════════════════════════════════════════════════════════
   MODE PRÉDICTIF — combos marque / modèle / motorisation / panne
   ═════════════════════════════════════════════════════════ */
function curEng(){const es=$("selE"),s=es&&es.selectedOptions[0];return s&&s.dataset.engine?JSON.parse(s.dataset.engine):null;}
function symText(){return nrm($("sym")?$("sym").value:"");}
function dtcList(){return ($("dtc")?$("dtc").value:"").split(/[\s,]+/).map(s=>s.trim().toUpperCase()).filter(Boolean);}
function predScore(f){let s=0;const sy=symText(),dt=dtcList();
if(sy)(f.symptoms||[]).forEach(x=>{const t=nrm(x).split(" ")[0];if(t&&sy.includes(t))s+=3;});
if(dt.length)(f.dtc||[]).forEach(c=>{if(dt.includes(c))s+=6;});
const e=curEng();if(e){if((f.fuel||[]).includes(e.fuel))s+=1;const pr=prec(f);s+=pr.w;}
s+=(SW[f.severity]||0)*.4;return s;}
function srcBrand(q){if(!M)return[];const out=[];Object.values(M.brands).forEach(b=>{
const hay=nrm(b.name+" "+b.country+" "+b.group);const n=nrm(q);
let sc=0;if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=80;
if(sc)out.push({sc,label:b.name,sub:b.country+" · "+b.group+" · "+Object.keys(b.models).length+" modèles",val:b.id});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,12);}
function srcModel(q){if(!M)return[];const bid=$("selB").value,n=nrm(q),out=[];
const push=(b,mn,md)=>{const hay=nrm(b.name+" "+mn+" "+md.segment);let sc=0;
if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=85;else if(nrm(mn).startsWith(n))sc=100;
if(sc)out.push({sc,label:(bid?"":b.name+" ")+mn,sub:b.name+" · "+md.years[0]+"–"+md.years[1]+" · "+md.segment,val:mn,brandId:b.id});};
if(bid){const b=M.brands[bid];if(b)Object.keys(b.models).forEach(mn=>push(b,mn,b.models[mn]));}
else Object.values(M.brands).forEach(b=>Object.keys(b.models).forEach(mn=>push(b,mn,b.models[mn])));
return out.sort((a,b)=>b.sc-a.sc).slice(0,12);}
function srcEngine(q){if(!M)return[];const bid=$("selB").value,mn=$("selM").value,n=nrm(q),out=[];
if(!bid||!mn)return[{sc:1,label:"Sélectionnez d'abord marque et modèle",sub:"",val:"",dis:true}];
(M.engines[bid][mn]||[]).forEach(e=>{const hay=nrm(e.name+" "+e.code+" "+e.fuel+" "+e.power+" ch");let sc=0;
if(!n)sc=1;else if(hay.startsWith(n))sc=120;else if(hay.includes(n))sc=85;
const pn=String(e.power);if(n&&pn.startsWith(n))sc=Math.max(sc,95);
if(sc)out.push({sc,label:e.name+" — "+e.power+" ch",sub:e.code+" · "+e.fuel+" · "+e.torque+" Nm · "+e.years[0]+"–"+e.years[1]+(e.declared?" · ✔ homologué":""),val:e.code,obj:e});});
return out.sort((a,b)=>b.sc-a.sc||(b.obj.power-a.obj.power)).slice(0,12);}
function srcFault(q){if(!M)return[];const bid=$("selB").value,mn=$("selM").value,e=curEng(),n=nrm(q),out=[];
FAULTS.forEach(f=>{if(e&&bid&&mn&&!scope(f,bid,mn,e))return;
const hay=nrm(f.name+" "+f.domain+" "+(f.dtc||[]).join(" ")+" "+(f.symptoms||[]).join(" "));
let sc=predScore(f);
if(n){if(hay.startsWith(n))sc+=120;else if(hay.includes(n))sc+=85;else sc=-1;}
if(sc>0)out.push({sc,label:f.name,sub:"["+f.severity+"] "+f.domain+" · "+f.freq+" · km "+nf(f.km[0])+"–"+nf(f.km[1])+(f.codes.length?" · codes "+f.codes.join("/"):""),val:f.id});});
return out.sort((a,b)=>b.sc-a.sc).slice(0,12);}
function renderSugg(listEl,items,onPick,head){
CB.items=items;CB.act=items.length?-1:CB.act;
if(!items.length){listEl.classList.remove("on");listEl.innerHTML="";return;}
listEl.innerHTML=(head?'<div class="hd">'+head+"</div>":"")+items.map((it,i)=>'<div class="it'+(it.dis?" dis":"")+'" data-i="'+i+'"><div class="l">'+esc(it.label)+"</div>"+(it.sub?'<div class="s">'+esc(it.sub)+"</div>":"")+"</div>").join("");
listEl.classList.add("on");
listEl.querySelectorAll(".it").forEach(el=>{el.addEventListener("mousedown",ev=>{ev.preventDefault();const it=items[+el.dataset.i];if(it&&!it.dis)onPick(it);});});}
function closeSugg(){["cBL","cML","cEL","cFL"].forEach(id=>{const e=$(id);if(e)e.classList.remove("on");});}
function bindCombo(inpId,listId,src,onPick,headFn){
const inp=$(inpId),list=$(listId);if(!inp||!list)return;
inp.addEventListener("input",()=>renderSugg(list,src(inp.value),onPick,headFn?headFn(inp.value):"SUGGESTIONS"));
inp.addEventListener("focus",()=>renderSugg(list,src(inp.value),onPick,headFn?headFn(inp.value):"SUGGESTIONS"));
inp.addEventListener("blur",()=>setTimeout(closeSugg,160));
inp.addEventListener("keydown",ev=>{
const items=CB.items;
if(ev.key==="ArrowDown"){ev.preventDefault();CB.act=Math.min(items.length-1,CB.act+1);mark(list);}
else if(ev.key==="ArrowUp"){ev.preventDefault();CB.act=Math.max(0,CB.act-1);mark(list);}
else if(ev.key==="Enter"){ev.preventDefault();const it=items[CB.act]||items[0];if(it&&!it.dis)onPick(it);}
else if(ev.key==="Escape"){closeSugg();}});}
function mark(list){list.querySelectorAll(".it").forEach((el,i)=>el.classList.toggle("act",i===CB.act));}
function pickBrand(it){$("selB").value=it.val;$("cB").value=it.label;$("cM").value="";$("cE").value="";$("cF").value="";
$("selM").value="";$("selE").value="";SEL_F=[];renderChips();MD_onB();closeSugg();if(PRED)MD_predict();}
function pickModel(it){if(it.brandId&&it.brandId!==$("selB").value){const b=M.brands[it.brandId];$("selB").value=it.brandId;$("cB").value=b.name;MD_onB();}
$("selM").value=it.val;$("cM").value=it.label;$("cE").value="";$("selE").value="";SEL_F=[];renderChips();MD_onM();closeSugg();if(PRED)MD_predict();}
function pickEngine(it){if(!it.obj)return;
const es=$("selE");if(!Array.from(es.options).some(o=>o.value===it.val))MD_onM();
es.value=it.val;$("cE").value=it.label;MD_onE();closeSugg();if(PRED)MD_predict();}
function pickFault(it){MD_addFault(it.val);$("cF").value="";closeSugg();}
function initCombos(){
bindCombo("cB","cBL",srcBrand,pickBrand,q=>q?"MARQUES CORRESPONDANTES":"MARQUES LES PLUS COURANTES");
bindCombo("cM","cML",srcModel,pickModel,q=>q?"MODÈLES CORRESPONDANTS":"MODÈLES DE LA MARQUE / RECHERCHE GLOBALE");
bindCombo("cE","cEL",srcEngine,pickEngine,q=>q?"MOTORISATIONS CORRESPONDANTES":"MOTORISATIONS DU MODÈLE (puissances réelles)");
bindCombo("cF","cFL",srcFault,pickFault,q=>q?"PANNES CORRESPONDANTES":"🔮 PANNES PRÉDITES (symptômes + DTC + motorisation)");
["sym","dtc"].forEach(id=>{const e=$(id);if(e)e.addEventListener("input",()=>{if(PRED)MD_predict();});});}
function MD_setPred(v){PRED=!!v;localStorage.setItem(K_PRED,PRED?"1":"0");const p=$("predPanel");if(p)p.classList.toggle("hide",!PRED);if(PRED)MD_predict();else if(p)p.classList.add("hide");toast(PRED?"🔮 Mode prédictif activé":"Mode prédictif désactivé");}
function MD_predict(){const p=$("predPanel"),l=$("predList");if(!p||!l)return;
if(!PRED){p.classList.add("hide");return;}
const e=curEng(),bid=$("selB").value,mn=$("selM").value;
if(!bid||!mn||!e){p.classList.add("hide");return;}
p.classList.remove("hide");
const scored=FAULTS.filter(f=>scope(f,bid,mn,e)).map(f=>({f,s:predScore(f)})).sort((a,b)=>b.s-a.s).slice(0,6);
if(!scored.length){l.innerHTML='<div class="al ai">Aucune panne ciblée pour cette motorisation.</div>';return;}
l.innerHTML=scored.map(x=>{const f=x.f,k="p"+f.id;FR[k]=f;
return '<div class="pred"><div class="t"><b>'+esc(f.name)+' <span class="sv '+esc(f.severity)+'">'+esc(f.severity)+"</span></b><span>"+esc(f.freq)+" · score prédiction "+Math.round(x.s)+" · "+esc(prec(f).label)+"</span></div>"+
'<div class="rw"><button class="b b5" style="padding:5px 10px" onclick="MD_addFault(\''+f.id+'\')">＋ Ajouter</button><button class="b b4" style="padding:5px 10px" onclick="MD_openReg(\''+k+'\')">🔍</button></div></div>';}).join("");}
function MD_addFault(id){if(SEL_F.includes(id)){toast("⚠️ Panne déjà sélectionnée");return;}SEL_F.push(id);renderChips();MD_live();toast("＋ Panne ajoutée : "+FMAP[id].name);}
function MD_rmFault(id){SEL_F=SEL_F.filter(x=>x!==id);renderChips();MD_live();}
function renderChips(){const el=$("faultChips");if(!el)return;
el.innerHTML=SEL_F.length?SEL_F.map(id=>'<span class="chipf">'+esc(FMAP[id].name)+'<button onclick="MD_rmFault(\''+id+'\')">✕</button></span>').join(""):'<span class="mut sm">Aucune panne sélectionnée — le mode prédictif propose les plus probables.</span>';}
function MD_autoFill(){if(!M){toast("❌ Base non chargée");return;}
const b=srcBrand($("cB").value)[0]||srcBrand("")[0];if(!b){toast("❌ Aucune marque");return;}pickBrand(b);
const mo=srcModel("")[0];if(mo)pickModel(mo);
const en=srcEngine("")[0];if(en&&!en.dis)pickEngine(en);
const fa=srcFault("")[0];if(fa)MD_addFault(fa.val);
toast("⚡ Remplissage prédictif terminé",3500);}

/* ═══ SÉLECTEURS / LIVE ═══ */
function MD_onB(){const bid=$("selB").value,ms=$("selM"),es=$("selE");ms.innerHTML='<option value="">—</option>';es.innerHTML='<option value="">—</option>';
if(bid){const md=M.brands[bid].models;Object.keys(md).forEach(mn=>{const m=md[mn],o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+") "+m.segment;ms.appendChild(o);});}
MD_live();renderCorr();}
function MD_onM(){const bid=$("selB").value,mn=$("selM").value,es=$("selE");es.innerHTML='<option value="">—</option>';
if(bid&&mn)(M.engines[bid][mn]||[]).forEach(e=>{const o=document.createElement("option");o.value=e.code;o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")"+(e.declared?" ✔":"")+" · "+(e.faults||[]).length+" pannes";o.dataset.engine=JSON.stringify(e);es.appendChild(o);});
MD_live();renderCorr();}
function MD_onE(){MD_live();renderCorr();}
function regF(f){const k="f"+(++FRN);FR[k]=f;return k;}
function fCard(f,full){const k=regF(f),cls=f.fault.severity==="CRITIQUE"?"cr":f.fault.severity==="Élevée"?"el":"";
const pc={engine:"e",model:"m",brand:"p",generic:"g"}[f.precision.level]||"g";
return '<div class="fc '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" ("+f.years[0]+"–"+f.years[1]+") · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b></h5>"+
'<span class="sv '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+'</span> <span class="tg '+pc+'">🎯 '+esc(f.precision.label)+"</span>"+(f.engine.declared?'<span class="tg v">✔ homologué</span>':'<span class="tg g">à confirmer</span>')+(f.verified?'<span class="tg v">📋 '+esc(f.tsbRef)+"</span>":"")+
'<p class="sm">'+esc(f.fault.freq)+" · km "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1])+" · "+esc(f.fault.domain)+"</p>"+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+
(full?"<p><b>Symptômes :</b> "+esc((f.fault.symptoms||[]).join(", "))+"</p><p><b>Causes :</b> "+esc((f.fault.causes||[]).join(", "))+"</p><p><b>Solutions :</b> "+esc((f.fault.fix||[]).join(", "))+"</p><p><b>Coût :</b> "+f.fault.cost[0]+"–"+f.fault.cost[1]+" € · <b>DTC :</b> "+esc((f.fault.dtc||[]).join(", ")||"—")+"</p><p><b>Ciblage :</b> codes "+esc(f.fault.codes.join(", ")||"tous")+" · ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes")+" · années "+f.fault.years.join("–")+"</p>":"")+
"<p><b>Source :</b> "+esc(f.source)+"</p>"+
'<div class="rw"><button class="b b5" style="padding:6px 12px" onclick="MD_openReg(\''+k+'\')">🔍 Détail</button><button class="b b4" style="padding:6px 12px" onclick="MD_pdfReg(\''+k+'\')">📄 PDF</button></div></div>';}
function MD_openReg(k){const f=FR[k];if(f)openDrawer(f);}
function MD_pdfReg(k){const f=FR[k];if(f)pdfFiche(f);}
function openDrawer(f){const b=$("dwb"),d=$("dw"),s=$("dws");if(!b||!d)return;
const eo=Object.assign({},f.engine,{years:f.years,transmission:f.engine.fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
const v=verify(f.brand,f.model,eo),ts=tsbFor(f.brand,f.model,eo);
b.innerHTML="<h3 style='color:var(--cy)'>"+esc(f.id)+"</h3>"+fCard(f,true)+
'<div class="pn"><h4>🎯 Corrélation puissance</h4><p class="mut">'+esc(v.verdict)+" — <b style='color:var(--sand)'>"+v.score+"%</b></p>"+v.checks.map(c=>'<p class="mut sm">'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+" : "+esc(c.info)+"</p>").join("")+"</div>"+
(ts.length?'<div class="pn"><h4>📋 TSB & rappels ciblés ('+ts.length+')</h4>'+ts.map(t=>'<p class="mut sm" style="margin:8px 0"><b style="color:'+(t.severity==="CRITIQUE"?"var(--bad)":"var(--warn)")+'">'+esc(t.ref)+"</b> ["+esc(t.type)+(t.verified?" · vérifié":" · interne")+"] "+esc(t.issue)+"<br><i>"+esc(t.action)+"</i></p>").join("")+"</div>":"")+
(f.maintenance?'<div class="pn"><h4>🔧 Entretien '+esc(f.engine.fuel)+"</h4>"+f.maintenance.services.map(s=>"<p class='mut'><b style='color:var(--cy)'>"+nf(s[0])+" km</b> : "+esc(s[1].join(", "))+" ("+s[2][0]+"–"+s[2][1]+" €)</p>").join("")+"</div>":"");
d.classList.add("on");if(s)s.classList.add("on");}
function MD_closeDrawer(){const d=$("dw"),s=$("dws");if(d)d.classList.remove("on");if(s)s.classList.remove("on");}
function MD_live(){const wrap=$("live"),cnt=$("lvCnt");if(!wrap)return;
const bid=$("selB").value,mn=$("selM").value,e=curEng();
if(!bid||!mn||!e){wrap.innerHTML='<div class="al ai">Sélectionnez marque → modèle → motorisation.</div>';if(cnt)cnt.textContent="";return;}
const dom=$("lvDom").value,pre=$("lvPre").value,srt=$("lvSrt").value;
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
const bid=$("selB").value,mn=$("selM").value,e=curEng();
if(!bid||!mn||!e){el.className="";el.innerHTML='<div class="al ai">Sélectionnez (ou laissez la prédiction remplir) marque → modèle → motorisation.</div>';return;}
const v=verify(bid,mn,e),b=M.brands[bid];
el.className=v.verdict==="INCOHÉRENT"?"bd":v.declared?"ok":"wn";
const col=v.verdict==="INCOHÉRENT"?"var(--bad)":v.declared?"var(--ok)":"var(--warn)";
let h='<div class="ch"><div><div class="cv" style="color:'+col+'">'+(v.verdict==="INCOHÉRENT"?"❌":v.declared?"✅":"⚠️")+" "+esc(v.verdict)+"</div>"+
'<div class="mut sm" style="margin-top:4px">'+esc(b.name)+" "+esc(mn)+" · "+esc(e.name)+" · "+e.power+" ch / "+e.torque+" Nm · "+esc(e.code)+"</div>"+
'<div style="margin-top:6px"><span class="tg e">🎯 '+v.faultCount+' pannes</span><span class="tg v">📋 '+v.tsbCount+' TSB</span>'+(e.declared?'<span class="tg v">✔ homologué</span>':'<span class="tg g">dérivé</span>')+"</div></div>"+
'<div class="cs">'+v.score+"%</div></div>"+'<div class="cb"><i style="width:'+v.score+'%"></i></div><div class="cc">';
v.checks.forEach(c=>{h+='<div class="ck '+(c.ok?"p":c.soft?"s":"f")+'"><b>'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+"</b>"+esc(c.info)+"</div>";});
h+="</div>";
if(v.homolog.length){h+='<h3 style="margin-top:13px">📗 Puissances homologuées pour ce modèle</h3><table class="tb"><tr><th>Motorisation</th><th>Code</th><th>ch</th><th>Nm</th><th>Années</th></tr>';
v.homolog.forEach(d=>{const mt=d.power===e.power&&d.code===e.code;h+='<tr class="'+(mt?"mt":"")+'"><td>'+esc(d.name)+(mt?" ✔":"")+"</td><td>"+esc(d.code)+"</td><td>"+d.power+"</td><td>"+d.torque+"</td><td>"+d.years.join("–")+"</td></tr>";});h+="</table>";}
else h+='<div class="al aw" style="margin-top:11px">Aucune puissance homologuée enregistrée : plage admissible '+Math.round(v.range[0])+"–"+Math.round(v.range[1])+" ch. Confirmation VIN requise.</div>";
const ts=tsbFor(bid,mn,e);
if(ts.length){h+='<h3 style="margin-top:13px">📋 TSB & rappels applicables ('+ts.length+')</h3><div class="cc">';
ts.slice(0,6).forEach(t=>{h+='<div class="ck '+(t.severity==="CRITIQUE"?"f":"s")+'"><b>'+esc(t.ref)+' <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+'</span></b>'+esc(t.issue)+"<br><i>"+esc(t.action)+"</i></div>";});
h+="</div>";if(ts.length>6)h+='<p class="mut sm" style="margin-top:6px">+ '+(ts.length-6)+" autre(s) — onglet TSB & rappels.</p>";}
h+='<div class="rw" style="margin-top:12px"><button class="b b2" onclick="MD_fix()">🛠️ Corriger la corrélation</button><button class="b b4" onclick="MD_pdfCorr()">📄 PDF corrélation</button><button class="b b6" onclick="MD_sec(\'tsb\')">📋 Tous les TSB</button></div>';
el.innerHTML=h;}
async function MD_fix(){const bid=$("selB").value,mn=$("selM").value;if(!bid||!mn){toast("⚠️ Sélectionnez un modèle");return;}
const md=M.brands[bid].models[mn],dec=PB[bid+">"+mn];let list=[];
const el=md.seg.endsWith("e"),hy=md.seg.endsWith("h"),ph=md.seg.endsWith("p");
const okF=f=>el?f==="Électrique":ph?(f==="Hybride rechargeable"||f==="Hybride"):hy?(f==="Hybride"||f==="Hybride rechargeable"):f!=="Électrique";
if(dec)dec.forEach(d=>{const a=Math.max(md.years[0],d.years[0]),b=Math.min(md.years[1],d.years[1]);if(a>b||!okF(d.fuel))return;
const en=Object.assign({},d,{years:[a,b],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);list.push(en);});
if(!list.length)list=genEng(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});
M.engines[bid][mn]=list;PL=buildPlan(M);M.stats=statsOf(M,M.fichesIntegrated||0);await MEM.set(K_MEM,M);
MD_onM();const es=$("selE");if(es.options.length>1){es.selectedIndex=1;MD_onE();$("cE").value=es.selectedOptions[0].textContent.split(" — ")[0];}
renderFiches();MD_predict();toast("🛠️ Motorisations recorrelées : "+list.length,4000);}

/* ═══ AUDITS ═══ */
function auditCorr(){const rows=[];let cf=0,pl=0,bd=0,t=0;
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;const v=verify(bid,mn,e);
if(v.verdict==="INCOHÉRENT")bd++;else if(v.declared)cf++;else pl++;
rows.push({brand:M.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,power:e.power,torque:e.torque,cc:e.displacement,years:e.years.join("-"),statut:v.declared?"homologué":"dérivé",score:v.score,verdict:v.verdict,fails:v.checks.filter(c=>!c.ok&&!c.soft).map(c=>c.name).join(" | ")});})));
CA={total:t,conf:cf,plaus:pl,bad:bd,rows};return CA;}
function MD_auditCorr(){if(!M){toast("❌ Base non chargée");return;}const a=auditCorr(),el=$("corrAudit"),p=a.total?Math.round(100*(a.conf+a.plaus)/a.total):0;
let h='<div class="al '+(a.bad===0?"as":"ad")+'"><b>'+nf(a.total)+" motorisations auditées</b> — corrélation valide "+p+"%<br>✅ Homologuées : <b>"+nf(a.conf)+"</b> · ⚠️ Dérivées : <b>"+nf(a.plaus)+"</b> · ❌ Incohérentes : <b>"+nf(a.bad)+"</b></div>";
if(a.bad){h+='<div class="pn"><h4>❌ Incohérences (20 premières)</h4>';a.rows.filter(r=>r.verdict==="INCOHÉRENT").slice(0,20).forEach(r=>{h+='<p class="mut sm" style="margin:6px 0"><b style="color:var(--sand)">'+esc(r.brand)+" "+esc(r.model)+"</b> · "+esc(r.engine)+" ("+r.power+" ch) — "+esc(r.fails)+"</p>";});h+="</div>";}
else h+='<div class="al ai">Chaque motorisation respecte segment, marque, cylindrée, carburant, années et ratio couple/puissance.</div>';
h+='<div class="grid"><div class="st"><b>'+nf(a.conf)+'</b>Homologuées</div><div class="st"><b>'+nf(a.plaus)+'</b>À confirmer</div><div class="st"><b>'+nf(a.bad)+'</b>Incohérentes</div><div class="st"><b>'+p+'%</b>Validité</div></div>';
if(el)el.innerHTML=h;toast(a.bad===0?"✅ Corrélation conforme":"⚠️ "+a.bad+" incohérence(s)",4200);renderCheck();}
async function MD_autofix(){if(!M){toast("❌ Base non chargée");return;}toast("🛠️ Re-corrélation…");
const keep=M.fichesIntegrated||0;M=buildBase();PL=buildPlan(M);M.fichesIntegrated=Math.min(keep,PL.total);
const a=amplify(M);M=a.mega;M.stats=statsOf(M,M.fichesIntegrated);await MEM.set(K_MEM,M);
fillB();fillStats();fillFB();fillTB();renderFiches();MD_live();renderCorr();MD_tsb();MD_predict();MD_auditCorr();MD_auditCov();toast("✅ Puissances recorrelées : "+nf(M.stats.engines)+" motorisations",4200);}
function MD_expCorr(){if(!CA)auditCorr();const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","score","verdict","controles_echoues"]];
CA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.power,r.torque,r.cc,r.years,r.statut,r.score,r.verdict,r.fails]));
dl("mondiag_correlation.csv",csv(rows),"text/csv");toast("✅ Rapport corrélation exporté");}
function auditCov(){const rows=[];let t=0,zero=0,spec=0,bo=0,go=0,tA=0,tS=0,tV=0,lk=0,tl=0;const byB={};
Object.keys(M.engines).forEach(bid=>{const bn=M.brands[bid].name;byB[bid]={name:bn,engines:0,spec:0,tsb:0,faults:0};
Object.keys(M.engines[bid]).forEach(mn=>M.engines[bid][mn].forEach(e=>{t++;byB[bid].engines++;
const fs=(e.faults||[]).map(i=>FMAP[i]).filter(Boolean);
const hS=fs.some(f=>f.codes.length||f.models.length),hB=fs.some(f=>f.brands.length);
const ts=(e.tsb||[]).map(i=>TMAP[i]).filter(Boolean);
const hT=ts.length>0,hTS=ts.some(x=>x.brands.length||x.models.length||x.codes.length),hV=ts.some(x=>x.verified);
if(!fs.length)zero++;if(hS){spec++;byB[bid].spec++;}else if(hB)bo++;else go++;
if(hT){tA++;byB[bid].tsb++;}if(hTS)tS++;if(hV)tV++;lk+=fs.length;tl+=ts.length;byB[bid].faults+=fs.length;
rows.push({brand:bn,model:mn,engine:e.name,code:e.code,fuel:e.fuel,power:e.power,faults:fs.length,spec:fs.filter(f=>f.codes.length||f.models.length).length,tsb:ts.length,tsbS:ts.filter(x=>x.brands.length||x.models.length||x.codes.length).length,ver:ts.filter(x=>x.verified).length});}));});
VA={total:t,zero,spec,brandOnly:bo,genOnly:go,tsbAny:tA,tsbSpec:tS,tsbVer:tV,links:lk,tsbLinks:tl,rows,byBrand:byB};return VA;}
function MD_auditCov(){if(!M){toast("❌ Base non chargée");return;}const a=auditCov(),el=$("covAudit");
const pS=a.total?Math.round(100*a.spec/a.total):0,pT=a.total?Math.round(100*a.tsbSpec/a.total):0;
let h='<div class="al '+(a.zero===0?"as":"ad")+'"><b>'+nf(a.total)+" motorisations</b> · "+nf(a.links)+" liens pannes · "+nf(a.tsbLinks)+" liens TSB<br>🎯 Ciblage fin : <b>"+pS+"%</b> · 📋 TSB ciblés : <b>"+pT+"%</b>"+(a.zero?"<br>❌ "+a.zero+" sans panne":"<br>✅ Aucune motorisation sans panne")+"</div>"+
'<div class="grid"><div class="st"><b>'+nf(a.spec)+'</b>Ciblage fin</div><div class="st"><b>'+nf(a.brandOnly)+'</b>Marque seule</div><div class="st"><b>'+nf(a.genOnly)+'</b>Transverses</div><div class="st"><b>'+nf(a.tsbSpec)+'</b>TSB ciblés</div><div class="st"><b>'+nf(a.tsbVer)+'</b>TSB vérifiés</div><div class="st"><b>'+nf(a.zero)+'</b>Sans panne</div></div>';
const worst=Object.values(a.byBrand).filter(b=>b.engines>0).sort((x,y)=>(x.spec/x.engines)-(y.spec/y.engines)).slice(0,12);
h+='<div class="pn"><h4>📉 Ciblage le plus faible (12 marques)</h4><table class="tb"><tr><th>Marque</th><th>Moteurs</th><th>Ciblage fin</th><th>TSB</th><th>Liens pannes</th></tr>';
worst.forEach(b=>{h+="<tr><td>"+esc(b.name)+"</td><td>"+b.engines+"</td><td>"+Math.round(100*b.spec/b.engines)+"%</td><td>"+b.tsb+"</td><td>"+b.faults+"</td></tr>";});h+="</table></div>";
if(el)el.innerHTML=h;toast("🧩 Couverture : "+pS+"% ciblage fin · "+pT+"% TSB ciblés",4200);renderCheck();}
function MD_expCov(){if(!VA)auditCov();const rows=[["marque","modele","motorisation","code","carburant","ch","pannes","pannes_ciblees","tsb","tsb_cibles","tsb_verifies"]];
VA.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.power,r.faults,r.spec,r.tsb,r.tsbS,r.ver]));
dl("mondiag_couverture.csv",csv(rows),"text/csv");toast("✅ Rapport couverture exporté");}

/* ═══ REMPLISSAGE ═══ */
function fillB(){const sel=$("selB");if(!sel||!M)return;const pb=sel.value;
sel.innerHTML='<option value="">—</option>';
Object.keys(M.byRegion).sort().forEach(r=>{const g=document.createElement("optgroup");g.label="Région "+r;
M.byRegion[r].forEach(bid=>{const b=M.brands[bid];if(!b)return;const o=document.createElement("option");o.value=bid;o.textContent=b.name+" ("+b.country+")";g.appendChild(o);});sel.appendChild(g);});
if(pb&&M.brands[pb]){sel.value=pb;const bn=M.brands[pb].name;if($("cB")&&!$("cB").value)$("cB").value=bn;}}
function fillFB(){const sel=$("fB");if(!sel||!M)return;const c=sel.value;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(M.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});if(c&&M.brands[c])sel.value=c;}
function fillTB(){const sel=$("tsbB");if(!sel||!M)return;const c=sel.value;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(M.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});if(c&&M.brands[c])sel.value=c;}
function fillStats(){const s=M&&M.stats,el=$("stats");if(!el)return;
if(!s){el.innerHTML='<div class="al aw">Base non chargée.</div>';return;}
el.innerHTML='<div class="grid"><div class="st"><b>'+s.brands+'</b>Marques</div><div class="st"><b>'+nf(s.models)+'</b>Modèles</div><div class="st"><b>'+nf(s.engines)+'</b>Motorisations</div><div class="st"><b>'+nf(s.homolog)+'</b>Puissances homologuées</div><div class="st"><b>'+nf(s.faults)+'</b>Pannes documentées</div><div class="st"><b>'+nf(s.tsb)+'</b>TSB / rappels</div><div class="st"><b>'+nf(s.enginesSpec)+'</b>Moteurs ciblage fin</div><div class="st"><b>'+nf(s.tsbLinks)+'</b>Liens TSB</div><div class="st"><b>'+nf(s.fiches)+'</b>Fiches totales</div><div class="st"><b>'+nf(s.fichesIntegrated)+'</b>Fiches intégrées</div><div class="st"><b>'+s.maintenance+'</b>Plans entretien</div></div>';
const p1=$("pBrand"),p2=$("pFault"),p3=$("pTsb"),p4=$("pFiche");
if(p1)p1.textContent=s.brands+" marques";if(p2)p2.textContent=nf(s.faults)+" pannes ciblées";if(p3)p3.textContent=nf(s.tsb)+" TSB & rappels";if(p4)p4.textContent=nf(s.fichesIntegrated)+" / "+nf(s.fiches)+" fiches";}

/* ═══ DIAGNOSTIC ═══ */
function MD_new(){editId=null;cur=null;ANA=null;SEL_F=[];renderChips();
$("selB").value="";$("selM").value="";$("selE").value="";$("cB").value="";$("cM").value="";$("cE").value="";$("cF").value="";
MD_onB();$("vin").value="";$("sym").value="";$("dtc").value="";$("anaOut").innerHTML='<div class="al ai">Enregistrez un diagnostic puis lancez l\'analyse.</div>';
$("predPanel").classList.add("hide");MD_live();renderCorr();toast("＋ Nouveau diagnostic");}
function MD_save(){const e=curEng(),bid=$("selB").value,mn=$("selM").value,b=bid?M.brands[bid]:null;
const co=bid&&mn&&e?verify(bid,mn,e):null;
const d={id:editId||Date.now(),date:new Date().toISOString(),user:user?user.name:"—",brand:bid,brandLabel:b?b.name:bid,model:mn,
engineCode:e?e.code:"",engineLabel:e?e.name:"",engineJSON:e?JSON.stringify(e):"",faultIds:SEL_F.slice(),
correlation:co?{verdict:co.verdict,score:co.score,faults:co.faultCount,tsb:co.tsbCount}:null,
vin:$("vin").value.trim().toUpperCase(),symptoms:$("sym").value.trim(),dtcCodes:dtcList()};
if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
if(co&&co.verdict==="INCOHÉRENT")toast("⚠️ Corrélation incohérente — corrigez la motorisation",5000,"Corriger",()=>MD_fix());
const l=hLoad(),ix=l.findIndex(x=>x.id===d.id);if(ix>=0)l[ix]=d;else l.push(d);if(l.length>150)l.splice(0,l.length-150);
hSave(l);cur=d;editId=null;renderHist();toast(ix>=0?"✅ Diagnostic mis à jour":"✅ Diagnostic enregistré");}
function MD_analyze(){if(!cur){const l=hLoad();if(l.length)cur=l[l.length-1];}
if(!cur){toast("⚠️ Enregistrez d'abord un diagnostic");return;}
const d=cur,e=d.engineJSON?JSON.parse(d.engineJSON):null;
const forced=(d.faultIds||[]).map(i=>FMAP[i]).filter(Boolean);
const scoped=e?faultsFor(d.brand,d.model,e).map(i=>FMAP[i]).filter(Boolean):[];
const all=[...forced,...scoped.filter(f=>!forced.some(x=>x.id===f.id))];
const sy=nrm(d.symptoms),dt=d.dtcCodes||[];
const scored=all.map(f=>{let s=forced.some(x=>x.id===f.id)?8:0;
(f.symptoms||[]).forEach(x=>{if(sy.includes(nrm(x).split(" ")[0]))s+=2;});
(f.dtc||[]).forEach(c=>{if(dt.includes(c))s+=4;});s+=prec(f).w;return Object.assign({},f,{score:s,forced:forced.some(x=>x.id===f.id)});})
.sort((a,b)=>(b.forced?1:0)-(a.forced?1:0)||(b.score-a.score)||((SW[b.severity]||0)-(SW[a.severity]||0)));
const ts=e?tsbFor(d.brand,d.model,e):[],plan=e?MAINT[e.fuel]:null;
const co=d.brand&&d.model&&e?verify(d.brand,d.model,e):null;
const concl="Analyse "+(d.brandLabel||d.brand)+" "+d.model+" : "+(scored.length?scored.length+" panne(s) ciblée(s), dont "+scored.filter(f=>f.forced).length+" confirmée(s) par sélection/prédiction et "+scored.filter(f=>prec(f).level==="engine").length+" au niveau motorisation/puissance. ":"aucune panne ciblée. ")+
(ts.length?ts.length+" TSB/rappel(s) applicable(s), dont "+ts.filter(t=>t.verified).length+" référence(s) publique(s). ":"")+(co?"Corrélation : "+co.verdict+" ("+co.score+"%). ":"")+"Expertise professionnelle recommandée.";
ANA={faults:scored,tsbs:ts,plan,conclusion:concl};
let h='<div class="al ai"><b>Véhicule :</b> '+esc(d.brandLabel||d.brand)+" "+esc(d.model)+" — "+esc(d.engineLabel||"—")+"</div>";
if(co)h+='<div class="al '+(co.verdict==="INCOHÉRENT"?"ad":co.declared?"as":"aw")+'"><b>🎯 Corrélation :</b> '+esc(co.verdict)+" — score "+co.score+"% · "+co.faultCount+" pannes · "+co.tsbCount+" TSB</div>";
h+="<h3>⚠️ Pannes classées par pertinence</h3>"+(scored.length?scored.map(f=>fCard(mkFiche(d.brand,d.model,e,f,e.years,null),true)).join(""):'<div class="al ai">Aucune.</div>');
h+="<h3>📋 TSB / rappels ciblés</h3>"+(ts.length?ts.map(t=>'<div class="al '+(t.severity==="CRITIQUE"?"ad":"aw")+'"><b>'+esc(t.ref)+'</b> <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+"</span> "+esc(t.issue)+"<br><b>Action :</b> "+esc(t.action)+"</div>").join(""):'<div class="al ai">Aucun.</div>');
if(plan)h+="<h3>🔧 Entretien "+esc(e.fuel)+"</h3><div class='pn'>"+plan.services.map(s=>"<p class='mut'><b style='color:var(--cy)'>"+nf(s[0])+" km</b> : "+esc(s[1].join(", "))+" ("+s[2][0]+"–"+s[2][1]+" €)</p>").join("")+"</div>";
h+='<h3>📊 Conclusion</h3><div class="al as">'+esc(concl)+"</div>";
$("anaOut").innerHTML=h;MD_sec("ana");}

/* ═══ HISTORIQUE ═══ */
const hLoad=()=>{try{return JSON.parse(localStorage.getItem(K_HIS))||[];}catch(e){return[];}};
const hSave=l=>{try{localStorage.setItem(K_HIS,JSON.stringify(l));}catch(e){}};
function renderHist(){const el=$("hList"),c=$("hCnt");if(!el)return;const l=hLoad();if(c)c.textContent=l.length+" diagnostic(s)";
if(!l.length){el.innerHTML='<div class="al ai">Aucun diagnostic enregistré.</div>';return;}
el.innerHTML=l.map(d=>'<div class="hr" draggable="true" ondragstart="MD_hDS(event,'+d.id+')" ondragover="MD_hDO(event)" ondrop="MD_hDR(event,'+d.id+')">'+
'<input type="checkbox" '+(HS.has(d.id)?"checked":"")+' onchange="MD_hTog('+d.id+',this.checked)">'+
'<div class="gr"><b style="color:var(--sand)">'+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+'</b> <span class="mut">'+esc(d.engineLabel||"")+"</span>"+
(d.correlation?' <span class="tg '+(d.correlation.verdict==="INCOHÉRENT"?"g":"v")+'">🎯 '+d.correlation.score+"%</span>":"")+
((d.faultIds&&d.faultIds.length)?' <span class="tg e">＋'+d.faultIds.length+" panne(s)</span>":"")+
'<br><span class="mut sm">'+new Date(d.date).toLocaleString("fr-FR")+" · "+esc((d.symptoms||"").slice(0,80))+"</span></div>"+
'<div><button class="b b5" style="padding:6px 12px" onclick="MD_hEdit('+d.id+')">✏️</button><button class="b b3" style="padding:6px 12px" onclick="MD_hDel('+d.id+')">🗑</button></div></div>').join("");}
function MD_hTog(id,on){on?HS.add(id):HS.delete(id);}
function MD_hEdit(id){const d=hLoad().find(x=>x.id===id);if(!d)return;editId=id;cur=d;
$("selB").value=d.brand||"";MD_onB();$("selM").value=d.model||"";MD_onM();
const es=$("selE");if(d.engineCode&&es.querySelector('option[value="'+CSS.escape(d.engineCode)+'"]'))es.value=d.engineCode;
$("cB").value=d.brandLabel||"";$("cM").value=d.model||"";$("cE").value=d.engineLabel||"";
SEL_F=(d.faultIds||[]).slice();renderChips();
$("vin").value=d.vin||"";$("sym").value=d.symptoms||"";$("dtc").value=(d.dtcCodes||[]).join("\n");
MD_onE();MD_predict();MD_sec("diag");toast("✏️ Édition — enregistrez pour valider");}
function MD_hDel(id){const l=hLoad(),ix=l.findIndex(x=>x.id===id);if(ix<0)return;const rm=l.splice(ix,1)[0];hSave(l);HS.delete(id);renderHist();
toast("🗑 Diagnostic supprimé",5200,"Annuler",()=>{const ll=hLoad();ll.splice(Math.min(ix,ll.length),0,rm);hSave(ll);renderHist();toast("↩️ Restauré");});}
function MD_hDelSel(){if(!HS.size){toast("⚠️ Aucune sélection");return;}const l=hLoad(),rm=[];
for(let i=l.length-1;i>=0;i--)if(HS.has(l[i].id)){rm.push({item:l[i],index:i});l.splice(i,1);}
hSave(l);HS.clear();renderHist();const back=rm.slice().reverse();
toast("🗑 "+rm.length+" supprimé(s)",6000,"Annuler",()=>{const ll=hLoad();back.forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));hSave(ll);renderHist();toast("↩️ Restaurés");});}
function MD_hDS(ev,id){HD=id;ev.dataTransfer.effectAllowed="move";try{ev.dataTransfer.setData("text/plain",String(id));}catch(e){}ev.currentTarget.classList.add("dg");}
function MD_hDO(ev){ev.preventDefault();ev.dataTransfer.dropEffect="move";}
function MD_hDR(ev,id){ev.preventDefault();if(HD==null||HD===id)return;const l=hLoad(),f=l.findIndex(x=>x.id===HD),t=l.findIndex(x=>x.id===id);
if(f<0||t<0)return;const[m]=l.splice(f,1);l.splice(t,0,m);hSave(l);HD=null;renderHist();toast("↕️ Ordre mis à jour");}

/* ═══ VUES ═══ */
const vLoad=()=>{try{return JSON.parse(localStorage.getItem(K_VIEW))||[];}catch(e){return[];}};
const vSave=v=>{try{localStorage.setItem(K_VIEW,JSON.stringify(v));}catch(e){}};
function renderViews(){const el=$("views");if(!el)return;const v=vLoad();
el.innerHTML=v.length?v.map(x=>'<span class="vc" onclick="MD_applyView(\''+esc(x.name)+'\')">'+esc(x.name)+'<button onclick="event.stopPropagation();MD_delView(\''+esc(x.name)+'\')">✕</button></span>').join(""):'<span class="mut sm">Aucune vue enregistrée.</span>';}
function MD_saveView(){const name=prompt("Nom de la vue :","Ma vue");if(!name)return;const v=vLoad(),e={name,q:fQ,brand:fB,sev:fS,fuel:fF,sort:fO},ix=v.findIndex(x=>x.name===name);
if(ix>=0)v[ix]=e;else v.push(e);vSave(v);renderViews();toast("💾 Vue enregistrée : "+name);}
function MD_applyView(name){const v=vLoad().find(x=>x.name===name);if(!v)return;fQ=v.q||"";fB=v.brand||"";fS=v.sev||"";fF=v.fuel||"";fO=v.sort||"id";fP=0;
const st=(id,val)=>{const el=$(id);if(el)el.value=val;};st("fQ",fQ);st("fB",fB);st("fS",fS);st("fF",fF);st("fO",fO);renderFiches();toast("👁 Vue : "+name);}
function MD_delView(name){vSave(vLoad().filter(x=>x.name!==name));renderViews();toast("🗑 Vue supprimée");}

/* ═══ FICHES ═══ */
function MD_fSearch(){fQ=($("fQ").value||"").toLowerCase();fB=$("fB").value;fS=$("fS").value;fF=$("fF").value;fO=$("fO").value;fP=0;renderFiches();}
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
const lim=M.fichesIntegrated||0,PG=40;let idx;
const filt=fQ||fB||fS||fF||fO!=="id";
if(!filt){const s=fP*PG;idx=[];for(let i=s;i<Math.min(s+PG,lim);i++)idx.push({i});
if(info)info.textContent="Fiches "+(lim?s+1:0)+"–"+Math.min(s+PG,lim)+" sur "+nf(lim)+" intégrées ("+nf(PL.total)+" totales).";}
else{const all=collect(),s=fP*PG;idx=all.slice(s,s+PG);if(info)info.textContent=nf(all.length)+" fiche(s) · page "+(fP+1)+"/"+Math.max(1,Math.ceil(all.length/PG));}
const res=idx.map(x=>ficheAt(x.i)).filter(Boolean);
list.innerHTML=res.length?res.map(f=>fCard(f,false)).join(""):'<div class="al ai">Aucune fiche dans la plage intégrée / filtres.</div>';
const p=$("fPrev"),n=$("fNext");if(p)p.disabled=fP===0;if(n)n.disabled=res.length<PG;}

/* ═══ TSB VIEW ═══ */
function MD_tsb(){const el=$("tsbList"),info=$("tsbInfo");if(!el)return;
const bid=$("tsbB").value,q=nrm($("tsbQ").value),ty=$("tsbT").value,vf=$("tsbV").value;
let list=TSBS.slice();
if(bid)list=list.filter(t=>!t.brands.length||t.brands.includes(bid));
if(ty)list=list.filter(t=>t.type===ty);
if(vf!=="")list=list.filter(t=>t.verified===(vf==="1"));
if(q)list=list.filter(t=>nrm(t.ref+" "+t.issue+" "+t.action+" "+t.models.join(" ")+" "+t.codes.join(" ")+" "+t.brands.join(" ")).includes(q));
list.sort((a,b)=>(SW[b.severity]||0)-(SW[a.severity]||0)||b.date.localeCompare(a.date));
if(info)info.innerHTML=list.length+" TSB/rappel(s) · <span class='tg v'>"+list.filter(t=>t.verified).length+" vérifiés</span><span class='tg g'>"+list.filter(t=>!t.verified).length+" internes à confirmer</span>";
el.innerHTML=list.length?list.map(t=>{const k="t"+t.id;FR[k]=t;
return '<div class="fc '+(t.severity==="CRITIQUE"?"cr":"el")+'"><h5>'+esc(t.ref)+' <span class="sv '+esc(t.severity)+'">'+esc(t.severity)+'</span> <span class="tg '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+'</span></h5>'+
"<p><b>Objet :</b> "+esc(t.issue)+"</p><p><b>Action :</b> "+esc(t.action)+"</p>"+
"<p><b>Ciblage :</b> marques "+esc(t.brands.map(b=>(M.brands[b]||{}).name||b).join(", ")||"toutes")+" · modèles "+esc(t.models.join(", ")||"tous")+" · codes "+esc(t.codes.join(", ")||"tous")+" · ch "+(t.power[1]?t.power.join("–"):"toutes")+" · années "+t.years.join("–")+"</p>"+
'<p class="mut sm">Publié le '+esc(t.date)+" · domaine "+esc(t.domain)+"</p>"+
'<div class="rw"><button class="b b4" style="padding:6px 12px" onclick="MD_tsbPDF(\''+k+'\')">📄 PDF</button></div></div>';}).join(""):'<div class="al ai">Aucun TSB/rappel pour ce filtre.</div>';}

/* ═══ NAVIGATION ═══ */
function MD_sec(n){document.querySelectorAll(".sec").forEach(s=>s.classList.remove("on"));
const map={diag:"diagSec",ana:"anaSec",tsb:"tsbSec",fic:"ficSec",his:"hisSec",bas:"basSec",maj:"majSec",adm:"admSec"};
const s=$(map[n]);if(s)s.classList.add("on");
document.querySelectorAll(".tab").forEach(t=>{const oc=t.getAttribute("onclick")||"";t.classList.toggle("on",oc.indexOf("'"+n+"'")>-1);});
if(n==="adm"&&adm){renderTiers();renderAdm();}
if(n==="maj"){renderUpd();renderCheck();}
if(n==="bas"){fillStats();if(!CA)MD_auditCorr();if(!VA)MD_auditCov();}
if(n==="fic"){renderViews();renderFiches();}
if(n==="his")renderHist();
if(n==="tsb")MD_tsb();
if(n==="diag"){MD_live();renderCorr();MD_predict();}
window.scrollTo({top:0,behavior:"smooth"});}

/* ═══ AUTO-VÉRIFICATION ═══ */
async function renderCheck(){
const ck=[],add=(n,ok,i,l)=>ck.push({name:n,ok:!!ok,info:i||"",level:l||"error"});
const IDS=["login","app","luser","lpass","lmsg","cB","cBL","cM","cML","cE","cEL","cF","cFL","selB","selM","selE","predOn","autoFillBtn","faultChips","predPanel","predList","corr","vin","sym","dtc","lvDom","lvPre","lvSrt","lvCnt","live","anaOut","tsbB","tsbQ","tsbT","tsbV","tsbInfo","tsbList","views","fQ","fB","fS","fF","fO","fInfo","fPrev","fNext","fList","hCnt","hList","stats","corrAudit","covAudit","uStat","uLast","uNext","uAuto","batch","check","impJ","impC","impOut","admStats","pubRev","tiers","ecm","dock","dw","dwb","dws","toast"];
const md=IDS.filter(i=>!$(i));add("DOM ("+(IDS.length-md.length)+"/"+IDS.length+")",md.length===0,md.join(", ")||"tous présents");
const FNS=["MD_login","MD_askAccess","MD_logout","MD_sec","MD_save","MD_analyze","MD_new","MD_pdfReport","MD_pdfCorr","MD_fichePDF","MD_tsbPDF","MD_expJson","MD_expCsv","MD_impJson","MD_expTsb","MD_expCorr","MD_expCov","MD_update","MD_setAuto","MD_allNow","MD_maint","MD_repair","MD_pub","MD_pubPrompt","MD_grant","MD_revoke","MD_delTier","MD_ficheAt","MD_fSearch","MD_fPage","MD_live","MD_fix","MD_auditCorr","MD_autofix","MD_auditCov","MD_tsb","MD_hEdit","MD_hDel","MD_hDelSel","MD_saveView","MD_applyView","MD_delView","MD_onB","MD_onM","MD_onE","MD_closeDrawer","MD_openReg","MD_pdfReg","MD_setPred","MD_predict","MD_autoFill","MD_addFault","MD_rmFault"];
const mf=FNS.filter(f=>typeof window[f]!=="function");add("Fonctions ("+(FNS.length-mf.length)+"/"+FNS.length+")",mf.length===0,mf.join(", ")||"toutes présentes");
add("Identifiants masqués intègres",dob(AU).length===5&&dob(AP).length===10&&dob(TP).length===8,"déchiffrement valide");
add("Login sans masquage",$("luser").type==="text"&&$("lpass").type==="text","saisie visible");
add("Combos prédictives actives",!!$("cB")&&!!$("cM")&&!!$("cE")&&!!$("cF"),"marque/modèle/motorisation/panne");
add("Base chargée",!!M,M?"source : "+(window.MD_SRC||"runtime"):"ABSENTE");
const bi=bInfo();
if(M&&PL){const nb=Object.keys(M.brands).length;let nm=0,ne=0,hom=0;
Object.keys(M.brands).forEach(b=>nm+=Object.keys(M.brands[b].models).length);
Object.keys(M.engines).forEach(b=>Object.keys(M.engines[b]).forEach(mn=>M.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;})));
add("Marques ≥ 150",nb>=150,nb+" marques");add("Modèles ≥ 700",nm>=700,nf(nm)+" modèles");
add("Motorisations ≥ 1500",ne>=1500,nf(ne)+" motorisations");add("Puissances homologuées ≥ 400",hom>=400,nf(hom)+" déclarées");
add("Pannes documentées ≥ 100",FAULTS.length>=100,FAULTS.length+" pannes ciblées");
add("TSB / rappels ≥ 50",TSBS.length>=50,TSBS.length+" dont "+TSBS.filter(t=>t.verified).length+" vérifiés");
add("Fiches ≥ 20000",PL.total>=TARGET,nf(PL.total)+" fiches");add("Fiches intégrées > 0",bi.integrated>0,nf(bi.integrated)+" intégrées");
const smp=ficheAt(Math.max(0,bi.integrated-1));
add("Fiche échantillon valide",!!(smp&&smp.fault&&smp.engine&&smp.precision),smp?smp.id+" · "+smp.precision.label:"aucune");
const ca=CA||auditCorr();add("Corrélation : aucune incohérence",ca.bad===0,nf(ca.conf)+" homologuées · "+nf(ca.plaus)+" dérivées · "+nf(ca.bad)+" incohérentes");
add("Taux corrélation ≥ 98%",ca.total?(ca.conf+ca.plaus)/ca.total>=.98:true,ca.total?Math.round(100*(ca.conf+ca.plaus)/ca.total)+"%":"—");
const cv=VA||auditCov();add("Aucune motorisation sans panne",cv.zero===0,cv.zero+" moteur(s) sans panne");
add("Ciblage fin ≥ 60%",cv.total?cv.spec/cv.total>=.6:true,cv.total?Math.round(100*cv.spec/cv.total)+"%":"—");
add("Liens TSB > 0",cv.tsbLinks>0,nf(cv.tsbLinks)+" liens · "+nf(cv.tsbSpec)+" ciblés");
let ccB=0,rtB=0,yB=0,dp=0,or=0,tO=0;const sn={};
Object.keys(M.engines).forEach(bid=>Object.keys(M.engines[bid]).forEach(mn=>{const md2=M.brands[bid].models[mn];
M.engines[bid][mn].forEach(e=>{if(!ccOk(e.name,e.displacement,e.fuel))ccB++;if(!rtOk(e.fuel,e.power,e.torque))rtB++;
if(md2&&e.years&&(e.years[0]<md2.years[0]-1||e.years[1]>md2.years[1]+1||e.years[0]>e.years[1]))yB++;
const k=bid+"|"+mn+"|"+e.code+"|"+e.power;if(sn[k])dp++;sn[k]=1;
(e.faults||[]).forEach(i=>{if(!FMAP[i])or++;});(e.tsb||[]).forEach(i=>{if(!TMAP[i])tO++;});});}));
add("Cylindrée ↔ libellé",ccB===0,ccB+" violation(s)");add("Couple ↔ puissance",rtB===0,rtB+" hors plage");
add("Années ↔ génération",yB===0,yB+" incohérence(s)");add("Doublons moteurs",dp===0,dp+" doublon(s)");
add("Références pannes",or===0,or+" orphelin(s)");add("Références TSB",tO===0,tO+" orphelin(s)");
add("Amplification à jour",M.ampVersion===AMPV,"v"+(M.ampVersion||0)+"/v"+AMPV);}
add("Fond ECM",!!$("ecm"),"canvas actif");
add("localStorage",(()=>{try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return true;}catch(e){return false;}})(),"ok");
add("IndexedDB","indexedDB" in window,"indexedDB" in window?"disponible":"absent","warn");
add("Firebase",!!db,db?"connecté":"repli local","warn");
add("jsPDF",!!(window.jspdf&&window.jspdf.jsPDF),window.jspdf?"disponible":"absent","warn");
const errs=ck.filter(c=>!c.ok&&c.level==="error"),warns=ck.filter(c=>!c.ok&&c.level==="warn");
const r={score:Math.round(100*ck.filter(c=>c.ok).length/ck.length),ok:errs.length===0,errors:errs.length,warnings:warns.length};
const el=$("check");if(el){let h='<div class="al '+(r.ok?"as":"ad")+'">Score intégrité : <b>'+r.score+"%</b> — "+(r.ok?"✅ Aucune erreur bloquante":"❌ "+r.errors+" erreur(s)")+(r.warnings?" · ⚠️ "+r.warnings:"")+"</div>";
if(!r.ok)h+='<div class="rw"><button class="b b3" onclick="MD_repair()">🛠️ Réparer</button><button class="b b2" onclick="MD_autofix()">🎯 Recorréler</button><button class="b b6" onclick="MD_maint()">🧩 Recibler</button></div>';
h+='<ul style="margin-left:17px;color:var(--mist);font-size:.88em;line-height:1.7">';
ck.forEach(c=>{h+="<li>"+(c.ok?"✅":c.level==="warn"?"⚠️":"❌")+" <b style='color:var(--sand)'>"+esc(c.name)+"</b> : "+esc(c.info)+"</li>";});
el.innerHTML=h+"</ul>";}
return r;}

/* ═══ BOOT ═══ */
async function boot(){if(bp)return bp;bp=(async()=>{
let m=null,src="none";try{m=await MEM.get(K_MEM);}catch(e){}
if(m&&m.brands&&Object.keys(m.brands).length&&m.faults&&Object.keys(m.faults).length>=100){src="mémoire";M=m;PL=buildPlan(m);}
else{const r=await nextBatch();m=r.mega;src="lot initial";localStorage.setItem(K_LAST,String(Date.now()));toast("🧬 Premier lot : "+nf(r.state.integrated)+"/"+nf(r.state.total)+" fiches ciblées",4200);}
if(!m||!m.brands||!Object.keys(m.brands).length){await MD_repair();src="réparation";}
const a=ampNeed(M);if(a.changed){M=a.mega;await MEM.set(K_MEM,M);}
window.MD_SRC=src;auditCorr();auditCov();return M;})();return bp;}

addEventListener("DOMContentLoaded",async()=>{
ECM.init();regLocal();gate();
PRED=localStorage.getItem(K_PRED)!=="0";const po=$("predOn");if(po)po.checked=PRED;
try{if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag");CH.onmessage=ev=>{const m=ev.data||{};
if(m.t==="reg"&&adm)regLoad().then(()=>{renderTiers();renderAdm();});if(m.t==="pub")checkPub();};}}catch(e){}
addEventListener("storage",ev=>{if(ev.key===K_REG&&adm)regLoad().then(()=>{renderTiers();renderAdm();});
if(ev.key===K_PUB)checkPub();if(ev.key===K_HIS)renderHist();if(ev.key===K_VIEW)renderViews();});
["luser","lpass"].forEach(id=>{const el=$(id);if(el)el.addEventListener("keydown",e=>{if(e.key==="Enter")MD_login();});});
document.addEventListener("click",ev=>{if(!ev.target.closest(".cbox"))closeSugg();});
await boot();fillB();fillStats();fillFB();fillTB();renderViews();renderChips();initCombos();
const l=hLoad();if(l.length)cur=l[l.length-1];
renderUpd();renderFiches();renderHist();MD_live();renderCorr();MD_tsb();MD_predict();await renderCheck();
checkAuto();await checkPub();
if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js").catch(()=>{});
});
window.MD_ficheAt=ficheAt;
