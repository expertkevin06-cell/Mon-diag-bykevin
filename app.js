/* MON DIAG v18 — méga-base pannes & TSB ciblés marque/modèle/motorisation/puissance */
const firebaseConfig={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(firebaseConfig);db=firebase.firestore();}catch(e){db=null;}
window.db=db;
const OB=42,A_U=[75,78,71,67,68],A_P=[97,79,92,67,68,18,25,28,26,26],T_P=[111,82,90,79,88,94,18,25];
function deob(a){return a.map(c=>String.fromCharCode(c^OB)).join("");}
const REG_KEY="mondiag_tiers_v1",PUB_KEY="mondiag_pub_v1",REV_KEY="mondiag_rev_local",HIST_KEY="mondiag_history",BATCH_KEY="mondiag_batch_state",MEM_KEY="base",KEY_LAST="mondiag_last_update_ts",KEY_AUTO="mondiag_auto_update_enabled",VIEWS_KEY="mondiag_views";
const BATCH=1500,AMPV=18,TARGET=20000,INTERVAL=15*24*3600*1000;
let currentUser=null,isAdmin=false,isTier=false,currentDiagnostic=null,editingId=null,ANALYSIS=null;
let REG={users:[],log:[]},PUB={rev:0,ts:0,note:""},CH=null,watchdog=null,bootP=null,MEGA=null,PLAN=null;
let F_PAGE=0,F_Q="",F_B="",F_S="",F_F="",F_SORT="id",H_SEL=new Set(),H_DRAG=null,FREG={},FREGN=0,CORR_AUDIT=null,COV_AUDIT=null;
window.__MD_IS_ADMIN=false;window.MD_BATCH_SIZE=BATCH;window.MD_AMP_VERSION=AMPV;
const SEVW={CRITIQUE:4,"Élevée":3,Moyenne:2,Faible:1};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");}
function nf(n){return Number(n||0).toLocaleString("fr-FR");}
function toast(m,ms,label,fn){const t=document.getElementById("toast");if(!t)return;t.innerHTML="";t.appendChild(document.createTextNode(m));if(label&&fn){const b=document.createElement("button");b.textContent=label;b.onclick=()=>{t.style.display="none";fn();};t.appendChild(b);}t.style.display="flex";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",ms||3200);}
window.MD_toast=toast;
function bcast(m){try{if(CH)CH.postMessage(m);}catch(e){}}
function regLog(a){REG.log.unshift({ts:Date.now(),a});if(REG.log.length>80)REG.log.length=80;}
function dl(name,text,mime){const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([text],{type:mime||"text/plain"}));a.download=name;a.click();}
function csv(rows){return rows.map(r=>r.map(x=>'"'+String(x==null?"":x).replace(/"/g,'""')+'"').join(",")).join("\n");}

/* ---------- FOND ECM ---------- */
const ECM=(function(){let cv,ctx,W,H,DPR,raf=null,run=true,tr=[],pu=[],hx=[],seed=1,t0=performance.now(),last=t0;
const P={i:.62,s:.8,p:34,glow:true,grid:true,wave:true,hex:true,pal:"cyan"};
const PAL={cyan:{t:"#22d3ee",p:"#a3e635",a:"#22d3ee",b:"#e879f9",c:"#f59e0b"},amber:{t:"#f59e0b",p:"#ef4444",a:"#f59e0b",b:"#ef4444",c:"#22d3ee"},lime:{t:"#a3e635",p:"#22d3ee",a:"#a3e635",b:"#22d3ee",c:"#e879f9"}};
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function build(){tr=[];const cx=W/2,cy=H/2;for(let i=0;i<26;i++){const sd=Math.floor(rnd()*4);let x,y;if(sd===0){x=rnd()*W;y=-20;}else if(sd===1){x=W+20;y=rnd()*H;}else if(sd===2){x=rnd()*W;y=H+20;}else{x=-20;y=rnd()*H;}
const pts=[[x,y]];let px=x,py=y;for(let k=0,n=3+Math.floor(rnd()*3);k<n;k++){const tx=cx+(rnd()-.5)*260,ty=cy+(rnd()-.5)*180;if(rnd()<.5){px=tx;pts.push([px,py]);py=ty;pts.push([px,py]);}else{py=ty;pts.push([px,py]);px=tx;pts.push([px,py]);}}
pts.push([cx+(rnd()-.5)*120,cy+(rnd()-.5)*80]);let len=0;const sg=[];for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);sg.push(d);len+=d;}tr.push({pts,sg,len});}
pu=[];for(let i=0;i<80;i++)pu.push({t:Math.floor(rnd()*tr.length),u:rnd(),v:.05+rnd()*.12});
hx=[];for(let x=0;x<W;x+=26)hx.push({x,y:rnd()*H,v:20+rnd()*50,s:Math.floor(rnd()*65536)});}
function resize(){DPR=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+"px";cv.style.height=H+"px";ctx.setTransform(DPR,0,0,DPR,0,0);build();}
function at(t,u){let d=u*t.len;for(let k=0;k<t.sg.length;k++){if(d<=t.sg[k]){const a=t.pts[k],b=t.pts[k+1],f=t.sg[k]?d/t.sg[k]:0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=t.sg[k];}return t.pts[t.pts.length-1];}
function draw(now){raf=requestAnimationFrame(draw);if(!run||document.hidden){last=now;return;}
const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000,c=PAL[P.pal],I=P.i;ctx.clearRect(0,0,W,H);
if(P.grid){ctx.strokeStyle="rgba(34,211,238,"+(.05*I)+")";ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<W;x+=48){ctx.moveTo(x,0);ctx.lineTo(x,H);}for(let y=0;y<H;y+=48){ctx.moveTo(0,y);ctx.lineTo(W,y);}ctx.stroke();}
if(P.hex){ctx.font="11px monospace";for(const h of hx){h.y+=h.v*dt*P.s;if(h.y>H+80)h.y=-80;for(let k=0;k<6;k++){const y=h.y-k*16;if(y<-20||y>H+20)continue;ctx.fillStyle="rgba(103,232,249,"+((1-k/6)*.16*I)+")";ctx.fillText(((h.s+k*97)&65535).toString(16).padStart(4,"0").toUpperCase(),h.x,y);}}}
ctx.lineWidth=1.4;for(const t of tr){ctx.strokeStyle=c.t;ctx.globalAlpha=.14*I;ctx.beginPath();ctx.moveTo(t.pts[0][0],t.pts[0][1]);for(let k=1;k<t.pts.length;k++)ctx.lineTo(t.pts[k][0],t.pts[k][1]);ctx.stroke();}ctx.globalAlpha=1;
for(let i=0;i<P.p&&i<pu.length;i++){const p=pu[i];p.u+=p.v*dt*P.s;if(p.u>1){p.u=0;p.t=Math.floor(rnd()*tr.length);}const t=tr[p.t];if(!t)continue;const q=at(t,p.u);
if(P.glow){const g=ctx.createRadialGradient(q[0],q[1],0,q[0],q[1],14);g.addColorStop(0,c.p);g.addColorStop(1,"rgba(0,0,0,0)");ctx.globalAlpha=.5*I;ctx.fillStyle=g;ctx.beginPath();ctx.arc(q[0],q[1],14,0,7);ctx.fill();ctx.globalAlpha=1;}
ctx.fillStyle=c.p;ctx.beginPath();ctx.arc(q[0],q[1],2.2,0,7);ctx.fill();}
const cx=W/2,cy=H/2;
if(P.glow){const g=ctx.createRadialGradient(cx,cy,10,cx,cy,220);g.addColorStop(0,c.c);g.addColorStop(1,"rgba(0,0,0,0)");ctx.globalAlpha=(.5+.5*Math.sin(T*2))*.14*I;ctx.fillStyle=g;ctx.fillRect(cx-220,cy-220,440,440);ctx.globalAlpha=1;}
ctx.strokeStyle=c.c;ctx.globalAlpha=.5*I;ctx.lineWidth=2;ctx.strokeRect(cx-90,cy-55,180,110);
ctx.globalAlpha=.35*I;for(let k=0;k<8;k++){const px=cx-76+k*152/7;ctx.beginPath();ctx.moveTo(px,cy-55);ctx.lineTo(px,cy-67);ctx.moveTo(px,cy+55);ctx.lineTo(px,cy+67);ctx.stroke();}
ctx.globalAlpha=.85*I;ctx.fillStyle=c.c;ctx.font="700 20px monospace";ctx.textAlign="center";ctx.fillText("ECM",cx,cy+6);ctx.font="10px monospace";ctx.fillText("ENGINE CONTROL MODULE",cx,cy+24);ctx.textAlign="left";ctx.globalAlpha=1;
if(P.wave){const bh=64,by=H-bh-76;ctx.globalAlpha=.5*I;ctx.lineWidth=1.6;for(let w=0;w<2;w++){ctx.strokeStyle=w?c.b:c.a;ctx.beginPath();for(let x=0;x<=W;x+=4){const y=by+bh/2+Math.sign(Math.sin(x*.02+T*3*P.s+(w?Math.PI:0)))*(bh*.28)*(w?-1:1);x?ctx.lineTo(x,y):ctx.moveTo(x,y);}ctx.stroke();}
ctx.globalAlpha=.7*I;ctx.fillStyle=c.a;ctx.font="10px monospace";ctx.fillText("CAN-H",10,by-6);ctx.fillStyle=c.b;ctx.fillText("CAN-L",60,by-6);ctx.globalAlpha=1;}}
function init(){cv=document.getElementById("ecmCanvas");if(!cv||!cv.getContext)return;ctx=cv.getContext("2d");if(!ctx)return;resize();
addEventListener("resize",()=>{clearTimeout(init._r);init._r=setTimeout(resize,150);});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)last=performance.now();});
if(matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){run=false;const b=document.getElementById("ecmPause");if(b)b.textContent="▶";}
const bind=(id,f)=>{const e=document.getElementById(id);if(e)e.addEventListener("input",f);};
bind("ecmIntensity",e=>P.i=e.target.value/100);bind("ecmSpeed",e=>P.s=e.target.value/100);bind("ecmPulses",e=>P.p=+e.target.value);
bind("ecmGlow",e=>P.glow=e.target.checked);bind("ecmGrid",e=>P.grid=e.target.checked);bind("ecmWave",e=>P.wave=e.target.checked);bind("ecmHex",e=>P.hex=e.target.checked);bind("ecmPalette",e=>P.pal=e.target.value);
const pb=document.getElementById("ecmPause");if(pb)pb.onclick=()=>{run=!run;pb.textContent=run?"⏸":"▶";if(run)last=performance.now();};
const rb=document.getElementById("ecmRandom");if(rb)rb.onclick=()=>{seed=(Math.random()*4294967296)>>>0;build();};
const rs=document.getElementById("ecmReset");if(rs)rs.onclick=()=>{P.i=.62;P.s=.8;P.p=34;P.glow=P.grid=P.wave=P.hex=true;P.pal="cyan";const set=(id,v)=>{const e=document.getElementById(id);if(e){if(e.type==="checkbox")e.checked=v;else e.value=v;}};set("ecmIntensity",62);set("ecmSpeed",80);set("ecmPulses",34);set("ecmGlow",true);set("ecmGrid",true);set("ecmWave",true);set("ecmHex",true);set("ecmPalette","cyan");seed=1;build();};
const ex=document.getElementById("ecmExport");if(ex)ex.onclick=()=>{try{dl("mondiag_ecm_"+Date.now()+".png","",null);const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="mondiag_ecm_"+Date.now()+".png";a.click();toast("✅ Fond ECM exporté");}catch(e){toast("❌ Export impossible");}};
if(!raf)raf=requestAnimationFrame(draw);}
return{init};})();

/* ---------- SEGMENTS & GARDE-FOUS ---------- */
const SEG={C:"Citadine",B:"Berline",K:"Compacte",S:"SUV",U:"SUV urbain",X:"SUV coupé",7:"SUV 7 places",L:"Ludospace",M:"Monospace",V:"Utilitaire",T:"Tout-terrain",P:"Pick-up",R:"Roadster",G:"Grand tourisme",H:"Hypercar",Q:"Sans permis",W:"Camion",Y:"Break",Z:"Sportive"};
function segLabel(c){const e=/e$/.test(c),h=/h$/.test(c),p=/p$/.test(c);return (SEG[c.replace(/[ehp]$/,"")]||"Véhicule")+(e?" électrique":p?" hybride rechargeable":h?" hybride":"");}
const SEG_HP={C:[55,200],K:[90,360],B:[100,520],S:[100,420],U:[80,310],X:[100,460],7:[110,420],L:[70,190],M:[85,260],V:[65,215],T:[85,420],P:[95,320],R:[110,520],G:[280,850],H:[380,1700],Q:[4,22],W:[95,560],Y:[85,540],Z:[140,900]};
const SEG_EV={C:[45,210],K:[90,360],B:[110,1100],S:[110,560],U:[80,320],X:[110,600],7:[130,560],L:[70,180],M:[90,400],V:[65,215],T:[110,900],P:[130,900],R:[180,900],G:[300,1100],H:[500,2100],Q:[4,22],W:[100,600],Y:[100,600],Z:[200,1400]};
const BRAND_MAX={dacia:170,ligier:22,aixam:22,chatenet:22,microcar:22,bellier:22,lada:200,uaz:150,gaz:170,oltcit:120,aro:150,ravon:150,uz_daewoo:150,daewoo:160,anadol:120,saipa:160,ikco:180,perodua:160,proton:200,maruti:180,ashok:200,wallys:150,tac:180,agrale:200,troller:220,gruau:120,heuliez:120,bollore:120,secma:180,pgo:200,mitsuoka:150,daihatsu:130,suzuki:200,tata:220,mahindra:320};
const BRAND_MIN_H={bugatti:900,ferrari:480,lamborghini:550,mclaren:500,pagani:600,koenigsegg:900,rimac:1000,pininfarina:1000,ssc:1200,hennessey:600,czinger:900,aspark:1000,gordon_murray:600};
const RATIO={Essence:[.85,2.4],Diesel:[1.5,3.4],Hybride:[.75,1.9],"Hybride rechargeable":[.85,2.2],Électrique:[.9,3.2],GPL:[.85,2.4]};
function hpRange(bid,seg,fuel){const base=seg.replace(/[ehp]$/,"");let r=((fuel==="Électrique"?SEG_EV:SEG_HP)[base]||[60,400]).slice();if(BRAND_MAX[bid]!=null)r[1]=Math.min(r[1],BRAND_MAX[bid]);if(BRAND_MIN_H[bid]!=null&&base==="H")r[0]=Math.max(r[0],BRAND_MIN_H[bid]);return r;}
function ccOk(name,cc,fuel){if(fuel==="Électrique")return cc===0;const m=String(name).match(/^(\d\.\d)/);if(!m)return cc>0;return Math.abs(cc-parseFloat(m[1])*1000)<=140;}
function ratioOk(f,ch,nm){const r=RATIO[f]||[.7,3.4],v=nm/Math.max(1,ch);return v>=r[0]&&v<=r[1];}

