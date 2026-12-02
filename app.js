/* ============================================================
   MON DIAG — app.js v14 (COMPLET CORRIGÉ, AUTONOME)
   Catalogue 180 marques + constructeur + amplification + mémoire
   + auto-vérification + MAJ embarqués. Aucune dépendance js/ requise.
   ============================================================ */

/* ---------- Firebase ---------- */
const firebaseConfig = {
  apiKey: "AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag", authDomain: "diag-kevin.firebaseapp.com",
  projectId: "diag-kevin", storageBucket: "diag-kevin.appspot.com",
  messagingSenderId: "7479720363", appId: "1:7479720363:web:05c047578987e9da43baee"
};
let db = null;
try { firebase.initializeApp(firebaseConfig); db = firebase.firestore(); } catch (e) { db = null; }
window.db = db; window.MD_FIREBASE_OK = !!db;

/* ---------- Identifiants masqués ---------- */
const MD_OB_KEY = 42;
const MD_ADMIN_USER = [75, 78, 71, 67, 68];
const MD_ADMIN_PWD = [97, 79, 92, 67, 68, 18, 25, 28, 26, 26];
const MD_TIER_PWD = [111, 82, 90, 79, 88, 94, 18, 25];
function MD_deob(a) { return a.map(c => String.fromCharCode(c ^ MD_OB_KEY)).join(""); }

/* ---------- Constantes / état ---------- */
const REG_KEY = "mondiag_tiers_v1", PUB_KEY = "mondiag_pub_v1", REV_KEY = "mondiag_rev_local";
const HIST_KEY = "mondiag_history", BATCH_KEY = "mondiag_batch_state", MEM_KEY = "base";
const MD_BATCH_SIZE = 1500, MD_AMP_VERSION = 4;
let currentUser = null, isAdmin = false, isTier = false;
let currentDiagnostic = null, __MD_ANALYSIS = null;
let REG = { users: [], log: [] }, PUB = { rev: 0, ts: 0, note: "" };
let CH = null, tierWatchdog = null, _bootP = null, MEGA = null;
window.__MD_IS_ADMIN = false; window.MD_BATCH_SIZE = MD_BATCH_SIZE; window.MD_AMP_VERSION = MD_AMP_VERSION;

/* ---------- Utils ---------- */
function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])); }
function slug(s) { return String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, ""); }
function toast(m, ms) { const t = document.getElementById("toast"); if (t) { t.textContent = m; t.style.display = "block"; setTimeout(() => t.style.display = "none", ms || 3000); } }
window.MD_toast = toast;
function bcast(m) { try { if (CH) CH.postMessage(m); } catch (e) {} }
function regLog(a) { REG.log.unshift({ ts: Date.now(), a }); if (REG.log.length > 80) REG.log.length = 80; }

/* ============================================================
   CATALOGUE EMBARQUÉ (180 marques) — source de vérité garantie
   ============================================================ */
