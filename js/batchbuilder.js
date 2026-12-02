// ============================================================
// MON DIAG — BatchBuilder : construit TOUTES les fiches puis
// les intègre par LOTS DE 1500 à chaque mise à jour.
// Types de fiches : brand | model | engine | fault | tsb | maintenance
// ============================================================
(function (global) {
"use strict";
const BATCH_SIZE = 1500;
const STATE_KEY = "mondiag_batch_state";

/* ---- Familles moteurs réelles ---- */
const FAMS = {
  PureTech:[["1.2 PureTech 82","EB2",1199,82,118,"Essence"],["1.2 PureTech 110","EB2ADTD",1199,110,205,"Essence"],["1.2 PureTech 130","EB2ADTX",1199,130,230,"Essence"]],
  BlueHDi:[["1.5 BlueHDi 100","DV5RC",1499,100,250,"Diesel"],["1.5 BlueHDi 130","DV5RUC",1499,130,300,"Diesel"],["2.0 BlueHDi 180","DW10FC",1997,180,400,"Diesel"]],
  TSI:[["1.0 TSI 95","CHZD",999,95,175,"Essence"],["1.0 TSI 110","CHZD",999,110,200,"Essence"],["1.5 TSI 130","DPCA",1498,130,200,"Essence"],["1.5 TSI 150","DPCA",1498,150,250,"Essence"],["2.0 TSI 190","CZPB",1984,190,320,"Essence"]],
  TDI:[["1.6 TDI 95","DSRB",1598,95,250,"Diesel"],["2.0 TDI 150","DSRA",1968,150,340,"Diesel"],["2.0 TDI 190","DSRB",1968,190,400,"Diesel"]],
  TCe:[["1.0 TCe 100","H4D",999,100,160,"Essence"],["1.3 TCe 140","H5H",1332,140,260,"Essence"],["1.3 TCe 160","H5H",1332,160,270,"Essence"]],
  dCi:[["1.5 Blue dCi 85","K9K",1461,85,220,"Diesel"],["1.5 Blue dCi 115","K9K",1461,115,270,"Diesel"]],
  EcoBoost:[["1.0 EcoBoost 100","SFJE",999,100,170,"Essence"],["1.0 EcoBoost 125","SFJE",999,125,170,"Essence"],["1.0 EcoBoost 155","SFJE",999,155,190,"Essence"]],
  B48:[["2.0 B48 184","B48",1998,184,300,"Essence"],["2.0 B48 258","B48",1998,258,400,"Essence"]],
  B47:[["2.0 B47 150","B47",1995,150,350,"Diesel"],["2.0 B47 190","B47",1995,190,400,"Diesel"]],
  M254:[["2.0 M254 204","M254",1999,204,300,"Essence"],["2.0 M254 258","M254",1999,258,400,"Essence"]],
  OM654:[["2.0 OM654 150","OM654",1950,150,320,"Diesel"],["2.0 OM654 190","OM654",1950,190,400,"Diesel"]],
  Hybrid_Toyota:[["1.5 Hybrid 116","2NR-FXE",1490,116,120,"Hybride"],["1.8 Hybrid 140","2ZR-FXE",1798,140,185,"Hybride"],["2.0 Hybrid 184","M20A-FXS",1987,184,190,"Hybride"],["2.5 Hybrid 218","A25A-FXS",2487,218,221,"Hybride"]],
  EV:[["Électrique 136 ch","EV136",0,136,260,"Électrique"],["Électrique 156 ch","EV156",0,156,270,"Électrique"],["Électrique 204 ch","EV204",0,204,310,"Électrique"],["Électrique 286 ch","EV286",0,286,545,"Électrique"],["Électrique 340 ch","EV340",0,340,600,"Électrique"]]
};
const BRAND_FAMS = {
  peugeot:["PureTech","BlueHDi","EV"],citroen:["PureTech","BlueHDi","EV"],ds:["PureTech","BlueHDi","EV"],
  opel:["PureTech","BlueHDi","EV"],vauxhall:["PureTech","BlueHDi","EV"],fiat:["PureTech","EV"],
  alfa_romeo:["TSI","EV"],abarth:["PureTech","EV"],lancia:["PureTech","EV"],jeep:["PureTech","TDI","EV"],
  volkswagen:["TSI","TDI","EV"],audi:["TSI","TDI","EV"],seat:["TSI","TDI"],cupra:["TSI","EV"],skoda:["TSI","TDI","EV"],
  renault:["TCe","dCi","EV"],dacia:["TCe","dCi","EV"],renault_korea:["TCe","EV"],
  ford:["EcoBoost","TDI","EV"],bmw:["B48","B47","EV"],mini:["B48","EV"],alpina:["B48","B47"],
  mercedes:["M254","OM654","EV"],maybach:["M254","EV"],smart:["EV"],
  toyota:["Hybrid_Toyota","EV"],lexus:["Hybrid_Toyota","EV"],
  byd:["EV"],nio:["EV"],xpeng:["EV"],zeekr:["EV"],ora:["EV"],aion:["EV"],leapmotor:["EV"],avatr:["EV"],xiaomi:["EV"],
  tesla:["EV"],rivian:["EV"],lucid:["EV"],polestar:["EV"],vinfast:["EV"],togg:["EV"],mg:["EV"],
  hyundai:["TSI","TDI","EV"],kia:["TSI","TDI","EV"],genesis:["TSI","EV"]
};

/* ---- Pannes réelles (fiches) ---- */
const FAULTS = [
 {id:"F-M01",domain:"moteur",name:"Courroie de distribution immergée dans l'huile",severity:"CRITIQUE",freq:"Très fréquent",
  symptoms:["Voyant pression huile","Claquement moteur","Perte puissance","Fumée bleue","Codes P0016/P0522"],
  causes:["Désintégration courroie dans huile","Crépine colmatée","Huile non conforme","Intervalle dépassé"],
  fix:["Remplacement URGENT kit distribution","Nettoyage complet circuit huile","Pompe à huile neuve","Crépine neuve","Huile 0W30 C2 obligatoire"],
  cost:[800,4000],fam:["PureTech","EcoBoost","TSI"],fuel:["Essence"],dtc:["P0016","P0520","P0522"]},
 {id:"F-M02",domain:"moteur",name:"Bougies d'allumage défectueuses (TSB Stellantis 21.07.2026)",severity:"Élevée",freq:"Fréquent",
  symptoms:["Voyant moteur","Ratés allumage","À-coups","Surconsommation","Codes P0300-P0304"],
  causes:["Écartement électrode incorrect usine"],fix:["Remplacement GRATUIT 4 bougies (TSB)","Bougies NGK/Bosch spécifiques"],
  cost:[0,200],fam:["PureTech"],fuel:["Essence"],dtc:["P0300","P0301","P0302","P0303","P0304"]},
 {id:"F-M03",domain:"moteur",name:"Turbo géométrie variable grippé",severity:"Élevée",freq:"Fréquent",
  symptoms:["Perte puissance","Mode dégradé","Sifflement","Codes P0299/P2563"],
  causes:["Encrassement géométrie","Actionneur HS","Fuite dépression"],fix:["Nettoyage géométrie","Remplacement turbo","Contrôle dépression"],
  cost:[500,1800],fam:["BlueHDi","TDI","dCi","EcoBoost"],fuel:["Diesel","Essence"],dtc:["P0299","P2563","P2262"]},
 {id:"F-M04",domain:"moteur",name:"Consommation huile excessive (segments)",severity:"Élevée",freq:"Fréquent",
  symptoms:["Baisse niveau huile","Fumée bleue","Voyant huile"],causes:["Segments usés","Joints queues soupape"],
  fix:["Test compression","Remplacement segments","Réfection moteur"],cost:[1500,5000],fam:["TSI","M254","B48"],fuel:["Essence"],dtc:[]},
 {id:"F-M05",domain:"moteur",name:"Chaîne de distribution allongée",severity:"CRITIQUE",freq:"Moyen",
  symptoms:["Bruit chaîne à froid","Code P0016","Ratés","Calage"],causes:["Allongement chaîne","Tendeur HS","Guides usés"],
  fix:["Remplacement kit chaîne complet","Tendeur + guides neufs"],cost:[1200,3500],fam:["TSI","B48","M254"],fuel:["Essence","Diesel"],dtc:["P0016","P0017"]},
 {id:"F-M06",domain:"moteur",name:"Joint de culasse défaillant",severity:"CRITIQUE",freq:"Moyen",
  symptoms:["Surchauffe","LDR qui baisse","Fumée blanche","Mayonnaise huile"],causes:["Surchauffe répétée","Vieillissement joint"],
  fix:["Remplacement joint culasse","Rectification culasse","Contrôle planéité"],cost:[1200,3000],fam:["*"],fuel:["Essence","Diesel"],dtc:["P0217"]},
 {id:"F-E01",domain:"emission",name:"Système AdBlue défaillant",severity:"Élevée",freq:"Très fréquent",
  symptoms:["Voyant AdBlue","Compte à rebours démarrage","Codes P2458/P249C"],
  causes:["Pompe AdBlue cristallisée","Injecteur urée bouché","Capteur NOx HS"],
  fix:["Remplacement pompe AdBlue","Injecteur urée neuf","Capteur NOx neuf","Réinitialisation système"],
  cost:[400,1500],fam:["BlueHDi","TDI","dCi","OM654","B47"],fuel:["Diesel"],dtc:["P2458","P249C","P20EE"]},
 {id:"F-E02",domain:"emission",name:"FAP/DPF colmaté",severity:"Élevée",freq:"Fréquent",
  symptoms:["Voyant FAP","Mode dégradé","Régénération impossible","Code P2463"],
  causes:["Conduite urbaine","Capteur pression HS","Encrassement suies"],
  fix:["Régénération forcée","Nettoyage FAP","Remplacement FAP","Capteur pression neuf"],
  cost:[200,2500],fam:["BlueHDi","TDI","dCi","OM654","B47"],fuel:["Diesel"],dtc:["P2463","P2002","P244B"]},
 {id:"F-E03",domain:"emission",name:"Vanne EGR encrassée",severity:"Moyenne",freq:"Fréquent",
  symptoms:["Ralenti instable","Fumée noire","Code P0401"],causes:["Encrassement suies","Actionneur HS"],
  fix:["Nettoyage vanne EGR","Remplacement vanne"],cost:[200,700],fam:["BlueHDi","TDI","dCi","OM654"],fuel:["Diesel"],dtc:["P0401","P0402"]},
 {id:"F-E04",domain:"emission",name:"Sonde lambda défaillante",severity:"Moyenne",freq:"Fréquent",
  symptoms:["Surconsommation","Voyant moteur","Codes P0130-P0167"],causes:["Sonde vieillissante","Faisceau endommagé"],
  fix:["Test valeurs temps réel","Remplacement sonde"],cost:[150,400],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0130","P0135","P0171"]},
 {id:"F-E05",domain:"emission",name:"Catalyseur colmaté / détruit",severity:"Élevée",freq:"Moyen",
  symptoms:["Perte puissance","Code P0420","Odeur soufre","Échec CT"],causes:["Imbrûlés répétés","Vieillissement"],
  fix:["Remplacement catalyseur","Correction cause amont (allumage/injection)"],cost:[500,2000],fam:["*"],fuel:["Essence","Hybride"],dtc:["P0420","P0430"]},
 {id:"F-T01",domain:"transmission",name:"Boîte EAT6/EAT8 à-coups et mécatronique",severity:"Moyenne",freq:"Fréquent",
  symptoms:["À-coups à froid","Vibrations","Code P1735"],causes:["Huile boîte usée","Mécatronique HS","Logiciel TCM obsolète"],
  fix:["Mise à jour TCM","Vidange boîte ATF AW-1","Remplacement mécatronique"],cost:[200,4000],fam:["*"],fuel:["*"],dtc:["P1735","P0700"]},
 {id:"F-T02",domain:"transmission",name:"Boîte DSG7 (DQ200) mécatronique",severity:"Élevée",freq:"Très fréquent",
  symptoms:["À-coups","Perte rapport","Mode dégradé","Code P1735"],causes:["Mécatronique DQ200 HS"],
  fix:["Remplacement mécatronique","Vidange boîte DSG"],cost:[1500,3500],fam:["TSI","TDI"],fuel:["*"],dtc:["P1735"]},
 {id:"F-T03",domain:"transmission",name:"Boîte Powershift mécatronique (RAPPEL Ford)",severity:"CRITIQUE",freq:"Rappel",
  symptoms:["À-coups","Perte de mouvement","Immobilisation"],causes:["Mécatronique Powershift HS"],
  fix:["REMPLACEMENT GRATUIT mécatronique (rappel)"],cost:[0,0],fam:["EcoBoost","TDI"],fuel:["*"],dtc:["P1735"]},
 {id:"F-T04",domain:"transmission",name:"Boîte EDC (Renault) mécatronique",severity:"Élevée",freq:"Fréquent",
  symptoms:["À-coups","Perte rapport","Voyant boîte"],causes:["Mécatronique EDC HS","Embrayage double usé"],
  fix:["Remplacement mécatronique","Embrayage double neuf"],cost:[1000,3000],fam:["TCe","dCi"],fuel:["*"],dtc:["P1735"]},
 {id:"F-T05",domain:"transmission",name:"Boîte ZF8 à-coups / huile usée",severity:"Moyenne",freq:"Moyen",
  symptoms:["À-coups à froid","Passages brutaux"],causes:["Huile ZF8 usée","Logiciel TCM"],
  fix:["Vidange boîte ZF8 (huile LifeGuard 8)","Mise à jour TCM"],cost:[300,900],fam:["B48","B47","M254","OM654"],fuel:["*"],dtc:[]},
 {id:"F-EL01",domain:"electrique",name:"Chargeur embarqué (OBC) défaillant",severity:"Élevée",freq:"Moyen",
  symptoms:["Charge AC impossible","Voyant charge","Charge très lente"],causes:["OBC HS","Fusible OBC","Prise Type2 usée"],
  fix:["Remplacement OBC","Contrôle prise/câble","Test sur autre borne"],cost:[500,2500],fam:["EV"],fuel:["Électrique","Hybride"],dtc:[]},
 {id:"F-EL02",domain:"electrique",name:"Batterie 12V auxiliaire HS",severity:"Moyenne",freq:"Très fréquent",
  symptoms:["Véhicule ne démarre pas","Multiples voyants","Électronique instable"],causes:["Batterie 12V usée (3-5 ans)","DC-DC HS"],
  fix:["Remplacement batterie 12V","Test DC-DC converter"],cost:[150,600],fam:["EV","Hybrid_Toyota"],fuel:["Électrique","Hybride"],dtc:[]},
 {id:"F-EL03",domain:"electrique",name:"Défaut DC-DC converter",severity:"Élevée",freq:"Moyen",
  symptoms:["Batterie 12V ne charge pas","Panne électronique"],causes:["DC-DC HS"],fix:["Remplacement DC-DC"],cost:[500,2000],fam:["EV"],fuel:["Électrique"],dtc:[]},
 {id:"F-B01",domain:"batterie",name:"Défaut batterie haute tension / cellules",severity:"CRITIQUE",freq:"Moyen",
  symptoms:["Perte autonomie","Voyant batterie","Charge impossible","Codes P0A08/P0A1F"],
  causes:["Cellules déséquilibrées","BMS HS","Refroidissement batterie HS","Contacteurs HS"],
  fix:["Diagnostic HV constructeur","Équilibrage cellules","Remplacement module/batterie","Mise à jour BMS"],
  cost:[2000,30000],fam:["EV","Hybrid_Toyota"],fuel:["Électrique","Hybride"],dtc:["P0A08","P0A09","P0A0F","P0A1F"]},
 {id:"F-B02",domain:"batterie",name:"Risque incendie batterie LG (RAPPEL Bolt)",severity:"CRITIQUE",freq:"Rappel",
  symptoms:["Odeur brûlé","Fumée","Voyant batterie"],causes:["Cellules LG Chem défectueuses"],
  fix:["REMPLACEMENT GRATUIT batterie (rappel)","Ne pas charger à 100%","Stationner extérieur"],cost:[0,0],fam:["EV"],fuel:["Électrique"],dtc:[]},
 {id:"F-B03",domain:"batterie",name:"Système thermique batterie défaillant",severity:"Élevée",freq:"Moyen",
  symptoms:["Charge lente","Perte puissance par chaud/froid","Voyant température"],
  causes:["Pompe LDR HS","Radiateur batterie","Capteur température"],fix:["Remplacement pompe","Contrôle circuit thermique"],
  cost:[400,2000],fam:["EV","Hybrid_Toyota"],fuel:["Électrique","Hybride"],dtc:[]}
];

/* ---- TSB / Rappels réels ---- */
const TSBS = [
 {id:"TSB-001",ref:"PSA-STELLANTIS-2020-012",type:"Rappel",brands:["peugeot","citroen","ds","opel","vauxhall"],families:["PureTech"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2020-06-15",action:"Remplacement kit distribution + nettoyage circuit huile. Huile 0W30 C2 obligatoire."},
 {id:"TSB-002",ref:"STELLANTIS-TSB-2026-07-21-001",type:"TSB",brands:["peugeot","citroen","ds","opel","fiat","alfa_romeo","jeep","abarth","lancia"],families:["PureTech"],issue:"Bougies défectueuses",severity:"Élevée",date:"2026-07-21",action:"Remplacement GRATUIT 4 bougies NGK/Bosch."},
 {id:"TSB-003",ref:"FORD-SSM-2020-001",type:"Rappel",brands:["ford"],families:["EcoBoost"],issue:"Courroie wet belt dans huile",severity:"CRITIQUE",date:"2020-03-10",action:"Remplacement courroie. Huile Ford WSS-M2C948-B."},
 {id:"TSB-004",ref:"BMW-2019-012",type:"Rappel",brands:["bmw","mini"],families:["B47"],issue:"Refroidisseur EGR fissuré - risque incendie",severity:"CRITIQUE",date:"2019-08-15",action:"REMPLACEMENT GRATUIT refroidisseur EGR."},
 {id:"TSB-005",ref:"VW-2020-015",type:"Rappel",brands:["volkswagen","audi","seat","skoda","cupra"],families:["TSI"],issue:"Courroie distribution dans huile (1.0 TSI)",severity:"CRITIQUE",date:"2020-09-15",action:"Remplacement préventif kit distribution."},
 {id:"TSB-006",ref:"FORD-SSM-2018-041",type:"Rappel",brands:["ford"],families:["EcoBoost","TDI"],issue:"Boîte Powershift mécatronique",severity:"CRITIQUE",date:"2018-06-10",action:"REMPLACEMENT GRATUIT mécatronique."},
 {id:"TSB-007",ref:"CH-2021-015",type:"Rappel",brands:["chevrolet"],families:["EV"],issue:"Risque incendie batterie LG",severity:"CRITIQUE",date:"2021-08-20",action:"REMPLACEMENT GRATUIT batterie."},
 {id:"TSB-008",ref:"TY-2023-022",type:"Rappel",brands:["toyota"],families:["EV"],issue:"Boulons roues - risque perte de roue",severity:"CRITIQUE",date:"2023-06-15",action:"Remplacement moyeux. Ne pas conduire avant intervention."},
 {id:"TSB-009",ref:"TS-2021-003",type:"Rappel",brands:["tesla"],families:["EV"],issue:"Bras suspension avant + écran MCU",severity:"Moyenne",date:"2021-11-15",action:"Remplacement bras suspension / échange MCU."},
 {id:"TSB-010",ref:"RN-2021-008",type:"Rappel",brands:["renault","dacia"],families:["TCe"],issue:"Courroie distribution dans huile",severity:"CRITIQUE",date:"2021-04-20",action:"Contrôle et remplacement préventif."},
 {id:"TSB-011",ref:"HK-2022-014",type:"Rappel",brands:["hyundai","kia","genesis"],families:["EV"],issue:"ICCU / charge 800V défaillante",severity:"Élevée",date:"2022-09-10",action:"Remplacement ICCU + mise à jour BMS."},
 {id:"TSB-012",ref:"MB-2021-022",type:"TSB",brands:["mercedes","maybach","smart"],families:["OM654"],issue:"Système AdBlue / capteur NOx",severity:"Élevée",date:"2021-05-18",action:"Remplacement module AdBlue / capteur NOx."}
];

/* ---- Plans d'entretien jusqu'à 200 000 km ---- */
const MAINT = {
 Essence:{interval_km:30000,interval_months:24,oil:"5W30 C3",services:[
  [30000,["Vidange huile","Filtre à huile","Contrôle niveaux"],[150,250]],
  [60000,["Vidange + filtres","Filtre à air","Filtre habitacle","Bougies","Contrôle freins"],[300,500]],
  [90000,["Vidange + filtres","Contrôle courroie accessoire"],[200,350]],
  [120000,["Vidange + filtres","Liquide de frein","Courroie accessoire","Diagnostic"],[400,700]],
  [150000,["Vidange + filtres","Bougies","Contrôle distribution"],[350,600]],
  [180000,["Vidange + filtres","Liquide refroidissement","Amortisseurs contrôle"],[400,800]],
  [200000,["Vidange complète","Courroie distribution","Pompe à eau"],[800,1500]]]},
 Diesel:{interval_km:30000,interval_months:24,oil:"5W30 C3 Low SAPS",services:[
  [30000,["Vidange","Filtres huile + gazole","Contrôle niveaux"],[180,280]],
  [60000,["Vidange + filtres","Filtre à air","Filtre habitacle"],[350,550]],
  [90000,["Vidange + filtres","Contrôle FAP/EGR"],[250,450]],
  [120000,["Vidange + filtres","Liquide de frein","Diagnostic complet"],[450,800]],
  [150000,["Vidange + filtres","Contrôle courroie distribution"],[350,600]],
  [180000,["Vidange + filtres","Nettoyage FAP","Liquide refroidissement"],[500,1000]],
  [200000,["Vidange complète","Courroie distribution","Pompe à eau","Injecteurs contrôle"],[1000,2000]]]},
 Hybride:{interval_km:30000,interval_months:24,oil:"0W20",services:[
  [30000,["Vidange","Filtre huile","Contrôle batterie HV"],[150,250]],
  [60000,["Vidange + filtres","Bougies","Contrôle HV"],[300,500]],
  [120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[400,700]],
  [180000,["Vidange + filtres","Liquide refroidissement HV"],[450,850]],
  [200000,["Vidange complète","Contrôle batterie HV","Courroie"],[600,1200]]]},
 Électrique:{interval_km:30000,interval_months:24,oil:"N/A",services:[
  [30000,["Contrôle général","Liquide de frein","Filtre habitacle"],[100,200]],
  [60000,["Contrôle batterie HV","Liquide refroidissement","Filtre habitacle"],[150,300]],
  [120000,["Diagnostic batterie","Liquide de frein","Filtre habitacle"],[200,400]],
  [180000,["Diagnostic batterie approfondi","Liquide refroidissement"],[250,500]],
  [200000,["Contrôle majeur","Tous fluides","Diagnostic complet"],[300,600]]]},
 "Hybride rechargeable":{interval_km:30000,interval_months:24,oil:"0W20",services:[
  [30000,["Vidange","Filtre huile","Contrôle batterie HV"],[160,260]],
  [60000,["Vidange + filtres","Bougies","Contrôle HV + chargeur"],[320,520]],
  [120000,["Vidange + filtres","Liquide de frein","Diagnostic HV"],[420,720]],
  [200000,["Vidange complète","Contrôle batterie HV","Courroie"],[650,1250]]]},
 GPL:{interval_km:30000,interval_months:24,oil:"5W30 C3",services:[
  [30000,["Vidange","Filtre huile","Contrôle système GPL"],[170,270]],
  [60000,["Vidange + filtres","Filtre GPL","Bougies"],[330,530]],
  [120000,["Vidange + filtres","Contrôle réservoir GPL","Liquide frein"],[450,750]],
  [200000,["Vidange complète","Révision GPL complète","Distribution"],[900,1600]]]}
};

/* ---- Corrélation pannes ↔ moteur ---- */
function faultsFor(e){
  const out=[];
  FAULTS.forEach(f=>{
    const famOk=f.fam.includes("*")||f.fam.includes(e.family);
    const fuelOk=f.fuel.includes("*")||f.fuel.includes(e.fuel);
    if(famOk&&fuelOk) out.push(f.id);
  });
  return out;
}

/* ---- Génère TOUTES les fiches (catalogue complet) ---- */
function buildAllCards(){
  const cards=[];
  const catalog=global.MD_CATALOG180||[];
  catalog.forEach(b=>{
    cards.push({type:"brand",key:"B:"+b.id,data:{id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}}});
    Object.keys(b.models).forEach(mn=>{
      const m=b.models[mn];
      cards.push({type:"model",key:"M:"+b.id+":"+mn,data:{brand:b.id,name:mn,years:m.years,segment:m.segment,phase:m.phase}});
      const seg=(m.segment||"").toLowerCase();
      const fams=BRAND_FAMS[b.id]||[];
      const list=[];
      fams.forEach(fk=>{
        (FAMS[fk]||[]).forEach(v=>{
          const fuel=v[5];
          if(seg.includes("électrique")&&fuel!=="Électrique")return;
          if(seg.includes("hybride")&&fuel!=="Hybride"&&fuel!=="Électrique")return;
          if(!seg.includes("électrique")&&!seg.includes("hybride")&&fuel==="Électrique")return;
          list.push({name:v[0],code:v[1],family:fk,fuel:fuel,displacement:v[2],power:v[3],torque:v[4],
            years:[Math.max(2006,m.years[0]),Math.min(2027,m.years[1])],
            transmission:fuel==="Électrique"?["Réducteur 1"]:["Manuelle 6","Automatique"]});
        });
      });
      if(!list.length){
        if(seg.includes("électrique")) list.push({name:"Électrique 204 ch",code:"EV204-"+b.id.slice(0,3).toUpperCase(),family:"EV",fuel:"Électrique",displacement:0,power:204,torque:310,years:m.years.slice(),transmission:["Réducteur 1"]});
        else{
          list.push({name:"1.5 130 ch",code:"GEN150-"+b.id.slice(0,3).toUpperCase(),family:"Générique",fuel:"Essence",displacement:1498,power:130,torque:250,years:m.years.slice(),transmission:["Manuelle 6","Automatique"]});
          if(m.years[0]<=2020) list.push({name:"1.6 115 ch",code:"GEN160D-"+b.id.slice(0,3).toUpperCase(),family:"Générique",fuel:"Diesel",displacement:1598,power:115,torque:270,years:m.years.slice(),transmission:["Manuelle 6","Automatique"]});
        }
      }
      list.forEach(e=>{ e.faults=faultsFor(e); cards.push({type:"engine",key:"E:"+b.id+":"+mn+":"+e.code,data:{brand:b.id,model:mn,engine:e}}); });
    });
  });
  FAULTS.forEach(f=>cards.push({type:"fault",key:"F:"+f.id,data:f}));
  TSBS.forEach(t=>cards.push({type:"tsb",key:"T:"+t.id,data:t}));
  Object.keys(MAINT).forEach(fu=>cards.push({type:"maintenance",key:"P:"+fu,data:{fuel:fu,plan:MAINT[fu]}}));
  return cards;
}

/* ---- État du lot ---- */
function getState(){ try{return JSON.parse(localStorage.getItem(STATE_KEY))||{integrated:0,batch:0,total:0};}catch(e){return{integrated:0,batch:0,total:0};} }
function setState(s){ localStorage.setItem(STATE_KEY,JSON.stringify(s)); }

/* ---- Reconstruit la méga-base à partir des N premières fiches ---- */
function megaFromCards(cards,count){
  const m={version:"batch",ampVersion:0,brands:{},brandsByRegion:{},engines:{},faults:{},faultsByDomain:{},tsb:[],tsbByBrand:{},maintenance:{},stats:{}};
  const slice=cards.slice(0,count);
  slice.forEach(c=>{
    if(c.type==="brand"){ const b=c.data; m.brands[b.id]={id:b.id,name:b.name,country:b.country,group:b.group,region:b.region,models:{}};
      (m.brandsByRegion[b.region]=m.brandsByRegion[b.region]||[]).push(b.id); m.engines[b.id]={}; }
    else if(c.type==="model"){ const d=c.data; if(m.brands[d.brand]) m.brands[d.brand].models[d.name]={years:d.years,segment:d.segment,phase:d.phase}; }
    else if(c.type==="engine"){ const d=c.data; if(!m.engines[d.brand])m.engines[d.brand]={}; (m.engines[d.brand][d.model]=m.engines[d.brand][d.model]||[]).push(d.engine); }
    else if(c.type==="fault"){ m.faults[c.data.id]=c.data; (m.faultsByDomain[c.data.domain]=m.faultsByDomain[c.data.domain]||[]).push(c.data); }
    else if(c.type==="tsb"){ m.tsb.push(c.data); (c.data.brands||[]).forEach(b=>(m.tsbByBrand[b]=m.tsbByBrand[b]||[]).push(c.data)); }
    else if(c.type==="maintenance"){ m.maintenance[c.data.fuel]=c.data.plan; }
  });
  let nm=0,ne=0;
  Object.keys(m.brands).forEach(b=>nm+=Object.keys(m.brands[b].models).length);
  Object.keys(m.engines).forEach(b=>Object.keys(m.engines[b]).forEach(mo=>ne+=m.engines[b][mo].length));
  m.stats={brands:Object.keys(m.brands).length,models:nm,engines:ne,faults:Object.keys(m.faults).length,tsb:m.tsb.length,maintenance:Object.keys(m.maintenance).length};
  return m;
}

/* ---- Intègre le PROCHAIN lot de 1500 ---- */
async function MD_integrateNextBatch(){
  const cards=buildAllCards();
  const st=getState();
  st.total=cards.length;
  if(st.integrated>=cards.length){ setState(st); return {done:true,added:0,state:st,mega:megaFromCards(cards,cards.length)}; }
  const next=Math.min(st.integrated+BATCH_SIZE,cards.length);
  const added=next-st.integrated;
  st.integrated=next; st.batch++;
  setState(st);
  const mega=megaFromCards(cards,next);
  if(global.MegaMemory) await MegaMemory.set("base",mega);
  if(global.MegaBase) MegaBase.inject(mega);
  return {done:next>=cards.length,added:added,state:st,mega:mega};
}

/* ---- Intègre TOUT d'un coup (admin) ---- */
async function MD_integrateAll(){
  const cards=buildAllCards();
  const st={integrated:cards.length,batch:Math.ceil(cards.length/BATCH_SIZE),total:cards.length};
  setState(st);
  const mega=megaFromCards(cards,cards.length);
  if(global.MegaMemory) await MegaMemory.set("base",mega);
  if(global.MegaBase) MegaBase.inject(mega);
  return {done:true,added:cards.length,state:st,mega:mega};
}

function MD_batchInfo(){ const cards=buildAllCards(); const st=getState(); st.total=cards.length;
  return {integrated:st.integrated,total:cards.length,batch:st.batch,batchesTotal:Math.ceil(cards.length/BATCH_SIZE),
    remaining:Math.max(0,cards.length-st.integrated),percent:cards.length?Math.round(100*st.integrated/cards.length):0}; }

global.MD_BATCH_SIZE=BATCH_SIZE;
global.MD_integrateNextBatch=MD_integrateNextBatch;
global.MD_integrateAll=MD_integrateAll;
global.MD_batchInfo=MD_batchInfo;
})(window);