/* ---------- CATALOGUE 180 MARQUES ---------- */
const SEED=[
"peugeot|Peugeot|France|Stellantis|FR|108:2014:2021:C;208:2012:2026:C;2008:2013:2026:U;308:2013:2026:K;3008:2016:2026:S;5008:2017:2026:7;508:2018:2026:B;Rifter:2018:2026:L;Partner:2008:2026:V;Traveller:2016:2026:M;e-208:2019:2026:Ce;e-2008:2019:2026:Ue;e-308:2022:2027:Ke;e-3008:2024:2027:Se;407:2006:2011:B;607:2006:2010:B;RCZ:2010:2015:Z;1007:2006:2009:M",
"citroen|Citroën|France|Stellantis|FR|C1:2014:2021:C;C3:2016:2026:C;C3 Aircross:2017:2026:U;C4:2020:2026:K;C4 X:2022:2026:B;C5 Aircross:2018:2026:S;C5 X:2021:2026:B;Berlingo:2008:2026:L;SpaceTourer:2016:2026:M;ë-C4:2020:2026:Ke;ë-C4 X:2022:2026:Be;ë-Berlingo:2021:2026:Le;Ami:2020:2026:Qe;C4 Cactus:2014:2020:K;C-Elysée:2012:2020:B;DS3:2010:2019:C",
"renault|Renault|France|Renault|FR|Twingo:2014:2024:C;Clio:2019:2026:C;Captur:2019:2026:U;Megane:2015:2022:K;Megane E-Tech:2022:2026:Ke;Scenic:2016:2022:M;Scenic E-Tech:2024:2027:Se;Kadjar:2015:2022:S;Austral:2022:2026:S;Arkana:2021:2026:X;Rafale:2024:2027:X;Espace:2023:2026:7;Zoe:2012:2024:Ce;Twingo Electric:2020:2024:Ce;5 E-Tech:2024:2027:Ce;4 E-Tech:2025:2027:Ue;Kangoo:2021:2026:V;Master:2019:2026:V;Trafic:2014:2026:V;Talisman:2015:2022:B;Koleos:2016:2022:S",
"ds|DS Automobiles|France|Stellantis|FR|DS 3:2015:2019:C;DS 3 Crossback:2018:2026:U;DS 4:2021:2026:K;DS 5:2015:2018:B;DS 7:2022:2026:S;DS 9:2020:2026:B;DS N8:2025:2027:Be",
"alpine|Alpine|France|Renault|FR|A110:2017:2026:Z;A290:2024:2027:Ce;A390:2025:2027:Xe",
"bugatti|Bugatti|France|VAG|FR|Veyron:2006:2015:H;Chiron:2016:2024:H;Tourbillon:2024:2027:Hh",
"pgo|PGO|France|Indépendant|FR|Cévennes:2010:2020:R;Hemera:2010:2020:Z","secma|Secma|France|Indépendant|FR|F16:2006:2024:R;Fun:2006:2020:T",
"venturi|Venturi|Monaco|Indépendant|FR|Fetish:2007:2015:Ze;Atlantique:2015:2020:Z",
"ligier|Ligier|France|Indépendant|FR|JS50:2014:2026:Q;JS60:2018:2026:Q;Pulse 3:2020:2026:Q",
"aixam|Aixam|France|Indépendant|FR|City:2013:2026:Q;Crossover:2018:2026:Q;Coupé:2016:2026:Q;e-City:2020:2026:Qe",
"chatenet|Chatenet|France|Indépendant|FR|CH30:2010:2022:Q;CH40:2015:2026:Q;CH46:2019:2026:Q",
"microcar|Microcar|France|Indépendant|FR|M.Go:2016:2026:Q;Dué:2018:2026:Q;M.Cargo:2015:2026:V",
"bellier|Bellier|France|Indépendant|FR|Jade:2012:2024:Q;Opale:2015:2024:Q",
"gruau|Gruau|France|Indépendant|FR|Microbus:2015:2026:Ve;Electron:2018:2026:Ve",
"auverland|Auverland|France|Indépendant|FR|A3:2006:2018:T;A4:2006:2015:T","delage|Delage|France|Indépendant|FR|D12:2023:2027:Hh",
"heuliez|Heuliez|France|Indépendant|FR|Friendly:2008:2013:Ce;WX:2010:2015:W",
"bollore|Bolloré|France|Indépendant|FR|Bluecar:2011:2020:Ce;Bluesummer:2015:2023:Ce;Bluebus:2016:2026:We",
"hopium|Hopium|France|Indépendant|FR|Machina:2025:2027:Bh","namx|NamX|France|Indépendant|FR|HUV:2025:2027:Sh",
"volkswagen|Volkswagen|Allemagne|VAG|DE|Up!:2011:2023:C;Polo:2017:2026:C;Golf:2019:2026:K;Golf Variant:2019:2026:Y;Passat:2023:2026:B;Arteon:2017:2023:B;T-Roc:2017:2026:U;Taigo:2021:2026:X;T-Cross:2018:2026:U;Tiguan:2023:2026:S;Touareg:2018:2026:S;Touran:2015:2026:M;Multivan:2021:2026:M;Caddy:2020:2026:L;Transporter:2019:2026:V;ID.3:2020:2026:Ke;ID.4:2021:2026:Se;ID.5:2021:2026:Xe;ID.7:2024:2026:Be;ID.Buzz:2022:2026:Me;Scirocco:2008:2017:Z;Sharan:2010:2022:M",
"audi|Audi|Allemagne|VAG|DE|A1:2018:2026:C;A3:2020:2026:K;A4:2024:2026:B;A5:2024:2026:B;A6:2018:2026:B;A7:2018:2026:B;A8:2017:2026:B;Q2:2016:2026:U;Q3:2018:2026:S;Q4 e-tron:2021:2026:Se;Q5:2024:2026:S;Q6 e-tron:2024:2026:Se;Q7:2019:2026:S;Q8:2018:2026:X;Q8 e-tron:2022:2026:Se;e-tron GT:2021:2026:Be;TT:2014:2023:Z;R8:2015:2023:H",
"bmw|BMW|Allemagne|BMW|DE|Série 1:2019:2026:K;Série 2:2021:2026:Z;Série 2 Active Tourer:2021:2026:M;Série 3:2019:2026:B;Série 4:2020:2026:Z;Série 5:2023:2026:B;Série 7:2022:2026:B;Série 8:2018:2026:G;X1:2022:2026:U;X2:2024:2026:X;X3:2024:2026:S;X4:2018:2026:X;X5:2023:2026:S;X6:2023:2026:X;X7:2022:2026:S;XM:2022:2026:Sh;iX1:2022:2026:Ue;iX3:2021:2026:Se;i4:2021:2026:Be;i5:2023:2026:Be;i7:2022:2026:Be;iX:2021:2026:Se;Z4:2019:2026:R;i3:2013:2022:Ce;Série 1 E87:2006:2013:K;Série 3 E90:2006:2013:B;X3 E83:2006:2010:S",
"mercedes|Mercedes-Benz|Allemagne|Mercedes|DE|Classe A:2018:2026:K;Classe B:2019:2026:M;Classe C:2021:2026:B;Classe E:2023:2026:B;Classe S:2020:2026:B;CLA:2019:2026:B;CLS:2018:2023:B;GLA:2020:2026:U;GLB:2019:2026:S;GLC:2022:2026:S;GLE:2019:2026:S;GLS:2019:2026:S;Classe G:2018:2026:T;EQA:2021:2026:Ue;EQB:2021:2026:Se;EQC:2019:2023:Se;EQE:2022:2026:Be;EQE SUV:2023:2026:Se;EQS:2021:2026:Be;EQS SUV:2022:2026:Se;AMG GT:2022:2026:Z;Classe V:2019:2026:M;Sprinter:2018:2026:V;Vito:2014:2026:V;Classe C W204:2007:2014:B;Classe E W212:2009:2016:B",
"porsche|Porsche|Allemagne|VAG|DE|911:2019:2026:Z;718 Cayman:2016:2026:Z;718 Boxster:2016:2026:R;Taycan:2019:2026:Be;Macan:2024:2026:S;Macan Electric:2024:2026:Se;Cayenne:2023:2026:S;Panamera:2023:2026:B",
"opel|Opel|Allemagne|Stellantis|DE|Corsa:2019:2026:C;Astra:2021:2026:K;Astra Sports Tourer:2021:2026:Y;Mokka:2020:2026:U;Crossland:2017:2026:U;Grandland:2017:2026:S;Insignia:2017:2022:B;Combo Life:2018:2026:L;Zafira Life:2019:2026:M;Corsa-e:2019:2026:Ce;Mokka-e:2020:2026:Ue;Astra Electric:2023:2026:Ke;Frontera:2024:2026:S;Adam:2013:2019:C;Karl:2015:2019:C",
"smart|Smart|Allemagne|Mercedes-Geely|DE|Fortwo:2014:2024:C;Forfour:2014:2021:C;#1:2022:2026:Ue;#3:2023:2026:Xe;#5:2024:2027:Se",
"maybach|Maybach|Allemagne|Mercedes|DE|S 580:2021:2026:B;S 680:2021:2026:B;GLS 600:2020:2026:S;EQS 680 SUV:2023:2026:Se",
"alpina|Alpina|Allemagne|BMW|DE|B3:2020:2026:B;B4:2021:2026:Z;B5:2020:2026:B;XB7:2020:2026:S;XD3:2018:2026:S;D3 S:2020:2026:B",
"brabus|Brabus|Allemagne|Indépendant|DE|700:2018:2026:B;800:2021:2026:B;900 Rocket:2022:2026:B",
"ruf|Ruf|Allemagne|Indépendant|DE|CTR:2017:2026:H;RGT:2018:2026:Z;SCR:2018:2026:Z",
"wiesmann|Wiesmann|Allemagne|Indépendant|DE|MF4:2006:2014:R;Project Thunderball:2023:2027:Re",
"borgward|Borgward|Allemagne|Indépendant|DE|BX7:2016:2022:S;BX5:2017:2022:S;BX6:2018:2022:X",
"fiat|Fiat|Italie|Stellantis|IT|500:2015:2026:C;Panda:2011:2026:C;Tipo:2015:2026:K;500X:2014:2023:U;500L:2012:2022:M;500e:2020:2026:Ce;600e:2023:2026:Ue;Topolino:2023:2026:Qe;Ducato:2014:2026:V;Doblo:2010:2026:L;Punto:2006:2018:C;Grande Panda:2024:2027:C",
"alfa_romeo|Alfa Romeo|Italie|Stellantis|IT|Giulia:2016:2026:B;Stelvio:2017:2026:S;Tonale:2022:2026:S;Junior:2024:2026:U;Giulietta:2010:2020:K;MiTo:2008:2018:C;4C:2013:2020:Z",
"lancia|Lancia|Italie|Stellantis|IT|Ypsilon:2011:2026:C;Ypsilon EV:2024:2026:Ce;Delta:2008:2014:K;Gamma:2025:2027:B",
"ferrari|Ferrari|Italie|Ferrari|IT|Roma:2020:2026:G;296 GTB:2022:2026:Hh;SF90:2019:2026:Hh;Purosangue:2022:2026:S;12Cilindri:2024:2027:G;Portofino:2017:2023:R;F8 Tributo:2019:2023:H;812:2017:2024:G",
"lamborghini|Lamborghini|Italie|VAG|IT|Huracán:2014:2024:H;Revuelto:2023:2027:Hh;Urus:2018:2026:S;Temerario:2024:2027:Hh;Aventador:2011:2022:H",
"maserati|Maserati|Italie|Stellantis|IT|Ghibli:2013:2023:B;Levante:2016:2026:S;Grecale:2022:2026:S;MC20:2021:2026:H;GranTurismo:2023:2026:G;GranCabrio:2024:2026:R;Quattroporte:2013:2026:B",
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
"caterham|Caterham|Royaume-Uni|Indépendant|UK|Seven:2006:2026:R;Project V:2025:2027:Ze",
"tvr|TVR|Royaume-Uni|Indépendant|UK|Sagaris:2006:2010:Z;Griffith:2023:2027:Z",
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
"gaz|GAZ|Russie|Indépendant|EST|Gazelle:2010:2026:V;Sobol:2010:2026:V;Valdai:2006:2015:W",
"uaz|UAZ|Russie|Indépendant|EST|Patriot:2006:2026:T;Hunter:2006:2026:T;Pickup:2008:2026:P",
"moskvitch|Moskvitch|Russie|Indépendant|EST|3:2022:2026:B;3e:2023:2026:Be;6:2024:2026:S;8:2024:2026:S",
"aurus|Aurus|Russie|Indépendant|EST|Senat:2018:2026:B;Komendant:2022:2026:S",
"ravon|Ravon|Ouzbékistan|GM|EST|R2:2016:2022:C;R4:2017:2022:B;Nexia R3:2016:2022:B",
"uz_daewoo|Uz-Daewoo|Ouzbékistan|GM|EST|Matiz:2006:2015:C;Nexia:2006:2016:B;Spark:2010:2018:C",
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
"byd|BYD|Chine|BYD|CN|Dolphin:2022:2026:Ce;Atto 2:2024:2026:Ue;Atto 3:2022:2026:Se;Seal:2023:2026:Be;Seal U:2023:2026:Se;Seal 06:2024:2026:Be;Sealion 7:2024:2026:Se;Han:2021:2026:Be;Tang:2021:2026:Se",
"nio|NIO|Chine|NIO|CN|ET5:2022:2026:Be;ET7:2022:2026:Be;ET9:2025:2027:Be;EL6:2023:2026:Se;EL7:2023:2026:Se;EL8:2024:2026:Se;ES8:2023:2026:Se",
"xpeng|XPeng|Chine|XPeng|CN|G3:2018:2023:Se;P5:2021:2024:Be;P7:2020:2026:Be;Mona M03:2024:2026:Be;G6:2023:2026:Se;G9:2022:2026:Se;X9:2023:2026:Me",
"li_auto|Li Auto|Chine|Li Auto|CN|L6:2024:2026:S;L7:2023:2026:S;L8:2022:2026:S;L9:2022:2026:S;MEGA:2024:2026:Me",
"geely|Geely|Chine|Geely|CN|Coolray:2019:2026:U;Atlas:2022:2026:S;Emgrand:2022:2026:B;Geometry C:2022:2026:Se;Starray:2024:2026:S",
"lynk_co|Lynk & Co|Chine|Geely|CN|01:2017:2026:S;02:2019:2026:X;03:2018:2026:B;05:2021:2026:7;08:2023:2026:S;09:2021:2026:S",
"zeekr|Zeekr|Chine|Geely|CN|001:2021:2026:Ye;007:2024:2026:Be;009:2022:2026:Me;X:2023:2026:Ue;7X:2024:2026:Se",
"chery|Chery|Chine|Chery|CN|Tiggo 4:2019:2026:U;Tiggo 7:2020:2026:S;Tiggo 8:2020:2026:7;Tiggo 9:2023:2026:S;Arrizo 8:2022:2026:B",
"jetour|Jetour|Chine|Chery|CN|X70:2018:2026:S;X90:2019:2026:7;Dashing:2022:2026:S;T2:2023:2026:T",
"exeed|Exeed|Chine|Chery|CN|LX:2019:2026:S;TXL:2019:2026:S;RX:2023:2026:S;VX:2023:2026:S",
"omoda|Omoda|Chine|Chery|CN|5:2022:2026:S;E5:2024:2026:Se;9:2024:2026:Se;7:2025:2027:S",
"great_wall|Great Wall|Chine|GWM|CN|Wingle:2006:2020:P;Poer:2020:2026:P",
"haval|Haval|Chine|GWM|CN|Jolion:2021:2026:U;H6:2020:2026:S;Dargo:2022:2026:T;H9:2015:2026:7",
"wey|Wey|Chine|GWM|CN|Coffee 01:2022:2026:S;Coffee 02:2022:2026:X;Lanshan:2023:2026:7;Gaoshan:2023:2026:M",
"tank|Tank|Chine|GWM|CN|300:2020:2026:T;400:2023:2026:T;500:2022:2026:T;700:2024:2026:T",
"ora|Ora|Chine|GWM|CN|Good Cat:2020:2026:Ce;03:2022:2026:Ce;07:2023:2026:Be",
"saic|SAIC|Chine|SAIC|CN|iMAX8:2021:2026:M;R7:2022:2026:Se","roewe|Roewe|Chine|SAIC|CN|i5:2018:2026:B;i6:2017:2026:B;RX5:2016:2026:S;Marvel X:2018:2022:Se",
"maxus|Maxus|Chine|SAIC|CN|Euniq 5:2020:2026:Me;Mifa 9:2022:2026:Me;T90:2021:2026:P;Deliver 9:2020:2026:V",
"faw|FAW|Chine|FAW|CN|Bestune T77:2019:2026:S;Bestune T90:2023:2026:S;Bestune B70:2020:2026:B",
"hongqi|Hongqi|Chine|FAW|CN|HS5:2019:2026:S;H9:2020:2026:B;E-HS9:2021:2026:Se;EH7:2024:2026:Be;EHS7:2024:2026:Se",
"dongfeng|Dongfeng|Chine|Dongfeng|CN|Aeolus Yixuan:2019:2026:B;Forthing T5:2018:2026:S;Rich 6:2019:2026:P;M-Hero 1:2023:2026:Te",
"voyah|Voyah|Chine|Dongfeng|CN|Free:2021:2026:S;Dream:2022:2026:M;Passion:2023:2026:Be;Courage:2024:2026:Se",
"gac|GAC|Chine|GAC|CN|Aion S:2019:2026:Be;Aion Y:2021:2026:Se;Trumpchi GS3:2019:2026:U;Trumpchi GS8:2021:2026:S",
"aion|Aion|Chine|GAC|CN|S Plus:2021:2026:Be;V Plus:2021:2026:Se;Hyper GT:2023:2026:Be;UT:2024:2026:Ce",
"jac|JAC|Chine|JAC|CN|Sehol E10X:2021:2026:Ce;JS4:2021:2026:S;Refine M4:2017:2026:M;T8:2019:2026:P",
"neta|Neta|Chine|Hozon|CN|U:2019:2024:Se;V:2020:2026:Ue;S:2022:2026:Be;GT:2023:2026:Ze",
"leapmotor|Leapmotor|Chine|Leapmotor|CN|T03:2021:2026:Ce;C01:2022:2026:Be;C10:2024:2026:Se;C11:2021:2026:Se;B10:2025:2027:Se",
"avatr|Avatr|Chine|Changan-CATL|CN|11:2022:2026:Se;12:2023:2026:Be;07:2024:2026:Se;06:2025:2027:Se",
"xiaomi|Xiaomi|Chine|Xiaomi|CN|SU7:2024:2027:Be;YU7:2025:2027:Se",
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
"ford|Ford|États-Unis|Ford|AM|Fiesta:2017:2023:C;Focus:2018:2025:K;Mondeo:2014:2022:B;Puma:2019:2026:U;Kuga:2019:2026:S;Explorer:2020:2026:S;Edge:2016:2023:S;EcoSport:2013:2022:U;Galaxy:2006:2023:M;S-Max:2006:2023:M;Tourneo Connect:2013:2026:L;Tourneo Custom:2023:2026:M;Transit:2019:2026:V;Ranger:2022:2026:P;Mustang:2023:2026:Z;Mustang Mach-E:2021:2026:Se;F-150 Lightning:2022:2026:Pe;Bronco:2021:2026:T",
"chevrolet|Chevrolet|États-Unis|GM|AM|Spark:2010:2022:C;Cruze:2009:2019:K;Malibu:2016:2024:B;Camaro:2016:2024:Z;Corvette:2020:2026:H;Equinox:2024:2026:S;Blazer:2019:2026:S;Traverse:2024:2026:7;Tahoe:2021:2026:S;Silverado:2022:2026:P;Bolt EV:2017:2023:Ce;Bolt EUV:2022:2023:Ue;Equinox EV:2024:2026:Se;Blazer EV:2024:2026:Se",
"gmc|GMC|États-Unis|GM|AM|Terrain:2025:2026:S;Acadia:2024:2026:7;Yukon:2021:2026:S;Sierra:2022:2026:P;Canyon:2023:2026:P;Hummer EV:2022:2026:Pe",
"cadillac|Cadillac|États-Unis|GM|AM|CT4:2020:2026:B;CT5:2020:2026:B;XT4:2019:2026:S;XT5:2024:2026:S;XT6:2020:2026:S;Escalade:2021:2026:S;Lyriq:2022:2026:Se;Optiq:2024:2026:Se;Celestiq:2024:2026:Be",
"buick|Buick|États-Unis|GM|AM|Encore:2024:2026:U;Envista:2024:2026:X;Envision:2021:2026:S;Enclave:2025:2026:S",
"lincoln|Lincoln|États-Unis|Ford|AM|Corsair:2019:2026:S;Nautilus:2024:2026:S;Aviator:2019:2026:S;Navigator:2017:2026:S",
"chrysler|Chrysler|États-Unis|Stellantis|AM|300:2011:2023:B;Pacifica:2016:2026:M;Voyager:2020:2026:M",
"dodge|Dodge|États-Unis|Stellantis|AM|Challenger:2008:2023:Z;Charger:2024:2026:Be;Durango:2024:2026:S;Hornet:2023:2026:U",
"jeep|Jeep|États-Unis|Stellantis|AM|Renegade:2014:2026:U;Compass:2017:2026:S;Cherokee:2013:2023:S;Grand Cherokee:2021:2026:S;Wrangler:2017:2026:T;Gladiator:2019:2026:P;Avenger:2022:2026:U;Wagoneer S:2024:2026:Se;Recon:2025:2027:Se",
"ram|RAM|États-Unis|Stellantis|AM|1500:2019:2026:P;2500:2019:2026:P;3500:2019:2026:P;ProMaster:2013:2026:V;1500 REV:2025:2027:Pe",
"tesla|Tesla|États-Unis|Tesla|AM|Model 3:2017:2026:Be;Model Y:2020:2026:Se;Model S:2012:2026:Be;Model X:2015:2026:Se;Cybertruck:2023:2026:Pe;Semi:2023:2026:We;Roadster:2025:2027:Re",
"rivian|Rivian|États-Unis|Rivian|AM|R1T:2021:2026:Pe;R1S:2022:2026:Se;R2:2026:2027:Se;R3:2026:2027:Ue",
"lucid|Lucid|États-Unis|Lucid|AM|Air:2021:2026:Be;Gravity:2024:2026:Se",
"fisker|Fisker|États-Unis|Indépendant|AM|Karma:2011:2016:Bh;Ocean:2023:2024:Se",
"karma|Karma|États-Unis|Indépendant|AM|Revero:2016:2024:Bh;GS-6:2020:2024:Bh;GSe-6:2021:2024:Be",
"canoo|Canoo|États-Unis|Indépendant|AM|Lifestyle Vehicle:2023:2025:Me;Pickup:2023:2025:Pe",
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

/* ---------- POWERBOOK ---------- */
const PB_RAW=[
"peugeot>208|999/68/95/E/12/19/EB0,1199/82/118/E/12/20/EB2,1199/110/205/E/14/20/EB2ADTD,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/23/DV5RC,1560/75/230/D/15/18/DV6F",
"peugeot>2008|1199/100/205/E/19/26/EB2ADTS,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/23/DV5RUC",
"peugeot>308|1199/110/205/E/13/21/EB2ADTD,1199/130/230/E/13/26/EB2ADTX,1598/156/240/E/13/15/EP6CDT,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/13/20/DW10FC",
"peugeot>3008|1199/130/230/E/16/26/EB2ADTX,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/16/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/300/520/P/19/23/EP6PSE4",
"peugeot>5008|1199/130/230/E/17/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/17/23/DW10FC",
"peugeot>508|1598/180/250/E/18/26/EP6FADTX,1598/225/300/E/18/23/EP6FADTXD,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/18/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/360/520/P/20/26/EP6PSE",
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
"volkswagen>Passat|1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA,1395/272/400/P/23/26/DGEA",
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
"smart>#1|0/272/343/B/22/26/EV272,0/428/543/B/22/26/EV428","smart>Fortwo|0/82/160/B/17/24/EV82","abarth>595|1368/145/206/E/16/23/TJet,1368/165/230/E/16/23/TJet,1368/180/250/E/16/23/TJet",
"abarth>500e|0/155/235/B/23/26/EV155","lancia>Ypsilon EV|0/156/260/B/24/26/EV156","drako>GTE|0/1200/1900/B/21/25/EV1200",
"rivian>R1T|0/835/1231/B/21/26/EV835","rivian>R1S|0/835/1231/B/22/26/EV835","lucid>Air|0/480/650/B/21/26/EV480,0/819/1200/B/21/26/EV819,0/1234/1939/B/22/26/EV1234",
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

/* ---------- FAMILLES DÉRIVÉES ---------- */
const FAMS={EB2:[["1.2 PureTech 82","EB2",1199,82,118,"Essence"],["1.2 PureTech 110","EB2ADTD",1199,110,205,"Essence"],["1.2 PureTech 130","EB2ADTX",1199,130,230,"Essence"]],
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
const FLAB=[[/^EB/,"PureTech"],[/^EP6/,"THP"],[/^DV/,"BlueHDi"],[/^DW/,"BlueHDi"],[/^CHZ|^CHY|^CJZ|^CZC|^DPC/,"TSI"],[/^CZP|^DKZ|^DNN|^DJH|^DNF|^CZPC/,"TSI"],[/^DSR|^DSU|^DDY|^DTU/,"TDI"],[/^H4D/,"TCe"],[/^H5H/,"TCe"],[/^K9K/,"dCi"],[/^M9R/,"dCi"],[/^SFJ/,"EcoBoost"],[/^BCA|^YMA/,"EcoBlue"],[/^B38|^B48|^B58/,"TwinPower"],[/^B47|^N47/,"diesel"],[/^M25|^M26|^M28/,"essence"],[/^OM6/,"diesel"],[/^2NR|^2ZR|^M15A|^M20A|^A25A|^LFB|^LEB|^H4M|^HR1/,"Hybrid"],[/^G4F|^G4L|^G3L/,"T-GDi"],[/^D4F/,"CRDi"],[/^EV|^APP/,"Électrique"]];
function famLabel(c){for(const[r,l]of FLAB)if(r.test(c))return l;return "moteur";}
function engLabel(cc,ch,f,c){return f==="Électrique"?"Électrique "+ch+" ch":(cc/1000).toFixed(1)+" "+famLabel(c)+" "+ch;}

/* ============ MÉGA-BASE PANNES CIBLÉES ============
   format: id|nom|sévérité|fréquence|km0|km1|marques|modèles|codes|carburants|ch0|ch1|an0|an1|symptômes|causes|solutions|coût0|coût1|DTC|domaine
   champs vides = pas de restriction ; codes = préfixes ; * = tous */
const FAULT_RAW=[
/* --- STELLANTIS --- */
"M01|Courroie humide PureTech — désintégration|CRITIQUE|Très fréquent|40000|120000|peugeot,citroen,ds,opel,vauxhall||EB2|Essence|60|140|2012|2026|Voyant pression huile,Claquement moteur,Perte puissance,Fumée bleue,Débris dans huile|Courroie désintégrée,Crépine colmatée,Huile non conforme,Intervalle dépassé|Kit distribution URGENT,Nettoyage circuit huile,Pompe à huile + crépine,Huile 0W30 C2|800|4000|P0016,P0520,P0522|moteur",
"M02|Bougies défectueuses TSB Stellantis 21.07.2026|Élevée|Fréquent|0|60000|peugeot,citroen,ds,opel,fiat,alfa_romeo,jeep,abarth,lancia||EB2,GSE,TJet|Essence|60|180|2017|2026|Voyant moteur,Ratés allumage,À-coups,Surconsommation|Écartement électrode incorrect usine|Remplacement GRATUIT 4 bougies TSB,Bougies NGK/Bosch spécifiques|0|200|P0300,P0301,P0302,P0303,P0304|moteur",
"M03|PureTech 110/130 — wastegate turbo grippée|Élevée|Fréquent|50000|150000|peugeot,citroen,ds,opel|208,2008,308,3008,C3,C4,C5 Aircross,DS 3 Crossback,DS 4,DS 7,Corsa,Mokka,Grandland|EB2ADTD,EB2ADTX,EB2ADTS|Essence|100|135|2014|2026|Perte puissance,Mode dégradé,Sifflement turbo|Wastegate grippée,Actionneur turbo HS,Tringlerie encrassée|Nettoyage/remplacement wastegate,Contrôle actionneur,Test dépression|450|1600|P0299,P2563,P0234|moteur",
"M04|PureTech — encrassement calamine soupapes admission|Élevée|Fréquent|60000|160000|peugeot,citroen,ds,opel||EB2|Essence|80|135|2012|2026|Ralenti instable,Ratés à froid,Perte puissance,À-coups|Injection directe,Calamine sur soupapes,Usage urbain|Décalaminage hydrogène,Nettoyage admission manuel,Additif carburant curatif|250|800|P0300,P0171|moteur",
"M05|THP 156/165 — chaîne distribution allongée|CRITIQUE|Très fréquent|60000|160000|peugeot,citroen,ds,mini|308,508,RCZ,C4,DS3,DS 5,Mini 3 portes,Clubman|EP6|Essence|150|200|2006|2016|Bruit chaîne à froid,Calage,Ratés,Voyant moteur|Allongement chaîne,Tendeur hydraulique HS,Guides usés|Kit chaîne complet,Tendeur + guides,Contrôle déphaseurs|1200|3000|P0016,P0017,P0011|moteur",
"M06|THP — consommation huile segments|Élevée|Fréquent|60000|180000|peugeot,citroen,ds,mini||EP6|Essence|150|200|2006|2018|Baisse niveau huile,Fumée bleue,Bougies encrassées|Segments usés,Joints queues soupape,Déshuileur HS|Test compression,Remplacement segments,Déshuileur neuf|1200|4000|P0301,P0302|moteur",
"M07|THP — pompe haute pression défaillante|Élevée|Moyen|70000|170000|peugeot,citroen,ds,mini||EP6|Essence|150|200|2007|2018|Démarrage long,Perte puissance,Calage à chaud|Pompe HP usée,Poussoir came usé|Remplacement pompe HP,Contrôle poussoir,Vidange|600|1500|P0087,P0088|moteur",
"M08|BlueHDi — pompe AdBlue cristallisée|Élevée|Très fréquent|40000|150000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Voyant AdBlue,Compte à rebours démarrage,Mode dégradé|Pompe cristallisée,Injecteur urée bouché,Capteur NOx HS|Pompe AdBlue neuve,Injecteur urée,Capteur NOx,Réinitialisation|400|1500|P2458,P249C,P20EE|emission",
"M09|BlueHDi 130 — FAP colmaté usage urbain|Élevée|Fréquent|60000|180000|peugeot,citroen,ds,opel|308,3008,5008,C4,C5 Aircross,DS 4,DS 7,Astra,Grandland|DV5RUC|Diesel|120|140|2017|2026|Voyant FAP,Mode dégradé,Régénération impossible|Trajets courts,Capteur pression HS,Additif Eolys épuisé|Régénération forcée,Nettoyage FAP,Recharge additif,Capteur neuf|250|2200|P2463,P2002,P244B|emission",
"M10|BlueHDi — vanne EGR encrassée|Élevée|Fréquent|50000|170000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Perte puissance,Fumée noire,Ralenti instable|Suies EGR,Actionneur grippé,Refroidisseur encrassé|Nettoyage EGR,Remplacement vanne,Adaptation calculateur|250|800|P0401,P0402,P0403|emission",
"M11|BlueHDi — injecteurs fuite retour|Élevée|Moyen|90000|200000|peugeot,citroen,ds,opel||DV5,DW10|Diesel|100|190|2014|2026|Démarrage difficile,Claquement,Fumée noire|Injecteur usé,Fuite retour excessive|Test retour,Remplacement injecteurs,Codage IMA|500|2200|P0201,P0202,P0203,P0204|moteur",
"M12|EAT8 — à-coups à froid et mécatronique|Élevée|Fréquent|40000|160000|peugeot,citroen,ds,opel|308,3008,5008,508,C5 Aircross,DS 4,DS 7,Astra,Grandland|EB2ADTX,EP6FADTX,DV5RUC,DW10FC|Essence,Diesel,Hybride rechargeable|120|230|2017|2026|À-coups à froid,Vibrations,Passages brutaux,Mode dégradé boîte|Huile ATF usée,Mécatronique HS,Logiciel TCM obsolète|Mise à jour TCM,Vidange ATF AW-1,Mécatronique neuve|250|3800|P1735,P0700,P0715|transmission",
"M13|EAT6 — convertisseur / patinage|Élevée|Moyen|70000|180000|peugeot,citroen,ds,opel|308,3008,508,C4 Picasso,DS 5|EP6,DV6|Essence,Diesel|110|180|2013|2020|Patinage,À-coups,Surchauffe boîte|Convertisseur usé,Huile dégradée|Vidange EAT6,Remplacement convertisseur|600|2800|P0730,P0741|transmission",
"M14|Hybride rechargeable 225/300 — onduleur HV|CRITIQUE|Moyen|30000|150000|peugeot,citroen,ds,opel|3008,508,5008,C5 Aircross,DS 4,DS 7,Grandland|EP6FADTXD,EP6PSE|Hybride rechargeable|180|370|2019|2026|Voyant hybride,Perte assistance électrique,Mode thermique seul|Onduleur HV HS,Batterie déséquilibrée,Refroidissement HV|Diagnostic HV,Onduleur neuf,Équilibrage cellules|1500|5000|P0A08,P0A1F|batterie",
"M15|e-208/e-2008 — chargeur embarqué OBC|Élevée|Moyen|20000|140000|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV136,EV156|Électrique|130|160|2019|2026|Charge AC impossible,Charge très lente,Voyant charge|OBC HS,Fusible OBC,Prise Type2 usée|Remplacement OBC,Contrôle prise,Test autre borne|600|2400||electrique",
"M16|e-208 — batterie 12V auxiliaire HS|Moyenne|Très fréquent|30000|110000|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV|Électrique|130|160|2019|2026|Ne démarre pas,Multiples voyants,Électronique instable|Batterie 12V usée 3-5 ans,DC-DC HS|Batterie 12V neuve,Test DC-DC|150|600||electrique",
"M17|Partner/Rifter — vanne EGR + FAP utilitaire|Élevée|Fréquent|60000|200000|peugeot,citroen|Partner,Rifter,Berlingo|DV5|Diesel|75|135|2008|2026|Perte puissance,Fumée,Voyant antipollution|Usage urbain intensif,EGR/FAP saturés|Nettoyage EGR + FAP,Régénération forcée|300|2000|P0401,P2463|emission",
/* --- RENAULT / DACIA --- */
"M20|1.2 TCe H5F — consommation huile excessive|CRITIQUE|Très fréquent|30000|120000|renault,dacia,nissan|Clio,Captur,Megane,Kadjar,Duster,Qashqai|H5F|Essence|110|135|2012|2018|Baisse niveau huile rapide,Fumée bleue,Casse moteur|Segments défectueux,Pression huile insuffisante,Carter poreux|Test compression,Remplacement moteur sous campaign,Contrôle niveau fréquent|1500|6000|P0522,P0301|moteur",
"M21|1.3 TCe H5Ht — courroie distribution huile|CRITIQUE|Fréquent|50000|130000|renault,dacia,nissan,mercedes|Clio,Captur,Megane,Kadjar,Arkana,Austral,Duster,Classe A,GLA,Qashqai|H5H,HR13,M282|Essence|110|165|2018|2026|Voyant pression huile,Claquement,Perte puissance|Courroie immergée désintégrée,Crépine colmatée|Kit distribution URGENT,Nettoyage circuit,Huile conforme RN17|900|3500|P0016,P0520,P0522|moteur",
"M22|1.0 TCe H4Dt — turbo wastegate|Élevée|Moyen|50000|150000|renault,dacia|Clio,Captur,Sandero,Duster,Jogger|H4D|Essence|85|115|2019|2026|Perte puissance,Mode dégradé,Sifflement|Wastegate grippée,Actionneur HS|Contrôle actionneur,Remplacement turbo|500|1500|P0299,P2563|moteur",
"M23|1.5 dCi K9K — injecteurs Delphi/Siemens|CRITIQUE|Fréquent|80000|200000|renault,dacia,nissan|Clio,Megane,Scenic,Kangoo,Duster,Logan,Micra|K9K|Diesel|70|120|2006|2022|Démarrage difficile,Claquement,Fumée,Liming|Injecteurs usés,Limaille circuit HP,Pompe HP usée|Test retour,Remplacement injecteurs,Rinçage circuit HP,Pompe HP|600|3000|P0201,P0087,P0088|moteur",
"M24|1.5 dCi — FAP + vanne EGR|Élevée|Très fréquent|60000|180000|renault,dacia,nissan|Clio,Megane,Captur,Kadjar,Duster,Logan,Qashqai|K9K|Diesel|75|120|2010|2026|Voyant antipollution,Mode dégradé,Fumée noire|EGR encrassée,FAP saturé,Capteur pression HS|Nettoyage EGR,Régénération FAP,Capteur neuf|250|2000|P0401,P2463,P244B|emission",
"M25|EDC 6/7 — mécatronique et double embrayage|Élevée|Très fréquent|40000|160000|renault,dacia|Clio,Captur,Megane,Kadjar,Sandero,Jogger|H4D,H5H,K9K|Essence,Diesel|90|165|2013|2026|À-coups,Perte de rapport,Voyant boîte,Patinage|Mécatronique EDC HS,Embrayage double usé,Actionneurs|Mécatronique neuve,Kit double embrayage,Adaptation TCM|1000|3200|P1735,P0700,P0730|transmission",
"M26|E-Tech 140/145 — boîte crabot multimode|Élevée|Moyen|30000|150000|renault,dacia|Clio,Captur,Arkana,Austral,Jogger|H4Me,HR12|Hybride|130|205|2020|2026|À-coups,Perte de rapport,Bruit crabot,Voyant hybride|Actionneurs crabot,Logiciel HV,Embrayage|Mise à jour calculateur,Remplacement boîte crabot|600|3500|P0A1F,P1735|transmission",
"M27|Zoe — dégradation batterie / charge caméléon|Élevée|Fréquent|60000|200000|renault|Zoe|R110,R135|Électrique|80|140|2012|2024|Perte autonomie,Charge AC impossible,Barres batterie|Cellules vieillissantes,Chargeur caméléon HS,BMS|Test SOH batterie,Remplacement chargeur,Mise à jour BMS|800|9000|P0A08,P0A1F|batterie",
"M28|Megane E-Tech / 5 E-Tech — charge AC limitée|Élevée|Moyen|10000|120000|renault|Megane E-Tech,5 E-Tech,Scenic E-Tech|EV|Électrique|95|225|2022|2027|Charge lente,Charge interrompue,Voyant charge|OBC défaillant,Logiciel BMS,Prise véhicule|Mise à jour BMS,Remplacement OBC|400|2400||electrique",
"M29|1.6 dCi R9M — chaîne distribution|CRITIQUE|Moyen|80000|200000|renault,nissan,mercedes|Scenic,Kadjar,Talisman,Espace,X-Trail,Qashqai,Classe A,Classe C|R9M,OM607,OM608|Diesel|110|165|2011|2022|Bruit chaîne,Voyant moteur,Calage|Allongement chaîne,Tendeur HS|Kit chaîne complet,Tendeur neuf|1300|3000|P0016,P0017|moteur",
"M30|2.0 dCi M9R — turbo + FAP|Élevée|Fréquent|80000|200000|renault,nissan|Trafic,Master,Espace,Laguna,Koleos,X-Trail|M9R|Diesel|110|190|2006|2026|Perte puissance,Fumée,Mode dégradé|Turbo géométrie grippée,FAP saturé|Nettoyage turbo,Régénération FAP,Remplacement turbo|500|2200|P0299,P2463|moteur",
"M31|Dacia Spring — puissance limitée / batterie|Élevée|Moyen|20000|120000|dacia|Spring|EV45,EV65|Électrique|40|70|2021|2026|Puissance réduite,Charge lente,Autonomie faible|Batterie LFP déséquilibrée,BMS,Refroidissement passif|Mise à jour BMS,Équilibrage cellules,Contrôle HV|300|4000|P0A08|batterie",
/* --- VAG --- */
"M40|1.0 TSI EA211 — courroie humide|CRITIQUE|Fréquent|50000|140000|volkswagen,audi,seat,skoda,cupra|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Q2,Ibiza,Leon,Arona,Fabia,Scala,Kamiq|CHZD,CHY,DLAA|Essence|60|120|2017|2026|Voyant pression huile,Claquement,Perte puissance|Courroie immergée désintégrée,Crépine colmatée|Kit distribution,Nettoyage circuit,Huile VW 508 00|800|3000|P0016,P0520,P0522|moteur",
"M41|1.5 TSI EVO — à-coups à froid / kangaroo|Élevée|Très fréquent|10000|120000|volkswagen,audi,seat,skoda,cupra|Golf,Polo,T-Roc,Taigo,Tiguan,Passat,A3,Q3,Leon,Octavia,Karoq,Ateca,Formentor|DPCA,DADA|Essence|125|155|2017|2023|À-coups à froid,Calage au ralenti,Perte de puissance intermittente|Logiciel ECM,Injection lean burn,Capteur pression rail|Mise à jour ECM TPI,Contrôle injecteurs,Nettoyage admission|150|900|P0300,P0171,P2196|moteur",
"M42|2.0 TSI EA888 Gen3 — consommation huile|Élevée|Fréquent|60000|180000|volkswagen,audi,seat,skoda,cupra|Golf,Tiguan,Passat,Arteon,A3,A4,A5,Q3,Q5,Leon,Octavia,Superb,Formentor|CZPB,DKZA,DNNA,DJHA,CZPC|Essence|180|320|2013|2026|Baisse niveau huile,Fumée bleue,Bougies encrassées|Segments usés,Déshuileur HS,Joints queues soupape|Test compression,Segments neufs,Déshuileur|1500|5000||moteur",
"M43|2.0 TSI EA888 — chaîne distribution allongée|CRITIQUE|Moyen|80000|200000|volkswagen,audi,seat,skoda|Golf,A3,A4,Q3,Leon,Octavia|CZPB,CJXC,CDNC|Essence|180|265|2008|2018|Bruit chaîne à froid,Voyant moteur,Calage|Allongement chaîne,Tendeur HS|Kit chaîne complet,Tendeur + guides|1200|3200|P0016,P0017|moteur",
"M44|2.0 TDI EA288 — vanne EGR + refroidisseur|Élevée|Très fréquent|60000|180000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,Touran,A3,A4,Q3,Q5,Leon,Octavia,Superb,Kodiaq,Ateca|DSRA,DSRB,DSUA,DTUA,DEU|Diesel|110|205|2012|2026|Perte puissance,Fumée,Voyant antipollution,Fuite LDR|EGR encrassée,Refroidisseur EGR fissuré,Actionneur|Nettoyage/remplacement EGR,Refroidisseur neuf,Adaptation|350|1600|P0401,P0402,P049D|emission",
"M45|2.0 TDI — FAP saturé + capteur pression|Élevée|Fréquent|70000|200000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,A4,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DEU|Diesel|110|205|2012|2026|Voyant FAP,Mode dégradé,Régénération impossible|Trajets courts,Capteur pression différentielle HS|Capteur neuf,Régénération forcée,Nettoyage FAP|250|2300|P2463,P2002,P244B|emission",
"M46|2.0 TDI — système AdBlue SCR|Élevée|Fréquent|50000|170000|volkswagen,audi,skoda,seat|Golf,Passat,Tiguan,A4,A6,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DEU|Diesel|110|205|2014|2026|Voyant AdBlue,Démarrage bloqué compte à rebours|Pompe AdBlue HS,Injecteur urée,Capteur NOx|Module AdBlue neuf,Capteur NOx,Réinitialisation|500|1700|P2458,P20EE,P202B|emission",
"M47|DSG7 DQ200 — mécatronique défaillante|CRITIQUE|Très fréquent|40000|160000|volkswagen,audi,seat,skoda|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Ibiza,Leon,Arona,Fabia,Scala,Octavia,Kamiq|CHZD,DPCA,DSUA,CZCA|Essence,Diesel|90|155|2008|2026|À-coups,Perte de rapport,Mode dégradé,Voyant boîte clignotant|Mécatronique DQ200 HS,Accumulateur pression,Électrovannes|Mécatronique neuve,Vidange DSG,Adaptation|1500|3500|P1735,P0700,P17BF|transmission",
"M48|DSG6 DQ250 — embrayage multidisque usé|Élevée|Fréquent|80000|200000|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,Q3,Leon,Octavia,Superb|CZPB,DSRA,CFFB|Essence,Diesel|140|205|2006|2022|Patinage,À-coups,Odeur brûlé|Embrayages usés,Huile DSG dégradée|Kit embrayages,Vidange DQ250 tous 60 000 km|1200|3000|P0730,P0741|transmission",
"M49|DSG7 DQ381 — à-coups / logiciel|Élevée|Moyen|30000|150000|volkswagen,audi,skoda,cupra|Golf,Tiguan,Passat,A3,Q3,Octavia,Superb,Formentor|DKZA,DNNA,DJHA,DSRB|Essence,Diesel|150|320|2017|2026|À-coups à froid,Passages brusques|Logiciel TCM,Huile DSG|MAJ TCM,Vidange DQ381|250|1200|P1735|transmission",
"M50|ID.3/ID.4/ID.5 — bugs logiciels 12V et HV|Élevée|Très fréquent|5000|120000|volkswagen,skoda,audi,cupra|ID.3,ID.4,ID.5,ID.7,Enyaq,Elroq,Q4 e-tron,Born,Tavascan|APP310,APP550,EV|Électrique|140|350|2020|2026|Écran figé,Perte de puissance,Charge interrompue,Voyants multiples|Logiciel ICAS,Batterie 12V faible,BMS|MAJ logiciel 3.x,Batterie 12V neuve,Reset calculateurs|150|1500||electrique",
"M51|ID.3/ID.4 — chargeur OBC et prise CCS|Élevée|Moyen|20000|150000|volkswagen,skoda,audi|ID.3,ID.4,ID.5,Enyaq,Q4 e-tron|APP|Électrique|140|350|2020|2026|Charge DC impossible,Charge AC lente,Échauffement prise|OBC HS,Contacteur CCS,Verrouillage prise|OBC neuf,Prise CCS,Contrôle contacteurs|700|3000||electrique",
"M52|e-tron / Q8 e-tron — batterie HV modules|CRITIQUE|Moyen|40000|180000|audi|e-tron GT,Q8 e-tron,Q6 e-tron|EV|Électrique|300|700|2019|2026|Perte autonomie,Charge limitée,Voyant batterie rouge|Module cellules défectueux,Refroidissement HV,BMS|Diagnostic HV,Remplacement module,MAJ BMS|2500|20000|P0A08,P0A1F|batterie",
"M53|1.4 TSI EA211 — chaîne / tendeur (anciennes)|CRITIQUE|Fréquent|70000|180000|volkswagen,audi,seat,skoda|Golf,Polo,A1,A3,Ibiza,Leon,Fabia,Octavia|CAXA,CJZD,CMBA|Essence|110|160|2008|2016|Bruit chaîne démarrage,Calage,Ratés|Chaîne allongée,Tendeur défaillant|Kit chaîne + tendeur,Contrôle guides|1100|2800|P0016,P0011|moteur",
/* --- BMW / MINI --- */
"M60|N47 — chaîne distribution côté boîte|CRITIQUE|Très fréquent|80000|200000|bmw,mini|Série 1,Série 3,Série 5,X1,X3,Série 1 E87,Série 3 E90,X3 E83,Clubman,Countryman|N47|Diesel|110|210|2007|2015|Bruit chaîne côté boîte,Calage,Casse moteur|Allongement chaîne,Guides cassés,Tendeur HS|Kit chaîne complet dépose boîte/moteur,Guides + tendeur|1800|4500|P0016,P0017|moteur",
"M61|B47 — refroidisseur EGR fissuré (rappel incendie)|CRITIQUE|Rappel|60000|200000|bmw,mini|Série 1,Série 2,Série 3,Série 5,X1,X2,X3,X4,Clubman,Countryman|B47|Diesel|140|235|2014|2026|Fuite LDR,Fumée blanche,Odeur brûlé,Surchauffe|Fissure refroidisseur EGR,Fuite glycol vers échappement|REMPLACEMENT GRATUIT refroidisseur EGR (rappel),Contrôle VIN|0|0|P0401,P0217|emission",
"M62|B48/B58 — fuite huile cache-culbuteurs|Élevée|Fréquent|60000|180000|bmw,mini|Série 1,Série 3,Série 5,X1,X3,X5,Z4,Supra,Countryman|B48,B58|Essence|150|400|2015|2026|Odeur huile brûlée,Fuite sur échappement,Fumée habitacle|Joint cache-culbuteurs durci,Déshuileur intégré HS|Remplacement cache-culbuteurs complet,Joint neuf|400|1200||moteur",
"M63|B47/B57 — système AdBlue SCR|Élevée|Fréquent|50000|180000|bmw|Série 3,Série 5,Série 7,X3,X5,X7|B47,B57|Diesel|150|400|2014|2026|Voyant AdBlue,Démarrage bloqué,Mode dégradé|Pompe AdBlue,Injecteur urée,Capteur NOx|Module AdBlue,Capteur NOx,Réinitialisation|600|1900|P2458,P20EE|emission",
"M64|B48 — chaîne distribution / VANOS|Élevée|Moyen|80000|200000|bmw,mini|Série 1,Série 3,X1,X3,Clubman,Countryman|B48|Essence|150|310|2014|2026|Bruit chaîne,Voyant moteur,Perte puissance|Chaîne allongée,VANOS encrassé|Kit chaîne,Nettoyage VANOS|1300|3200|P0016,P0011|moteur",
"M65|ZF8HP — à-coups / huile usée|Élevée|Fréquent|80000|200000|bmw,audi,jaguar,land_rover,alfa_romeo,rolls_royce|Série 3,Série 5,Série 7,X3,X5,X7,A6,A8,Q7,Q8,XF,F-Pace,Discovery,Giulia,Stelvio,Ghost|B48,B58,B47,B57,M256,OM654,GME|Essence,Diesel|150|600|2010|2026|À-coups à froid,Passages brusques,Patinage|Huile ZF8 usée,Mécatronique,Logiciel TCM|Vidange ZF8 LifeGuard 8,MAJ TCM,Mécatronique|350|3500|P0730,P0741|transmission",
"M66|i3/i4/iX — batterie HV et charge|CRITIQUE|Moyen|30000|180000|bmw|i3,i4,iX,iX1,iX3,i5,i7|EV|Électrique|170|650|2013|2026|Perte autonomie,Charge impossible,Voyant HV|Modules cellules,BMS,SME,Refroidissement|Diagnostic HV,Remplacement module,MAJ BMS|2000|18000|P0A08,P0A1F|batterie",
"M67|Mini Cooper SE — OBC et pompe thermique HV|Élevée|Moyen|25000|140000|mini|Cooper SE,Mini Electric,Aceman|EV|Électrique|180|225|2020|2026|Charge AC impossible,Charge lente,Voyant charge|OBC HS,Pompe refroidissement batterie|OBC neuf,Pompe thermique HV|700|2600||electrique",
"M68|B38 3 cylindres — support moteur / vibrations|Moyenne|Fréquent|40000|150000|bmw,mini|Série 1,Série 2 Active Tourer,X1,X2,Mini 3 portes,Countryman|B38|Essence|100|145|2014|2026|Vibrations au ralenti,Claquement,Support affaissé|Support moteur hydraulique HS,Silentbloc|Remplacement support moteur,Contrôle silentblocs|300|900||moteur",
/* --- MERCEDES --- */
"M70|OM651 — injecteurs Delphi piézo|CRITIQUE|Fréquent|80000|200000|mercedes|Classe C W204,Classe E W212,Classe C,Classe E,GLC,GLE,Vito,Sprinter|OM651|Diesel|130|210|2008|2018|Claquement,Démarrage difficile,Fumée,Casse moteur|Injecteurs piézo HS,Limaille circuit|Remplacement injecteurs,Rinçage circuit HP,Pompe HP|1200|4500|P0201,P0202,P0087|moteur",
"M71|OM651 — chaîne distribution allongée|CRITIQUE|Moyen|100000|220000|mercedes|Classe C W204,Classe E W212,Classe C,GLC,Vito|OM651|Diesel|130|210|2008|2018|Bruit chaîne,Voyant moteur,Calage|Allongement chaîne,Tendeur|Kit chaîne complet|1500|3800|P0016,P0017|moteur",
"M72|OM654/OM608 — AdBlue + capteur NOx|Élevée|Très fréquent|40000|170000|mercedes|Classe A,Classe B,Classe C,Classe E,GLA,GLB,GLC,GLE,Vito|OM654,OM608|Diesel|110|270|2016|2026|Voyant AdBlue,Compte à rebours,Mode dégradé|Pompe AdBlue,Injecteur urée,Capteur NOx amont/aval|Module AdBlue,Capteurs NOx,Réinitialisation SCN|500|1900|P2458,P20EE,P202B|emission",
"M73|M282 1.3 — courroie humide / segments|CRITIQUE|Moyen|50000|150000|mercedes,renault,dacia,nissan|Classe A,Classe B,GLA,GLB,CLA,Clio,Captur,Qashqai|M282,H5H,HR13|Essence|110|170|2018|2026|Voyant pression huile,Perte puissance,Fumée bleue|Courroie immergée,Segments|Kit distribution,Nettoyage circuit,Test compression|900|3800|P0016,P0522|moteur",
"M74|M256 6 cylindres — EQ Boost 48V|Élevée|Moyen|40000|160000|mercedes|Classe E,Classe S,GLE,GLS,CLS,AMG GT|M256|Essence|330|450|2017|2026|Voyant 48V,Perte assistance,Démarrage impossible|Batterie 48V HS,Démarreur-alternateur,Convertisseur DC/DC|Batterie 48V neuve,Remplacement RSG,Diagnostic 48V|1200|4000|P0A1F,P0562|electrique",
"M75|9G-Tronic — à-coups / logiciel TCM|Élevée|Fréquent|50000|180000|mercedes|Classe C,Classe E,Classe S,GLC,GLE,GLS,Classe V|M254,M256,OM654,M256|Essence,Diesel|150|450|2013|2026|À-coups à froid,Passages brusques,Vibrations|Huile 9G usée,Logiciel TCM,Convertisseur|Vidange 9G ATF,MAJ TCM SCN,Contrôle convertisseur|400|3000|P0730,P0741|transmission",
"M76|EQA/EQB/EQC/EQE/EQS — batterie HV / charge|CRITIQUE|Moyen|30000|180000|mercedes|EQA,EQB,EQC,EQE,EQE SUV,EQS,EQS SUV|EV|Électrique|180|700|2019|2026|Perte autonomie,Charge impossible,Voyant HV rouge|Modules cellules,BMS,Refroidissement HV,Contacteurs|Diagnostic HV Xentry,Remplacement module,MAJ BMS|2500|22000|P0A08,P0A1F|batterie",
"M77|OM642 V6 — fuite refroidisseur huile|Élevée|Fréquent|100000|220000|mercedes|Classe E,Classe S,GLE,GLS,Classe G,Sprinter|OM642|Diesel|190|265|2006|2020|Fuite huile dans le V moteur,Odeur brûlé,Niveau huile baisse|Joints refroidisseur huile durcis|Remplacement joints refroidisseur,Dépose admission|1200|3000||moteur",
/* --- FORD --- */
"M80|1.0 EcoBoost — courroie wet belt désintégrée|CRITIQUE|Très fréquent|60000|150000|ford|Fiesta,Focus,Puma,EcoSport,Kuga,Transit Courier,Tourneo Connect|SFJE|Essence|95|160|2012|2024|Voyant pression huile,Claquement,Casse moteur,Perte puissance|Courroie humide désintégrée,Crépine colmatée,Huile non conforme|Kit wet belt URGENT,Nettoyage circuit,Pompe à huile,Huile WSS-M2C948-B|900|3500|P0016,P0520,P0522|moteur",
"M81|1.0 EcoBoost — fuite LDR durite / surchauffe|CRITIQUE|Fréquent|50000|150000|ford|Fiesta,Focus,Puma,EcoSport|SFJE|Essence|95|160|2012|2022|Surchauffe,Perte LDR,Joint culasse,Dégradation moteur|Durite dégazage fragile,Fuite radiateur|Durite renforcée,Contrôle circuit,Joint culasse si atteint|300|3000|P0217,P0128|moteur",
"M82|1.5 EcoBoost — infiltration LDR cylindre|CRITIQUE|Moyen|60000|160000|ford|Focus,Kuga,Mondeo,Escape|JQJA,M8DA|Essence|145|185|2014|2022|Perte LDR,Fumée blanche,Ratés démarrage,Joint culasse|Rainure bloc ouverte,Infiltration LDR|Remplacement bloc court ou chemisage,Joint culasse|2000|6000|P0217,P0301|moteur",
"M83|Powershift DPS6 — mécatronique / embrayage sec|CRITIQUE|Très fréquent|40000|160000|ford|Fiesta,Focus,EcoSport,B-Max|SFJE,Duratec|Essence|90|180|2010|2019|À-coups,Perte de mouvement,Immobilisation,Voyant boîte|Mécatronique HS,Embrayage sec usé,Fuite huile sur disque|REMPLACEMENT mécatronique (extension garantie),Kit embrayage sec|0|3000|P1735,P0700,P0810|transmission",
"M84|2.0 EcoBlue — courroie humide pompe huile|CRITIQUE|Moyen|70000|180000|ford|Transit,Transit Custom,Ranger,Kuga|BCAA,YMAA,EcoBlue|Diesel|105|195|2016|2026|Voyant pression huile,Claquement,Perte puissance|Courroie pompe huile désintégrée|Kit courroie pompe huile,Nettoyage circuit|900|2800|P0520,P0522|moteur",
"M85|2.0 TDCi — FAP + AdBlue|Élevée|Fréquent|60000|200000|ford|Focus,Mondeo,Kuga,Transit,Ranger|T7JA,XWJA,YMJA|Diesel|85|195|2014|2026|Voyant antipollution,Mode dégradé,Compte à rebours|FAP saturé,Pompe AdBlue,Capteur NOx|Régénération FAP,Module AdBlue,Capteur NOx|350|2200|P2463,P2458,P20EE|emission",
"M86|Mustang Mach-E — batterie HV contacteur / perte puissance|CRITIQUE|Rappel|5000|120000|ford|Mustang Mach-E|EV|Électrique|260|500|2021|2026|Perte puissance soudaine,Véhicule immobilisé,Voyant HV|Contacteur HV HS,Boîtier jonction batterie|REMPLACEMENT contacteur HV (rappel),MAJ BMS|0|3000|P0A08,P0A1F|batterie",
"M87|Kuga PHEV — batterie HV risque incendie (rappel)|CRITIQUE|Rappel|0|80000|ford|Kuga|DuratecP|Hybride rechargeable|220|250|2020|2023|Odeur brûlé,Fumée sous véhicule,Voyant HV|Cellules batterie surchauffe,Court-circuit interne|REMPLACEMENT batterie HV (rappel),Ne pas charger avant intervention|0|0|P0A08|batterie",
/* --- TOYOTA / LEXUS / HONDA / NISSAN / MAZDA / SUBARU / SUZUKI --- */
"M90|Hybride HSD — batterie traction NiMH/Li-ion|Élevée|Fréquent|120000|250000|toyota,lexus|Yaris,Yaris Cross,Corolla,C-HR,RAV4,Prius,Camry,UX,NX,RX,ES,LS|M15A,2ZR,M20A,A25A|Hybride|110|250|2006|2026|Voyant hybride,Perte assistance,Consommation élevée,Ventilateur bruyant|Cellules déséquilibrées,Ventilateur encrassé,Bloc batterie usé|Test blocs batterie,Nettoyage ventilateur,Remplacement modules|800|4000|P0A80,P3000,P0A7F|batterie",
"M91|bZ4X / Solterra / RZ — boulons roues (rappel)|CRITIQUE|Rappel|0|30000|toyota,subaru,lexus|bZ4X,Solterra,RZ|EV|Électrique|200|350|2022|2026|Bruit roue,Vibration,Risque perte de roue|Boulons moyeu desserrés|REMPLACEMENT moyeux (rappel),Ne pas conduire avant intervention|0|0||chassis",
"M92|bZ4X — charge DC limitée / thermique batterie|Élevée|Fréquent|10000|140000|toyota,subaru|bZ4X,Solterra|EV|Électrique|200|350|2022|2026|Charge DC très lente,Charge interrompue,Autonomie réduite|Gestion thermique batterie,Logiciel BMS,Chauffage batterie|MAJ BMS,Contrôle circuit thermique,Diagnostic HV|300|3000||electrique",
"M93|1.8/2.0 Hybrid — vanne EGR encrassée|Élevée|Fréquent|80000|200000|toyota,lexus|Corolla,Prius,C-HR,RAV4,UX,NX,ES|2ZR,M20A,A25A|Hybride|120|250|2016|2026|Ratés à froid,Voyant moteur,Claquement,Perte puissance|EGR encrassée,Refroidisseur EGR|Nettoyage EGR + refroidisseur,Remplacement vanne|350|1200|P0401,P0300,P0302|emission",
"M94|2.4/2.8 D-4D Hilux/Land Cruiser — FAP + injecteurs|Élevée|Fréquent|80000|220000|toyota|Hilux,Land Cruiser|1GD,2GD|Diesel|150|210|2015|2026|Fumée noire,Perte puissance,Voyant FAP|FAP saturé,Injecteurs usés,Encrassement admission|Régénération FAP,Test injecteurs,Nettoyage admission|500|2800|P2463,P0201|emission",
"M95|1.5 Turbo L15 — dilution huile carburant|CRITIQUE|Fréquent|20000|140000|honda,acura|Civic,CR-V,HR-V,Integra,TLX|L15|Essence|130|200|2016|2024|Niveau huile qui monte,Odeur essence,Ratés à froid|Injection directe,Trajets courts à froid,Logiciel ECM|MAJ ECM, Vidanges rapprochées,Contrôle niveau|200|2500|P0172,P0300|moteur",
"M96|CVT Nissan JATCO — chaîne / patinage|CRITIQUE|Très fréquent|60000|180000|nissan|Qashqai,X-Trail,Juke,Micra,Note,Murano|HR16,MR20,HR10|Essence|90|180|2007|2022|Patinage,Bruit métallique,Perte de mouvement,Mode dégradé|Chaîne CVT usée,Poulies rayées,Surchauffe huile CVT|Remplacement CVT,Vidange NS-3 rapprochée,Radiateur CVT|2000|5500|P0730,P0746,P17F0|transmission",
"M97|1.5 dCi K9K Nissan — injecteurs + turbo|Élevée|Fréquent|80000|200000|nissan|Qashqai,Micra,Juke,Note,Navara|K9K|Diesel|85|120|2007|2020|Démarrage difficile,Fumée,Perte puissance|Injecteurs usés,Turbo géométrie grippée|Test retour injecteurs,Remplacement turbo|600|2500|P0201,P0299|moteur",
"M98|Leaf — dégradation batterie sans refroidissement actif|Élevée|Très fréquent|60000|200000|nissan|Leaf|EV150,EV218|Électrique|140|220|2011|2026|Perte autonomie rapide,Barres capacité,Charge lente|Absence refroidissement actif,Cellules vieillissantes|Test SOH,Remplacement modules,Recharge limitée à 80%|1500|12000|P0A80,P0A7F|batterie",
"M99|2.2 Skyactiv-D — dilution huile + FAP|CRITIQUE|Fréquent|40000|160000|mazda|Mazda3,Mazda6,CX-5,CX-30|SH|Diesel|145|190|2012|2022|Niveau huile qui monte,Voyant FAP,Ratés,Perte puissance|Régénération FAP incomplète,Dilution gazole,Encrassement admission|MAJ PCM,Vidanges rapprochées,Nettoyage admission + FAP|300|2500|P2463,P0172|emission",
"M100|Skyactiv-G 2.0/2.5 — calamine admission|Élevée|Moyen|70000|180000|mazda|Mazda3,Mazda6,CX-5,CX-30,CX-60,MX-5|PE,PY,SKYX|Essence|120|200|2012|2026|Ratés à froid,Ralenti instable,Perte puissance|Injection directe,Calamine soupapes|Décalaminage,Nettoyage admission|300|900|P0300,P0171|moteur",
"M101|CVT Subaru Lineartronic — chaîne / convertisseur|Élevée|Moyen|80000|200000|subaru|Impreza,Crosstrek,Forester,Outback,Levorg,XV|FB20,FB25|Essence|145|200|2010|2026|Patinage,Vibrations,Mode dégradé,Voyant AT|Chaîne CVT usée,Convertisseur,Surchauffe|Remplacement CVT,Vidange CVTF-II|2500|6000|P0730,P0741|transmission",
"M102|Boxer FB/FA — consommation huile segments|Élevée|Fréquent|60000|180000|subaru|Impreza,Forester,Outback,Crosstrek,BRZ,WRX|FB20,FB25,FA24|Essence|145|280|2011|2026|Baisse niveau huile,Fumée bleue,Ratés|Segments usés,Conception boxer|Test compression,Remplacement bloc court,Contrôle niveau|1500|6000||moteur",
"M103|Suzuki Boosterjet K14 — turbo / chaîne|Élevée|Moyen|60000|170000|suzuki|Vitara,S-Cross,Swift,Ignis|K14,K10|Essence|100|145|2015|2026|Perte puissance,Bruit chaîne,Sifflement|Chaîne allongée,Turbo wastegate|Kit chaîne,Contrôle turbo|900|2200|P0016,P0299|moteur",
/* --- HYUNDAI / KIA / GENESIS --- */
"M110|Theta II 2.0/2.4 GDi — coussinets bielles (rappel moteur)|CRITIQUE|Rappel|60000|200000|hyundai,kia|Tucson,Santa Fe,Sorento,Optima,Sonata,Sportage,i40|G4KD,G4KE,G4KJ,G4KH|Essence|150|280|2011|2021|Claquement moteur,Casse moteur,Voyant huile,Calage|Débris usinage vilebrequin,Coussinets bielles usés|REMPLACEMENT moteur sous campaign,Contrôle VIN,Analyse huile|0|6000|P0522,P0301|moteur",
"M111|1.6 T-GDi G4FJ — cliquetis / coussinets|CRITIQUE|Moyen|50000|160000|hyundai,kia|Tucson,Sportage,Ceed,i30,XCeed,Stonic|G4FJ|Essence|130|185|2016|2026|Claquement,Perte puissance,Voyant moteur|Coussinets bielles,Cliquetis LSPI,Huile inadaptée|Test compression,Remplacement moteur,Huile SP3 conforme|1500|6000|P0301,P0522|moteur",
"M112|1.6 CRDi D4FB — injecteurs + FAP|Élevée|Fréquent|70000|200000|hyundai,kia|i30,Ceed,Tucson,Sportage,XCeed,Carens|D4FB|Diesel|110|140|2011|2023|Démarrage difficile,Fumée,Voyant FAP|Injecteurs usés,FAP saturé,EGR|Test retour,Régénération FAP,Nettoyage EGR|500|2400|P0201,P2463,P0401|emission",
"M113|7DCT — double embrayage sec à-coups|Élevée|Fréquent|40000|160000|hyundai,kia|Tucson,Sportage,Ceed,i30,XCeed,Seltos|G4FJ,G4LE,D4FB|Essence,Diesel|110|185|2015|2026|À-coups à froid,Patinage,Voyant boîte,Surchauffe|Embrayage sec usé,Actionneurs,Logiciel TCM|Kit embrayage,MAJ TCM,Adaptation|1000|3200|P1735,P0730|transmission",
"M114|Ioniq 5 / EV6 / GV60 — ICCU charge 800V (rappel)|CRITIQUE|Rappel|5000|150000|hyundai,kia,genesis|Ioniq 5,Ioniq 6,EV6,EV9,GV60,Electrified G80|EV|Électrique|150|650|2021|2026|Charge impossible,Perte puissance,Claquement ICCU,Batterie 12V déchargée|ICCU HS,Fusible ICCU,Transistor|REMPLACEMENT ICCU + MAJ BMS (rappel),Contrôle batterie 12V|0|2800||electrique",
"M115|E-GMP — batterie HV modules / refroidissement|CRITIQUE|Moyen|30000|180000|hyundai,kia,genesis|Ioniq 5,Ioniq 6,Ioniq 9,EV6,EV9,EV3,EV5,GV60|EV|Électrique|150|650|2021|2027|Perte autonomie,Charge limitée,Voyant HV|Modules cellules,BMS,Refroidissement liquide|Diagnostic HV,Remplacement module,MAJ BMS|2500|20000|P0A08,P0A1F|batterie",
"M116|Kona Electric — batterie LG risque incendie (rappel)|CRITIQUE|Rappel|0|120000|hyundai|Kona|EV156,EV218|Électrique|150|220|2018|2022|Odeur brûlé,Fumée,Voyant HV|Cellules LG court-circuit interne|REMPLACEMENT batterie (rappel),Charge limitée à 80%,Stationner extérieur|0|0|P0A08|batterie",
"M117|Nexo hydrogène — pile à combustible / réservoirs|Élevée|Rare|40000|200000|hyundai|Nexo|FCEV|Électrique|150|170|2018|2026|Perte puissance,Voyant FCEV,Remplissage H2 impossible|Membrane pile,Électrovanne réservoir,Capteur pression H2|Diagnostic FCEV,Remplacement vanne,Contrôle pile|1500|12000||electrique",
/* --- VOLVO / JLR / POLESTAR --- */
"M120|Volvo Drive-E — consommation huile / segments|Élevée|Fréquent|60000|180000|volvo|XC40,XC60,XC90,S60,S90,V60,V90|B4,B4204|Essence|180|320|2014|2022|Baisse niveau huile,Fumée bleue,Voyant huile|Segments usés,Déshuileur|Test compression,Segments neufs|1500|5000||moteur",
"M121|Volvo T8 Twin Engine — batterie HV / charge|Élevée|Moyen|40000|180000|volvo|XC60,XC90,S60,V60,S90|B4P,T8P|Hybride rechargeable|300|460|2016|2026|Charge impossible,Perte assistance,Voyant HV|Batterie HV,BMS,OBC|Diagnostic HV,Remplacement module,OBC|1800|12000|P0A08|batterie",
"M122|EX30/EX90/Polestar — logiciel et charge|Élevée|Fréquent|5000|120000|volvo,polestar|EX30,EX40,EC40,EX90,Polestar 2,Polestar 3,Polestar 4|EV|Électrique|200|550|2020|2027|Écran figé,Charge interrompue,Perte fonctions,Clé non détectée|Logiciel buggy,BMS,OBC|MAJ OTA complète,OBC si nécessaire,Reset calculateurs|200|2500||electrique",
"M123|Ingenium 2.0 diesel — chaîne distribution|CRITIQUE|Fréquent|80000|200000|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque,Defender|Ingenium|Diesel|150|245|2015|2026|Bruit chaîne,Voyant moteur,Calage,Casse moteur|Chaîne allongée côté boîte,Guides usés|Kit chaîne complet,Dépose moteur/boîte|1800|4500|P0016,P0017|moteur",
"M124|Ingenium — FAP / dilution huile|Élevée|Fréquent|50000|170000|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque|Ingenium|Diesel|150|245|2015|2026|Niveau huile qui monte,Voyant FAP,Perte puissance|Régénération incomplète,Dilution gazole|MAJ PCM,Vidanges rapprochées,Nettoyage FAP|300|2200|P2463,P0172|emission",
"M125|I-Pace — batterie HV incendie / charge (rappel)|CRITIQUE|Rappel|20000|150000|jaguar|I-Pace|EV400|Électrique|390|410|2018|2024|Odeur brûlé,Charge limitée,Voyant HV|Modules LG surchauffe,Court-circuit|Logiciel limitation charge puis remplacement modules (rappel),Stationner extérieur|0|15000|P0A08|batterie",
"M126|ZF8 JLR — à-coups / mécatronique|Élevée|Moyen|70000|200000|jaguar,land_rover|XF,F-Pace,Discovery,Range Rover,Range Rover Sport|Ingenium,V8|Diesel,Essence|180|550|2013|2026|À-coups,Passages brusques,Mode dégradé|Huile ZF8 usée,Mécatronique|Vidange ZF8,Mécatronique|400|3500|P0730,P0741|transmission",
/* --- TESLA / US / EV --- */
"M130|Model 3/Y — bras suspension avant / bruit|Élevée|Fréquent|30000|150000|tesla|Model 3,Model Y|RWD,LR,PERF|Électrique|280|520|2017|2026|Claquement suspension,Usure pneus irrégulière,Vibrations|Bras supérieurs usés,Rotules|Remplacement bras (rappel selon VIN),Géométrie|300|1200||chassis",
"M131|Model S/X — MCU eMMC écran noir|Élevée|Très fréquent|60000|200000|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2021|Écran noir,Reboot,Perte caméras,Bluetooth HS|eMMC usée (8 Go),Logiciel|Remplacement MCU upgrade eMMC 64 Go,MAJ OTA|500|2000||carrosserie",
"M132|Model 3/Y — batterie HV modules / contacteurs|CRITIQUE|Moyen|60000|220000|tesla|Model 3,Model Y,Model S,Model X|RWD,LR,PERF,DUAL,PLAID|Électrique|280|1050|2017|2026|Perte autonomie brutale,Charge impossible,Voyant HV|Modules déséquilibrés,Contacteur pyrofuse,BMS|Diagnostic HV,Remplacement module pack,MAJ BMS|3000|20000|P0A08,P0A1F|batterie",
"M133|Model S/X — poignées de portes / 12V|Élevée|Fréquent|40000|180000|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2026|Poignées ne sortent pas,Porte bloquée,Véhicule mort|Actionneur poignée HS,Batterie 12V usée|Remplacement poignée,Batterie 12V neuve|250|900||carrosserie",
"M134|Cybertruck — pédale accélérateur / direction (rappel)|CRITIQUE|Rappel|0|60000|tesla|Cybertruck|AWD,CYBERBEAST|Électrique|590|850|2023|2026|Accélération bloquée,Direction assistée HS,Perte puissance|Cache pédale décollé,Rack direction,Logiciel|Rappels cache pédale + rack direction,MAJ logiciel|0|4000||chassis",
"M135|Bolt EV/EUV — batterie LG incendie (rappel)|CRITIQUE|Rappel|0|150000|chevrolet|Bolt EV,Bolt EUV|EV204|Électrique|200|210|2017|2023|Odeur brûlé,Fumée,Voyant HV|Cellules LG défaut anode/cathode|REMPLACEMENT modules batterie (rappel),Charge limitée 80%,Stationner extérieur|0|0|P0A08|batterie",
"M136|GM 6.2 V8 L87/LT — coussinets bielles (rappel)|CRITIQUE|Moyen|20000|150000|chevrolet,gmc,cadillac|Corvette,Camaro,Tahoe,Yukon,Silverado,Sierra,Escalade|LT1,LT2,LT4,LT6,L87|Essence|420|700|2020|2026|Claquement moteur,Casse moteur,Limaille huile|Coussinets bielles usés,Débris usinage|Remplacement moteur sous campaign,Analyse huile|0|9000|P0522,P0301|moteur",
"M137|GM 10L80/10L90 — à-coups / convertisseur|Élevée|Moyen|50000|180000|chevrolet,gmc,cadillac|Silverado,Sierra,Tahoe,Yukon,Escalade,Camaro|LT1,LT4,L87,HEMI|Essence|280|700|2017|2026|À-coups,Vibrations,Patinage|Convertisseur,Logiciel TCM,Soupape corps|MAJ TCM,Remplacement convertisseur,Vidange ATF|600|4000|P0741,P0730|transmission",
"M138|Rivian R1T/R1S — batterie HV / suspension pneumatique|Élevée|Moyen|20000|150000|rivian|R1T,R1S,R2,R3|EV|Électrique|600|900|2021|2027|Perte autonomie,Hauteur véhicule incorrecte,Voyant suspension|Modules HV,Compresseur air,Capteur hauteur|Diagnostic HV,Compresseur neuf,MAJ logiciel|800|15000||electrique",
"M139|Lucid Air — charge 900V / modules HV|Élevée|Moyen|20000|150000|lucid|Air,Gravity|EV|Électrique|480|1250|2021|2026|Charge DC lente,Voyant HV,Perte autonomie|Modules,BMS,Refroidissement|Diagnostic HV,MAJ BMS,Remplacement module|2500|25000|P0A08|batterie",
/* --- CHINOIS --- */
"M140|BYD Blade LFP — équilibrage / autonomie hivernale|Élevée|Fréquent|20000|160000|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang,Sealion 7|EV|Électrique|90|550|2021|2026|Autonomie réduite à froid,Charge lente,Voyant batterie|LFP sensible au froid,Équilibrage cellules,Pompe thermique|MAJ BMS,Préconditionnement batterie,Équilibrage|300|6000|P0A08|batterie",
"M141|BYD — écran rotatif / logiciel ADAS|Élevée|Fréquent|5000|120000|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang|EV|Électrique|90|550|2021|2026|Écran figé,ADAS indisponible,Caméra 360 HS|Logiciel DiLink,Capteur,Calibration|MAJ OTA,Recalibration ADAS,Reset unité|150|1200||carrosserie",
"M142|NIO / XPeng / Zeekr — logiciel et charge DC|Élevée|Fréquent|5000|140000|nio,xpeng,zeekr,li_auto,avatr,xiaomi|ET5,ET7,EL6,EL7,ES8,P7,G6,G9,X9,001,007,009,11,12,SU7|EV|Électrique|200|700|2020|2027|Charge DC interrompue,Écran figé,ADAS indisponible,Perte fonctions|Logiciel,BMS,OBC,Calibration capteurs|MAJ OTA,OBC si nécessaire,Recalibration|200|3000||electrique",
"M143|MG ZS EV / MG4 — charge AC et 12V|Élevée|Fréquent|15000|140000|mg|MG4,MG5,ZS,HS,Marvel R,Cyberster|EV|Électrique|140|450|2019|2026|Charge AC impossible,Batterie 12V à plat,Voyants multiples|OBC HS,Batterie 12V,Logiciel BMS|OBC neuf,Batterie 12V,MAJ BMS|400|2400||electrique",
"M144|Omoda / Chery / Haval — DCT 7 et turbo|Élevée|Moyen|40000|160000|chery,omoda,jetour,exeed,haval,caoa|Tiggo 7,Tiggo 8,Tiggo 9,5,E5,X70,Dashing,H6,Jolion,Dargo|SQRF4J16,GW4B15|Essence|140|200|2019|2026|À-coups,Perte puissance,Voyant boîte|DCT7 embrayage,Turbo wastegate,Logiciel|MAJ TCM,Kit embrayage,Contrôle turbo|700|2800|P1735,P0299|transmission",
"M145|VinFast VF8/VF9 — logiciel et batterie|Élevée|Fréquent|5000|120000|vinfast|VF 6,VF 7,VF 8,VF 9|EV|Électrique|200|450|2022|2026|Écran noir,Perte ADAS,Charge interrompue,Voyant HV|Logiciel,BMS,Modules HV|MAJ OTA,Diagnostic HV,Remplacement module|300|12000||electrique",
"M146|Leapmotor / Neta / Ora — charge et BMS|Élevée|Moyen|10000|140000|leapmotor,neta,ora,aion,jac|T03,C10,C11,V,S,03,07,S Plus,E10X|EV|Électrique|90|350|2020|2027|Charge lente,Voyant batterie,Autonomie réduite|BMS,OBC,Équilibrage|MAJ BMS,OBC,Équilibrage cellules|300|5000||electrique",
/* --- TRANSVERSES --- */
"M150|Takata — airbag gonfleur (rappel multi-marques)|CRITIQUE|Rappel|0|300000|honda,toyota,nissan,mazda,subaru,mitsubishi,bmw,ford,chevrolet,mercedes,audi,volkswagen|||Essence,Diesel,Hybride,Électrique|0|2000|2006|2020|Voyant airbag,Risque projection métal au déploiement|Gonfleur Takata nitrate d'ammonium dégradé|REMPLACEMENT GRATUIT gonfleur airbag (rappel),Contrôle VIN impératif|0|0||chassis",
"M151|ABS/ESP — module hydraulique / capteurs roue|Élevée|Fréquent|80000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2000|2006|2027|Voyant ABS/ESP,Freinage dégradé,Régulation impossible|Module ABS HS,Capteur roue,Faisceau,Corps de vanne|Diagnostic ABS,Capteur/module neuf,Purge freins|300|1900|C0035,C0040,C0561|chassis",
"M152|Airbag — contacteur tournant volant|Élevée|Moyen|70000|200000||||Essence,Diesel,Hybride,Électrique|0|2000|2006|2027|Voyant airbag,Klaxon HS,Commandes volant HS|Contacteur tournant usé,Connecteur sous volant|Contacteur tournant neuf,Diagnostic SRS,Effacement|250|900|B0001,B0002,B1000|chassis",
"M153|ADAS — calibration caméra/radar après intervention|Élevée|Très fréquent|0|250000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2012|2027|Voyant ADAS,Régulateur/LKA indisponible,Freinage automatique intempestif|Pare-brise remplacé,Choc avant,Géométrie modifiée|Calibration caméra/radar constructeur,Contrôle supports|150|700|U0401,U0428,C1A00|chassis",
"M154|Sonde lambda amont/aval HS|Élevée|Fréquent|70000|200000||||Essence,Hybride,Hybride rechargeable,GPL|0|2000|2006|2027|Surconsommation,Voyant moteur,Ralenti irrégulier,Échec CT|Sonde vieillissante,Faisceau,Contamination huile|Test valeurs temps réel,Remplacement sonde|150|450|P0130,P0135,P0171,P0172|emission",
"M155|Catalyseur colmaté / détruit|Élevée|Moyen|90000|220000||||Essence,Hybride,GPL|0|2000|2006|2027|Perte puissance,Odeur soufre,Échec CT,Voyant moteur|Imbrûlés répétés,Vieillissement,Contamination|Catalyseur neuf,Correction cause amont|500|2200|P0420,P0430|emission",
"M156|Bobines / bougies usées|Élevée|Très fréquent|30000|150000||||Essence,Hybride,Hybride rechargeable,GPL|0|2000|2006|2027|Ratés,À-coups,Voyant moteur clignotant,Démarrage difficile|Bobine HS,Bougie usée,Connecteur oxydé|Test bobines,Remplacement bougies/bobines|80|500|P0300,P0301,P0302,P0303,P0304,P0351|moteur",
"M157|Joint de culasse / surchauffe|CRITIQUE|Moyen|100000|250000||||Essence,Diesel|0|2000|2006|2027|Surchauffe,LDR qui baisse,Fumée blanche,Mayonnaise huile|Surchauffe répétée,Joint vieilli|Joint culasse neuf,Rectification,Contrôle planéité|1200|3500|P0217,P0116|moteur",
"M158|Thermostat / pompe à eau|Élevée|Fréquent|70000|200000||||Essence,Diesel,Hybride|0|2000|2006|2027|Température instable,Chauffage froid,Fuite LDR|Thermostat bloqué,Pompe à eau usée|Thermostat neuf,Pompe à eau + courroie,Purge|250|1300|P0128,P0217,P0116|moteur",
"M159|Volant moteur bi-masse + embrayage|Élevée|Fréquent|90000|220000||||Diesel,Essence|0|2000|2006|2027|Vibrations ralenti,Claquement,Patinage,À-coups démarrage|Volant bi-masse usé,Disque usé|Kit embrayage + volant bi-masse|800|2400||transmission",
"M160|Batterie 12V auxiliaire HS (tous véhicules)|Élevée|Très fréquent|30000|140000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2000|2006|2027|Ne démarre pas,Multiples voyants,Électronique instable|Batterie 12V usée 3-5 ans,Alternateur/DC-DC|Batterie 12V neuve,Test charge alternateur/DC-DC|150|600|P0562|electrique",
"M161|Silentblocs / bras de suspension usés|Élevée|Fréquent|70000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Claquement suspension,Usure pneus,Vibrations,Flou direction|Silentblocs usés,Rotules,Bras déformé|Bras/silentblocs neufs,Géométrie parallélisme|300|1400||chassis",
"M162|Infiltration eau habitacle / calculateurs|Élevée|Moyen|60000|220000||||Essence,Diesel,Hybride,Électrique|0|2000|2006|2027|Odeur humidité,Buée persistante,Calculateurs oxydés,Panne électrique|Drains toit ouvrant bouchés,Joint pare-brise,Évents clim|Débouchage drains,Recherche fuite,Remplacement calculateurs oxydés|200|2500|U0100,U0121|carrosserie",
"M163|Écran multimédia / eMMC / reboot|Élevée|Fréquent|40000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2012|2027|Écran figé,Reboot,Perte Bluetooth/Caméra,Navigation HS|eMMC usée,Logiciel,Surchauffe unité|MAJ logiciel,Remplacement unité/eMMC,Reset|200|2000||carrosserie",
"M164|Fuite huile cache-culbuteurs / carter|Élevée|Fréquent|80000|220000||||Essence,Diesel|0|2000|2006|2027|Odeur huile brûlée,Fuite visible,Niveau baisse,Fumée|Joint durci,Carter fissuré,Déshuileur|Joint cache-culbuteurs,Carter,Déshuileur|250|1200||moteur",
"M165|Pompe haute pression diesel / limaille|CRITIQUE|Moyen|90000|220000||||Diesel|0|2000|2006|2027|Démarrage impossible,Calage,Limaille circuit,Perte puissance|Pompe HP usée,Carburant contaminé|Rinçage complet circuit HP,Pompe + injecteurs,Filtre|1500|5000|P0087,P0088,P0191|moteur",
"M166|Vanne EGR diesel encrassée|Élevée|Très fréquent|50000|180000||||Diesel|0|2000|2006|2027|Perte puissance,Fumée noire,Ralenti instable,Voyant antipollution|Suies EGR,Actionneur grippé,Refroidisseur encrassé|Nettoyage EGR,Remplacement vanne,Adaptation|250|900|P0401,P0402,P0403|emission",
"M167|FAP/DPF saturé (tous diesel)|Élevée|Très fréquent|60000|200000||||Diesel|0|2000|2006|2027|Voyant FAP,Mode dégradé,Régénération impossible,Surconsommation|Trajets courts,Capteur pression HS,Additif épuisé|Régénération forcée,Nettoyage FAP,Capteur/additif|250|2500|P2463,P2002,P244B|emission",
"M168|Système AdBlue SCR (tous diesel Euro6)|Élevée|Très fréquent|40000|180000||||Diesel|0|2000|2014|2027|Voyant AdBlue,Compte à rebours démarrage,Mode dégradé|Pompe cristallisée,Injecteur urée,Capteur NOx|Module AdBlue,Capteur NOx,Réinitialisation|400|1900|P2458,P249C,P20EE|emission",
"M169|Turbo géométrie variable grippée|Élevée|Fréquent|70000|200000||||Diesel,Essence|0|2000|2006|2027|Perte puissance,Mode dégradé,Sifflement,Fumée|Géométrie encrassée,Actionneur HS,Dépression|Nettoyage géométrie,Turbo neuf,Contrôle dépression|500|2000|P0299,P2563,P0234|moteur",
"M170|Batterie HV — déséquilibrage cellules|CRITIQUE|Moyen|60000|220000||||Électrique,Hybride,Hybride rechargeable|0|2500|2010|2027|Perte autonomie,Charge impossible,Mode dégradé,Voyant HV|Cellules déséquilibrées,BMS,Refroidissement,Contacteurs|Diagnostic HV,Équilibrage,Module neuf,MAJ BMS|2000|25000|P0A08,P0A09,P0A0F,P0A1F|batterie",
"M171|Chargeur embarqué OBC (tous VE/PHEV)|Élevée|Fréquent|20000|160000||||Électrique,Hybride rechargeable|0|2500|2012|2027|Charge AC impossible,Charge très lente,Voyant charge|OBC HS,Fusible,Prise Type2 usée|OBC neuf,Contrôle prise/câble,Test autre borne|600|2800||electrique",
"M172|Système thermique batterie HV|Élevée|Moyen|40000|200000||||Électrique,Hybride,Hybride rechargeable|0|2500|2012|2027|Charge lente,Perte puissance chaud/froid,Voyant température|Pompe LDR HS,Radiateur batterie,Capteur,Électrovanne|Pompe neuve,Contrôle circuit,Diagnostic thermique|400|2200||batterie",
"M173|DC-DC converter HS|Élevée|Moyen|40000|180000||||Électrique,Hybride,Hybride rechargeable|0|2500|2012|2027|Batterie 12V ne charge pas,Panne électronique,Voyant batterie|DC-DC HS|Remplacement DC-DC|500|2200|P0562|electrique",
"M174|Prise de charge CCS / Type2 échauffement|Élevée|Moyen|20000|180000||||Électrique,Hybride rechargeable|0|2500|2014|2027|Charge interrompue,Échauffement prise,Verrouillage HS|Broches oxydées,Verrouillage prise,Capteur température|Prise véhicule neuve,Contrôle broches,MAJ logiciel charge|400|2200||electrique",
"M175|GPL — injecteurs gaz / détendeur|Élevée|Fréquent|60000|200000|dacia,renault,fiat,opel,hyundai,kia|||GPL|0|200|2008|2027|Perte puissance en mode gaz,Ratés,Passage essence forcé|Injecteurs gaz encrassés,Détendeur,Filtre gaz|Nettoyage/remplacement injecteurs gaz,Détendeur,Filtres|300|1200|P0171,P0300|moteur",
"M176|Utilitaire — embrayage / boîte surcharge|Élevée|Fréquent|80000|220000|peugeot,citroen,renault,ford,fiat,iveco,volkswagen,mercedes|Partner,Berlingo,Rifter,Kangoo,Trafic,Master,Transit,Ducato,Transporter,Sprinter,Vito,Daily,Caddy||Diesel|0|250|2006|2027|Embrayage patine,À-coups,Bruit boîte,Surchauffe|Surcharge urbaine,Embrayage usé,Huile boîte|Kit embrayage renforcé,Vidange boîte,Contrôle volant moteur|900|3000|P0730,P0810|transmission",
"M177|Hypercar / sportive — boîte DCT haute performance|Élevée|Moyen|20000|120000|ferrari,lamborghini,mclaren,porsche,aston_martin,maserati,bugatti,koenigsegg,audi,bmw,mercedes|||Essence,Hybride rechargeable|400|2000|2010|2027|À-coups à chaud,Passages refusés,Mode dégradé piste,Surchauffe|Embrayages DCT usés,Huile surchauffée,Logiciel|Vidange DCT rapprochée,Kit embrayages,MAJ TCM|2000|12000|P1735,P0730|transmission",
"M178|Freins — étriers grippés / capteur ABS|Élevée|Fréquent|70000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Freinage déséquilibré,Voyant ABS,Bruit métallique,Usure irrégulière|Étrier grippé,Coulisseaux,Capteur ABS|Nettoyage/remplacement étrier,Capteur ABS,Purge|250|1200|C0035,C0040|chassis",
"M179|Direction assistée électrique — couple / capteur|Élevée|Moyen|60000|200000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2008|2027|Direction dure,Voyant direction,Assistance intermittente|Moteur DAE,Capteur couple,Calculateur DAE|Diagnostic DAE,Remplacement colonne/moteur,MAJ logiciel|500|2200|C1A00,U0126|chassis",
"M180|Climatisation — compresseur / fuite réfrigérant|Moyenne|Fréquent|60000|220000||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique|0|2000|2006|2027|Climatisation inefficace,Bruit compresseur,Odeur|Compresseur HS,Fuite condenseur,Recharge insuffisante|Recherche fuite UV,Compresseur,Recharge R134a/R1234yf|250|1600||carrosserie"
];

/* ============ MÉGA-BASE TSB / RAPPELS CIBLÉS ============
   id|réf|type|vérifié(1/0)|marques|modèles|codes|carburants|ch0|ch1|an0|an1|objet|sévérité|date|action|domaine */
const TSB_RAW=[
"T001|PSA-STELLANTIS-2020-012|Rappel|1|peugeot,citroen,ds,opel,vauxhall||EB2|Essence|60|140|2012|2026|Courroie distribution humide — désintégration et casse moteur|CRITIQUE|2020-06-15|Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire. Contrôle VIN.|moteur",
"T002|STELLANTIS-TSB-2026-07-21-001|TSB|1|peugeot,citroen,ds,opel,fiat,alfa_romeo,jeep,abarth,lancia||EB2,GSE,TJet|Essence|60|180|2017|2026|Bougies d'allumage — écartement électrode non conforme|Élevée|2026-07-21|Remplacement GRATUIT des 4 bougies (NGK/Bosch référence constructeur).|moteur",
"T003|FORD-SSM-2020-001|Rappel|1|ford|Fiesta,Focus,Puma,EcoSport,Transit Courier|SFJE|Essence|95|160|2012|2024|Courroie wet belt — désintégration, perte pression huile|CRITIQUE|2020-03-10|Remplacement courroie wet belt + nettoyage circuit. Huile WSS-M2C948-B exclusive.|moteur",
"T004|FORD-19S29|Rappel|1|ford|Fiesta,Focus,EcoSport|SFJE|Essence|95|160|2012|2019|Fuite liquide refroidissement — surchauffe et joint culasse|CRITIQUE|2019-07-20|Remplacement durite dégazage + contrôle circuit, joint culasse si atteint.|moteur",
"T005|FORD-20S31|Rappel|1|ford|Focus,Kuga,Mondeo|JQJA,M8DA|Essence|145|185|2014|2019|Infiltration LDR dans cylindre — bloc moteur|CRITIQUE|2020-06-01|Remplacement bloc court / chemisage selon VIN.|moteur",
"T006|FORD-14S17|Campagne|1|ford|Fiesta,Focus,EcoSport,B-Max|SFJE,Duratec|Essence|90|180|2010|2016|Powershift DPS6 — mécatronique et embrayage sec|CRITIQUE|2014-10-05|Extension garantie mécatronique/embrayage, remplacement selon symptômes.|transmission",
"T007|FORD-22S27|Rappel|1|ford|Kuga|DuratecP|Hybride rechargeable|220|250|2020|2022|Batterie HV PHEV — risque incendie en charge|CRITIQUE|2022-06-23|Remplacement batterie HV. Ne pas charger avant intervention.|batterie",
"T008|FORD-22S47|Rappel|1|ford|Mustang Mach-E|EV|Électrique|260|500|2021|2022|Contacteur HV batterie — perte de puissance|CRITIQUE|2022-09-14|Remplacement boîtier jonction / contacteurs HV.|batterie",
"T009|BMW-EGR-COOLER|Rappel|1|bmw,mini|Série 1,Série 2,Série 3,Série 5,X1,X2,X3,X4,Clubman,Countryman|B47,B57|Diesel|140|400|2014|2026|Refroidisseur EGR fissuré — risque incendie|CRITIQUE|2019-08-15|REMPLACEMENT GRATUIT refroidisseur EGR. Contrôle VIN obligatoire.|emission",
"T010|BMW-N47-CHAIN|Campagne|1|bmw,mini|Série 1,Série 3,Série 5,X1,X3,Série 1 E87,Série 3 E90,X3 E83|N47|Diesel|110|210|2007|2015|Chaîne distribution N47 — allongement côté boîte|CRITIQUE|2013-05-10|Remplacement kit chaîne, guides et tendeur selon bruit/ kilométrage.|moteur",
"T011|VAG-20V-DSG7|Campagne|1|volkswagen,audi,seat,skoda|Polo,Golf,A1,A3,Ibiza,Leon,Fabia,Octavia,T-Roc,Taigo|CHZD,DPCA,DSUA,CZCA|Essence,Diesel|90|155|2008|2020|DSG7 DQ200 — mécatronique / accumulateur|CRITIQUE|2013-03-20|Remplacement mécatronique, mise à jour logiciel, vidange DSG.|transmission",
"T012|VAG-EA211-BELT|Rappel|1|volkswagen,audi,seat,skoda,cupra|Polo,Golf,T-Roc,Taigo,T-Cross,A1,A3,Ibiza,Leon,Fabia,Scala,Kamiq|CHZD,CHY,DLAA|Essence|60|120|2017|2026|Courroie distribution immergée 1.0 TSI|CRITIQUE|2020-09-15|Remplacement préventif kit distribution + huile VW 508 00.|moteur",
"T013|VAG-TPI-15TSI|TSB|1|volkswagen,audi,seat,skoda,cupra|Golf,Polo,T-Roc,Taigo,Tiguan,A3,Q3,Leon,Octavia,Karoq,Formentor|DPCA,DADA|Essence|125|155|2017|2023|1.5 TSI EVO — à-coups à froid (kangaroo)|Élevée|2019-11-08|Mise à jour logiciel ECM (TPI), contrôle injecteurs.|moteur",
"T014|VAG-ID-SOFTWARE|Campagne|1|volkswagen,audi,skoda,cupra|ID.3,ID.4,ID.5,ID.7,Q4 e-tron,Enyaq,Elroq,Born,Tavascan|APP,EV|Électrique|140|350|2020|2026|Logiciel ID/MEB — écrans, 12V, charge|Élevée|2021-04-12|Mise à jour logicielle complète + batterie 12V si faible.|electrique",
"T015|RENAULT-1.2TCE|Campagne|1|renault,dacia,nissan|Clio,Captur,Megane,Kadjar,Duster,Qashqai|H5F|Essence|110|135|2012|2018|1.2 TCe — consommation huile / casse moteur|CRITIQUE|2016-07-01|Remplacement moteur sous conditions, contrôle niveau rapproché.|moteur",
"T016|RENAULT-1.3TCE-BELT|Rappel|1|renault,dacia,nissan,mercedes|Clio,Captur,Megane,Arkana,Duster,Qashqai,Classe A,GLA|H5H,HR13,M282|Essence|110|165|2018|2026|Courroie distribution immergée 1.3 TCe|CRITIQUE|2021-04-20|Contrôle et remplacement préventif courroie + huile RN17.|moteur",
"T017|RENAULT-EDC|Campagne|1|renault,dacia|Clio,Captur,Megane,Kadjar,Sandero,Jogger|H4D,H5H,K9K|Essence,Diesel|90|165|2013|2026|Boîte EDC — mécatronique / double embrayage|Élevée|2017-02-14|Remplacement mécatronique / kit embrayage, adaptation TCM.|transmission",
"T018|RENAULT-ZOE-BATT|Campagne|1|renault|Zoe|R110,R135|Électrique|80|140|2012|2024|Batterie Zoe — dégradation / chargeur caméléon|Élevée|2019-09-05|Test SOH, remplacement chargeur, mise à jour BMS.|batterie",
"T019|MERCEDES-OM651-INJ|Campagne|1|mercedes|Classe C W204,Classe E W212,Classe C,GLC,Vito,Sprinter|OM651|Diesel|130|210|2008|2018|Injecteurs piézo OM651 — défaillance|CRITIQUE|2011-06-18|Remplacement injecteurs + rinçage circuit HP.|moteur",
"T020|MERCEDES-ADBLUE|TSB|1|mercedes,maybach,smart|Classe A,Classe B,Classe C,Classe E,GLA,GLB,GLC,GLE,Vito|OM654,OM608|Diesel|110|270|2016|2026|Système AdBlue / capteurs NOx|Élevée|2021-05-18|Remplacement module AdBlue / capteurs NOx, réinitialisation SCN.|emission",
"T021|TOYOTA-BZ4X-WHEEL|Rappel|1|toyota,subaru,lexus|bZ4X,Solterra,RZ|EV|Électrique|200|350|2022|2024|Boulons de roues — risque de perte de roue|CRITIQUE|2023-06-15|Remplacement moyeux/boulons. Ne pas conduire avant intervention.|chassis",
"T022|HONDA-TAKATA|Rappel|1|honda,toyota,nissan,mazda,subaru,mitsubishi,bmw,ford,chevrolet,mercedes|||||0|2000|2006|2020|Airbag Takata — gonfleur nitrate d'ammonium|CRITIQUE|2015-05-20|REMPLACEMENT GRATUIT gonfleur airbag. Contrôle VIN impératif.|chassis",
"T023|HONDA-1.5T-OIL|TSB|1|honda,acura|Civic,CR-V,HR-V,Integra|L15|Essence|130|200|2016|2022|1.5 Turbo — dilution huile par carburant|CRITIQUE|2018-11-02|Mise à jour ECM, vidanges rapprochées, contrôle niveau.|moteur",
"T024|NISSAN-CVT|Campagne|1|nissan|Qashqai,X-Trail,Juke,Micra,Note|HR16,MR20,HR10|Essence|90|180|2007|2022|CVT JATCO — chaîne / poulies / surchauffe|CRITIQUE|2013-08-11|Extension garantie CVT, remplacement selon symptômes, vidange NS-3.|transmission",
"T025|NISSAN-LEAF-BATT|Campagne|1|nissan|Leaf|EV150,EV218|Électrique|140|220|2011|2022|Batterie Leaf — dégradation capacité|Élevée|2019-01-30|Test SOH, remplacement modules selon capacité résiduelle.|batterie",
"T026|MAZDA-SKYD-DPF|TSB|1|mazda|Mazda3,Mazda6,CX-5,CX-30|SH|Diesel|145|190|2012|2022|2.2 Skyactiv-D — dilution huile / FAP|CRITIQUE|2016-03-22|Mise à jour PCM, vidanges rapprochées, nettoyage admission/FAP.|emission",
"T027|SUBARU-CVT|Campagne|1|subaru|Impreza,Forester,Outback,Crosstrek,Levorg,XV|FB20,FB25|Essence|145|200|2010|2020|CVT Lineartronic — chaîne / convertisseur|Élevée|2017-07-19|Extension garantie CVT, remplacement selon symptômes.|transmission",
"T028|HYUNDAI-KIA-THETA|Rappel|1|hyundai,kia|Tucson,Santa Fe,Sorento,Sonata,Sportage,i40|G4KD,G4KE,G4KJ,G4KH|Essence|150|280|2011|2021|Theta II — coussinets bielles / casse moteur|CRITIQUE|2015-09-25|Remplacement moteur sous campaign après contrôle VIN + analyse huile.|moteur",
"T029|HYUNDAI-KIA-ICCU|Rappel|1|hyundai,kia,genesis|Ioniq 5,Ioniq 6,EV6,EV9,GV60,Electrified G80|EV|Électrique|150|650|2021|2026|ICCU — perte de puissance / charge 800V|CRITIQUE|2024-03-08|Remplacement ICCU + mise à jour BMS, contrôle batterie 12V.|electrique",
"T030|HYUNDAI-KONA-BATT|Rappel|1|hyundai|Kona|EV156,EV218|Électrique|150|220|2018|2022|Batterie LG — risque incendie|CRITIQUE|2020-10-08|Remplacement batterie HV, charge limitée à 80% en attente.|batterie",
"T031|GM-BOLT-BATT|Rappel|1|chevrolet|Bolt EV,Bolt EUV|EV204|Électrique|200|210|2017|2023|Batterie LG — risque incendie en charge|CRITIQUE|2021-08-20|Remplacement modules batterie. Charge limitée 80%, stationner extérieur.|batterie",
"T032|GM-6.2-V8|Rappel|1|chevrolet,gmc,cadillac|Silverado,Sierra,Tahoe,Yukon,Escalade,Camaro,Corvette|LT1,LT2,LT4,L87|Essence|420|700|2020|2026|6.2 V8 — coussinets bielles / débris usinage|CRITIQUE|2025-04-25|Contrôle VIN, remplacement moteur sous campaign.|moteur",
"T033|TESLA-MCU-EMMC|Campagne|1|tesla|Model S,Model X|DUAL,PLAID|Électrique|600|1050|2012|2021|MCU eMMC 8 Go — écran noir / reboot|Élevée|2020-11-10|Remplacement MCU avec upgrade eMMC 64 Go.|carrosserie",
"T034|TESLA-SUSPENSION|Rappel|1|tesla|Model 3,Model Y|RWD,LR,PERF|Électrique|280|520|2017|2024|Bras suspension avant — usure prématurée|Élevée|2021-11-15|Remplacement bras selon VIN, contrôle géométrie.|chassis",
"T035|TESLA-CYBERTRUCK|Rappel|1|tesla|Cybertruck|AWD,CYBERBEAST|Électrique|590|850|2023|2025|Pédale accélérateur / rack direction|CRITIQUE|2024-04-19|Rappels cache pédale + rack direction, mise à jour logiciel.|chassis",
"T036|JLR-INGENIUM-CHAIN|TSB|1|jaguar,land_rover|XE,XF,E-Pace,F-Pace,Discovery Sport,Range Rover Evoque,Defender|Ingenium|Diesel|150|245|2015|2026|Chaîne distribution Ingenium — allongement|CRITIQUE|2019-02-11|Remplacement kit chaîne selon bruit et kilométrage.|moteur",
"T037|JAGUAR-IPACE-BATT|Rappel|1|jaguar|I-Pace|EV400|Électrique|390|410|2018|2024|Batterie HV — surchauffe modules LG|CRITIQUE|2023-05-12|Limitation charge logicielle puis remplacement modules.|batterie",
"T038|VOLVO-T8-BATT|Campagne|1|volvo|XC60,XC90,S60,V60,S90|B4P,T8P|Hybride rechargeable|300|460|2016|2024|Batterie HV T8 — charge / modules|Élevée|2021-08-30|Diagnostic HV, remplacement module selon code.|batterie",
"T039|STELLANTIS-ADBLUE|TSB|1|peugeot,citroen,ds,opel||DV5,DW10|Diesel|90|190|2014|2026|Réservoir / pompe AdBlue — cristallisation|Élevée|2019-04-03|Remplacement module AdBlue, réinitialisation calculateur.|emission",
"T040|STELLANTIS-EAT8|TSB|1|peugeot,citroen,ds,opel|308,3008,5008,508,C5 Aircross,DS 4,DS 7,Astra,Grandland|EB2ADTX,EP6FADTX,DV5RUC,DW10FC|Essence,Diesel,Hybride rechargeable|120|230|2017|2026|EAT8 — à-coups à froid / logiciel TCM|Élevée|2021-01-22|Mise à jour TCM + vidange ATF AW-1.|transmission",
"T041|STELLANTIS-HV-INVERTER|TSB|1|peugeot,citroen,ds,opel|3008,508,C5 Aircross,DS 7,Grandland|EP6FADTXD,EP6PSE|Hybride rechargeable|180|370|2019|2026|Onduleur HV — perte assistance électrique|CRITIQUE|2022-06-10|Diagnostic HV, remplacement onduleur.|batterie",
"T042|STELLANTIS-OBC|TSB|1|peugeot,citroen,ds,opel|e-208,e-2008,ë-C4,Corsa-e,Mokka-e|EV136,EV156|Électrique|130|160|2019|2026|Chargeur embarqué OBC — charge AC impossible|Élevée|2021-11-05|Remplacement OBC, contrôle prise véhicule.|electrique",
"T043|BYD-BMS-COLD|TSB|0|byd|Dolphin,Atto 3,Seal,Seal U,Han,Tang|EV|Électrique|90|550|2021|2026|Batterie LFP Blade — autonomie hivernale / équilibrage|Élevée|2023-12-01|Mise à jour BMS, préconditionnement batterie avant charge DC.|batterie",
"T044|MG-OBC-12V|TSB|0|mg|MG4,MG5,ZS,HS|EV|Électrique|140|450|2019|2026|OBC et batterie 12V — charge AC / voyants|Élevée|2023-05-17|Remplacement OBC / batterie 12V, mise à jour BMS.|electrique",
"T045|CHERY-DCT7|TSB|0|chery,omoda,jetour,exeed,haval|Tiggo 7,Tiggo 8,5,E5,X70,Dashing,H6,Jolion|SQRF4J16,GW4B15|Essence|140|200|2019|2026|DCT 7 rapports — à-coups / logiciel|Élevée|2023-08-22|Mise à jour TCM, contrôle kit embrayage.|transmission",
"T046|VINFAST-SW|Campagne|0|vinfast|VF 6,VF 7,VF 8,VF 9|EV|Électrique|200|450|2022|2026|Logiciel véhicule — écrans / ADAS / charge|Élevée|2024-02-14|Mise à jour OTA complète, recalibration capteurs.|electrique",
"T047|POLESTAR-EX30-SW|Campagne|0|polestar,volvo|Polestar 2,Polestar 3,Polestar 4,EX30,EX90|EV|Électrique|200|550|2020|2027|Logiciel / clé numérique / charge|Élevée|2024-06-03|Mise à jour OTA, remplacement module si nécessaire.|electrique",
"T048|FORD-ECOBLUE-BELT|TSB|1|ford|Transit,Transit Custom,Ranger,Kuga|BCAA,YMAA,EcoBlue|Diesel|105|195|2016|2026|Courroie humide pompe à huile 2.0 EcoBlue|CRITIQUE|2022-01-19|Remplacement courroie pompe huile + nettoyage circuit.|moteur",
"T049|VAG-EA888-OIL|TSB|1|volkswagen,audi,seat,skoda,cupra|Golf,Tiguan,A3,A4,Q3,Q5,Leon,Octavia,Superb,Formentor|CZPB,DKZA,DNNA,DJHA|Essence|180|320|2013|2026|EA888 Gen3 — consommation huile segments|Élevée|2018-05-14|Test compression, remplacement segments selon consommation mesurée.|moteur",
"T050|VAG-EA288-EGR|TSB|1|volkswagen,audi,seat,skoda|Golf,Passat,Tiguan,A3,A4,Q5,Octavia,Superb,Kodiaq|DSRA,DSRB,DSUA,DEU|Diesel|110|205|2012|2026|Refroidisseur / vanne EGR EA288|Élevée|2019-10-07|Remplacement refroidisseur EGR, adaptation calculateur.|emission",
"T051|BMW-B48-VALVECOVER|TSB|0|bmw,mini,toyota|Série 1,Série 3,X1,X3,Z4,Supra,Countryman|B48,B58|Essence|150|400|2015|2026|Cache-culbuteurs / déshuileur — fuite huile|Élevée|2020-04-16|Remplacement cache-culbuteurs complet avec déshuileur intégré.|moteur",
"T052|ZF8HP-SERVICE|TSB|1|bmw,audi,jaguar,land_rover,alfa_romeo,rolls_royce|Série 3,Série 5,X3,X5,A6,A8,Q7,Q8,XF,F-Pace,Discovery,Giulia,Stelvio,Ghost|B48,B58,B47,B57,M256,GME|Essence,Diesel|150|600|2010|2026|ZF 8HP — vidange huile / à-coups|Élevée|2016-09-21|Vidange ZF LifeGuard 8 à 80–120 000 km, mise à jour TCM.|transmission",
"T053|MERCEDES-9G|TSB|1|mercedes|Classe C,Classe E,Classe S,GLC,GLE,GLS,Classe V|M254,M256,OM654|Essence,Diesel|150|450|2013|2026|9G-Tronic — à-coups / logiciel|Élevée|2018-12-04|Vidange 9G ATF, mise à jour TCM SCN.|transmission",
"T054|MERCEDES-48V|TSB|0|mercedes|Classe E,Classe S,GLE,GLS,CLS,AMG GT|M256|Essence|330|450|2017|2026|Système 48V EQ Boost — batterie / RSG|Élevée|2020-07-28|Diagnostic 48V, remplacement batterie ou démarreur-alternateur.|electrique",
"T055|TOYOTA-HSD-BATT|Campagne|1|toyota,lexus|Prius,Corolla,C-HR,RAV4,Camry,UX,NX,RX,ES,LS|2ZR,M20A,A25A|Hybride|110|250|2006|2026|Batterie traction HSD — cellules / ventilateur|Élevée|2018-03-15|Test blocs, nettoyage ventilateur, remplacement modules.|batterie",
"T056|SUZUKI-K14-CHAIN|TSB|0|suzuki|Vitara,S-Cross,Swift|K14,K10|Essence|100|145|2015|2026|Chaîne distribution Boosterjet|Élevée|2021-02-09|Remplacement kit chaîne selon bruit à froid.|moteur",
"T057|DACIA-SPRING-BMS|TSB|0|dacia|Spring|EV45,EV65|Électrique|40|70|2021|2026|BMS / puissance limitée à froid|Élevée|2023-11-20|Mise à jour BMS, préconditionnement, équilibrage cellules.|batterie",
"T058|RENAULT-ETECH-CRABOT|TSB|0|renault,dacia|Clio,Captur,Arkana,Austral,Jogger|H4Me,HR12|Hybride|130|205|2020|2026|Boîte crabot E-Tech — à-coups / actionneurs|Élevée|2022-09-12|Mise à jour calculateur hybride, remplacement boîte si nécessaire.|transmission",
"T059|JEEP-GSE-PHEV|TSB|0|jeep,alfa_romeo|Renegade,Compass,Tonale|GSET4,GSEP,T4P|Essence,Hybride rechargeable|130|280|2018|2026|GSE T4 — turbo / système PHEV|Élevée|2023-04-05|Contrôle turbo, diagnostic HV, mise à jour logiciel.|moteur",
"T060|GENERIC-12V|TSB|0||||Essence,Diesel,Hybride,Hybride rechargeable,Électrique,GPL|0|2500|2006|2027|Batterie 12V auxiliaire — durée de vie 3–5 ans|Élevée|2020-01-01|Remplacement batterie 12V, test alternateur / DC-DC.|electrique"
];

/* ---------- ENTRETIEN ---------- */
const MAINT={
Essence:{oil:"5W30 C3",services:[[30000,["Vidange huile","Filtre à huile","Contrôle niveaux"],[150,250]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle","Bougies","Contrôle freins"],[300,500]],[90000,["Vidange + filtres","Contrôle courroie accessoire"],[200,350]],[120000,["Vidange + filtres","Liquide de frein","Courroie accessoire","Diagnostic"],[400,700]],[150000,["Vidange + filtres","Bougies","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Liquide refroidissement","Amortisseurs"],[400,800]],[200000,["Vidange complète","Distribution","Pompe à eau"],[800,1500]]]},
Diesel:{oil:"5W30 C3 Low SAPS",services:[[30000,["Vidange","Filtres huile + gazole","Contrôles"],[180,280]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle"],[350,550]],[90000,["Vidange + filtres","Contrôle FAP/EGR"],[250,450]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic complet"],[450,800]],[150000,["Vidange + filtres","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Nettoyage FAP","Liquide refroidissement"],[500,1000]],[200000,["Vidange complète","Distribution","Pompe à eau","Injecteurs"],[1000,2000]]]},
Hybride:{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[150,250]],[60000,["Vidange + filtres","Bougies","Contrôle HV"],[300,500]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[400,700]],[180000,["Vidange + filtres","Liquide refroidissement HV"],[450,850]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[600,1200]]]},
Électrique:{oil:"N/A",services:[[30000,["Contrôle général","Liquide de frein","Filtre habitacle"],[100,200]],[60000,["Contrôle batterie HV","Liquide refroidissement","Filtre habitacle"],[150,300]],[120000,["Diagnostic batterie","Liquide de frein","Filtre habitacle"],[200,400]],[180000,["Diagnostic batterie approfondi","Liquide refroidissement"],[250,500]],[200000,["Contrôle majeur","Tous fluides","Diagnostic complet"],[300,600]]]},
"Hybride rechargeable":{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[160,260]],[60000,["Vidange + filtres","Bougies","Contrôle HV + chargeur"],[320,520]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[420,720]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[650,1250]]]},
GPL:{oil:"5W30 C3",services:[[30000,["Vidange","Filtre huile","Contrôle système GPL"],[170,270]],[60000,["Vidange + filtres","Filtre GPL","Bougies"],[330,530]],[120000,["Vidange + filtres","Contrôle réservoir GPL","Liquide frein"],[450,750]],[200000,["Vidange complète","Révision GPL","Distribution"],[900,1600]]]}
};

/* ---------- PARSEURS ---------- */
function parseSeed(){return SEED.map(l=>{const p=l.split("|"),models={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");models[q[0]]={years:[+q[1],+q[2]],seg:q[3],phase:1};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models};});}
const FC={E:"Essence",D:"Diesel",H:"Hybride",P:"Hybride rechargeable",B:"Électrique",G:"GPL"};
function parsePB(){const m={};PB_RAW.forEach(l=>{const i=l.indexOf("|");if(i<0)return;const key=l.slice(0,i),arr=[];
l.slice(i+1).split(",").forEach(s=>{const q=s.split("/");if(q.length<7)return;const cc=+q[0],ch=+q[1],nm=+q[2],f=FC[q[3]]||"Essence";let y0=+q[4],y1=+q[5];if(y0<100)y0+=2000;if(y1<100)y1+=2000;const code=q[6];
arr.push({name:engLabel(cc,ch,f,code),code,family:code.replace(/[0-9].*$/,"")||code,fuel:f,displacement:cc,power:ch,torque:nm,years:[y0,y1],declared:true,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});});
if(arr.length)m[key]=arr;});return m;}
const PB=parsePB();
function L(s){return s?s.split(",").map(x=>x.trim()).filter(Boolean):[];}
function parseFaults(){return FAULT_RAW.map(l=>{const p=l.split("|");
return{id:p[0],name:p[1],severity:p[2],freq:p[3],km:[+p[4],+p[5]],brands:L(p[6]),models:L(p[7]),codes:L(p[8]),fuels:L(p[9]),power:[+p[10],+p[11]],years:[+p[12],+p[13]],
symptoms:L(p[14]),causes:L(p[15]),fix:L(p[16]),cost:[+p[17],+p[18]],dtc:L(p[19]),domain:p[20]||"moteur"};});}
function parseTSB(){return TSB_RAW.map(l=>{const p=l.split("|");
return{id:p[0],ref:p[1],type:p[2],verified:p[3]==="1",brands:L(p[4]),models:L(p[5]),codes:L(p[6]),fuels:L(p[7]),power:[+p[8],+p[9]],years:[+p[10],+p[11]],issue:p[12],severity:p[13],date:p[14],action:p[15],domain:p[16]||"moteur"};});}
const FAULTS=parseFaults(),TSBS=parseTSB();

/* ---------- MATCHING CIBLÉ ---------- */
function codeMatch(codes,e){if(!codes.length)return true;const c=String(e.code||"").toUpperCase();return codes.some(k=>c.startsWith(String(k).toUpperCase()));}
function modelMatch(models,mn){if(!models.length)return true;const m=String(mn).toLowerCase();return models.some(x=>{const t=x.toLowerCase();return m===t||m.includes(t)||t.includes(m);});}
function scopeMatch(o,bid,mn,e){
if(o.brands.length&&!o.brands.includes(bid))return false;
if(!modelMatch(o.models,mn))return false;
if(!codeMatch(o.codes,e))return false;
if(o.fuels.length&&!o.fuels.includes(e.fuel))return false;
const p=e.power||0;if(o.power[1]>0&&(p<o.power[0]||p>o.power[1]))return false;
const y=e.years||[2006,2027];if(y[1]<o.years[0]||y[0]>o.years[1])return false;
return true;}
function faultsFor(bid,mn,e){return FAULTS.filter(f=>scopeMatch(f,bid,mn,e)).map(f=>f.id);}
function tsbFor(bid,mn,e){return TSBS.filter(t=>scopeMatch(t,bid,mn,e));}
function precision(f,bid,mn,e){
const engSpecific=f.codes.length>0||f.power[1]>0&&f.power[1]-f.power[0]<=60;
const modSpecific=f.models.length>0;
const brandSpecific=f.brands.length>0;
if(engSpecific&&modSpecific)return{level:"engine",label:"Motorisation + modèle",w:4};
if(engSpecific)return{level:"engine",label:"Motorisation / puissance",w:3};
if(modSpecific)return{level:"model",label:"Modèle",w:2};
if(brandSpecific)return{level:"brand",label:"Marque",w:1};
return{level:"generic",label:"Transverse",w:0};}

/* ---------- GÉNÉRIQUES ---------- */
function genericEngines(bid,seg,years){const base=seg.replace(/[ehp]$/,""),el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg),out=[];
const mk=(cc,ch,nm,f,c)=>out.push({name:engLabel(cc,ch,f,c),code:c,family:"Générique",fuel:f,displacement:cc,power:ch,torque:nm,years:years.slice(),declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
if(base==="Q"){el?mk(0,8,40,"Électrique","EV8"):mk(500,8,15,"Essence","LMB500");return out;}
if(el){const r=hpRange(bid,seg,"Électrique"),a=Math.max(r[0],Math.min(r[1],136)),b=Math.max(r[0],Math.min(r[1],204));mk(0,a,Math.round(a*1.9),"Électrique","EV"+a);if(b!==a)mk(0,b,Math.round(b*1.6),"Électrique","EV"+b);return out;}
if(base==="V"||base==="W"||base==="P"){mk(1499,95,240,"Diesel","GEN15D");mk(1995,130,330,"Diesel","GEN20D");if(base!=="W")mk(1995,170,400,"Diesel","GEN20DH");return out;}
if(base==="H"||base==="G"){const lo=BRAND_MIN_H[bid]||400;mk(3996,Math.max(lo,600),Math.round(Math.max(lo,600)*1.25),"Essence","GENV8");if(ph)mk(3996,Math.max(lo,780),Math.round(Math.max(lo,780)*1.1),"Hybride rechargeable","GENV8P");return out;}
if(hy||ph){mk(1598,ph?180:140,ph?300:200,ph?"Hybride rechargeable":"Hybride","GENH");if(ph)mk(1598,225,360,"Hybride rechargeable","GENHP");return out;}
if(base==="C"||base==="L"||base==="M"){mk(999,75,120,"Essence","GEN10");mk(1199,100,200,"Essence","GEN12");if(years[0]<=2020)mk(1499,90,220,"Diesel","GEN15D");return out;}
mk(1498,130,230,"Essence","GEN15");mk(1598,150,265,"Essence","GEN16");if(years[0]<=2021)mk(1968,150,340,"Diesel","GEN20D");if(base==="Z"||base==="X")mk(1984,245,370,"Essence","GEN20T");return out;}

/* ---------- BASE ---------- */
function buildBase(){const m={version:"megabase18",ampVersion:0,brands:{},brandsByRegion:{},engines:{},faults:{},faultsByDomain:{},tsb:[],tsbByBrand:{},maintenance:{},stats:{},fichesIntegrated:0};
parseSeed().forEach(b=>{m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.brandsByRegion[b.region]=m.brandsByRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models).forEach(mn=>{const md=b.models[mn];m.brands[b.id].models[mn]={years:md.years,segment:segLabel(md.seg),seg:md.seg,phase:1};
const seg=md.seg,el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg);let list=[];const decl=PB[b.id+">"+mn];
if(decl&&decl.length)decl.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1)return;
const ok=el?d.fuel==="Électrique":ph?(d.fuel==="Hybride rechargeable"||d.fuel==="Hybride"):hy?(d.fuel==="Hybride"||d.fuel==="Hybride rechargeable"):d.fuel!=="Électrique";if(!ok)return;
list.push(Object.assign({},d,{years:[y0,y1],declared:true}));});
if(!list.length)(BFAM[b.id]||[]).forEach(fk=>(FAMS[fk]||[]).forEach(v=>{const f=v[5];
if(el&&f!=="Électrique")return;if(hy&&!el&&f!=="Hybride")return;if(ph&&f!=="Hybride"&&f!=="Hybride rechargeable")return;if(!el&&!hy&&!ph&&f==="Électrique")return;
const y0=Math.max(md.years[0],v[6]||2006,2006),y1=Math.min(md.years[1],v[7]||2027,2027);if(y0>y1)return;
const r=hpRange(b.id,seg,f);if(v[3]<r[0]*.8||v[3]>r[1]*1.1)return;if(!ccOk(v[0],v[2],f))return;if(!ratioOk(f,v[3],v[4]))return;
list.push({name:v[0],code:v[1],family:fk,fuel:f,displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],declared:false,transmission:f==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});}));
if(!list.length)list=genericEngines(b.id,seg,md.years);
const seen={},kept=[];list.forEach(e=>{const k=e.code+"|"+e.power;if(seen[k])return;seen[k]=1;e.faults=faultsFor(b.id,mn,e);e.tsb=tsbFor(b.id,mn,e).map(t=>t.id);kept.push(e);});
m.engines[b.id][mn]=kept;});});
FAULTS.forEach(f=>{m.faults[f.id]=f;(m.faultsByDomain[f.domain]=m.faultsByDomain[f.domain]||[]).push(f);});
TSBS.forEach(t=>{m.tsb.push(t);});
Object.keys(MAINT).forEach(f=>m.maintenance[f]=MAINT[f]);
Object.keys(m.brands).forEach(bid=>{const set=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>set.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>set.has(t.id));});
return m;}