const MD_SEED_RAW = [
"peugeot|Peugeot|France|Stellantis|FR|208:2012:2026:Citadine;308:2013:2026:Compacte;3008:2016:2026:SUV;2008:2013:2026:SUV urbain;508:2018:2026:Berline;e-208:2019:2026:Citadine électrique",
"citroen|Citroën|France|Stellantis|FR|C3:2016:2026:Citadine;C4:2020:2026:Compacte;C5 Aircross:2018:2026:SUV;C3 Aircross:2017:2026:SUV urbain;ë-C4:2020:2026:Compacte électrique",
"renault|Renault|France|Renault|FR|Clio:2019:2026:Citadine;Captur:2019:2026:SUV urbain;Megane:2015:2022:Compacte;Austral:2022:2026:SUV;Zoe:2012:2024:Citadine électrique;Megane E-Tech:2022:2026:Compacte électrique",
"ds|DS Automobiles|France|Stellantis|FR|DS 3 Crossback:2018:2026:SUV urbain premium;DS 4:2021:2026:Compacte premium;DS 7:2022:2026:SUV premium",
"alpine|Alpine|France|Renault|FR|A110:2017:2026:Sportive;A290:2024:2027:Citadine électrique sportive",
"bugatti|Bugatti|France|VAG|FR|Chiron:2016:2024:Hypercar;Tourbillon:2024:2027:Hypercar hybride",
"pgo|PGO|France|Indépendant|FR|Cévennes:2010:2020:Roadster",
"secma|Secma|France|Indépendant|FR|F16:2006:2024:Roadster léger",
"venturi|Venturi|Monaco|Indépendant|FR|Fetish:2007:2015:Sportive électrique",
"ligier|Ligier|France|Indépendant|FR|JS50:2014:2026:Sans permis",
"aixam|Aixam|France|Indépendant|FR|City:2013:2026:Sans permis;e-City:2020:2026:Sans permis électrique",
"chatenet|Chatenet|France|Indépendant|FR|CH40:2015:2026:Sans permis",
"microcar|Microcar|France|Indépendant|FR|M.Go:2016:2026:Sans permis",
"bellier|Bellier|France|Indépendant|FR|Jade:2012:2024:Sans permis",
"gruau|Gruau|France|Indépendant|FR|Microbus:2015:2026:Utilitaire électrique",
"auverland|Auverland|France|Indépendant|FR|A3:2006:2018:Véhicule tactique",
"delage|Delage|France|Indépendant|FR|D12:2023:2027:Hypercar hybride",
"heuliez|Heuliez|France|Indépendant|FR|Friendly:2008:2013:Électrique",
"bollore|Bolloré|France|Indépendant|FR|Bluecar:2011:2020:Électrique;Bluebus:2016:2026:Bus électrique",
"hopium|Hopium|France|Indépendant|FR|Machina:2025:2027:Berline hydrogène",
"namx|NamX|France|Indépendant|FR|HUV:2025:2027:SUV hydrogène",
"volkswagen|Volkswagen|Allemagne|VAG|DE|Polo:2017:2026:Citadine;Golf:2019:2026:Compacte;Tiguan:2023:2026:SUV;T-Roc:2017:2026:SUV urbain;Taigo:2021:2026:SUV coupé;ID.3:2020:2026:Compacte électrique;ID.4:2021:2026:SUV électrique;Passat:2023:2026:Berline",
"audi|Audi|Allemagne|VAG|DE|A3:2020:2026:Compacte premium;A4:2024:2026:Berline premium;Q3:2018:2026:SUV compact premium;Q5:2024:2026:SUV premium;Q4 e-tron:2021:2026:SUV électrique;A6:2018:2026:Berline premium",
"bmw|BMW|Allemagne|BMW|DE|Série 1:2019:2026:Compacte premium;Série 3:2019:2026:Berline premium;X1:2022:2026:SUV urbain premium;X3:2024:2026:SUV compact premium;i4:2021:2026:Berline électrique;iX:2021:2026:SUV électrique;Série 5:2023:2026:Berline premium",
"mercedes|Mercedes-Benz|Allemagne|Mercedes|DE|Classe A:2018:2026:Compacte premium;Classe C:2021:2026:Berline premium;GLA:2020:2026:SUV urbain premium;GLC:2022:2026:SUV compact premium;EQA:2021:2026:SUV électrique;EQS:2021:2026:Berline électrique luxe;Classe E:2023:2026:Berline premium",
"porsche|Porsche|Allemagne|VAG|DE|911:2019:2026:Sportive;Taycan:2019:2026:Berline électrique sportive;Macan:2024:2026:SUV premium;Cayenne:2023:2026:SUV premium",
"opel|Opel|Allemagne|Stellantis|DE|Corsa:2019:2026:Citadine;Astra:2021:2026:Compacte;Mokka:2020:2026:SUV urbain;Grandland:2017:2026:SUV;Corsa-e:2019:2026:Citadine électrique",
"smart|Smart|Allemagne|Mercedes-Geely|DE|Fortwo:2014:2024:Micro-citadine;#1:2022:2026:SUV urbain électrique",
"maybach|Maybach|Allemagne|Mercedes|DE|S 580:2021:2026:Berline ultra-luxe;GLS 600:2020:2026:SUV ultra-luxe",
"alpina|Alpina|Allemagne|BMW|DE|B3:2020:2026:Berline sportive;XB7:2020:2026:SUV sportif",
"brabus|Brabus|Allemagne|Indépendant|DE|800:2021:2026:Préparation luxe",
"ruf|Ruf|Allemagne|Indépendant|DE|CTR:2017:2026:Supersportive",
"wiesmann|Wiesmann|Allemagne|Indépendant|DE|Project Thunderball:2023:2027:Roadster électrique",
"borgward|Borgward|Allemagne|Indépendant|DE|BX7:2016:2022:SUV",
"fiat|Fiat|Italie|Stellantis|IT|500:2015:2026:Citadine;Panda:2011:2026:Citadine;Tipo:2015:2026:Compacte;500e:2020:2026:Citadine électrique;600e:2023:2026:SUV urbain électrique",
"alfa_romeo|Alfa Romeo|Italie|Stellantis|IT|Giulia:2016:2026:Berline sportive;Stelvio:2017:2026:SUV sportif;Tonale:2022:2026:SUV compact;Junior:2024:2026:SUV urbain",
"lancia|Lancia|Italie|Stellantis|IT|Ypsilon:2011:2026:Citadine;Ypsilon EV:2024:2026:Citadine électrique",
"ferrari|Ferrari|Italie|Ferrari|IT|Roma:2020:2026:Grand tourisme;296 GTB:2022:2026:Supersportive hybride;Purosangue:2022:2026:SUV luxe",
"lamborghini|Lamborghini|Italie|VAG|IT|Huracán:2014:2024:Supersportive;Revuelto:2023:2027:Supersportive hybride;Urus:2018:2026:SUV supersport",
"maserati|Maserati|Italie|Stellantis|IT|Grecale:2022:2026:SUV premium;MC20:2021:2026:Supersportive;GranTurismo:2023:2026:Grand tourisme",
"abarth|Abarth|Italie|Stellantis|IT|595:2016:2023:Citadine sportive;500e:2023:2026:Citadine électrique sportive",
"iveco|Iveco|Italie|Indépendant|IT|Daily:2014:2026:Utilitaire",
"pagani|Pagani|Italie|Indépendant|IT|Huayra:2012:2024:Hypercar;Utopia:2023:2027:Hypercar",
"de_tomaso|De Tomaso|Italie|Indépendant|IT|P72:2023:2027:Supersportive",
"bertone|Bertone|Italie|Indépendant|IT|GB110:2024:2027:Supersportive",
"dr_motor|DR Motor|Italie|Indépendant|IT|DR 4.0:2017:2026:SUV urbain;DR 5.0:2019:2026:SUV",
"evo|EVO|Italie|Indépendant|IT|Evo3:2021:2026:Citadine;Evo6:2023:2026:SUV",
"jaguar|Jaguar|Royaume-Uni|Tata|UK|XE:2015:2024:Berline premium;F-Pace:2016:2024:SUV premium;I-Pace:2018:2024:SUV électrique",
"land_rover|Land Rover|Royaume-Uni|Tata|UK|Defender:2020:2026:Tout-terrain;Range Rover:2022:2026:SUV luxe;Range Rover Evoque:2019:2026:SUV urbain premium;Discovery Sport:2015:2026:SUV premium",
"mini|Mini|Royaume-Uni|BMW|UK|Mini 3 portes:2024:2026:Citadine premium;Countryman:2023:2026:SUV premium;Mini Electric:2024:2026:Citadine électrique",
"aston_martin|Aston Martin|Royaume-Uni|Indépendant|UK|Vantage:2018:2026:Sportive;DB12:2023:2026:Grand tourisme;DBX:2020:2026:SUV luxe",
"bentley|Bentley|Royaume-Uni|VAG|UK|Continental GT:2018:2026:Grand tourisme luxe;Bentayga:2020:2026:SUV luxe",
"rolls_royce|Rolls-Royce|Royaume-Uni|BMW|UK|Ghost:2020:2026:Berline ultra-luxe;Cullinan:2018:2026:SUV ultra-luxe;Spectre:2023:2026:Coupé électrique ultra-luxe",
"mclaren|McLaren|Royaume-Uni|Indépendant|UK|Artura:2022:2026:Supersportive hybride;750S:2023:2026:Supersportive",
"lotus|Lotus|Royaume-Uni|Geely|UK|Emira:2022:2026:Sportive;Eletre:2023:2026:SUV électrique",
"mg|MG|Royaume-Uni/Chine|SAIC|UK|MG4:2022:2026:Compacte électrique;ZS:2017:2026:SUV urbain;HS:2019:2026:SUV compact;MG3:2024:2026:Citadine",
"morgan|Morgan|Royaume-Uni|Indépendant|UK|Plus Four:2020:2026:Roadster",
"caterham|Caterham|Royaume-Uni|Indépendant|UK|Seven:2006:2026:Roadster léger",
"tvr|TVR|Royaume-Uni|Indépendant|UK|Griffith:2023:2027:Sportive",
"vauxhall|Vauxhall|Royaume-Uni|Stellantis|UK|Corsa:2019:2026:Citadine;Astra:2021:2026:Compacte;Mokka:2020:2026:SUV urbain",
"seat|SEAT|Espagne|VAG|ES|Ibiza:2017:2026:Citadine;Leon:2020:2026:Compacte;Arona:2017:2026:SUV urbain;Ateca:2016:2026:SUV",
"cupra|Cupra|Espagne|VAG|ES|Formentor:2020:2026:SUV coupé sportif;Born:2021:2026:Compacte électrique;Tavascan:2024:2026:SUV électrique",
"santana|Santana|Espagne|Indépendant|ES|Anibal:2006:2011:Tout-terrain",
"volvo|Volvo|Suède|Geely|SE|XC40:2017:2026:SUV urbain premium;XC60:2017:2026:SUV compact premium;XC90:2014:2026:SUV luxe;EX30:2023:2026:SUV urbain électrique;EX90:2024:2026:SUV électrique luxe",
"saab|Saab|Suède|Indépendant|SE|9-3:2007:2014:Berline",
"koenigsegg|Koenigsegg|Suède|Indépendant|SE|Jesko:2022:2026:Hypercar;Gemera:2024:2027:Mega GT",
"polestar|Polestar|Suède/Chine|Geely-Volvo|SE|Polestar 2:2020:2026:Berline électrique;Polestar 3:2024:2026:SUV électrique;Polestar 4:2024:2026:SUV coupé électrique",
"skoda|Škoda|Tchéquie|VAG|EST|Fabia:2021:2026:Citadine;Octavia:2020:2026:Compacte;Superb:2023:2026:Berline;Kodiaq:2024:2026:SUV 7 places;Enyaq:2021:2026:SUV électrique;Elroq:2024:2026:SUV électrique",
"tatra|Tatra|Tchéquie|Indépendant|EST|T815:2006:2026:Camion",
"dacia|Dacia|Roumanie|Renault|EST|Sandero:2020:2026:Citadine;Duster:2024:2026:SUV;Jogger:2022:2026:Break 7 places;Spring:2021:2026:Citadine électrique",
"aro|ARO|Roumanie|Indépendant|EST|24:2006:2008:Tout-terrain",
"oltcit|Oltcit|Roumanie|Indépendant|EST|Special:2006:2010:Citadine",
"lada|Lada|Russie|Avtovaz|EST|Vesta:2015:2026:Berline;Niva:2006:2026:Tout-terrain;Granta:2011:2026:Berline",
"gaz|GAZ|Russie|Indépendant|EST|Gazelle:2010:2026:Utilitaire",
"uaz|UAZ|Russie|Indépendant|EST|Patriot:2006:2026:Tout-terrain",
"moskvitch|Moskvitch|Russie|Indépendant|EST|3:2022:2026:Berline;6:2024:2026:SUV",
"aurus|Aurus|Russie|Indépendant|EST|Senat:2018:2026:Berline luxe",
"ravon|Ravon|Ouzbékistan|GM|EST|R2:2016:2022:Citadine;R4:2017:2022:Berline",
"uz_daewoo|Uz-Daewoo|Ouzbékistan|GM|EST|Matiz:2006:2015:Citadine;Nexia:2006:2016:Berline",
"toyota|Toyota|Japon|Toyota|JP|Yaris:2020:2026:Citadine;Corolla:2019:2026:Compacte;RAV4:2019:2026:SUV;C-HR:2023:2026:SUV coupé;Yaris Cross:2021:2026:SUV urbain;bZ4X:2022:2026:SUV électrique;Prius:2023:2026:Berline hybride",
"lexus|Lexus|Japon|Toyota|JP|UX:2018:2026:SUV urbain premium;NX:2021:2026:SUV premium;RX:2022:2026:SUV premium;RZ:2023:2026:SUV électrique",
"honda|Honda|Japon|Honda|JP|Jazz:2020:2026:Citadine;Civic:2022:2026:Compacte;HR-V:2022:2026:SUV urbain;CR-V:2023:2026:SUV;e:Ny1:2023:2026:SUV électrique",
"acura|Acura|Japon|Honda|JP|TLX:2020:2026:Berline premium;RDX:2019:2026:SUV premium;MDX:2022:2026:SUV luxe;ZDX:2024:2026:SUV électrique",
"nissan|Nissan|Japon|Renault-Nissan|JP|Micra:2017:2026:Citadine;Juke:2019:2026:SUV urbain;Qashqai:2021:2026:SUV;X-Trail:2022:2026:SUV 7 places;Leaf:2017:2026:Citadine électrique;Ariya:2022:2026:SUV électrique",
"infiniti|Infiniti|Japon|Renault-Nissan|JP|Q50:2014:2024:Berline premium;QX60:2022:2026:SUV luxe",
"mazda|Mazda|Japon|Mazda|JP|Mazda2:2019:2026:Citadine;Mazda3:2019:2026:Compacte;CX-30:2019:2026:SUV urbain;CX-5:2017:2026:SUV;CX-60:2022:2026:SUV premium;MX-5:2015:2026:Roadster",
"subaru|Subaru|Japon|Subaru|JP|Impreza:2017:2026:Compacte;Forester:2024:2026:SUV;Outback:2020:2026:Break;BRZ:2021:2026:Coupé sportif;Solterra:2022:2026:SUV électrique",
"suzuki|Suzuki|Japon|Suzuki|JP|Swift:2024:2026:Citadine;Vitara:2015:2026:SUV urbain;S-Cross:2021:2026:SUV;Jimny:2018:2026:Tout-terrain",
"mitsubishi|Mitsubishi|Japon|Renault-Nissan|JP|ASX:2023:2026:SUV urbain;Eclipse Cross:2017:2026:SUV coupé;Outlander:2021:2026:SUV",
"daihatsu|Daihatsu|Japon|Toyota|JP|Rocky:2019:2023:SUV urbain",
"isuzu|Isuzu|Japon|Indépendant|JP|D-Max:2020:2026:Pick-up;MU-X:2021:2026:SUV",
"mitsuoka|Mitsuoka|Japon|Indépendant|JP|Viewt:2006:2024:Citadine rétro",
"aspark|Aspark|Japon|Indépendant|JP|Owl:2020:2026:Hypercar électrique",
"hyundai|Hyundai|Corée du Sud|Hyundai-Kia|KR|i10:2019:2026:Citadine;i20:2020:2026:Citadine;i30:2017:2026:Compacte;Kona:2023:2026:SUV urbain;Tucson:2021:2026:SUV;Ioniq 5:2021:2026:SUV électrique;Ioniq 6:2022:2026:Berline électrique",
"kia|Kia|Corée du Sud|Hyundai-Kia|KR|Picanto:2024:2026:Citadine;Ceed:2018:2026:Compacte;Sportage:2022:2026:SUV;Sorento:2020:2026:SUV 7 places;EV6:2021:2026:SUV électrique;EV9:2023:2026:SUV électrique 7 places;Niro:2022:2026:SUV urbain",
"genesis|Genesis|Corée du Sud|Hyundai-Kia|KR|G70:2017:2026:Berline premium;G80:2020:2026:Berline premium;GV60:2022:2026:SUV électrique;GV70:2020:2026:SUV premium",
"kgm|KGM (SsangYong)|Corée du Sud|Indépendant|KR|Korando:2019:2026:SUV;Torres:2022:2026:SUV;Torres EVX:2023:2026:SUV électrique",
"renault_korea|Renault Korea|Corée du Sud|Renault|KR|Arkana:2020:2026:SUV coupé;Grand Koleos:2024:2026:SUV",
"daewoo|Daewoo|Corée du Sud|GM|KR|Matiz:2006:2011:Citadine;Lacetti:2006:2013:Compacte",
"byd|BYD|Chine|BYD|CN|Dolphin:2022:2026:Citadine électrique;Atto 3:2022:2026:SUV électrique;Seal:2023:2026:Berline électrique;Seal U:2023:2026:SUV électrique;Han:2021:2026:Berline électrique luxe;Tang:2021:2026:SUV électrique 7 places",
"nio|NIO|Chine|NIO|CN|ET5:2022:2026:Berline électrique;ET7:2022:2026:Berline électrique luxe;EL6:2023:2026:SUV électrique;ES8:2023:2026:SUV électrique luxe",
"xpeng|XPeng|Chine|XPeng|CN|P7:2020:2026:Berline électrique;G6:2023:2026:SUV électrique;G9:2022:2026:SUV électrique luxe;X9:2023:2026:Monospace électrique",
"li_auto|Li Auto|Chine|Li Auto|CN|L7:2023:2026:SUV;L8:2022:2026:SUV;L9:2022:2026:SUV luxe;MEGA:2024:2026:Monospace électrique",
"geely|Geely|Chine|Geely|CN|Atlas:2022:2026:SUV;Coolray:2019:2026:SUV urbain;Emgrand:2022:2026:Berline",
"lynk_co|Lynk & Co|Chine|Geely|CN|01:2017:2026:SUV compact;03:2018:2026:Berline;08:2023:2026:SUV",
"zeekr|Zeekr|Chine|Geely|CN|001:2021:2026:Break électrique;007:2024:2026:Berline électrique;009:2022:2026:Monospace électrique;X:2023:2026:SUV urbain électrique",
"chery|Chery|Chine|Chery|CN|Tiggo 4:2019:2026:SUV urbain;Tiggo 7:2020:2026:SUV;Tiggo 8:2020:2026:SUV 7 places",
"jetour|Jetour|Chine|Chery|CN|Dashing:2022:2026:SUV;T2:2023:2026:Tout-terrain",
"exeed|Exeed|Chine|Chery|CN|RX:2023:2026:SUV premium;VX:2023:2026:SUV luxe",
"omoda|Omoda|Chine|Chery|CN|5:2022:2026:SUV;9:2024:2026:SUV électrique;E5:2024:2026:SUV électrique",
"great_wall|Great Wall|Chine|GWM|CN|Poer:2020:2026:Pick-up",
"haval|Haval|Chine|GWM|CN|H6:2020:2026:SUV;Jolion:2021:2026:SUV urbain;Dargo:2022:2026:Tout-terrain",
"wey|Wey|Chine|GWM|CN|Coffee 01:2022:2026:SUV premium;Lanshan:2023:2026:SUV 7 places",
"tank|Tank|Chine|GWM|CN|300:2020:2026:Tout-terrain;500:2022:2026:Tout-terrain luxe",
"ora|Ora|Chine|GWM|CN|03:2022:2026:Citadine électrique;07:2023:2026:Berline électrique",
"saic|SAIC|Chine|SAIC|CN|iMAX8:2021:2026:Monospace;R7:2022:2026:SUV électrique",
"roewe|Roewe|Chine|SAIC|CN|i5:2018:2026:Berline;RX5:2016:2026:SUV",
"maxus|Maxus|Chine|SAIC|CN|Mifa 9:2022:2026:Monospace électrique;T90:2021:2026:Pick-up",
"faw|FAW|Chine|FAW|CN|Bestune T90:2023:2026:SUV;Bestune T77:2019:2026:SUV",
"hongqi|Hongqi|Chine|FAW|CN|E-HS9:2021:2026:SUV luxe;H9:2020:2026:Berline luxe;EH7:2024:2026:Berline électrique",
"dongfeng|Dongfeng|Chine|Dongfeng|CN|Aeolus Yixuan:2019:2026:Berline;M-Hero 1:2023:2026:Tout-terrain électrique",
"voyah|Voyah|Chine|Dongfeng|CN|Free:2021:2026:SUV;Dream:2022:2026:Monospace luxe;Courage:2024:2026:SUV électrique",
"gac|GAC|Chine|GAC|CN|Aion S:2019:2026:Berline électrique;Aion Y:2021:2026:SUV électrique;Trumpchi GS8:2021:2026:SUV",
"aion|Aion|Chine|GAC|CN|S Plus:2021:2026:Berline électrique;V Plus:2021:2026:SUV électrique;Hyper GT:2023:2026:Berline électrique sportive",
"jac|JAC|Chine|JAC|CN|Sehol E10X:2021:2026:Citadine électrique;Refine M4:2017:2026:Monospace",
"neta|Neta|Chine|Hozon|CN|V:2020:2026:SUV urbain électrique;S:2022:2026:Berline électrique",
"leapmotor|Leapmotor|Chine|Leapmotor|CN|C10:2024:2026:SUV électrique;C11:2021:2026:SUV électrique;T03:2021:2026:Citadine électrique",
"avatr|Avatr|Chine|Changan-CATL|CN|11:2022:2026:SUV électrique;12:2023:2026:Berline électrique;07:2024:2026:SUV électrique",
"xiaomi|Xiaomi|Chine|Xiaomi|CN|SU7:2024:2027:Berline électrique;YU7:2025:2027:SUV électrique",
"vinfast|VinFast|Vietnam|Vingroup|ASIA|VF 5:2023:2026:SUV urbain électrique;VF 6:2024:2026:SUV électrique;VF 8:2022:2026:SUV électrique;VF 9:2024:2026:SUV électrique 7 places",
"proton|Proton|Malaisie|Geely|ASIA|Saga:2019:2026:Citadine;X50:2020:2026:SUV urbain;X70:2019:2026:SUV",
"perodua|Perodua|Malaisie|Daihatsu|ASIA|Myvi:2017:2026:Citadine;Bezza:2016:2026:Berline;Ativa:2021:2026:SUV urbain",
"tata|Tata|Inde|Tata|ASIA|Nexon:2024:2026:SUV urbain;Harrier:2023:2026:SUV;Safari:2021:2026:SUV 7 places;Curvv:2024:2026:SUV coupé",
"mahindra|Mahindra|Inde|Mahindra|ASIA|XUV700:2021:2026:SUV;Thar:2020:2026:Tout-terrain;BE 6:2025:2027:SUV électrique",
"maruti|Maruti Suzuki|Inde|Suzuki|ASIA|Swift:2024:2026:Citadine;Baleno:2022:2026:Citadine premium;Brezza:2022:2026:SUV urbain;Grand Vitara:2022:2026:SUV",
"ashok|Ashok Leyland|Inde|Hinduja|ASIA|Dost:2011:2026:Utilitaire",
"ikco|Iran Khodro|Iran|Indépendant|ASIA|Samand:2006:2020:Berline;Dena:2015:2026:Berline",
"saipa|Saipa|Iran|Indépendant|ASIA|Quick:2017:2026:Citadine;Shahin:2021:2026:Berline",
"togg|Togg|Turquie|Indépendant|ASIA|T10X:2023:2026:SUV électrique;T10F:2025:2027:Berline électrique",
"karsan|Karsan|Turquie|Indépendant|ASIA|Jest Electric:2019:2026:Utilitaire électrique",
"anadol|Anadol|Turquie|Indépendant|ASIA|A1:2006:2008:Berline",
"ford|Ford|États-Unis|Ford|AM|Fiesta:2017:2023:Citadine;Focus:2018:2025:Compacte;Puma:2019:2026:SUV urbain;Kuga:2019:2026:SUV;Mustang:2023:2026:Sportive;Mustang Mach-E:2021:2026:SUV électrique;Ranger:2022:2026:Pick-up",
"chevrolet|Chevrolet|États-Unis|GM|AM|Cruze:2009:2019:Compacte;Camaro:2016:2024:Sportive;Corvette:2020:2026:Supersportive;Equinox:2024:2026:SUV;Bolt EV:2017:2023:Citadine électrique;Equinox EV:2024:2026:SUV électrique",
"gmc|GMC|États-Unis|GM|AM|Terrain:2025:2026:SUV;Yukon:2021:2026:SUV luxe;Sierra:2022:2026:Pick-up;Hummer EV:2022:2026:Pick-up électrique",
"cadillac|Cadillac|États-Unis|GM|AM|CT5:2020:2026:Berline premium;XT5:2024:2026:SUV premium;Escalade:2021:2026:SUV luxe;Lyriq:2022:2026:SUV électrique",
"buick|Buick|États-Unis|GM|AM|Encore:2024:2026:SUV;Envision:2021:2026:SUV premium;Enclave:2025:2026:SUV luxe",
"lincoln|Lincoln|États-Unis|Ford|AM|Corsair:2019:2026:SUV premium;Aviator:2019:2026:SUV luxe;Navigator:2017:2026:SUV luxe",
"chrysler|Chrysler|États-Unis|Stellantis|AM|Pacifica:2016:2026:Monospace;300:2011:2023:Berline",
"dodge|Dodge|États-Unis|Stellantis|AM|Challenger:2008:2023:Sportive;Charger:2024:2026:Berline sportive électrique;Durango:2024:2026:SUV;Hornet:2023:2026:SUV urbain",
"jeep|Jeep|États-Unis|Stellantis|AM|Renegade:2014:2026:SUV urbain;Compass:2017:2026:SUV;Grand Cherokee:2021:2026:SUV premium;Wrangler:2017:2026:Tout-terrain;Avenger:2022:2026:SUV urbain",
"ram|RAM|États-Unis|Stellantis|AM|1500:2019:2026:Pick-up;ProMaster:2013:2026:Utilitaire",
"tesla|Tesla|États-Unis|Tesla|AM|Model 3:2017:2026:Berline électrique;Model Y:2020:2026:SUV électrique;Model S:2012:2026:Berline électrique luxe;Model X:2015:2026:SUV électrique luxe;Cybertruck:2023:2026:Pick-up électrique",
"rivian|Rivian|États-Unis|Rivian|AM|R1T:2021:2026:Pick-up électrique;R1S:2022:2026:SUV électrique;R2:2026:2027:SUV électrique",
"lucid|Lucid|États-Unis|Lucid|AM|Air:2021:2026:Berline électrique luxe;Gravity:2024:2026:SUV électrique luxe",
"fisker|Fisker|États-Unis|Indépendant|AM|Ocean:2023:2024:SUV électrique",
"karma|Karma|États-Unis|Indépendant|AM|GS-6:2020:2024:Berline hybride;Revero:2016:2024:Berline hybride",
"canoo|Canoo|États-Unis|Indépendant|AM|Lifestyle Vehicle:2023:2025:Monospace électrique",
"holden|Holden|Australie|GM|AUS|Commodore:2018:2020:Berline;Colorado:2012:2020:Pick-up",
"fpv|FPV|Australie|Ford|AUS|GT:2008:2014:Sportive",
"bolwell|Bolwell|Australie|Indépendant|AUS|Nagari:2009:2018:Sportive",
"troller|Troller|Brésil|Ford|AMSUD|T4:2009:2021:Tout-terrain",
"caoa|Caoa Chery|Brésil|Chery|AMSUD|Tiggo 8:2020:2026:SUV 7 places;Tiggo 7:2019:2026:SUV",
"agrale|Agrale|Brésil|Indépendant|AMSUD|Marruá:2006:2020:Tout-terrain",
"tac|TAC|Brésil|Indépendant|AMSUD|Stark:2009:2016:Tout-terrain",
"laraki|Laraki|Maroc|Indépendant|AF|Epitome:2013:2017:Supersportive",
"wallys|Wallys|Tunisie|Indépendant|AF|Iris:2016:2026:Tout-terrain léger",
"rimac|Rimac|Croatie|Indépendant|NICHE|Nevera:2021:2026:Hypercar électrique",
"pininfarina|Pininfarina|Italie|Mahindra|NICHE|Battista:2022:2026:Hypercar électrique",
"gordon_murray|Gordon Murray|Royaume-Uni|Indépendant|NICHE|T.50:2022:2026:Hypercar;T.33:2024:2027:Supersportive",
"czinger|Czinger|États-Unis|Indépendant|NICHE|21C:2023:2026:Hypercar hybride",
"ssc|SSC|États-Unis|Indépendant|NICHE|Tuatara:2020:2026:Hypercar",
"hennessey|Hennessey|États-Unis|Indépendant|NICHE|Venom F5:2022:2026:Hypercar",
"rezvani|Rezvani|États-Unis|Indépendant|NICHE|Beast:2015:2024:Roadster;Tank:2020:2026:Tout-terrain",
"panoz|Panoz|États-Unis|Indépendant|NICHE|Avezzano:2017:2024:Sportive",
"saleen|Saleen|États-Unis|Indépendant|NICHE|S1:2018:2024:Sportive",
"shelby|Shelby|États-Unis|Indépendant|NICHE|GT500:2007:2014:Sportive;Super Snake:2015:2026:Sportive",
"vector|Vector|États-Unis|Indépendant|NICHE|W8:2006:2009:Supersportive",
"mosler|Mosler|États-Unis|Indépendant|NICHE|MT900:2006:2013:Supersportive",
"drako|Drako|États-Unis|Indépendant|NICHE|GTE:2021:2025:Berline électrique",
"bollinger|Bollinger|États-Unis|Indépendant|NICHE|B1:2023:2026:SUV électrique;B2:2023:2026:Pick-up électrique"
];
function MD_parseSeed(raw) {
  return raw.map(line => {
    const p = line.split("|"), models = {};
    (p[5] || "").split(";").forEach(c => { if (!c) return; const q = c.split(":"); models[q[0]] = { years: [parseInt(q[1], 10), parseInt(q[2], 10)], segment: q[3], phase: 1 }; });
    return { id: p[0], name: p[1], country: p[2], group: p[3], region: p[4], models };
  });
}
function MD_getCatalog() {
  const ext = window.MD_CATALOG180;
  if (Array.isArray(ext) && ext.length >= 100) return ext;
  return MD_parseSeed(MD_SEED_RAW);
}

