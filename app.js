/* MON DIAG v16 — console ECM, fiches live, historique CRUD, fond canvas ECM */
const firebaseConfig={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(firebaseConfig);db=firebase.firestore();}catch(e){db=null;}
window.db=db;window.MD_FIREBASE_OK=!!db;
const MD_OB_KEY=42,MD_ADMIN_USER=[75,78,71,67,68],MD_ADMIN_PWD=[97,79,92,67,68,18,25,28,26,26],MD_TIER_PWD=[111,82,90,79,88,94,18,25];
function MD_deob(a){return a.map(c=>String.fromCharCode(c^MD_OB_KEY)).join("");}
const REG_KEY="mondiag_tiers_v1",PUB_KEY="mondiag_pub_v1",REV_KEY="mondiag_rev_local",HIST_KEY="mondiag_history",BATCH_KEY="mondiag_batch_state",MEM_KEY="base",KEY_LAST="mondiag_last_update_ts",KEY_AUTO="mondiag_auto_update_enabled",VIEWS_KEY="mondiag_views";
const MD_BATCH_SIZE=1500,MD_AMP_VERSION=6,MD_FICHE_TARGET=20000,INTERVAL_MS=15*24*3600*1000;
let currentUser=null,isAdmin=false,isTier=false,currentDiagnostic=null,editingId=null,__MD_ANALYSIS=null,REG={users:[],log:[]},PUB={rev:0,ts:0,note:""},CH=null,tierWatchdog=null,_bootP=null,MEGA=null,MD_PLAN=null;
let FICHE_PAGE=0,FICHE_QUERY="",FICHE_BRAND="",FICHE_SEV="",FICHE_FUEL="",FICHE_SORT="id",HIST_SEL=new Set(),HIST_DRAG=null,LAST_DELETED=null;
window.__MD_IS_ADMIN=false;window.MD_BATCH_SIZE=MD_BATCH_SIZE;window.MD_AMP_VERSION=MD_AMP_VERSION;
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");}
function toast(m,ms,actLabel,actFn){const t=document.getElementById("toast");if(!t)return;t.innerHTML="";t.appendChild(document.createTextNode(m));if(actLabel&&actFn){const b=document.createElement("button");b.textContent=actLabel;b.onclick=()=>{t.style.display="none";actFn();};t.appendChild(b);}t.style.display="flex";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",ms||3200);}
window.MD_toast=toast;
function bcast(m){try{if(CH)CH.postMessage(m);}catch(e){}}
function regLog(a){REG.log.unshift({ts:Date.now(),a});if(REG.log.length>80)REG.log.length=80;}
const SEV_W={CRITIQUE:4,"Élevée":3,Moyenne:2,Faible:1};

/* ================= FOND CANVAS ECM ================= */
const ECM=(function(){
let cv,ctx,W,H,DPR,raf=null,running=true,traces=[],pulses=[],hexCols=[],seed=1,t0=performance.now(),last=t0;
const P={intensity:.62,speed:.8,pulses:34,glow:true,grid:true,wave:true,hex:true,palette:"cyan"};
const PAL={cyan:{trace:"#22d3ee",pulse:"#a3e635",wa:"#22d3ee",wb:"#e879f9",hex:"#67e8f9",chip:"#f59e0b"},
amber:{trace:"#f59e0b",pulse:"#ef4444",wa:"#f59e0b",wb:"#ef4444",hex:"#fcd34d",chip:"#22d3ee"},
lime:{trace:"#a3e635",pulse:"#22d3ee",wa:"#a3e635",wb:"#22d3ee",hex:"#bef264",chip:"#e879f9"}};
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function resize(){DPR=Math.min(1.5,window.devicePixelRatio||1);W=window.innerWidth;H=window.innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+"px";cv.style.height=H+"px";ctx.setTransform(DPR,0,0,DPR,0,0);build();}
function build(){traces=[];const cx=W/2,cy=H/2;const n=26;for(let i=0;i<n;i++){const side=Math.floor(rnd()*4);let x,y;if(side===0){x=rnd()*W;y=-20;}else if(side===1){x=W+20;y=rnd()*H;}else if(side===2){x=rnd()*W;y=H+20;}else{x=-20;y=rnd()*H;}
const pts=[[x,y]];let px=x,py=y;const steps=3+Math.floor(rnd()*3);for(let s=0;s<steps;s++){const tx=cx+(rnd()-.5)*260,ty=cy+(rnd()-.5)*180;if(rnd()<.5){px=tx;pts.push([px,py]);py=ty;pts.push([px,py]);}else{py=ty;pts.push([px,py]);px=tx;pts.push([px,py]);}}
pts.push([cx+(rnd()-.5)*120,cy+(rnd()-.5)*80]);
let len=0;const seg=[];for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);seg.push(d);len+=d;}
traces.push({pts,seg,len});}
pulses=[];for(let i=0;i<80;i++)pulses.push({tr:Math.floor(rnd()*traces.length),t:rnd(),v:.05+rnd()*.12});
hexCols=[];for(let x=0;x<W;x+=26)hexCols.push({x,y:rnd()*H,v:20+rnd()*50,s:Math.floor(rnd()*65536)});}
function pointAt(tr,t){let d=t*tr.len;for(let k=0;k<tr.seg.length;k++){if(d<=tr.seg[k]){const a=tr.pts[k],b=tr.pts[k+1],f=tr.seg[k]?d/tr.seg[k]:0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=tr.seg[k];}return tr.pts[tr.pts.length-1];}
function draw(now){raf=requestAnimationFrame(draw);if(!running||document.hidden){last=now;return;}
const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000;const pal=PAL[P.palette];const I=P.intensity;
ctx.clearRect(0,0,W,H);
if(P.grid){ctx.strokeStyle="rgba(34,211,238,"+(.05*I)+")";ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<W;x+=48){ctx.moveTo(x,0);ctx.lineTo(x,H);}for(let y=0;y<H;y+=48){ctx.moveTo(0,y);ctx.lineTo(W,y);}ctx.stroke();}
if(P.hex){ctx.font="11px monospace";for(const c of hexCols){c.y+=c.v*dt*P.speed;if(c.y>H+80)c.y=-80;for(let k=0;k<6;k++){const yy=c.y-k*16;if(yy<-20||yy>H+20)continue;const a=(1-k/6)*.16*I;ctx.fillStyle="rgba(103,232,249,"+a+")";ctx.fillText(((c.s+k*97)&65535).toString(16).padStart(4,"0").toUpperCase(),c.x,yy);}}}
ctx.lineWidth=1.4;for(const tr of traces){ctx.strokeStyle=pal.trace;ctx.globalAlpha=.14*I;ctx.beginPath();ctx.moveTo(tr.pts[0][0],tr.pts[0][1]);for(let k=1;k<tr.pts.length;k++)ctx.lineTo(tr.pts[k][0],tr.pts[k][1]);ctx.stroke();}
ctx.globalAlpha=1;
const np=P.pulses;for(let i=0;i<np&&i<pulses.length;i++){const p=pulses[i];p.t+=p.v*dt*P.speed;if(p.t>1){p.t=0;p.tr=Math.floor(rnd()*traces.length);}const tr=traces[p.tr];if(!tr)continue;const pt=pointAt(tr,p.t);
if(P.glow){const g=ctx.createRadialGradient(pt[0],pt[1],0,pt[0],pt[1],14);g.addColorStop(0,pal.pulse);g.addColorStop(1,"rgba(0,0,0,0)");ctx.globalAlpha=.5*I;ctx.fillStyle=g;ctx.beginPath();ctx.arc(pt[0],pt[1],14,0,7);ctx.fill();ctx.globalAlpha=1;}
ctx.fillStyle=pal.pulse;ctx.beginPath();ctx.arc(pt[0],pt[1],2.2,0,7);ctx.fill();}
const cx=W/2,cy=H/2,cw=180,ch=110;const glow=P.glow?(.5+.5*Math.sin(T*2))*.35*I:0;
if(P.glow){const g=ctx.createRadialGradient(cx,cy,10,cx,cy,220);g.addColorStop(0,pal.chip);g.addColorStop(1,"rgba(0,0,0,0)");ctx.globalAlpha=glow*.4;ctx.fillStyle=g;ctx.fillRect(cx-220,cy-220,440,440);ctx.globalAlpha=1;}
ctx.strokeStyle=pal.chip;ctx.globalAlpha=.5*I;ctx.lineWidth=2;ctx.strokeRect(cx-cw/2,cy-ch/2,cw,ch);
ctx.globalAlpha=.35*I;for(let k=0;k<8;k++){const px=cx-cw/2+14+k*(cw-28)/7;ctx.beginPath();ctx.moveTo(px,cy-ch/2);ctx.lineTo(px,cy-ch/2-12);ctx.moveTo(px,cy+ch/2);ctx.lineTo(px,cy+ch/2+12);ctx.stroke();}
ctx.globalAlpha=.8*I;ctx.fillStyle=pal.chip;ctx.font="700 20px monospace";ctx.textAlign="center";ctx.fillText("ECM",cx,cy+6);ctx.font="10px monospace";ctx.fillText("ENGINE CONTROL MODULE",cx,cy+24);ctx.textAlign="left";ctx.globalAlpha=1;
if(P.wave){const bh=64,by=H-bh-70;ctx.globalAlpha=.5*I;ctx.lineWidth=1.6;
for(let w=0;w<2;w++){ctx.strokeStyle=w?pal.wb:pal.wa;ctx.beginPath();const off=w?Math.PI:0;for(let x=0;x<=W;x+=4){const ph=(x*.02)+(T*3*P.speed)+off;const sq=Math.sign(Math.sin(ph));const y=by+bh/2+sq*(bh*.28)*(w?-1:1);if(x===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);}ctx.stroke();}
ctx.globalAlpha=.7*I;ctx.fillStyle=pal.wa;ctx.font="10px monospace";ctx.fillText("CAN-H",10,by-6);ctx.fillStyle=pal.wb;ctx.fillText("CAN-L",60,by-6);ctx.globalAlpha=1;}
}
function start(){if(!raf)raf=requestAnimationFrame(draw);}
function stop(){if(raf){cancelAnimationFrame(raf);raf=null;}}
function init(){cv=document.getElementById("ecmCanvas");if(!cv||!cv.getContext)return;ctx=cv.getContext("2d");if(!ctx)return;
resize();window.addEventListener("resize",()=>{clearTimeout(init._r);init._r=setTimeout(resize,150);});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)last=performance.now();});
if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches){running=false;const b=document.getElementById("ecmPause");if(b)b.textContent="▶";}
const bind=(id,fn)=>{const el=document.getElementById(id);if(el)el.addEventListener("input",fn);};
bind("ecmIntensity",e=>P.intensity=e.target.value/100);
bind("ecmSpeed",e=>P.speed=e.target.value/100);
bind("ecmPulses",e=>P.pulses=+e.target.value);
bind("ecmGlow",e=>P.glow=e.target.checked);
bind("ecmGrid",e=>P.grid=e.target.checked);
bind("ecmWave",e=>P.wave=e.target.checked);
bind("ecmHex",e=>P.hex=e.target.checked);
bind("ecmPalette",e=>P.palette=e.target.value);
const pb=document.getElementById("ecmPause");if(pb)pb.onclick=()=>{running=!running;pb.textContent=running?"⏸":"▶";if(running)last=performance.now();};
const rb=document.getElementById("ecmRandom");if(rb)rb.onclick=()=>{seed=(Math.random()*4294967296)>>>0;build();};
const rs=document.getElementById("ecmReset");if(rs)rs.onclick=()=>{P.intensity=.62;P.speed=.8;P.pulses=34;P.glow=P.grid=P.wave=P.hex=true;P.palette="cyan";
const set=(id,v)=>{const el=document.getElementById(id);if(el){if(el.type==="checkbox")el.checked=v;else el.value=v;}};
set("ecmIntensity",62);set("ecmSpeed",80);set("ecmPulses",34);set("ecmGlow",true);set("ecmGrid",true);set("ecmWave",true);set("ecmHex",true);set("ecmPalette","cyan");seed=1;build();};
const ex=document.getElementById("ecmExport");if(ex)ex.onclick=()=>{try{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="mondiag_ecm_"+Date.now()+".png";a.click();toast("✅ Fond ECM exporté en PNG");}catch(e){toast("❌ Export impossible");}};
start();}
return{init};})();