/* ---------- CORRÉLATION ---------- */
function verifyEngine(bid,mn,e){const b=MEGA&&MEGA.brands[bid],md=b&&b.models[mn],checks=[];let sc=0,mx=0;
const add=(n,ok,i,w,soft)=>{mx+=w;if(ok)sc+=w;checks.push({name:n,ok:!!ok,info:i,soft:!!soft});};
if(!b||!md||!e)return{verdict:"INCONNU",score:0,checks:[{name:"Sélection",ok:false,info:"Véhicule incomplet",soft:false}],homolog:[],range:[0,0],declared:false};
const seg=md.seg||"K",declared=!!e.declared;
add("Appartenance au modèle",declared,declared?"Puissance déclarée pour "+b.name+" "+mn:"Dérivé famille marque — à confirmer par VIN",declared?26:14,!declared);
const r=hpRange(bid,seg,e.fuel),inR=e.power>=r[0]*.8&&e.power<=r[1]*1.1;
add("Puissance ↔ segment / marque",inR,e.power+" ch · plage "+Math.round(r[0])+"–"+Math.round(r[1])+" ch ("+segLabel(seg)+")",declared?8:22,declared);
add("Cylindrée ↔ libellé",ccOk(e.name,e.displacement,e.fuel),e.displacement?e.displacement+" cm³ pour « "+e.name+" »":"0 cm³ (électrique)",14);
const el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg);
const fOk=el?e.fuel==="Électrique":ph?(e.fuel==="Hybride rechargeable"||e.fuel==="Hybride"):hy?(e.fuel==="Hybride"||e.fuel==="Hybride rechargeable"):e.fuel!=="Électrique";
add("Carburant ↔ motorisation du modèle",fOk,e.fuel+" · attendu "+segLabel(seg),18);
add("Années ↔ génération",e.years&&e.years[0]>=md.years[0]-1&&e.years[1]<=md.years[1]+1&&e.years[0]<=e.years[1],(e.years||[]).join("–")+" ⊂ "+md.years.join("–"),12);
add("Couple ↔ puissance",ratioOk(e.fuel,e.power,e.torque),e.torque+" Nm / "+e.power+" ch = "+(e.torque/Math.max(1,e.power)).toFixed(2),10);
const fams=BFAM[bid]||[];
add("Code moteur ↔ famille marque",declared||!fams.length||fams.includes(e.family)||e.family==="Générique",e.code+" · famille "+e.family,8,!declared);
add("Cohérence électrique",e.fuel!=="Électrique"||(e.displacement===0&&(e.transmission||[]).every(t=>!/Manuelle/.test(t))),e.fuel==="Électrique"?"0 cm³ + réducteur":"thermique/hybride",6);
const nf2=(e.faults||[]).length,nt=(e.tsb||[]).length;
add("Couverture pannes ciblées",nf2>0,nf2+" panne(s) applicable(s)",10,nf2===0);
add("Couverture TSB/rappels",true,nt+" TSB/rappel(s) applicable(s)",4,true);
const pct=Math.round(100*sc/Math.max(1,mx)),hard=checks.some(c=>!c.ok&&!c.soft);
return{verdict:hard?"INCOHÉRENT":declared?"CONFORME — homologué modèle":"PLAUSIBLE — à confirmer",score:pct,checks,homolog:PB[bid+">"+mn]||[],range:r,declared,faultCount:nf2,tsbCount:nt};}