/* ---------- Familles / pannes / TSB / entretien embarqués ---------- */
const MD_FAMS = {
  PureTech: [["1.2 PureTech 82", "EB2", 1199, 82, 118, "Essence"], ["1.2 PureTech 110", "EB2ADTD", 1199, 110, 205, "Essence"], ["1.2 PureTech 130", "EB2ADTX", 1199, 130, 230, "Essence"]],
  BlueHDi: [["1.5 BlueHDi 100", "DV5RC", 1499, 100, 250, "Diesel"], ["1.5 BlueHDi 130", "DV5RUC", 1499, 130, 300, "Diesel"], ["2.0 BlueHDi 180", "DW10FC", 1997, 180, 400, "Diesel"]],
  TSI: [["1.0 TSI 95", "CHZD", 999, 95, 175, "Essence"], ["1.0 TSI 110", "CHZD", 999, 110, 200, "Essence"], ["1.5 TSI 130", "DPCA", 1498, 130, 200, "Essence"], ["1.5 TSI 150", "DPCA", 1498, 150, 250, "Essence"]],
  TDI: [["1.6 TDI 95", "DSRB", 1598, 95, 250, "Diesel"], ["2.0 TDI 150", "DSRA", 1968, 150, 340, "Diesel"], ["2.0 TDI 190", "DSRB", 1968, 190, 400, "Diesel"]],
  TCe: [["1.0 TCe 100", "H4D", 999, 100, 160, "Essence"], ["1.3 TCe 140", "H5H", 1332, 140, 260, "Essence"]],
  dCi: [["1.5 Blue dCi 85", "K9K", 1461, 85, 220, "Diesel"], ["1.5 Blue dCi 115", "K9K", 1461, 115, 270, "Diesel"]],
  EcoBoost: [["1.0 EcoBoost 100", "SFJE", 999, 100, 170, "Essence"], ["1.0 EcoBoost 125", "SFJE", 999, 125, 170, "Essence"], ["1.0 EcoBoost 155", "SFJE", 999, 155, 190, "Essence"]],
  B48: [["2.0 B48 184", "B48", 1998, 184, 300, "Essence"], ["2.0 B48 258", "B48", 1998, 258, 400, "Essence"]],
  B47: [["2.0 B47 150", "B47", 1995, 150, 350, "Diesel"], ["2.0 B47 190", "B47", 1995, 190, 400, "Diesel"]],
  M254: [["2.0 M254 204", "M254", 1999, 204, 300, "Essence"]],
  OM654: [["2.0 OM654 150", "OM654", 1950, 150, 320, "Diesel"], ["2.0 OM654 190", "OM654", 1950, 190, 400, "Diesel"]],
  Hybrid_Toyota: [["1.5 Hybrid 116", "2NR-FXE", 1490, 116, 120, "Hybride"], ["1.8 Hybrid 140", "2ZR-FXE", 1798, 140, 185, "Hybride"], ["2.0 Hybrid 184", "M20A-FXS", 1987, 184, 190, "Hybride"]],
  EV: [["Électrique 136 ch", "EV136", 0, 136, 260, "Électrique"], ["Électrique 156 ch", "EV156", 0, 156, 270, "Électrique"], ["Électrique 204 ch", "EV204", 0, 204, 310, "Électrique"], ["Électrique 286 ch", "EV286", 0, 286, 545, "Électrique"]]
};
const MD_BRAND_FAMS = {
  peugeot: ["PureTech", "BlueHDi", "EV"], citroen: ["PureTech", "BlueHDi", "EV"], ds: ["PureTech", "BlueHDi", "EV"],
  opel: ["PureTech", "BlueHDi", "EV"], vauxhall: ["PureTech", "BlueHDi", "EV"], fiat: ["PureTech", "EV"], lancia: ["PureTech", "EV"],
  alfa_romeo: ["TSI", "EV"], abarth: ["PureTech", "EV"], jeep: ["PureTech", "TDI", "EV"],
  volkswagen: ["TSI", "TDI", "EV"], audi: ["TSI", "TDI", "EV"], seat: ["TSI", "TDI"], cupra: ["TSI", "EV"], skoda: ["TSI", "TDI", "EV"],
  renault: ["TCe", "dCi", "EV"], dacia: ["TCe", "dCi", "EV"], renault_korea: ["TCe", "EV"],
  ford: ["EcoBoost", "TDI", "EV"], bmw: ["B48", "B47", "EV"], mini: ["B48", "EV"], alpina: ["B48", "B47"],
  mercedes: ["M254", "OM654", "EV"], maybach: ["M254", "EV"], smart: ["EV"],
  toyota: ["Hybrid_Toyota", "EV"], lexus: ["Hybrid_Toyota", "EV"],
  byd: ["EV"], nio: ["EV"], xpeng: ["EV"], zeekr: ["EV"], ora: ["EV"], aion: ["EV"], leapmotor: ["EV"], avatr: ["EV"], xiaomi: ["EV"],
  tesla: ["EV"], rivian: ["EV"], lucid: ["EV"], polestar: ["EV"], vinfast: ["EV"], togg: ["EV"], mg: ["EV"],
  hyundai: ["TSI", "TDI", "EV"], kia: ["TSI", "TDI", "EV"], genesis: ["TSI", "EV"]
};
const MD_FAULTS = [
  { id: "F-M01", domain: "moteur", name: "Courroie de distribution immergée dans l'huile", severity: "CRITIQUE", freq: "Très fréquent", symptoms: ["Voyant pression huile", "Claquement moteur", "Perte puissance", "Fumée bleue", "Codes P0016/P0522"], causes: ["Désintégration courroie dans huile", "Crépine colmatée", "Huile non conforme"], fix: ["Remplacement URGENT kit distribution", "Nettoyage circuit huile", "Pompe à huile neuve", "Huile 0W30 C2 obligatoire"], cost: [800, 4000], fam: ["PureTech", "EcoBoost", "TSI"], fuel: ["Essence"], dtc: ["P0016", "P0520", "P0522"] },
  { id: "F-M02", domain: "moteur", name: "Bougies d'allumage défectueuses (TSB Stellantis 21.07.2026)", severity: "Élevée", freq: "Fréquent", symptoms: ["Voyant moteur", "Ratés allumage", "À-coups", "Codes P0300-P0304"], causes: ["Écartement électrode incorrect usine"], fix: ["Remplacement GRATUIT 4 bougies (TSB)", "Bougies NGK/Bosch spécifiques"], cost: [0, 200], fam: ["PureTech"], fuel: ["Essence"], dtc: ["P0300", "P0301", "P0302", "P0303", "P0304"] },
  { id: "F-M03", domain: "moteur", name: "Turbo géométrie variable grippé", severity: "Élevée", freq: "Fréquent", symptoms: ["Perte puissance", "Mode dégradé", "Sifflement", "Codes P0299/P2563"], causes: ["Encrassement géométrie", "Actionneur HS", "Fuite dépression"], fix: ["Nettoyage géométrie", "Remplacement turbo", "Contrôle dépression"], cost: [500, 1800], fam: ["BlueHDi", "TDI", "dCi", "EcoBoost"], fuel: ["Diesel", "Essence"], dtc: ["P0299", "P2563", "P2262"] },
  { id: "F-M04", domain: "moteur", name: "Consommation huile excessive (segments)", severity: "Élevée", freq: "Fréquent", symptoms: ["Baisse niveau huile", "Fumée bleue", "Voyant huile"], causes: ["Segments usés", "Joints queues soupape"], fix: ["Test compression", "Remplacement segments", "Réfection moteur"], cost: [1500, 5000], fam: ["TSI", "M254", "B48"], fuel: ["Essence"], dtc: [] },
  { id: "F-M05", domain: "moteur", name: "Chaîne de distribution allongée", severity: "CRITIQUE", freq: "Moyen", symptoms: ["Bruit chaîne à froid", "Code P0016", "Ratés", "Calage"], causes: ["Allongement chaîne", "Tendeur HS", "Guides usés"], fix: ["Remplacement kit chaîne complet", "Tendeur + guides neufs"], cost: [1200, 3500], fam: ["TSI", "B48", "M254"], fuel: ["Essence", "Diesel"], dtc: ["P0016", "P0017"] },
  { id: "F-M06", domain: "moteur", name: "Joint de culasse défaillant", severity: "CRITIQUE", freq: "Moyen", symptoms: ["Surchauffe", "LDR qui baisse", "Fumée blanche", "Mayonnaise huile"], causes: ["Surchauffe répétée", "Vieillissement joint"], fix: ["Remplacement joint culasse", "Rectification culasse", "Contrôle planéité"], cost: [1200, 3000], fam: ["*"], fuel: ["Essence", "Diesel"], dtc: ["P0217"] },
  { id: "F-E01", domain: "emission", name: "Système AdBlue défaillant", severity: "Élevée", freq: "Très fréquent", symptoms: ["Voyant AdBlue", "Compte à rebours démarrage", "Codes P2458/P249C"], causes: ["Pompe AdBlue cristallisée", "Injecteur urée bouché", "Capteur NOx HS"], fix: ["Remplacement pompe AdBlue", "Injecteur urée neuf", "Capteur NOx neuf", "Réinitialisation système"], cost: [400, 1500], fam: ["BlueHDi", "TDI", "dCi", "OM654", "B47"], fuel: ["Diesel"], dtc: ["P2458", "P249C", "P20EE"] },
  { id: "F-E02", domain: "emission", name: "FAP/DPF colmaté", severity: "Élevée", freq: "Fréquent", symptoms: ["Voyant FAP", "Mode dégradé", "Régénération impossible", "Code P2463"], causes: ["Conduite urbaine", "Capteur pression HS", "Encrassement suies"], fix: ["Régénération forcée", "Nettoyage FAP", "Remplacement FAP", "Capteur pression neuf"], cost: [200, 2500], fam: ["BlueHDi", "TDI", "dCi", "OM654", "B47"], fuel: ["Diesel"], dtc: ["P2463", "P2002", "P244B"] },
  { id: "F-E03", domain: "emission", name: "Vanne EGR encrassée", severity: "Moyenne", freq: "Fréquent", symptoms: ["Ralenti instable", "Fumée noire", "Code P0401"], causes: ["Encrassement suies", "Actionneur HS"], fix: ["Nettoyage vanne EGR", "Remplacement vanne"], cost: [200, 700], fam: ["BlueHDi", "TDI", "dCi", "OM654"], fuel: ["Diesel"], dtc: ["P0401", "P0402"] },
  { id: "F-E04", domain: "emission", name: "Sonde lambda défaillante", severity: "Moyenne", freq: "Fréquent", symptoms: ["Surconsommation", "Voyant moteur", "Codes P0130-P0167"], causes: ["Sonde vieillissante", "Faisceau endommagé"], fix: ["Test valeurs temps réel", "Remplacement sonde"], cost: [150, 400], fam: ["*"], fuel: ["Essence", "Hybride"], dtc: ["P0130", "P0135", "P0171"] },
  { id: "F-E05", domain: "emission", name: "Catalyseur colmaté / détruit", severity: "Élevée", freq: "Moyen", symptoms: ["Perte puissance", "Code P0420", "Odeur soufre", "Échec CT"], causes: ["Imbrûlés répétés", "Vieillissement"], fix: ["Remplacement catalyseur", "Correction cause amont"], cost: [500, 2000], fam: ["*"], fuel: ["Essence", "Hybride"], dtc: ["P0420", "P0430"] },
  { id: "F-T01", domain: "transmission", name: "Boîte EAT6/EAT8 à-coups et mécatronique", severity: "Moyenne", freq: "Fréquent", symptoms: ["À-coups à froid", "Vibrations", "Code P1735"], causes: ["Huile boîte usée", "Mécatronique HS", "Logiciel TCM obsolète"], fix: ["Mise à jour TCM", "Vidange boîte ATF AW-1", "Remplacement mécatronique"], cost: [200, 4000], fam: ["*"], fuel: ["*"], dtc: ["P1735", "P0700"] },
  { id: "F-T02", domain: "transmission", name: "Boîte DSG7 (DQ200) mécatronique", severity: "Élevée", freq: "Très fréquent", symptoms: ["À-coups", "Perte rapport", "Mode dégradé", "Code P1735"], causes: ["Mécatronique DQ200 HS"], fix: ["Remplacement mécatronique", "Vidange boîte DSG"], cost: [1500, 3500], fam: ["TSI", "TDI"], fuel: ["*"], dtc: ["P1735"] },
  { id: "F-T03", domain: "transmission", name: "Boîte Powershift mécatronique (RAPPEL Ford)", severity: "CRITIQUE", freq: "Rappel", symptoms: ["À-coups", "Perte de mouvement", "Immobilisation"], causes: ["Mécatronique Powershift HS"], fix: ["REMPLACEMENT GRATUIT mécatronique (rappel)"], cost: [0, 0], fam: ["EcoBoost", "TDI"], fuel: ["*"], dtc: ["P1735"] },
  { id: "F-T04", domain: "transmission", name: "Boîte EDC (Renault) mécatronique", severity: "Élevée", freq: "Fréquent", symptoms: ["À-coups", "Perte rapport", "Voyant boîte"], causes: ["Mécatronique EDC HS", "Embrayage double usé"], fix: ["Remplacement mécatronique", "Embrayage double neuf"], cost: [1000, 3000], fam: ["TCe", "dCi"], fuel: ["*"], dtc: ["P1735"] },
  { id: "F-T05", domain: "transmission", name: "Boîte ZF8 à-coups / huile usée", severity: "Moyenne", freq: "Moyen", symptoms: ["À-coups à froid", "Passages brutaux"], causes: ["Huile ZF8 usée", "Logiciel TCM"], fix: ["Vidange boîte ZF8 (LifeGuard 8)", "Mise à jour TCM"], cost: [300, 900], fam: ["B48", "B47", "M254", "OM654"], fuel: ["*"], dtc: [] },
  { id: "F-EL01", domain: "electrique", name: "Chargeur embarqué (OBC) défaillant", severity: "Élevée", freq: "Moyen", symptoms: ["Charge AC impossible", "Voyant charge", "Charge très lente"], causes: ["OBC HS", "Fusible OBC", "Prise Type2 usée"], fix: ["Remplacement OBC", "Contrôle prise/câble", "Test sur autre borne"], cost: [500, 2500], fam: ["EV"], fuel: ["Électrique", "Hybride"], dtc: [] },
  { id: "F-EL02", domain: "electrique", name: "Batterie 12V auxiliaire HS", severity: "Moyenne", freq: "Très fréquent", symptoms: ["Véhicule ne démarre pas", "Multiples voyants", "Électronique instable"], causes: ["Batterie 12V usée (3-5 ans)", "DC-DC HS"], fix: ["Remplacement batterie 12V", "Test DC-DC converter"], cost: [150, 600], fam: ["EV", "Hybrid_Toyota"], fuel: ["Électrique", "Hybride"], dtc: [] },
  { id: "F-EL03", domain: "electrique", name: "Défaut DC-DC converter", severity: "Élevée", freq: "Moyen", symptoms: ["Batterie 12V ne charge pas", "Panne électronique"], causes: ["DC-DC HS"], fix: ["Remplacement DC-DC"], cost: [500, 2000], fam: ["EV"], fuel: ["Électrique"], dtc: [] },
  { id: "F-B01", domain: "batterie", name: "Défaut batterie haute tension / cellules", severity: "CRITIQUE", freq: "Moyen", symptoms: ["Perte autonomie", "Voyant batterie", "Charge impossible", "Codes P0A08/P0A1F"], causes: ["Cellules déséquilibrées", "BMS HS", "Refroidissement batterie HS", "Contacteurs HS"], fix: ["Diagnostic HV constructeur", "Équilibrage cellules", "Remplacement module/batterie", "Mise à jour BMS"], cost: [2000, 30000], fam: ["EV", "Hybrid_Toyota"], fuel: ["Électrique", "Hybride"], dtc: ["P0A08", "P0A09", "P0A0F", "P0A1F"] },
  { id: "F-B02", domain: "batterie", name: "Risque incendie batterie LG (RAPPEL Bolt)", severity: "CRITIQUE", freq: "Rappel", symptoms: ["Odeur brûlé", "Fumée", "Voyant batterie"], causes: ["Cellules LG Chem défectueuses"], fix: ["REMPLACEMENT GRATUIT batterie (rappel)", "Ne pas charger à 100%", "Stationner extérieur"], cost: [0, 0], fam: ["EV"], fuel: ["Électrique"], dtc: [] },
  { id: "F-B03", domain: "batterie", name: "Système thermique batterie défaillant", severity: "Élevée", freq: "Moyen", symptoms: ["Charge lente", "Perte puissance par chaud/froid", "Voyant température"], causes: ["Pompe LDR HS", "Radiateur batterie", "Capteur température"], fix: ["Remplacement pompe", "Contrôle circuit thermique"], cost: [400, 2000], fam: ["EV", "Hybrid_Toyota"], fuel: ["Électrique", "Hybride"], dtc: [] }
];
const MD_TSBS = [
  { id: "TSB-001", ref: "PSA-STELLANTIS-2020-012", type: "Rappel", brands: ["peugeot", "citroen", "ds", "opel", "vauxhall"], families: ["PureTech"], issue: "Courroie distribution dans huile", severity: "CRITIQUE", date: "2020-06-15", action: "Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire." },
  { id: "TSB-002", ref: "STELLANTIS-TSB-2026-07-21-001", type: "TSB", brands: ["peugeot", "citroen", "ds", "opel", "fiat", "alfa_romeo", "jeep", "abarth", "lancia"], families: ["PureTech"], issue: "Bougies défectueuses", severity: "Élevée", date: "2026-07-21", action: "Remplacement GRATUIT 4 bougies NGK/Bosch." },
  { id: "TSB-003", ref: "FORD-SSM-2020-001", type: "Rappel", brands: ["ford"], families: ["EcoBoost"], issue: "Courroie wet belt dans huile", severity: "CRITIQUE", date: "2020-03-10", action: "Remplacement courroie. Huile Ford WSS-M2C948-B." },
  { id: "TSB-004", ref: "BMW-2019-012", type: "Rappel", brands: ["bmw", "mini"], families: ["B47"], issue: "Refroidisseur EGR fissuré - risque incendie", severity: "CRITIQUE", date: "2019-08-15", action: "REMPLACEMENT GRATUIT refroidisseur EGR." },
  { id: "TSB-005", ref: "VW-2020-015", type: "Rappel", brands: ["volkswagen", "audi", "seat", "skoda", "cupra"], families: ["TSI"], issue: "Courroie distribution dans huile (1.0 TSI)", severity: "CRITIQUE", date: "2020-09-15", action: "Remplacement préventif kit distribution." },
  { id: "TSB-006", ref: "FORD-SSM-2018-041", type: "Rappel", brands: ["ford"], families: ["EcoBoost", "TDI"], issue: "Boîte Powershift mécatronique", severity: "CRITIQUE", date: "2018-06-10", action: "REMPLACEMENT GRATUIT mécatronique." },
  { id: "TSB-007", ref: "CH-2021-015", type: "Rappel", brands: ["chevrolet"], families: ["EV"], issue: "Risque incendie batterie LG", severity: "CRITIQUE", date: "2021-08-20", action: "REMPLACEMENT GRATUIT batterie." },
  { id: "TSB-008", ref: "TY-2023-022", type: "Rappel", brands: ["toyota"], families: ["EV"], issue: "Boulons roues - risque perte de roue", severity: "CRITIQUE", date: "2023-06-15", action: "Remplacement moyeux. Ne pas conduire avant intervention." },
  { id: "TSB-009", ref: "TS-2021-003", type: "Rappel", brands: ["tesla"], families: ["EV"], issue: "Bras suspension avant + écran MCU", severity: "Moyenne", date: "2021-11-15", action: "Remplacement bras suspension / échange MCU." },
  { id: "TSB-010", ref: "RN-2021-008", type: "Rappel", brands: ["renault", "dacia"], families: ["TCe"], issue: "Courroie distribution dans huile", severity: "CRITIQUE", date: "2021-04-20", action: "Contrôle et remplacement préventif." },
  { id: "TSB-011", ref: "HK-2022-014", type: "Rappel", brands: ["hyundai", "kia", "genesis"], families: ["EV"], issue: "ICCU / charge 800V défaillante", severity: "Élevée", date: "2022-09-10", action: "Remplacement ICCU + mise à jour BMS." },
  { id: "TSB-012", ref: "MB-2021-022", type: "TSB", brands: ["mercedes", "maybach", "smart"], families: ["OM654"], issue: "Système AdBlue / capteur NOx", severity: "Élevée", date: "2021-05-18", action: "Remplacement module AdBlue / capteur NOx." }
];
const MD_MAINT = {
  Essence: { interval_km: 30000, interval_months: 24, oil: "5W30 C3", services: [[30000, ["Vidange huile", "Filtre à huile", "Contrôle niveaux"], [150, 250]], [60000, ["Vidange + filtres", "Filtre à air", "Filtre habitacle", "Bougies", "Contrôle freins"], [300, 500]], [90000, ["Vidange + filtres", "Contrôle courroie accessoire"], [200, 350]], [120000, ["Vidange + filtres", "Liquide de frein", "Courroie accessoire", "Diagnostic"], [400, 700]], [150000, ["Vidange + filtres", "Bougies", "Contrôle distribution"], [350, 600]], [180000, ["Vidange + filtres", "Liquide refroidissement", "Amortisseurs contrôle"], [400, 800]], [200000, ["Vidange complète", "Courroie distribution", "Pompe à eau"], [800, 1500]]] },
  Diesel: { interval_km: 30000, interval_months: 24, oil: "5W30 C3 Low SAPS", services: [[30000, ["Vidange", "Filtres huile + gazole", "Contrôle niveaux"], [180, 280]], [60000, ["Vidange + filtres", "Filtre à air", "Filtre habitacle"], [350, 550]], [90000, ["Vidange + filtres", "Contrôle FAP/EGR"], [250, 450]], [120000, ["Vidange + filtres", "Liquide de frein", "Diagnostic complet"], [450, 800]], [150000, ["Vidange + filtres", "Contrôle courroie distribution"], [350, 600]], [180000, ["Vidange + filtres", "Nettoyage FAP", "Liquide refroidissement"], [500, 1000]], [200000, ["Vidange complète", "Courroie distribution", "Pompe à eau", "Injecteurs contrôle"], [1000, 2000]]] },
  Hybride: { interval_km: 30000, interval_months: 24, oil: "0W20", services: [[30000, ["Vidange", "Filtre huile", "Contrôle batterie HV"], [150, 250]], [60000, ["Vidange + filtres", "Bougies", "Contrôle HV"], [300, 500]], [120000, ["Vidange + filtres", "Liquide de frein", "Diagnostic HV"], [400, 700]], [180000, ["Vidange + filtres", "Liquide refroidissement HV"], [450, 850]], [200000, ["Vidange complète", "Contrôle batterie HV", "Courroie"], [600, 1200]]] },
  Électrique: { interval_km: 30000, interval_months: 24, oil: "N/A", services: [[30000, ["Contrôle général", "Liquide de frein", "Filtre habitacle"], [100, 200]], [60000, ["Contrôle batterie HV", "Liquide refroidissement", "Filtre habitacle"], [150, 300]], [120000, ["Diagnostic batterie", "Liquide de frein", "Filtre habitacle"], [200, 400]], [180000, ["Diagnostic batterie approfondi", "Liquide refroidissement"], [250, 500]], [200000, ["Contrôle majeur", "Tous fluides", "Diagnostic complet"], [300, 600]]] },
  "Hybride rechargeable": { interval_km: 30000, interval_months: 24, oil: "0W20", services: [[30000, ["Vidange", "Filtre huile", "Contrôle batterie HV"], [160, 260]], [60000, ["Vidange + filtres", "Bougies", "Contrôle HV + chargeur"], [320, 520]], [120000, ["Vidange + filtres", "Liquide de frein", "Diagnostic HV"], [420, 720]], [200000, ["Vidange complète", "Contrôle batterie HV", "Courroie"], [650, 1250]]] },
  GPL: { interval_km: 30000, interval_months: 24, oil: "5W30 C3", services: [[30000, ["Vidange", "Filtre huile", "Contrôle système GPL"], [170, 270]], [60000, ["Vidange + filtres", "Filtre GPL", "Bougies"], [330, 530]], [120000, ["Vidange + filtres", "Contrôle réservoir GPL", "Liquide frein"], [450, 750]], [200000, ["Vidange complète", "Révision GPL complète", "Distribution"], [900, 1600]]] }
};
function MD_faultsFor(e) {
  const out = [];
  MD_FAULTS.forEach(f => {
    const famOk = f.fam.includes("*") || f.fam.includes(e.family);
    const fuelOk = f.fuel.includes("*") || f.fuel.includes(e.fuel);
    if (famOk && fuelOk) out.push(f.id);
  });
  return out;
}