/* ================= DONNÉES ================= */
const SEG={C:"Citadine",B:"Berline",K:"Compacte",S:"SUV",U:"SUV urbain",X:"SUV coupé",7:"SUV 7 places",L:"Ludospace",M:"Monospace",V:"Utilitaire",T:"Tout-terrain",P:"Pick-up",R:"Roadster",G:"Grand tourisme",H:"Hypercar",Q:"Sans permis",W:"Camion",Y:"Break",Z:"Sportive"};
function segLabel(c){const e=/e$/.test(c),h=/h$/.test(c),p=/p$/.test(c);const b=SEG[c.replace(/[ehp]$/,"")]||"Véhicule";return b+(e?" électrique":p?" hybride rechargeable":h?" hybride":"");}
const MD_SEED_RAW=[
"peugeot|Peugeot|France|Stellantis|FR|108:2014:2021:C;208:2012:2026:C;2008:2013:2026:U;308:2013:2026:K;3008:2016:2026:S;5008:2017:2026:7;508:2018:2026:B;Rifter:2018:2026:L;Partner:2008:2026:V;Traveller:2016:2026:M;e-208:2019:2026:Ce;e-2008:2019:2026:Ue;e-308:2022:2027:Ke;e-3008:2024:2027:Se;407:2006:2011:B;607:2006:2010:B;RCZ:2010:2015:Z;1007:2006:2009:M",
"citroen|Citroën|France|Stellantis|FR|C1:2014:2021:C;C3:2016:2026:C;C3 Aircross:2017:2026:U;C4:2020:2026:K;C4 X:2022:2026:B;C5 Aircross:2018:2026:S;C5 X:2021:2026:B;Berlingo:2008:2026:L;SpaceTourer:2016:2026:M;ë-C4:2020:2026:Ke;ë-C4 X:2022:2026:Be;ë-Berlingo:2021:2026:Le;Ami:2020:2026:Qe;C4 Cactus:2014:2020:K;C-Elysée:2012:2020:B;DS3:2010:2019:C",
"renault|Renault|France|Renault|FR|Twingo:2014:2024:C;Clio:2019:2026:C;Captur:2019:2026:U;Megane:2015:2022:K;Megane E-Tech:2022:2026:Ke;Scenic:2016:2022:M;Scenic E-Tech:2024:2027:Se;Kadjar:2015:2022:S;Austral:2022:2026:S;Arkana:2021:2026:X;Rafale:2024:2027:X;Espace:2023:2026:7;Zoe:2012:2024:Ce;Twingo Electric:2020:2024:Ce;5 E-Tech:2024:2027:Ce;4 E-Tech:2025:2027:Ue;Kangoo:2021:2026:V;Master:2019:2026:V;Trafic:2014:2026:V;Talisman:2015:2022:B;Koleos:2016:2022:S",
"ds|DS Automobiles|France|Stellantis|FR|DS 3:2015:2019:C;DS 3 Crossback:2018:2026:U;DS 4:2021:2026:K;DS 5:2015:2018:B;DS 7:2022:2026:S;DS 9:2020:2026:B;DS N8:2025:2027:Be",
"alpine|Alpine|France|Renault|FR|A110:2017:2026:Z;A290:2024:2027:Ce;A390:2025:2027:Xe",
"bugatti|Bugatti|France|VAG|FR|Veyron:2006:2015:H;Chiron:2016:2024:H;Tourbillon:2024:2027:Hh",
"pgo|PGO|France|Indépendant|FR|Cévennes:2010:2020:R;Hemera:2010:2020:Z",
"secma|Secma|France|Indépendant|FR|F16:2006:2024:R;Fun:2006:2020:T",
"venturi|Venturi|Monaco|Indépendant|FR|Fetish:2007:2015:Ze;Atlantique:2015:2020:Z",
"ligier|Ligier|France|Indépendant|FR|JS50:2014:2026:Q;JS60:2018:2026:Q;Pulse 3:2020:2026:Q",
"aixam|Aixam|France|Indépendant|FR|City:2013:2026:Q;Crossover:2018:2026:Q;Coupé:2016:2026:Q;e-City:2020:2026:Qe",
"chatenet|Chatenet|France|Indépendant|FR|CH30:2010:2022:Q;CH40:2015:2026:Q;CH46:2019:2026:Q",
"microcar|Microcar|France|Indépendant|FR|M.Go:2016:2026:Q;Dué:2018:2026:Q;M.Cargo:2015:2026:V",
"bellier|Bellier|France|Indépendant|FR|Jade:2012:2024:Q;Opale:2015:2024:Q",
"gruau|Gruau|France|Indépendant|FR|Microbus:2015:2026:Ve;Electron:2018:2026:Ve",
"auverland|Auverland|France|Indépendant|FR|A3:2006:2018:T;A4:2006:2015:T",
"delage|Delage|France|Indépendant|FR|D12:2023:2027:Hh",
"heuliez|Heuliez|France|Indépendant|FR|Friendly:2008:2013:Ce;WX:2010:2015:W",
"bollore|Bolloré|France|Indépendant|FR|Bluecar:2011:2020:Ce;Bluesummer:2015:2023:Ce;Bluebus:2016:2026:We",
"hopium|Hopium|France|Indépendant|FR|Machina:2025:2027:Bh",
"namx|NamX|France|Indépendant|FR|HUV:2025:2027:Sh",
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
"de_tomaso|De Tomaso|Italie|Indépendant|IT|P72:2023:2027:H",
"bertone|Bertone|Italie|Indépendant|IT|GB110:2024:2027:H",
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
"aro|ARO|Roumanie|Indépendant|EST|24:2006:2008:T;10:2006:2008:T",
"oltcit|Oltcit|Roumanie|Indépendant|EST|Special:2006:2010:C;Club:2006:2010:C",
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
"isuzu|Isuzu|Japon|Indépendant|JP|D-Max:2020:2026:P;MU-X:2021:2026:S",
"mitsuoka|Mitsuoka|Japon|Indépendant|JP|Viewt:2006:2024:C;Buddy:2021:2026:S",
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
"saic|SAIC|Chine|SAIC|CN|iMAX8:2021:2026:M;R7:2022:2026:Se",
"roewe|Roewe|Chine|SAIC|CN|i5:2018:2026:B;i6:2017:2026:B;RX5:2016:2026:S;Marvel X:2018:2022:Se",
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
"togg|Togg|Turquie|Indépendant|ASIA|T10X:2023:2026:Se;T10F:2025:2027:Be",
"karsan|Karsan|Turquie|Indépendant|ASIA|Jest Electric:2019:2026:Ve;e-ATA:2022:2026:We",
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
"fpv|FPV|Australie|Ford|AUS|GT:2008:2014:Z;F6:2008:2014:B",
"bolwell|Bolwell|Australie|Indépendant|AUS|Nagari:2009:2018:Z;MK X:2015:2020:Z",
"troller|Troller|Brésil|Ford|AMSUD|T4:2009:2021:T;TX4:2014:2021:T",
"caoa|Caoa Chery|Brésil|Chery|AMSUD|Tiggo 7:2019:2026:S;Tiggo 8:2020:2026:7;Arrizo 6:2020:2026:B",
"agrale|Agrale|Brésil|Indépendant|AMSUD|Marruá:2006:2020:T;SXT:2015:2024:V",
"tac|TAC|Brésil|Indépendant|AMSUD|Stark:2009:2016:T",
"laraki|Laraki|Maroc|Indépendant|AF|Fulgura:2006:2010:H;Epitome:2013:2017:H",
"wallys|Wallys|Tunisie|Indépendant|AF|Iris:2016:2026:T;Car:2018:2026:V",
"rimac|Rimac|Croatie|Indépendant|NICHE|Concept_One:2013:2016:He;Nevera:2021:2026:He",
"pininfarina|Pininfarina|Italie|Mahindra|NICHE|Battista:2022:2026:He;B95:2024:2027:Re",
"gordon_murray|Gordon Murray|Royaume-Uni|Indépendant|NICHE|T.50:2022:2026:H;T.33:2024:2027:H",
"czinger|Czinger|États-Unis|Indépendant|NICHE|21C:2023:2026:Hh",
"ssc|SSC|États-Unis|Indépendant|NICHE|Tuatara:2020:2026:H",
"hennessey|Hennessey|États-Unis|Indépendant|NICHE|Venom GT:2011:2017:H;Venom F5:2022:2026:H",
"rezvani|Rezvani|États-Unis|Indépendant|NICHE|Beast:2015:2024:R;Tank:2020:2026:T;Vengeance:2022:2026:S",
"panoz|Panoz|États-Unis|Indépendant|NICHE|Esperante:2006:2010:Z;Avezzano:2017:2024:Z",
"saleen|Saleen|États-Unis|Indépendant|NICHE|S7:2006:2010:H;S1:2018:2024:Z",
"shelby|Shelby|États-Unis|Indépendant|NICHE|GT500:2007:2014:Z;GT350:2015:2020:Z;Super Snake:2015:2026:Z",
"vector|Vector|États-Unis|Indépendant|NICHE|W8:2006:2009:H;M12:2006:2009:H",
"mosler|Mosler|États-Unis|Indépendant|NICHE|MT900:2006:2013:H;Raptor:2006:2010:H",
"drako|Drako|États-Unis|Indépendant|NICHE|GTE:2021:2025:Be",
"bollinger|Bollinger|États-Unis|Indépendant|NICHE|B1:2023:2026:Se;B2:2023:2026:Pe;B4:2024:2026:Ve"
];
function MD_parseSeed(raw){return raw.map(l=>{const p=l.split("|"),models={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");models[q[0]]={years:[+q[1],+q[2]],seg:q[3],phase:1};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models};});}
function MD_getCatalog(){const e=window.MD_CATALOG180;if(Array.isArray(e)&&e.length>=100)return e.map(b=>({id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:Object.fromEntries(Object.entries(b.models).map(([k,m])=>[k,{years:m.years,seg:m.seg||"K",phase:m.phase||1}]))}));return MD_parseSeed(MD_SEED_RAW);}
const MD_FAMS={
EB2:[["1.2 PureTech 82","EB2",1199,82,118,"Essence"],["1.2 PureTech 110","EB2ADTD",1199,110,205,"Essence"],["1.2 PureTech 130","EB2ADTX",1199,130,230,"Essence"]],
EP6:[["1.6 THP 156","EP6CDT",1598,156,240,"Essence",2006,2015],["1.6 THP 165","EP6FDT",1598,165,240,"Essence"],["1.6 PureTech 180","EP6FADTX",1598,180,250,"Essence"],["1.6 PureTech 225","EP6FADTXD",1598,225,300,"Essence"]],
DV5:[["1.5 BlueHDi 100","DV5RC",1499,100,250,"Diesel"],["1.5 BlueHDi 130","DV5RUC",1499,130,300,"Diesel"]],
DW10:[["2.0 BlueHDi 130","DW10FC",1997,130,370,"Diesel"],["2.0 BlueHDi 160","DW10FC",1997,160,400,"Diesel"],["2.0 BlueHDi 180","DW10FC",1997,180,400,"Diesel"]],
EA211:[["1.0 TSI 95","CHZD",999,95,175,"Essence"],["1.0 TSI 110","CHZD",999,110,200,"Essence"],["1.2 TSI 110","CJZD",1197,110,175,"Essence",2012,2018],["1.4 TSI 125","CZCA",1395,125,200,"Essence"],["1.5 TSI 130","DPCA",1498,130,200,"Essence"],["1.5 TSI 150","DPCA",1498,150,250,"Essence"]],
EA888:[["2.0 TSI 190","CZPB",1984,190,320,"Essence"],["2.0 TSI 245","DKZA",1984,245,370,"Essence"],["2.0 TSI 265","DNNA",1984,265,400,"Essence"],["2.0 TSI 300","DJHA",1984,300,400,"Essence"],["2.0 TSI 320","DNFB",1984,320,420,"Essence"]],
EA288:[["1.6 TDI 95","DSRB",1598,95,250,"Diesel"],["1.6 TDI 115","DDYA",1598,115,250,"Diesel"],["2.0 TDI 115","DSUA",1968,115,280,"Diesel"],["2.0 TDI 150","DSRA",1968,150,340,"Diesel"],["2.0 TDI 190","DSRB",1968,190,400,"Diesel"],["2.0 TDI 200","DTUA",1968,200,400,"Diesel"]],
H4D:[["1.0 TCe 90","H4D",999,90,160,"Essence"],["1.0 TCe 100","H4D",999,100,160,"Essence"]],
H5H:[["1.3 TCe 130","H5H",1332,130,240,"Essence"],["1.3 TCe 140","H5H",1332,140,260,"Essence"],["1.3 TCe 150","H5H",1332,150,260,"Essence"],["1.3 TCe 160","H5H",1332,160,270,"Essence"]],
K9K:[["1.5 dCi 75","K9K",1461,75,200,"Diesel"],["1.5 dCi 90","K9K",1461,90,220,"Diesel"],["1.5 Blue dCi 115","K9K",1461,115,270,"Diesel"]],
M9R:[["2.0 dCi 150","M9R",1995,150,340,"Diesel"],["2.0 dCi 175","M9R",1995,175,380,"Diesel"],["2.0 dCi 190","M9R",1995,190,400,"Diesel"]],
SFJE:[["1.0 EcoBoost 100","SFJE",999,100,170,"Essence"],["1.0 EcoBoost 125","SFJE",999,125,170,"Essence"],["1.0 EcoBoost 155","SFJE",999,155,190,"Essence"]],
EcoBlue:[["2.0 EcoBlue 105","BCAA",1995,105,300,"Diesel"],["2.0 EcoBlue 130","BCAA",1995,130,340,"Diesel"],["2.0 EcoBlue 170","YMAA",1995,170,405,"Diesel"],["2.0 EcoBlue 190","YMAA",1995,190,420,"Diesel"]],
B38:[["1.5 B38 136","B38",1499,136,220,"Essence"]],
B48:[["2.0 B48 184","B48",1998,184,300,"Essence"],["2.0 B48 258","B48",1998,258,400,"Essence"],["2.0 B48 306","B48",1998,306,450,"Essence"]],
B47:[["2.0 B47 150","B47",1995,150,350,"Diesel"],["2.0 B47 190","B47",1995,190,400,"Diesel"],["2.0 B47 231","B47",1995,231,500,"Diesel"]],
N47:[["2.0 N47 143","N47D20",1995,143,350,"Diesel",2007,2014],["2.0 N47 177","N47D20",1995,177,380,"Diesel",2007,2014],["2.0 N47 204","N47D20",1995,204,400,"Diesel",2009,2014]],
B58:[["3.0 B58 340","B58",2998,340,500,"Essence"],["3.0 B58 381","B58",2998,381,540,"Essence"],["3.0 B58 450","B58",2998,450,650,"Essence"]],
M254:[["2.0 M254 204","M254",1999,204,300,"Essence"],["2.0 M254 258","M254",1999,258,400,"Essence"]],
M264:[["2.0 M264 197","M264",1991,197,320,"Essence"],["2.0 M264 258","M264",1991,258,370,"Essence"],["2.0 M264 299","M264",1991,299,400,"Essence"]],
OM654:[["2.0 OM654 150","OM654",1950,150,320,"Diesel"],["2.0 OM654 190","OM654",1950,190,400,"Diesel"],["2.0 OM654 245","OM654",1950,245,500,"Diesel"],["2.0 OM654 265","OM654",1950,265,550,"Diesel"]],
OM651:[["2.2 OM651 136","OM651",2143,136,360,"Diesel",2008,2018],["2.2 OM651 170","OM651",2143,170,400,"Diesel",2008,2018],["2.2 OM651 204","OM651",2143,204,500,"Diesel",2008,2018]],
NR2:[["1.5 Hybrid 116","2NR-FXE",1490,116,120,"Hybride"]],
ZR2:[["1.8 Hybrid 122","2ZR-FXE",1798,122,142,"Hybride"],["1.8 Hybrid 140","2ZR-FXE",1798,140,185,"Hybride"]],
M20A:[["2.0 Hybrid 184","M20A-FXS",1987,184,190,"Hybride"],["2.0 Hybrid 197","M20A-FXS",1987,197,190,"Hybride"]],
A25A:[["2.5 Hybrid 218","A25A-FXS",2487,218,221,"Hybride"],["2.5 Hybrid 222","A25A-FXS",2487,222,221,"Hybride"],["2.5 Hybrid 245","A25A-FXS",2487,245,270,"Hybride"]],
G4FJ:[["1.6 T-GDi 150","G4FJ",1598,150,265,"Essence"],["1.6 T-GDi 180","G4FJ",1598,180,265,"Essence"]],
G4LE:[["1.5 T-GDi 160","G4LE",1482,160,253,"Essence"]],
D4FB:[["1.6 CRDi 110","D4FB",1598,110,260,"Diesel"],["1.6 CRDi 136","D4FB",1598,136,320,"Diesel"]],
EV:[["Électrique 136 ch","EV136",0,136,260,"Électrique"],["Électrique 156 ch","EV156",0,156,270,"Électrique"],["Électrique 204 ch","EV204",0,204,310,"Électrique"],["Électrique 218 ch","EV218",0,218,350,"Électrique"],["Électrique 286 ch","EV286",0,286,545,"Électrique"],["Électrique 325 ch","EV325",0,325,605,"Électrique"],["Électrique 340 ch","EV340",0,340,600,"Électrique"],["Électrique 408 ch","EV408",0,408,765,"Électrique"],["Électrique 476 ch","EV476",0,476,850,"Électrique"],["Électrique 510 ch","EV510",0,510,660,"Électrique"],["Électrique 600 ch","EV600",0,600,1000,"Électrique"],["Électrique 845 ch","EV845",0,845,1200,"Électrique"],["Électrique 1020 ch","EV1020",0,1020,1420,"Électrique"]]
};
const MD_BRAND_FAMS={peugeot:["EB2","EP6","DV5","DW10","EV"],citroen:["EB2","EP6","DV5","DW10","EV"],ds:["EB2","EP6","DV5","DW10","EV"],opel:["EB2","EP6","DV5","DW10","EV"],vauxhall:["EB2","EP6","DV5","DW10","EV"],fiat:["EB2","EV"],lancia:["EB2","EV"],abarth:["EB2","EV"],alfa_romeo:["EA211","EA888","EA288","EV"],jeep:["EB2","EA288","EV"],volkswagen:["EA211","EA888","EA288","EV"],audi:["EA211","EA888","EA288","EV"],seat:["EA211","EA888","EA288"],cupra:["EA211","EA888","EV"],skoda:["EA211","EA888","EA288","EV"],porsche:["EA888","EV"],renault:["H4D","H5H","K9K","M9R","EV"],dacia:["H4D","H5H","K9K","EV"],renault_korea:["H5H","M9R","EV"],alpine:["H5H","EV"],ford:["SFJE","EcoBlue","EV"],bmw:["B38","B48","B47","N47","B58","EV"],mini:["B38","B48","EV"],alpina:["B48","B47","B58"],mercedes:["M254","M264","OM654","OM651","EV"],maybach:["M254","EV"],smart:["EV"],toyota:["NR2","ZR2","M20A","A25A","EV"],lexus:["ZR2","M20A","A25A","EV"],honda:["EA211","EV"],acura:["EA888","EV"],nissan:["H5H","K9K","EV"],infiniti:["M264","EV"],mazda:["EA211","EA288","EV"],subaru:["EA211","EV"],suzuki:["EA211","EV"],mitsubishi:["H5H","EV"],hyundai:["EA211","G4FJ","G4LE","D4FB","EV"],kia:["EA211","G4FJ","G4LE","D4FB","EV"],genesis:["G4FJ","EV"],kgm:["EA288","EV"],byd:["EV"],nio:["EV"],xpeng:["EV"],zeekr:["EV"],ora:["EV"],aion:["EV"],leapmotor:["EV"],avatr:["EV"],xiaomi:["EV"],li_auto:["EV"],tesla:["EV"],rivian:["EV"],lucid:["EV"],polestar:["EV"],vinfast:["EV"],togg:["EV"],mg:["EV"],volvo:["EA211","EA288","EV"],lotus:["EV"],rimac:["EV"],pininfarina:["EV"],bollinger:["EV"],drako:["EV"],canoo:["EV"],fisker:["EV"],karma:["EV"],hennessey:["EA888"],rezvani:["EA888"],shelby:["EA888"],saleen:["EA888"],panoz:["EA888"],mosler:["EA888"],vector:["EA888"],ssc:["EA888"],czinger:["EA888"],gordon_murray:["EA888"],koenigsegg:["EA888"],ruf:["EA888"],brabus:["M254","OM654"],wiesmann:["B48","EV"],borgward:["EA211"],maserati:["EA888","EV"],ferrari:["EA888"],lamborghini:["EA888"],bentley:["EA888","EV"],rolls_royce:["B58","EV"],aston_martin:["EA888","EV"],mclaren:["EA888"],jaguar:["EA211","EA288","EV"],land_rover:["EA211","EA288","EV"],morgan:["B48"],caterham:["EA211"],tvr:["EA888"],saab:["EA211"],lada:["EA211"],gaz:["EA211"],uaz:["EA211"],moskvitch:["EA211","EV"],aurus:["EA888"],ravon:["EA211"],uz_daewoo:["EA211"],daewoo:["EA211"],daihatsu:["EA211"],isuzu:["EcoBlue"],mitsuoka:["EA211"],aspark:["EV"],proton:["EA211"],perodua:["EA211"],tata:["EA211","EV"],mahindra:["EA211","EV"],maruti:["EA211"],ashok:["EcoBlue"],ikco:["EA211"],saipa:["EA211"],karsan:["EV"],anadol:["EA211"],holden:["EA211","EcoBlue"],fpv:["EA888"],bolwell:["EA888"],troller:["EcoBlue"],caoa:["EA211"],agrale:["EcoBlue"],tac:["EcoBlue"],laraki:["EA888"],wallys:["EA211"],great_wall:["EcoBlue"],haval:["EA211"],wey:["EA211","EV"],tank:["EA888"],saic:["EV"],roewe:["EA211","EV"],maxus:["EcoBlue","EV"],faw:["EA211"],hongqi:["EA888","EV"],dongfeng:["EA211","EV"],voyah:["EV"],gac:["EV"],jac:["EA211","EV"],neta:["EV"],chery:["EA211"],jetour:["EA211"],exeed:["EA211"],omoda:["EA211","EV"],geely:["EA211","EV"],lynk_co:["EA211","EV"],chevrolet:["EA211","EA888","EcoBlue","EV"],gmc:["EA888","EcoBlue","EV"],cadillac:["EA888","EV"],buick:["EA211"],lincoln:["EA888"],chrysler:["EA888"],dodge:["EA888","EV"],ram:["EcoBlue","EV"],bugatti:["EA888"],pagani:["EA888"],de_tomaso:["EA888"],bertone:["EV"],dr_motor:["EA211"],evo:["EA211"],iveco:["EcoBlue","EV"],heuliez:["EV"],bollore:["EV"],gruau:["EV"],hopium:["EV"],namx:["EV"],delage:["EA888"],venturi:["EV"],secma:["EA211"],pgo:["EA211"],ligier:["EV"],aixam:["EV"],chatenet:["EV"],microcar:["EV"],bellier:["EV"],auverland:["EcoBlue"],tatra:["EcoBlue"],aro:["EcoBlue"],oltcit:["EA211"]};
const MD_FAULTS=[
{id:"F-M01",domain:"moteur",name:"Courroie de distribution immergée dans l'huile (wet belt)",severity:"CRITIQUE",freq:"Très fréquent",km:[40000,120000],symptoms:["Voyant pression huile","Claquement moteur","Perte puissance","Fumée bleue","Huile laiteuse/débris"],causes:["Désintégration courroie dans huile","Crépine colmatée","Huile non conforme","Intervalle dépassé"],fix:["Remplacement URGENT kit distribution","Nettoyage complet circuit huile","Pompe à huile + crépine neuves","Huile 0W30 C2 (Stellantis) / WSS-M2C948-B (Ford)"],cost:[800,4000],fam:["EB2","SFJE","EA211"],fuel:["Essence"],dtc:["P0016","P0520","P0522"],tsb:"PSA-STELLANTIS-2020-012",tsbBrands:["peugeot","citroen","ds","opel","vauxhall","ford"]},
{id:"F-M02",domain:"moteur",name:"Bougies d'allumage défectueuses (TSB Stellantis 21.07.2026)",severity:"Élevée",freq:"Fréquent",km:[0,60000],symptoms:["Voyant moteur","Ratés allumage","À-coups","Surconsommation"],causes:["Écartement électrode incorrect usine"],fix:["Remplacement GRATUIT 4 bougies (TSB)","Bougies NGK/Bosch spécifiques"],cost:[0,200],fam:["EB2"],fuel:["Essence"],dtc:["P0300","P0301","P0302","P0303","P0304"],tsb:"STELLANTIS-TSB-2026-07-21-001",tsbBrands:["peugeot","citroen","ds","opel","fiat","alfa_romeo","jeep","abarth","lancia"]},
{id:"F-M03",domain:"moteur",name:"Turbo géométrie variable grippé",severity:"Élevée",freq:"Fréquent",km:[60000,180000],symptoms:["Perte puissance","Mode dégradé","Sifflement","Fumée noire"],causes:["Encrassement géométrie","Actionneur HS","Fuite dépression"],fix:["Nettoyage géométrie","Remplacement turbo","Contrôle circuit dépression"],cost:[500,1800],fam:["DV5","DW10","EA288","K9K","M9R","EcoBlue","OM654","OM651","D4FB"],fuel:["Diesel"],dtc:["P0299","P2563","P2262"]},
{id:"F-M04",domain:"moteur",name:"Consommation huile excessive (segments)",severity:"Élevée",freq:"Fréquent",km:[60000,200000],symptoms:["Baisse niveau huile","Fumée bleue","Voyant huile"],causes:["Segments usés","Joints queues soupape"],fix:["Test compression","Remplacement segments","Réfection moteur"],cost:[1500,5000],fam:["EA211","EA888","M254","M264","B48"],fuel:["Essence"],dtc:[]},
{id:"F-M05",domain:"moteur",name:"Chaîne de distribution allongée (N47/EA888)",severity:"CRITIQUE",freq:"Moyen",km:[80000,200000],symptoms:["Bruit chaîne à froid","Code P0016","Ratés","Calage"],causes:["Allongement chaîne","Tendeur HS","Guides usés"],fix:["Remplacement kit chaîne complet","Tendeur + guides neufs"],cost:[1200,3500],fam:["N47","EA888","B48","M254"],fuel:["Essence","Diesel"],dtc:["P0016","P0017"]},
{id:"F-M06",domain:"moteur",name:"Joint de culasse défaillant",severity:"CRITIQUE",freq:"Moyen",km:[100000,200000],symptoms:["Surchauffe","LDR qui baisse","Fumée blanche","Mayonnaise huile"],causes:["Surchauffe répétée","Vieillissement joint"],fix:["Remplacement joint culasse","Rectification culasse","Contrôle planéité"],cost:[1200,3000],fam:["*"],fuel:["Essence","Diesel"],dtc:["P0217"]},
{id:"F-M07",domain:"moteur",name:"Injecteurs défaillants / fuite retour",severity:"Élevée",freq:"Fréquent",km:[80000,200000],symptoms:["Démarrage difficile","Claquement","Fumée noire","Ralenti instable"],causes:["Injecteur usé","Fuite retour excessive","Siège encrassé"],fix:["Test retour injecteurs","Remplacement injecteur(s)","Codage IMA/QR"],cost:[400,2400],fam:["DV5","DW10","EA288","K9K","M9R","OM654","OM651","EcoBlue","D4FB"],fuel:["Diesel"],dtc:["P0201","P0202","P0203","P0204","P0087"]},
{id:"F-M08",domain:"moteur",name:"Pompe haute pression / régulateur carburant",severity:"Élevée",freq:"Moyen",km:[80000,200000],symptoms:["Perte puissance","Calage","Démarrage long","Code P0087"],causes:["Pompe HP usée","Régulateur HS","Filtre colmaté"],fix:["Test pression rail","Remplacement pompe HP","Filtre carburant neuf"],cost:[600,2200],fam:["DV5","DW10","EA288","K9K","OM654","EcoBlue"],fuel:["Diesel"],dtc:["P0087","P0088","P0191"]},
{id:"F-M09",domain:"moteur",name:"Bobines d'allumage / bougies usées",severity:"Moyenne",freq:"Très fréquent",km:[30000,120000],symptoms:["Ratés","À-coups","Voyant moteur clignotant","Démarrage difficile"],causes:["Bobine HS","Bougie usée","Connecteur oxydé"],fix:["Test bobines","Remplacement bobine/bougie défectueuse"],cost:[80,400],fam:["EB2","EP6","EA211","EA888","B38","B48","M254","M264","H4D","H5H","G4FJ","G4LE","SFJE"],fuel:["Essence","Hybride"],dtc:["P0300","P0301","P0302","P0303","P0304","P0351"]},
{id:"F-M10",domain:"moteur",name:"Thermostat / pompe à eau / surchauffe",severity:"Élevée",freq:"Moyen",km:[60000,180000],symptoms:["Température élevée","Chauffage habitacle froid","Fuite LDR","Ventilateurs en permanence"],causes:["Thermostat bloqué","Pompe à eau usée","Fuite durite/radiateur"],fix:["Remplacement thermostat","Pompe à eau + courroie si entraînée","Purge circuit"],cost:[250,1200],fam:["*"],fuel:["Essence","Diesel","Hybride"],dtc:["P0128","P0217","P0116"]},
{id:"F-E01",domain:"emission",name:"Système AdBlue défaillant (pompe/injecteur/NOx)",severity:"Élevée",freq:"Très fréquent",km:[40000,160000],symptoms:["Voyant AdBlue","Compte à rebours démarrage","Mode dégradé"],causes:["Pompe AdBlue cristallisée","Injecteur urée bouché","Capteur NOx HS"],fix:["Remplacement pompe AdBlue","Injecteur urée neuf","Capteur NOx neuf","Réinitialisation système"],cost:[400,1500],fam:["DV5","DW10","EA288","K9K","M9R","OM654","B47","EcoBlue","D4FB"],fuel:["Diesel"],dtc:["P2458","P249C","P20EE","P202B"],tsb:"MB-2021-022",tsbBrands:["mercedes","maybach","smart"]},
{id:"F-E02",domain:"emission",name:"FAP/DPF colmaté",severity:"Élevée",freq:"Fréquent",km:[60000,200000],symptoms:["Voyant FAP","Mode dégradé","Régénération impossible","Surconsommation"],causes:["Conduite urbaine","Capteur pression HS","Encrassement suies"],fix:["Régénération forcée","Nettoyage FAP","Remplacement FAP","Capteur pression neuf"],cost:[200,2500],fam:["DV5","DW10","EA288","K9K","M9R","OM654","OM651","B47","EcoBlue","D4FB"],fuel:["Diesel"],dtc:["P2463","P2002","P244B"]},
{id:"F-E03",domain:"emission",name:"Vanne EGR encrassée / bloquée",severity:"Moyenne",freq:"Fréquent",km:[40000,160000],symptoms:["Ralenti instable","Fumée noire","Perte puissance","Code P0401"],causes:["Encrassement suies","Actionneur HS"],fix:["Nettoyage vanne EGR","Remplacement vanne","Adaptation calculateur"],cost:[200,700],fam:["DV5","DW10","EA288","K9K","M9R","OM654","OM651","B47","EcoBlue","D4FB","EB2","EA211"],fuel:["Diesel","Essence"],dtc:["P0401","P0402","P0403"]},
{id:"F-E04",domain:"emission",name:"Sonde lambda défaillante",severity:"Moyenne",freq:"Fréquent",km:[60000,180000],symptoms:["Surconsommation","Voyant moteur","Ralenti irrégulier"],causes:["Sonde vieillissante","Faisceau endommagé","Contamination"],fix:["Test valeurs temps réel","Remplacement sonde amont/aval"],cost:[150,400],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0130","P0135","P0171","P0172"]},
{id:"F-E05",domain:"emission",name:"Catalyseur colmaté / détruit",severity:"Élevée",freq:"Moyen",km:[80000,200000],symptoms:["Perte puissance","Code P0420","Odeur soufre","Échec CT"],causes:["Imbrûlés répétés","Vieillissement","Contamination huile"],fix:["Remplacement catalyseur","Correction cause amont (allumage/injection)"],cost:[500,2000],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0420","P0430"]},
{id:"F-E06",domain:"emission",name:"Refroidisseur EGR fissuré (risque incendie)",severity:"CRITIQUE",freq:"Rappel",km:[60000,200000],symptoms:["Fuite LDR","Fumée blanche","Odeur brûlé","Surchauffe"],causes:["Fissure refroidisseur EGR","Fuite LDR vers échappement"],fix:["REMPLACEMENT GRATUIT refroidisseur EGR (rappel)"],cost:[0,0],fam:["B47","N47"],fuel:["Diesel"],dtc:["P0401","P0217"],tsb:"BMW-2019-012",tsbBrands:["bmw","mini"]},
{id:"F-T01",domain:"transmission",name:"Boîte EAT6/EAT8 à-coups / mécatronique",severity:"Moyenne",freq:"Fréquent",km:[40000,160000],symptoms:["À-coups à froid","Vibrations","Passages brutaux","Code P1735"],causes:["Huile boîte usée","Mécatronique HS","Logiciel TCM obsolète"],fix:["Mise à jour TCM","Vidange boîte ATF AW-1","Remplacement mécatronique"],cost:[200,4000],fam:["EB2","EP6","DV5","DW10"],fuel:["*"],dtc:["P1735","P0700","P0715"]},
{id:"F-T02",domain:"transmission",name:"Boîte DSG7 (DQ200) mécatronique",severity:"Élevée",freq:"Très fréquent",km:[40000,160000],symptoms:["À-coups","Perte rapport","Mode dégradé","Voyant boîte"],causes:["Mécatronique DQ200 HS","Accumulateur pression"],fix:["Remplacement mécatronique","Vidange boîte DSG"],cost:[1500,3500],fam:["EA211","EA288"],fuel:["*"],dtc:["P1735","P0700"]},
{id:"F-T03",domain:"transmission",name:"Boîte Powershift mécatronique (rappel Ford)",severity:"CRITIQUE",freq:"Rappel",km:[40000,160000],symptoms:["À-coups","Perte de mouvement","Immobilisation"],causes:["Mécatronique Powershift HS"],fix:["REMPLACEMENT GRATUIT mécatronique (rappel)"],cost:[0,0],fam:["SFJE","EcoBlue"],fuel:["*"],dtc:["P1735"],tsb:"FORD-SSM-2018-041",tsbBrands:["ford"]},
{id:"F-T04",domain:"transmission",name:"Boîte EDC (Renault) mécatronique / embrayage",severity:"Élevée",freq:"Fréquent",km:[40000,160000],symptoms:["À-coups","Perte rapport","Voyant boîte","Patinoire"],causes:["Mécatronique EDC HS","Embrayage double usé"],fix:["Remplacement mécatronique","Embrayage double neuf"],cost:[1000,3000],fam:["H4D","H5H","K9K"],fuel:["*"],dtc:["P1735"]},
{id:"F-T05",domain:"transmission",name:"Boîte ZF8 à-coups / huile usée",severity:"Moyenne",freq:"Moyen",km:[60000,180000],symptoms:["À-coups à froid","Passages brutaux"],causes:["Huile ZF8 usée","Logiciel TCM"],fix:["Vidange boîte ZF8 (LifeGuard 8)","Mise à jour TCM"],cost:[300,900],fam:["B48","B47","B58","M254","OM654"],fuel:["*"],dtc:[]},
{id:"F-T06",domain:"transmission",name:"Volant moteur bi-masse / embrayage usé",severity:"Moyenne",freq:"Fréquent",km:[80000,200000],symptoms:["Vibrations au ralenti","Claquement embrayage","Patinoire","À-coups démarrage"],causes:["Volant bi-masse usé","Disque embrayage usé"],fix:["Remplacement kit embrayage + volant bi-masse"],cost:[800,2200],fam:["DV5","DW10","EA288","K9K","M9R","OM654","EcoBlue"],fuel:["Diesel","Essence"],dtc:[]},
{id:"F-EL01",domain:"electrique",name:"Chargeur embarqué (OBC) défaillant",severity:"Élevée",freq:"Moyen",km:[20000,150000],symptoms:["Charge AC impossible","Voyant charge","Charge très lente"],causes:["OBC HS","Fusible OBC","Prise Type2 usée"],fix:["Remplacement OBC","Contrôle prise/câble","Test sur autre borne"],cost:[500,2500],fam:["EV"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-EL02",domain:"electrique",name:"Batterie 12V auxiliaire HS",severity:"Moyenne",freq:"Très fréquent",km:[30000,120000],symptoms:["Véhicule ne démarre pas","Multiples voyants","Électronique instable"],causes:["Batterie 12V usée (3-5 ans)","DC-DC HS"],fix:["Remplacement batterie 12V","Test DC-DC converter"],cost:[150,600],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-EL03",domain:"electrique",name:"Défaut DC-DC converter",severity:"Élevée",freq:"Moyen",km:[40000,160000],symptoms:["Batterie 12V ne charge pas","Panne électronique","Voyant batterie"],causes:["DC-DC HS"],fix:["Remplacement DC-DC"],cost:[500,2000],fam:["EV"],fuel:["Électrique"],dtc:[]},
{id:"F-EL04",domain:"electrique",name:"ICCU / charge 800V défaillante (rappel HK)",severity:"Élevée",freq:"Rappel",km:[10000,120000],symptoms:["Charge impossible","Perte puissance","Voyant batterie","Claquement ICCU"],causes:["ICCU HS","Fusible ICCU"],fix:["Remplacement ICCU + mise à jour BMS (rappel)"],cost:[0,2500],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"HK-2022-014",tsbBrands:["hyundai","kia","genesis"]},
{id:"F-B01",domain:"batterie",name:"Défaut batterie haute tension / cellules déséquilibrées",severity:"CRITIQUE",freq:"Moyen",km:[60000,200000],symptoms:["Perte autonomie","Voyant batterie","Charge impossible","Mode dégradé"],causes:["Cellules déséquilibrées","BMS HS","Refroidissement batterie HS","Contacteurs HS"],fix:["Diagnostic HV constructeur","Équilibrage cellules","Remplacement module/batterie","Mise à jour BMS"],cost:[2000,30000],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:["P0A08","P0A09","P0A0F","P0A1F"]},
{id:"F-B02",domain:"batterie",name:"Risque incendie batterie LG (rappel Bolt)",severity:"CRITIQUE",freq:"Rappel",km:[0,120000],symptoms:["Odeur brûlé","Fumée","Voyant batterie"],causes:["Cellules LG Chem défectueuses"],fix:["REMPLACEMENT GRATUIT batterie (rappel)","Ne pas charger à 100%","Stationner extérieur"],cost:[0,0],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"CH-2021-015",tsbBrands:["chevrolet"]},
{id:"F-B03",domain:"batterie",name:"Système thermique batterie défaillant",severity:"Élevée",freq:"Moyen",km:[40000,180000],symptoms:["Charge lente","Perte puissance par chaud/froid","Voyant température"],causes:["Pompe LDR HS","Radiateur batterie","Capteur température"],fix:["Remplacement pompe","Contrôle circuit thermique"],cost:[400,2000],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-B04",domain:"batterie",name:"Boulons de roues desserrés (rappel bZ4X)",severity:"CRITIQUE",freq:"Rappel",km:[0,20000],symptoms:["Bruit roue","Vibration","Risque perte de roue"],causes:["Boulons de moyeu desserrés"],fix:["Remplacement moyeux (rappel)","Ne pas conduire avant intervention"],cost:[0,0],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"TY-2023-022",tsbBrands:["toyota"]},
{id:"F-C01",domain:"chassis",name:"Bras de suspension / silentblocs usés",severity:"Moyenne",freq:"Fréquent",km:[60000,180000],symptoms:["Claquement suspension","Usure pneus irrégulière","Vibrations","Flou direction"],causes:["Silentblocs usés","Rotules usées","Bras déformé"],fix:["Remplacement bras/silentblocs","Géométrie parallélisme"],cost:[300,1200],fam:["*"],fuel:["*"],dtc:[],tsb:"TS-2021-003",tsbBrands:["tesla"]},
{id:"F-C02",domain:"chassis",name:"Module ABS/ESP défaillant",severity:"Élevée",freq:"Moyen",km:[60000,200000],symptoms:["Voyant ABS/ESP","Freinage dégradé","Régulation impossible"],causes:["Module ABS HS","Capteur roue HS","Faisceau"],fix:["Diagnostic ABS","Remplacement capteur/module","Purge freins"],cost:[300,1800],fam:["*"],fuel:["*"],dtc:["C0035","C0040","C0561"]},
{id:"F-C03",domain:"chassis",name:"Airbag / contacteur tournant (clockspring)",severity:"Élevée",freq:"Moyen",km:[60000,200000],symptoms:["Voyant airbag","Klaxon HS","Commandes volant HS"],causes:["Contacteur tournant usé","Connecteur airbag","Calculateur airbag"],fix:["Remplacement contacteur tournant","Diagnostic SRS","Effacement défauts"],cost:[250,900],fam:["*"],fuel:["*"],dtc:["B0001","B0002","B1000"]},
{id:"F-C04",domain:"chassis",name:"Calibration ADAS requise (caméra/radar)",severity:"Moyenne",freq:"Fréquent",km:[0,200000],symptoms:["Voyant ADAS","Régulateur/LKA indisponible","Freinage automatique intempestif"],causes:["Pare-brise remplacé","Choc avant","Géométrie modifiée"],fix:["Calibration caméra/radar constructeur","Contrôle supports capteurs"],cost:[150,600],fam:["*"],fuel:["*"],dtc:["U0401","U0428","C1A00"]}
];
const MD_TSBS=[
{id:"TSB-001",ref:"PSA-STELLANTIS-2020-012",type:"Rappel",brands:["peugeot","citroen","ds","opel","vauxhall"],families:["EB2"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2020-06-15",action:"Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire."},
{id:"TSB-002",ref:"STELLANTIS-TSB-2026-07-21-001",type:"TSB",brands:["peugeot","citroen","ds","opel","fiat","alfa_romeo","jeep","abarth","lancia"],families:["EB2"],issue:"Bougies défectueuses",severity:"Élevée",date:"2026-07-21",action:"Remplacement GRATUIT 4 bougies NGK/Bosch."},
{id:"TSB-003",ref:"FORD-SSM-2020-001",type:"Rappel",brands:["ford"],families:["SFJE"],issue:"Courroie wet belt dans huile",severity:"CRITIQUE",date:"2020-03-10",action:"Remplacement courroie. Huile Ford WSS-M2C948-B."},
{id:"TSB-004",ref:"BMW-2019-012",type:"Rappel",brands:["bmw","mini"],families:["B47","N47"],issue:"Refroidisseur EGR fissuré - risque incendie",severity:"CRITIQUE",date:"2019-08-15",action:"REMPLACEMENT GRATUIT refroidisseur EGR."},
{id:"TSB-005",ref:"VW-2020-015",type:"Rappel",brands:["volkswagen","audi","seat","skoda","cupra"],families:["EA211"],issue:"Courroie distribution dans huile (1.0 TSI)",severity:"CRITIQUE",date:"2020-09-15",action:"Remplacement préventif kit distribution."},
{id:"TSB-006",ref:"FORD-SSM-2018-041",type:"Rappel",brands:["ford"],families:["SFJE","EcoBlue"],issue:"Boîte Powershift mécatronique",severity:"CRITIQUE",date:"2018-06-10",action:"REMPLACEMENT GRATUIT mécatronique."},
{id:"TSB-007",ref:"CH-2021-015",type:"Rappel",brands:["chevrolet"],families:["EV"],issue:"Risque incendie batterie LG",severity:"CRITIQUE",date:"2021-08-20",action:"REMPLACEMENT GRATUIT batterie."},
{id:"TSB-008",ref:"TY-2023-022",type:"Rappel",brands:["toyota"],families:["EV"],issue:"Boulons roues - risque perte de roue",severity:"CRITIQUE",date:"2023-06-15",action:"Remplacement moyeux. Ne pas conduire avant intervention."},
{id:"TSB-009",ref:"TS-2021-003",type:"Rappel",brands:["tesla"],families:["EV"],issue:"Bras suspension avant + écran MCU",severity:"Moyenne",date:"2021-11-15",action:"Remplacement bras suspension / échange MCU."},
{id:"TSB-010",ref:"RN-2021-008",type:"Rappel",brands:["renault","dacia"],families:["H4D","H5H"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2021-04-20",action:"Contrôle et remplacement préventif."},
{id:"TSB-011",ref:"HK-2022-014",type:"Rappel",brands:["hyundai","kia","genesis"],families:["EV"],issue:"ICCU / charge 800V défaillante",severity:"Élevée",date:"2022-09-10",action:"Remplacement ICCU + mise à jour BMS."},
{id:"TSB-012",ref:"MB-2021-022",type:"TSB",brands:["mercedes","maybach","smart"],families:["OM654"],issue:"Système AdBlue / capteur NOx",severity:"Élevée",date:"2021-05-18",action:"Remplacement module AdBlue / capteur NOx."}
];
const MD_MAINT={
Essence:{interval_km:30000,interval_months:24,oil:"5W30 C3",services:[[30000,["Vidange huile","Filtre à huile","Contrôle niveaux"],[150,250]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle","Bougies","Contrôle freins"],[300,500]],[90000,["Vidange + filtres","Contrôle courroie accessoire"],[200,350]],[120000,["Vidange + filtres","Liquide de frein","Courroie accessoire","Diagnostic"],[400,700]],[150000,["Vidange + filtres","Bougies","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Liquide refroidissement","Amortisseurs contrôle"],[400,800]],[200000,["Vidange complète","Courroie distribution","Pompe à eau"],[800,1500]]]},
Diesel:{interval_km:30000,interval_months:24,oil:"5W30 C3 Low SAPS",services:[[30000,["Vidange","Filtres huile + gazole","Contrôle niveaux"],[180,280]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle"],[350,550]],[90000,["Vidange + filtres","Contrôle FAP/EGR"],[250,450]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic complet"],[450,800]],[150000,["Vidange + filtres","Contrôle courroie distribution"],[350,600]],[180000,["Vidange + filtres","Nettoyage FAP","Liquide refroidissement"],[500,1000]],[200000,["Vidange complète","Courroie distribution","Pompe à eau","Injecteurs contrôle"],[1000,2000]]]},
Hybride:{interval_km:30000,interval_months:24,oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[150,250]],[60000,["Vidange + filtres","Bougies","Contrôle HV"],[300,500]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[400,700]],[180000,["Vidange + filtres","Liquide refroidissement HV"],[450,850]],[200000,["Vidange complète","Contrôle batterie HV","Courroie"],[600,1200]]]},
Électrique:{interval_km:30000,interval_months:24,oil:"N/A",services:[[30000,["Contrôle général","Liquide de frein","Filtre habitacle"],[100,200]],[60000,["Contrôle batterie HV","Liquide refroidissement","Filtre habitacle"],[150,300]],[120000,["Diagnostic batterie","Liquide de frein","Filtre habitacle"],[200,400]],[180000,["Diagnostic batterie approfondi","Liquide refroidissement"],[250,500]],[200000,["Contrôle majeur","Tous fluides","Diagnostic complet"],[300,600]]]},
"Hybride rechargeable":{interval_km:30000,interval_months:24,oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[160,260]],[60000,["Vidange + filtres","Bougies","Contrôle HV + chargeur"],[320,520]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[420,720]],[200000,["Vidange complète","Contrôle batterie HV","Courroie"],[650,1250]]]},
GPL:{interval_km:30000,interval_months:24,oil:"5W30 C3",services:[[30000,["Vidange","Filtre huile","Contrôle système GPL"],[170,270]],[60000,["Vidange + filtres","Filtre GPL","Bougies"],[330,530]],[120000,["Vidange + filtres","Contrôle réservoir GPL","Liquide frein"],[450,750]],[200000,["Vidange complète","Révision GPL complète","Distribution"],[900,1600]]]}
};
function MD_faultsFor(e){const out=[];MD_FAULTS.forEach(f=>{const famOk=f.fam.includes("*")||f.fam.includes(e.family);const fuelOk=f.fuel.includes("*")||f.fuel.includes(e.fuel);if(famOk&&fuelOk)out.push(f.id);});return out;}

/* ================= MÉMOIRE / BASE ================= */
const MegaMemory=(function(){const DBN="mondiag_megamemory",ST="kv",LS="mondiag_mm_";let dbp=null;
function open(){if(dbp)return dbp;dbp=new Promise((res,rej)=>{if(!("indexedDB" in window))return rej(new Error("no idb"));const r=indexedDB.open(DBN,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(ST))r.result.createObjectStore(ST);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return dbp;}
function lsSet(k,v){const s=JSON.stringify(v),C=100000,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(LS+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(LS+k+"_n",String(n));}
function lsGet(k){const n=parseInt(localStorage.getItem(LS+k+"_n")||"0",10);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(LS+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}}
async function set(k,v){try{const d=await open();await new Promise((res,rej)=>{const t=d.transaction(ST,"readwrite");t.objectStore(ST).put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error);});return true;}catch(e){try{lsSet(k,v);return true;}catch(e2){return false;}}}
async function get(k){try{const d=await open();return await new Promise((res,rej)=>{const t=d.transaction(ST,"readonly");const r=t.objectStore(ST).get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}catch(e){return lsGet(k);}}
async function del(k){try{const d=await open();await new Promise(res=>{const t=d.transaction(ST,"readwrite");t.objectStore(ST).delete(k);t.oncomplete=res;});}catch(e){}for(let i=0;i<60;i++)localStorage.removeItem(LS+k+"_"+i);localStorage.removeItem(LS+k+"_n");}
return{set,get,del};})();
window.MegaMemory=MegaMemory;
const MegaBase={get:()=>MEGA,inject:m=>(MEGA=m),brand:id=>(MEGA&&MEGA.brands[id])||null,models:id=>(MEGA&&MEGA.brands[id]&&MEGA.brands[id].models)||{},engines:(b,m)=>(MEGA&&MEGA.engines[b]&&MEGA.engines[b][m])||[],faultsForEngine:e=>(MEGA&&e?(e.faults||[]).map(id=>MEGA.faults[id]).filter(Boolean):[]),tsbForBrand:b=>(MEGA&&MEGA.tsbByBrand[b])||[],maintenanceForFuel:f=>(MEGA&&MEGA.maintenance[f])||null,stats:()=>(MEGA&&MEGA.stats)||null,brands:()=>(MEGA?Object.values(MEGA.brands):[])};
window.MegaBase=MegaBase;
function MD_buildBase(){const m={version:"ecm16",ampVersion:0,brands:{},brandsByRegion:{},engines:{},faults:{},faultsByDomain:{},tsb:[],tsbByBrand:{},maintenance:{},stats:{},fichesIntegrated:0};
MD_getCatalog().forEach(b=>{m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.brandsByRegion[b.region]=m.brandsByRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models).forEach(mn=>{const md=b.models[mn];m.brands[b.id].models[mn]={years:md.years,segment:segLabel(md.seg),seg:md.seg,phase:md.phase};
const seg=(md.seg||"K").toLowerCase(),isE=/e$/.test(seg),isH=/h$/.test(seg),isP=/p$/.test(seg);
const fams=MD_BRAND_FAMS[b.id]||[],list=[];
fams.forEach(fk=>(MD_FAMS[fk]||[]).forEach(v=>{const fuel=v[5];
if(isE&&fuel!=="Électrique")return;if(isH&&!isE&&fuel!=="Hybride")return;if(isP&&fuel!=="Hybride"&&fuel!=="Électrique")return;if(!isE&&!isH&&!isP&&fuel==="Électrique")return;
const vy0=v[6]||2006,vy1=v[7]||2027;const y0=Math.max(md.years[0],vy0,2006),y1=Math.min(md.years[1],vy1,2027);if(y0>y1)return;
list.push({name:v[0],code:v[1],family:fk,fuel,displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],transmission:fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});}));
if(!list.length){if(isE)list.push({name:"Électrique 204 ch",code:"EV204-"+b.id.slice(0,3).toUpperCase(),family:"EV",fuel:"Électrique",displacement:0,power:204,torque:310,years:md.years.slice(),transmission:["Réducteur 1"]});
else{list.push({name:"1.5 130 ch",code:"GEN150-"+b.id.slice(0,3).toUpperCase(),family:"Générique",fuel:"Essence",displacement:1498,power:130,torque:250,years:md.years.slice(),transmission:["Manuelle 6","Automatique"]});if(md.years[0]<=2020)list.push({name:"1.6 115 ch",code:"GEN160D-"+b.id.slice(0,3).toUpperCase(),family:"Générique",fuel:"Diesel",displacement:1598,power:115,torque:270,years:md.years.slice(),transmission:["Manuelle 6","Automatique"]});}}
const seen={};list.forEach(e=>{const k=e.code+"|"+e.power;if(seen[k])return;seen[k]=1;e.faults=MD_faultsFor(e);(m.engines[b.id][mn]=m.engines[b.id][mn]||[]).push(e);});});});
MD_FAULTS.forEach(f=>{m.faults[f.id]=f;(m.faultsByDomain[f.domain]=m.faultsByDomain[f.domain]||[]).push(f);});
MD_TSBS.forEach(t=>{m.tsb.push(t);(t.brands||[]).forEach(b=>(m.tsbByBrand[b]=m.tsbByBrand[b]||[]).push(t));});
Object.keys(MD_MAINT).forEach(fu=>m.maintenance[fu]=MD_MAINT[fu]);return m;}
function MD_bands(y){const out=[];for(let a=y[0];a<=y[1];a+=5)out.push([a,Math.min(a+4,y[1])]);return out.length?out:[y];}
function MD_buildPlan(m){const engines=[];let total=0;
Object.keys(m.engines).forEach(bid=>{Object.keys(m.engines[bid]).forEach(mn=>{m.engines[bid][mn].forEach(e=>{const faults=(e.faults||[]).filter(id=>m.faults[id]);const bands=MD_bands(e.years);const count=faults.length*bands.length;if(!count)return;engines.push({b:bid,m:mn,e,faults,bands,off:total,count});total+=count;});});});
return{engines,total};}
function MD_ficheAt(i){if(!MD_PLAN||i<0||i>=MD_PLAN.total)return null;
let lo=0,hi=MD_PLAN.engines.length-1,idx=-1;while(lo<=hi){const mid=(lo+hi)>>1;const en=MD_PLAN.engines[mid];if(i>=en.off&&i<en.off+en.count){idx=mid;break;}if(i<en.off)hi=mid-1;else lo=mid+1;}
if(idx<0)return null;const en=MD_PLAN.engines[idx],local=i-en.off,fi=Math.floor(local/en.bands.length),bi=local%en.bands.length;
return MD_makeFiche(en.b,en.m,en.e,MEGA.faults[en.faults[fi]],en.bands[bi],i);}
function MD_makeFiche(bid,mn,e,f,band,i){const brand=MEGA.brands[bid];const verified=!!(f.tsb&&(f.tsbBrands||[]).includes(bid));
return{i:i==null?-1:i,id:i==null?("F-"+bid+"-"+mn+"-"+f.id):("F-"+String(i+1).padStart(5,"0")),brand:bid,brandName:brand?brand.name:bid,model:mn,years:band,engine:{name:e.name,code:e.code,family:e.family,fuel:e.fuel,displacement:e.displacement,power:e.power,torque:e.torque},fault:f,verified,tsbRef:verified?f.tsb:null,source:verified?"TSB/rappel constructeur vérifié":"Corrélation experte (panne documentée × motorisation × année) — à confirmer par VIN/TSB",confidence:f.freq,maintenance:MEGA.maintenance[e.fuel]||null};}
function MD_ficheCount(){return MD_PLAN?MD_PLAN.total:0;}
function MD_batchState(){try{return JSON.parse(localStorage.getItem(BATCH_KEY))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}}
function MD_setBatchState(s){localStorage.setItem(BATCH_KEY,JSON.stringify(s));}
function MD_batchInfo(){const t=MD_ficheCount(),s=MD_batchState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/MD_BATCH_SIZE),remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
function MD_statsOf(base,integrated){let nm=0,ne=0;Object.keys(base.brands).forEach(b=>nm+=Object.keys(base.brands[b].models).length);Object.keys(base.engines).forEach(b=>Object.keys(base.engines[b]).forEach(mo=>ne+=base.engines[b][mo].length));
return{brands:Object.keys(base.brands).length,models:nm,engines:ne,faults:Object.keys(base.faults).length,tsb:base.tsb.length,maintenance:Object.keys(base.maintenance).length,fiches:MD_PLAN?MD_PLAN.total:0,fichesIntegrated:integrated||0};}
async function MD_integrateNextBatch(){const base=MD_buildBase();MD_PLAN=MD_buildPlan(base);const s=MD_batchState();s.total=MD_PLAN.total;
const next=Math.min(s.integrated+MD_BATCH_SIZE,s.total),added=next-s.integrated;s.integrated=next;s.batch++;MD_setBatchState(s);
base.fichesIntegrated=next;base.stats=MD_statsOf(base,next);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:next>=s.total,added,state:s,mega:base};}
async function MD_integrateAll(){const base=MD_buildBase();MD_PLAN=MD_buildPlan(base);const s={integrated:MD_PLAN.total,batch:Math.ceil(MD_PLAN.total/MD_BATCH_SIZE),total:MD_PLAN.total};MD_setBatchState(s);
base.fichesIntegrated=s.integrated;base.stats=MD_statsOf(base,s.integrated);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:true,added:s.integrated,state:s,mega:base};}
async function MD_repairBase(){localStorage.removeItem(BATCH_KEY);await MegaMemory.del(MEM_KEY);const r=await MD_integrateNextBatch();MD_fillBrands();MD_fillStats();MD_fillFicheBrands();MD_renderUpdatePanel();MD_renderLiveFiches();await MD_renderSelfCheck();toast("🛠️ Base réparée : "+r.mega.stats.brands+" marques, "+r.mega.stats.fiches.toLocaleString("fr-FR")+" fiches",4000);return r.mega;}
window.MD_repairBase=MD_repairBase;window.MD_integrateNextBatch=MD_integrateNextBatch;window.MD_integrateAll=MD_integrateAll;window.MD_batchInfo=MD_batchInfo;window.MD_ficheAt=MD_ficheAt;window.MD_ficheCount=MD_ficheCount;
function MD_amplify(mega){const rep={addedEngines:0,addedVariants:0,linkedFaults:0,dedupEngines:0,normalized:0,clampedYears:0,fixedFuel:0};
if(!mega||!mega.brands)return{mega,report:rep,amplified:false};
const FM={e:"Essence",essence:"Essence",petrol:"Essence",d:"Diesel",diesel:"Diesel",gazole:"Diesel",h:"Hybride",hybrid:"Hybride",p:"Hybride rechargeable",phev:"Hybride rechargeable",b:"Électrique",ev:"Électrique",electrique:"Électrique",g:"GPL",gpl:"GPL"};
for(const bid in mega.engines)for(const mn in mega.engines[bid])mega.engines[bid][mn].forEach(e=>{const c=FM[String(e.fuel||"").toLowerCase()];if(c&&c!==e.fuel){e.fuel=c;rep.normalized++;}});
for(const bid in mega.brands){const brand=mega.brands[bid];mega.engines[bid]=mega.engines[bid]||{};
for(const mn in brand.models){const model=brand.models[mn];let list=mega.engines[bid][mn]||[];const seg=(model.seg||"K").toLowerCase();
if(!list.length){list.push({name:"1.5 130 ch",code:"GEN150-"+bid.slice(0,3).toUpperCase(),family:"Générique",fuel:"Essence",displacement:1498,power:130,torque:250,years:model.years.slice(),transmission:["Manuelle 6","Automatique"],faults:[]});rep.addedEngines++;}
list.forEach(e=>{if(e.years&&model.years){const y0=Math.max(e.years[0],model.years[0]),y1=Math.min(e.years[1],model.years[1]);if(y0!==e.years[0]||y1!==e.years[1]){e.years=[y0>y1?model.years[0]:y0,y0>y1?model.years[1]:y1];rep.clampedYears++;}}if(/e$/.test(seg)&&e.fuel!=="Électrique"){e.fuel="Électrique";rep.fixedFuel++;}});
const have={};list.forEach(e=>have[e.code+"|"+e.power]=1);
list.slice().forEach(e=>{const fam=MD_FAMS[e.family];if(!fam)return;fam.forEach(v=>{const k=v[1]+"|"+v[3];if(have[k])return;const vy0=v[6]||2006,vy1=v[7]||2027;const y0=Math.max(model.years[0],vy0),y1=Math.min(model.years[1],vy1);if(y0>y1)return;have[k]=1;list.push({name:v[0],code:v[1],family:e.family,fuel:v[5],displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],transmission:e.transmission||["Manuelle 6","Automatique"],faults:[]});rep.addedVariants++;});});
list.forEach(e=>{const want=MD_faultsFor(e),cur=e.faults||[];want.forEach(fid=>{if(mega.faults[fid]&&cur.indexOf(fid)<0){cur.push(fid);rep.linkedFaults++;}});e.faults=cur;});
const es={};mega.engines[bid][mn]=list.filter(e=>{const k=e.code+"|"+e.power;if(es[k]){rep.dedupEngines++;return false;}es[k]=1;return true;});}}
MD_PLAN=MD_buildPlan(mega);mega.stats=MD_statsOf(mega,mega.fichesIntegrated||0);mega.ampVersion=MD_AMP_VERSION;
return{mega,report:rep,amplified:Object.values(rep).some(v=>v>0)};}
function MD_amplifyIfNeeded(m){if(!m)return{mega:null,amplified:false,report:null};if(m.ampVersion===MD_AMP_VERSION&&MD_PLAN)return{mega:m,amplified:false,report:null};return Object.assign({amplified:true},MD_amplify(m));}
window.MD_amplify=MD_amplify;window.MD_amplifyIfNeeded=MD_amplifyIfNeeded;

/* ================= AUTH / TIERS / DIFFUSION ================= */
function regLoadLocal(){try{const r=JSON.parse(localStorage.getItem(REG_KEY));if(r&&r.users)REG=r;}catch(e){}try{const p=JSON.parse(localStorage.getItem(PUB_KEY));if(p)PUB=p;}catch(e){}}
function regSaveLocal(){try{localStorage.setItem(REG_KEY,JSON.stringify(REG));localStorage.setItem(PUB_KEY,JSON.stringify(PUB));}catch(e){}bcast({t:"reg"});}
async function regLoad(){regLoadLocal();if(db){try{const s=await db.collection("tiers").get();const u=[];s.forEach(d=>u.push(Object.assign({id:d.id},d.data())));if(u.length)REG.users=u;const m=await db.collection("meta").doc("publication").get();if(m.exists)PUB=Object.assign({rev:0,ts:0,note:""},m.data());}catch(e){}}return REG;}
async function regSave(){regSaveLocal();if(db){try{const b=db.batch();REG.users.forEach(u=>b.set(db.collection("tiers").doc(u.id),u));b.set(db.collection("meta").doc("publication"),PUB);await b.commit();}catch(e){}}}
async function tierLogin(n){const name=String(n||"").trim();if(name.length<2)return{ok:false,msg:"Prénom invalide."};await regLoad();const id=slug(name);let u=REG.users.find(x=>x.id===id);
if(!u){u={id,name,status:"pending",ts:Date.now(),at:null};REG.users.push(u);regLog("Demande : "+name);await regSave();return{ok:false,pending:true,msg:"📨 Demande envoyée à l'administrateur."};}
if(u.status==="pending")return{ok:false,pending:true,msg:"⏳ En attente de validation."};
if(u.status==="granted"){u.at=Date.now();regLog("Connexion : "+name);await regSave();return{ok:true,user:u};}
return{ok:false,msg:"🚫 Accès "+(u.status==="revoked"?"RÉVOQUÉ":"REFUSÉ")+"."};}
async function handleLogin(){const u=document.getElementById("loginUsername").value.trim(),p=document.getElementById("loginPassword").value,msg=document.getElementById("loginMessage");
if(!u||!p){msg.innerHTML='<div class="alert alert-danger">Champs requis</div>';return;}
if(u.toLowerCase()===MD_deob(MD_ADMIN_USER)){if(p!==MD_deob(MD_ADMIN_PWD)){msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>';return;}currentUser={id:"admin",name:"Administrateur",role:"admin"};isAdmin=true;isTier=false;enterApp();return;}
if(p!==MD_deob(MD_TIER_PWD)){msg.innerHTML='<div class="alert alert-danger">Identifiants incorrects</div>';return;}
const r=await tierLogin(u);if(r.ok){currentUser={id:r.user.id,name:r.user.name,role:"tier"};isAdmin=false;isTier=true;enterApp();}else msg.innerHTML='<div class="alert alert-'+(r.pending?"warning":"danger")+'">'+esc(r.msg)+"</div>";}
async function showAccessRequest(){const n=prompt("Votre prénom :");if(!n)return;const p=prompt("Mot de passe :");if(p!==MD_deob(MD_TIER_PWD)){toast("❌ Identifiants incorrects");return;}const r=await tierLogin(n);toast(r.ok?"✅ Accès accordé":r.msg,4000);}
function enterApp(){document.getElementById("loginSection").classList.add("hidden");document.getElementById("mainApp").classList.remove("hidden");document.getElementById("currentUserDisplay").textContent=currentUser.name;const b=document.getElementById("userBadge");b.textContent=isAdmin?"Administrateur":"Tiers (lecture seule)";b.style.background=isAdmin?"linear-gradient(120deg,#f59e0b,#ef4444)":"linear-gradient(120deg,#a3e635,#22d3ee)";b.style.color="#04121c";document.querySelectorAll(".admin-only").forEach(el=>el.classList.toggle("hidden",!isAdmin));window.__MD_IS_ADMIN=isAdmin;MD_applyIOGates();if(isAdmin){renderTiers();renderAdminStats();}if(isTier)startTierWatchdog();MD_checkPublication();MD_renderSelfCheck();MD_renderLiveFiches();MD_renderHistory();}
function logout(){currentUser=null;isAdmin=false;isTier=false;window.__MD_IS_ADMIN=false;if(tierWatchdog){clearInterval(tierWatchdog);tierWatchdog=null;}document.querySelectorAll(".admin-only").forEach(el=>el.classList.add("hidden"));document.getElementById("mainApp").classList.add("hidden");document.getElementById("loginSection").classList.remove("hidden");document.getElementById("loginUsername").value="";document.getElementById("loginPassword").value="";document.getElementById("loginMessage").innerHTML="";}
function startTierWatchdog(){if(tierWatchdog)clearInterval(tierWatchdog);tierWatchdog=setInterval(async()=>{if(!isTier||!currentUser)return;await regLoad();const u=REG.users.find(x=>x.id===currentUser.id);if(!u||u.status!=="granted"){toast("🚫 Accès révoqué. Déconnexion.",4000);logout();}},12000);}
function renderAdminStats(){const el=document.getElementById("adminStats");if(!el)return;const g=REG.users.filter(u=>u.status==="granted").length,p=REG.users.filter(u=>u.status==="pending").length,r=REG.users.filter(u=>u.status==="revoked"||u.status==="denied").length;el.innerHTML='<div class="stat-grid"><div class="stat"><b>'+g+'</b>Autorisés</div><div class="stat"><b>'+p+'</b>En attente</div><div class="stat"><b>'+r+'</b>Révoqués</div><div class="stat"><b>'+(PUB.rev||0)+"</b>Révision</div></div>";const pr=document.getElementById("pubRev");if(pr)pr.textContent="Révision actuelle : "+(PUB.rev||0);}
function renderTiers(){const el=document.getElementById("tiersTable");if(!el)return;if(!REG.users.length){el.innerHTML='<div class="alert alert-info">Aucun tiers.</div>';return;}let h='<div>';REG.users.forEach(u=>{const st=u.status==="granted"?"✅ Autorisé":u.status==="pending"?"⏳ En attente":"🚫 Révoqué";h+='<div class="hist-row" style="cursor:default"><div class="grow"><b>'+esc(u.name)+'</b> · '+st+' · '+new Date(u.ts).toLocaleDateString("fr-FR")+'</div><div>'+(u.status!=="granted"?'<button class="btn btn-success" style="padding:6px 12px" onclick="tierGrant(\''+esc(u.id)+'\')">Autoriser</button>':'<button class="btn btn-danger" style="padding:6px 12px" onclick="tierRevoke(\''+esc(u.id)+'\')">Révoquer</button>')+' <button class="btn btn-secondary" style="padding:6px 12px" onclick="tierDelete(\''+esc(u.id)+'\')">Suppr.</button></div></div>';});el.innerHTML=h+"</div>";}
async function tierGrant(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="granted";u.at=null;regLog("Autorisé : "+u.name);await regSave();renderTiers();renderAdminStats();toast("✅ Autorisé : "+u.name);}
async function tierRevoke(id){await regLoad();const u=REG.users.find(x=>x.id===id);if(!u)return;u.status="revoked";regLog("Révoqué : "+u.name);await regSave();renderTiers();renderAdminStats();toast("🚫 Révoqué : "+u.name);}
async function tierDelete(id){await regLoad();const u=REG.users.find(x=>x.id===id);REG.users=REG.users.filter(x=>x.id!==id);regLog("Supprimé : "+(u?u.name:id));await regSave();renderTiers();renderAdminStats();toast("🗑️ Supprimé");}
async function MD_publishToTiers(note){if(!isAdmin){toast("❌ Réservé admin");return;}PUB.rev=(PUB.rev||0)+1;PUB.ts=Date.now();PUB.note=note||"";await regSave();bcast({t:"pub",rev:PUB.rev});renderAdminStats();toast("📡 Diffusé rév "+PUB.rev,3500);}
function MD_publishPrompt(){const n=prompt("Note de diffusion :","Mise à jour base");if(n===null)return;MD_publishToTiers(n);}
async function MD_checkPublication(){await regLoad();const l=parseInt(localStorage.getItem(REV_KEY)||"0",10);if((PUB.rev||0)>l){localStorage.setItem(REV_KEY,String(PUB.rev));await MD_applyUpdateBatch("Diffusion admin rév "+PUB.rev);return true;}return false;}
function MD_applyIOGates(){if(window.__MD_IO_GATED)return;const eJ=window.MD_exportJSON,eC=window.MD_exportCSV,iJ=window.MD_importJSON,iC=window.MD_importCSV;
window.MD_exportJSON=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eJ&&eJ();};
window.MD_exportCSV=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eC&&eC();};
window.MD_importJSON=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iJ&&iJ(el);};
window.MD_importCSV=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iC&&iC(el);};
window.__MD_IO_GATED=true;}
if(!window.MD_exportJSON)window.MD_exportJSON=function(){const m=MegaBase.get();if(!m){toast("❌ Base vide");return;}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(m)],{type:"application/json"}));a.download="mondiag_base.json";a.click();toast("✅ Export JSON");};
if(!window.MD_exportCSV)window.MD_exportCSV=function(){const m=MegaBase.get();if(!m){toast("❌ Base vide");return;}const rows=[["brand","model","engine","code","fuel","power","torque","years"]];Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>rows.push([b,mn,e.name,e.code,e.fuel,e.power,e.torque,e.years.join("-")]))));const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="mondiag_motorisations.csv";a.click();toast("✅ Export CSV");};
if(!window.MD_importJSON)window.MD_importJSON=function(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");MD_PLAN=MD_buildPlan(m);m.stats=MD_statsOf(m,m.fichesIntegrated||0);await MegaMemory.set(MEM_KEY,m);MegaBase.inject(m);MD_fillBrands();MD_fillStats();MD_fillFicheBrands();MD_renderUpdatePanel();MD_renderLiveFiches();await MD_renderSelfCheck();toast("✅ Import JSON appliqué");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);};
if(!window.MD_importCSV)window.MD_importCSV=function(el){if(el)el.value="";toast("❌ Import CSV non disponible : utilisez Import JSON");};

/* ================= MAJ ================= */
function MD_updateInfo(){const last=parseInt(localStorage.getItem(KEY_LAST)||"0",10);const auto=localStorage.getItem(KEY_AUTO)!=="0";const now=Date.now(),next=last?last+INTERVAL_MS:now;return{last,auto,next,due:now>=next};}
function MD_setAuto(v){localStorage.setItem(KEY_AUTO,v?"1":"0");MD_renderUpdatePanel();toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}
function MD_renderUpdatePanel(){const i=MD_updateInfo();const L=document.getElementById("updLast"),N=document.getElementById("updNext"),A=document.getElementById("updAutoToggle"),S=document.getElementById("updStatus");
if(L)L.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";if(N)N.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";if(A)A.checked=i.auto;
if(S){S.className="alert "+(i.due?"alert-warning":"alert-success");S.innerHTML=i.due?"⚠️ Mise à jour disponible.":"✅ À jour — prochaine auto dans "+Math.max(0,Math.ceil((i.next-Date.now())/86400000))+" j.";}
MD_renderBatchPanel();}
function MD_renderBatchPanel(){const el=document.getElementById("batchReport");if(!el)return;const b=MD_batchInfo();
el.innerHTML='<div class="alert '+(b.remaining===0?"alert-success":"alert-info")+'"><b>🧬 Lots de '+MD_BATCH_SIZE+' fiches</b><br>Lot <b>'+b.batch+"</b>/"+b.batchesTotal+" — <b>"+b.integrated.toLocaleString("fr-FR")+"</b>/"+b.total.toLocaleString("fr-FR")+" fiches (<b>"+b.percent+"%</b>)"+(b.remaining>0?"<br>Reste <b>"+b.remaining.toLocaleString("fr-FR")+"</b> fiches.":"<br>✅ Catalogue complet intégré.")+'</div><div style="background:var(--ink2);border:1px solid var(--line);border-radius:10px;height:14px;overflow:hidden;margin:8px 0"><div style="width:'+b.percent+'%;height:100%;background:var(--grad-a)"></div></div>';}
async function MD_applyUpdateBatch(label){toast("🧬 "+label+" : +"+MD_BATCH_SIZE+" fiches…");
let r=await MD_integrateNextBatch();
if(!r.mega||!r.mega.stats||r.mega.stats.brands===0){await MD_repairBase();r={mega:MegaBase.get(),state:MD_batchState(),added:0,done:false};}
let mega=r.mega;const amp=MD_amplify(mega);mega=amp.mega;await MegaMemory.set(MEM_KEY,mega);MegaBase.inject(mega);
localStorage.setItem(KEY_LAST,String(Date.now()));
MD_fillBrands();MD_fillStats();MD_fillFicheBrands();MD_renderUpdatePanel();MD_renderFiches();MD_renderLiveFiches();await MD_renderSelfCheck();
toast(r.done?"✅ Catalogue COMPLET : "+mega.stats.fiches.toLocaleString("fr-FR")+" fiches":"✅ +"+r.added+" fiches (lot "+r.state.batch+") — intégré "+mega.stats.fichesIntegrated.toLocaleString("fr-FR"),4000);return r;}
async function MD_forceUpdate(){await MD_applyUpdateBatch("MAJ manuelle");}
async function MD_checkAutoUpdate(){const i=MD_updateInfo();if(i.auto&&i.due){await MD_applyUpdateBatch("MAJ auto 15 j");return;}MD_renderUpdatePanel();}
async function MD_integrateAllNow(){if(!window.__MD_IS_ADMIN){toast("❌ Réservé admin");return;}toast("⏩ Intégration totale…");const r=await MD_integrateAll();let mega=r.mega;const amp=MD_amplify(mega);mega=amp.mega;await MegaMemory.set(MEM_KEY,mega);MegaBase.inject(mega);localStorage.setItem(KEY_LAST,String(Date.now()));MD_fillBrands();MD_fillStats();MD_fillFicheBrands();MD_renderUpdatePanel();MD_renderFiches();MD_renderLiveFiches();await MD_renderSelfCheck();toast("✅ Complet : "+mega.stats.fiches.toLocaleString("fr-FR")+" fiches",4000);}
async function MD_runMaintenance(){toast("🩺 Vérification + amplification…");let mega=MegaBase.get();if(!mega||!mega.stats||mega.stats.brands===0){mega=await MD_repairBase();}const amp=MD_amplify(mega);MegaBase.inject(amp.mega);await MegaMemory.set(MEM_KEY,amp.mega);MD_fillBrands();MD_fillStats();MD_renderBatchPanel();MD_renderFiches();MD_renderLiveFiches();const sc=await MD_renderSelfCheck();toast("🧬 +"+(amp.report.addedEngines+amp.report.addedVariants)+" motorisations, "+amp.report.linkedFaults+" corrélations");return{amp:amp.report,check:sc};}
setInterval(()=>{MD_checkAutoUpdate();},6*3600*1000);
window.MD_updateInfo=MD_updateInfo;window.MD_setAuto=MD_setAuto;window.MD_renderUpdatePanel=MD_renderUpdatePanel;window.MD_renderBatchPanel=MD_renderBatchPanel;window.MD_forceUpdate=MD_forceUpdate;window.MD_checkAutoUpdate=MD_checkAutoUpdate;window.MD_runMaintenance=MD_runMaintenance;window.MD_integrateAllNow=MD_integrateAllNow;window.MD_applyUpdateBatch=MD_applyUpdateBatch;

/* ================= PDF ================= */
function MD_pdfFromFiche(f){if(window.jspdf&&window.jspdf.jsPDF){const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:"mm",format:"a4"});const W=210,M=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*0.45;});y+=1.5;};
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text("MON DIAG — FICHE "+f.id,M,8);y=20;
line("Source : "+f.source,9);if(f.tsbRef)line("Référence vérifiée : "+f.tsbRef,10,"bold",[200,30,30]);
line("VÉHICULE",12,"bold",[245,158,11]);line(f.brandName+" "+f.model+" ("+f.years[0]+"–"+f.years[1]+")",11,"bold");
line("Motorisation : "+f.engine.name+" · code "+f.engine.code+" · "+f.engine.fuel+" · "+f.engine.displacement+" cm³ · "+f.engine.power+" ch / "+f.engine.torque+" Nm",10);
line("PANNE DOCUMENTÉE",12,"bold",[245,158,11]);line(f.fault.name+" ["+f.fault.severity+"] · fréquence : "+f.fault.freq,11,"bold");
line("Plage km indicative : "+f.fault.km[0].toLocaleString("fr-FR")+"–"+f.fault.km[1].toLocaleString("fr-FR")+" km",10);
line("Symptômes : "+(f.fault.symptoms||[]).join(", "),10);line("Causes : "+(f.fault.causes||[]).join(", "),10);line("Solutions : "+(f.fault.fix||[]).join(", "),10);
line("Coût estimé : "+f.fault.cost[0]+"–"+f.fault.cost[1]+" €",10);if(f.fault.dtc&&f.fault.dtc.length)line("DTC : "+f.fault.dtc.join(", "),10);
if(f.maintenance){line("ENTRETIEN ("+f.engine.fuel+")",12,"bold",[245,158,11]);f.maintenance.services.forEach(s=>line("• "+s[0].toLocaleString("fr-FR")+" km : "+s[1].join(", "),9));}
line("Avertissement : fiche corrélée à confirmer par diagnostic constructeur / VIN / TSB.",9);
doc.save("MonDiag_Fiche_"+f.id.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF fiche téléchargé");}else toast("❌ jsPDF absent");}
function MD_fichePDF(i){const f=MD_ficheAt(i);if(!f){toast("❌ Fiche introuvable");return;}MD_pdfFromFiche(f);}
function MD_fichePDFobj(f){if(!f){toast("❌ Fiche introuvable");return;}MD_pdfFromFiche(f);}
window.MD_fichePDF=MD_fichePDF;window.MD_fichePDFobj=MD_fichePDFobj;
function MD_generatePDF(){const d=currentDiagnostic;if(!d){toast("❌ Analysez d'abord un diagnostic");return;}const a=__MD_ANALYSIS||{faults:[],tsbs:[],plan:null,conclusion:""};
if(window.jspdf&&window.jspdf.jsPDF){const{jsPDF}=window.jspdf;const doc=new jsPDF({unit:"mm",format:"a4"});const W=210,M=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*0.45;});y+=1.5;};
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text("MON DIAG — RAPPORT DE DIAGNOSTIC",M,8);y=20;
line("Date : "+new Date().toLocaleString("fr-FR")+"  |  Par : "+(currentUser?currentUser.name:"—"),9);
line("VÉHICULE",12,"bold",[245,158,11]);line((d.brandLabel||d.brand||"—")+" "+(d.model||"")+" — "+(d.engineLabel||d.engineCode||""),10);if(d.vin)line("VIN : "+d.vin,10);
line("SYMPTÔMES",12,"bold",[245,158,11]);line(d.symptoms||"—",10);
if(d.dtcCodes&&d.dtcCodes.length){line("CODES DTC",12,"bold",[245,158,11]);line(d.dtcCodes.join(", "),10);}
line("PANNES CORRÉLÉES",12,"bold",[245,158,11]);
if(a.faults.length)a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",10,"bold");line("  Causes : "+(f.causes||[]).join(", "),9);line("  Solutions : "+(f.fix||[]).join(", "),9);line("  Coût : "+f.cost[0]+"–"+f.cost[1]+" €",9);});else line("Aucune.",10);
line("TSB / RAPPELS",12,"bold",[245,158,11]);
if(a.tsbs.length)a.tsbs.forEach(t=>{line("• "+t.ref+" — "+t.issue,10);line("  Action : "+t.action,9);});else line("Aucun.",10);
if(a.plan){line("PLAN ENTRETIEN 200 000 km",12,"bold",[245,158,11]);a.plan.services.forEach(s=>line("• "+s[0].toLocaleString("fr-FR")+" km : "+s[1].join(", "),9));}
line("CONCLUSION",12,"bold",[245,158,11]);line(a.conclusion||"",10);
doc.save("MonDiag_"+(d.model||"rapport")+"_"+Date.now()+".pdf");toast("✅ PDF téléchargé");}
else{const w=window.open("","_blank");if(!w){toast("❌ Pop-up bloquée");return;}w.document.write("<html><head><title>Rapport</title></head><body onload='window.print()'><h1>MON DIAG</h1><p>"+new Date().toLocaleString("fr-FR")+"</p><h2>Véhicule</h2><p>"+esc(d.brandLabel||"")+" "+esc(d.model||"")+" "+esc(d.engineLabel||"")+"</p><h2>Symptômes</h2><p>"+esc(d.symptoms||"")+"</p><h2>Pannes</h2><ul>"+a.faults.map(f=>"<li>"+esc(f.name)+"</li>").join("")+"</ul><h2>Conclusion</h2><p>"+esc(a.conclusion||"")+"</p></body></html>");w.document.close();}}

