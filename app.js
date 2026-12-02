// ---- Remplacer l'ancien chargement de données par le MegaLoader ----
async function initMegaBase() {
  try {
    const mega = await MegaBase.init();
    const s = MegaBase.stats();
    console.log(`✅ MÉGA-BASE chargée : ${s.brands} marques, ${s.models} modèles, ` +
                `${s.engines} motorisations, ${s.faults} pannes, ${s.tsb} TSB`);
    populateBrandsFromMega();
    return mega;
  } catch (e) {
    console.error("❌ Erreur méga-base :", e);
    alert("Erreur de chargement de la base. Vérifiez la connexion / les fichiers data/.");
    return null;
  }
}

function populateBrandsFromMega() {
  const sel = document.getElementById("brandSelect");
  if (!sel) return;
  sel.innerHTML = '<option value="">-- Sélectionner --</option>';
  // Groupé par région pour lisibilité
  const mega = MegaBase.get();
  for (const region in mega.brandsByRegion) {
    const grp = document.createElement("optgroup");
    grp.label = "Région " + region;
    for (const bid of mega.brandsByRegion[region]) {
      const b = mega.brands[bid];
      const opt = document.createElement("option");
      opt.value = bid;
      opt.textContent = b.name + " (" + b.country + ")";
      grp.appendChild(opt);
    }
    sel.appendChild(grp);
  }
}

function loadModelsFromMega() {
  const bid = document.getElementById("brandSelect").value;
  const msel = document.getElementById("modelSelect");
  const esel = document.getElementById("engineSelect");
  msel.innerHTML = '<option value="">-- Sélectionner --</option>';
  esel.innerHTML = '<option value="">-- Sélectionner un modèle --</option>';
  if (!bid) return;
  const models = MegaBase.models(bid);
  for (const mn in models) {
    const m = models[mn];
    const opt = document.createElement("option");
    opt.value = mn;
    opt.textContent = mn + " (" + m.years[0] + "-" + m.years[1] + ") " + m.segment;
    msel.appendChild(opt);
  }
}

function loadEnginesFromMega() {
  const bid = document.getElementById("brandSelect").value;
  const mn = document.getElementById("modelSelect").value;
  const esel = document.getElementById("engineSelect");
  esel.innerHTML = '<option value="">-- Sélectionner --</option>';
  if (!bid || !mn) return;
  const engs = MegaBase.engines(bid, mn);
  for (const e of engs) {
    const opt = document.createElement("option");
    opt.value = e.code;
    opt.textContent = e.name + " — " + e.power + " ch (" + e.fuel + ")";
    opt.dataset.engine = JSON.stringify(e);
    esel.appendChild(opt);
  }
}

// Analyse enrichie : pannes + TSB + plan d'entretien corrélés
function analyzeWithMega(diag) {
  const mega = MegaBase.get();
  const engine = JSON.parse(diag.engineJSON || "null");
  let html = "";

  if (engine) {
    // Pannes corrélées
    const faults = MegaBase.faultsForEngine(engine);
    html += "<h3>⚠️ Pannes connues pour cette motorisation</h3>";
    if (faults.length) {
      faults.forEach(f => {
        html += `<div class="alert alert-warning"><strong>${f.name}</strong> [${f.severity}]<br>` +
                `Causes : ${f.causes.join(", ")}<br>` +
                `Solutions : ${f.fix.join(", ")}<br>` +
                `Coût : ${f.cost[0]}-${f.cost[1]}€</div>`;
      });
    } else html += '<div class="alert alert-info">Aucune panne référencée.</div>';

    // Plan d'entretien
    const plan = MegaBase.maintenanceForFuel(engine.fuel);
    if (plan) {
      html += "<h3>🔧 Plan d'entretien jusqu'à 200 000 km</h3><ul>";
      plan.services.forEach(s => {
        html += `<li><strong>${s[0].toLocaleString()} km</strong> : ${s[1].join(", ")} (${s[2][0]}-${s[2][1]}€)</li>`;
      });
      html += "</ul>";
    }
  }

  // TSB / rappels de la marque
  const tsbs = MegaBase.tsbForBrand(diag.brand);
  html += "<h3>📋 TSB & Rappels constructeur</h3>";
  if (tsbs.length) {
    tsbs.forEach(t => {
      html += `<div class="alert alert-danger"><strong>${t.ref}</strong> [${t.severity}] ${t.issue}<br>Action : ${t.action}</div>`;
    });
  } else html += '<div class="alert alert-info">Aucun TSB/rappel pour cette marque.</div>';

  return html;
}

// Au démarrage
window.addEventListener("DOMContentLoaded", async () => {
  await initMegaBase();
});
