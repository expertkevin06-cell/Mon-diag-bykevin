/* MON DIAG v17 — corrélation des puissances réelles + auto-vérification */
const firebaseConfig={apiKey:"AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",authDomain:"diag-kevin.firebaseapp.com",projectId:"diag-kevin",storageBucket:"diag-kevin.appspot.com",messagingSenderId:"7479720363",appId:"1:7479720363:web:05c047578987e9da43baee"};
let db=null;try{firebase.initializeApp(firebaseConfig);db=firebase.firestore();}catch(e){db=null;}
window.db=db;
const OB=42,A_U=[75,78,71,67,68],A_P=[97,79,92,67,68,18,25,28,26,26],T_P=[111,82,90,79,88,94,18,25];
function deob(a){return a.map(c=>String.fromCharCode(c^OB)).join("");}
const REG_KEY="mondiag_tiers_v1",PUB_KEY="mondiag_pub_v1",REV_KEY="mondiag_rev_local",HIST_KEY="mondiag_history",BATCH_KEY="mondiag_batch_state",MEM_KEY="base",KEY_LAST="mondiag_last_update_ts",KEY_AUTO="mondiag_auto_update_enabled",VIEWS_KEY="mondiag_views";
const BATCH=1500,AMPV=17,TARGET=20000,INTERVAL=15*24*3600*1000;
let currentUser=null,isAdmin=false,isTier=false,currentDiagnostic=null,editingId=null,ANALYSIS=null;
let REG={users:[],log:[]},PUB={rev:0,ts:0,note:""},CH=null,watchdog=null,bootP=null,MEGA=null,PLAN=null;
let F_PAGE=0,F_Q="",F_B="",F_S="",F_F="",F_SORT="id",H_SEL=new Set(),H_DRAG=null,FREG={},FREGN=0,AUDIT=null;
window.__MD_IS_ADMIN=false;window.MD_BATCH_SIZE=BATCH;window.MD_AMP_VERSION=AMPV;
const SEVW={CRITIQUE:4,"Élevée":3,Moyenne:2,Faible:1};
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function slug(s){return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"");}
function toast(m,ms,label,fn){const t=document.getElementById("toast");if(!t)return;t.innerHTML="";t.appendChild(document.createTextNode(m));if(label&&fn){const b=document.createElement("button");b.textContent=label;b.onclick=()=>{t.style.display="none";fn();};t.appendChild(b);}t.style.display="flex";clearTimeout(t._h);t._h=setTimeout(()=>t.style.display="none",ms||3200);}
window.MD_toast=toast;
function bcast(m){try{if(CH)CH.postMessage(m);}catch(e){}}
function regLog(a){REG.log.unshift({ts:Date.now(),a});if(REG.log.length>80)REG.log.length=80;}
function nf(n){return Number(n||0).toLocaleString("fr-FR");}

/* ---------- FOND CANVAS ECM ---------- */
const ECM=(function(){let cv,ctx,W,H,DPR,raf=null,run=true,traces=[],pulses=[],hex=[],seed=1,t0=performance.now(),last=t0;
const P={i:.62,s:.8,p:34,glow:true,grid:true,wave:true,hex:true,pal:"cyan"};
const PAL={cyan:{t:"#22d3ee",p:"#a3e635",a:"#22d3ee",b:"#e879f9",c:"#f59e0b"},amber:{t:"#f59e0b",p:"#ef4444",a:"#f59e0b",b:"#ef4444",c:"#22d3ee"},lime:{t:"#a3e635",p:"#22d3ee",a:"#a3e635",b:"#22d3ee",c:"#e879f9"}};
function rnd(){seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;}
function build(){traces=[];const cx=W/2,cy=H/2;for(let i=0;i<26;i++){const sd=Math.floor(rnd()*4);let x,y;if(sd===0){x=rnd()*W;y=-20;}else if(sd===1){x=W+20;y=rnd()*H;}else if(sd===2){x=rnd()*W;y=H+20;}else{x=-20;y=rnd()*H;}
const pts=[[x,y]];let px=x,py=y;const st=3+Math.floor(rnd()*3);for(let k=0;k<st;k++){const tx=cx+(rnd()-.5)*260,ty=cy+(rnd()-.5)*180;if(rnd()<.5){px=tx;pts.push([px,py]);py=ty;pts.push([px,py]);}else{py=ty;pts.push([px,py]);px=tx;pts.push([px,py]);}}
pts.push([cx+(rnd()-.5)*120,cy+(rnd()-.5)*80]);let len=0;const seg=[];for(let k=1;k<pts.length;k++){const d=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);seg.push(d);len+=d;}traces.push({pts,seg,len});}
pulses=[];for(let i=0;i<80;i++)pulses.push({tr:Math.floor(rnd()*traces.length),t:rnd(),v:.05+rnd()*.12});
hex=[];for(let x=0;x<W;x+=26)hex.push({x,y:rnd()*H,v:20+rnd()*50,s:Math.floor(rnd()*65536)});}
function resize(){DPR=Math.min(1.5,window.devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cv.style.width=W+"px";cv.style.height=H+"px";ctx.setTransform(DPR,0,0,DPR,0,0);build();}
function at(tr,t){let d=t*tr.len;for(let k=0;k<tr.seg.length;k++){if(d<=tr.seg[k]){const a=tr.pts[k],b=tr.pts[k+1],f=tr.seg[k]?d/tr.seg[k]:0;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];}d-=tr.seg[k];}return tr.pts[tr.pts.length-1];}
function draw(now){raf=requestAnimationFrame(draw);if(!run||document.hidden){last=now;return;}
const dt=Math.min(.05,(now-last)/1000);last=now;const T=(now-t0)/1000,c=PAL[P.pal],I=P.i;ctx.clearRect(0,0,W,H);
if(P.grid){ctx.strokeStyle="rgba(34,211,238,"+(.05*I)+")";ctx.lineWidth=1;ctx.beginPath();for(let x=0;x<W;x+=48){ctx.moveTo(x,0);ctx.lineTo(x,H);}for(let y=0;y<H;y+=48){ctx.moveTo(0,y);ctx.lineTo(W,y);}ctx.stroke();}
if(P.hex){ctx.font="11px monospace";for(const h of hex){h.y+=h.v*dt*P.s;if(h.y>H+80)h.y=-80;for(let k=0;k<6;k++){const y=h.y-k*16;if(y<-20||y>H+20)continue;ctx.fillStyle="rgba(103,232,249,"+((1-k/6)*.16*I)+")";ctx.fillText(((h.s+k*97)&65535).toString(16).padStart(4,"0").toUpperCase(),h.x,y);}}}
ctx.lineWidth=1.4;for(const tr of traces){ctx.strokeStyle=c.t;ctx.globalAlpha=.14*I;ctx.beginPath();ctx.moveTo(tr.pts[0][0],tr.pts[0][1]);for(let k=1;k<tr.pts.length;k++)ctx.lineTo(tr.pts[k][0],tr.pts[k][1]);ctx.stroke();}ctx.globalAlpha=1;
for(let i=0;i<P.p&&i<pulses.length;i++){const p=pulses[i];p.t+=p.v*dt*P.s;if(p.t>1){p.t=0;p.tr=Math.floor(rnd()*traces.length);}const tr=traces[p.tr];if(!tr)continue;const q=at(tr,p.t);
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
const ex=document.getElementById("ecmExport");if(ex)ex.onclick=()=>{try{const a=document.createElement("a");a.href=cv.toDataURL("image/png");a.download="mondiag_ecm_"+Date.now()+".png";a.click();toast("✅ Fond ECM exporté");}catch(e){toast("❌ Export impossible");}};
if(!raf)raf=requestAnimationFrame(draw);}
return{init};})();

/* ---------- SEGMENTS ---------- */
const SEG={C:"Citadine",B:"Berline",K:"Compacte",S:"SUV",U:"SUV urbain",X:"SUV coupé",7:"SUV 7 places",L:"Ludospace",M:"Monospace",V:"Utilitaire",T:"Tout-terrain",P:"Pick-up",R:"Roadster",G:"Grand tourisme",H:"Hypercar",Q:"Sans permis",W:"Camion",Y:"Break",Z:"Sportive"};
function segLabel(c){const e=/e$/.test(c),h=/h$/.test(c),p=/p$/.test(c);return (SEG[c.replace(/[ehp]$/,"")]||"Véhicule")+(e?" électrique":p?" hybride rechargeable":h?" hybride":"");}
const SEG_HP={C:[55,200],K:[90,360],B:[100,520],S:[100,420],U:[80,310],X:[100,460],7:[110,420],L:[70,190],M:[85,260],V:[65,215],T:[85,420],P:[95,320],R:[110,520],G:[280,850],H:[380,1700],Q:[4,22],W:[95,560],Y:[85,540],Z:[140,900]};
const SEG_EV={C:[45,210],K:[90,360],B:[110,1100],S:[110,560],U:[80,320],X:[110,600],7:[130,560],L:[70,180],M:[90,400],V:[65,215],T:[110,900],P:[130,900],R:[180,900],G:[300,1100],H:[500,2100],Q:[4,22],W:[100,600],Y:[100,600],Z:[200,1400]};
const BRAND_MAX={dacia:170,ligier:22,aixam:22,chatenet:22,microcar:22,bellier:22,lada:200,uaz:150,gaz:170,oltcit:120,aro:150,ravon:150,uz_daewoo:150,daewoo:160,anadol:120,saipa:160,ikco:180,perodua:160,proton:200,maruti:180,ashok:200,wallys:150,tac:180,agrale:200,troller:220,gruau:120,heuliez:120,bollore:120,secma:180,pgo:200,mitsuoka:150,daihatsu:130,suzuki:200,tata:220,mahindra:320};
const BRAND_MIN_H={bugatti:900,ferrari:480,lamborghini:550,mclaren:500,pagani:600,koenigsegg:900,rimac:1000,pininfarina:1000,ssc:1200,hennessey:600,czinger:900,aspark:1000,gordon_murray:600};
const RATIO={Essence:[.85,2.4],Diesel:[1.5,3.4],Hybride:[.75,1.9],"Hybride rechargeable":[.85,2.2],Électrique:[.9,3.2],GPL:[.85,2.4]};