/* ================= SÉLECTEURS + FICHES LIVE ================= */
function MD_currentEngine(){const es=document.getElementById("engineSelect");const sel=es&&es.selectedOptions[0];return sel&&sel.dataset.engine?JSON.parse(sel.dataset.engine):null;}
function MD_onBrand(){const bid=document.getElementById("brandSelect").value,ms=document.getElementById("modelSelect"),es=document.getElementById("engineSelect");ms.innerHTML='<option value="">--</option>';es.innerHTML='<option value="">--</option>';if(!bid)return;const models=MegaBase.models(bid);Object.keys(models).forEach(mn=>{const m=models[mn],o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+") "+m.segment;ms.appendChild(o);});MD_renderLiveFiches();}
function MD_onModel(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,es=document.getElementById("engineSelect");es.innerHTML='<option value="">--</option>';if(!bid||!mn){MD_renderLiveFiches();return;}MegaBase.engines(bid,mn).forEach(e=>{const o=document.createElement("option");o.value=e.code;o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")";o.dataset.engine=JSON.stringify(e);es.appendChild(o);});MD_renderLiveFiches();}
function MD_renderLiveFiches(){const wrap=document.getElementById("liveFiches"),cnt=document.getElementById("liveCount");if(!wrap)return;
const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=MD_currentEngine();
if(!bid||!mn||!e){wrap.innerHTML='<div class="alert alert-info">Sélectionnez marque → modèle → motorisation pour afficher instantanément toutes les fiches pannes détaillées.</div>';if(cnt)cnt.textContent="";return;}
const dom=(document.getElementById("liveDomain")||{}).value||"";const sort=(document.getElementById("liveSort")||{}).value||"sev";
let list=MD_faultsFor(e).map(id=>MEGA.faults[id]).filter(Boolean);
if(dom)list=list.filter(f=>f.domain===dom);
list=list.slice().sort((a,b)=>sort==="cost"?(b.cost[1]-a.cost[1]):sort==="km"?(a.km[0]-b.km[0]):((SEV_W[b.severity]||0)-(SEV_W[a.severity]||0)));
if(cnt)cnt.textContent=list.length+" panne(s) documentée(s) · "+e.name+" "+e.power+" ch";
if(!list.length){wrap.innerHTML='<div class="alert alert-warning">Aucune panne documentée pour ce filtre/domaine.</div>';return;}
wrap.innerHTML=list.map(f=>{const fiche=MD_makeFiche(bid,mn,e,f,e.years,null);return MD_ficheCardHTML(fiche,true);}).join("");}
function MD_ficheCardHTML(f,full){const cls=f.fault.severity==="CRITIQUE"?"crit":f.fault.severity==="Élevée"?"elev":"";
return '<div class="fiche-card '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" ("+f.years[0]+"–"+f.years[1]+") · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b></h5>"+
'<span class="sev '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+"</span> <span style='color:var(--mist);font-size:.8em'>"+esc(f.fault.freq)+" · km "+f.fault.km[0].toLocaleString("fr-FR")+"–"+f.fault.km[1].toLocaleString("fr-FR")+"</span>"+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+
(full?"<p><b>Symptômes :</b> "+esc((f.fault.symptoms||[]).join(", "))+"</p><p><b>Causes :</b> "+esc((f.fault.causes||[]).join(", "))+"</p><p><b>Solutions :</b> "+esc((f.fault.fix||[]).join(", "))+"</p><p><b>Coût :</b> "+f.fault.cost[0]+"–"+f.fault.cost[1]+" € · <b>DTC :</b> "+esc((f.fault.dtc||[]).join(", ")||"—")+"</p>":"")+
"<p><b>Source :</b> "+(f.verified?"✅ TSB vérifié "+esc(f.tsbRef):"🔎 corrélation experte")+"</p>"+
'<div class="row"><button class="btn btn-ghost" style="padding:6px 12px" onclick="MD_openFicheObj('+esc(JSON.stringify(f)).replace(/"/g,"&quot;")+')">🔍 Détail</button><button class="btn btn-secondary" style="padding:6px 12px" onclick="MD_fichePDFobj('+esc(JSON.stringify(f)).replace(/"/g,"&quot;")+')">📄 PDF</button></div></div>';}
function MD_openFicheObj(f){MD_openDrawer(f);}
function MD_openDrawer(f){const b=document.getElementById("drawerBody"),d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(!b||!d)return;
b.innerHTML="<h3 style='color:var(--cyan)'>"+esc(f.id)+"</h3>"+MD_ficheCardHTML(f,true)+
(f.maintenance?"<div class='panel'><h4>🔧 Entretien "+esc(f.engine.fuel)+"</h4>"+f.maintenance.services.map(sv=>"<p style='color:var(--mist)'><b style='color:var(--cyan)'>"+sv[0].toLocaleString("fr-FR")+" km</b> : "+esc(sv[1].join(", "))+" ("+sv[2][0]+"–"+sv[2][1]+" €)</p>").join("")+"</div>":"");
d.classList.add("open");if(s)s.classList.add("on");}
function MD_closeDrawer(){const d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("on");}
window.MD_closeDrawer=MD_closeDrawer;window.MD_openFicheObj=MD_openFicheObj;window.MD_renderLiveFiches=MD_renderLiveFiches;
function MD_fillBrands(){const sel=document.getElementById("brandSelect");if(!sel)return;const pb=sel.value,pm=document.getElementById("modelSelect").value,pe=document.getElementById("engineSelect").value;sel.innerHTML='<option value="">--</option>';const mega=MegaBase.get();if(!mega)return;Object.keys(mega.brandsByRegion).sort().forEach(r=>{const g=document.createElement("optgroup");g.label="Région "+r;mega.brandsByRegion[r].forEach(bid=>{const b=mega.brands[bid];if(!b)return;const o=document.createElement("option");o.value=bid;o.textContent=b.name+" ("+b.country+")";g.appendChild(o);});sel.appendChild(g);});if(pb&&mega.brands[pb]){sel.value=pb;MD_onBrand();const ms=document.getElementById("modelSelect");if(pm&&ms.querySelector('option[value="'+CSS.escape(pm)+'"]')){ms.value=pm;MD_onModel();const es=document.getElementById("engineSelect");if(pe&&es.querySelector('option[value="'+CSS.escape(pe)+'"]')){es.value=pe;MD_renderLiveFiches();}}}}
function MD_fillFicheBrands(){const sel=document.getElementById("ficheBrand");if(!sel)return;const mega=MegaBase.get();if(!mega)return;sel.innerHTML='<option value="">Toutes marques</option>';Object.values(mega.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});}
function MD_fillStats(){const s=MegaBase.stats(),el=document.getElementById("databaseStats");if(!el)return;if(!s){el.innerHTML='<div class="alert alert-warning">Base non chargée.</div>';return;}
el.innerHTML='<div class="stat-grid"><div class="stat"><b>'+s.brands+'</b>Marques</div><div class="stat"><b>'+s.models+'</b>Modèles</div><div class="stat"><b>'+s.engines+'</b>Motorisations</div><div class="stat"><b>'+s.faults+'</b>Pannes doc.</div><div class="stat"><b>'+s.tsb+'</b>TSB réels</div><div class="stat"><b>'+s.fiches.toLocaleString("fr-FR")+'</b>Fiches totales</div><div class="stat"><b>'+s.fichesIntegrated.toLocaleString("fr-FR")+'</b>Intégrées</div><div class="stat"><b>'+s.maintenance+'</b>Plans</div></div>';}

