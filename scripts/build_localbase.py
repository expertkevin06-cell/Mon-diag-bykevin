# -*- coding: utf-8 -*-
"""Génère js/localbase.js : base LOCALE embarquée des 180 marques (méga-mémoire)."""
import json
from pathlib import Path
from megabase_catalog import CATALOG
from megabase_rules import FAULTS, TSB, MAINTENANCE
from build_megabase import gen_engines_for_model, faults_for_engine

OUT = Path("../js/localbase.js")

def main():
    brands, engines = [], {}
    for b in CATALOG:
        entry = {"id": b["id"], "name": b["name"], "country": b["country"],
                 "group": b["group"], "region": b["region"], "models": b["models"]}
        brands.append(entry)
        engines[b["id"]] = {}
        for mn, m in b["models"].items():
            es = gen_engines_for_model(b["id"], mn, m)
            for e in es:
                e["faults"] = faults_for_engine(e)
            engines[b["id"]][mn] = es

    faults = {}
    for domain, lst in FAULTS.items():
        for f in lst:
            f2 = dict(f); f2["domain"] = domain; faults[f2["id"]] = f2

    lb = {"version": "1.0.0", "brands": brands, "engines": engines,
          "faults": faults, "tsb": TSB, "maintenance": MAINTENANCE}

    payload = json.dumps(lb, ensure_ascii=False, separators=(",", ":"))
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text("window.MD_LOCALBASE=" + payload + ";\n", encoding="utf-8")

    nb = len(brands)
    nm = sum(len(b["models"]) for b in brands)
    ne = sum(len(m) for bid in engines for m in engines[bid].values())
    print(f"✅ js/localbase.js généré : {nb} marques, {nm} modèles, {ne} motorisations")
    print(f"   Taille : {OUT.stat().st_size/1024:.0f} Ko")

if __name__ == "__main__":
    main()