/* ============================================================
   MÉGA-MÉMOIRE (IndexedDB + repli localStorage)
   ============================================================ */
const MegaMemory = (function () {
  const DBN = "mondiag_megamemory", ST = "kv", LS = "mondiag_mm_";
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!("indexedDB" in window)) return rej(new Error("no idb"));
      const r = indexedDB.open(DBN, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(ST)) r.result.createObjectStore(ST); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  function lsSet(k, v) { const s = JSON.stringify(v), C = 100000, n = Math.ceil(s.length / C); for (let i = 0; i < n; i++) localStorage.setItem(LS + k + "_" + i, s.slice(i * C, (i + 1) * C)); localStorage.setItem(LS + k + "_n", String(n)); }
  function lsGet(k) { const n = parseInt(localStorage.getItem(LS + k + "_n") || "0", 10); if (!n) return null; let s = ""; for (let i = 0; i < n; i++) { const c = localStorage.getItem(LS + k + "_" + i); if (c == null) return null; s += c; } try { return JSON.parse(s); } catch (e) { return null; } }
  async function set(k, v) { try { const d = await open(); await new Promise((res, rej) => { const t = d.transaction(ST, "readwrite"); t.objectStore(ST).put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); return true; } catch (e) { try { lsSet(k, v); return true; } catch (e2) { return false; } } }
  async function get(k) { try { const d = await open(); return await new Promise((res, rej) => { const t = d.transaction(ST, "readonly"); const r = t.objectStore(ST).get(k); r.onsuccess = () => res(r.result || null); r.onerror = () => rej(r.error); }); } catch (e) { return lsGet(k); } }
  async function del(k) { try { const d = await open(); await new Promise(res => { const t = d.transaction(ST, "readwrite"); t.objectStore(ST).delete(k); t.oncomplete = res; }); } catch (e) {} for (let i = 0; i < 60; i++) localStorage.removeItem(LS + k + "_" + i); localStorage.removeItem(LS + k + "_n"); }
  return { set, get, del };
})();
window.MegaMemory = MegaMemory;