/* ================= DIAGNOSTIC / ANALYSE ================= */
function MD_newDiagnostic(){editingId=null;currentDiagnostic=null;document.getElementById("brandSelect").value="";MD_onBrand();document.getElementById("vinInput").value="";document.getElementById("symptoms").value="";document.getElementById("dtcCodes").value="";MD_renderLiveFiches();toast("＋ Nouveau diagnostic");}
function saveDiagnostic(){const e=MD_currentEngine();const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,b=bid?MegaBase.brand(bid):null;
const d={id:editingId||Date.now(),date:new Date().toISOString(),user:currentUser?currentUser.name:"—",brand:bid,brandLabel:b?b.name:bid,model:mn,engineCode:e?e.code:"",engineLabel:e?e.name:"",engineJSON:e?JSON.stringify(e):"",vin:document.getElementById("vinInput").value.trim().toUpperCase(),symptoms:document.getElementById("symptoms").value.trim(),dtcCodes:document.getElementById("dtcCodes").value.split("\n").map(s=>s.trim().toUpperCase()).filter(Boolean)};
if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
const l=MD_histLoad();const ix=l.findIndex(x=>x.id===d.id);if(ix>=0)l[ix]=d;else l.push(d);if(l.length>150)l.splice(0,l.length-150);MD_histSave(l);
currentDiagnostic=d;editingId=null;MD_renderHistory();toast(ix>=0?"✅ Diagnostic mis à jour":"✅ Diagnostic enregistré");}
function analyzeDiagnostic(){if(!currentDiagnostic){const l=MD_histLoad();if(l.length)currentDiagnostic=l[l.length-1];}
if(!currentDiagnostic){toast("⚠️ Enregistrez d'abord");return;}
const d=currentDiagnostic,e=d.engineJSON?JSON.parse(d.engineJSON):null;
const faults=e?MegaBase.faultsForEngine(e):[],tsbs=MegaBase.tsbForBrand(d.brand)||[],plan=e?MegaBase.maintenanceForFuel(e.fuel):null;
const sym=(d.symptoms||"").toLowerCase();
const scored=faults.map(f=>{let s=0;(f.symptoms||[]).forEach(x=>{if(sym.includes(String(x).toLowerCase().split(" ")[0]))s+=2;});(f.dtc||[]).forEach(c=>{if(d.dtcCodes.includes(c))s+=3;});return Object.assign({},f,{score:s});}).sort((a,b)=>(b.score-a.score)||((SEV_W[b.severity]||0)-(SEV_W[a.severity]||0)));
const conclusion="Analyse "+(d.brandLabel||d.brand)+" "+(d.model||"")+" : "+(scored.length?scored.length+" panne(s) corrélée(s). ":"aucune panne corrélée. ")+(tsbs.length?tsbs.length+" TSB/rappel(s) à vérifier. ":"")+"Expertise professionnelle recommandée.";
__MD_ANALYSIS={faults:scored,tsbs,plan,conclusion};
let h='<div class="alert alert-info"><b>Véhicule :</b> '+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+" — "+esc(d.engineLabel||"")+"</div><h3>⚠️ Pannes classées par pertinence</h3>";
h+=scored.length?scored.map(f=>{const fiche=MD_makeFiche(d.brand,d.model,e,f,e.years,null);return MD_ficheCardHTML(fiche,true);}).join(""):'<div class="alert alert-info">Aucune.</div>';
h+="<h3>📋 TSB / rappels</h3>"+(tsbs.length?tsbs.map(t=>'<div class="alert alert-danger"><b>'+esc(t.ref)+"</b> "+esc(t.issue)+"<br>Action : "+esc(t.action)+"</div>").join(""):'<div class="alert alert-info">Aucun.</div>');
if(plan){h+="<h3>🔧 Entretien</h3><div class='panel'>"+plan.services.map(s=>"<p style='color:var(--mist)'><b style='color:var(--cyan)'>"+s[0].toLocaleString("fr-FR")+" km</b> : "+esc(s[1].join(", "))+"</p>").join("")+"</div>";}
h+='<h3>📊 Conclusion</h3><div class="alert alert-success">'+esc(conclusion)+"</div>";
document.getElementById("analysisResult").innerHTML=h;showSection("analysis");}