/* ---------- MÉMOIRE ---------- */
const MegaMemory=(function(){const D="mondiag_megamemory",S="kv",Lk="mondiag_mm_";let p=null;
function open(){if(p)return p;p=new Promise((res,rej)=>{if(!("indexedDB"in window))return rej(new Error("no idb"));const r=indexedDB.open(D,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(S))r.result.createObjectStore(S);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return p;}
function lsSet(k,v){const s=JSON.stringify(v),C=1e5,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(Lk+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(Lk+k+"_n",String(n));}
function lsGet(k){const n=+(localStorage.getItem(Lk+k+"_n")||0);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(Lk+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}}
async function set(k,v){try{const d=await open();await new Promise((res,rej)=>{const t=d.transaction(S,"readwrite");t.objectStore(S).put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error);});return true;}catch(e){try{lsSet(k,v);return true;}catch(e2){return false;}}}
async function get(k){try{const d=await open();return await new Promise((res,rej)=>{const t=d.transaction(S,"readonly"),r=t.objectStore(S).get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}catch(e){return lsGet(k);}}
async function del(k){try{const d=await open();await new Promise(res=>{const t=d.transaction(S,"readwrite");t.objectStore(S).delete(k);t.oncomplete=res;});}catch(e){}for(let i=0;i<80;i++)localStorage.removeItem(Lk+k+"_"+i);localStorage.removeItem(Lk+k+"_n");}
return{set,get,del};})();
window.MegaMemory=MegaMemory;
const MegaBase={get:()=>MEGA,inject:m=>(MEGA=m),brand:id=>(MEGA&&MEGA.brands[id])||null,models:id=>(MEGA&&MEGA.brands[id]&&MEGA.brands[id].models)||{},engines:(b,m)=>(MEGA&&MEGA.engines[b]&&MEGA.engines[b][m])||[],faultsForEngine:e=>(MEGA&&e?(e.faults||[]).map(i=>MEGA.faults[i]).filter(Boolean):[]),tsbForBrand:b=>(MEGA&&MEGA.tsbByBrand[b])||[],maintenanceForFuel:f=>(MEGA&&MEGA.maintenance[f])||null,stats:()=>(MEGA&&MEGA.stats)||null};
window.MegaBase=MegaBase;

/* ---------- FICHES / LOTS ---------- */
function bands(y){const o=[];for(let a=y[0];a<=y[1];a+=4)o.push([a,Math.min(a+3,y[1])]);return o.length?o:[y];}
function buildPlan(m){const eng=[];let total=0;Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{const f=(e.faults||[]).filter(i=>m.faults[i]),bd=bands(e.years),c=f.length*bd.length;if(!c)return;eng.push({b,m:mn,e,faults:f,bands:bd,off:total,count:c});total+=c;})));return{engines:eng,total};}
function makeFiche(bid,mn,e,f,band,i){const b=MEGA.brands[bid],pr=precision(f,bid,mn,e);
const t=TSBS.find(x=>scopeMatch(x,bid,mn,e)&&x.verified&&(x.codes.length||x.models.length));
return{i:i==null?-1:i,id:i==null?"F-"+slug(bid)+"-"+slug(mn)+"-"+f.id:"F-"+String(i+1).padStart(5,"0"),brand:bid,brandName:b?b.name:bid,model:mn,years:band,
engine:{name:e.name,code:e.code,family:e.family,fuel:e.fuel,displacement:e.displacement,power:e.power,torque:e.torque,declared:!!e.declared},
fault:f,precision:pr,verified:!!t,tsbRef:t?t.ref:null,source:t?"Campagne/rappel public "+t.ref:(e.declared?"Puissance homologuée modèle × panne documentée":"Corrélation experte — à confirmer par VIN/TSB"),maintenance:MEGA.maintenance[e.fuel]||null};}
function ficheAt(i){if(!PLAN||i<0||i>=PLAN.total)return null;let lo=0,hi=PLAN.engines.length-1,idx=-1;
while(lo<=hi){const mid=(lo+hi)>>1,en=PLAN.engines[mid];if(i>=en.off&&i<en.off+en.count){idx=mid;break;}i<en.off?hi=mid-1:lo=mid+1;}
if(idx<0)return null;const en=PLAN.engines[idx],l=i-en.off,fi=Math.floor(l/en.bands.length),bi=l%en.bands.length;
return makeFiche(en.b,en.m,en.e,MEGA.faults[en.faults[fi]],en.bands[bi],i);}
window.MD_ficheAt=ficheAt;
function batchState(){try{return JSON.parse(localStorage.getItem(BATCH_KEY))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}}
function setBatch(s){localStorage.setItem(BATCH_KEY,JSON.stringify(s));}
function batchInfo(){const t=PLAN?PLAN.total:0,s=batchState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/BATCH),remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
window.MD_batchInfo=batchInfo;
function statsOf(m,integrated){let nm=0,ne=0,hom=0,spec=0,tsc=0;
Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);
Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;
const ids=e.faults||[];if(ids.some(i=>{const f=m.faults[i];return f&&(f.codes.length||f.models.length);}))spec++;tsc+=(e.tsb||[]).length;})));
return{brands:Object.keys(m.brands).length,models:nm,engines:ne,homolog:hom,faults:Object.keys(m.faults).length,tsb:m.tsb.length,maintenance:Object.keys(m.maintenance).length,fiches:PLAN?PLAN.total:0,fichesIntegrated:integrated||0,enginesSpec:spec,tsbLinks:tsc};}
async function integrateNext(){const base=buildBase();PLAN=buildPlan(base);const s=batchState();s.total=PLAN.total;
const next=Math.min(s.integrated+BATCH,s.total),added=next-s.integrated;s.integrated=next;s.batch++;setBatch(s);
base.fichesIntegrated=next;base.stats=statsOf(base,next);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:next>=s.total,added,state:s,mega:base};}
async function integrateAll(){const base=buildBase();PLAN=buildPlan(base);const s={integrated:PLAN.total,batch:Math.ceil(PLAN.total/BATCH),total:PLAN.total};setBatch(s);
base.fichesIntegrated=s.integrated;base.stats=statsOf(base,s.integrated);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:true,added:s.integrated,state:s,mega:base};}
window.MD_integrateNextBatch=integrateNext;window.MD_integrateAll=integrateAll;
async function repairBase(){localStorage.removeItem(BATCH_KEY);await MegaMemory.del(MEM_KEY);const r=await integrateNext();MEGA.ampVersion=AMPV;await MegaMemory.set(MEM_KEY,MEGA);
fillBrands();fillStats();fillFicheBrands();fillTsbBrands();renderUpdate();renderLive();renderCorrelation();renderTSB();await renderSelfCheck();toast("🛠️ Base réparée : "+nf(MEGA.stats.fiches)+" fiches ciblées",4000);return MEGA;}
window.MD_repairBase=repairBase;
function amplify(m){const rep={relinked:0,retsb:0,recorrelated:0,dedup:0,clamped:0};if(!m||!m.brands)return{mega:m,report:rep,changed:false};
Object.keys(m.engines).forEach(bid=>{const br=m.brands[bid];if(!br)return;Object.keys(m.engines[bid]).forEach(mn=>{const md=br.models[mn];if(!md)return;let list=m.engines[bid][mn];
list.forEach(e=>{if(e.years){const y0=Math.max(e.years[0],md.years[0]),y1=Math.min(e.years[1],md.years[1]);if(y0>y1){e.years=md.years.slice();rep.clamped++;}else if(y0!==e.years[0]||y1!==e.years[1]){e.years=[y0,y1];rep.clamped++;}}
const wf=faultsFor(bid,mn,e),cur=e.faults||[];wf.forEach(i=>{if(!cur.includes(i)){cur.push(i);rep.relinked++;}});e.faults=cur.filter(i=>wf.includes(i));
const wt=tsbFor(bid,mn,e).map(t=>t.id),ct=e.tsb||[];wt.forEach(i=>{if(!ct.includes(i)){ct.push(i);rep.retsb++;}});e.tsb=wt;
if(!e.declared){const r=hpRange(bid,md.seg,e.fuel);if(e.power>r[1]*1.25||e.power<r[0]*.6||!ccOk(e.name,e.displacement,e.fuel))rep.recorrelated++;}});
if(rep.recorrelated){const decl=PB[bid+">"+mn];if(decl&&decl.length){const el=/e$/.test(md.seg),ph=/p$/.test(md.seg),hy=/h$/.test(md.seg),nl=[];
decl.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1)return;
const ok=el?d.fuel==="Électrique":ph?(d.fuel==="Hybride rechargeable"||d.fuel==="Hybride"):hy?(d.fuel==="Hybride"||d.fuel==="Hybride rechargeable"):d.fuel!=="Électrique";if(!ok)return;
const en=Object.assign({},d,{years:[y0,y1],declared:true});en.faults=faultsFor(bid,mn,en);en.tsb=tsbFor(bid,mn,en).map(t=>t.id);nl.push(en);});
if(nl.length)list=nl;}else list=genericEngines(bid,md.seg,md.years).map(e=>{e.faults=faultsFor(bid,mn,e);e.tsb=tsbFor(bid,mn,e).map(t=>t.id);return e;});}
const seen={};m.engines[bid][mn]=list.filter(e=>{const k=e.code+"|"+e.power;if(seen[k]){rep.dedup++;return false;}seen[k]=1;return true;});});});
m.tsbByBrand={};Object.keys(m.brands).forEach(bid=>{const set=new Set();Object.keys(m.engines[bid]).forEach(mn=>m.engines[bid][mn].forEach(e=>(e.tsb||[]).forEach(i=>set.add(i))));m.tsbByBrand[bid]=TSBS.filter(t=>set.has(t.id));});
PLAN=buildPlan(m);m.stats=statsOf(m,m.fichesIntegrated||0);m.ampVersion=AMPV;
return{mega:m,report:rep,changed:Object.values(rep).some(v=>v>0)};}
window.MD_amplify=amplify;
function amplifyIfNeeded(m){if(!m)return{mega:null,changed:false,report:null};if(m.ampVersion===AMPV&&PLAN)return{mega:m,changed:false,report:null};return Object.assign({changed:true},amplify(m));}
window.MD_amplifyIfNeeded=amplifyIfNeeded;