/* ---------- MegaBase (toujours disponible) ---------- */
const MegaBase = (function () {
  return {
    get: () => MEGA, inject: m => (MEGA = m),
    brand: id => (MEGA && MEGA.brands[id]) || null,
    models: id => (MEGA && MEGA.brands[id] && MEGA.brands[id].models) || {},
    engines: (b, m) => (MEGA && MEGA.engines[b] && MEGA.engines[b][m]) || [],
    faultsForEngine: e => (MEGA && e ? (e.faults || []).map(id => MEGA.faults[id]).filter(Boolean) : []),
    tsbForBrand: b => (MEGA && MEGA.tsbByBrand[b]) || [],
    maintenanceForFuel: f => (MEGA && MEGA.maintenance[f]) || null,
    stats: () => (MEGA && MEGA.stats) || null,
    brands: () => (MEGA ? Object.values(MEGA.brands) : [])
  };
})();
window.MegaBase = MegaBase;

/* ============================================================
   CONSTRUCTEUR DE FICHES + LOTS DE 1500
   ============================================================ */
function MD_buildAllCards() {
  const cards = [], catalog = MD_getCatalog();
  catalog.forEach(b => {
    cards.push({ type: "brand", data: { id: b.id, name: b.name, country: b.country, group: b.group, region: b.region, models: {} } });
    Object.keys(b.models).forEach(mn => {
      const m = b.models[mn];
      cards.push({ type: "model", data: { brand: b.id, name: mn, years: m.years, segment: m.segment, phase: m.phase || 1 } });
      const seg = (m.segment || "").toLowerCase(), fams = MD_BRAND_FAMS[b.id] || [], list = [];
      fams.forEach(fk => (MD_FAMS[fk] || []).forEach(v => {
        const fuel = v[5];
        if (seg.includes("électrique") && fuel !== "Électrique") return;
        if (seg.includes("hybride") && fuel !== "Hybride" && fuel !== "Électrique") return;
        if (!seg.includes("électrique") && !seg.includes("hybride") && fuel === "Électrique") return;
        list.push({ name: v[0], code: v[1], family: fk, fuel, displacement: v[2], power: v[3], torque: v[4], years: [Math.max(2006, m.years[0]), Math.min(2027, m.years[1])], transmission: fuel === "Électrique" ? ["Réducteur 1"] : ["Manuelle 6", "Automatique"] });
      }));
      if (!list.length) {
        if (seg.includes("électrique")) list.push({ name: "Électrique 204 ch", code: "EV204-" + b.id.slice(0, 3).toUpperCase(), family: "EV", fuel: "Électrique", displacement: 0, power: 204, torque: 310, years: m.years.slice(), transmission: ["Réducteur 1"] });
        else {
          list.push({ name: "1.5 130 ch", code: "GEN150-" + b.id.slice(0, 3).toUpperCase(), family: "Générique", fuel: "Essence", displacement: 1498, power: 130, torque: 250, years: m.years.slice(), transmission: ["Manuelle 6", "Automatique"] });
          if (m.years[0] <= 2020) list.push({ name: "1.6 115 ch", code: "GEN160D-" + b.id.slice(0, 3).toUpperCase(), family: "Générique", fuel: "Diesel", displacement: 1598, power: 115, torque: 270, years: m.years.slice(), transmission: ["Manuelle 6", "Automatique"] });
        }
      }
      list.forEach(e => { e.faults = MD_faultsFor(e); cards.push({ type: "engine", data: { brand: b.id, model: mn, engine: e } }); });
    });
  });
  MD_FAULTS.forEach(f => cards.push({ type: "fault", data: f }));
  MD_TSBS.forEach(t => cards.push({ type: "tsb", data: t }));
  Object.keys(MD_MAINT).forEach(fu => cards.push({ type: "maintenance", data: { fuel: fu, plan: MD_MAINT[fu] } }));
  return cards;
}
function MD_megaFromCards(cards, count) {
  const m = { version: "batch", ampVersion: 0, brands: {}, brandsByRegion: {}, engines: {}, faults: {}, faultsByDomain: {}, tsb: [], tsbByBrand: {}, maintenance: {}, stats: {} };
  cards.slice(0, count).forEach(c => {
    if (c.type === "brand") { const b = c.data; m.brands[b.id] = b; (m.brandsByRegion[b.region] = m.brandsByRegion[b.region] || []).push(b.id); m.engines[b.id] = {}; }
    else if (c.type === "model") { const d = c.data; if (m.brands[d.brand]) m.brands[d.brand].models[d.name] = { years: d.years, segment: d.segment, phase: d.phase }; }
    else if (c.type === "engine") { const d = c.data; if (!m.engines[d.brand]) m.engines[d.brand] = {}; (m.engines[d.brand][d.model] = m.engines[d.brand][d.model] || []).push(d.engine); }
    else if (c.type === "fault") { m.faults[c.data.id] = c.data; (m.faultsByDomain[c.data.domain] = m.faultsByDomain[c.data.domain] || []).push(c.data); }
    else if (c.type === "tsb") { m.tsb.push(c.data); (c.data.brands || []).forEach(b => (m.tsbByBrand[b] = m.tsbByBrand[b] || []).push(c.data)); }
    else if (c.type === "maintenance") { m.maintenance[c.data.fuel] = c.data.plan; }
  });
  let nm = 0, ne = 0;
  Object.keys(m.brands).forEach(b => nm += Object.keys(m.brands[b].models).length);
  Object.keys(m.engines).forEach(b => Object.keys(m.engines[b]).forEach(mo => ne += m.engines[b][mo].length));
  m.stats = { brands: Object.keys(m.brands).length, models: nm, engines: ne, faults: Object.keys(m.faults).length, tsb: m.tsb.length, maintenance: Object.keys(m.maintenance).length };
  return m;
}
function MD_batchState() { try { return JSON.parse(localStorage.getItem(BATCH_KEY)) || { integrated: 0, batch: 0, total: 0 }; } catch (e) { return { integrated: 0, batch: 0, total: 0 }; } }
function MD_setBatchState(s) { localStorage.setItem(BATCH_KEY, JSON.stringify(s)); }
function MD_batchInfo() {
  const cards = MD_buildAllCards(), s = MD_batchState();
  return { integrated: s.integrated, total: cards.length, batch: s.batch, batchesTotal: Math.ceil(cards.length / MD_BATCH_SIZE), remaining: Math.max(0, cards.length - s.integrated), percent: cards.length ? Math.round(100 * s.integrated / cards.length) : 0 };
}
async function MD_integrateNextBatch() {
  const cards = MD_buildAllCards(), s = MD_batchState(); s.total = cards.length;
  const next = Math.min(s.integrated + MD_BATCH_SIZE, cards.length), added = next - s.integrated;
  s.integrated = next; s.batch++; MD_setBatchState(s);
  const mega = MD_megaFromCards(cards, next);
  await MegaMemory.set(MEM_KEY, mega); MegaBase.inject(mega);
  return { done: next >= cards.length, added, state: s, mega };
}
async function MD_integrateAll() {
  const cards = MD_buildAllCards(), s = { integrated: cards.length, batch: Math.ceil(cards.length / MD_BATCH_SIZE), total: cards.length };
  MD_setBatchState(s);
  const mega = MD_megaFromCards(cards, cards.length);
  await MegaMemory.set(MEM_KEY, mega); MegaBase.inject(mega);
  return { done: true, added: cards.length, state: s, mega };
}
/* Auto-réparation : refuse une base vide, réinitialise et reconstruit */
async function MD_repairBase() {
  localStorage.removeItem(BATCH_KEY);
  await MegaMemory.del(MEM_KEY);
  const r = await MD_integrateNextBatch();
  let mega = r.mega;
  const amp = MD_amplifyIfNeeded(mega);
  if (amp.amplified) { mega = amp.mega; await MegaMemory.set(MEM_KEY, mega); }
  MegaBase.inject(mega);
  MD_fillBrands(); MD_fillStats(); MD_renderUpdatePanel(); await MD_renderSelfCheck();
  toast("🛠️ Base réparée : " + mega.stats.brands + " marques, " + mega.stats.engines + " motorisations", 4000);
  return mega;
}
window.MD_repairBase = MD_repairBase;
window.MD_integrateNextBatch = MD_integrateNextBatch;
window.MD_integrateAll = MD_integrateAll;
window.MD_batchInfo = MD_batchInfo;

/* ============================================================
   AMPLIFICATION
   ============================================================ */