/* ================= HISTORIQUE CRUD ================= */
function MD_histLoad(){try{return JSON.parse(localStorage.getItem(HIST_KEY))||[];}catch(e){return[];}}
function MD_histSave(l){try{localStorage.setItem(HIST_KEY,JSON.stringify(l));}catch(e){}}
function MD_renderHistory(){const el=document.getElementById("historyList"),cnt=document.getElementById("historyCount");if(!el)return;const l=MD_histLoad();
if(cnt)cnt.textContent=l.length+" diagnostic(s)";
if(!l.length){el.innerHTML='<div class="alert alert-info">Aucun diagnostic enregistré.</div>';return;}
el.innerHTML=l.map((d,i)=>'<div class="hist-row" draggable="true" ondragstart="MD_histDragStart(event,'+d.id+')" ondragover="MD_histDragOver(event)" ondrop="MD_histDrop(event,'+d.id+')">'+
'<input type="checkbox" '+(HIST_SEL.has(d.id)?"checked":"")+' onchange="MD_histToggle('+d.id+',this.checked)">'+
'<div class="grow"><b style="color:var(--sand)">'+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+'</b> <span style="color:var(--mist)">'+esc(d.engineLabel||"")+'</span><br><span style="color:var(--mist);font-size:.85em">'+new Date(d.date).toLocaleString("fr-FR")+" · "+esc((d.symptoms||"").slice(0,70))+'</span></div>'+
'<div><button class="btn btn-ghost" style="padding:6px 12px" onclick="MD_histEdit('+d.id+')">✏️</button><button class="btn btn-danger" style="padding:6px 12px" onclick="MD_histDelete('+d.id+')">🗑</button></div></div>').join("");}
function MD_histToggle(id,on){if(on)HIST_SEL.add(id);else HIST_SEL.delete(id);}
function MD_histEdit(id){const l=MD_histLoad();const d=l.find(x=>x.id===id);if(!d)return;editingId=id;currentDiagnostic=d;
document.getElementById("brandSelect").value=d.brand||"";MD_onBrand();document.getElementById("modelSelect").value=d.model||"";MD_onModel();
const es=document.getElementById("engineSelect");if(d.engineCode&&es.querySelector('option[value="'+CSS.escape(d.engineCode)+'"]'))es.value=d.engineCode;
document.getElementById("vinInput").value=d.vin||"";document.getElementById("symptoms").value=d.symptoms||"";document.getElementById("dtcCodes").value=(d.dtcCodes||[]).join("\n");
MD_renderLiveFiches();showSection("diagnostic");toast("✏️ Édition du diagnostic — enregistrez pour valider");}
function MD_histDelete(id){const l=MD_histLoad();const ix=l.findIndex(x=>x.id===id);if(ix<0)return;const removed=l.splice(ix,1)[0];MD_histSave(l);HIST_SEL.delete(id);MD_renderHistory();
LAST_DELETED={items:[{item:removed,index:ix}]};toast("🗑 Diagnostic supprimé","5000","Annuler",()=>{const ll=MD_histLoad();LAST_DELETED.items.forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));MD_histSave(ll);MD_renderHistory();toast("↩️ Restauré");});}
function MD_histDeleteSelected(){if(!HIST_SEL.size){toast("⚠️ Aucune sélection");return;}const l=MD_histLoad();const removed=[];
for(let i=l.length-1;i>=0;i--){if(HIST_SEL.has(l[i].id)){removed.push({item:l[i],index:i});l.splice(i,1);}}
MD_histSave(l);HIST_SEL.clear();MD_renderHistory();LAST_DELETED={items:removed.reverse()};
toast("🗑 "+removed.length+" supprimé(s)","6000","Annuler",()=>{const ll=MD_histLoad();LAST_DELETED.items.forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));MD_histSave(ll);MD_renderHistory();toast("↩️ Restaurés");});}
function MD_histDragStart(ev,id){HIST_DRAG=id;ev.dataTransfer.effectAllowed="move";try{ev.dataTransfer.setData("text/plain",String(id));}catch(e){}ev.currentTarget.classList.add("dragging");}
function MD_histDragOver(ev){ev.preventDefault();ev.dataTransfer.dropEffect="move";}
function MD_histDrop(ev,id){ev.preventDefault();if(HIST_DRAG==null||HIST_DRAG===id)return;const l=MD_histLoad();const from=l.findIndex(x=>x.id===HIST_DRAG),to=l.findIndex(x=>x.id===id);if(from<0||to<0)return;const[m]=l.splice(from,1);l.splice(to,0,m);MD_histSave(l);HIST_DRAG=null;MD_renderHistory();toast("↕️ Ordre mis à jour");}
window.MD_histDragStart=MD_histDragStart;window.MD_histDragOver=MD_histDragOver;window.MD_histDrop=MD_histDrop;window.MD_histToggle=MD_histToggle;window.MD_histEdit=MD_histEdit;window.MD_histDelete=MD_histDelete;window.MD_histDeleteSelected=MD_histDeleteSelected;window.MD_renderHistory=MD_renderHistory;window.MD_newDiagnostic=MD_newDiagnostic;

