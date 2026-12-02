// ============================================================
// MON DIAG — MegaLoader : charge & fusionne la méga-base modulaire
// ============================================================
(function (global) {
  "use strict";

  const BASE = "data/";
  const CACHE_KEY = "mondiag_megabase_v1";
  const CACHE_TTL = 24 * 60 * 60 * 1000; // 24h

  let MEGA = null;

  async function fetchJSON(rel) {
    const res = await fetch(BASE + rel, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status + " sur " + rel);
    return res.json();
  }

  async function loadIndex() {
    return fetchJSON("index.json");
  }

  function fromCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (Date.now() - parsed.ts > CACHE_TTL) return null;
      return parsed.mega;
    } catch (e) { return null; }
  }

  function toCache(mega) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), mega })); }
    catch (e) { /* quota dépassé : on ignore, le réseau prendra le relais */ }
  }

  // Fusionne tous les fichiers région/domaine en une structure unique indexée
  function fuse(index) {
    const mega = {
      version: index.version,
      brands: {},          // id -> brand
      brandsByRegion: {},  // region -> [ids]
      engines: {},         // brandId -> { modelName -> [engines] }
      faults: {},          // faultId -> fault
      faultsByDomain: {},  // domain -> [faults]
      tsb: [],             // tous les TSB
      tsbByBrand: {},      // brandId -> [tsb]
      maintenance: {},     // fuel -> plan
      stats: index.stats
    };
    return mega;
  }

  async function build() {
    const cached = fromCache();
    if (cached) { MEGA = cached; return MEGA; }

    const index = await loadIndex();
    const mega = fuse(index);

    // Chargement parallèle de tous les fichiers
    const entries = Object.keys(index.files);
    const results = await Promise.all(entries.map(rel => fetchJSON(rel).then(o => [rel, o])));

    for (const [rel, obj] of results) {
      if (rel.startsWith("brands/")) {
        const reg = obj.region;
        mega.brandsByRegion[reg] = [];
        for (const b of obj.brands) {
          mega.brands[b.id] = b;
          mega.brandsByRegion[reg].push(b.id);
        }
      } else if (rel.startsWith("engines/")) {
        for (const bid in obj.engines) mega.engines[bid] = obj.engines[bid];
      } else if (rel.startsWith("faults/")) {
        mega.faultsByDomain[obj.domain] = obj.faults;
        for (const f of obj.faults) mega.faults[f.id] = f;
      } else if (rel.startsWith("tsb/")) {
        for (const t of obj.tsb) {
          mega.tsb.push(t);
          for (const bid of t.brands) {
            (mega.tsbByBrand[bid] = mega.tsbByBrand[bid] || []).push(t);
          }
        }
      } else if (rel.startsWith("maintenance/")) {
        mega.maintenance[obj.fuel] = obj.plan;
      }
    }

    toCache(mega);
    MEGA = mega;
    return MEGA;
  }

  // ---------- API publique ----------
  const api = {
    async init() { return MEGA || build(); },
    get() { return MEGA; },
    brands() { return MEGA ? Object.values(MEGA.brands) : []; },
    brand(id) { return MEGA ? MEGA.brands[id] : null; },
    models(id) { const b = api.brand(id); return b ? b.models : {}; },
    engines(brandId, modelName) {
      return (MEGA && MEGA.engines[brandId] && MEGA.engines[brandId][modelName]) || [];
    },
    faultsForEngine(engine) {
      if (!MEGA || !engine) return [];
      return (engine.faults || []).map(fid => MEGA.faults[fid]).filter(Boolean);
    },
    tsbForBrand(brandId) { return (MEGA && MEGA.tsbByBrand[brandId]) || []; },
    maintenanceForFuel(fuel) { return (MEGA && MEGA.maintenance[fuel]) || null; },
    search(query) {
      if (!MEGA) return [];
      const q = query.toLowerCase();
      const hits = [];
      for (const b of api.brands()) {
        if (b.name.toLowerCase().includes(q)) hits.push({ type: "brand", id: b.id, label: b.name });
        for (const mn in b.models) {
          if (mn.toLowerCase().includes(q)) hits.push({ type: "model", id: b.id + "/" + mn, label: b.name + " " + mn });
        }
      }
      return hits.slice(0, 50);
    },
    stats() { return MEGA ? MEGA.stats : null; }
  };

  global.MegaBase = api;
})(window);
