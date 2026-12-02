// ============================================================
// MON DIAG — MegaMemory : stockage local persistant haute capacité
//  • IndexedDB (méga-mémoire, plusieurs Mo) avec repli localStorage chunké
//  • Sert de BASE LOCALE hors-ligne (180 marques) + cache de la base distante
// ============================================================
(function (global) {
  "use strict";
  const DB_NAME = "mondiag_megamemory";
  const STORE = "kv";
  const LS_PREFIX = "mondiag_mm_";
  let dbPromise = null;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("IndexedDB indisponible"));
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const d = req.result;
        if (!d.objectStoreNames.contains(STORE)) d.createObjectStore(STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  // ---- repli localStorage chunké (si IndexedDB absent) ----
  function lsSet(key, val) {
    const str = JSON.stringify(val);
    const CH = 100000;
    localStorage.removeItem(key);
    const n = Math.ceil(str.length / CH);
    for (let i = 0; i < n; i++) localStorage.setItem(LS_PREFIX + key + "_" + i, str.slice(i * CH, (i + 1) * CH));
    localStorage.setItem(LS_PREFIX + key + "_n", String(n));
  }
  function lsGet(key) {
    const n = parseInt(localStorage.getItem(LS_PREFIX + key + "_n") || "0", 10);
    if (!n) return null;
    let str = "";
    for (let i = 0; i < n; i++) { const c = localStorage.getItem(LS_PREFIX + key + "_" + i); if (c == null) return null; str += c; }
    try { return JSON.parse(str); } catch (e) { return null; }
  }

  async function MM_set(key, val) {
    try { const d = await openDB(); await new Promise((res, rej) => { const tx = d.transaction(STORE, "readwrite"); tx.objectStore(STORE).put(val, key); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); return true; }
    catch (e) { try { lsSet(key, val); return true; } catch (e2) { return false; } }
  }
  async function MM_get(key) {
    try { const d = await openDB(); return await new Promise((res, rej) => { const tx = d.transaction(STORE, "readonly"); const r = tx.objectStore(STORE).get(key); r.onsuccess = () => res(r.result || null); r.onerror = () => rej(r.error); }); }
    catch (e) { return lsGet(key); }
  }
  async function MM_del(key) {
    try { const d = await openDB(); await new Promise(res => { const tx = d.transaction(STORE, "readwrite"); tx.objectStore(STORE).delete(key); tx.oncomplete = res; }); } catch (e) {}
    for (let i = 0; i < 50; i++) localStorage.removeItem(LS_PREFIX + key + "_" + i);
    localStorage.removeItem(LS_PREFIX + key + "_n");
  }

  // ---- Construit une méga-base fusionnée depuis la base locale embarquée ----
  function MM_buildFromLocal(lb) {
    const mega = { version: lb.version || "local", brands: {}, brandsByRegion: {}, engines: lb.engines || {},
      faults: lb.faults || {}, faultsByDomain: {}, tsb: lb.tsb || [], tsbByBrand: {}, maintenance: lb.maintenance || {}, stats: {} };
    (lb.brands || []).forEach(b => {
      mega.brands[b.id] = b;
      (mega.brandsByRegion[b.region] = mega.brandsByRegion[b.region] || []).push(b.id);
    });
    Object.keys(mega.faults).forEach(fid => { const f = mega.faults[fid]; const dom = f.domain || "divers"; (mega.faultsByDomain[dom] = mega.faultsByDomain[dom] || []).push(f); });
    mega.tsb.forEach(t => (t.brands || []).forEach(bid => { (mega.tsbByBrand[bid] = mega.tsbByBrand[bid] || []).push(t); }));
    let nm = 0, ne = 0;
    Object.keys(mega.brands).forEach(bid => { nm += Object.keys(mega.brands[bid].models || {}).length; });
    Object.keys(mega.engines).forEach(bid => Object.keys(mega.engines[bid]).forEach(mn => { ne += mega.engines[bid][mn].length; }));
    mega.stats = { brands: Object.keys(mega.brands).length, models: nm, engines: ne, faults: Object.keys(mega.faults).length, tsb: mega.tsb.length, maintenance: Object.keys(mega.maintenance).length };
    return mega;
  }

  // ---- Bootstrap : distante → méga-mémoire → base locale embarquée ----
  async function MM_boot() {
    // 1) base distante (MegaBase) si disponible
    try {
      const remote = await MegaBase.init();
      if (remote && remote.brands && Object.keys(remote.brands).length) {
        await MM_set("base", remote);           // persiste en méga-mémoire
        return { mega: remote, source: "remote" };
      }
    } catch (e) { /* hors-ligne */ }
    // 2) méga-mémoire IndexedDB
    const cached = await MM_get("base");
    if (cached && cached.brands && Object.keys(cached.brands).length) return { mega: cached, source: "megamemory" };
    // 3) base locale embarquée (180 marques)
    if (global.MD_LOCALBASE) {
      const local = MM_buildFromLocal(global.MD_LOCALBASE);
      await MM_set("base", local);
      return { mega: local, source: "localbase" };
    }
    return { mega: null, source: "none" };
  }

  global.MegaMemory = { set: MM_set, get: MM_get, del: MM_del, buildFromLocal: MM_buildFromLocal, boot: MM_boot };
})(window);
