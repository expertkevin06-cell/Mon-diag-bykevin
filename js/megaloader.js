(function (global) {
  "use strict";
  const BASE = "data/";
  const CACHE_KEY = "mondiag_megabase_v1";
  const CACHE_TTL = 24 * 60 * 60 * 1000;
  let MEGA = null;

  async function fetchJSON(rel) {
    const res = await fetch(BASE + rel, { cache: "no-store" });
    if (!res.ok) throw new Error("HTTP " + res.status + " sur " + rel);
    return res.json();
  }
  function fromCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (Date.now() - p.ts > CACHE_TTL) return null;
      return p.mega;
    } catch (e) { return null; }
  }
  function toCache(mega) {
    try { localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), mega })); } catch (e) {}
  }
  function fuse(index) {
    return { version: index.version, brands: {}, brandsByRegion: {}, engines: {}, faults: {},
      faultsByDomain: {}, tsb: [], tsbByBrand: {}, maintenance: {}, stats: index.stats };
  }
  async function build() {
    const cached = fromCache();
    if (cached) { MEGA = cached; return MEGA; }
    const index = await fetchJSON("index.json");
    const mega = fuse(index);
    const rels = Object.keys(index.files);
    const results = await Promise.all(rels.map(rel => fetchJSON(rel).then(o => [rel, o])));
    for (const [rel, obj] of results) {
      if (rel.startsWith("brands/")) {
        const reg = obj.region; mega.brandsByRegion[reg] = [];
        for (const b of obj.brands) { mega.brands[b.id] = b; mega.brandsByRegion[reg].push(b.id); }
      } else if (rel.startsWith("engines/")) {
        for (const bid in obj.engines) mega.engines[bid] = obj.engines[bid];
      } else if (rel.startsWith("faults/")) {
        mega.faultsByDomain[obj.domain] = obj.faults;
        for (const f of obj.faults) mega.faults[f.id] = f;
      } else if (rel.startsWith("tsb/")) {
        for (const t of obj.tsb) { mega.tsb.push(t); for (const bid of t.brands) (mega.tsbByBrand[bid] = mega.tsbByBrand[bid] || []).push(t); }
      } else if (rel.startsWith("maintenance/")) { mega.maintenance[obj.fuel] = obj.plan; }
    }
    toCache(mega); MEGA = mega; return MEGA;
  }
  const api = {
    async init() { return MEGA || build(); },
    inject(mega) { MEGA = mega; return MEGA; },
    get() { return MEGA; },
    brands() { return MEGA ? Object.values(MEGA.brands) : []; },
    brand(id) { return MEGA ? MEGA.brands[id] : null; },
    models(id) { const b = api.brand(id); return b ? b.models : {}; },
    engines(bid, mn) { return (MEGA && MEGA.engines[bid] && MEGA.engines[bid][mn]) || []; },
    faultsForEngine(e) { if (!MEGA || !e) return []; return (e.faults || []).map(id => MEGA.faults[id]).filter(Boolean); },
    tsbForBrand(bid) { return (MEGA && MEGA.tsbByBrand[bid]) || []; },
    maintenanceForFuel(f) { return (MEGA && MEGA.maintenance[f]) || null; },
    stats() { return MEGA ? MEGA.stats : null; }
  };
  global.MegaBase = api;
})(window);