function MD_amplify(mega) {
  const rep = { addedEngines: 0, addedVariants: 0, linkedFaults: 0, dedupEngines: 0, normalized: 0, clampedYears: 0, fixedFuel: 0 };
  if (!mega || !mega.brands) return { mega, report: rep, amplified: false };
  const FUEL_MAP = { e: "Essence", essence: "Essence", petrol: "Essence", d: "Diesel", diesel: "Diesel", gazole: "Diesel", h: "Hybride", hybrid: "Hybride", p: "Hybride rechargeable", phev: "Hybride rechargeable", b: "Électrique", ev: "Électrique", electrique: "Électrique", g: "GPL", gpl: "GPL" };
  for (const bid in mega.engines) for (const mn in mega.engines[bid]) mega.engines[bid][mn].forEach(e => { const c = FUEL_MAP[String(e.fuel || "").toLowerCase()]; if (c && c !== e.fuel) { e.fuel = c; rep.normalized++; } });
  for (const bid in mega.brands) {
    const brand = mega.brands[bid]; mega.engines[bid] = mega.engines[bid] || {};
    for (const mn in brand.models) {
      const model = brand.models[mn]; let list = mega.engines[bid][mn] || [];
      const seg = (model.segment || "").toLowerCase();
      if (!list.length) {
        if (seg.includes("électrique")) list.push({ name: "Électrique 204 ch", code: "EV204-" + bid.slice(0, 3).toUpperCase(), family: "EV", fuel: "Électrique", displacement: 0, power: 204, torque: 310, years: model.years.slice(), transmission: ["Réducteur 1"], faults: [] });
        else list.push({ name: "1.5 130 ch", code: "GEN150-" + bid.slice(0, 3).toUpperCase(), family: "Générique", fuel: "Essence", displacement: 1498, power: 130, torque: 250, years: model.years.slice(), transmission: ["Manuelle 6", "Automatique"], faults: [] });
        rep.addedEngines += list.length;
      }
      list.forEach(e => {
        if (e.years && model.years) { const y0 = Math.max(e.years[0], model.years[0]), y1 = Math.min(e.years[1], model.years[1]); if (y0 !== e.years[0] || y1 !== e.years[1]) { e.years = [y0 > y1 ? model.years[0] : y0, y0 > y1 ? model.years[1] : y1]; rep.clampedYears++; } }
        if (seg.includes("électrique") && e.fuel !== "Électrique") { e.fuel = "Électrique"; rep.fixedFuel++; }
      });
      const have = {}; list.forEach(e => have[e.code] = 1);
      list.slice().forEach(e => { const fam = MD_FAMS[e.family]; if (!fam) return; fam.forEach(v => { if (have[v[1]]) return; have[v[1]] = 1; list.push({ name: v[0], code: v[1], family: e.family, fuel: v[5], displacement: v[2], power: v[3], torque: v[4], years: (e.years || model.years).slice(), transmission: e.transmission || ["Manuelle 6", "Automatique"], faults: [] }); rep.addedVariants++; }); });
      list.forEach(e => { const want = MD_faultsFor(e), cur = e.faults || []; want.forEach(fid => { if (mega.faults[fid] && cur.indexOf(fid) < 0) { cur.push(fid); rep.linkedFaults++; } }); e.faults = cur; });
      const eseen = {}; mega.engines[bid][mn] = list.filter(e => { const k = e.code + "|" + e.power; if (eseen[k]) { rep.dedupEngines++; return false; } eseen[k] = 1; return true; });
    }
  }
  let nm = 0, ne = 0;
  Object.keys(mega.brands).forEach(b => nm += Object.keys(mega.brands[b].models).length);
  Object.keys(mega.engines).forEach(b => Object.keys(mega.engines[b]).forEach(mo => ne += mega.engines[b][mo].length));
  mega.stats = { brands: Object.keys(mega.brands).length, models: nm, engines: ne, faults: Object.keys(mega.faults).length, tsb: mega.tsb.length, maintenance: Object.keys(mega.maintenance).length };
  mega.ampVersion = MD_AMP_VERSION;
  const amplified = Object.values(rep).some(v => v > 0);
  return { mega, report: rep, amplified };
}
function MD_amplifyIfNeeded(mega) {
  if (!mega) return { mega: null, amplified: false, report: null };
  if (mega.ampVersion === MD_AMP_VERSION) return { mega, amplified: false, report: null };
  return Object.assign({ amplified: true }, MD_amplify(mega));
}
window.MD_amplify = MD_amplify; window.MD_amplifyIfNeeded = MD_amplifyIfNeeded;

/* ============================================================
   REGISTRE TIERS / DIFFUSION / AUTH (inchangés, robustes)
   ============================================================ */
function regLoadLocal() { try { const r = JSON.parse(localStorage.getItem(REG_KEY)); if (r && r.users) REG = r; } catch (e) {} try { const p = JSON.parse(localStorage.getItem(PUB_KEY)); if (p) PUB = p; } catch (e) {} }
function regSaveLocal() { try { localStorage.setItem(REG_KEY, JSON.stringify(REG)); localStorage.setItem(PUB_KEY, JSON.stringify(PUB)); } catch (e) {} bcast({ t: "reg" }); }
async function regLoad() { regLoadLocal(); if (db) { try { const s = await db.collection("tiers").get(); const u = []; s.forEach(d => u.push(Object.assign({ id: d.id }, d.data()))); if (u.length) REG.users = u; const m = await db.collection("meta").doc("publication").get(); if (m.exists) PUB = Object.assign({ rev: 0, ts: 0, note: "" }, m.data()); } catch (e) {} } return REG; }
async function regSave() { regSaveLocal(); if (db) { try { const b = db.batch(); REG.users.forEach(u => b.set(db.collection("tiers").doc(u.id), u)); b.set(db.collection("meta").doc("publication"), PUB); await b.commit(); } catch (e) {} } }
async function tierLogin(firstname) {
  const name = String(firstname || "").trim(); if (name.length < 2) return { ok: false, msg: "Prénom invalide." };
  await regLoad(); const id = slug(name); let u = REG.users.find(x => x.id === id);
  if (!u) { u = { id, name, status: "pending", ts: Date.now(), at: null }; REG.users.push(u); regLog("Demande : " + name); await regSave(); return { ok: false, pending: true, msg: "📨 Demande envoyée à l'administrateur." }; }
  if (u.status === "pending") return { ok: false, pending: true, msg: "⏳ En attente de validation." };
  if (u.status === "granted") { u.at = Date.now(); regLog("Connexion : " + name); await regSave(); return { ok: true, user: u }; }
  return { ok: false, msg: "🚫 Accès " + (u.status === "revoked" ? "RÉVOQUÉ" : "REFUSÉ") + "." };
}
async function handleLogin() {
  const u = document.getElementById("loginUsername").value.trim(), p = document.getElementById("loginPassword").value, msg = document.getElementById("loginMessage");
  if (!u || !p) { msg.innerHTML = '<div class="alert alert-danger">Champs requis</div>'; return; }
  if (u.toLowerCase() === MD_deob(MD_ADMIN_USER)) { if (p !== MD_deob(MD_ADMIN_PWD)) { msg.innerHTML = '<div class="alert alert-danger">Identifiants incorrects</div>'; return; } currentUser = { id: "admin", name: "Administrateur", role: "admin" }; isAdmin = true; isTier = false; enterApp(); return; }
  if (p !== MD_deob(MD_TIER_PWD)) { msg.innerHTML = '<div class="alert alert-danger">Identifiants incorrects</div>'; return; }
  const r = await tierLogin(u);
  if (r.ok) { currentUser = { id: r.user.id, name: r.user.name, role: "tier" }; isAdmin = false; isTier = true; enterApp(); }
  else msg.innerHTML = '<div class="alert alert-' + (r.pending ? "warning" : "danger") + '">' + esc(r.msg) + "</div>";
}
async function showAccessRequest() { const n = prompt("Votre prénom :"); if (!n) return; const p = prompt("Mot de passe :"); if (p !== MD_deob(MD_TIER_PWD)) { toast("❌ Identifiants incorrects"); return; } const r = await tierLogin(n); toast(r.ok ? "✅ Accès accordé" : r.msg, 4000); }
function enterApp() {
  document.getElementById("loginSection").classList.add("hidden"); document.getElementById("mainApp").classList.remove("hidden");
  document.getElementById("currentUserDisplay").textContent = currentUser.name;
  const b = document.getElementById("userBadge"); b.textContent = isAdmin ? "Administrateur" : "Tiers (lecture seule)"; b.style.background = isAdmin ? "#ffd700" : "#28a745"; b.style.color = isAdmin ? "#0a2540" : "#fff";
  document.querySelectorAll(".admin-only").forEach(el => el.classList.toggle("hidden", !isAdmin));
  window.__MD_IS_ADMIN = isAdmin; MD_applyIOGates();
  if (isAdmin) { renderTiers(); renderAdminStats(); } if (isTier) startTierWatchdog();
  MD_checkPublication(); MD_renderSelfCheck();
}
function logout() { currentUser = null; isAdmin = false; isTier = false; window.__MD_IS_ADMIN = false; if (tierWatchdog) { clearInterval(tierWatchdog); tierWatchdog = null; } document.querySelectorAll(".admin-only").forEach(el => el.classList.add("hidden")); document.getElementById("mainApp").classList.add("hidden"); document.getElementById("loginSection").classList.remove("hidden"); document.getElementById("loginUsername").value = ""; document.getElementById("loginPassword").value = ""; document.getElementById("loginMessage").innerHTML = ""; }
function startTierWatchdog() { if (tierWatchdog) clearInterval(tierWatchdog); tierWatchdog = setInterval(async () => { if (!isTier || !currentUser) return; await regLoad(); const u = REG.users.find(x => x.id === currentUser.id); if (!u || u.status !== "granted") { toast("🚫 Accès révoqué. Déconnexion.", 4000); logout(); } }, 12000); }
function renderAdminStats() { const el = document.getElementById("adminStats"); if (!el) return; const g = REG.users.filter(u => u.status === "granted").length, p = REG.users.filter(u => u.status === "pending").length, r = REG.users.filter(u => u.status === "revoked" || u.status === "denied").length; el.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + g + '</b>Autorisés</div><div class="stat"><b>' + p + '</b>En attente</div><div class="stat"><b>' + r + '</b>Révoqués</div><div class="stat"><b>' + (PUB.rev || 0) + "</b>Révision</div></div>"; const pr = document.getElementById("pubRev"); if (pr) pr.textContent = "Révision actuelle : " + (PUB.rev || 0); }
function renderTiers() { const el = document.getElementById("tiersTable"); if (!el) return; if (!REG.users.length) { el.innerHTML = '<div class="alert alert-info">Aucun tiers.</div>'; return; } let h = '<table style="width:100%;border-collapse:collapse"><tr style="background:#0a2540;color:#fff"><th style="padding:8px;text-align:left">Prénom</th><th style="text-align:left">Statut</th><th style="text-align:left">Demande</th><th style="text-align:left">Actions</th></tr>'; REG.users.forEach(u => { const st = u.status === "granted" ? "✅ Autorisé" : u.status === "pending" ? "⏳ En attente" : "🚫 Révoqué"; const col = u.status === "granted" ? "#28a745" : u.status === "pending" ? "#856404" : "#dc3545"; h += '<tr style="border-bottom:1px solid #ddd"><td style="padding:8px"><b>' + esc(u.name) + '</b></td><td style="color:' + col + ';font-weight:700">' + st + "</td><td>" + new Date(u.ts).toLocaleDateString("fr-FR") + "</td><td>" + (u.status !== "granted" ? '<button class="btn btn-success" style="padding:6px 12px" onclick="tierGrant(\'' + esc(u.id) + '\')">Autoriser</button>' : '<button class="btn btn-danger" style="padding:6px 12px" onclick="tierRevoke(\'' + esc(u.id) + '\')">Révoquer</button>') + ' <button class="btn btn-secondary" style="padding:6px 12px" onclick="tierDelete(\'' + esc(u.id) + '\')">Supprimer</button></td></tr>'; }); el.innerHTML = h + "</table>"; }
async function tierGrant(id) { await regLoad(); const u = REG.users.find(x => x.id === id); if (!u) return; u.status = "granted"; u.at = null; regLog("Autorisé : " + u.name); await regSave(); renderTiers(); renderAdminStats(); toast("✅ Autorisé : " + u.name); }
async function tierRevoke(id) { await regLoad(); const u = REG.users.find(x => x.id === id); if (!u) return; u.status = "revoked"; regLog("Révoqué : " + u.name); await regSave(); renderTiers(); renderAdminStats(); toast("🚫 Révoqué : " + u.name); }
async function tierDelete(id) { await regLoad(); const u = REG.users.find(x => x.id === id); REG.users = REG.users.filter(x => x.id !== id); regLog("Supprimé : " + (u ? u.name : id)); await regSave(); renderTiers(); renderAdminStats(); toast("🗑️ Supprimé"); }
async function MD_publishToTiers(note) { if (!isAdmin) { toast("❌ Réservé admin"); return; } PUB.rev = (PUB.rev || 0) + 1; PUB.ts = Date.now(); PUB.note = note || ""; await regSave(); bcast({ t: "pub", rev: PUB.rev }); renderAdminStats(); toast("📡 Diffusé rév " + PUB.rev, 3500); }
function MD_publishPrompt() { const n = prompt("Note de diffusion :", "Mise à jour base"); if (n === null) return; MD_publishToTiers(n); }
async function MD_checkPublication() { await regLoad(); const l = parseInt(localStorage.getItem(REV_KEY) || "0", 10); if ((PUB.rev || 0) > l) { localStorage.setItem(REV_KEY, String(PUB.rev)); await MD_applyUpdateBatch("Diffusion admin rév " + PUB.rev); return true; } return false; }

