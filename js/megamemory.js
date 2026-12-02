(function (global) {
  "use strict";
  const DB_NAME = "mondiag_megamemory", STORE = "kv", LS = "mondiag_mm_";
  let dbp = null;
  function openDB() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      if (!("indexedDB" in window)) return rej(new Error("IndexedDB indisponible"));
      const r = indexedDB.open(DB_NAME, 1);
      r.onupgradeneeded = () => { if (!r.result.objectStoreNames.contains(STORE)) r.result.createObjectStore(STORE); };
      r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
    });
    return dbp;
  }
  function lsSet(k, v) { const s = JSON.stringify(v), C = 100000, n = Math.ceil(s.length / C);
    for (let i = 0; i < n; i++) localStorage.setItem(LS + k + "_" + i, s.slice(i * C, (i + 1) * C));
    localStorage.setItem(LS + k + "_n", String(n)); }
  function lsGet(k) { const n = parseInt(localStorage.getItem(LS + k + "_n") || "0", 10); if (!n) return null;
    let s = ""; for (let i = 0; i < n; i++) { const c = localStorage.getItem(LS + k + "_" + i); if (c == null) return null; s += c; }
    try { return JSON.parse(s); } catch (e) { return null; } }
  async function MM_set(k, v) { try { const d = await openDB(); await new Promise((res, rej) => { const t = d.transaction(STORE, "readwrite"); t.objectStore(STORE).put(v, k); t.oncomplete = res; t.onerror = () => rej(t.error); }); return true; } catch (e) { try { lsSet(k, v); return true; } catch (e2) { return false; } } }
  async function MM_get(k) { try { const d = await openDB(); return await new Promise((res, rej) => { const t = d.transaction(STORE, "readonly"); const r = t.objectStore(STORE).get(k); r.onsuccess = () => res(r.result || null); r.onerror = () => rej(r.error); }); } catch (e) { return lsGet(k); } }
  async function MM_del(k) { try { const d = await openDB(); await new Promise(res => { const t = d.transaction(STORE, "readwrite"); t.objectStore(STORE).delete(k); t.oncomplete = res; }); } catch (e) {}
    for (let i = 0; i < 60; i++) localStorage.removeItem(LS + k + "_" + i); localStorage.removeItem(LS + k + "_n"); }

  function MM_buildFromLocal(lb) {
    const m = { version: lb.version || "local", ampVersion: 0, brands: {}, brandsByRegion: {}, engines: lb.engines || {},
      faults: lb.faults || {}, faultsByDomain: {}, tsb: lb.tsb || [], tsbByBrand: {}, maintenance: lb.maintenance || {}, stats: {} };
    (lb.brands || []).forEach(b => { m.brands[b.id] = b; (m.brandsByRegion[b.region] = m.brandsByRegion[b.region] || []).push(b.id); });
    Object.keys(m.faults).forEach(id => { const f = m.faults[id], d = f.domain || "divers"; (m.faultsByDomain[d] = m.faultsByDomain[d] || []).push(f); });
    m.tsb.forEach(t => (t.brands || []).forEach(b => (m.tsbByBrand[b] = m.tsbByBrand[b] || []).push(t)));
    let nm = 0, ne = 0;
    Object.keys(m.brands).forEach(b => nm += Object.keys(m.brands[b].models || {}).length);
    Object.keys(m.engines).forEach(b => Object.keys(m.engines[b]).forEach(mo => ne += m.engines[b][mo].length));
    m.stats = { brands: Object.keys(m.brands).length, models: nm, engines: ne, faults: Object.keys(m.faults).length, tsb: m.tsb.length, maintenance: Object.keys(m.maintenance).length };
    return m;
  }
  async function MM_boot() {
    try { const r = await MegaBase.init(); if (r && r.brands && Object.keys(r.brands).length) { await MM_set("base", r); return { mega: r, source: "remote" }; } } catch (e) {}
    const c = await MM_get("base");
    if (c && c.brands && Object.keys(c.brands).length) return { mega: c, source: "megamemory" };
    if (global.MD_LOCALBASE) { const l = MM_buildFromLocal(global.MD_LOCALBASE); await MM_set("base", l); return { mega: l, source: "localbase" }; }
    return { mega: null, source: "none" };
  }
  global.MegaMemory = { set: MM_set, get: MM_get, del: MM_del, buildFromLocal: MM_buildFromLocal, boot: MM_boot };
})(window);
