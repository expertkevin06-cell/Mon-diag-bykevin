// ============================================================
// MON DIAG — SelfCheck : auto-vérification de l'app et des bases
// ============================================================
(function (global) {
  "use strict";
  const LOG_KEY = "mondiag_selfcheck_log";
  const DOM_IDS = ["loginSection","mainApp","loginUsername","loginPassword","loginMessage","brandSelect","modelSelect",
    "engineSelect","vinInput","symptoms","dtcCodes","analysisResult","databaseStats","updStatus","updLast","updNext",
    "updAutoToggle","exportType","importJSONFile","importCSVFile","importReport","adminStats","tiersTable","pubRev","toast","selfcheckReport"];
  const FNS = ["handleLogin","logout","showSection","saveDiagnostic","analyzeDiagnostic","MD_generatePDF","MD_exportJSON",
    "MD_exportCSV","MD_importJSON","MD_importCSV","MD_forceUpdate","MD_setAuto","MD_publishToTiers","tierGrant","tierRevoke",
    "tierDelete","MD_amplifyIfNeeded","MD_selfCheck","MD_runMaintenance"];

  async function MD_selfCheck() {
    const checks = [];
    const add = (name, ok, info, level) => checks.push({ name, ok: !!ok, info: info || "", level: level || "error" });

    // 1) DOM
    const missingDom = DOM_IDS.filter(id => !document.getElementById(id));
    add("DOM critique (" + (DOM_IDS.length - missingDom.length) + "/" + DOM_IDS.length + ")", missingDom.length === 0, missingDom.join(", ") || "tous présents");

    // 2) Fonctions
    const missingFn = FNS.filter(f => typeof global[f] !== "function");
    add("Fonctions exposées (" + (FNS.length - missingFn.length) + "/" + FNS.length + ")", missingFn.length === 0, missingFn.join(", ") || "toutes présentes");

    // 3) Base chargée
    const mega = global.MegaBase ? MegaBase.get() : null;
    add("Base chargée", !!mega, mega ? "source ok" : "ABSENTE");
    if (mega) {
      const nb = Object.keys(mega.brands || {}).length;
      const ne = Object.keys(mega.engines || {}).reduce((s, b) => s + Object.keys(mega.engines[b]).reduce((s2, mo) => s2 + mega.engines[b][mo].length, 0), 0);
      add("Marques >= 150", nb >= 150, nb + " marques");
      add("Motorisations > 0", ne > 0, ne + " motorisations");
      add("Pannes > 0", Object.keys(mega.faults || {}).length > 0, Object.keys(mega.faults || {}).length + " pannes");
      add("TSB > 0", (mega.tsb || []).length > 0, (mega.tsb || []).length + " TSB");

      // 4) Intégrité référentielle
      let orphanFault = 0, badYear = 0, badEngine = 0, dupEngine = 0;
      const seen = {};
      for (const bid in mega.engines) {
        for (const mn in mega.engines[bid]) {
          const model = (mega.brands[bid] || {}).models ? mega.brands[bid].models[mn] : null;
          for (const e of mega.engines[bid][mn]) {
            if (!e.code || !e.fuel || !e.power) badEngine++;
            if (e.years && e.years[0] > e.years[1]) badYear++;
            if (model && e.years && (e.years[0] < model.years[0] - 1 || e.years[1] > model.years[1] + 1)) badYear++;
            const k = bid + "|" + mn + "|" + e.code + "|" + e.power;
            if (seen[k]) dupEngine++; seen[k] = 1;
            (e.faults || []).forEach(fid => { if (!mega.faults[fid]) orphanFault++; });
          }
        }
      }
      add("Moteurs valides (code/fuel/power)", badEngine === 0, badEngine + " invalide(s)");
      add("Années cohérentes", badYear === 0, badYear + " incohérente(s)");
      add("Doublons motorisations", dupEngine === 0, dupEngine + " doublon(s)");
      add("Références pannes (orphelins)", orphanFault === 0, orphanFault + " orphelin(s)");

      // 5) TSB -> marques
      let badTsb = 0;
      (mega.tsb || []).forEach(t => (t.brands || []).forEach(b => { if (!mega.brands[b]) badTsb++; }));
      add("TSB rattachés à des marques", badTsb === 0, badTsb + " référence(s) inconnue(s)", "warn");
    }

    // 6) Stockage
    add("localStorage", (() => { try { localStorage.setItem("__t", "1"); localStorage.removeItem("__t"); return true; } catch (e) { return false; } })(), "ok/ko");
    add("IndexedDB (méga-mémoire)", "indexedDB" in global, "indexedDB" in global ? "disponible" : "absent", "warn");

    // 7) Checksums index.json (optionnel, réseau)
    try {
      const idx = await (await fetch("data/index.json", { cache: "no-store" })).json();
      let bad = 0;
      for (const rel in idx.files) {
        try {
          const obj = await (await fetch("data/" + rel, { cache: "no-store" })).json();
          const h = await sha256(obj);
          if (h !== idx.files[rel].sha) bad++;
        } catch (e) { bad++; }
      }
      add("Checksums data/ (" + Object.keys(idx.files).length + " fichiers)", bad === 0, bad + " fichier(s) altéré(s)");
    } catch (e) {
      add("Checksums data/", true, "non vérifiables (hors-ligne)", "warn");
    }

    // 8) Services
    add("Firebase", !!(global.firebase && global.db !== undefined), "connecté ou repli local", "warn");
    add("Service Worker", "serviceWorker" in navigator, "supporté", "warn");

    const errors = checks.filter(c => !c.ok && c.level === "error");
    const warns = checks.filter(c => !c.ok && c.level === "warn");
    const score = Math.round(100 * checks.filter(c => c.ok).length / checks.length);
    const result = { ts: Date.now(), score, ok: errors.length === 0, errors: errors.length, warnings: warns.length, checks };
    try {
      const log = JSON.parse(localStorage.getItem(LOG_KEY) || "[]");
      log.unshift(result); if (log.length > 20) log.length = 20;
      localStorage.setItem(LOG_KEY, JSON.stringify(log));
    } catch (e) {}
    return result;
  }

  async function sha256(obj) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(JSON.stringify(obj)));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("").slice(0, 16);
  }

  async function MD_renderSelfCheck() {
    const el = document.getElementById("selfcheckReport");
    const r = await MD_selfCheck();
    if (!el) return r;
    let html = '<div class="alert ' + (r.ok ? "alert-success" : "alert-danger") + '">Score intégrité : <b>' + r.score + '%</b> — ' +
      (r.ok ? "✅ Aucune erreur bloquante" : "❌ " + r.errors + " erreur(s)") +
      (r.warnings ? " · ⚠️ " + r.warnings + " avertissement(s)" : "") + '</div><ul style="margin-left:18px;color:#0a2540">';
    r.checks.forEach(c => { html += '<li>' + (c.ok ? "✅" : (c.level === "warn" ? "⚠️" : "❌")) + ' <b>' + c.name + '</b> : ' + c.info + '</li>'; });
    html += '</ul>';
    el.innerHTML = html;
    return r;
  }

  global.MD_selfCheck = MD_selfCheck;
  global.MD_renderSelfCheck = MD_renderSelfCheck;
})(window);