/* ---------- Gates IO ---------- */
function MD_applyIOGates() {
  if (window.__MD_IO_GATED) return;
  const eJ = window.MD_exportJSON, eC = window.MD_exportCSV, iJ = window.MD_importJSON, iC = window.MD_importCSV;
  window.MD_exportJSON = function () { if (!isAdmin) { toast("❌ Export réservé admin"); return; } return eJ && eJ(); };
  window.MD_exportCSV = function () { if (!isAdmin) { toast("❌ Export réservé admin"); return; } return eC && eC(); };
  window.MD_importJSON = function (el) { if (!isAdmin) { toast("❌ Import réservé admin"); if (el) el.value = ""; return; } return iJ && iJ(el); };
  window.MD_importCSV = function (el) { if (!isAdmin) { toast("❌ Import réservé admin"); if (el) el.value = ""; return; } return iC && iC(el); };
  window.__MD_IO_GATED = true;
}
/* IO fallback si module absent */
if (!window.MD_exportJSON) window.MD_exportJSON = function () { const m = MegaBase.get(); if (!m) { toast("❌ Base vide"); return; } const blob = new Blob([JSON.stringify(m)], { type: "application/json" }); const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = "mondiag_base.json"; a.click(); toast("✅ Export JSON"); };
if (!window.MD_exportCSV) window.MD_exportCSV = function () { toast("❌ Module CSV absent (js/importexport.js)"); };
if (!window.MD_importJSON) window.MD_importJSON = function (el) { const f = el && el.files && el.files[0]; if (!f) return; const rd = new FileReader(); rd.onload = async () => { try { const m = JSON.parse(String(rd.result)); if (!m.brands || !Object.keys(m.brands).length) throw new Error("base vide"); await MegaMemory.set(MEM_KEY, m); MegaBase.inject(m); MD_fillBrands(); MD_fillStats(); MD_renderUpdatePanel(); await MD_renderSelfCheck(); toast("✅ Import JSON appliqué"); } catch (e) { toast("❌ Import invalide : " + e.message); } el.value = ""; }; rd.readAsText(f); };
if (!window.MD_importCSV) window.MD_importCSV = function (el) { if (el) el.value = ""; toast("❌ Module CSV absent (js/importexport.js)"); };

/* ============================================================
   MISES À JOUR (lot 1500 + amplification + vérification)
   ============================================================ */
const KEY_LAST = "mondiag_last_update_ts", KEY_AUTO = "mondiag_auto_update_enabled", INTERVAL_MS = 15 * 24 * 60 * 60 * 1000;
function MD_updateInfo() { const last = parseInt(localStorage.getItem(KEY_LAST) || "0", 10); const auto = localStorage.getItem(KEY_AUTO) !== "0"; const now = Date.now(), next = last ? last + INTERVAL_MS : now; return { last, auto, next, due: now >= next }; }
function MD_setAuto(v) { localStorage.setItem(KEY_AUTO, v ? "1" : "0"); MD_renderUpdatePanel(); toast(v ? "✅ MAJ auto activée (15 j)" : "⏸️ MAJ auto désactivée"); }
function MD_renderUpdatePanel() {
  const i = MD_updateInfo();
  const L = document.getElementById("updLast"), N = document.getElementById("updNext"), A = document.getElementById("updAutoToggle"), S = document.getElementById("updStatus");
  if (L) L.textContent = i.last ? new Date(i.last).toLocaleString("fr-FR") : "—";
  if (N) N.textContent = i.last ? new Date(i.next).toLocaleString("fr-FR") : "immédiate";
  if (A) A.checked = i.auto;
  if (S) { S.className = "alert " + (i.due ? "alert-warning" : "alert-success"); S.innerHTML = i.due ? "⚠️ Mise à jour disponible." : "✅ À jour — prochaine auto dans " + Math.max(0, Math.ceil((i.next - Date.now()) / 86400000)) + " j."; }
  MD_renderBatchPanel();
}
function MD_renderBatchPanel() {
  const el = document.getElementById("batchReport"); if (!el) return;
  const b = MD_batchInfo();
  el.innerHTML = '<div class="alert ' + (b.remaining === 0 ? "alert-success" : "alert-info") + '"><b>🧬 Lots de ' + MD_BATCH_SIZE + " fiches</b><br>Lot <b>" + b.batch + "</b>/" + b.batchesTotal + " — <b>" + b.integrated + "</b>/" + b.total + " fiches (<b>" + b.percent + "%</b>)" + (b.remaining > 0 ? "<br>Reste <b>" + b.remaining + "</b> fiches." : "<br>✅ Catalogue complet.") + '</div><div style="background:#e0e0e0;border-radius:10px;height:14px;overflow:hidden;margin:8px 0"><div style="width:' + b.percent + '%;height:100%;background:linear-gradient(45deg,#ff6b35,#ffd700)"></div></div>';
}
async function MD_applyUpdateBatch(label) {
  toast("🧬 " + label + " : intégration de " + MD_BATCH_SIZE + " fiches…");
  let r = await MD_integrateNextBatch();
  if (!r.mega || !r.mega.stats || r.mega.stats.brands === 0) { await MD_repairBase(); r = { mega: MegaBase.get(), state: MD_batchState(), added: 0, done: false }; }
  let mega = r.mega; const amp = MD_amplify(mega); mega = amp.mega; await MegaMemory.set(MEM_KEY, mega); MegaBase.inject(mega);
  localStorage.setItem(KEY_LAST, String(Date.now()));
  MD_fillBrands(); MD_fillStats(); MD_renderUpdatePanel(); await MD_renderSelfCheck();
  toast(r.done ? "✅ Catalogue COMPLET (" + mega.stats.brands + " marques)" : "✅ +" + r.added + " fiches (lot " + r.state.batch + ")", 4000);
  return r;
}
async function MD_forceUpdate() { await MD_applyUpdateBatch("MAJ manuelle"); }
async function MD_checkAutoUpdate() { const i = MD_updateInfo(); if (i.auto && i.due) { await MD_applyUpdateBatch("MAJ auto 15 j"); return; } MD_renderUpdatePanel(); }
async function MD_integrateAllNow() { if (!window.__MD_IS_ADMIN) { toast("❌ Réservé admin"); return; } toast("⏩ Intégration totale…"); const r = await MD_integrateAll(); let mega = r.mega; const amp = MD_amplify(mega); mega = amp.mega; await MegaMemory.set(MEM_KEY, mega); MegaBase.inject(mega); localStorage.setItem(KEY_LAST, String(Date.now())); MD_fillBrands(); MD_fillStats(); MD_renderUpdatePanel(); await MD_renderSelfCheck(); toast("✅ Complet : " + mega.stats.brands + " marques, " + mega.stats.engines + " motorisations", 4000); }
async function MD_runMaintenance() { toast("🩺 Vérification + amplification…"); let mega = MegaBase.get(); if (!mega || !mega.stats || mega.stats.brands === 0) { mega = await MD_repairBase(); } const amp = MD_amplify(mega); MegaBase.inject(amp.mega); await MegaMemory.set(MEM_KEY, amp.mega); MD_fillBrands(); MD_fillStats(); MD_renderBatchPanel(); const sc = await MD_renderSelfCheck(); toast("🧬 +" + (amp.report.addedEngines + amp.report.addedVariants) + " motorisations, " + amp.report.linkedFaults + " corrélations"); return { amp: amp.report, check: sc }; }
setInterval(() => { MD_checkAutoUpdate(); }, 6 * 60 * 60 * 1000);
window.MD_updateInfo = MD_updateInfo; window.MD_setAuto = MD_setAuto; window.MD_renderUpdatePanel = MD_renderUpdatePanel; window.MD_renderBatchPanel = MD_renderBatchPanel; window.MD_forceUpdate = MD_forceUpdate; window.MD_checkAutoUpdate = MD_checkAutoUpdate; window.MD_runMaintenance = MD_runMaintenance; window.MD_integrateAllNow = MD_integrateAllNow; window.MD_applyUpdateBatch = MD_applyUpdateBatch;

/* ============================================================
   PDF (tous utilisateurs)
   ============================================================ */
function MD_generatePDF() {
  const d = currentDiagnostic; if (!d) { toast("❌ Analysez d'abord un diagnostic"); return; }
  const a = __MD_ANALYSIS || { faults: [], tsbs: [], plan: null, conclusion: "" };
  if (window.jspdf && window.jspdf.jsPDF) {
    const { jsPDF } = window.jspdf; const doc = new jsPDF({ unit: "mm", format: "a4" }); const W = 210, M = 14; let y = 20;
    const line = (t, s, st, c) => { doc.setFontSize(s || 10); doc.setFont("helvetica", st || "normal"); doc.setTextColor(c ? c[0] : 30, c ? c[1] : 30, c ? c[2] : 30); doc.splitTextToSize(String(t == null ? "" : t), W - 2 * M).forEach(p => { if (y > 280) { doc.addPage(); y = 18; } doc.text(p, M, y); y += (s || 10) * 0.45; }); y += 1.5; };
    doc.setFillColor(10, 37, 64); doc.rect(0, 0, W, 12, "F"); doc.setTextColor(255, 255, 255); doc.setFontSize(14); doc.setFont("helvetica", "bold"); doc.text("MON DIAG — RAPPORT DE DIAGNOSTIC", M, 8); y = 20;
    line("Date : " + new Date().toLocaleString("fr-FR") + "  |  Par : " + (currentUser ? currentUser.name : "—"), 9);
    line("VÉHICULE", 12, "bold", [255, 107, 53]); line((d.brandLabel || d.brand || "—") + " " + (d.model || "") + " — " + (d.engineLabel || d.engineCode || ""), 10); if (d.vin) line("VIN : " + d.vin, 10);
    line("SYMPTÔMES", 12, "bold", [255, 107, 53]); line(d.symptoms || "—", 10);
    if (d.dtcCodes && d.dtcCodes.length) { line("CODES DTC", 12, "bold", [255, 107, 53]); line(d.dtcCodes.join(", "), 10); }
    line("PANNES CORRÉLÉES", 12, "bold", [255, 107, 53]);
    if (a.faults.length) a.faults.forEach(f => { line("• " + f.name + " [" + f.severity + "]", 10, "bold"); line("  Causes : " + (f.causes || []).join(", "), 9); line("  Solutions : " + (f.fix || []).join(", "), 9); line("  Coût : " + f.cost[0] + "–" + f.cost[1] + " €", 9); }); else line("Aucune.", 10);
    line("TSB / RAPPELS", 12, "bold", [255, 107, 53]);
    if (a.tsbs.length) a.tsbs.forEach(t => { line("• " + t.ref + " — " + t.issue, 10); line("  Action : " + t.action, 9); }); else line("Aucun.", 10);
    if (a.plan) { line("PLAN ENTRETIEN 200 000 km", 12, "bold", [255, 107, 53]); a.plan.services.forEach(s => line("• " + s[0].toLocaleString("fr-FR") + " km : " + s[1].join(", "), 9)); }
    line("CONCLUSION", 12, "bold", [255, 107, 53]); line(a.conclusion || "", 10);
    doc.save("MonDiag_" + (d.model || "rapport") + "_" + Date.now() + ".pdf"); toast("✅ PDF téléchargé");
  } else {
    const w = window.open("", "_blank"); if (!w) { toast("❌ Pop-up bloquée"); return; }
    w.document.write("<html><head><title>Rapport</title></head><body onload='window.print()'><h1>MON DIAG</h1><p>" + new Date().toLocaleString("fr-FR") + "</p><h2>Véhicule</h2><p>" + esc(d.brandLabel || "") + " " + esc(d.model || "") + " " + esc(d.engineLabel || "") + "</p><h2>Symptômes</h2><p>" + esc(d.symptoms || "") + "</p><h2>Pannes</h2><ul>" + a.faults.map(f => "<li>" + esc(f.name) + "</li>").join("") + "</ul><h2>Conclusion</h2><p>" + esc(a.conclusion || "") + "</p></body></html>"); w.document.close();
  }
}

/* ============================================================
   SÉLECTEURS / DIAGNOSTIC / ANALYSE / NAVIGATION
   ============================================================ */