/* ---------- AUTH / TIERS ---------- */
function regLoadLocal(){try{const r=JSON.parse(localStorage.getItem(REG_KEY));if(r&&r.users)REG=r;}catch(e){}try{const p=JSON.parse(localStorage.getItem(PUB_KEY));if(p)PUB=p;}catch(e){}}
function regSaveLocal(){try{localStorage.setItem(REG_KEY,JSON.stringify(REG));localStorage.setItem(PUB_KEY,JSON.stringify(PUB));}catch(e){}bcast({t:"reg"});}
async function regLoad(){regLoadLocal();if(db){try{const s=await db.collection("tiers").get(),u=[];s.forEach(d=>u.push(Object.assign({id:d.id},d.data())));if(u.length)REG.users=u;const m=await db.collection("meta").doc("publication").get();if(m.exists)PUB=Object.assign({rev:0,ts:0,note:""},m.data());}catch(e){}}return REG;}
async function regSave(){regSaveLocal();if(db){try{const b=db.batch();REG.users.forEach(u=>b.set(db.collection("tiers").doc(u.id),u));b.set(db.collection("meta").doc("publication"),PUB);await b.commit();}catch(e){}}}
async function tierLogin(n){const name=String(n||"").trim();if(name.length<2)return{ok:false,msg:"Prénom invalide."};await regLoad();const id=slug(name);let u=REG.users.find(x=>x.id===id);
if(!u){u={id,name,status:"pending",ts:Date.now(),at:null};REG.users.push(u);regLog("Demande : "+name);await regSave();return{ok:false,pending:true,msg:"📨 Demande envoyée à l'administrateur."};}
if(u.status==="pending")return{ok:false,pending:true,msg:"⏳ En attente de validation."};
if(u.status==="granted"){u.at=Date.now();await regSave();return{ok:true,user:u};}
return{ok:false,msg:"🚫 Accès "+(u.status==="revoked"?"RÉVOQUÉ":"REFUSÉ")+"."};}
async function handleLogin(){const u=document.getElementById("loginUsername").value.trim(),p=document.getElementById("loginPassword").value,msg=document.getElementById("loginMessage");
if(!u||!p){msg.innerHTML='<div class="alert alert-danger">Champs requis</div>';return;}
if(u.toLowerCase()===deob(A_U)){if(p!==deob(A_P)){msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>';return;}currentUser={id:"admin",name:"Administrateur",role:"admin"};isAdmin=true;isTier=false;enterApp();return;}
if(p!==deob(T_P)){msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>';return;}
const r=await tierLogin(u);if(r.ok){currentUser={id:r.user.id,name:r.user.name,role:"tier"};isAdmin=false;isTier=true;enterApp();}else msg.innerHTML='<div class="alert alert-'+(r.pending?"warning":"danger")+'">'+esc(r.msg)+"</div>";}
async function showAccessRequest(){const n=prompt("Votre prénom :");if(!n)return;const p=prompt("Mot de passe :");if(p!==deob(T_P)){toast("❌ Identifiants incorrects");return;}const r=await tierLogin(n);toast(r.ok?"✅ Accès accordé":r.msg,4000);}
function enterApp(){document.getElementById("loginSection").classList.add("hidden");document.getElementById("mainApp").classList.remove("hidden");
document.getElementById("currentUserDisplay").textContent=currentUser.name;const b=document.getElementById("userBadge");
b.textContent=isAdmin?"Administrateur":"Tiers (lecture seule)";b.style.background=isAdmin?"linear-gradient(120deg,#f59e0b,#ef4444)":"linear-gradient(120deg,#a3e635,#22d3ee)";b.style.color="#04121c";
document.querySelectorAll(".admin-only").forEach(el=>el.classList.toggle("hidden",!isAdmin));window.__MD_IS_ADMIN=isAdmin;gateIO();
if(isAdmin){renderTiers();renderAdminStats();}if(isTier)startWatchdog();checkPublication();renderSelfCheck();renderLive();renderCorrelation();renderHistory();renderTSB();}
function logout(){currentUser=null;isAdmin=false;isTier=false;window.__MD_IS_ADMIN=false;if(watchdog){clearInterval(watchdog);watchdog=null;}
document.querySelectorAll(".admin-only").forEach(el=>el.classList.add("hidden"));document.getElementById("mainApp").classList.add("hidden");document.getElementById("loginSection").classList.remove("hidden");
document.getElementById("loginUsername").value="";document.getElementById("loginPassword").value="";document.getElementById("loginMessage").innerHTML="";}
function startWatchdog(){if(watchdog)clearInterval(watchdog);watchdog=setInterval(async()=>{if(!isTier||!currentUser)return;await regLoad();const u=REG.users.find(x=>x.id===currentUser.id);if(!u||u.status!=="granted"){toast("🚫 Accès révoqué. Déconnexion.",4000);logout();}},12000);}
function renderAdminStats(){const el=document.getElementById("adminStats");if(!el)return;const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked"||u.status==="denied").length;
el.innerHTML='<div class="stat-grid"><div class="stat"><b>'+g+'</b>Autorisés</div><div class="stat"><b>'+p+'</b>En attente</div><div class="stat"><b>'+r+'</b>Révoqués</div><div class="stat"><b>'+(PUB.rev||0)+"</b>Révision</div></div>";
const pr=document.getElementById("pubRev");if(pr)pr.textContent="Révision actuelle : "+(PUB.rev||0);}
function renderTiers(){const el=document.getElementById("tiersTable");if(!el)return;if(!REG.users.length){el.innerHTML='<div class="alert alert-info">Aucun tiers.</div>';return;}
el.innerHTML=REG.users.map(u=>'<div class="hist-row" style="cursor:default"><div class="grow"><b>'+esc(u.name)+"</b> · "+(u.status==="granted"?"✅ Autorisé":u.status==="pending"?"⏳ En attente":"🚫 Révoqué")+" · "+new Date(u.ts).toLocaleDateString("fr-FR")+"</div><div>"+
(u.status!=="granted"?'<button class="btn btn-success" style="padding:6px 12px" onclick="tierGrant(\''+esc(u.id)+'\')">Autoriser</button>':'<button class="btn btn-danger" style="padding:6px 12px" onclick="tierRevoke(\''+esc(u.id)+'\')">Révoquer</button>')+
' <button class="btn btn-secondary" style="padding:6px 12px" onclick="tierDelete(\''+esc(u.id)+'\')">Suppr.</button></div></div>').join("");}
async function tierGrant(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="granted";u.at=null;regLog("Autorisé : "+u.name);await regSave();renderTiers();renderAdminStats();toast("✅ Autorisé : "+u.name);}
async function tierRevoke(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="revoked";regLog("Révoqué : "+u.name);await regSave();renderTiers();renderAdminStats();toast("🚫 Révoqué : "+u.name);}
async function tierDelete(id){await regLoad();REG.users=REG.users.filter(x=>x.id!==id);await regSave();renderTiers();renderAdminStats();toast("🗑️ Supprimé");}
async function publishToTiers(note){if(!isAdmin){toast("❌ Réservé admin");return;}PUB.rev=(PUB.rev||0)+1;PUB.ts=Date.now();PUB.note=note||"";await regSave();bcast({t:"pub",rev:PUB.rev});renderAdminStats();toast("📡 Diffusé rév "+PUB.rev,3500);}
function publishPrompt(){const n=prompt("Note de diffusion :","Méga-base pannes & TSB ciblés");if(n===null)return;publishToTiers(n);}
async function checkPublication(){await regLoad();const l=+(localStorage.getItem(REV_KEY)||0);if((PUB.rev||0)>l){localStorage.setItem(REV_KEY,String(PUB.rev));await applyUpdateBatch("Diffusion admin rév "+PUB.rev);return true;}return false;}
window.MD_publishToTiers=publishToTiers;window.MD_publishPrompt=publishPrompt;
function gateIO(){if(window.__GATED)return;const eJ=window.MD_exportJSON,eC=window.MD_exportCSV,iJ=window.MD_importJSON,iC=window.MD_importCSV;
window.MD_exportJSON=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eJ&&eJ();};
window.MD_exportCSV=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eC&&eC();};
window.MD_importJSON=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iJ&&iJ(el);};
window.MD_importCSV=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iC&&iC(el);};
window.__GATED=true;}
window.MD_exportJSON=function(){if(!MEGA){toast("❌ Base vide");return;}dl("mondiag_megabase.json",JSON.stringify(MEGA),"application/json");toast("✅ Export JSON");};
window.MD_exportCSV=function(){if(!MEGA){toast("❌ Base vide");return;}const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","pannes","tsb"]];
Object.keys(MEGA.engines).forEach(b=>Object.keys(MEGA.engines[b]).forEach(mn=>MEGA.engines[b][mn].forEach(e=>rows.push([MEGA.brands[b].name,mn,e.name,e.code,e.fuel,e.power,e.torque,e.displacement,e.years.join("-"),e.declared?"homologué":"dérivé",(e.faults||[]).length,(e.tsb||[]).length]))));
dl("mondiag_motorisations.csv",csv(rows),"text/csv");toast("✅ Export CSV");};
window.MD_importJSON=function(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");
MEGA=m;PLAN=buildPlan(m);MEGA.stats=statsOf(m,m.fichesIntegrated||0);await MegaMemory.set(MEM_KEY,m);MegaBase.inject(m);fillBrands();fillStats();fillFicheBrands();fillTsbBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();renderTSB();await renderSelfCheck();toast("✅ Import appliqué — audits disponibles");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);};
window.MD_importCSV=function(el){if(el)el.value="";toast("❌ Import CSV non disponible : utilisez Import JSON");};