/* ================= NAVIGATEUR FICHES + VUES ================= */
function MD_viewsLoad(){try{return JSON.parse(localStorage.getItem(VIEWS_KEY))||[];}catch(e){return[];}}
function MD_viewsSave(v){try{localStorage.setItem(VIEWS_KEY,JSON.stringify(v));}catch(e){}}
function MD_renderViews(){const el=document.getElementById("viewChips");if(!el)return;const v=MD_viewsLoad();
el.innerHTML=v.length?v.map(x=>'<span class="viewchip" onclick="MD_applyView(\''+esc(x.name)+'\')">'+esc(x.name)+'<button onclick="event.stopPropagation();MD_deleteView(\''+esc(x.name)+'\')">✕</button></span>').join(""):'<span style="color:var(--mist);font-size:.85em">Aucune vue enregistrée.</span>';}
function MD_saveView(){const name=prompt("Nom de la vue :","Ma vue");if(!name)return;const v=MD_viewsLoad();const entry={name,q:FICHE_QUERY,brand:FICHE_BRAND,sev:FICHE_SEV,fuel:FICHE_FUEL,sort:FICHE_SORT};
const ix=v.findIndex(x=>x.name===name);if(ix>=0)v[ix]=entry;else v.push(entry);MD_viewsSave(v);MD_renderViews();toast("💾 Vue enregistrée : "+name);}
function MD_applyView(name){const v=MD_viewsLoad().find(x=>x.name===name);if(!v)return;FICHE_QUERY=v.q||"";FICHE_BRAND=v.brand||"";FICHE_SEV=v.sev||"";FICHE_FUEL=v.fuel||"";FICHE_SORT=v.sort||"id";FICHE_PAGE=0;
const set=(id,val)=>{const el=document.getElementById(id);if(el)el.value=val;};set("ficheSearch",FICHE_QUERY);set("ficheBrand",FICHE_BRAND);set("ficheSev",FICHE_SEV);set("ficheFuel",FICHE_FUEL);set("ficheSort",FICHE_SORT);MD_renderFiches();toast("👁 Vue : "+name);}
function MD_deleteView(name){MD_viewsSave(MD_viewsLoad().filter(x=>x.name!==name));MD_renderViews();toast("🗑 Vue supprimée");}
window.MD_saveView=MD_saveView;window.MD_applyView=MD_applyView;window.MD_deleteView=MD_deleteView;
function MD_ficheSearch(){FICHE_QUERY=(document.getElementById("ficheSearch").value||"").toLowerCase();FICHE_BRAND=document.getElementById("ficheBrand").value;FICHE_SEV=document.getElementById("ficheSev").value;FICHE_FUEL=document.getElementById("ficheFuel").value;FICHE_SORT=document.getElementById("ficheSort").value;FICHE_PAGE=0;MD_renderFiches();}
function MD_fichePage(d){FICHE_PAGE=Math.max(0,FICHE_PAGE+d);MD_renderFiches();}
function MD_collectIndices(){const mega=MegaBase.get();const limit=mega.fichesIntegrated||0;const out=[];
for(const en of MD_PLAN.engines){if(FICHE_BRAND&&en.b!==FICHE_BRAND)continue;if(FICHE_FUEL&&en.e.fuel!==FICHE_FUEL)continue;
const bn=(mega.brands[en.b]||{}).name||en.b;const hay=(bn+" "+en.m+" "+en.e.name+" "+en.e.code).toLowerCase();
if(FICHE_QUERY&&hay.indexOf(FICHE_QUERY)<0){let any=false;for(const fid of en.faults){if((mega.faults[fid]||{}).name&&mega.faults[fid].name.toLowerCase().indexOf(FICHE_QUERY)>=0){any=true;break;}}if(!any)continue;}
for(let k=0;k<en.count;k++){const i=en.off+k;if(i>=limit)break;const fi=Math.floor(k/en.bands.length);const f=mega.faults[en.faults[fi]];if(!f)continue;
if(FICHE_SEV&&f.severity!==FICHE_SEV)continue;
if(FICHE_QUERY&&hay.indexOf(FICHE_QUERY)<0&&f.name.toLowerCase().indexOf(FICHE_QUERY)<0)continue;
out.push({i,sev:SEV_W[f.severity]||0,cost:f.cost[1],km:f.km[0]});}}
if(FICHE_SORT==="sev")out.sort((a,b)=>b.sev-a.sev||a.i-b.i);else if(FICHE_SORT==="cost")out.sort((a,b)=>b.cost-a.cost||a.i-b.i);else if(FICHE_SORT==="km")out.sort((a,b)=>a.km-b.km||a.i-b.i);else out.sort((a,b)=>a.i-b.i);
return out;}
function MD_renderFiches(){const list=document.getElementById("ficheList"),info=document.getElementById("ficheInfo");if(!list)return;
const mega=MegaBase.get();if(!mega||!MD_PLAN){list.innerHTML='<div class="alert alert-warning">Base non chargée.</div>';return;}
const limit=mega.fichesIntegrated||0;const PAGE=40;let indices;
const filtered=FICHE_QUERY||FICHE_BRAND||FICHE_SEV||FICHE_FUEL||FICHE_SORT!=="id";
if(!filtered){const start=FICHE_PAGE*PAGE;indices=[];for(let i=start;i<Math.min(start+PAGE,limit);i++)indices.push({i});if(info)info.textContent="Fiches "+(limit?start+1:0)+"–"+Math.min(start+PAGE,limit)+" sur "+limit.toLocaleString("fr-FR")+" intégrées ("+MD_PLAN.total.toLocaleString("fr-FR")+" totales).";}
else{const all=MD_collectIndices();const start=FICHE_PAGE*PAGE;indices=all.slice(start,start+PAGE);if(info)info.textContent=all.length.toLocaleString("fr-FR")+" fiche(s) correspondante(s) · page "+(FICHE_PAGE+1)+"/"+Math.max(1,Math.ceil(all.length/PAGE));}
const results=indices.map(x=>MD_ficheAt(x.i)).filter(Boolean);
list.innerHTML=results.length?results.map(f=>MD_ficheCardHTML(f,false)).join(""):'<div class="alert alert-info">Aucune fiche dans la plage intégrée / filtres.</div>';
const prev=document.getElementById("fichePrev"),next=document.getElementById("ficheNext");if(prev)prev.disabled=FICHE_PAGE===0;if(next)next.disabled=results.length<PAGE;}
window.MD_renderFiches=MD_renderFiches;window.MD_ficheSearch=MD_ficheSearch;window.MD_fichePage=MD_fichePage;
function MD_showFiche(i){const f=MD_ficheAt(i);if(!f){toast("❌ Fiche introuvable");return;}MD_openDrawer(f);}
window.MD_showFiche=MD_showFiche;

