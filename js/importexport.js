// ============================================================
// MON DIAG — Module Import / Export (JSON + CSV)
// ============================================================
(function (global) {
  "use strict";

  const CACHE_KEY = "mondiag_megabase_v1"; // même clé que megaloader.js

  // ---------- helpers ----------
  function download(filename, text, mime) {
    const blob = new Blob([text], { type: mime || "application/octet-stream" });
    const url  = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = filename;
    document.body.appendChild(a); a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }
  function csvEscape(v) {
    const s = String(v == null ? "" : v);
    return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s;
  }
  function toCSV(rows) {
    return rows.map(r => r.map(csvEscape).join(",")).join("\n");
  }
  function parseCSV(text) {
    const rows = []; let row = [], cell = "", q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i+1] === '"') { cell += '"'; i++; } else q = false; }
        else cell += c;
      } else {
        if (c === '"') q = true;
        else if (c === ",") { row.push(cell); cell = ""; }
        else if (c === "\n" || c === "\r") {
          if (c === "\r" && text[i+1] === "\n") i++;
          row.push(cell); cell = "";
          if (row.length > 1 || row[0] !== "") rows.push(row);
          row = [];
        } else cell += c;
      }
    }
    row.push(cell); if (row.length > 1 || row[0] !== "") rows.push(row);
    return rows;
  }
  function writeCache(mega) {
    localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), mega }));
  }

  // ---------- EXPORT JSON (schéma fusionné, ré-importable) ----------
  function MD_exportJSON() {
    const mega = MegaBase.get();
    if (!mega) { MD_toast("❌ Base non chargée"); return; }
    const payload = {
      version: mega.version,
      exported_at: new Date().toISOString(),
      brands: mega.brands,
      engines: mega.engines,
      faults: mega.faults,
      faultsByDomain: mega.faultsByDomain,
      tsb: mega.tsb,
      tsbByBrand: mega.tsbByBrand,
      maintenance: mega.maintenance,
      stats: mega.stats
    };
    download("mondiag_base_" + Date.now() + ".json", JSON.stringify(payload, null, 1), "application/json");
    MD_toast("✅ Export JSON téléchargé");
  }
  global.MD_exportJSON = MD_exportJSON;

  // ---------- EXPORT CSV ----------
  function MD_exportCSV() {
    const mega = MegaBase.get();
    if (!mega) { MD_toast("❌ Base non chargée"); return; }
    const type = (document.getElementById("exportType") || {}).value || "brands";
    let rows = [];

    if (type === "brands") {
      rows.push(["brand_id","name","country","group","region","model","year_start","year_end","segment"]);
      for (const bid in mega.brands) {
        const b = mega.brands[bid];
        for (const mn in b.models) {
          const m = b.models[mn];
          rows.push([bid, b.name, b.country, b.group, b.region, mn, m.years[0], m.years[1], m.segment]);
        }
      }
    } else if (type === "engines") {
      rows.push(["brand_id","model","engine_name","code","family","fuel","displacement","power","torque","year_start","year_end"]);
      for (const bid in mega.engines) {
        for (const mn in mega.engines[bid]) {
          for (const e of mega.engines[bid][mn]) {
            rows.push([bid, mn, e.name, e.code, e.family, e.fuel, e.displacement, e.power, e.torque, e.years[0], e.years[1]);
          }
        }
      }
    } else if (type === "faults") {
      rows.push(["id","name","severity","frequency","symptoms","causes","solutions","cost_min","cost_max"]);
      for (const fid in mega.faults) {
        const f = mega.faults[fid];
        rows.push([f.id, f.name, f.severity, f.freq,
          (f.symptoms||[]).join(" | "), (f.causes||[]).join(" | "), (f.fix||[]).join(" | "),
          (f.cost||[0,0])[0], (f.cost||[0,0])[1]]);
      }
    } else if (type === "tsb") {
      rows.push(["id","reference","type","brands","models","families","issue","severity","date","action"]);
      for (const t of mega.tsb) {
        rows.push([t.id, t.ref, t.type, (t.brands||[]).join(" | "), (t.models||[]).join(" | "),
          (t.families||[]).join(" | "), t.issue, t.severity, t.date, t.action]);
      }
    }

    download("mondiag_" + type + "_" + Date.now() + ".csv", toCSV(rows), "text/csv");
    MD_toast("✅ Export CSV (" + type + ") téléchargé — " + (rows.length - 1) + " lignes");
  }
  global.MD_exportCSV = MD_exportCSV;

  // ---------- IMPORT JSON (schéma exporté ci-dessus) ----------
  function MD_importJSON(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const rep = document.getElementById("importReport");
    const rd = new FileReader();
    rd.onload = function () {
      try {
        const obj = JSON.parse(String(rd.result));
        if (!obj || typeof obj !== "object" || !obj.brands || !obj.engines) {
          throw new Error("Schéma invalide (clés 'brands' et 'engines' requises)");
        }
        // Reconstruit un objet mega complet à partir du JSON importé
        const mega = {
          version: obj.version || "import",
          brands: obj.brands,
          brandsByRegion: {},
          engines: obj.engines,
          faults: obj.faults || {},
          faultsByDomain: obj.faultsByDomain || {},
          tsb: obj.tsb || [],
          tsbByBrand: obj.tsbByBrand || {},
          maintenance: obj.maintenance || {},
          stats: obj.stats || {}
        };
        for (const bid in mega.brands) {
          const reg = mega.brands[bid].region || "IMPORT";
          (mega.brandsByRegion[reg] = mega.brandsByRegion[reg] || []).push(bid);
        }
        for (const t of mega.tsb) {
          for (const bid of (t.brands || [])) {
            (mega.tsbByBrand[bid] = mega.tsbByBrand[bid] || []).push(t);
          }
        }
        writeCache(mega);
        if (rep) rep.innerHTML = '<div class="alert alert-success">✅ Import JSON réussi. Rechargement…</div>';
        MD_toast("✅ Import JSON appliqué");
        setTimeout(() => location.reload(), 900);
      } catch (e) {
        if (rep) rep.innerHTML = '<div class="alert alert-danger">❌ Import impossible : ' + e.message + '</div>';
        MD_toast("❌ Import JSON échoué");
      }
      input.value = "";
    };
    rd.readAsText(file);
  }
  global.MD_importJSON = MD_importJSON;

  // ---------- IMPORT CSV (marques/modèles) ----------
  // En-têtes attendus : brand_id,name,country,group,region,model,year_start,year_end,segment
  function MD_importCSV(input) {
    const file = input.files && input.files[0];
    if (!file) return;
    const rep = document.getElementById("importReport");
    const rd = new FileReader();
    rd.onload = function () {
      try {
        const rows = parseCSV(String(rd.result));
        if (rows.length < 2) throw new Error("CSV vide ou sans données");
        const header = rows[0].map(h => h.trim().toLowerCase());
        const idx = k => header.indexOf(k);
        if (idx("brand_id") < 0 || idx("model") < 0) {
          throw new Error("En-têtes requis : brand_id, name, country, group, region, model, year_start, year_end, segment");
        }
        const mega = JSON.parse(JSON.stringify(MegaBase.get() || { brands:{}, engines:{} }));
        let added = 0;
        for (let i = 1; i < rows.length; i++) {
          const r = rows[i];
          const bid = (r[idx("brand_id")] || "").trim();
          const mn  = (r[idx("model")] || "").trim();
          if (!bid || !mn) continue;
          if (!mega.brands[bid]) {
            mega.brands[bid] = {
              id: bid,
              name: (r[idx("name")] || bid),
              country: (r[idx("country")] || "—"),
              group: (r[idx("group")] || "—"),
              region: (r[idx("region")] || "IMPORT"),
              total_models: 0, models: {}
            };
            const reg = mega.brands[bid].region;
            (mega.brandsByRegion[reg] = mega.brandsByRegion[reg] || []).push(bid);
          }
          if (!mega.brands[bid].models[mn]) {
            mega.brands[bid].models[mn] = {
              years: [parseInt(r[idx("year_start")]||2006,10), parseInt(r[idx("year_end")]||2027,10)],
              segment: (r[idx("segment")] || "Générique"),
              phase: 1
            };
            mega.brands[bid].total_models = Object.keys(mega.brands[bid].models).length;
            // Motorisation générique associée
            (mega.engines[bid] = mega.engines[bid] || {})[mn] = [{
              name: "1.5 130 ch", code: "GEN150-" + bid.slice(0,3).toUpperCase(), family: "Générique",
              fuel: "Essence", displacement: 1498, power: 130, torque: 250,
              years: mega.brands[bid].models[mn].years, transmission: ["Manuelle 6","Automatique"], faults: []
            }];
            added++;
          }
        }
        if (!added) throw new Error("Aucune nouvelle ligne exploitable");
        writeCache(mega);
        if (rep) rep.innerHTML = '<div class="alert alert-success">✅ ' + added + ' modèle(s) importé(s). Rechargement…</div>';
        MD_toast("✅ Import CSV : " + added + " modèle(s)");
        setTimeout(() => location.reload(), 900);
      } catch (e) {
        if (rep) rep.innerHTML = '<div class="alert alert-danger">❌ Import CSV impossible : ' + e.message + '</div>';
        MD_toast("❌ Import CSV échoué");
      }
      input.value = "";
    };
    rd.readAsText(file);
  }
  global.MD_importCSV = MD_importCSV;
})(window);