/* ---------- MAJ ---------- */
function updateInfo(){const last=+(localStorage.getItem(KEY_LAST)||0),auto=localStorage.getItem(KEY_AUTO)!=="0",now=Date.now();return{last,auto,next:last?last+INTERVAL:now,due:now>=(last?last+INTERVAL:now)};}
function setAuto(v){localStorage.setItem(KEY_AUTO,v?"1":"0");renderUpdate();toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}
function renderUpdate(){const i=updateInfo(),Lk=document.getElementById("updLast"),N=document.getElementById("updNext"),A=document.getElementById("updAutoToggle"),S=document.getElementById("updStatus");
if(Lk)Lk.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";if(N)N.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";if(A)A.checked=i.auto;
if(S){S.className="alert "+(i.due?"alert-warning":"alert-success");S.innerHTML=i.due?"⚠️ Mise à jour disponible.":"✅ À jour — prochaine auto dans "+Math.max(0,Math.ceil((i.next-Date.now())/864e5))+" j.";}
const el=document.getElementById("batchReport");if(el){const b=batchInfo();
el.innerHTML='<div class="alert '+(b.remaining===0?"alert-success":"alert-info")+'"><b>🧬 Lots de '+BATCH+' fiches</b><br>Lot <b>'+b.batch+"</b>/"+b.batchesTotal+" — <b>"+nf(b.integrated)+"</b>/"+nf(b.total)+" (<b>"+b.percent+"%</b>)"+(b.remaining>0?"<br>Reste <b>"+nf(b.remaining)+"</b> fiches.":"<br>✅ Méga-base complète intégrée.")+'</div><div style="background:var(--ink2);border:1px solid var(--line);border-radius:10px;height:14px;overflow:hidden;margin:8px 0"><div style="width:'+b.percent+'%;height:100%;background:var(--grad-a)"></div></div>';}}
async function applyUpdateBatch(label){toast("🧬 "+label+" : +"+BATCH+" fiches…");let r=await integrateNext();
if(!r.mega||!r.mega.stats||!r.mega.stats.brands){await repairBase();r={mega:MEGA,state:batchState(),added:0,done:false};}
const a=amplify(r.mega);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);localStorage.setItem(KEY_LAST,String(Date.now()));
fillBrands();fillStats();fillFicheBrands();fillTsbBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();renderTSB();await renderSelfCheck();
toast(r.done?"✅ Méga-base COMPLÈTE : "+nf(MEGA.stats.fiches)+" fiches":"✅ +"+r.added+" fiches — intégré "+nf(MEGA.stats.fichesIntegrated),4000);return r;}
async function forceUpdate(){await applyUpdateBatch("MAJ manuelle");}
async function checkAuto(){const i=updateInfo();if(i.auto&&i.due){await applyUpdateBatch("MAJ auto 15 j");return;}renderUpdate();}
async function integrateAllNow(){if(!window.__MD_IS_ADMIN){toast("❌ Réservé admin");return;}toast("⏩ Intégration totale…");const r=await integrateAll();const a=amplify(r.mega);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);
localStorage.setItem(KEY_LAST,String(Date.now()));fillBrands();fillStats();fillFicheBrands();fillTsbBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();renderTSB();await renderSelfCheck();toast("✅ Complet : "+nf(MEGA.stats.fiches)+" fiches ciblées",4000);}
async function runMaintenance(){toast("🩺 Vérification + amplification…");if(!MEGA||!MEGA.stats||!MEGA.stats.brands)await repairBase();
const a=amplify(MEGA);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);fillBrands();fillStats();renderUpdate();renderFiches();renderLive();renderCorrelation();renderTSB();
const sc=await renderSelfCheck();runCorrelationAudit();runCoverageAudit();toast("🧩 "+a.report.relinked+" pannes recorrelées · "+a.report.retsb+" TSB reciblés",4200);return sc;}
setInterval(()=>{checkAuto();},6*3600*1000);
window.MD_setAuto=setAuto;window.MD_renderUpdatePanel=renderUpdate;window.MD_forceUpdate=forceUpdate;window.MD_checkAutoUpdate=checkAuto;window.MD_integrateAllNow=integrateAllNow;window.MD_runMaintenance=runMaintenance;window.MD_applyUpdateBatch=applyUpdateBatch;