/* ================= NAVIGATION ================= */
function showSection(n){document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));const s=document.getElementById(n+"Section");if(s)s.classList.add("active");
document.querySelectorAll(".nav-tab").forEach(t=>{const oc=t.getAttribute("onclick")||"";t.classList.toggle("active",oc.indexOf("'"+n+"'")>-1);});
if(n==="admin"&&isAdmin){renderTiers();renderAdminStats();}
if(n==="updates"){MD_renderUpdatePanel();MD_renderSelfCheck();}
if(n==="database")MD_fillStats();
if(n==="fiches"){MD_renderViews();MD_renderFiches();}
if(n==="history")MD_renderHistory();
if(n==="diagnostic")MD_renderLiveFiches();}

/* ================= AUTO-VÉRIFICATION ================= */
async function MD_selfCheck(){const checks=[],add=(n,ok,i,l)=>checks.push({name:n,ok:!!ok,info:i||"",level:l||"error"});
const IDS=["loginSection","mainApp","loginUsername","loginPassword","loginMessage","brandSelect","modelSelect","engineSelect","vinInput","symptoms","dtcCodes","analysisResult","databaseStats","updStatus","updLast","updNext","updAutoToggle","exportType","importJSONFile","importCSVFile","importReport","adminStats","tiersTable","pubRev","toast","selfcheckReport","batchReport","ficheList","ficheInfo","ficheSearch","ficheBrand","ficheSev","ficheFuel","ficheSort","fichePrev","ficheNext","liveFiches","liveCount","liveDomain","liveSort","historyList","historyCount","viewChips","ecmCanvas","ecmDock","drawer","drawerBody","drawerScrim"];
const md=IDS.filter(i=>!document.getElementById(i));add("DOM critique ("+(IDS.length-md.length)+"/"+IDS.length+")",md.length===0,md.join(", ")||"tous présents");
const FNS=["handleLogin","logout","showSection","saveDiagnostic","analyzeDiagnostic","MD_generatePDF","MD_exportJSON","MD_importJSON","MD_forceUpdate","MD_setAuto","MD_publishToTiers","tierGrant","tierRevoke","MD_amplifyIfNeeded","MD_selfCheck","MD_runMaintenance","MD_integrateNextBatch","MD_fillBrands","MD_bootBase","MD_repairBase","MD_ficheAt","MD_renderFiches","MD_fichePDF","MD_renderLiveFiches","MD_renderHistory","MD_histDelete","MD_saveView"];
const mf=FNS.filter(f=>typeof window[f]!=="function");add("Fonctions ("+(FNS.length-mf.length)+"/"+FNS.length+")",mf.length===0,mf.join(", ")||"toutes présentes");
add("Identifiants masqués intègres",MD_deob(MD_ADMIN_USER).length===5&&MD_deob(MD_ADMIN_PWD).length===10&&MD_deob(MD_TIER_PWD).length===8,"déchiffrement valide");
add("Champs login sans masquage",document.getElementById("loginUsername").type==="text"&&document.getElementById("loginPassword").type==="text","saisie visible");
const mega=MegaBase.get();add("Base chargée",!!mega,mega?"source : "+(window.MD_BOOT_SOURCE||"runtime"):"ABSENTE");
const bi=MD_batchInfo();
if(mega&&MD_PLAN){const nb=Object.keys(mega.brands||{}).length;let ne=0,nm=0;Object.keys(mega.engines||{}).forEach(b=>Object.keys(mega.engines[b]).forEach(m=>ne+=mega.engines[b][m].length));Object.keys(mega.brands).forEach(b=>nm+=Object.keys(mega.brands[b].models).length);
const integrating=bi.remaining>0;
add("Marques ≥ 150",nb>=150,nb+" marques"+(integrating?" · intégration "+bi.integrated+"/"+bi.total:""),integrating&&nb<150?"warn":"error");
add("Modèles ≥ 800",nm>=800,nm+" modèles");add("Motorisations ≥ 2000",ne>=2000,ne+" motorisations");
add("Fiches totales ≥ 20000",MD_PLAN.total>=MD_FICHE_TARGET,MD_PLAN.total.toLocaleString("fr-FR")+" fiches corrélées");
add("Fiches intégrées > 0",bi.integrated>0,bi.integrated.toLocaleString("fr-FR")+" intégrées");
const sample=MD_ficheAt(Math.max(0,bi.integrated-1));add("Fiche échantillon valide",!!(sample&&sample.fault&&sample.engine&&sample.brandName),sample?sample.id+" · "+sample.brandName+" "+sample.model:"aucune");
let orph=0,by=0,be=0,dup=0;const seen={};
for(const bid in mega.engines)for(const mn in mega.engines[bid]){const model=mega.brands[bid]&&mega.brands[bid].models?mega.brands[bid].models[mn]:null;for(const e of mega.engines[bid][mn]){if(!e.code||!e.fuel||!e.power)be++;if(e.years&&e.years[0]>e.years[1])by++;if(model&&e.years&&(e.years[0]<model.years[0]-1||e.years[1]>model.years[1]+1))by++;const k=bid+"|"+mn+"|"+e.code+"|"+e.power;if(seen[k])dup++;seen[k]=1;(e.faults||[]).forEach(fid=>{if(!mega.faults[fid])orph++;});}}
add("Moteurs valides",be===0,be+" invalide(s)");add("Années cohérentes",by===0,by+" incohérente(s)");add("Doublons moteurs",dup===0,dup+" doublon(s)");add("Références pannes",orph===0,orph+" orphelin(s)");
let bt=0;(mega.tsb||[]).forEach(t=>(t.brands||[]).forEach(b=>{if(!mega.brands[b])bt++;}));add("TSB rattachés marques",bt===0,bt+" hors catalogue","warn");
add("Amplification à jour",mega.ampVersion===MD_AMP_VERSION,"v"+(mega.ampVersion||0)+"/v"+MD_AMP_VERSION);}
add("Fond ECM actif",!!document.getElementById("ecmCanvas"),"canvas présent");
add("localStorage",(()=>{try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return true;}catch(e){return false;}})(),"ok");
add("IndexedDB","indexedDB" in window,"indexedDB" in window?"disponible":"absent","warn");
add("Firebase",!!db,db?"connecté":"repli local","warn");add("Service Worker","serviceWorker" in navigator,"supporté","warn");
const errs=checks.filter(c=>!c.ok&&c.level==="error"),warns=checks.filter(c=>!c.ok&&c.level==="warn");
const score=Math.round(100*checks.filter(c=>c.ok).length/checks.length);
const r={ts:Date.now(),score,ok:errs.length===0,errors:errs.length,warnings:warns.length,checks};
try{const log=JSON.parse(localStorage.getItem("mondiag_selfcheck_log")||"[]");log.unshift(r);if(log.length>20)log.length=20;localStorage.setItem("mondiag_selfcheck_log",JSON.stringify(log));}catch(e){}
return r;}
async function MD_renderSelfCheck(){const r=await MD_selfCheck(),el=document.getElementById("selfcheckReport");if(!el)return r;
let h='<div class="alert '+(r.ok?"alert-success":"alert-danger")+'">Score intégrité : <b>'+r.score+"%</b> — "+(r.ok?"✅ Aucune erreur bloquante":"❌ "+r.errors+" erreur(s)")+(r.warnings?" · ⚠️ "+r.warnings+" avert.":"")+"</div>";
if(!r.ok)h+='<button class="btn btn-danger" onclick="MD_repairBase()">🛠️ Réparer la base</button>';
h+='<ul style="margin-left:18px;color:var(--mist)">';r.checks.forEach(c=>{h+="<li>"+(c.ok?"✅":(c.level==="warn"?"⚠️":"❌"))+" <b style='color:var(--sand)'>"+esc(c.name)+"</b> : "+esc(c.info)+"</li>";});
el.innerHTML=h+"</ul>";return r;}
window.MD_selfCheck=MD_selfCheck;window.MD_renderSelfCheck=MD_renderSelfCheck;

