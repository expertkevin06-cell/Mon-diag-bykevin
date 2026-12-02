// ============================================================
// MON DIAG — Amplifier : enrichissement automatique des bases
//  Normalise, déduplique, complète motorisations, corrèle pannes/TSB,
//  clamp les années. S'exécute à chaque mise à jour / boot si règles changées.
// ============================================================
(function (global) {
  "use strict";
  const AMP_VERSION = 3;

  const FUEL_MAP = { e:"Essence", essence:"Essence", petrol:"Essence", d:"Diesel", diesel:"Diesel", gazole:"Diesel",
    h:"Hybride", hybrid:"Hybride", p:"Hybride rechargeable", phev:"Hybride rechargeable", b:"Électrique", ev:"Électrique",
    electrique:"Électrique", g:"GPL", gpl:"GPL" };

  const FAMILY_TABLE = {
    PureTech: [["1.2 PureTech 82","EB2",1199,82,118],["1.2 PureTech 110","EB2ADTD",1199,110,205],["1.2 PureTech 130","EB2ADTX",1199,130,230]],
    BlueHDi: [["1.5 BlueHDi 100","DV5RC",1499,100,250],["1.5 BlueHDi 130","DV5RUC",1499,130,300],["2.0 BlueHDi 180","DW10FC",1997,180,400]],
    TSI: [["1.0 TSI 95","CHZD",999,95,175],["1.0 TSI 110","CHZD",999,110,200],["1.5 TSI 130","DPCA",1498,130,200],["1.5 TSI 150","DPCA",1498,150,250]],
    TDI: [["1.6 TDI 95","DSRB",1598,95,250],["2.0 TDI 150","DSRA",1968,150,340],["2.0 TDI 190","DSRB",1968,190,400]],
    TCe: [["1.0 TCe 100","H4D",999,100,160],["1.3 TCe 140","H5H",1332,140,260]],
    dCi: [["1.5 Blue dCi 115","K9K",1461,115,270]],
    EcoBoost: [["1.0 EcoBoost 100","SFJE",999,100,170],["1.0 EcoBoost 125","SFJE",999,125,170],["1.0 EcoBoost 155","SFJE",999,155,190]],
    B48: [["2.0 B48 184","B48",1998,184,300],["2.0 B48 258","B48",1998,258,400]],
    B47: [["2.0 B47 190","B47",1995,190,400]],
    M254: [["2.0 M254 204","M254",1999,204,300]],
    OM654: [["2.0 OM654 190","OM654",1950,190,400]],
    Hybrid_Toyota: [["1.5 Hybrid 116","2NR-FXE",1490,116,120],["1.8 Hybrid 140","2ZR-FXE",1798,140,185],["2.0 Hybrid 184","M20A-FXS",1987,184,190]],
    EV_Standard: [["Électrique 136 ch","EV136",0,136,260],["Électrique 204 ch","EV204",0,204,310],["Électrique 286 ch","EV286",0,286,545]]
  };

  const FAULT_RULES = [
    { fid:"F-M01", fam:["PureTech","EcoBoost","TSI"], fuel:["Essence"] },
    { fid:"F-M02", fam:["PureTech"], fuel:["Essence"] },
    { fid:"F-M03", fam:["BlueHDi","TDI","dCi","EcoBoost"], fuel:["Diesel","Essence"] },
    { fid:"F-M04", fam:["TSI","M254","B48"], fuel:["Essence"] },
    { fid:"F-E01", fam:["BlueHDi","TDI","dCi","OM654","B47"], fuel:["Diesel"] },
    { fid:"F-E02", fam:["BlueHDi","TDI","dCi","OM654"], fuel:["Diesel"] },
    { fid:"F-E03", fam:["BlueHDi","TDI","dCi"], fuel:["Diesel"] },
    { fid:"F-T01", fam:["*"], fuel:["*"] },
    { fid:"F-T02", fam:["TSI","TDI"], fuel:["*"] },
    { fid:"F-T03", fam:["EcoBoost","TDI"], fuel:["*"] },
    { fid:"F-EL01", fam:["EV_Standard"], fuel:["Électrique"] },
    { fid:"F-EL02", fam:["EV_Standard","Hybrid_Toyota"], fuel:["Électrique","Hybride"] },
    { fid:"F-B01", fam:["EV_Standard","Hybrid_Toyota"], fuel:["Électrique","Hybride"] },
    { fid:"F-B02", fam:["EV_Standard"], fuel:["Électrique"] }
  ];

  function faultsFor(engine) {
    const out = [];
    FAULT_RULES.forEach(r => {
      const famOk = r.fam.includes("*") || r.fam.includes(engine.family);
      const fuelOk = r.fuel.includes("*") || r.fuel.includes(engine.fuel);
      if (famOk && fuelOk) out.push(r.fid);
    });
    return out;
  }

  function MD_amplify(mega) {
    const rep = { addedEngines:0, addedVariants:0, linkedFaults:0, dedupEngines:0, dedupFaults:0, dedupTsb:0, normalized:0, clampedYears:0, fixedFuel:0 };
    if (!mega || !mega.brands) return { mega, report: rep, amplified: false };

    // 1) Normalisation carburants
    for (const bid in mega.engines) for (const mn in mega.engines[bid]) mega.engines[bid][mn].forEach(e => {
      const canon = FUEL_MAP[String(e.fuel || "").toLowerCase()];
      if (canon && canon !== e.fuel) { e.fuel = canon; rep.normalized++; }
    });

    // 2) Déduplication faults / tsb
    const fseen = {}; for (const id in mega.faults) { const f = mega.faults[id]; const k = (f.name||"").toLowerCase();
      if (fseen[k]) { delete mega.faults[id]; rep.dedupFaults++; } else fseen[k] = 1; }
    const tseen = {}; mega.tsb = (mega.tsb || []).filter(t => { const k = (t.ref||"").toLowerCase(); if (tseen[k]) { rep.dedupTsb++; return false; } tseen[k] = 1; return true; });

    // 3) Parcours modèles : complétion, clamp, variantes, corrélation
    for (const bid in mega.brands) {
      const brand = mega.brands[bid];
      mega.engines[bid] = mega.engines[bid] || {};
      for (const mn in brand.models) {
        const model = brand.models[mn];
        let list = mega.engines[bid][mn] || [];
        const seg = (model.segment || "").toLowerCase();

        // complétion si vide
        if (!list.length) {
          if (seg.includes("électrique")) list.push({ name:"Électrique 204 ch", code:"EV204-" + bid.slice(0,3).toUpperCase(), family:"EV_Standard", fuel:"Électrique", displacement:0, power:204, torque:310, years:model.years.slice(), transmission:["Réducteur 1"], faults:[] });
          else {
            list.push({ name:"1.5 130 ch", code:"GEN150-" + bid.slice(0,3).toUpperCase(), family:"Générique", fuel:"Essence", displacement:1498, power:130, torque:250, years:model.years.slice(), transmission:["Manuelle 6","Automatique"], faults:[] });
            if (model.years[0] <= 2020) list.push({ name:"1.6 115 ch", code:"GEN160D-" + bid.slice(0,3).toUpperCase(), family:"Générique", fuel:"Diesel", displacement:1598, power:115, torque:270, years:model.years.slice(), transmission:["Manuelle 6","Automatique"], faults:[] });
          }
          rep.addedEngines += list.length;
        }

        // clamp années + fuel cohérent segment
        list.forEach(e => {
          if (e.years && model.years) {
            const y0 = Math.max(e.years[0], model.years[0]), y1 = Math.min(e.years[1], model.years[1]);
            if (y0 !== e.years[0] || y1 !== e.years[1]) { e.years = [y0 > y1 ? model.years[0] : y0, y0 > y1 ? model.years[1] : y1]; rep.clampedYears++; }
          }
          if (seg.includes("électrique") && e.fuel !== "Électrique") { e.fuel = "Électrique"; e.family = e.family || "EV_Standard"; rep.fixedFuel++; }
        });

        // variantes de famille manquantes
        const have = {}; list.forEach(e => have[e.code] = 1);
        list.slice().forEach(e => {
          const fam = FAMILY_TABLE[e.family];
          if (!fam) return;
          fam.forEach(v => {
            if (have[v[1]]) return;
            have[v[1]] = 1;
            list.push({ name:v[0], code:v[1], family:e.family, fuel:e.fuel, displacement:v[2], power:v[3], torque:v[4], years:(e.years||model.years).slice(), transmission:e.transmission||["Manuelle 6","Automatique"], faults:[] });
            rep.addedVariants++;
          });
        });

        // corrélation pannes
        list.forEach(e => {
          const want = faultsFor(e);
          const cur = e.faults || [];
          want.forEach(fid => { if (mega.faults[fid] && cur.indexOf(fid) < 0) { cur.push(fid); rep.linkedFaults++; } });
          e.faults = cur;
        });

        // dédup engines
        const eseen = {}; mega.engines[bid][mn] = list.filter(e => { const k = e.code + "|" + e.power; if (eseen[k]) { rep.dedupEngines++; return false; } eseen[k] = 1; return true; });
      }
    }

    // 4) Recalcule stats
    let nm = 0, ne = 0;
    Object.keys(mega.brands).forEach(b => nm += Object.keys(mega.brands[b].models || {}).length);
    Object.keys(mega.engines).forEach(b => Object.keys(mega.engines[b]).forEach(mo => ne += mega.engines[b][mo].length));
    mega.stats = { brands: Object.keys(mega.brands).length, models: nm, engines: ne, faults: Object.keys(mega.faults).length, tsb: mega.tsb.length, maintenance: Object.keys(mega.maintenance).length };
    mega.ampVersion = AMP_VERSION;

    const amplified = (rep.addedEngines + rep.addedVariants + rep.linkedFaults + rep.dedupEngines + rep.dedupFaults + rep.dedupTsb + rep.normalized + rep.clampedYears + rep.fixedFuel) > 0;
    return { mega, report: rep, amplified };
  }

  function MD_amplifyIfNeeded(mega) {
    if (!mega) return { mega: null, amplified: false, report: null };
    if (mega.ampVersion === AMP_VERSION) return { mega, amplified: false, report: null };
    return Object.assign({ amplified: true }, MD_amplify(mega));
  }

  global.MD_amplify = MD_amplify;
  global.MD_amplifyIfNeeded = MD_amplifyIfNeeded;
  global.MD_AMP_VERSION = AMP_VERSION;
})(window);