/* ---------- PDF ---------- */
function pdfDoc(title){const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,M=14;let y=20;
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text(title,M,8);
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*.45;});y+=1.5;};
return{doc,line};}
function pdfFiche(f){if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF absent");return;}
const{doc,line}=pdfDoc("MON DIAG — FICHE "+f.id);
line("Source : "+f.source,9);line("Précision du ciblage : "+f.precision.label,10,"bold",[20,140,90]);if(f.tsbRef)line("Référence campagne : "+f.tsbRef,10,"bold",[200,30,30]);
line("VÉHICULE",12,"bold",[245,158,11]);line(f.brandName+" "+f.model+" ("+f.years[0]+"–"+f.years[1]+")",11,"bold");
line("Motorisation : "+f.engine.name+" · "+f.engine.code+" · "+f.engine.fuel+" · "+f.engine.displacement+" cm³ · "+f.engine.power+" ch / "+f.engine.torque+" Nm · "+(f.engine.declared?"homologuée":"dérivée"),10);
line("PANNE DOCUMENTÉE",12,"bold",[245,158,11]);line(f.fault.name+" ["+f.fault.severity+"] · "+f.fault.freq,11,"bold");
line("Km indicatif : "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1]),10);
line("Ciblage : marques "+(f.fault.brands.join(", ")||"toutes")+" | modèles "+(f.fault.models.join(", ")||"tous")+" | codes "+(f.fault.codes.join(", ")||"tous")+" | ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes"),9);
line("Symptômes : "+(f.fault.symptoms||[]).join(", "),10);line("Causes : "+(f.fault.causes||[]).join(", "),10);line("Solutions : "+(f.fault.fix||[]).join(", "),10);
line("Coût : "+f.fault.cost[0]+"–"+f.fault.cost[1]+" €",10);if(f.fault.dtc&&f.fault.dtc.length)line("DTC : "+f.fault.dtc.join(", "),10);
const ts=tsbFor(f.brand,f.model,Object.assign({},f.engine,{years:f.years}));
if(ts.length){line("TSB / RAPPELS APPLICABLES",12,"bold",[245,158,11]);ts.forEach(t=>line("• "+t.ref+" ["+t.type+(t.verified?" — vérifié":" — interne")+"] "+t.issue+" → "+t.action,9));}
if(f.maintenance){line("ENTRETIEN "+f.engine.fuel,12,"bold",[245,158,11]);f.maintenance.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
doc.save("MonDiag_"+f.id.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF fiche téléchargé");}
window.MD_fichePDF=i=>{const f=ficheAt(i);f?pdfFiche(f):toast("❌ Fiche introuvable");};
window.MD_fichePDFobj=f=>f?pdfFiche(f):toast("❌ Fiche introuvable");
function generatePDF(){const d=currentDiagnostic;if(!d){toast("❌ Analysez d'abord un diagnostic");return;}const a=ANALYSIS||{faults:[],tsbs:[],plan:null,conclusion:""};
if(!(window.jspdf&&window.jspdf.jsPDF)){const w=window.open("","_blank");if(!w){toast("❌ Pop-up bloquée");return;}
w.document.write("<html><body onload='print()'><h1>MON DIAG</h1><p>"+esc(d.brandLabel)+" "+esc(d.model)+"</p><p>"+esc(d.symptoms)+"</p><ul>"+a.faults.map(f=>"<li>"+esc(f.name)+"</li>").join("")+"</ul><p>"+esc(a.conclusion)+"</p></body></html>");w.document.close();return;}
const{doc,line}=pdfDoc("MON DIAG — RAPPORT DE DIAGNOSTIC");
line("Date : "+new Date().toLocaleString("fr-FR")+" · Par : "+(currentUser?currentUser.name:"—"),9);
line("VÉHICULE",12,"bold",[245,158,11]);line((d.brandLabel||d.brand)+" "+d.model+" — "+(d.engineLabel||"—"),10);
if(d.correlation)line("Corrélation puissances : "+d.correlation.verdict+" ("+d.correlation.score+"%)",10,"bold",d.correlation.verdict==="INCOHÉRENT"?[200,30,30]:[20,140,90]);
if(d.vin)line("VIN : "+d.vin,10);line("SYMPTÔMES",12,"bold",[245,158,11]);line(d.symptoms||"—",10);
if(d.dtcCodes.length){line("DTC",12,"bold",[245,158,11]);line(d.dtcCodes.join(", "),10);}
line("PANNES CIBLÉES",12,"bold",[245,158,11]);
a.faults.length?a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",10,"bold");line("  Causes : "+(f.causes||[]).join(", "),9);line("  Solutions : "+(f.fix||[]).join(", "),9);line("  Coût : "+f.cost[0]+"–"+f.cost[1]+" €",9);}):line("Aucune.",10);
line("TSB / RAPPELS CIBLÉS",12,"bold",[245,158,11]);a.tsbs.length?a.tsbs.forEach(t=>{line("• "+t.ref+" ["+t.type+(t.verified?" vérifié":" interne")+"] — "+t.issue,10);line("  Action : "+t.action,9);}):line("Aucun.",10);
if(a.plan){line("ENTRETIEN 200 000 km",12,"bold",[245,158,11]);a.plan.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
line("CONCLUSION",12,"bold",[245,158,11]);line(a.conclusion||"",10);
doc.save("MonDiag_"+slug(d.model||"rapport")+"_"+Date.now()+".pdf");toast("✅ PDF téléchargé");}
window.MD_generatePDF=generatePDF;
function correlationPDF(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=currentEngine();
if(!bid||!mn||!e){toast("⚠️ Sélection incomplète");return;}const v=verifyEngine(bid,mn,e);
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF absent");return;}
const{doc,line}=pdfDoc("MON DIAG — CORRÉLATION & CIBLAGE");
line("Véhicule : "+MEGA.brands[bid].name+" "+mn,12,"bold",[245,158,11]);
line("Motorisation : "+e.name+" · "+e.code+" · "+e.fuel+" · "+e.displacement+" cm³ · "+e.power+" ch / "+e.torque+" Nm",10);
line("Verdict : "+v.verdict+" — score "+v.score+"%",12,"bold",v.verdict==="INCOHÉRENT"?[200,30,30]:v.declared?[20,140,90]:[180,120,10]);
line("Couverture : "+v.faultCount+" panne(s) ciblée(s) · "+v.tsbCount+" TSB/rappel(s)",10,"bold");
line("CONTRÔLES",12,"bold",[245,158,11]);v.checks.forEach(c=>line((c.ok?"[OK] ":c.soft?"[ATTENTION] ":"[ÉCHEC] ")+c.name+" : "+c.info,9));
if(v.homolog.length){line("PUISSANCES HOMOLOGUÉES",12,"bold",[245,158,11]);v.homolog.forEach(d=>line("• "+d.name+" · "+d.code+" · "+d.power+" ch / "+d.torque+" Nm · "+d.years.join("–"),9));}
doc.save("MonDiag_Correlation_"+slug(mn)+".pdf");toast("✅ PDF corrélation téléchargé");}
window.MD_correlationPDF=correlationPDF;

/* ---------- SÉLECTEURS / LIVE ---------- */
function currentEngine(){const es=document.getElementById("engineSelect"),s=es&&es.selectedOptions[0];return s&&s.dataset.engine?JSON.parse(s.dataset.engine):null;}
function onBrand(){const bid=document.getElementById("brandSelect").value,ms=document.getElementById("modelSelect"),es=document.getElementById("engineSelect");
ms.innerHTML='<option value="">--</option>';es.innerHTML='<option value="">--</option>';if(!bid){renderLive();renderCorrelation();return;}
const models=MegaBase.models(bid);Object.keys(models).forEach(mn=>{const m=models[mn],o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+") "+m.segment;ms.appendChild(o);});renderLive();renderCorrelation();}
function onModel(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,es=document.getElementById("engineSelect");
es.innerHTML='<option value="">--</option>';if(!bid||!mn){renderLive();renderCorrelation();return;}
MegaBase.engines(bid,mn).forEach(e=>{const o=document.createElement("option");o.value=e.code;o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")"+(e.declared?" ✔":"")+" · "+(e.faults||[]).length+" pannes";o.dataset.engine=JSON.stringify(e);es.appendChild(o);});renderLive();renderCorrelation();}
function onEngine(){renderLive();renderCorrelation();}
window.MD_onBrand=onBrand;window.MD_onModel=onModel;window.MD_onEngine=onEngine;
function regFiche(f){const k="f"+(++FREGN);FREG[k]=f;return k;}
function ficheCard(f,full){const k=regFiche(f),cls=f.fault.severity==="CRITIQUE"?"crit":f.fault.severity==="Élevée"?"elev":"";
const pc={engine:"e",model:"m",brand:"p",generic:"g"}[f.precision.level]||"g";
return '<div class="fiche-card '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" ("+f.years[0]+"–"+f.years[1]+") · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b></h5>"+
'<span class="sev '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+'</span> <span class="tag '+pc+'">🎯 '+esc(f.precision.label)+"</span>"+(f.engine.declared?'<span class="tag v">✔ homologué</span>':'<span class="tag g">à confirmer</span>')+(f.verified?'<span class="tag v">📋 '+esc(f.tsbRef)+"</span>":"")+
'<p style="color:var(--mist);font-size:.8em">'+esc(f.fault.freq)+" · km "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1])+" · "+esc(f.fault.domain)+"</p>"+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+
(full?"<p><b>Symptômes :</b> "+esc((f.fault.symptoms||[]).join(", "))+"</p><p><b>Causes :</b> "+esc((f.fault.causes||[]).join(", "))+"</p><p><b>Solutions :</b> "+esc((f.fault.fix||[]).join(", "))+"</p><p><b>Coût :</b> "+f.fault.cost[0]+"–"+f.fault.cost[1]+" € · <b>DTC :</b> "+esc((f.fault.dtc||[]).join(", ")||"—")+"</p><p><b>Ciblage :</b> codes "+esc(f.fault.codes.join(", ")||"tous")+" · ch "+(f.fault.power[1]?f.fault.power.join("–"):"toutes")+" · années "+f.fault.years.join("–")+"</p>":"")+
"<p><b>Source :</b> "+esc(f.source)+"</p>"+
'<div class="row"><button class="btn btn-ghost" style="padding:6px 12px" onclick="MD_openReg(\''+k+'\')">🔍 Détail</button><button class="btn btn-secondary" style="padding:6px 12px" onclick="MD_pdfReg(\''+k+'\')">📄 PDF</button></div></div>';}
function openReg(k){const f=FREG[k];if(f)openDrawer(f);}
function pdfReg(k){const f=FREG[k];if(f)pdfFiche(f);}
window.MD_openReg=openReg;window.MD_pdfReg=pdfReg;
function openDrawer(f){const b=document.getElementById("drawerBody"),d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(!b||!d)return;
const eObj=Object.assign({},f.engine,{years:f.years,transmission:f.engine.fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
const v=verifyEngine(f.brand,f.model,eObj),ts=tsbFor(f.brand,f.model,eObj);
b.innerHTML="<h3 style='color:var(--cyan)'>"+esc(f.id)+"</h3>"+ficheCard(f,true)+
'<div class="panel"><h4>🎯 Corrélation puissance</h4><p style="color:var(--mist)">'+esc(v.verdict)+" — <b style='color:var(--sand)'>"+v.score+"%</b></p>"+v.checks.map(c=>'<p style="color:var(--mist);font-size:.85em">'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+" : "+esc(c.info)+"</p>").join("")+"</div>"+
(ts.length?'<div class="panel"><h4>📋 TSB & rappels ciblés ('+ts.length+')</h4>'+ts.map(t=>'<p style="color:var(--mist);font-size:.86em;margin:8px 0"><b style="color:'+(t.severity==="CRITIQUE"?"var(--bad)":"var(--warn)")+'">'+esc(t.ref)+"</b> ["+esc(t.type)+(t.verified?" · vérifié":" · interne")+"] "+esc(t.issue)+"<br><i>"+esc(t.action)+"</i></p>").join("")+"</div>":"")+
(f.maintenance?"<div class='panel'><h4>🔧 Entretien "+esc(f.engine.fuel)+"</h4>"+f.maintenance.services.map(s=>"<p style='color:var(--mist)'><b style='color:var(--cyan)'>"+nf(s[0])+" km</b> : "+esc(s[1].join(", "))+" ("+s[2][0]+"–"+s[2][1]+" €)</p>").join("")+"</div>":"");
d.classList.add("open");if(s)s.classList.add("on");}
function closeDrawer(){const d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("on");}
window.MD_closeDrawer=closeDrawer;window.MD_openDrawer=openDrawer;
function renderLive(){const wrap=document.getElementById("liveFiches"),cnt=document.getElementById("liveCount");if(!wrap)return;
const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=currentEngine();
if(!bid||!mn||!e){wrap.innerHTML='<div class="alert alert-info">Sélectionnez marque → modèle → motorisation.</div>';if(cnt)cnt.textContent="";return;}
const dom=(document.getElementById("liveDomain")||{}).value||"",scope=(document.getElementById("liveScope")||{}).value||"",sort=(document.getElementById("liveSort")||{}).value||"spec";
let list=faultsFor(bid,mn,e).map(i=>MEGA.faults[i]).filter(Boolean).map(f=>({f,pr:precision(f,bid,mn,e)}));
if(dom)list=list.filter(x=>x.f.domain===dom);
if(scope)list=list.filter(x=>x.pr.level===scope);
list.sort((a,b)=>sort==="cost"?b.f.cost[1]-a.f.cost[1]:sort==="km"?a.f.km[0]-b.f.km[0]:sort==="sev"?(SEVW[b.f.severity]||0)-(SEVW[a.f.severity]||0):(b.pr.w-a.pr.w)||(SEVW[b.f.severity]||0)-(SEVW[a.f.severity]||0));
const nEng=list.filter(x=>x.pr.level==="engine").length,nMod=list.filter(x=>x.pr.level==="model").length,nBrd=list.filter(x=>x.pr.level==="brand").length,nGen=list.filter(x=>x.pr.level==="generic").length;
if(cnt)cnt.innerHTML=list.length+" panne(s) · <span class='tag e'>"+nEng+" motorisation</span><span class='tag m'>"+nMod+" modèle</span><span class='tag p'>"+nBrd+" marque</span><span class='tag g'>"+nGen+" transverse</span>";
wrap.innerHTML=list.length?list.map(x=>ficheCard(makeFiche(bid,mn,e,x.f,e.years,null),true)).join(""):'<div class="alert alert-warning">Aucune panne pour ce filtre.</div>';}
window.MD_renderLiveFiches=renderLive;

/* ---------- TSB VIEW ---------- */
function fillTsbBrands(){const sel=document.getElementById("tsbBrand");if(!sel||!MEGA)return;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(MEGA.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});}
function renderTSB(){const el=document.getElementById("tsbList"),info=document.getElementById("tsbInfo");if(!el)return;
const bid=(document.getElementById("tsbBrand")||{}).value||"",q=((document.getElementById("tsbSearch")||{}).value||"").toLowerCase(),ty=(document.getElementById("tsbType")||{}).value||"";
let list=TSBS.slice();
if(bid)list=list.filter(t=>!t.brands.length||t.brands.includes(bid));
if(ty)list=list.filter(t=>t.type===ty);
if(q)list=list.filter(t=>(t.ref+" "+t.issue+" "+t.action+" "+t.models.join(" ")+" "+t.codes.join(" ")+" "+t.brands.join(" ")).toLowerCase().includes(q));
list.sort((a,b)=>(SEVW[b.severity]||0)-(SEVW[a.severity]||0)||b.date.localeCompare(a.date));
if(info)info.innerHTML=list.length+" TSB/rappel(s) · <span class='tag v'>"+list.filter(t=>t.verified).length+" vérifiés</span><span class='tag g'>"+list.filter(t=>!t.verified).length+" internes à confirmer</span>";
el.innerHTML=list.length?list.map(t=>{const k="t"+t.id;FREG[k]=t;
return '<div class="fiche-card '+(t.severity==="CRITIQUE"?"crit":"elev")+'"><h5>'+esc(t.ref)+' <span class="sev '+esc(t.severity)+'">'+esc(t.severity)+'</span> <span class="tag '+(t.verified?"v":"g")+'">'+esc(t.type)+(t.verified?" · vérifié":" · interne")+'</span></h5>'+
"<p><b>Objet :</b> "+esc(t.issue)+"</p><p><b>Action :</b> "+esc(t.action)+"</p>"+
"<p><b>Ciblage :</b> marques "+esc(t.brands.map(b=>(MEGA.brands[b]||{}).name||b).join(", ")||"toutes")+" · modèles "+esc(t.models.join(", ")||"tous")+" · codes "+esc(t.codes.join(", ")||"tous")+" · ch "+(t.power[1]?t.power.join("–"):"toutes")+" · années "+t.years.join("–")+"</p>"+
'<p style="color:var(--mist);font-size:.8em">Publié le '+esc(t.date)+" · domaine "+esc(t.domain)+"</p>"+
'<div class="row"><button class="btn btn-secondary" style="padding:6px 12px" onclick="MD_tsbPDF(\''+k+'\')">📄 PDF</button></div></div>';}).join(""):'<div class="alert alert-info">Aucun TSB/rappel pour ce filtre.</div>';}
window.MD_renderTSB=renderTSB;
window.MD_tsbPDF=function(k){const t=FREG[k];if(!t||!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ PDF indisponible");return;}
const{doc,line}=pdfDoc("MON DIAG — "+t.ref);
line("Type : "+t.type+(t.verified?" (référence publique)":" (référence interne — à confirmer par VIN)"),10,"bold");
line("Sévérité : "+t.severity+" · Publié le "+t.date,10);line("Objet : "+t.issue,11,"bold");line("Action : "+t.action,10);
line("CIBLAGE",12,"bold",[245,158,11]);
line("Marques : "+(t.brands.map(b=>(MEGA.brands[b]||{}).name||b).join(", ")||"toutes"),9);
line("Modèles : "+(t.models.join(", ")||"tous"),9);line("Codes moteur : "+(t.codes.join(", ")||"tous"),9);
line("Carburants : "+(t.fuels.join(", ")||"tous"),9);line("Puissance : "+(t.power[1]?t.power.join("–")+" ch":"toutes"),9);line("Années : "+t.years.join("–"),9);
doc.save("MonDiag_"+t.ref.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF TSB téléchargé");};
window.MD_exportTSB=function(){const rows=[["reference","type","verifie","marques","modeles","codes","carburants","ch_min","ch_max","an_min","an_max","objet","severite","date","action","domaine"]];
TSBS.forEach(t=>rows.push([t.ref,t.type,t.verified?"oui":"non",t.brands.join("|"),t.models.join("|"),t.codes.join("|"),t.fuels.join("|"),t.power[0],t.power[1],