/* ================= BOOT ================= */
function MD_bootBase(){if(_bootP)return _bootP;_bootP=(async()=>{
let mega=null,source="none";
try{mega=await MegaMemory.get(MEM_KEY);}catch(e){}
if(mega&&mega.brands&&Object.keys(mega.brands).length&&mega.stats&&mega.stats.brands>0){source="megamemory";MD_PLAN=MD_buildPlan(mega);}
else{const r=await MD_integrateNextBatch();mega=r.mega;source="batch";localStorage.setItem(KEY_LAST,String(Date.now()));toast("🧬 Premier lot : "+r.state.integrated.toLocaleString("fr-FR")+"/"+r.state.total.toLocaleString("fr-FR")+" fiches",4000);}
if(!mega||!mega.stats||mega.stats.brands===0){mega=await MD_repairBase();source="repair";}
const amp=MD_amplifyIfNeeded(mega);
if(amp.amplified){mega=amp.mega;try{await MegaMemory.set(MEM_KEY,mega);}catch(e){}}
MegaBase.inject(mega);window.MD_BOOT_SOURCE=source;return mega;})();return _bootP;}
window.MD_bootBase=MD_bootBase;
window.addEventListener("DOMContentLoaded",async function(){
ECM.init();
regLoadLocal();MD_applyIOGates();window.__MD_IS_ADMIN=false;
try{if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag_v1");CH.onmessage=ev=>{const m=ev.data||{};if(m.t==="reg"&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();});if(m.t==="pub")MD_checkPublication();};}}catch(e){}
window.addEventListener("storage",ev=>{if(ev.key===REG_KEY&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();});if(ev.key===PUB_KEY)MD_checkPublication();if(ev.key===HIST_KEY)MD_renderHistory();});
["loginUsername","loginPassword"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("keydown",e=>{if(e.key==="Enter")handleLogin();});});
const mega=await MD_bootBase();
if(mega){MD_fillBrands();MD_fillStats();MD_fillFicheBrands();MD_renderViews();const l=MD_histLoad();if(l.length)currentDiagnostic=l[l.length-1];}
MD_renderUpdatePanel();MD_checkAutoUpdate();await MD_checkPublication();MD_renderSelfCheck();MD_renderFiches();MD_renderHistory();MD_renderLiveFiches();});
