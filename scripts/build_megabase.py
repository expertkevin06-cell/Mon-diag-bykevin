# -*- coding: utf-8 -*-
"""Génère la MÉGA-BASE modulaire (58 fichiers JSON) avec checksums + index."""
import json, hashlib, os
from pathlib import Path
from datetime import datetime
from megabase_catalog import CATALOG, REGIONS, get_brands_by_region, count
from megabase_rules import (FAMILY_ENGINES, BRAND_FAMILIES, FAULTS, TSB, MAINTENANCE)

OUT = Path("../data")
VERSION = "1.0.0"
NOW = datetime.now().isoformat()

def sha(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]

def save(relpath, obj):
    p = OUT / relpath
    p.parent.mkdir(parents=True, exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        json.dump(obj, f, indent=1, ensure_ascii=False)
    return relpath, sha(obj), os.path.getsize(p)

def gen_engines_for_model(brand_id, model_name, m):
    """Génère les motorisations corrélées au modèle."""
    seg = m["segment"].lower()
    y0, y1 = m["years"]
    engines = []
    families = BRAND_FAMILIES.get(brand_id, [])

    # Familles connues de la marque
    for fam in families:
        for (name, code, disp, hp, nm, fuel) in FAMILY_ENGINES[fam]:
            # Cohérence segment/carburant
            if "électrique" in seg and fuel != "Électrique": continue
            if "hybride" in seg and fuel not in ("Hybride","Électrique"): continue
            if "électrique" not in seg and fuel == "Électrique": continue
            engines.append({
                "name": name, "code": code, "family": fam, "fuel": fuel,
                "displacement": disp, "power": hp, "torque": nm,
                "years": [max(y0, 2006), min(y1, 2027)],
                "transmission": ["Manuelle 6","Automatique"] if fuel!="Électrique" else ["Réducteur 1"],
            })

    # Si aucune famille connue → motorisations génériques cohérentes
    if not engines:
        if "électrique" in seg:
            engines.append({"name":"Électrique 204 ch","code":f"EV204-{brand_id[:3].upper()}","family":"EV_Standard",
                "fuel":"Électrique","displacement":0,"power":204,"torque":310,"years":[max(y0,2006),min(y1,2027)],
                "transmission":["Réducteur 1"]})
        else:
            engines.append({"name":"1.5 130 ch","code":f"GEN150-{brand_id[:3].upper()}","family":"Générique",
                "fuel":"Essence","displacement":1498,"power":130,"torque":250,"years":[max(y0,2006),min(y1,2027)],
                "transmission":["Manuelle 6","Automatique"]})
            if y0 <= 2020:
                engines.append({"name":"1.6 115 ch","code":f"GEN160D-{brand_id[:3].upper()}","family":"Générique",
                    "fuel":"Diesel","displacement":1598,"power":115,"torque":270,"years":[max(y0,2006),min(y1,2027)],
                    "transmission":["Manuelle 6","Automatique"]})
    return engines

def faults_for_engine(engine):
    """Retourne les ids de pannes corrélées à une motorisation."""
    ids = []
    for domain, lst in FAULTS.items():
        for f in lst:
            fam_ok = ("*" in f["families"]) or (engine["family"] in f["families"]) or (f["families"]==["*"])
            fuel_ok = ("*" in f["fuels"]) or (engine["fuel"] in f["fuels"])
            if fam_ok and fuel_ok:
                ids.append(f["id"])
    return ids

def build():
    manifest = {"version":VERSION,"generated_at":NOW,"files":{},
                "stats":{"brands":0,"models":0,"engines":0,"faults":0,"tsb":0,"maintenance":0}}
    by_region = get_brands_by_region()

    # ---- brands + engines + tsb par région ----
    for reg in REGIONS:
        brands = by_region[reg]
        brands_out = []
        engines_out = {}
        tsb_out = []
        for b in brands:
            models_out = {}
            engines_out[b["id"]] = {}
            for mname, m in b["models"].items():
                models_out[mname] = m
                engs = gen_engines_for_model(b["id"], mname, m)
                engines_out[b["id"]][mname] = engs
                for e in engs:
                    e["faults"] = faults_for_engine(e)
            brands_out.append({**{k:b[k] for k in ("id","name","country","group","region")},
                               "total_models":len(models_out),"models":models_out})
            # TSB corrélés à la marque
            for t in TSB:
                if b["id"] in t["brands"]:
                    tsb_out.append(t)
        rel, h, size = save(f"brands/region_{reg}.json",
                            {"region":reg,"version":VERSION,"brands":brands_out})
        manifest["files"][rel] = {"sha":h,"size":size}
        rel, h, size = save(f"engines/region_{reg}.json",
                            {"region":reg,"version":VERSION,"engines":engines_out})
        manifest["files"][rel] = {"sha":h,"size":size}
        rel, h, size = save(f"tsb/tsb_region_{reg}.json",
                            {"region":reg,"version":VERSION,"tsb":tsb_out})
        manifest["files"][rel] = {"sha":h,"size":size}

    # ---- faults par domaine ----
    for domain, lst in FAULTS.items():
        rel, h, size = save(f"faults/domain_{domain}.json",
                            {"domain":domain,"version":VERSION,"faults":lst})
        manifest["files"][rel] = {"sha":h,"size":size}

    # ---- maintenance par type ----
    for fuel, plan in MAINTENANCE.items():
        rel, h, size = save(f"maintenance/type_{fuel.lower()}.json",
                            {"fuel":fuel,"version":VERSION,"plan":plan})
        manifest["files"][rel] = {"sha":h,"size":size}

    # ---- stats ----
    nb, nm = count()
    ne = 0
    for reg in REGIONS:
        for bid, models in json.loads((OUT/f"engines/region_{reg}.json").read_text(encoding="utf-8"))["engines"].items():
            for mname, engs in models.items():
                ne += len(engs)
    nf = sum(len(v) for v in FAULTS.values())
    manifest["stats"] = {"brands":nb,"models":nm,"engines":ne,"faults":nf,
                         "tsb":len(TSB),"maintenance":len(MAINTENANCE)}

    rel, h, size = save("index.json", manifest)
    print("="*60)
    print("🚀 MÉGA-BASE GÉNÉRÉE")
    print("="*60)
    print(f"  Marques        : {nb}")
    print(f"  Modèles        : {nm}")
    print(f"  Motorisations  : {ne}")
    print(f"  Pannes         : {nf}")
    print(f"  TSB/Rappels    : {len(TSB)}")
    print(f"  Plans entretien: {len(MAINTENANCE)}")
    print(f"  Fichiers JSON  : {len(manifest['files'])}")
    print("="*60)

if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    build()