/* ---------- CATALOGUE 180 MARQUES ---------- */
const SEED=[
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

/* ---------- POWERBOOK : puissances homologuées par modèle (cc/ch/Nm/carburant/années/code) ---------- */
const PB_RAW=[
"peugeot>208|999/68/95/E/12/19/EB0,1199/82/118/E/12/20/EB2,1199/110/205/E/14/20/EB2ADTD,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/23/DV5RC,1560/75/230/D/15/18/DV6F",
"peugeot>2008|1199/100/205/E/19/26/EB2ADTS,1199/130/230/E/19/26/EB2ADTX,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/23/DV5RUC",
"peugeot>308|1199/110/205/E/13/21/EB2ADTD,1199/130/230/E/13/26/EB2ADTX,1598/156/240/E/13/15/EP6CDT,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/13/20/DW10FC",
"peugeot>3008|1199/130/230/E/16/26/EB2ADTX,1598/180/250/E/18/26/EP6FADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/16/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/300/520/P/19/23/EP6FADTXD4",
"peugeot>5008|1199/130/230/E/17/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/17/23/DW10FC",
"peugeot>508|1598/180/250/E/18/26/EP6FADTX,1598/225/300/E/18/23/EP6FADTXD,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/18/23/DW10FC,1598/225/360/P/19/26/EP6FADTXD,1598/360/520/P/20/26/EP6PSE",
"peugeot>e-208|0/136/260/B/19/23/EV136,0/156/260/B/23/26/EV156",
"peugeot>e-2008|0/136/260/B/19/23/EV136,0/156/260/B/23/26/EV156",
"peugeot>e-308|0/156/270/B/22/27/EV156",
"peugeot>e-3008|0/210/345/B/24/27/EV210,0/230/345/B/24/27/EV230",
"peugeot>Rifter|1199/110/205/E/18/26/EB2ADTD,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"peugeot>Partner|1499/75/200/D/08/18/DV5,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"peugeot>Traveller|1997/150/370/D/16/26/DW10,1997/180/400/D/16/26/DW10FC",
"peugeot>108|998/68/95/E/14/21/1KR",
"peugeot>RCZ|1598/156/240/E/10/15/EP6CDT,1598/200/275/E/10/15/EP6CDTM,1598/270/330/E/13/15/EP6RCZ",
"citroen>C3|1199/82/118/E/16/26/EB2,1199/110/205/E/16/26/EB2ADTD,1499/100/250/D/16/20/DV5RC",
"citroen>C3 Aircross|1199/110/205/E/17/26/EB2ADTD,1199/130/230/E/17/21/EB2ADTX,1499/100/250/D/17/26/DV5RC",
"citroen>C4|1199/130/230/E/20/26/EB2ADTX,1499/130/300/D/20/26/DV5RUC",
"citroen>C5 Aircross|1199/130/230/E/18/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC,1997/180/400/D/18/23/DW10FC,1598/225/360/P/20/26/EP6FADTXD",
"citroen>ë-C4|0/136/260/B/20/23/EV136,0/156/260/B/23/26/EV156",
"citroen>Ami|0/8/40/B/20/26/AMI8",
"citroen>Berlingo|1199/110/205/E/18/26/EB2ADTD,1499/100/250/D/18/26/DV5RC,1499/130/300/D/18/26/DV5RUC",
"renault>Clio|999/65/95/E/19/26/BR10,999/90/160/E/19/26/H4D,999/100/160/E/19/26/H4Dt,1332/140/260/E/19/23/H5Ht,1598/140/205/H/20/26/H4Me",
"renault>Captur|999/90/160/E/19/26/H4D,999/100/160/E/19/26/H4Dt,1332/130/240/E/19/26/H5Ht,1332/140/260/E/19/26/H5Ht,1332/150/270/E/19/23/H5Ht,1598/160/205/P/20/26/H4MP",
"renault>Megane|1332/115/220/E/18/22/H5H,1332/140/260/E/18/22/H5Ht,1332/160/270/E/18/22/H5Ht,1461/110/260/D/15/22/K9K,1461/115/270/D/18/22/K9K,1798/300/420/E/18/22/M5MR",
"renault>Megane E-Tech|0/130/250/B/22/26/EV130,0/220/300/B/22/26/EV220",
"renault>Austral|1199/130/205/H/22/26/HR12,1199/160/205/H/22/26/HR12,1199/200/205/H/22/26/HR12",
"renault>Arkana|1332/140/260/E/21/26/H5Ht,1332/160/270/E/21/26/H5Ht,1598/145/205/H/21/26/H4Me",
"renault>Zoe|0/88/220/B/12/19/R110,0/108/225/B/19/24/R110,0/135/245/B/19/24/R135",
"renault>Twingo Electric|0/82/160/B/20/24/EV82",
"renault>5 E-Tech|0/95/215/B/24/27/EV95,0/122/225/B/24/27/EV122,0/150/245/B/24/27/EV150",
"renault>Scenic E-Tech|0/170/280/B/24/27/EV170,0/220/300/B/24/27/EV220",
"renault>Kadjar|1332/140/240/E/18/22/H5Ht,1332/160/270/E/18/22/H5Ht,1461/115/270/D/15/22/K9K,1798/150/340/D/15/22/M9R",
"renault>Kangoo|1461/75/200/D/21/26/K9K,1461/95/240/D/21/26/K9K,1461/115/270/D/21/26/K9K",
"renault>Trafic|1997/110/300/D/14/26/M9R,1997/130/330/D/14/26/M9R,1997/150/350/D/14/26/M9R,1997/170/380/D/14/26/M9R",
"renault>Master|2299/130/330/D/19/26/M9T,2299/150/350/D/19/26/M9T,2299/180/400/D/19/26/M9T",
"dacia>Sandero|999/65/95/E/20/26/BR10,999/90/160/E/20/26/H4Dt,999/100/170/G/20/26/H4Dg,1598/102/145/E/20/22/HR16",
"dacia>Duster|999/100/160/E/24/26/H4Dt,1199/130/230/H/24/26/HR12,1461/115/260/D/24/26/K9K",
"dacia>Jogger|999/110/200/E/22/26/H4Dt,1598/140/205/H/22/26/H4Me",
"dacia>Spring|0/45/125/B/21/24/EV45,0/65/113/B/22/26/EV65",
"ds>DS 3 Crossback|1199/100/205/E/18/26/EB2ADTS,1199/130/230/E/18/26/EB2ADTX,1499/130/300/D/18/26/DV5RUC",
"ds>DS 4|1199/130/230/E/21/26/EB2ADTX,1499/130/300/D/21/26/DV5RUC,1598/225/360/P/21/26/EP6FADTXD",
"ds>DS 7|1499/130/300/D/22/26/DV5RUC,1997/180/400/D/22/23/DW10FC,1598/225/360/P/22/26/EP6FADTXD,1598/300/520/P/22/26/EP6PSE,1598/360/520/P/22/26/EP6PSE",
"volkswagen>Polo|999/65/95/E/17/26/CHY,999/80/128/E/17/26/CHY,999/95/175/E/17/26/CHZD,999/110/200/E/17/26/CHZD,1498/150/250/E/17/22/DPCA,1984/200/320/E/17/21/CZPC",
"volkswagen>Golf|999/110/200/E/19/26/CHZD,1498/130/200/E/19/26/DPCA,1498/150/250/E/19/26/DPCA,1968/115/280/D/19/26/DSUA,1968/150/340/D/19/26/DSRA,1984/190/320/E/19/23/CZPB,1984/245/370/E/20/26/DKZA,1984/300/400/E/19/26/DJHA,1395/204/350/P/20/26/DGEA",
"volkswagen>T-Roc|999/110/200/E/17/26/CHZD,1498/150/250/E/17/26/DPCA,1968/115/280/D/17/26/DSUA,1968/150/340/D/17/26/DSRA,1984/190/320/E/17/22/CZPB,1984/300/400/E/21/26/DJHA",
"volkswagen>Taigo|999/95/175/E/21/26/CHZD,999/110/200/E/21/26/CHZD,1498/150/250/E/21/26/DPCA",
"volkswagen>T-Cross|999/95/175/E/18/26/CHZD,999/110/200/E/18/26/CHZD,1498/150/250/E/18/23/DPCA",
"volkswagen>Tiguan|1498/130/200/E/23/26/DPCA,1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA,1395/272/400/P/23/26/DGEA",
"volkswagen>Passat|1498/150/250/E/23/26/DPCA,1968/150/340/D/23/26/DSRA,1968/190/400/D/23/26/DSRB,1395/204/350/P/23/26/DGEA,1395/272/400/P/23/26/DGEA",
"volkswagen>ID.3|0/150/310/B/20/26/APP310,0/204/310/B/20/26/APP310,0/326/545/B/24/26/APP550",
"volkswagen>ID.4|0/170/310/B/21/26/APP310,0/204/310/B/21/26/APP310,0/286/545/B/21/26/APP550,0/299/679/B/21/26/APP550D",
"volkswagen>ID.7|0/286/545/B/24/26/APP550,0/340/679/B/24/26/APP550D",
"volkswagen>Transporter|1968/90/230/D/19/26/DSU,1968/110/280/D/19/26/DSUA,1968/150/340/D/19/26/DSRA",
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
"bmw>iX|0/326/630/B/21/26/EV326,0/523/765/B/21/26/EV523,0/619/1100/B/22/26/EV619",
"bmw>iX3|0/286/400/B/21/26/EV286",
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
"porsche>Cayenne|2995/353/500/E/23/26/EV6T,3996/474/600/E/23/26/EA825,3996/659/850/P/23/26/EA825P",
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
"opel>Grandland|1199/130/230/E/17/26/EB2ADTX,1499/130/300/D/17/26/DV5RUC,1598/225/360/P/19/26/EP6FADTXD,1598/300/520/P/19/23/EP6PSE",
"fiat>500|999/65/102/E/15/26/FireFly,1199/85/145/H/20/26/T4H,1242/69/102/E/15/20/FIRE",
"fiat>500e|0/95/220/B/20/26/EV95,0/118/220/B/20/26/EV118",
"fiat>600e|0/156/260/B/23/26/EV156",
"fiat>Panda|999/65/102/E/11/26/FireFly,1199/85/145/H/20/26/T4H",
"fiat>Tipo|1368/95/127/E/15/26/FIRE,999/100/190/E/20/26/T3,1598/120/320/D/15/26/MJT",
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
"lexus>UX|1987/184/190/H/18/26/M20A,1987/199/190/H/23/26/M20A",
"lexus>NX|2487/244/270/H/21/26/A25A,2487/309/227/P/21/26/A25AP",
"lexus>RZ|0/204/266/B/23/26/EV204,0/313/435/B/23/26/EV313",
"honda>Civic|1996/184/315/H/22/26/LFB,1498/182/240/E/22/26/L15,1996/329/420/E/23/26/K20C",
"honda>Jazz|1498/109/253/H/20/26/LEB",
"honda>HR-V|1498/131/253/H/22/26/LEB",
"honda>CR-V|1996/184/335/H/23/26/LFB,1996/177/335/P/23/26/LFBP",
"honda>e|0/136/315/B/20/24/EV136,0/154/315/B/20/24/EV154",
"nissan>Qashqai|1332/140/240/E/21/26/HR13,1332/158/270/E/21/26/HR13,1497/190/330/H/22/26/KR15",
"nissan>Juke|999/114/200/E/19/26/HR10,1598/143/205/H/19/26/HR16",
"nissan>X-Trail|1497/204/330/H/22/26/KR15,1497/213/525/H/22/26/KR15e",
"nissan>Leaf|0/150/320/B/17/26/EV150,0/218/340/B/19/26/EV218",
"nissan>Ariya|0/218/300/B/22/26/EV218,0/242/300/B/22/26/EV242,0/306/600/B/22/26/EV306,0/394/600/B/22/26/EV394",
"nissan>Micra|999/92/160/E/17/23/HR10,1461/90/220/D/17/20/K9K",
"mazda>Mazda3|1998/122/213/E/19/26/PE,1998/186/240/E/19/26/PE,1998/150/213/E/19/26/SKYX",
"mazda>CX-5|1998/165/213/E/17/26/PE,2191/150/380/D/17/22/SH,2191/184/445/D/17/22/SH",
"mazda>CX-60|3283/254/550/D/22/26/KL,2488/327/500/P/22/26/PY",
"mazda>MX-5|1496/132/152/E/15/26/PE,1998/184/205/E/19/26/PE",
"subaru>Forester|1995/150/194/H/24/26/FB20",
"subaru>Solterra|0/218/337/B/22/26/EV218,0/343/438/B/22/26/EV343",
"subaru>BRZ|2387/234/250/E/21/26/FA24",
"suzuki>Swift|1197/83/107/H/24/26/K12,1197/90/112/H/17/24/K12",
"suzuki>Vitara|1373/129/235/E/15/26/K14,1373/115/170/H/19/26/K14H",
"suzuki>Jimny|1462/102/130/E/18/26/K15",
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
"kia>EV9|0/204/350/B/23/26/EV204,0/215/605/B/23/26/EV215,0/380/700/B/23/26/EV380",
"kia>EV3|0/204/283/B/24/26/EV204",
"genesis>GV60|0/228/350/B/22/26/EV228,0/318/605/B/22/26/EV318,0/490/740/B/22/26/EV490",
"byd>Dolphin|0/95/180/B/22/26/EV95,0/177/290/B/22/26/EV177,0/204/310/B/23/26/EV204",
"byd>Atto 3|0/204/310/B/22/26/EV204",
"byd>Seal|0/204/310/B/23/26/EV204,0/313/360/B/23/26/EV313,0/530/670/B/23/26/EV530",
"byd>Seal U|0/218/330/B/23/26/EV218,1498/218/300/P/23/26/BYDP",
"byd>Han|0/245/350/B/21/26/EV245,0/517/700/B/21/26/EV517",
"byd>Tang|0/517/700/B/21/26/EV517",
"mg>MG4|0/170/250/B/22/26/EV170,0/204/250/B/22/26/EV204,0/245/350/B/22/26/EV245,0/435/600/B/23/26/EV435",
"mg>ZS|1498/106/141/E/17/26/15S4C,999/111/180/E/20/26/10E4E,0/143/280/B/19/26/EV143,0/156/280/B/22/26/EV156",
"mg>HS|1490/162/250/E/19/26/15E4E,1490/258/370/P/20/26/15E4EP",
"mg>MG3|1498/194/425/H/24/26/HYB194",
"tesla>Model 3|0/283/420/B/17/26/RWD,0/350/493/B/17/26/LR,0/510/660/B/17/26/PERF",
"tesla>Model Y|0/299/420/B/20/26/RWD,0/450/493/B/20/26/LR,0/514/660/B/20/26/PERF",
"tesla>Model S|0/670/850/B/12/26/DUAL,0/1020/1420/B/21/26/PLAID",
"tesla>Model X|0/670/850/B/15/26/DUAL,0/1020/1420/B/21/26/PLAID",
"tesla>Cybertruck|0/600/1000/B/23/26/AWD,0/845/1200/B/23/26/CYBERBEAST",
"ford>Fiesta|999/100/170/E/17/23/SFJE,999/125/170/E/17/23/SFJE,999/155/190/E/17/20/SFJE,1499/85/215/D/17/22/XWJA",
"ford>Focus|999/100/170/E/18/25/SFJE,999/125/170/E/18/25/SFJE,1497/150/240/E/18/25/JQJA,1995/115/280/D/18/25/YMJA,1995/150/370/D/18/22/T7JA",
"ford>Puma|999/125/170/E/19/26/SFJE,999/155/190/E/19/23/SFJE,999/125/210/H/19/26/SFJH",
"ford>Kuga|1497/150/240/E/19/26/JQJA,2488/225/200/H/19/26/Duratec,2488/243/200/P/20/26/DuratecP,1995/150/370/D/19/23/T7JA",
"ford>Mustang Mach-E|0/269/430/B/21/26/EV269,0/294/430/B/21/26/EV294,0/351/580/B/21/26/EV351,0/487/860/B/21/26/EV487",
"ford>Mustang|2261/315/475/E/23/26/EcoBoost23,5038/453/570/E/23/26/Coyote,5038/500/570/E/24/26/DarkHorse",
"ford>Ranger|1996/170/405/D/22/26/EcoBlue20,2993/240/600/D/22/26/V6Diesel,2261/281/450/P/23/26/PHEV23",
"chevrolet>Bolt EV|0/204/360/B/17/23/EV204",
"chevrolet>Corvette|6162/495/637/E/20/26/LT2,5462/670/623/E/23/26/LT6,5462/645/800/H/24/26/LT7E",
"chevrolet>Camaro|1998/275/400/E/16/24/LTG,6162/455/617/E/16/24/LT1,6162/650/881/E/17/23/LT4",
"jeep>Renegade|999/120/190/E/18/26/GSE,1332/150/270/E/18/26/GSET4,1598/120/320/D/18/23/MJT,1332/190/300/P/19/23/GSEP,1332/240/330/P/19/23/GSEP4",
"jeep>Avenger|1199/100/205/E/22/26/EB2,1199/100/205/H/23/26/EB2H,0/156/260/B/22/26/EV156",
"jeep>Compass|1332/130/190/E/18/26/GSET4,1332/150/270/E/18/26/GSET4,1598/130/320/D/18/23/MJT,1332/190/300/P/20/26/GSEP,1332/240/330/P/20/26/GSEP4",
"jeep>Wrangler|1995/272/400/E/17/26/GME,1995/380/470/P/21/26/GMEP,2143/200/450/D/17/22/VM",
"volvo>XC40|1498/129/245/E/17/26/B3,1969/190/300/E/17/26/B4,1969/211/350/P/19/26/B4P,1969/261/350/P/19/23/B4P",
"volvo>XC60|1969/250/350/E/17/26/B4,1969/310/400/P/17/26/B4P,1969/455/709/P/22/26/T8P",
"volvo>EX30|0/272/343/B/23/26/EV272,0/428/543/B/23/26/EV428",
"volvo>EX90|0/408/770/B/24/26/EV408,0/517/910/B/24/26/EV517",
"polestar>Polestar 2|0/231/330/B/20/26/EV231,0/272/490/B/20/26/EV272,0/299/490/B/24/26/EV299,0/408/660/B/20/23/EV408,0/476/740/B/24/26/EV476",
"jaguar>I-Pace|0/400/696/B/18/24/EV400",
"land_rover>Defender|1997/200/430/D/20/26/Ingenium,1997/240/500/D/20/26/Ingenium,2996/300/650/E/20/26/Ingenium6,1997/404/640/P/20/26/P400e,4999/525/625/E/21/26/V8",
"land_rover>Range Rover Evoque|1997/150/380/D/19/26/Ingenium,1997/200/430/D/19/26/Ingenium,1997/249/365/E/19/26/P250,1498/309/540/P/19/26/P300e",
"mini>Mini Electric|0/184/290/B/24/26/EV184,0/218/330/B/24/26/EV218",
"mini>Cooper SE|0/184/270/B/20/24/EV184",
"mini>Countryman|1499/136/220/E/23/26/B38,1998/218/360/E/23/26/B48,1499/163/250/E/23/26/B38",
"cupra>Tavascan|0/286/545/B/24/26/APP550,0/340/679/B/24/26/APP550D",
"xpeng>P7|0/267/440/B/20/26/EV267,0/473/717/B/20/26/EV473",
"xpeng>G6|0/296/440/B/23/26/EV296,0/487/660/B/23/26/EV487",
"nio>ET5|0/490/700/B/22/26/EV490",
"nio>ET7|0/653/850/B/22/26/EV653",
"zeekr>001|0/272/384/B/21/26/EV272,0/544/768/B/21/26/EV544",
"xiaomi>SU7|0/299/400/B/24/27/EV299,0/673/838/B/24/27/EV673",
"leapmotor>T03|0/95/158/B/21/26/EV95",
"leapmotor>C10|0/218/320/B/24/26/EV218",
"ora>03|0/143/210/B/22/26/EV143,0/171/250/B/22/26/EV171",
"aion>S Plus|0/204/350/B/21/26/EV204",
"vinfast>VF 8|0/349/500/B/22/26/EV349,0/402/620/B/22/26/EV402",
"togg>T10X|0/218/350/B/23/26/EV218,0/435/700/B/23/26/EV435",
"ferrari>Roma|3855/620/760/E/20/26/F154",
"ferrari>296 GTB|2992/830/740/P/22/26/F163",
"ferrari>SF90|3990/1000/800/P/19/26/F154P",
"ferrari>Purosangue|6496/725/716/E/22/26/F140",
"ferrari>12Cilindri|6496/830/678/E/24/27/F140",
"lamborghini>Huracán|5204/610/560/E/14/24/F140,5204/640/600/E/17/24/F140",
"lamborghini>Revuelto|6498/1015/807/P/23/27/L545",
"lamborghini>Urus|3996/650/850/E/18/26/EA825,3996/666/850/E/22/26/EA825,3996/730/950/P/24/26/EA825P",
"lamborghini>Temerario|3996/920/800/P/24/27/L411",
"mclaren>750S|3994/750/800/E/23/26/M840T",
"mclaren>Artura|2993/680/720/P/22/26/M630",
"bugatti>Chiron|7993/1500/1600/E/16/24/W16",
"bugatti>Tourbillon|8300/1800/1000/P/24/27/V16H",
"bugatti>Veyron|7993/1001/1250/E/06/15/W16",
"rimac>Nevera|0/1914/2360/B/21/26/EV1914",
"pininfarina>Battista|0/1900/2340/B/22/26/EV1900",
"lotus>Evija|0/2000/1704/B/23/26/EV2000",
"lotus>Eletre|0/612/710/B/23/26/EV612,0/918/985/B/23/26/EV918",
"koenigsegg>Jesko|5000/1600/1500/E/22/26/V8TT",
"ssc>Tuatara|5900/1750/1735/E/20/26/V8TT",
"hennessey>Venom F5|6600/1817/1617/E/22/26/Fury",
"aspark>Owl|0/1985/2000/B/20/26/EV1985",
"gordon_murray>T.50|3994/663/467/E/22/26/V12",
"czinger>21C|2880/1250/1400/P/23/26/V8H",
"rolls_royce>Spectre|0/585/900/B/23/26/EV585",
"bentley>Continental GT|3996/659/850/E/18/26/EA825,2894/782/1000/P/24/26/V8H",
"aston_martin>DB12|3982/680/800/E/23/26/M177",
"aston_martin>Vantage|3982/665/800/E/18/26/M177",
"maserati>MC20|3000/630/730/E/21/26/Nettuno",
"maserati>Grecale|1995/300/450/E/22/26/GME,2995/530/620/E/22/26/Nettuno",
"porsche>Panamera|2894/353/500/E/23/26/V6T,3996/680/850/P/23/26/V8H",
"smart>#1|0/272/343/B/22/26/EV272,0/428/543/B/22/26/EV428",
"smart>Fortwo|0/82/160/B/17/24/EV82",
"abarth>595|1368/145/206/E/16/23/TJet,1368/165/230/E/16/23/TJet,1368/180/250/E/16/23/TJet",
"abarth>500e|0/155/235/B/23/26/EV155",
"lancia>Ypsilon EV|0/156/260/B/24/26/EV156",
"drako>GTE|0/1200/1900/B/21/25/EV1200",
"rivian>R1T|0/835/1231/B/21/26/EV835",
"rivian>R1S|0/835/1231/B/22/26/EV835",
"lucid>Air|0/480/650/B/21/26/EV480,0/819/1200/B/21/26/EV819,0/1234/1939/B/22/26/EV1234",
"gmc>Hummer EV|0/1000/1500/B/22/26/EV1000",
"cadillac>Lyriq|0/340/440/B/22/26/EV340,0/500/610/B/22/26/EV500",
"cadillac>Escalade|6162/420/624/E/21/26/L87",
"ram>1500|5654/395/556/E/19/26/HEMI,2993/420/635/E/25/26/Hurricane",
"bollore>Bluecar|0/68/210/B/11/20/EV68",
"aixam>e-City|0/8/45/B/20/26/EV8",
"ligier>JS50|500/8/15/D/14/26/Lombardini",
"microcar>M.Go|500/8/15/D/16/26/Lombardini",
"chatenet>CH40|500/8/15/D/15/26/Lombardini",
"lada>Niva|1690/83/129/E/06/26/21214,1774/83/129/E/20/26/21214M",
"lada>Vesta|1598/106/148/E/15/26/21129,1774/122/170/E/15/26/21179",
"uaz>Patriot|2693/135/210/E/06/26/ZMZ409",
"toyota>Land Cruiser|2755/204/500/D/23/26/1GD,3346/415/650/D/23/26/F33A",
"honda>Civic Type R|1996/329/420/E/23/26/K20C1",
"nissan>GT-R|3799/570/637/E/17/24/VR38,3799/600/652/E/17/24/VR38N",
"nissan>Z|2997/405/475/E/22/26/VR30",
"subaru>WRX|2387/275/350/E/21/26/FA24",
"mazda>MX-30|0/145/271/B/20/26/EV145",
"suzuki>Across|2487/306/227/P/20/26/A25AP",
"mitsubishi>Outlander|2360/248/450/P/21/26/4B12P",
"mitsubishi>Eclipse Cross|1499/163/250/E/17/26/4B40,2360/188/300/P/17/26/4B12P",
"isuzu>D-Max|1898/163/360/D/20/26/RZ4E",
"kgm>Torres EVX|0/207/339/B/23/26/EV207",
"hyundai>Nexo|0/163/395/B/18/26/FCEV163",
"hopium>Machina|0/500/700/B/25/27/FCEV500",
"namx>HUV|0/550/700/B/25/27/FCEV550"
];

/* ---------- FAMILLES (dérivés, garde-fous) ---------- */
const FAMS={
EB2:[["1.2 PureTech 82","EB2",1199,82,118,"Essence"],["1.2 PureTech 110","EB2ADTD",1199,110,205,"Essence"],["1.2 PureTech 130","EB2ADTX",1199,130,230,"Essence"]],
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
B38:[["1.5 B38 136","B38",1499,136,220,"Essence"]],
B48:[["2.0 B48 184","B48",1998,184,300,"Essence"]],
B47:[["2.0 B47 150","B47",1995,150,350,"Diesel"],["2.0 B47 190","B47",1995,190,400,"Diesel"]],
N47:[["2.0 N47 143","N47D20",1995,143,350,"Diesel",2007,2014]],
M282:[["1.3 M282 136","M282",1332,136,200,"Essence"],["1.3 M282 163","M282",1332,163,250,"Essence"]],
M254:[["2.0 M254 204","M254",1999,204,300,"Essence"]],
OM654:[["2.0 OM654 150","OM654",1950,150,320,"Diesel"],["2.0 OM654 190","OM654",1950,190,400,"Diesel"]],
OM651:[["2.2 OM651 170","OM651",2143,170,400,"Diesel",2008,2018]],
NR2:[["1.5 Hybrid 116","M15A",1490,116,120,"Hybride"]],
ZR2:[["1.8 Hybrid 140","2ZR",1798,140,185,"Hybride"]],
M20A:[["2.0 Hybrid 197","M20A",1987,197,190,"Hybride"]],
A25A:[["2.5 Hybrid 222","A25A",2487,222,221,"Hybride"]],
G4FJ:[["1.6 T-GDi 150","G4FJ",1598,150,265,"Essence"],["1.6 T-GDi 180","G4FJ",1598,180,265,"Essence"]],
G4LE:[["1.5 T-GDi 160","G4LE",1482,160,253,"Essence"]],
D4FB:[["1.6 CRDi 136","D4FB",1598,136,320,"Diesel"]],
EV:[["Électrique 136 ch","EV136",0,136,260,"Électrique"],["Électrique 204 ch","EV204",0,204,310,"Électrique"]]
};
const BFAM={peugeot:["EB2","EP6","DV5","DW10","EV"],citroen:["EB2","EP6","DV5","DW10","EV"],ds:["EB2","EP6","DV5","DW10","EV"],opel:["EB2","EP6","DV5","DW10","EV"],vauxhall:["EB2","EP6","DV5","DW10","EV"],fiat:["EB2","EV"],lancia:["EB2","EV"],abarth:["EB2","EV"],volkswagen:["EA211","EA888","EA288","EV"],audi:["EA211","EA888","EA288","EV"],seat:["EA211","EA888","EA288"],cupra:["EA211","EA888","EV"],skoda:["EA211","EA888","EA288","EV"],renault:["H4D","H5H","K9K","EV"],dacia:["H4D","H5H","K9K","EV"],ford:["SFJE","EV"],bmw:["B38","B48","B47","N47","EV"],mini:["B38","B48","EV"],mercedes:["M282","M254","OM654","OM651","EV"],toyota:["NR2","ZR2","M20A","A25A","EV"],lexus:["ZR2","M20A","A25A","EV"],hyundai:["G4FJ","G4LE","D4FB","EV"],kia:["G4FJ","G4LE","D4FB","EV"],nissan:["H5H","K9K","EV"],volvo:["EA211","EA288","EV"]};
const FAMLABEL=[[/^EB/,"PureTech"],[/^EP6/,"THP"],[/^DV/,"BlueHDi"],[/^DW/,"BlueHDi"],[/^CHZ|^CHY|^CJZ|^CZC|^DPC/,"TSI"],[/^CZP|^DKZ|^DNN|^DJH|^DNF|^CZPC/,"TSI"],[/^DSR|^DSU|^DDY|^DTU/,"TDI"],[/^H4D/,"TCe"],[/^H5H/,"TCe"],[/^K9K/,"dCi"],[/^M9R/,"dCi"],[/^SFJ/,"EcoBoost"],[/^BCA|^YMA/,"EcoBlue"],[/^B38|^B48|^B58/,"TwinPower"],[/^B47|^N47/,"diesel"],[/^M25|^M26|^M28/,"essence"],[/^OM6/,"diesel"],[/^2NR|^2ZR|^M15A|^M20A|^A25A|^LFB|^LEB|^H4M|^HR1/,"Hybrid"],[/^G4F|^G4L|^G3L/,"T-GDi"],[/^D4F/,"CRDi"],[/^EV|^APP/,"Électrique"]];
function famLabel(code){for(const[re,l]of FAMLABEL)if(re.test(code))return l;return "moteur";}
function engineLabel(cc,ch,fuel,code){if(fuel==="Électrique")return "Électrique "+ch+" ch";const d=(cc/1000).toFixed(1);return d+" "+famLabel(code)+" "+ch;}

/* ---------- PANNES / TSB / ENTRETIEN ---------- */
const FAULTS=[
{id:"F-M01",domain:"moteur",name:"Courroie de distribution immergée dans l'huile (wet belt)",severity:"CRITIQUE",freq:"Très fréquent",km:[40000,120000],symptoms:["Voyant pression huile","Claquement moteur","Perte puissance","Fumée bleue","Débris dans l'huile"],causes:["Désintégration courroie","Crépine colmatée","Huile non conforme","Intervalle dépassé"],fix:["Remplacement URGENT kit distribution","Nettoyage circuit huile","Pompe à huile + crépine neuves","Huile 0W30 C2 / WSS-M2C948-B"],cost:[800,4000],fam:["EB2","SFJE","EA211"],fuel:["Essence"],dtc:["P0016","P0520","P0522"],tsb:"PSA-STELLANTIS-2020-012",tsbBrands:["peugeot","citroen","ds","opel","vauxhall","ford"]},
{id:"F-M02",domain:"moteur",name:"Bougies d'allumage défectueuses (TSB Stellantis 21.07.2026)",severity:"Élevée",freq:"Fréquent",km:[0,60000],symptoms:["Voyant moteur","Ratés allumage","À-coups","Surconsommation"],causes:["Écartement électrode incorrect usine"],fix:["Remplacement GRATUIT 4 bougies (TSB)","Bougies NGK/Bosch spécifiques"],cost:[0,200],fam:["EB2"],fuel:["Essence"],dtc:["P0300","P0301","P0302","P0303","P0304"],tsb:"STELLANTIS-TSB-2026-07-21-001",tsbBrands:["peugeot","citroen","ds","opel","fiat","alfa_romeo","jeep","abarth","lancia"]},
{id:"F-M03",domain:"moteur",name:"Turbo géométrie variable grippé",severity:"Élevée",freq:"Fréquent",km:[60000,180000],symptoms:["Perte puissance","Mode dégradé","Sifflement","Fumée noire"],causes:["Encrassement géométrie","Actionneur HS","Fuite dépression"],fix:["Nettoyage géométrie","Remplacement turbo","Contrôle dépression"],cost:[500,1800],fam:["DV5","DW10","EA288","K9K","SFJE","OM654","OM651","D4FB","B47"],fuel:["Diesel"],dtc:["P0299","P2563","P2262"]},
{id:"F-M04",domain:"moteur",name:"Consommation huile excessive (segments)",severity:"Élevée",freq:"Fréquent",km:[60000,200000],symptoms:["Baisse niveau huile","Fumée bleue","Voyant huile"],causes:["Segments usés","Joints queues soupape"],fix:["Test compression","Remplacement segments","Réfection moteur"],cost:[1500,5000],fam:["EA211","EA888","M254","M282","B48"],fuel:["Essence"],dtc:[]},
{id:"F-M05",domain:"moteur",name:"Chaîne de distribution allongée",severity:"CRITIQUE",freq:"Moyen",km:[80000,200000],symptoms:["Bruit chaîne à froid","Code P0016","Ratés","Calage"],causes:["Allongement chaîne","Tendeur HS","Guides usés"],fix:["Remplacement kit chaîne complet","Tendeur + guides neufs"],cost:[1200,3500],fam:["N47","EA888","B48","M254"],fuel:["Essence","Diesel"],dtc:["P0016","P0017"]},
{id:"F-M06",domain:"moteur",name:"Joint de culasse défaillant",severity:"CRITIQUE",freq:"Moyen",km:[100000,200000],symptoms:["Surchauffe","LDR qui baisse","Fumée blanche","Mayonnaise huile"],causes:["Surchauffe répétée","Vieillissement joint"],fix:["Remplacement joint culasse","Rectification culasse","Contrôle planéité"],cost:[1200,3000],fam:["*"],fuel:["Essence","Diesel"],dtc:["P0217"]},
{id:"F-M07",domain:"moteur",name:"Injecteurs défaillants / fuite retour",severity:"Élevée",freq:"Fréquent",km:[80000,200000],symptoms:["Démarrage difficile","Claquement","Fumée noire","Ralenti instable"],causes:["Injecteur usé","Fuite retour excessive","Siège encrassé"],fix:["Test retour injecteurs","Remplacement injecteur(s)","Codage IMA/QR"],cost:[400,2400],fam:["DV5","DW10","EA288","K9K","OM654","OM651","D4FB","B47"],fuel:["Diesel"],dtc:["P0201","P0202","P0203","P0204","P0087"]},
{id:"F-M08",domain:"moteur",name:"Pompe haute pression / régulateur carburant",severity:"Élevée",freq:"Moyen",km:[80000,200000],symptoms:["Perte puissance","Calage","Démarrage long","Code P0087"],causes:["Pompe HP usée","Régulateur HS","Filtre colmaté"],fix:["Test pression rail","Remplacement pompe HP","Filtre carburant neuf"],cost:[600,2200],fam:["DV5","DW10","EA288","K9K","OM654","B47"],fuel:["Diesel"],dtc:["P0087","P0088","P0191"]},
{id:"F-M09",domain:"moteur",name:"Bobines d'allumage / bougies usées",severity:"Moyenne",freq:"Très fréquent",km:[30000,120000],symptoms:["Ratés","À-coups","Voyant moteur clignotant","Démarrage difficile"],causes:["Bobine HS","Bougie usée","Connecteur oxydé"],fix:["Test bobines","Remplacement bobine/bougie"],cost:[80,400],fam:["EB2","EP6","EA211","EA888","B38","B48","M254","M282","H4D","H5H","G4FJ","G4LE","SFJE"],fuel:["Essence","Hybride"],dtc:["P0300","P0301","P0302","P0303","P0304","P0351"]},
{id:"F-M10",domain:"moteur",name:"Thermostat / pompe à eau / surchauffe",severity:"Élevée",freq:"Moyen",km:[60000,180000],symptoms:["Température élevée","Chauffage froid","Fuite LDR","Ventilateurs permanents"],causes:["Thermostat bloqué","Pompe à eau usée","Fuite durite"],fix:["Remplacement thermostat","Pompe à eau","Purge circuit"],cost:[250,1200],fam:["*"],fuel:["Essence","Diesel","Hybride"],dtc:["P0128","P0217","P0116"]},
{id:"F-E01",domain:"emission",name:"Système AdBlue défaillant (pompe/injecteur/NOx)",severity:"Élevée",freq:"Très fréquent",km:[40000,160000],symptoms:["Voyant AdBlue","Compte à rebours démarrage","Mode dégradé"],causes:["Pompe cristallisée","Injecteur urée bouché","Capteur NOx HS"],fix:["Remplacement pompe AdBlue","Injecteur urée neuf","Capteur NOx neuf","Réinitialisation"],cost:[400,1500],fam:["DV5","DW10","EA288","K9K","OM654","B47","D4FB"],fuel:["Diesel"],dtc:["P2458","P249C","P20EE","P202B"],tsb:"MB-2021-022",tsbBrands:["mercedes","maybach","smart"]},
{id:"F-E02",domain:"emission",name:"FAP/DPF colmaté",severity:"Élevée",freq:"Fréquent",km:[60000,200000],symptoms:["Voyant FAP","Mode dégradé","Régénération impossible","Surconsommation"],causes:["Conduite urbaine","Capteur pression HS","Encrassement suies"],fix:["Régénération forcée","Nettoyage FAP","Remplacement FAP","Capteur pression neuf"],cost:[200,2500],fam:["DV5","DW10","EA288","K9K","OM654","OM651","B47","D4FB"],fuel:["Diesel"],dtc:["P2463","P2002","P244B"]},
{id:"F-E03",domain:"emission",name:"Vanne EGR encrassée / bloquée",severity:"Moyenne",freq:"Fréquent",km:[40000,160000],symptoms:["Ralenti instable","Fumée noire","Perte puissance","Code P0401"],causes:["Encrassement suies","Actionneur HS"],fix:["Nettoyage vanne EGR","Remplacement vanne","Adaptation calculateur"],cost:[200,700],fam:["DV5","DW10","EA288","K9K","OM654","OM651","B47","D4FB","EB2","EA211"],fuel:["Diesel","Essence"],dtc:["P0401","P0402","P0403"]},
{id:"F-E04",domain:"emission",name:"Sonde lambda défaillante",severity:"Moyenne",freq:"Fréquent",km:[60000,180000],symptoms:["Surconsommation","Voyant moteur","Ralenti irrégulier"],causes:["Sonde vieillissante","Faisceau endommagé"],fix:["Test valeurs temps réel","Remplacement sonde"],cost:[150,400],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0130","P0135","P0171","P0172"]},
{id:"F-E05",domain:"emission",name:"Catalyseur colmaté / détruit",severity:"Élevée",freq:"Moyen",km:[80000,200000],symptoms:["Perte puissance","Code P0420","Odeur soufre","Échec CT"],causes:["Imbrûlés répétés","Vieillissement"],fix:["Remplacement catalyseur","Correction cause amont"],cost:[500,2000],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0420","P0430"]},
{id:"F-E06",domain:"emission",name:"Refroidisseur EGR fissuré (risque incendie)",severity:"CRITIQUE",freq:"Rappel",km:[60000,200000],symptoms:["Fuite LDR","Fumée blanche","Odeur brûlé","Surchauffe"],causes:["Fissure refroidisseur EGR"],fix:["REMPLACEMENT GRATUIT refroidisseur EGR (rappel)"],cost:[0,0],fam:["B47","N47"],fuel:["Diesel"],dtc:["P0401","P0217"],tsb:"BMW-2019-012",tsbBrands:["bmw","mini"]},
{id:"F-T01",domain:"transmission",name:"Boîte EAT6/EAT8 à-coups / mécatronique",severity:"Moyenne",freq:"Fréquent",km:[40000,160000],symptoms:["À-coups à froid","Vibrations","Passages brutaux","Code P1735"],causes:["Huile boîte usée","Mécatronique HS","Logiciel TCM obsolète"],fix:["Mise à jour TCM","Vidange ATF AW-1","Remplacement mécatronique"],cost:[200,4000],fam:["EB2","EP6","DV5","DW10"],fuel:["*"],dtc:["P1735","P0700","P0715"]},
{id:"F-T02",domain:"transmission",name:"Boîte DSG7 (DQ200) mécatronique",severity:"Élevée",freq:"Très fréquent",km:[40000,160000],symptoms:["À-coups","Perte rapport","Mode dégradé","Voyant boîte"],causes:["Mécatronique DQ200 HS","Accumulateur pression"],fix:["Remplacement mécatronique","Vidange boîte DSG"],cost:[1500,3500],fam:["EA211","EA288"],fuel:["*"],dtc:["P1735","P0700"]},
{id:"F-T03",domain:"transmission",name:"Boîte Powershift mécatronique (rappel Ford)",severity:"CRITIQUE",freq:"Rappel",km:[40000,160000],symptoms:["À-coups","Perte de mouvement","Immobilisation"],causes:["Mécatronique Powershift HS"],fix:["REMPLACEMENT GRATUIT mécatronique (rappel)"],cost:[0,0],fam:["SFJE"],fuel:["*"],dtc:["P1735"],tsb:"FORD-SSM-2018-041",tsbBrands:["ford"]},
{id:"F-T04",domain:"transmission",name:"Boîte EDC mécatronique / embrayage",severity:"Élevée",freq:"Fréquent",km:[40000,160000],symptoms:["À-coups","Perte rapport","Voyant boîte","Patinage"],causes:["Mécatronique EDC HS","Embrayage double usé"],fix:["Remplacement mécatronique","Embrayage double neuf"],cost:[1000,3000],fam:["H4D","H5H","K9K"],fuel:["*"],dtc:["P1735"]},
{id:"F-T05",domain:"transmission",name:"Boîte ZF8 à-coups / huile usée",severity:"Moyenne",freq:"Moyen",km:[60000,180000],symptoms:["À-coups à froid","Passages brutaux"],causes:["Huile ZF8 usée","Logiciel TCM"],fix:["Vidange ZF8 LifeGuard 8","Mise à jour TCM"],cost:[300,900],fam:["B48","B47","M254","OM654"],fuel:["*"],dtc:[]},
{id:"F-T06",domain:"transmission",name:"Volant moteur bi-masse / embrayage usé",severity:"Moyenne",freq:"Fréquent",km:[80000,200000],symptoms:["Vibrations ralenti","Claquement embrayage","Patinage"],causes:["Volant bi-masse usé","Disque usé"],fix:["Kit embrayage + volant bi-masse"],cost:[800,2200],fam:["DV5","DW10","EA288","K9K","OM654","B47"],fuel:["Diesel","Essence"],dtc:[]},
{id:"F-EL01",domain:"electrique",name:"Chargeur embarqué (OBC) défaillant",severity:"Élevée",freq:"Moyen",km:[20000,150000],symptoms:["Charge AC impossible","Voyant charge","Charge très lente"],causes:["OBC HS","Fusible OBC","Prise Type2 usée"],fix:["Remplacement OBC","Contrôle prise/câble","Test autre borne"],cost:[500,2500],fam:["EV"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-EL02",domain:"electrique",name:"Batterie 12V auxiliaire HS",severity:"Moyenne",freq:"Très fréquent",km:[30000,120000],symptoms:["Ne démarre pas","Multiples voyants","Électronique instable"],causes:["Batterie 12V usée","DC-DC HS"],fix:["Remplacement batterie 12V","Test DC-DC"],cost:[150,600],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-EL03",domain:"electrique",name:"Défaut DC-DC converter",severity:"Élevée",freq:"Moyen",km:[40000,160000],symptoms:["Batterie 12V ne charge pas","Panne électronique"],causes:["DC-DC HS"],fix:["Remplacement DC-DC"],cost:[500,2000],fam:["EV"],fuel:["Électrique"],dtc:[]},
{id:"F-EL04",domain:"electrique",name:"ICCU / charge 800V défaillante (rappel HK)",severity:"Élevée",freq:"Rappel",km:[10000,120000],symptoms:["Charge impossible","Perte puissance","Claquement ICCU"],causes:["ICCU HS","Fusible ICCU"],fix:["Remplacement ICCU + mise à jour BMS (rappel)"],cost:[0,2500],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"HK-2022-014",tsbBrands:["hyundai","kia","genesis"]},
{id:"F-B01",domain:"batterie",name:"Batterie haute tension / cellules déséquilibrées",severity:"CRITIQUE",freq:"Moyen",km:[60000,200000],symptoms:["Perte autonomie","Voyant batterie","Charge impossible","Mode dégradé"],causes:["Cellules déséquilibrées","BMS HS","Refroidissement HS","Contacteurs HS"],fix:["Diagnostic HV","Équilibrage cellules","Remplacement module","Mise à jour BMS"],cost:[2000,30000],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:["P0A08","P0A09","P0A0F","P0A1F"]},
{id:"F-B02",domain:"batterie",name:"Risque incendie batterie LG (rappel Bolt)",severity:"CRITIQUE",freq:"Rappel",km:[0,120000],symptoms:["Odeur brûlé","Fumée","Voyant batterie"],causes:["Cellules LG défectueuses"],fix:["REMPLACEMENT GRATUIT batterie","Ne pas charger à 100%","Stationner extérieur"],cost:[0,0],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"CH-2021-015",tsbBrands:["chevrolet"]},
{id:"F-B03",domain:"batterie",name:"Système thermique batterie défaillant",severity:"Élevée",freq:"Moyen",km:[40000,180000],symptoms:["Charge lente","Perte puissance chaud/froid","Voyant température"],causes:["Pompe LDR HS","Radiateur batterie","Capteur température"],fix:["Remplacement pompe","Contrôle circuit thermique"],cost:[400,2000],fam:["EV","NR2","ZR2","M20A","A25A"],fuel:["Électrique","Hybride"],dtc:[]},
{id:"F-B04",domain:"batterie",name:"Boulons de roues desserrés (rappel bZ4X)",severity:"CRITIQUE",freq:"Rappel",km:[0,20000],symptoms:["Bruit roue","Vibration","Risque perte de roue"],causes:["Boulons de moyeu desserrés"],fix:["Remplacement moyeux (rappel)","Ne pas conduire avant intervention"],cost:[0,0],fam:["EV"],fuel:["Électrique"],dtc:[],tsb:"TY-2023-022",tsbBrands:["toyota"]},
{id:"F-C01",domain:"chassis",name:"Bras de suspension / silentblocs usés",severity:"Moyenne",freq:"Fréquent",km:[60000,180000],symptoms:["Claquement suspension","Usure pneus irrégulière","Vibrations"],causes:["Silentblocs usés","Rotules usées"],fix:["Remplacement bras/silentblocs","Géométrie"],cost:[300,1200],fam:["*"],fuel:["*"],dtc:[],tsb:"TS-2021-003",tsbBrands:["tesla"]},
{id:"F-C02",domain:"chassis",name:"Module ABS/ESP défaillant",severity:"Élevée",freq:"Moyen",km:[60000,200000],symptoms:["Voyant ABS/ESP","Freinage dégradé"],causes:["Module ABS HS","Capteur roue HS"],fix:["Diagnostic ABS","Remplacement capteur/module","Purge freins"],cost:[300,1800],fam:["*"],fuel:["*"],dtc:["C0035","C0040","C0561"]},
{id:"F-C03",domain:"chassis",name:"Airbag / contacteur tournant",severity:"Élevée",freq:"Moyen",km:[60000,200000],symptoms:["Voyant airbag","Klaxon HS","Commandes volant HS"],causes:["Contacteur tournant usé","Connecteur airbag"],fix:["Remplacement contacteur tournant","Diagnostic SRS"],cost:[250,900],fam:["*"],fuel:["*"],dtc:["B0001","B0002","B1000"]},
{id:"F-C04",domain:"chassis",name:"Calibration ADAS requise (caméra/radar)",severity:"Moyenne",freq:"Fréquent",km:[0,200000],symptoms:["Voyant ADAS","Régulateur/LKA indisponible","Freinage intempestif"],causes:["Pare-brise remplacé","Choc avant","Géométrie modifiée"],fix:["Calibration caméra/radar","Contrôle supports capteurs"],cost:[150,600],fam:["*"],fuel:["*"],dtc:["U0401","U0428","C1A00"]}
];
const TSBS=[
{id:"TSB-001",ref:"PSA-STELLANTIS-2020-012",type:"Rappel",brands:["peugeot","citroen","ds","opel","vauxhall"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2020-06-15",action:"Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire."},
{id:"TSB-002",ref:"STELLANTIS-TSB-2026-07-21-001",type:"TSB",brands:["peugeot","citroen","ds","opel","fiat","alfa_romeo","jeep","abarth","lancia"],issue:"Bougies défectueuses",severity:"Élevée",date:"2026-07-21",action:"Remplacement GRATUIT 4 bougies NGK/Bosch."},
{id:"TSB-003",ref:"FORD-SSM-2020-001",type:"Rappel",brands:["ford"],issue:"Courroie wet belt dans huile",severity:"CRITIQUE",date:"2020-03-10",action:"Remplacement courroie. Huile Ford WSS-M2C948-B."},
{id:"TSB-004",ref:"BMW-2019-012",type:"Rappel",brands:["bmw","mini"],issue:"Refroidisseur EGR fissuré — risque incendie",severity:"CRITIQUE",date:"2019-08-15",action:"REMPLACEMENT GRATUIT refroidisseur EGR."},
{id:"TSB-005",ref:"VW-2020-015",type:"Rappel",brands:["volkswagen","audi","seat","skoda","cupra"],issue:"Courroie distribution dans huile (1.0 TSI)",severity:"CRITIQUE",date:"2020-09-15",action:"Remplacement préventif kit distribution."},
{id:"TSB-006",ref:"FORD-SSM-2018-041",type:"Rappel",brands:["ford"],issue:"Boîte Powershift mécatronique",severity:"CRITIQUE",date:"2018-06-10",action:"REMPLACEMENT GRATUIT mécatronique."},
{id:"TSB-007",ref:"CH-2021-015",type:"Rappel",brands:["chevrolet"],issue:"Risque incendie batterie LG",severity:"CRITIQUE",date:"2021-08-20",action:"REMPLACEMENT GRATUIT batterie."},
{id:"TSB-008",ref:"TY-2023-022",type:"Rappel",brands:["toyota"],issue:"Boulons roues — risque perte de roue",severity:"CRITIQUE",date:"2023-06-15",action:"Remplacement moyeux. Ne pas conduire avant intervention."},
{id:"TSB-009",ref:"TS-2021-003",type:"Rappel",brands:["tesla"],issue:"Bras suspension avant + écran MCU",severity:"Moyenne",date:"2021-11-15",action:"Remplacement bras suspension / échange MCU."},
{id:"TSB-010",ref:"RN-2021-008",type:"Rappel",brands:["renault","dacia"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2021-04-20",action:"Contrôle et remplacement préventif."},
{id:"TSB-011",ref:"HK-2022-014",type:"Rappel",brands:["hyundai","kia","genesis"],issue:"ICCU / charge 800V défaillante",severity:"Élevée",date:"2022-09-10",action:"Remplacement ICCU + mise à jour BMS."},
{id:"TSB-012",ref:"MB-2021-022",type:"TSB",brands:["mercedes","maybach","smart"],issue:"Système AdBlue / capteur NOx",severity:"Élevée",date:"2021-05-18",action:"Remplacement module AdBlue / capteur NOx."}
];
const MAINT={
Essence:{oil:"5W30 C3",services:[[30000,["Vidange huile","Filtre à huile","Contrôle niveaux"],[150,250]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle","Bougies","Contrôle freins"],[300,500]],[90000,["Vidange + filtres","Contrôle courroie accessoire"],[200,350]],[120000,["Vidange + filtres","Liquide de frein","Courroie accessoire","Diagnostic"],[400,700]],[150000,["Vidange + filtres","Bougies","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Liquide refroidissement","Amortisseurs"],[400,800]],[200000,["Vidange complète","Distribution","Pompe à eau"],[800,1500]]]},
Diesel:{oil:"5W30 C3 Low SAPS",services:[[30000,["Vidange","Filtres huile + gazole","Contrôles"],[180,280]],[60000,["Vidange + filtres","Filtre à air","Filtre habitacle"],[350,550]],[90000,["Vidange + filtres","Contrôle FAP/EGR"],[250,450]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic complet"],[450,800]],[150000,["Vidange + filtres","Contrôle distribution"],[350,600]],[180000,["Vidange + filtres","Nettoyage FAP","Liquide refroidissement"],[500,1000]],[200000,["Vidange complète","Distribution","Pompe à eau","Injecteurs"],[1000,2000]]]},
Hybride:{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[150,250]],[60000,["Vidange + filtres","Bougies","Contrôle HV"],[300,500]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[400,700]],[180000,["Vidange + filtres","Liquide refroidissement HV"],[450,850]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[600,1200]]]},
Électrique:{oil:"N/A",services:[[30000,["Contrôle général","Liquide de frein","Filtre habitacle"],[100,200]],[60000,["Contrôle batterie HV","Liquide refroidissement","Filtre habitacle"],[150,300]],[120000,["Diagnostic batterie","Liquide de frein","Filtre habitacle"],[200,400]],[180000,["Diagnostic batterie approfondi","Liquide refroidissement"],[250,500]],[200000,["Contrôle majeur","Tous fluides","Diagnostic complet"],[300,600]]]},
"Hybride rechargeable":{oil:"0W20",services:[[30000,["Vidange","Filtre huile","Contrôle batterie HV"],[160,260]],[60000,["Vidange + filtres","Bougies","Contrôle HV + chargeur"],[320,520]],[120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[420,720]],[200000,["Vidange complète","Contrôle batterie HV","Distribution"],[650,1250]]]},
GPL:{oil:"5W30 C3",services:[[30000,["Vidange","Filtre huile","Contrôle système GPL"],[170,270]],[60000,["Vidange + filtres","Filtre GPL","Bougies"],[330,530]],[120000,["Vidange + filtres","Contrôle réservoir GPL","Liquide frein"],[450,750]],[200000,["Vidange complète","Révision GPL","Distribution"],[900,1600]]]}
};
function faultsFor(e){const o=[];FAULTS.forEach(f=>{if((f.fam.includes("*")||f.fam.includes(e.family))&&(f.fuel.includes("*")||f.fuel.includes(e.fuel)))o.push(f.id);});return o;}

/* ---------- PARSING ---------- */
function parseSeed(){return SEED.map(l=>{const p=l.split("|"),models={};(p[5]||"").split(";").forEach(c=>{if(!c)return;const q=c.split(":");models[q[0]]={years:[+q[1],+q[2]],seg:q[3],phase:1};});return{id:p[0],name:p[1],country:p[2],group:p[3],region:p[4],models};});}
const FUELC={E:"Essence",D:"Diesel",H:"Hybride",P:"Hybride rechargeable",B:"Électrique",G:"GPL"};
function parsePB(){const map={};PB_RAW.forEach(l=>{const i=l.indexOf("|");if(i<0)return;const key=l.slice(0,i),body=l.slice(i+1);const arr=[];
body.split(",").forEach(s=>{const q=s.split("/");if(q.length<7)return;const cc=+q[0],ch=+q[1],nm=+q[2],fuel=FUELC[q[3]]||"Essence";let y0=+q[4],y1=+q[5];if(y0<100)y0+=2000;if(y1<100)y1+=2000;const code=q[6];
arr.push({name:engineLabel(cc,ch,fuel,code),code,family:code.replace(/[0-9].*$/,"")||code,fuel,displacement:cc,power:ch,torque:nm,years:[y0,y1],declared:true,transmission:fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});});
if(arr.length)map[key]=arr;});return map;}
const PB=parsePB();

/* ---------- GARDE-FOUS ---------- */
function hpRange(bid,seg,fuel){const base=seg.replace(/[ehp]$/,"");const el=fuel==="Électrique";let r=(el?SEG_EV:SEG_HP)[base]||(el?[60,400]:[60,400]);r=[r[0],r[1]];
if(BRAND_MAX[bid]!=null)r[1]=Math.min(r[1],BRAND_MAX[bid]);
if(BRAND_MIN_H[bid]!=null&&base==="H")r[0]=Math.max(r[0],BRAND_MIN_H[bid]);
return r;}
function ccOk(name,cc,fuel){if(fuel==="Électrique")return cc===0;const m=String(name).match(/^(\d\.\d)/);if(!m)return cc>0;const want=parseFloat(m[1])*1000;return Math.abs(cc-want)<=140;}
function ratioOk(fuel,ch,nm){const r=RATIO[fuel]||[.7,3.4];const v=nm/Math.max(1,ch);return v>=r[0]&&v<=r[1];}
function genericEngines(bid,seg,years){const base=seg.replace(/[ehp]$/,""),el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg);const out=[];const mk=(cc,ch,nm,fuel,code)=>out.push({name:engineLabel(cc,ch,fuel,code),code,family:"Générique",fuel,displacement:cc,power:ch,torque:nm,years:years.slice(),declared:false,transmission:fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
if(base==="Q"){el?mk(0,8,40,"Électrique","EV8"):mk(500,8,15,"Essence","LMB500");return out;}
if(el){const r=hpRange(bid,seg,"Électrique");const a=Math.max(r[0],Math.min(r[1],136)),b=Math.max(r[0],Math.min(r[1],204));mk(0,a,Math.round(a*1.9),"Électrique","EV"+a);if(b!==a)mk(0,b,Math.round(b*1.6),"Électrique","EV"+b);return out;}
if(base==="V"||base==="W"||base==="P"){mk(1499,95,240,"Diesel","GEN15D");mk(1995,130,330,"Diesel","GEN20D");if(base!=="W")mk(1995,170,400,"Diesel","GEN20DH");return out;}
if(base==="H"||base==="G"){const lo=BRAND_MIN_H[bid]||400;mk(3996,Math.max(lo,600),Math.round(Math.max(lo,600)*1.25),"Essence","GENV8");if(ph)mk(3996,Math.max(lo,780),Math.round(Math.max(lo,780)*1.1),"Hybride rechargeable","GENV8P");return out;}
if(hy||ph){mk(1598,ph?180:140,ph?300:200,ph?"Hybride rechargeable":"Hybride","GENH");if(ph)mk(1598,225,360,"Hybride rechargeable","GENHP");return out;}
if(base==="C"||base==="L"||base==="M"){mk(999,75,120,"Essence","GEN10");mk(1199,100,200,"Essence","GEN12");if(years[0]<=2020)mk(1499,90,220,"Diesel","GEN15D");return out;}
mk(1498,130,230,"Essence","GEN15");mk(1598,150,265,"Essence","GEN16");if(years[0]<=2021)mk(1968,150,340,"Diesel","GEN20D");if(base==="Z"||base==="X")mk(1984,245,370,"Essence","GEN20T");return out;}

/* ---------- BASE ---------- */
function buildBase(){const m={version:"corr17",ampVersion:0,brands:{},brandsByRegion:{},engines:{},faults:{},faultsByDomain:{},tsb:[],tsbByBrand:{},maintenance:{},stats:{},fichesIntegrated:0};
parseSeed().forEach(b=>{m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};(m.brandsByRegion[b.region]=m.brandsByRegion[b.region]||[]).push(b.id);m.engines[b.id]={};
Object.keys(b.models).forEach(mn=>{const md=b.models[mn];m.brands[b.id].models[mn]={years:md.years,segment:segLabel(md.seg),seg:md.seg,phase:1};
const seg=md.seg,base=seg.replace(/[ehp]$/,""),el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg);
let list=[];const decl=PB[b.id+">"+mn];
if(decl&&decl.length){decl.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1)return;
const fuelOk=el?d.fuel==="Électrique":ph?(d.fuel==="Hybride rechargeable"||d.fuel==="Hybride"):hy?(d.fuel==="Hybride"||d.fuel==="Hybride rechargeable"):d.fuel!=="Électrique";
if(!fuelOk)return;list.push(Object.assign({},d,{years:[y0,y1],declared:true}));});}
if(!list.length){const fams=BFAM[b.id]||[];fams.forEach(fk=>(FAMS[fk]||[]).forEach(v=>{const fuel=v[5];
if(el&&fuel!=="Électrique")return;if(hy&&!el&&fuel!=="Hybride")return;if(ph&&fuel!=="Hybride"&&fuel!=="Hybride rechargeable")return;if(!el&&!hy&&!ph&&fuel==="Électrique")return;
const vy0=v[6]||2006,vy1=v[7]||2027,y0=Math.max(md.years[0],vy0,2006),y1=Math.min(md.years[1],vy1,2027);if(y0>y1)return;
const r=hpRange(b.id,seg,fuel);if(v[3]<r[0]*0.8||v[3]>r[1]*1.1)return;if(!ccOk(v[0],v[2],fuel))return;if(!ratioOk(fuel,v[3],v[4]))return;
list.push({name:v[0],code:v[1],family:fk,fuel,displacement:v[2],power:v[3],torque:v[4],years:[y0,y1],declared:false,transmission:fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});}));}
if(!list.length)list=genericEngines(b.id,seg,md.years);
const seen={};const kept=[];list.forEach(e=>{const k=e.code+"|"+e.power;if(seen[k])return;seen[k]=1;e.faults=faultsFor(e);kept.push(e);});
m.engines[b.id][mn]=kept;});});
FAULTS.forEach(f=>{m.faults[f.id]=f;(m.faultsByDomain[f.domain]=m.faultsByDomain[f.domain]||[]).push(f);});
TSBS.forEach(t=>{m.tsb.push(t);(t.brands||[]).forEach(b=>(m.tsbByBrand[b]=m.tsbByBrand[b]||[]).push(t));});
Object.keys(MAINT).forEach(f=>m.maintenance[f]=MAINT[f]);return m;}

/* ---------- VÉRIFICATION DE CORRÉLATION ---------- */
function verifyEngine(bid,mn,e){const b=MEGA&&MEGA.brands[bid],model=b&&b.models[mn];const checks=[];let score=0,max=0;
const add=(name,ok,info,weight,soft)=>{max+=weight;if(ok)score+=weight;checks.push({name,ok:!!ok,info,soft:!!soft});};
if(!b||!model||!e)return{verdict:"INCONNU",score:0,checks:[{name:"Sélection",ok:false,info:"Véhicule incomplet",soft:false}],homolog:[],range:null};
const seg=model.seg||"K",fuel=e.fuel,ch=e.power,cc=e.displacement,declared=!!e.declared;
add("Appartenance au modèle",declared,declared?"Puissance déclarée pour "+b.name+" "+mn:"Dérivé famille marque — à confirmer par VIN",declared?26:14,!declared);
const r=hpRange(bid,seg,fuel);const inRange=ch>=r[0]*0.8&&ch<=r[1]*1.1;
add("Puissance ↔ segment / marque",inRange,ch+" ch · plage admissible "+Math.round(r[0])+"–"+Math.round(r[1])+" ch ("+segLabel(seg)+")",declared?8:22,declared);
add("Cylindrée ↔ libellé",ccOk(e.name,cc,fuel),cc?cc+" cm³ pour « "+e.name+" »":"0 cm³ (électrique)",14);
const base=seg.replace(/[ehp]$/,""),el=/e$/.test(seg),hy=/h$/.test(seg),ph=/p$/.test(seg);
const fuelOk=el?fuel==="Électrique":ph?(fuel==="Hybride rechargeable"||fuel==="Hybride"):hy?(fuel==="Hybride"||fuel==="Hybride rechargeable"):fuel!=="Électrique";
add("Carburant ↔ motorisation du modèle",fuelOk,fuel+" · attendu "+segLabel(seg),18);
const yOk=e.years&&e.years[0]>=model.years[0]-1&&e.years[1]<=model.years[1]+1&&e.years[0]<=e.years[1];
add("Années ↔ génération",yOk,(e.years||[]).join("–")+" ⊂ "+model.years.join("–"),12);
add("Couple ↔ puissance",ratioOk(fuel,ch,e.torque),e.torque+" Nm / "+ch+" ch = "+(e.torque/Math.max(1,ch)).toFixed(2)+" (attendu "+(RATIO[fuel]||[.7,3.4]).join("–")+")",10);
const fams=BFAM[bid]||[];const codeOk=declared||fams.length===0||fams.includes(e.family)||e.family==="Générique";
add("Code moteur ↔ famille marque",codeOk,e.code+" · famille "+e.family,8,!declared);
const evOk=fuel!=="Électrique"||(cc===0&&(e.transmission||[]).every(t=>!/Manuelle/.test(t)));
add("Cohérence électrique",evOk,fuel==="Électrique"?"0 cm³ + réducteur":"thermique/hybride",6);
const pct=Math.round(100*score/Math.max(1,max));
const hardFail=checks.some(c=>!c.ok&&!c.soft);
const verdict=hardFail?"INCOHÉRENT":declared?"CONFORME — homologué modèle":"PLAUSIBLE — à confirmer";
return{verdict,score:pct,checks,homolog:PB[bid+">"+mn]||[],range:r,declared};}

function renderCorrelation(){const el=document.getElementById("corrPanel");if(!el)return;
const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=currentEngine();
if(!bid||!mn||!e){el.className="";el.innerHTML='<div class="alert alert-info">Sélectionnez marque → modèle → motorisation : la corrélation des puissances réelles est vérifiée automatiquement.</div>';return;}
const v=verifyEngine(bid,mn,e);const b=MEGA.brands[bid];
el.className=v.verdict==="INCOHÉRENT"?"bad":v.declared?"ok":"warn";
let h='<div class="corr-head"><div><div class="corr-verdict" style="color:'+(v.verdict==="INCOHÉRENT"?"var(--bad)":v.declared?"var(--ok)":"var(--warn)")+'">'+(v.verdict==="INCOHÉRENT"?"❌":v.declared?"✅":"⚠️")+" "+esc(v.verdict)+"</div>"+
'<div style="color:var(--mist);font-size:.88em;margin-top:4px">'+esc(b.name)+" "+esc(mn)+" · "+esc(e.name)+" · "+e.power+" ch / "+e.torque+" Nm · "+esc(e.code)+"</div></div>"+
'<div class="corr-score">'+v.score+"%</div></div>"+
'<div class="corr-bar"><i style="width:'+v.score+'%"></i></div><div class="corr-checks">';
v.checks.forEach(c=>{h+='<div class="corr-check '+(c.ok?"pass":c.soft?"soft":"fail")+'"><b>'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+"</b>"+esc(c.info)+"</div>";});
h+="</div>";
if(v.homolog.length){h+='<h3 style="margin-top:14px">📗 Puissances homologuées pour ce modèle</h3><table class="pb-table"><tr><th>Motorisation</th><th>Code</th><th>ch</th><th>Nm</th><th>Années</th></tr>';
v.homolog.forEach(d=>{const match=d.power===e.power&&d.code===e.code;h+='<tr class="'+(match?"match":"")+'"><td>'+esc(d.name)+(match?" ✔":"")+"</td><td>"+esc(d.code)+"</td><td>"+d.power+"</td><td>"+d.torque+"</td><td>"+d.years.join("–")+"</td></tr>";});h+="</table>";}
else{h+='<div class="alert alert-warning" style="margin-top:12px">Aucune puissance homologuée enregistrée pour ce modèle : plage admissible '+Math.round(v.range[0])+"–"+Math.round(v.range[1])+" ch. Confirmation par VIN / documentation constructeur requise.</div>";}
h+='<div class="row" style="margin-top:12px"><button class="btn btn-success" onclick="MD_fixSelection()">🛠️ Corriger la corrélation</button><button class="btn btn-secondary" onclick="MD_correlationPDF()">📄 PDF corrélation</button></div>';
el.innerHTML=h;}
window.MD_renderCorrelation=renderCorrelation;

async function fixSelection(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value;if(!bid||!mn){toast("⚠️ Sélectionnez un modèle");return;}
const md=MEGA.brands[bid].models[mn];const decl=PB[bid+">"+mn];let list=[];
if(decl&&decl.length){const el=/e$/.test(md.seg),ph=/p$/.test(md.seg),hy=/h$/.test(md.seg);
decl.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1)return;
const ok=el?d.fuel==="Électrique":ph?(d.fuel==="Hybride rechargeable"||d.fuel==="Hybride"):hy?(d.fuel==="Hybride"||d.fuel==="Hybride rechargeable"):d.fuel!=="Électrique";if(!ok)return;
list.push(Object.assign({},d,{years:[y0,y1],declared:true,faults:faultsFor(d)}));});}
if(!list.length)list=genericEngines(bid,md.seg,md.years).map(e=>Object.assign(e,{faults:faultsFor(e)}));
MEGA.engines[bid][mn]=list;PLAN=buildPlan(MEGA);MEGA.stats=statsOf(MEGA,MEGA.fichesIntegrated||0);await MegaMemory.set(MEM_KEY,MEGA);
onModel();const es=document.getElementById("engineSelect");if(es.options.length>1){es.selectedIndex=1;onEngine();}
toast("🛠️ Motorisations recorrelées pour "+MEGA.brands[bid].name+" "+mn);renderCorrelation();renderLive();}
window.MD_fixSelection=fixSelection;

function correlationAudit(){const rows=[];let conf=0,plaus=0,bad=0,total=0;
Object.keys(MEGA.engines).forEach(bid=>Object.keys(MEGA.engines[bid]).forEach(mn=>MEGA.engines[bid][mn].forEach(e=>{total++;
const v=verifyEngine(bid,mn,e);if(v.verdict==="INCOHÉRENT")bad++;else if(v.declared)conf++;else plaus++;
rows.push({brand:MEGA.brands[bid].name,model:mn,engine:e.name,code:e.code,fuel:e.fuel,power:e.power,torque:e.torque,cc:e.displacement,years:e.years.join("-"),declared:v.declared?"homologué":"dérivé",score:v.score,verdict:v.verdict,fails:v.checks.filter(c=>!c.ok&&!c.soft).map(c=>c.name).join(" | ")});})));
AUDIT={total,conf,plaus,bad,rows,ts:Date.now()};return AUDIT;}
function runCorrelationAudit(){if(!MEGA){toast("❌ Base non chargée");return;}const a=correlationAudit();const el=document.getElementById("corrAudit");
const pct=a.total?Math.round(100*(a.conf+a.plaus)/a.total):0;
let h='<div class="alert '+(a.bad===0?"alert-success":"alert-danger")+'"><b>'+nf(a.total)+" motorisations auditées</b> — corrélation valide "+pct+"%<br>✅ Homologuées modèle : <b>"+nf(a.conf)+"</b> · ⚠️ Dérivées à confirmer : <b>"+nf(a.plaus)+"</b> · ❌ Incohérentes : <b>"+nf(a.bad)+"</b></div>";
if(a.bad){h+='<div class="panel"><h4>❌ Incohérences détectées (20 premières)</h4>';a.rows.filter(r=>r.verdict==="INCOHÉRENT").slice(0,20).forEach(r=>{h+='<p style="color:var(--mist);font-size:.86em;margin:6px 0"><b style="color:var(--sand)">'+esc(r.brand)+" "+esc(r.model)+"</b> · "+esc(r.engine)+" ("+r.power+" ch) — "+esc(r.fails)+"</p>";});h+="</div>";}
else h+='<div class="alert alert-info">Aucune puissance incohérente : chaque motorisation respecte le segment, la marque, la cylindrée, le carburant, les années et le ratio couple/puissance.</div>';
h+='<div class="stat-grid"><div class="stat"><b>'+nf(a.conf)+'</b>Homologuées</div><div class="stat"><b>'+nf(a.plaus)+'</b>À confirmer</div><div class="stat"><b>'+nf(a.bad)+'</b>Incohérentes</div><div class="stat"><b>'+pct+'%</b>Validité</div></div>';
if(el)el.innerHTML=h;toast(a.bad===0?"✅ Corrélation conforme sur toute la base":"⚠️ "+a.bad+" incohérence(s) — auto-correction disponible",4200);renderSelfCheck();}
window.MD_runCorrelationAudit=runCorrelationAudit;
async function autocorrectAll(){if(!MEGA){toast("❌ Base non chargée");return;}toast("🛠️ Re-corrélation de toutes les puissances…");
const fresh=buildBase();fresh.fichesIntegrated=Math.min(MEGA.fichesIntegrated||0,1e9);MEGA=fresh;PLAN=buildPlan(MEGA);
MEGA.fichesIntegrated=Math.min(MEGA.fichesIntegrated,PLAN.total);MEGA.stats=statsOf(MEGA,MEGA.fichesIntegrated);MEGA.ampVersion=AMPV;
await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);fillBrands();fillStats();fillFicheBrands();renderFiches();renderLive();renderCorrelation();runCorrelationAudit();
toast("✅ Puissances recorrelées : "+nf(MEGA.stats.engines)+" motorisations",4200);}
window.MD_autocorrectAll=autocorrectAll;
function exportCorrelation(){if(!AUDIT)correlationAudit();const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut","score","verdict","controles_echoues"]];
AUDIT.rows.forEach(r=>rows.push([r.brand,r.model,r.engine,r.code,r.fuel,r.power,r.torque,r.cc,r.years,r.declared,r.score,r.verdict,r.fails]));
const csv=rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n");
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download="mondiag_correlation_"+Date.now()+".csv";a.click();toast("✅ Rapport de corrélation exporté");}
window.MD_exportCorrelation=exportCorrelation;
function correlationPDF(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=currentEngine();
if(!bid||!mn||!e){toast("⚠️ Sélection incomplète");return;}const v=verifyEngine(bid,mn,e);
if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF absent");return;}
const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,M=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*.45;});y+=1.5;};
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text("MON DIAG — CORRÉLATION PUISSANCES",M,8);y=20;
line("Véhicule : "+MEGA.brands[bid].name+" "+mn,12,"bold",[245,158,11]);
line("Motorisation : "+e.name+" · code "+e.code+" · "+e.fuel+" · "+e.displacement+" cm³ · "+e.power+" ch / "+e.torque+" Nm",10);
line("Verdict : "+v.verdict+" — score "+v.score+"%",12,"bold",v.verdict==="INCOHÉRENT"?[200,30,30]:v.declared?[20,140,90]:[180,120,10]);
line("CONTRÔLES",12,"bold",[245,158,11]);v.checks.forEach(c=>line((c.ok?"[OK] ":c.soft?"[ATTENTION] ":"[ÉCHEC] ")+c.name+" : "+c.info,9));
if(v.homolog.length){line("PUISSANCES HOMOLOGUÉES",12,"bold",[245,158,11]);v.homolog.forEach(d=>line("• "+d.name+" · "+d.code+" · "+d.power+" ch / "+d.torque+" Nm · "+d.years.join("–"),9));}
else line("Plage admissible : "+Math.round(v.range[0])+"–"+Math.round(v.range[1])+" ch (confirmation VIN requise)",10);
line("Généré le "+new Date().toLocaleString("fr-FR")+" par "+(currentUser?currentUser.name:"—"),9);
doc.save("MonDiag_Correlation_"+slug(mn)+".pdf");toast("✅ PDF corrélation téléchargé");}
window.MD_correlationPDF=correlationPDF;

/* ---------- MÉMOIRE ---------- */
const MegaMemory=(function(){const D="mondiag_megamemory",S="kv",L="mondiag_mm_";let p=null;
function open(){if(p)return p;p=new Promise((res,rej)=>{if(!("indexedDB"in window))return rej(new Error("no idb"));const r=indexedDB.open(D,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(S))r.result.createObjectStore(S);};r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error);});return p;}
function lsSet(k,v){const s=JSON.stringify(v),C=1e5,n=Math.ceil(s.length/C);for(let i=0;i<n;i++)localStorage.setItem(L+k+"_"+i,s.slice(i*C,(i+1)*C));localStorage.setItem(L+k+"_n",String(n));}
function lsGet(k){const n=+(localStorage.getItem(L+k+"_n")||0);if(!n)return null;let s="";for(let i=0;i<n;i++){const c=localStorage.getItem(L+k+"_"+i);if(c==null)return null;s+=c;}try{return JSON.parse(s);}catch(e){return null;}}
async function set(k,v){try{const d=await open();await new Promise((res,rej)=>{const t=d.transaction(S,"readwrite");t.objectStore(S).put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error);});return true;}catch(e){try{lsSet(k,v);return true;}catch(e2){return false;}}}
async function get(k){try{const d=await open();return await new Promise((res,rej)=>{const t=d.transaction(S,"readonly"),r=t.objectStore(S).get(k);r.onsuccess=()=>res(r.result||null);r.onerror=()=>rej(r.error);});}catch(e){return lsGet(k);}}
async function del(k){try{const d=await open();await new Promise(res=>{const t=d.transaction(S,"readwrite");t.objectStore(S).delete(k);t.oncomplete=res;});}catch(e){}for(let i=0;i<60;i++)localStorage.removeItem(L+k+"_"+i);localStorage.removeItem(L+k+"_n");}
return{set,get,del};})();
window.MegaMemory=MegaMemory;
const MegaBase={get:()=>MEGA,inject:m=>(MEGA=m),brand:id=>(MEGA&&MEGA.brands[id])||null,models:id=>(MEGA&&MEGA.brands[id]&&MEGA.brands[id].models)||{},engines:(b,m)=>(MEGA&&MEGA.engines[b]&&MEGA.engines[b][m])||[],faultsForEngine:e=>(MEGA&&e?(e.faults||[]).map(i=>MEGA.faults[i]).filter(Boolean):[]),tsbForBrand:b=>(MEGA&&MEGA.tsbByBrand[b])||[],maintenanceForFuel:f=>(MEGA&&MEGA.maintenance[f])||null,stats:()=>(MEGA&&MEGA.stats)||null};
window.MegaBase=MegaBase;