function MD_onBrand() { const bid = document.getElementById("brandSelect").value, ms = document.getElementById("modelSelect"), es = document.getElementById("engineSelect"); ms.innerHTML = '<option value="">--</option>'; es.innerHTML = '<option value="">--</option>'; if (!bid) return; const models = MegaBase.models(bid); Object.keys(models).forEach(mn => { const m = models[mn], o = document.createElement("option"); o.value = mn; o.textContent = mn + " (" + m.years[0] + "-" + m.years[1] + ") " + m.segment; ms.appendChild(o); }); }
function MD_onModel() { const bid = document.getElementById("brandSelect").value, mn = document.getElementById("modelSelect").value, es = document.getElementById("engineSelect"); es.innerHTML = '<option value="">--</option>'; if (!bid || !mn) return; MegaBase.engines(bid, mn).forEach(e => { const o = document.createElement("option"); o.value = e.code; o.textContent = e.name + " — " + e.power + " ch (" + e.fuel + ")"; o.dataset.engine = JSON.stringify(e); es.appendChild(o); }); }
function MD_fillBrands() { const sel = document.getElementById("brandSelect"); if (!sel) return; const pb = sel.value, pm = document.getElementById("modelSelect").value, pe = document.getElementById("engineSelect").value; sel.innerHTML = '<option value="">--</option>'; const mega = MegaBase.get(); if (!mega) return; Object.keys(mega.brandsByRegion).sort().forEach(r => { const g = document.createElement("optgroup"); g.label = "Région " + r; mega.brandsByRegion[r].forEach(bid => { const b = mega.brands[bid]; if (!b) return; const o = document.createElement("option"); o.value = bid; o.textContent = b.name + " (" + b.country + ")"; g.appendChild(o); }); sel.appendChild(g); }); if (pb && mega.brands[pb]) { sel.value = pb; MD_onBrand(); const ms = document.getElementById("modelSelect"); if (pm && ms.querySelector('option[value="' + CSS.escape(pm) + '"]')) { ms.value = pm; MD_onModel(); const es = document.getElementById("engineSelect"); if (pe && es.querySelector('option[value="' + CSS.escape(pe) + '"]')) es.value = pe; } } }
function MD_fillStats() { const s = MegaBase.stats(), el = document.getElementById("databaseStats"); if (!el) return; if (!s) { el.innerHTML = '<div class="alert alert-warning">Base non chargée.</div>'; return; } el.innerHTML = '<div class="stat-grid"><div class="stat"><b>' + s.brands + '</b>Marques</div><div class="stat"><b>' + s.models + '</b>Modèles</div><div class="stat"><b>' + s.engines + '</b>Motorisations</div><div class="stat"><b>' + s.faults + '</b>Pannes</div><div class="stat"><b>' + s.tsb + '</b>TSB</div><div class="stat"><b>' + s.maintenance + "</b>Plans</div></div>"; }
function saveDiagnostic() {
  const es = document.getElementById("engineSelect"), sel = es && es.selectedOptions[0], eng = sel && sel.dataset.engine ? JSON.parse(sel.dataset.engine) : null;
  const bid = document.getElementById("brandSelect").value, mn = document.getElementById("modelSelect").value, b = bid ? MegaBase.brand(bid) : null;
  const d = { id: Date.now(), date: new Date().toISOString(), user: currentUser ? currentUser.name : "—", brand: bid, brandLabel: b ? b.name : bid, model: mn, engineCode: eng ? eng.code : "", engineLabel: eng ? eng.name : "", engineJSON: eng ? JSON.stringify(eng) : "", vin: document.getElementById("vinInput").value.trim().toUpperCase(), symptoms: document.getElementById("symptoms").value.trim(), dtcCodes: document.getElementById("dtcCodes").value.split("\n").map(s => s.trim().toUpperCase()).filter(Boolean) };
  if (!d.brand || !d.symptoms) { toast("⚠️ Marque + symptômes requis"); return; }
  currentDiagnostic = d;
  try { const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); l.push(d); if (l.length > 100) l.splice(0, l.length - 100); localStorage.setItem(HIST_KEY, JSON.stringify(l)); } catch (e) {}
  toast("✅ Diagnostic enregistré");
}
function analyzeDiagnostic() {
  if (!currentDiagnostic) { try { const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); if (l.length) currentDiagnostic = l[l.length - 1]; } catch (e) {} }
  if (!currentDiagnostic) { toast("⚠️ Enregistrez d'abord"); return; }
  const d = currentDiagnostic, eng = d.engineJSON ? JSON.parse(d.engineJSON) : null;
  const faults = eng ? MegaBase.faultsForEngine(eng) : [], tsbs = MegaBase.tsbForBrand(d.brand) || [], plan = eng ? MegaBase.maintenanceForFuel(eng.fuel) : null;
  const sym = (d.symptoms || "").toLowerCase(), sevW = { CRITIQUE: 4, "Élevée": 3, Moyenne: 2, Faible: 1 };
  const scored = faults.map(f => { let s = 0; (f.symptoms || []).forEach(x => { if (sym.includes(String(x).toLowerCase().split(" ")[0])) s += 2; }); (f.dtc || []).forEach(c => { if (d.dtcCodes.includes(c)) s += 3; }); return Object.assign({}, f, { score: s }); }).sort((a, b) => (b.score - a.score) || ((sevW[b.severity] || 0) - (sevW[a.severity] || 0)));
  const conclusion = "Analyse " + (d.brandLabel || d.brand) + " " + (d.model || "") + " : " + (scored.length ? scored.length + " panne(s) corrélée(s). " : "aucune panne corrélée. ") + (tsbs.length ? tsbs.length + " TSB/rappel(s) à vérifier. " : "") + "Expertise professionnelle recommandée.";
  __MD_ANALYSIS = { faults: scored, tsbs, plan, conclusion };
  let h = '<div class="alert alert-info"><b>Véhicule :</b> ' + esc(d.brandLabel || d.brand) + " " + esc(d.model || "") + " — " + esc(d.engineLabel || "") + "</div><h3>⚠️ Pannes</h3>";
  h += scored.length ? scored.map(f => '<div class="alert alert-warning"><b>' + esc(f.name) + "</b> [" + esc(f.severity) + "]<br>Causes : " + esc((f.causes || []).join(", ")) + "<br>Solutions : " + esc((f.fix || []).join(", ")) + "<br>Coût : " + f.cost[0] + "–" + f.cost[1] + " €</div>").join("") : '<div class="alert alert-info">Aucune.</div>';
  h += "<h3>📋 TSB</h3>" + (tsbs.length ? tsbs.map(t => '<div class="alert alert-danger"><b>' + esc(t.ref) + "</b> " + esc(t.issue) + "<br>Action : " + esc(t.action) + "</div>").join("") : '<div class="alert alert-info">Aucun.</div>');
  if (plan) { h += "<h3>🔧 Entretien</h3><ul style='margin-left:18px;color:#0a2540'>" + plan.services.map(s => "<li><b>" + s[0].toLocaleString("fr-FR") + " km</b> : " + esc(s[1].join(", ")) + "</li>").join("") + "</ul>"; }
  h += '<h3>📊 Conclusion</h3><div class="alert alert-success">' + esc(conclusion) + '</div><button class="btn btn-primary" onclick="MD_generatePDF()">📄 PDF</button>';
  document.getElementById("analysisResult").innerHTML = h; showSection("analysis");
}
function showSection(n) { document.querySelectorAll(".section").forEach(s => s.classList.remove("active")); const s = document.getElementById(n + "Section"); if (s) s.classList.add("active"); document.querySelectorAll(".nav-tab").forEach(t => { const oc = t.getAttribute("onclick") || ""; t.classList.toggle("active", oc.indexOf("'" + n + "'") > -1); }); if (n === "admin" && isAdmin) { renderTiers(); renderAdminStats(); } if (n === "updates") { MD_renderUpdatePanel(); MD_renderSelfCheck(); } if (n === "database") MD_fillStats(); }

/* ============================================================
   AUTO-VÉRIFICATION
   ============================================================ */
async function MD_selfCheck() {
  const checks = [], add = (n, ok, i, l) => checks.push({ name: n, ok: !!ok, info: i || "", level: l || "error" });
  const IDS = ["loginSection", "mainApp", "loginUsername", "loginPassword", "loginMessage", "brandSelect", "modelSelect", "engineSelect", "vinInput", "symptoms", "dtcCodes", "analysisResult", "databaseStats", "updStatus", "updLast", "updNext", "updAutoToggle", "exportType", "importJSONFile", "importCSVFile", "importReport", "adminStats", "tiersTable", "pubRev", "toast", "selfcheckReport"];
  const md = IDS.filter(i => !document.getElementById(i)); add("DOM critique (" + (IDS.length - md.length) + "/" + IDS.length + ")", md.length === 0, md.join(", ") || "tous présents");
  const FNS = ["handleLogin", "logout", "showSection", "saveDiagnostic", "analyzeDiagnostic", "MD_generatePDF", "MD_exportJSON", "MD_importJSON", "MD_forceUpdate", "MD_setAuto", "MD_publishToTiers", "tierGrant", "tierRevoke", "MD_amplifyIfNeeded", "MD_selfCheck", "MD_runMaintenance", "MD_integrateNextBatch", "MD_fillBrands", "MD_bootBase", "MD_repairBase"];
  const mf = FNS.filter(f => typeof window[f] !== "function"); add("Fonctions (" + (FNS.length - mf.length) + "/" + FNS.length + ")", mf.length === 0, mf.join(", ") || "toutes présentes");
  add("Identifiants masqués intègres", MD_deob(MD_ADMIN_USER).length === 5 && MD_deob(MD_ADMIN_PWD).length === 10 && MD_deob(MD_TIER_PWD).length === 8, "déchiffrement valide");
  const mega = MegaBase.get(); add("Base chargée", !!mega, mega ? "source : " + (window.MD_BOOT_SOURCE || "runtime") : "ABSENTE");
  const bi = MD_batchInfo();
  if (mega) {
    const nb = Object.keys(mega.brands || {}).length; let ne = 0; Object.keys(mega.engines || {}).forEach(b => Object.keys(mega.engines[b]).forEach(m => ne += mega.engines[b][m].length));
    const integrating = bi.remaining > 0;
    add("Marques ≥ 150", nb >= 150, nb + " marques" + (integrating ? " · intégration " + bi.integrated + "/" + bi.total : ""), integrating && nb < 150 ? "warn" : "error");
    add("Motorisations > 0", ne > 0, ne + " motorisations");
    add("Pannes > 0", Object.keys(mega.faults || {}).length > 0, Object.keys(mega.faults || {}).length + " pannes", integrating ? "warn" : "error");
    add("TSB > 0", (mega.tsb || []).length > 0, (mega.tsb || []).length + " TSB", integrating ? "warn" : "error");
    let orph = 0, by = 0, be = 0, dup = 0; const seen = {};
    for (const bid in mega.engines) for (const mn in mega.engines[bid]) { const model = mega.brands[bid] && mega.brands[bid].models ? mega.brands[bid].models[mn] : null; for (const e of mega.engines[bid][mn]) { if (!e.code || !e.fuel || !e.power) be++; if (e.years && e.years[0] > e.years[1]) by++; if (model && e.years && (e.years[0] < model.years[0] - 1 || e.years[1] > model.years[1] + 1)) by++; const k = bid + "|" + mn + "|" + e.code + "|" + e.power; if (seen[k]) dup++; seen[k] = 1; (e.faults || []).forEach(fid => { if (!mega.faults[fid]) orph++; }); } }
    add("Moteurs valides", be === 0, be + " invalide(s)"); add("Années cohérentes", by === 0, by + " incohérente(s)"); add("Doublons moteurs", dup === 0, dup + " doublon(s)"); add("Références pannes", orph === 0, orph + " orphelin(s)");
    let bt = 0; (mega.tsb || []).forEach(t => (t.brands || []).forEach(b => { if (!mega.brands[b]) bt++; })); add("TSB rattachés marques", bt === 0, bt + " hors catalogue", "warn");
    add("Amplification à jour", mega.ampVersion === MD_AMP_VERSION, "v" + (mega.ampVersion || 0) + "/v" + MD_AMP_VERSION);
  }
  add("localStorage", (() => { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return true; } catch (e) { return false; } })(), "ok");
  add("IndexedDB", "indexedDB" in window, "indexedDB" in window ? "disponible" : "absent", "warn");
  add("Firebase", !!db, db ? "connecté" : "repli local", "warn");
  add("Service Worker", "serviceWorker" in navigator, "supporté", "warn");
  const errs = checks.filter(c => !c.ok && c.level === "error"), warns = checks.filter(c => !c.ok && c.level === "warn");
  const score = Math.round(100 * checks.filter(c => c.ok).length / checks.length);
  const r = { ts: Date.now(), score, ok: errs.length === 0, errors: errs.length, warnings: warns.length, checks };
  try { const log = JSON.parse(localStorage.getItem("mondiag_selfcheck_log") || "[]"); log.unshift(r); if (log.length > 20) log.length = 20; localStorage.setItem("mondiag_selfcheck_log", JSON.stringify(log)); } catch (e) {}
  return r;
}
async function MD_renderSelfCheck() {
  const r = await MD_selfCheck(), el = document.getElementById("selfcheckReport"); if (!el) return r;
  let h = '<div class="alert ' + (r.ok ? "alert-success" : "alert-danger") + '">Score intégrité : <b>' + r.score + "%</b> — " + (r.ok ? "✅ Aucune erreur bloquante" : "❌ " + r.errors + " erreur(s)") + (r.warnings ? " · ⚠️ " + r.warnings + " avert." : "") + "</div>";
  if (!r.ok) h += '<button class="btn btn-danger" onclick="MD_repairBase()">🛠️ Réparer la base</button>';
  h += '<ul style="margin-left:18px;color:#0a2540">'; r.checks.forEach(c => { h += "<li>" + (c.ok ? "✅" : (c.level === "warn" ? "⚠️" : "❌")) + " <b>" + esc(c.name) + "</b> : " + esc(c.info) + "</li>"; });
  el.innerHTML = h + "</ul>"; return r;
}
window.MD_selfCheck = MD_selfCheck; window.MD_renderSelfCheck = MD_renderSelfCheck;

/* ============================================================
   BOOT (idempotent, auto-réparation si base vide)
   ============================================================ */
function MD_bootBase() {
  if (_bootP) return _bootP;
  _bootP = (async () => {
    let mega = null, source = "none";
    try { mega = await MegaMemory.get(MEM_KEY); } catch (e) {}
    if (mega && mega.brands && Object.keys(mega.brands).length && mega.stats && mega.stats.brands > 0) source = "megamemory";
    else {
      const r = await MD_integrateNextBatch(); mega = r.mega; source = "batch";
      localStorage.setItem(KEY_LAST, String(Date.now()));
      toast("🧬 Premier lot : " + r.state.integrated + "/" + r.state.total + " fiches", 4000);
    }
    if (!mega || !mega.stats || mega.stats.brands === 0) { mega = await MD_repairBase(); source = "repair"; }
    const amp = MD_amplifyIfNeeded(mega);
    if (amp.amplified) { mega = amp.mega; try { await MegaMemory.set(MEM_KEY, mega); } catch (e) {} }
    MegaBase.inject(mega); window.MD_BOOT_SOURCE = source;
    return mega;
  })();
  return _bootP;
}
window.MD_bootBase = MD_bootBase;

/* ---------- Init ---------- */
window.addEventListener("DOMContentLoaded", async function () {
  regLoadLocal(); MD_applyIOGates(); window.__MD_IS_ADMIN = false;
  try { if (window.BroadcastChannel) { CH = new BroadcastChannel("mondiag_v1"); CH.onmessage = ev => { const m = ev.data || {}; if (m.t === "reg" && isAdmin) regLoad().then(() => { renderTiers(); renderAdminStats(); }); if (m.t === "pub") MD_checkPublication(); }; } } catch (e) {}
  window.addEventListener("storage", ev => { if (ev.key === REG_KEY && isAdmin) regLoad().then(() => { renderTiers(); renderAdminStats(); }); if (ev.key === PUB_KEY) MD_checkPublication(); });
  ["loginUsername", "loginPassword"].forEach(id => { const el = document.getElementById(id); if (el) el.addEventListener("keydown", e => { if (e.key === "Enter") handleLogin(); }); });
  const mega = await MD_bootBase();
  if (mega) { MD_fillBrands(); MD_fillStats(); try { const l = JSON.parse(localStorage.getItem(HIST_KEY) || "[]"); if (l.length) currentDiagnostic = l[l.length - 1]; } catch (e) {} }
  MD_renderUpdatePanel(); MD_checkAutoUpdate(); await MD_checkPublication(); MD_renderSelfCheck();
});