/* ---------- FICHES / LOTS ---------- */
function bands(y){const o=[];for(let a=y[0];a<=y[1];a+=4)o.push([a,Math.min(a+3,y[1])]);return o.length?o:[y];}
function buildPlan(m){const eng=[];let total=0;Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{const f=(e.faults||[]).filter(i=>m.faults[i]),bd=bands(e.years),c=f.length*bd.length;if(!c)return;eng.push({b,m:mn,e,faults:f,bands:bd,off:total,count:c});total+=c;})));return{engines:eng,total};}
function makeFiche(bid,mn,e,f,band,i){const b=MEGA.brands[bid];const ver=!!(f.tsb&&(f.tsbBrands||[]).includes(bid));
return{i:i==null?-1:i,id:i==null?"F-"+slug(bid)+"-"+slug(mn)+"-"+f.id:"F-"+String(i+1).padStart(5,"0"),brand:bid,brandName:b?b.name:bid,model:mn,years:band,engine:{name:e.name,code:e.code,family:e.family,fuel:e.fuel,displacement:e.displacement,power:e.power,torque:e.torque,declared:!!e.declared},fault:f,verified:ver,tsbRef:ver?f.tsb:null,source:ver?"TSB/rappel constructeur vérifié":(e.declared?"Puissance homologuée modèle × panne documentée":"Corrélation experte — à confirmer par VIN/TSB"),maintenance:MEGA.maintenance[e.fuel]||null};}
function ficheAt(i){if(!PLAN||i<0||i>=PLAN.total)return null;let lo=0,hi=PLAN.engines.length-1,idx=-1;
while(lo<=hi){const mid=(lo+hi)>>1,en=PLAN.engines[mid];if(i>=en.off&&i<en.off+en.count){idx=mid;break;}i<en.off?hi=mid-1:lo=mid+1;}
if(idx<0)return null;const en=PLAN.engines[idx],l=i-en.off,fi=Math.floor(l/en.bands.length),bi=l%en.bands.length;
return makeFiche(en.b,en.m,en.e,MEGA.faults[en.faults[fi]],en.bands[bi],i);}
window.MD_ficheAt=ficheAt;
function batchState(){try{return JSON.parse(localStorage.getItem(BATCH_KEY))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};}}
function setBatch(s){localStorage.setItem(BATCH_KEY,JSON.stringify(s));}
function batchInfo(){const t=PLAN?PLAN.total:0,s=batchState();return{integrated:Math.min(s.integrated,t),total:t,batch:s.batch,batchesTotal:Math.ceil(t/BATCH),remaining:Math.max(0,t-Math.min(s.integrated,t)),percent:t?Math.round(100*Math.min(s.integrated,t)/t):0};}
window.MD_batchInfo=batchInfo;
function statsOf(m,integrated){let nm=0,ne=0,decl=0;Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mn=>m.engines[b][mn].forEach(e=>{ne++;if(e.declared)decl++;})));
return{brands:Object.keys(m.brands).length,models:nm,engines:ne,homolog:decl,faults:Object.keys(m.faults).length,tsb:m.tsb.length,maintenance:Object.keys(m.maintenance).length,fiches:PLAN?PLAN.total:0,fichesIntegrated:integrated||0};}
async function integrateNext(){const base=buildBase();PLAN=buildPlan(base);const s=batchState();s.total=PLAN.total;
const next=Math.min(s.integrated+BATCH,s.total),added=next-s.integrated;s.integrated=next;s.batch++;setBatch(s);
base.fichesIntegrated=next;base.stats=statsOf(base,next);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:next>=s.total,added,state:s,mega:base};}
async function integrateAll(){const base=buildBase();PLAN=buildPlan(base);const s={integrated:PLAN.total,batch:Math.ceil(PLAN.total/BATCH),total:PLAN.total};setBatch(s);
base.fichesIntegrated=s.integrated;base.stats=statsOf(base,s.integrated);await MegaMemory.set(MEM_KEY,base);MegaBase.inject(base);return{done:true,added:s.integrated,state:s,mega:base};}
window.MD_integrateNextBatch=integrateNext;window.MD_integrateAll=integrateAll;
async function repairBase(){localStorage.removeItem(BATCH_KEY);await MegaMemory.del(MEM_KEY);const r=await integrateNext();MEGA.ampVersion=AMPV;await MegaMemory.set(MEM_KEY,MEGA);
fillBrands();fillStats();fillFicheBrands();renderUpdate();renderLive();renderCorrelation();await renderSelfCheck();toast("🛠️ Base réparée : "+MEGA.stats.brands+" marques, "+nf(MEGA.stats.fiches)+" fiches",4000);return MEGA;}
window.MD_repairBase=repairBase;
function amplify(m){const rep={normalized:0,clamped:0,dedup:0,relinked:0,recorrelated:0};if(!m||!m.brands)return{mega:m,report:rep,changed:false};
const FM={e:"Essence",essence:"Essence",d:"Diesel",diesel:"Diesel",gazole:"Diesel",h:"Hybride",hybrid:"Hybride",p:"Hybride rechargeable",b:"Électrique",ev:"Électrique",electrique:"Électrique",g:"GPL",gpl:"GPL"};
Object.keys(m.engines).forEach(bid=>{const br=m.brands[bid];if(!br)return;Object.keys(m.engines[bid]).forEach(mn=>{const md=br.models[mn];if(!md)return;let list=m.engines[bid][mn];
list.forEach(e=>{const c=FM[String(e.fuel||"").toLowerCase()];if(c&&c!==e.fuel){e.fuel=c;rep.normalized++;}
if(e.years){const y0=Math.max(e.years[0],md.years[0]),y1=Math.min(e.years[1],md.years[1]);if(y0>y1){e.years=md.years.slice();rep.clamped++;}else if(y0!==e.years[0]||y1!==e.years[1]){e.years=[y0,y1];rep.clamped++;}}
const want=faultsFor(e),cur=e.faults||[];want.forEach(f=>{if(m.faults[f]&&!cur.includes(f)){cur.push(f);rep.relinked++;}});e.faults=cur;
if(!e.declared){const r=hpRange(bid,md.seg,e.fuel);if(e.power>r[1]*1.25||e.power<r[0]*0.6||!ccOk(e.name,e.displacement,e.fuel)){rep.recorrelated++;}}});
if(rep.recorrelated){const decl=PB[bid+">"+mn];if(decl&&decl.length){const el=/e$/.test(md.seg),ph=/p$/.test(md.seg),hy=/h$/.test(md.seg);const nl=[];
decl.forEach(d=>{const y0=Math.max(md.years[0],d.years[0]),y1=Math.min(md.years[1],d.years[1]);if(y0>y1)return;
const ok=el?d.fuel==="Électrique":ph?(d.fuel==="Hybride rechargeable"||d.fuel==="Hybride"):hy?(d.fuel==="Hybride"||d.fuel==="Hybride rechargeable"):d.fuel!=="Électrique";if(!ok)return;
nl.push(Object.assign({},d,{years:[y0,y1],declared:true,faults:faultsFor(d)}));});if(nl.length)list=nl;}
else list=genericEngines(bid,md.seg,md.years).map(e=>Object.assign(e,{faults:faultsFor(e)}));}
const seen={};m.engines[bid][mn]=list.filter(e=>{const k=e.code+"|"+e.power;if(seen[k]){rep.dedup++;return false;}seen[k]=1;return true;});});});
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
if(isAdmin){renderTiers();renderAdminStats();}if(isTier)startWatchdog();checkPublication();renderSelfCheck();renderLive();renderCorrelation();renderHistory();}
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
function publishPrompt(){const n=prompt("Note de diffusion :","Mise à jour base");if(n===null)return;publishToTiers(n);}
async function checkPublication(){await regLoad();const l=+(localStorage.getItem(REV_KEY)||0);if((PUB.rev||0)>l){localStorage.setItem(REV_KEY,String(PUB.rev));await applyUpdateBatch("Diffusion admin rév "+PUB.rev);return true;}return false;}
window.MD_publishToTiers=publishToTiers;window.MD_publishPrompt=publishPrompt;
function gateIO(){if(window.__GATED)return;const eJ=window.MD_exportJSON,eC=window.MD_exportCSV,iJ=window.MD_importJSON,iC=window.MD_importCSV;
window.MD_exportJSON=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eJ&&eJ();};
window.MD_exportCSV=function(){if(!isAdmin){toast("❌ Export réservé admin");return;}return eC&&eC();};
window.MD_importJSON=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iJ&&iJ(el);};
window.MD_importCSV=function(el){if(!isAdmin){toast("❌ Import réservé admin");if(el)el.value="";return;}return iC&&iC(el);};
window.__GATED=true;}
window.MD_exportJSON=function(){if(!MEGA){toast("❌ Base vide");return;}const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(MEGA)],{type:"application/json"}));a.download="mondiag_base.json";a.click();toast("✅ Export JSON");};
window.MD_exportCSV=function(){if(!MEGA){toast("❌ Base vide");return;}const rows=[["marque","modele","motorisation","code","carburant","ch","Nm","cm3","annees","statut"]];
Object.keys(MEGA.engines).forEach(b=>Object.keys(MEGA.engines[b]).forEach(mn=>MEGA.engines[b][mn].forEach(e=>rows.push([MEGA.brands[b].name,mn,e.name,e.code,e.fuel,e.power,e.torque,e.displacement,e.years.join("-"),e.declared?"homologué":"dérivé"]))));
const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([rows.map(r=>r.map(x=>'"'+String(x).replace(/"/g,'""')+'"').join(",")).join("\n")],{type:"text/csv"}));a.download="mondiag_motorisations.csv";a.click();toast("✅ Export CSV");};
window.MD_importJSON=function(el){const f=el&&el.files&&el.files[0];if(!f)return;const rd=new FileReader();rd.onload=async()=>{try{const m=JSON.parse(String(rd.result));if(!m.brands||!Object.keys(m.brands).length)throw new Error("base vide");
MEGA=m;PLAN=buildPlan(m);MEGA.stats=statsOf(m,m.fichesIntegrated||0);await MegaMemory.set(MEM_KEY,m);MegaBase.inject(m);fillBrands();fillStats();fillFicheBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();await renderSelfCheck();toast("✅ Import JSON appliqué — corrélation à auditer");}catch(e){toast("❌ Import invalide : "+e.message);}el.value="";};rd.readAsText(f);};
window.MD_importCSV=function(el){if(el)el.value="";toast("❌ Import CSV non disponible : utilisez Import JSON");};

/* ---------- MAJ ---------- */
function updateInfo(){const last=+(localStorage.getItem(KEY_LAST)||0),auto=localStorage.getItem(KEY_AUTO)!=="0",now=Date.now();return{last,auto,next:last?last+INTERVAL:now,due:now>=(last?last+INTERVAL:now)};}
function setAuto(v){localStorage.setItem(KEY_AUTO,v?"1":"0");renderUpdate();toast(v?"✅ MAJ auto activée (15 j)":"⏸️ MAJ auto désactivée");}
function renderUpdate(){const i=updateInfo(),L=document.getElementById("updLast"),N=document.getElementById("updNext"),A=document.getElementById("updAutoToggle"),S=document.getElementById("updStatus");
if(L)L.textContent=i.last?new Date(i.last).toLocaleString("fr-FR"):"—";if(N)N.textContent=i.last?new Date(i.next).toLocaleString("fr-FR"):"immédiate";if(A)A.checked=i.auto;
if(S){S.className="alert "+(i.due?"alert-warning":"alert-success");S.innerHTML=i.due?"⚠️ Mise à jour disponible.":"✅ À jour — prochaine auto dans "+Math.max(0,Math.ceil((i.next-Date.now())/864e5))+" j.";}
const el=document.getElementById("batchReport");if(el){const b=batchInfo();
el.innerHTML='<div class="alert '+(b.remaining===0?"alert-success":"alert-info")+'"><b>🧬 Lots de '+BATCH+' fiches</b><br>Lot <b>'+b.batch+"</b>/"+b.batchesTotal+" — <b>"+nf(b.integrated)+"</b>/"+nf(b.total)+" (<b>"+b.percent+"%</b>)"+(b.remaining>0?"<br>Reste <b>"+nf(b.remaining)+"</b> fiches.":"<br>✅ Catalogue complet intégré.")+'</div><div style="background:var(--ink2);border:1px solid var(--line);border-radius:10px;height:14px;overflow:hidden;margin:8px 0"><div style="width:'+b.percent+'%;height:100%;background:var(--grad-a)"></div></div>';}}
async function applyUpdateBatch(label){toast("🧬 "+label+" : +"+BATCH+" fiches…");let r=await integrateNext();
if(!r.mega||!r.mega.stats||!r.mega.stats.brands){await repairBase();r={mega:MEGA,state:batchState(),added:0,done:false};}
const a=amplify(r.mega);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);localStorage.setItem(KEY_LAST,String(Date.now()));
fillBrands();fillStats();fillFicheBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();await renderSelfCheck();
toast(r.done?"✅ Catalogue COMPLET : "+nf(MEGA.stats.fiches)+" fiches":"✅ +"+r.added+" fiches — intégré "+nf(MEGA.stats.fichesIntegrated),4000);return r;}
async function forceUpdate(){await applyUpdateBatch("MAJ manuelle");}
async function checkAuto(){const i=updateInfo();if(i.auto&&i.due){await applyUpdateBatch("MAJ auto 15 j");return;}renderUpdate();}
async function integrateAllNow(){if(!window.__MD_IS_ADMIN){toast("❌ Réservé admin");return;}toast("⏩ Intégration totale…");const r=await integrateAll();const a=amplify(r.mega);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);
localStorage.setItem(KEY_LAST,String(Date.now()));fillBrands();fillStats();fillFicheBrands();renderUpdate();renderFiches();renderLive();renderCorrelation();await renderSelfCheck();toast("✅ Complet : "+nf(MEGA.stats.fiches)+" fiches",4000);}
async function runMaintenance(){toast("🩺 Vérification + amplification…");if(!MEGA||!MEGA.stats||!MEGA.stats.brands)await repairBase();
const a=amplify(MEGA);MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);MegaBase.inject(MEGA);fillBrands();fillStats();renderUpdate();renderFiches();renderLive();renderCorrelation();
const sc=await renderSelfCheck();runCorrelationAudit();toast("🧬 "+a.report.relinked+" corrélations pannes · "+a.report.recorrelated+" puissances recorrelées",4200);return sc;}
setInterval(()=>{checkAuto();},6*3600*1000);
window.MD_setAuto=setAuto;window.MD_renderUpdatePanel=renderUpdate;window.MD_forceUpdate=forceUpdate;window.MD_checkAutoUpdate=checkAuto;window.MD_integrateAllNow=integrateAllNow;window.MD_runMaintenance=runMaintenance;window.MD_applyUpdateBatch=applyUpdateBatch;

/* ---------- PDF ---------- */
function pdfFiche(f){if(!(window.jspdf&&window.jspdf.jsPDF)){toast("❌ jsPDF absent");return;}
const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,M=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*.45;});y+=1.5;};
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text("MON DIAG — FICHE "+f.id,M,8);y=20;
line("Source : "+f.source,9);if(f.tsbRef)line("Référence vérifiée : "+f.tsbRef,10,"bold",[200,30,30]);
line("VÉHICULE",12,"bold",[245,158,11]);line(f.brandName+" "+f.model+" ("+f.years[0]+"–"+f.years[1]+")",11,"bold");
line("Motorisation : "+f.engine.name+" · "+f.engine.code+" · "+f.engine.fuel+" · "+f.engine.displacement+" cm³ · "+f.engine.power+" ch / "+f.engine.torque+" Nm · "+(f.engine.declared?"homologuée modèle":"dérivée à confirmer"),10);
line("PANNE",12,"bold",[245,158,11]);line(f.fault.name+" ["+f.fault.severity+"] · "+f.fault.freq,11,"bold");
line("Km indicatif : "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1]),10);
line("Symptômes : "+(f.fault.symptoms||[]).join(", "),10);line("Causes : "+(f.fault.causes||[]).join(", "),10);line("Solutions : "+(f.fault.fix||[]).join(", "),10);
line("Coût : "+f.fault.cost[0]+"–"+f.fault.cost[1]+" €",10);if(f.fault.dtc&&f.fault.dtc.length)line("DTC : "+f.fault.dtc.join(", "),10);
if(f.maintenance){line("ENTRETIEN "+f.engine.fuel,12,"bold",[245,158,11]);f.maintenance.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
doc.save("MonDiag_"+f.id.replace(/[^a-z0-9-]/gi,"_")+".pdf");toast("✅ PDF fiche téléchargé");}
window.MD_fichePDF=i=>{const f=ficheAt(i);f?pdfFiche(f):toast("❌ Fiche introuvable");};
window.MD_fichePDFobj=f=>f?pdfFiche(f):toast("❌ Fiche introuvable");
function generatePDF(){const d=currentDiagnostic;if(!d){toast("❌ Analysez d'abord un diagnostic");return;}const a=ANALYSIS||{faults:[],tsbs:[],plan:null,conclusion:""};
if(!(window.jspdf&&window.jspdf.jsPDF)){const w=window.open("","_blank");if(!w){toast("❌ Pop-up bloquée");return;}
w.document.write("<html><body onload='print()'><h1>MON DIAG</h1><p>"+esc(d.brandLabel)+" "+esc(d.model)+"</p><p>"+esc(d.symptoms)+"</p><ul>"+a.faults.map(f=>"<li>"+esc(f.name)+"</li>").join("")+"</ul><p>"+esc(a.conclusion)+"</p></body></html>");w.document.close();return;}
const{jsPDF}=window.jspdf,doc=new jsPDF({unit:"mm",format:"a4"}),W=210,M=14;let y=20;
const line=(t,s,st,c)=>{doc.setFontSize(s||10);doc.setFont("helvetica",st||"normal");doc.setTextColor(c?c[0]:30,c?c[1]:30,c?c[2]:30);doc.splitTextToSize(String(t==null?"":t),W-2*M).forEach(p=>{if(y>280){doc.addPage();y=18;}doc.text(p,M,y);y+=(s||10)*.45;});y+=1.5;};
doc.setFillColor(7,16,25);doc.rect(0,0,W,12,"F");doc.setTextColor(34,211,238);doc.setFontSize(14);doc.setFont("helvetica","bold");doc.text("MON DIAG — RAPPORT",M,8);y=20;
line("Date : "+new Date().toLocaleString("fr-FR")+" · Par : "+(currentUser?currentUser.name:"—"),9);
line("VÉHICULE",12,"bold",[245,158,11]);line((d.brandLabel||d.brand)+" "+d.model+" — "+(d.engineLabel||"—"),10);
if(d.correlation)line("Corrélation puissances : "+d.correlation.verdict+" ("+d.correlation.score+"%)",10,"bold",d.correlation.verdict==="INCOHÉRENT"?[200,30,30]:[20,140,90]);
if(d.vin)line("VIN : "+d.vin,10);line("SYMPTÔMES",12,"bold",[245,158,11]);line(d.symptoms||"—",10);
if(d.dtcCodes.length){line("DTC",12,"bold",[245,158,11]);line(d.dtcCodes.join(", "),10);}
line("PANNES CORRÉLÉES",12,"bold",[245,158,11]);
a.faults.length?a.faults.forEach(f=>{line("• "+f.name+" ["+f.severity+"]",10,"bold");line("  Causes : "+(f.causes||[]).join(", "),9);line("  Solutions : "+(f.fix||[]).join(", "),9);line("  Coût : "+f.cost[0]+"–"+f.cost[1]+" €",9);}):line("Aucune.",10);
line("TSB / RAPPELS",12,"bold",[245,158,11]);a.tsbs.length?a.tsbs.forEach(t=>{line("• "+t.ref+" — "+t.issue,10);line("  Action : "+t.action,9);}):line("Aucun.",10);
if(a.plan){line("ENTRETIEN 200 000 km",12,"bold",[245,158,11]);a.plan.services.forEach(s=>line("• "+nf(s[0])+" km : "+s[1].join(", "),9));}
line("CONCLUSION",12,"bold",[245,158,11]);line(a.conclusion||"",10);
doc.save("MonDiag_"+slug(d.model||"rapport")+"_"+Date.now()+".pdf");toast("✅ PDF téléchargé");}
window.MD_generatePDF=generatePDF;

/* ---------- SÉLECTEURS / LIVE ---------- */
function currentEngine(){const es=document.getElementById("engineSelect"),s=es&&es.selectedOptions[0];return s&&s.dataset.engine?JSON.parse(s.dataset.engine):null;}
function onBrand(){const bid=document.getElementById("brandSelect").value,ms=document.getElementById("modelSelect"),es=document.getElementById("engineSelect");
ms.innerHTML='<option value="">--</option>';es.innerHTML='<option value="">--</option>';if(!bid){renderLive();renderCorrelation();return;}
const models=MegaBase.models(bid);Object.keys(models).forEach(mn=>{const m=models[mn],o=document.createElement("option");o.value=mn;o.textContent=mn+" ("+m.years[0]+"-"+m.years[1]+") "+m.segment;ms.appendChild(o);});renderLive();renderCorrelation();}
function onModel(){const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,es=document.getElementById("engineSelect");
es.innerHTML='<option value="">--</option>';if(!bid||!mn){renderLive();renderCorrelation();return;}
MegaBase.engines(bid,mn).forEach(e=>{const o=document.createElement("option");o.value=e.code;o.textContent=e.name+" — "+e.power+" ch ("+e.fuel+")"+(e.declared?" ✔":"");o.dataset.engine=JSON.stringify(e);es.appendChild(o);});renderLive();renderCorrelation();}
function onEngine(){renderLive();renderCorrelation();}
window.MD_onBrand=onBrand;window.MD_onModel=onModel;window.MD_onEngine=onEngine;
function regFiche(f){const k="f"+(++FREGN);FREG[k]=f;return k;}
function ficheCard(f,full){const k=regFiche(f),cls=f.fault.severity==="CRITIQUE"?"crit":f.fault.severity==="Élevée"?"elev":"";
return '<div class="fiche-card '+cls+'"><h5>'+esc(f.id)+" · "+esc(f.brandName)+" "+esc(f.model)+" ("+f.years[0]+"–"+f.years[1]+") · "+esc(f.engine.name)+" <b>"+f.engine.power+" ch</b>"+(f.engine.declared?' <span style="color:var(--ok)">✔ homologué</span>':' <span style="color:var(--warn)">à confirmer</span>')+"</h5>"+
'<span class="sev '+esc(f.fault.severity)+'">'+esc(f.fault.severity)+"</span> <span style='color:var(--mist);font-size:.8em'>"+esc(f.fault.freq)+" · km "+nf(f.fault.km[0])+"–"+nf(f.fault.km[1])+"</span>"+
"<p><b>Panne :</b> "+esc(f.fault.name)+"</p>"+
(full?"<p><b>Symptômes :</b> "+esc((f.fault.symptoms||[]).join(", "))+"</p><p><b>Causes :</b> "+esc((f.fault.causes||[]).join(", "))+"</p><p><b>Solutions :</b> "+esc((f.fault.fix||[]).join(", "))+"</p><p><b>Coût :</b> "+f.fault.cost[0]+"–"+f.fault.cost[1]+" € · <b>DTC :</b> "+esc((f.fault.dtc||[]).join(", ")||"—")+"</p>":"")+
"<p><b>Source :</b> "+(f.verified?"✅ TSB vérifié "+esc(f.tsbRef):"🔎 corrélation experte")+"</p>"+
'<div class="row"><button class="btn btn-ghost" style="padding:6px 12px" onclick="MD_openReg(\''+k+'\')">🔍 Détail</button><button class="btn btn-secondary" style="padding:6px 12px" onclick="MD_pdfReg(\''+k+'\')">📄 PDF</button></div></div>';}
function openReg(k){const f=FREG[k];if(f)openDrawer(f);}
function pdfReg(k){const f=FREG[k];if(f)pdfFiche(f);}
window.MD_openReg=openReg;window.MD_pdfReg=pdfReg;
function openDrawer(f){const b=document.getElementById("drawerBody"),d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(!b||!d)return;
const v=MEGA&&MEGA.brands[f.brand]&&MEGA.brands[f.brand].models[f.model]?verifyEngine(f.brand,f.model,Object.assign({},f.engine,{years:f.years,transmission:f.engine.fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6"]})):null;
b.innerHTML="<h3 style='color:var(--cyan)'>"+esc(f.id)+"</h3>"+ficheCard(f,true)+
(v?'<div class="panel"><h4>🎯 Corrélation puissance</h4><p style="color:var(--mist)">'+esc(v.verdict)+" — <b style='color:var(--sand)'>"+v.score+"%</b></p>"+v.checks.map(c=>'<p style="color:var(--mist);font-size:.85em">'+(c.ok?"✅":c.soft?"⚠️":"❌")+" "+esc(c.name)+" : "+esc(c.info)+"</p>").join("")+"</div>":"")+
(f.maintenance?"<div class='panel'><h4>🔧 Entretien "+esc(f.engine.fuel)+"</h4>"+f.maintenance.services.map(s=>"<p style='color:var(--mist)'><b style='color:var(--cyan)'>"+nf(s[0])+" km</b> : "+esc(s[1].join(", "))+" ("+s[2][0]+"–"+s[2][1]+" €)</p>").join("")+"</div>":"");
d.classList.add("open");if(s)s.classList.add("on");}
function closeDrawer(){const d=document.getElementById("drawer"),s=document.getElementById("drawerScrim");if(d)d.classList.remove("open");if(s)s.classList.remove("on");}
window.MD_closeDrawer=closeDrawer;window.MD_openDrawer=openDrawer;
function renderLive(){const wrap=document.getElementById("liveFiches"),cnt=document.getElementById("liveCount");if(!wrap)return;
const bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,e=currentEngine();
if(!bid||!mn||!e){wrap.innerHTML='<div class="alert alert-info">Sélectionnez un véhicule pour afficher les fiches pannes détaillées.</div>';if(cnt)cnt.textContent="";return;}
const dom=(document.getElementById("liveDomain")||{}).value||"",sort=(document.getElementById("liveSort")||{}).value||"sev";
let list=faultsFor(e).map(i=>MEGA.faults[i]).filter(Boolean);if(dom)list=list.filter(f=>f.domain===dom);
list=list.slice().sort((a,b)=>sort==="cost"?b.cost[1]-a.cost[1]:sort==="km"?a.km[0]-b.km[0]:(SEVW[b.severity]||0)-(SEVW[a.severity]||0));
if(cnt)cnt.textContent=list.length+" panne(s) · "+e.name+" "+e.power+" ch";
wrap.innerHTML=list.length?list.map(f=>ficheCard(makeFiche(bid,mn,e,f,e.years,null),true)).join(""):'<div class="alert alert-warning">Aucune panne documentée pour ce filtre.</div>';}
window.MD_renderLiveFiches=renderLive;
function fillBrands(){const sel=document.getElementById("brandSelect");if(!sel||!MEGA)return;const pb=sel.value,pm=document.getElementById("modelSelect").value,pe=document.getElementById("engineSelect").value;
sel.innerHTML='<option value="">--</option>';Object.keys(MEGA.brandsByRegion).sort().forEach(r=>{const g=document.createElement("optgroup");g.label="Région "+r;
MEGA.brandsByRegion[r].forEach(bid=>{const b=MEGA.brands[bid];if(!b)return;const o=document.createElement("option");o.value=bid;o.textContent=b.name+" ("+b.country+")";g.appendChild(o);});sel.appendChild(g);});
if(pb&&MEGA.brands[pb]){sel.value=pb;onBrand();const ms=document.getElementById("modelSelect");if(pm&&ms.querySelector('option[value="'+CSS.escape(pm)+'"]')){ms.value=pm;onModel();const es=document.getElementById("engineSelect");if(pe&&es.querySelector('option[value="'+CSS.escape(pe)+'"]')){es.value=pe;onEngine();}}}}
function fillFicheBrands(){const sel=document.getElementById("ficheBrand");if(!sel||!MEGA)return;sel.innerHTML='<option value="">Toutes marques</option>';
Object.values(MEGA.brands).sort((a,b)=>a.name.localeCompare(b.name)).forEach(b=>{const o=document.createElement("option");o.value=b.id;o.textContent=b.name;sel.appendChild(o);});}
function fillStats(){const s=MEGA&&MEGA.stats,el=document.getElementById("databaseStats");if(!el)return;if(!s){el.innerHTML='<div class="alert alert-warning">Base non chargée.</div>';return;}
el.innerHTML='<div class="stat-grid"><div class="stat"><b>'+s.brands+'</b>Marques</div><div class="stat"><b>'+s.models+'</b>Modèles</div><div class="stat"><b>'+nf(s.engines)+'</b>Motorisations</div><div class="stat"><b>'+nf(s.homolog)+'</b>Puissances homologuées</div><div class="stat"><b>'+s.faults+'</b>Pannes</div><div class="stat"><b>'+s.tsb+'</b>TSB</div><div class="stat"><b>'+nf(s.fiches)+'</b>Fiches</div><div class="stat"><b>'+nf(s.fichesIntegrated)+'</b>Intégrées</div></div>';}
window.MD_fillBrands=fillBrands;

/* ---------- DIAGNOSTIC ---------- */
function newDiagnostic(){editingId=null;currentDiagnostic=null;document.getElementById("brandSelect").value="";onBrand();document.getElementById("vinInput").value="";document.getElementById("symptoms").value="";document.getElementById("dtcCodes").value="";renderLive();renderCorrelation();toast("＋ Nouveau diagnostic");}
function saveDiagnostic(){const e=currentEngine(),bid=document.getElementById("brandSelect").value,mn=document.getElementById("modelSelect").value,b=bid?MegaBase.brand(bid):null;
const corr=bid&&mn&&e?verifyEngine(bid,mn,e):null;
const d={id:editingId||Date.now(),date:new Date().toISOString(),user:currentUser?currentUser.name:"—",brand:bid,brandLabel:b?b.name:bid,model:mn,engineCode:e?e.code:"",engineLabel:e?e.name:"",engineJSON:e?JSON.stringify(e):"",
correlation:corr?{verdict:corr.verdict,score:corr.score}:null,vin:document.getElementById("vinInput").value.trim().toUpperCase(),symptoms:document.getElementById("symptoms").value.trim(),dtcCodes:document.getElementById("dtcCodes").value.split("\n").map(s=>s.trim().toUpperCase()).filter(Boolean)};
if(!d.brand||!d.symptoms){toast("⚠️ Marque + symptômes requis");return;}
if(corr&&corr.verdict==="INCOHÉRENT"){toast("⚠️ Corrélation incohérente — corrigez la motorisation avant exploitation",5000,"Corriger",()=>fixSelection());}
const l=histLoad(),ix=l.findIndex(x=>x.id===d.id);ix>=0?l[ix]=d:l.push(d);if(l.length>150)l.splice(0,l.length-150);histSave(l);
currentDiagnostic=d;editingId=null;renderHistory();toast(ix>=0?"✅ Diagnostic mis à jour":"✅ Diagnostic enregistré");}
function analyzeDiagnostic(){if(!currentDiagnostic){const l=histLoad();if(l.length)currentDiagnostic=l[l.length-1];}
if(!currentDiagnostic){toast("⚠️ Enregistrez d'abord");return;}const d=currentDiagnostic,e=d.engineJSON?JSON.parse(d.engineJSON):null;
const faults=e?MegaBase.faultsForEngine(e):[],tsbs=MegaBase.tsbForBrand(d.brand)||[],plan=e?MegaBase.maintenanceForFuel(e.fuel):null,sym=(d.symptoms||"").toLowerCase();
const scored=faults.map(f=>{let s=0;(f.symptoms||[]).forEach(x=>{if(sym.includes(String(x).toLowerCase().split(" ")[0]))s+=2;});(f.dtc||[]).forEach(c=>{if(d.dtcCodes.includes(c))s+=3;});return Object.assign({},f,{score:s});}).sort((a,b)=>(b.score-a.score)||((SEVW[b.severity]||0)-(SEVW[a.severity]||0)));
const corr=d.brand&&d.model&&e?verifyEngine(d.brand,d.model,e):null;
const conclusion="Analyse "+(d.brandLabel||d.brand)+" "+d.model+" : "+(scored.length?scored.length+" panne(s) corrélée(s). ":"aucune panne corrélée. ")+(tsbs.length?tsbs.length+" TSB/rappel(s) à vérifier. ":"")+(corr?"Corrélation puissances : "+corr.verdict+" ("+corr.score+"%). ":"")+"Expertise professionnelle recommandée.";
ANALYSIS={faults:scored,tsbs,plan,conclusion};
let h='<div class="alert alert-info"><b>Véhicule :</b> '+esc(d.brandLabel||d.brand)+" "+esc(d.model)+" — "+esc(d.engineLabel||"—")+"</div>";
if(corr)h+='<div class="alert '+(corr.verdict==="INCOHÉRENT"?"alert-danger":corr.declared?"alert-success":"alert-warning")+'"><b>🎯 Corrélation :</b> '+esc(corr.verdict)+" — score "+corr.score+"%</div>";
h+="<h3>⚠️ Pannes classées par pertinence</h3>"+(scored.length?scored.map(f=>ficheCard(makeFiche(d.brand,d.model,e,f,e.years,null),true)).join(""):'<div class="alert alert-info">Aucune.</div>');
h+="<h3>📋 TSB / rappels</h3>"+(tsbs.length?tsbs.map(t=>'<div class="alert alert-danger"><b>'+esc(t.ref)+"</b> "+esc(t.issue)+"<br>Action : "+esc(t.action)+"</div>").join(""):'<div class="alert alert-info">Aucun.</div>');
if(plan)h+="<h3>🔧 Entretien</h3><div class='panel'>"+plan.services.map(s=>"<p style='color:var(--mist)'><b style='color:var(--cyan)'>"+nf(s[0])+" km</b> : "+esc(s[1].join(", "))+"</p>").join("")+"</div>";
h+='<h3>📊 Conclusion</h3><div class="alert alert-success">'+esc(conclusion)+"</div>";
document.getElementById("analysisResult").innerHTML=h;showSection("analysis");}
window.MD_newDiagnostic=newDiagnostic;

/* ---------- HISTORIQUE ---------- */
function histLoad(){try{return JSON.parse(localStorage.getItem(HIST_KEY))||[];}catch(e){return[];}}
function histSave(l){try{localStorage.setItem(HIST_KEY,JSON.stringify(l));}catch(e){}}
function renderHistory(){const el=document.getElementById("historyList"),c=document.getElementById("historyCount");if(!el)return;const l=histLoad();if(c)c.textContent=l.length+" diagnostic(s)";
if(!l.length){el.innerHTML='<div class="alert alert-info">Aucun diagnostic enregistré.</div>';return;}
el.innerHTML=l.map(d=>'<div class="hist-row" draggable="true" ondragstart="MD_histDragStart(event,'+d.id+')" ondragover="MD_histDragOver(event)" ondrop="MD_histDrop(event,'+d.id+')">'+
'<input type="checkbox" '+(H_SEL.has(d.id)?"checked":"")+' onchange="MD_histToggle('+d.id+',this.checked)"><div class="grow"><b style="color:var(--sand)">'+esc(d.brandLabel||d.brand)+" "+esc(d.model||"")+'</b> <span style="color:var(--mist)">'+esc(d.engineLabel||"")+"</span>"+
(d.correlation?' <span style="color:'+(d.correlation.verdict==="INCOHÉRENT"?"var(--bad)":"var(--ok)")+';font-size:.8em">· '+d.correlation.score+"%</span>":"")+
'<br><span style="color:var(--mist);font-size:.85em">'+new Date(d.date).toLocaleString("fr-FR")+" · "+esc((d.symptoms||"").slice(0,70))+'</span></div><div><button class="btn btn-ghost" style="padding:6px 12px" onclick="MD_histEdit('+d.id+')">✏️</button><button class="btn btn-danger" style="padding:6px 12px" onclick="MD_histDelete('+d.id+')">🗑</button></div></div>').join("");}
function histToggle(id,on){on?H_SEL.add(id):H_SEL.delete(id);}
function histEdit(id){const d=histLoad().find(x=>x.id===id);if(!d)return;editingId=id;currentDiagnostic=d;
document.getElementById("brandSelect").value=d.brand||"";onBrand();document.getElementById("modelSelect").value=d.model||"";onModel();
const es=document.getElementById("engineSelect");if(d.engineCode&&es.querySelector('option[value="'+CSS.escape(d.engineCode)+'"]'))es.value=d.engineCode;
document.getElementById("vinInput").value=d.vin||"";document.getElementById("symptoms").value=d.symptoms||"";document.getElementById("dtcCodes").value=(d.dtcCodes||[]).join("\n");
onEngine();showSection("diagnostic");toast("✏️ Édition — enregistrez pour valider");}
function histDelete(id){const l=histLoad(),ix=l.findIndex(x=>x.id===id);if(ix<0)return;const rm=l.splice(ix,1)[0];histSave(l);H_SEL.delete(id);renderHistory();
toast("🗑 Diagnostic supprimé",5000,"Annuler",()=>{const ll=histLoad();ll.splice(Math.min(ix,ll.length),0,rm);histSave(ll);renderHistory();toast("↩️ Restauré");});}
function histDeleteSelected(){if(!H_SEL.size){toast("⚠️ Aucune sélection");return;}const l=histLoad(),rm=[];
for(let i=l.length-1;i>=0;i--)if(H_SEL.has(l[i].id)){rm.push({item:l[i],index:i});l.splice(i,1);}
histSave(l);H_SEL.clear();renderHistory();const back=rm.reverse();
toast("🗑 "+rm.length+" supprimé(s)",6000,"Annuler",()=>{const ll=histLoad();back.forEach(r=>ll.splice(Math.min(r.index,ll.length),0,r.item));histSave(ll);renderHistory();toast("↩️ Restaurés");});}
function histDragStart(ev,id){H_DRAG=id;ev.dataTransfer.effectAllowed="move";try{ev.dataTransfer.setData("text/plain",String(id));}catch(e){}ev.currentTarget.classList.add("dragging");}
function histDragOver(ev){ev.preventDefault();ev.dataTransfer.dropEffect="move";}
function histDrop(ev,id){ev.preventDefault();if(H_DRAG==null||H_DRAG===id)return;const l=histLoad(),f=l.findIndex(x=>x.id===H_DRAG),t=l.findIndex(x=>x.id===id);if(f<0||t<0)return;const[m]=l.splice(f,1);l.splice(t,0,m);histSave(l);H_DRAG=null;renderHistory();toast("↕️ Ordre mis à jour");}
window.MD_histDragStart=histDragStart;window.MD_histDragOver=histDragOver;window.MD_histDrop=histDrop;window.MD_histToggle=histToggle;window.MD_histEdit=histEdit;window.MD_histDelete=histDelete;window.MD_histDeleteSelected=histDeleteSelected;window.MD_renderHistory=renderHistory;

/* ---------- FICHES + VUES ---------- */
function viewsLoad(){try{return JSON.parse(localStorage.getItem(VIEWS_KEY))||[];}catch(e){return[];}}
function viewsSave(v){try{localStorage.setItem(VIEWS_KEY,JSON.stringify(v));}catch(e){}}
function renderViews(){const el=document.getElementById("viewChips");if(!el)return;const v=viewsLoad();
el.innerHTML=v.length?v.map(x=>'<span class="viewchip" onclick="MD_applyView(\''+esc(x.name)+'\')">'+esc(x.name)+'<button onclick="event.stopPropagation();MD_deleteView(\''+esc(x.name)+'\')">✕</button></span>').join(""):'<span style="color:var(--mist);font-size:.85em">Aucune vue enregistrée.</span>';}
function saveView(){const name=prompt("Nom de la vue :","Ma vue");if(!name)return;const v=viewsLoad(),e={name,q:F_Q,brand:F_B,sev:F_S,fuel:F_F,sort:F_SORT},ix=v.findIndex(x=>x.name===name);
ix>=0?v[ix]=e:v.push(e);viewsSave(v);renderViews();toast("💾 Vue enregistrée : "+name);}
function applyView(name){const v=viewsLoad().find(x=>x.name===name);if(!v)return;F_Q=v.q||"";F_B=v.brand||"";F_S=v.sev||"";F_F=v.fuel||"";F_SORT=v.sort||"id";F_PAGE=0;
const set=(id,val)=>{const el=document.getElementById(id);if(el)el.value=val;};set("ficheSearch",F_Q);set("ficheBrand",F_B);set("ficheSev",F_S);set("ficheFuel",F_F);set("ficheSort",F_SORT);renderFiches();toast("👁 Vue : "+name);}
function deleteView(name){viewsSave(viewsLoad().filter(x=>x.name!==name));renderViews();toast("🗑 Vue supprimée");}
window.MD_saveView=saveView;window.MD_applyView=applyView;window.MD_deleteView=deleteView;
function ficheSearch(){F_Q=(document.getElementById("ficheSearch").value||"").toLowerCase();F_B=document.getElementById("ficheBrand").value;F_S=document.getElementById("ficheSev").value;F_F=document.getElementById("ficheFuel").value;F_SORT=document.getElementById("ficheSort").value;F_PAGE=0;renderFiches();}
function fichePage(d){F_PAGE=Math.max(0,F_PAGE+d);renderFiches();}
function collectIndices(){const limit=MEGA.fichesIntegrated||0,out=[];
for(const en of PLAN.engines){if(F_B&&en.b!==F_B)continue;if(F_F&&en.e.fuel!==F_F)continue;
const bn=(MEGA.brands[en.b]||{}).name||en.b,hay=(bn+" "+en.m+" "+en.e.name+" "+en.e.code).toLowerCase();
let hayOk=!F_Q||hay.indexOf(F_Q)>=0;
if(!hayOk)for(const fid of en.faults){const f=MEGA.faults[fid];if(f&&f.name.toLowerCase().indexOf(F_Q)>=0){hayOk=true;break;}}
if(!hayOk)continue;
for(let k=0;k<en.count;k++){const i=en.off+k;if(i>=limit)break;const f=MEGA.faults[en.faults[Math.floor(k/en.bands.length)]];if(!f)continue;if(F_S&&f.severity!==F_S)continue;
out.push({i,sev:SEVW[f.severity]||0,cost:f.cost[1],km:f.km[0]});}}
if(F_SORT==="sev")out.sort((a,b)=>b.sev-a.sev||a.i-b.i);else if(F_SORT==="cost")out.sort((a,b)=>b.cost-a.cost||a.i-b.i);else if(F_SORT==="km")out.sort((a,b)=>a.km-b.km||a.i-b.i);else out.sort((a,b)=>a.i-b.i);
return out;}
function renderFiches(){const list=document.getElementById("ficheList"),info=document.getElementById("ficheInfo");if(!list)return;
if(!MEGA||!PLAN){list.innerHTML='<div class="alert alert-warning">Base non chargée.</div>';return;}
const limit=MEGA.fichesIntegrated||0,PAGE=40;let idx;
const filtered=F_Q||F_B||F_S||F_F||F_SORT!=="id";
if(!filtered){const s=F_PAGE*PAGE;idx=[];for(let i=s;i<Math.min(s+PAGE,limit);i++)idx.push({i});if(info)info.textContent="Fiches "+(limit?s+1:0)+"–"+Math.min(s+PAGE,limit)+" sur "+nf(limit)+" intégrées ("+nf(PLAN.total)+" totales).";}
else{const all=collectIndices(),s=F_PAGE*PAGE;idx=all.slice(s,s+PAGE);if(info)info.textContent=nf(all.length)+" fiche(s) · page "+(F_PAGE+1)+"/"+Math.max(1,Math.ceil(all.length/PAGE));}
const res=idx.map(x=>ficheAt(x.i)).filter(Boolean);
list.innerHTML=res.length?res.map(f=>ficheCard(f,false)).join(""):'<div class="alert alert-info">Aucune fiche dans la plage intégrée / filtres.</div>';
const p=document.getElementById("fichePrev"),n=document.getElementById("ficheNext");if(p)p.disabled=F_PAGE===0;if(n)n.disabled=res.length<PAGE;}
window.MD_renderFiches=renderFiches;window.MD_ficheSearch=ficheSearch;window.MD_fichePage=fichePage;
window.MD_showFiche=i=>{const f=ficheAt(i);f?openDrawer(f):toast("❌ Fiche introuvable");};

/* ---------- NAVIGATION ---------- */
function showSection(n){document.querySelectorAll(".section").forEach(s=>s.classList.remove("active"));const s=document.getElementById(n+"Section");if(s)s.classList.add("active");
document.querySelectorAll(".nav-tab").forEach(t=>{const oc=t.getAttribute("onclick")||"";t.classList.toggle("active",oc.indexOf("'"+n+"'")>-1);});
if(n==="admin"&&isAdmin){renderTiers();renderAdminStats();}
if(n==="updates"){renderUpdate();renderSelfCheck();}
if(n==="database"){fillStats();if(!AUDIT)runCorrelationAudit();}
if(n==="fiches"){renderViews();renderFiches();}
if(n==="history")renderHistory();
if(n==="diagnostic"){renderLive();renderCorrelation();}}

/* ---------- AUTO-VÉRIFICATION ---------- */
async function selfCheck(){const checks=[],add=(n,ok,i,l)=>checks.push({name:n,ok:!!ok,info:i||"",level:l||"error"});
const IDS=["loginSection","mainApp","loginUsername","loginPassword","loginMessage","brandSelect","modelSelect","engineSelect","vinInput","symptoms","dtcCodes","analysisResult","databaseStats","updStatus","updLast","updNext","updAutoToggle","exportType","importJSONFile","importCSVFile","importReport","adminStats","tiersTable","pubRev","toast","selfcheckReport","batchReport","ficheList","ficheInfo","ficheSearch","ficheBrand","ficheSev","ficheFuel","ficheSort","fichePrev","ficheNext","liveFiches","liveCount","liveDomain","liveSort","historyList","historyCount","viewChips","ecmCanvas","ecmDock","drawer","drawerBody","drawerScrim","corrPanel","corrAudit"];
const md=IDS.filter(i=>!document.getElementById(i));add("DOM ("+(IDS.length-md.length)+"/"+IDS.length+")",md.length===0,md.join(", ")||"tous présents");
const FNS=["handleLogin","logout","showSection","saveDiagnostic","analyzeDiagnostic","MD_generatePDF","MD_exportJSON","MD_importJSON","MD_forceUpdate","MD_setAuto","MD_publishToTiers","tierGrant","tierRevoke","MD_amplifyIfNeeded","MD_selfCheck","MD_runMaintenance","MD_integrateNextBatch","MD_fillBrands","MD_bootBase","MD_repairBase","MD_ficheAt","MD_renderFiches","MD_fichePDF","MD_renderLiveFiches","MD_renderHistory","MD_histDelete","MD_saveView","MD_renderCorrelation","MD_fixSelection","MD_runCorrelationAudit","MD_autocorrectAll","MD_exportCorrelation","MD_correlationPDF"];
const mf=FNS.filter(f=>typeof window[f]!=="function");add("Fonctions ("+(FNS.length-mf.length)+"/"+FNS.length+")",mf.length===0,mf.join(", ")||"toutes présentes");
add("Identifiants masqués intègres",deob(A_U).length===5&&deob(A_P).length===10&&deob(T_P).length===8,"déchiffrement valide");
add("Login sans masquage",document.getElementById("loginUsername").type==="text"&&document.getElementById("loginPassword").type==="text","saisie visible");
add("Base chargée",!!MEGA,MEGA?"source : "+(window.MD_BOOT_SOURCE||"runtime"):"ABSENTE");
const bi=batchInfo();
if(MEGA&&PLAN){const nb=Object.keys(MEGA.brands).length;let nm=0,ne=0,hom=0;Object.keys(MEGA.brands).forEach(b=>nm+=Object.keys(MEGA.brands[b].models).length);
Object.keys(MEGA.engines).forEach(b=>Object.keys(MEGA.engines[b]).forEach(mn=>MEGA.engines[b][mn].forEach(e=>{ne++;if(e.declared)hom++;})));
add("Marques ≥ 150",nb>=150,nb+" marques");add("Modèles ≥ 800",nm>=800,nm+" modèles");add("Motorisations ≥ 2000",ne>=2000,nf(ne)+" motorisations");
add("Puissances homologuées ≥ 500",hom>=500,nf(hom)+" puissances déclarées par modèle");
add("Fiches ≥ 20000",PLAN.total>=TARGET,nf(PLAN.total)+" fiches");add("Fiches intégrées > 0",bi.integrated>0,nf(bi.integrated)+" intégrées");
const smp=ficheAt(Math.max(0,bi.integrated-1));add("Fiche échantillon valide",!!(smp&&smp.fault&&smp.engine&&smp.brandName),smp?smp.id+" · "+smp.brandName+" "+smp.model:"aucune");
const a=AUDIT||correlationAudit();
add("Corrélation puissances (aucune incohérence)",a.bad===0,nf(a.conf)+" homologuées · "+nf(a.plaus)+" à confirmer · "+nf(a.bad)+" incohérentes");
add("Taux de corrélation ≥ 98%",a.total?(a.conf+a.plaus)/a.total>=.98:true,a.total?Math.round(100*(a.conf+a.plaus)/a.total)+"%":"—");
let ccBad=0,ratioBad=0,yearBad=0,dup=0,orph=0;const seen={};
Object.keys(MEGA.engines).forEach(bid=>Object.keys(MEGA.engines[bid]).forEach(mn=>{const md2=MEGA.brands[bid].models[mn];MEGA.engines[bid][mn].forEach(e=>{
if(!ccOk(e.name,e.displacement,e.fuel))ccBad++;if(!ratioOk(e.fuel,e.power,e.torque))ratioBad++;
if(md2&&e.years&&(e.years[0]<md2.years[0]-1||e.years[1]>md2.years[1]+1||e.years[0]>e.years[1]))yearBad++;
const k=bid+"|"+mn+"|"+e.code+"|"+e.power;if(seen[k])dup++;seen[k]=1;(e.faults||[]).forEach(f=>{if(!MEGA.faults[f])orph++;});});}));
add("Cylindrée ↔ libellé",ccBad===0,ccBad+" violation(s)");add("Couple ↔ puissance",ratioBad===0,ratioBad+" ratio(s) hors plage");
add("Années ↔ génération",yearBad===0,yearBad+" incohérence(s)");add("Doublons moteurs",dup===0,dup+" doublon(s)");add("Références pannes",orph===0,orph+" orphelin(s)");
add("Amplification à jour",MEGA.ampVersion===AMPV,"v"+(MEGA.ampVersion||0)+"/v"+AMPV);}
add("Fond ECM",!!document.getElementById("ecmCanvas"),"canvas actif");
add("localStorage",(()=>{try{localStorage.setItem("__t","1");localStorage.removeItem("__t");return true;}catch(e){return false;}})(),"ok");
add("IndexedDB","indexedDB" in window,"disponible","warn");add("Firebase",!!db,db?"connecté":"repli local","warn");add("Service Worker","serviceWorker" in navigator,"supporté","warn");
const errs=checks.filter(c=>!c.ok&&c.level==="error"),warns=checks.filter(c=>!c.ok&&c.level==="warn");
const r={ts:Date.now(),score:Math.round(100*checks.filter(c=>c.ok).length/checks.length),ok:errs.length===0,errors:errs.length,warnings:warns.length,checks};
try{const log=JSON.parse(localStorage.getItem("mondiag_selfcheck_log")||"[]");log.unshift(r);if(log.length>20)log.length=20;localStorage.setItem("mondiag_selfcheck_log",JSON.stringify(log));}catch(e){}
return r;}
async function renderSelfCheck(){const r=await selfCheck(),el=document.getElementById("selfcheckReport");if(!el)return r;
let h='<div class="alert '+(r.ok?"alert-success":"alert-danger")+'">Score intégrité : <b>'+r.score+"%</b> — "+(r.ok?"✅ Aucune erreur bloquante":"❌ "+r.errors+" erreur(s)")+(r.warnings?" · ⚠️ "+r.warnings:"")+"</div>";
if(!r.ok)h+='<button class="btn btn-danger" onclick="MD_repairBase()">🛠️ Réparer</button><button class="btn btn-success" onclick="MD_autocorrectAll()">🎯 Recorréler les puissances</button>';
h+='<ul style="margin-left:18px;color:var(--mist)">';r.checks.forEach(c=>{h+="<li>"+(c.ok?"✅":c.level==="warn"?"⚠️":"❌")+" <b style='color:var(--sand)'>"+esc(c.name)+"</b> : "+esc(c.info)+"</li>";});
el.innerHTML=h+"</ul>";return r;}
window.MD_selfCheck=selfCheck;window.MD_renderSelfCheck=renderSelfCheck;

/* ---------- BOOT ---------- */
function bootBase(){if(bootP)return bootP;bootP=(async()=>{let m=null,src="none";
try{m=await MegaMemory.get(MEM_KEY);}catch(e){}
if(m&&m.brands&&Object.keys(m.brands).length&&m.stats&&m.stats.brands>0){src="megamemory";MEGA=m;PLAN=buildPlan(m);}
else{const r=await integrateNext();m=r.mega;src="batch";localStorage.setItem(KEY_LAST,String(Date.now()));toast("🧬 Premier lot : "+nf(r.state.integrated)+"/"+nf(r.state.total)+" fiches",4000);}
if(!m||!m.stats||!m.stats.brands){m=await repairBase();src="repair";}
const a=amplifyIfNeeded(m);if(a.changed){MEGA=a.mega;await MegaMemory.set(MEM_KEY,MEGA);}
MegaBase.inject(MEGA);window.MD_BOOT_SOURCE=src;correlationAudit();return MEGA;})();return bootP;}
window.MD_bootBase=bootBase;
window.addEventListener("DOMContentLoaded",async function(){ECM.init();regLoadLocal();gateIO();window.__MD_IS_ADMIN=false;
try{if(window.BroadcastChannel){CH=new BroadcastChannel("mondiag_v1");CH.onmessage=ev=>{const m=ev.data||{};if(m.t==="reg"&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();});if(m.t==="pub")checkPublication();};}}catch(e){}
addEventListener("storage",ev=>{if(ev.key===REG_KEY&&isAdmin)regLoad().then(()=>{renderTiers();renderAdminStats();});if(ev.key===PUB_KEY)checkPublication();if(ev.key===HIST_KEY)renderHistory();});
["loginUsername","loginPassword"].forEach(id=>{const el=document.getElementById(id);if(el)el.addEventListener("keydown",e=>{if(e.key==="Enter")handleLogin();});});
await bootBase();fillBrands();fillStats();fillFicheBrands();renderViews();
const l=histLoad();if(l.length)currentDiagnostic=l[l.length-1];
renderUpdate();checkAuto();await checkPublication();await renderSelfCheck();renderFiches();renderHistory();renderLive();renderCorrelation();});
