# -*- coding: utf-8 -*-
"""Valide l'intégrité de la méga-base : checksums, références, orphelins."""
import json, hashlib
from pathlib import Path

OUT = Path("../data")

def sha(obj):
    return hashlib.sha256(json.dumps(obj, sort_keys=True, ensure_ascii=False).encode()).hexdigest()[:16]

def main():
    errors, warns = [], []
    idx = json.loads((OUT/"index.json").read_text(encoding="utf-8"))

    # 1) Checksums
    for rel, meta in idx["files"].items():
        p = OUT/rel
        if not p.exists():
            errors.append(f"Fichier manquant : {rel}"); continue
        obj = json.loads(p.read_text(encoding="utf-8"))
        if sha(obj) != meta["sha"]:
            errors.append(f"Checksum invalide : {rel}")

    # 2) Référentiel croisé
    all_fault_ids, all_brand_ids, all_engine_codes = set(), set(), set()
    for rel in idx["files"]:
        if rel.startswith("faults/"):
            for f in json.loads((OUT/rel).read_text(encoding="utf-8"))["faults"]:
                all_fault_ids.add(f["id"])
        if rel.startswith("brands/"):
            for b in json.loads((OUT/rel).read_text(encoding="utf-8"))["brands"]:
                all_brand_ids.add(b["id"])

    # engines → faults référencées existent
    for rel in idx["files"]:
        if rel.startswith("engines/"):
            data = json.loads((OUT/rel).read_text(encoding="utf-8"))
            for bid, models in data["engines"].items():
                if bid not in all_brand_ids:
                    errors.append(f"Moteur orphelin (marque inconnue) : {bid}")
                for mname, engs in models.items():
                    for e in engs:
                        all_engine_codes.add(e["code"])
                        for fid in e.get("faults", []):
                            if fid not in all_fault_ids:
                                errors.append(f"Panne inconnue {fid} pour moteur {e['code']}")

    # tsb → brands référencées existent
    for rel in idx["files"]:
        if rel.startswith("tsb/"):
            for t in json.loads((OUT/rel).read_text(encoding="utf-8"))["tsb"]:
                for bid in t["brands"]:
                    if bid not in all_brand_ids:
                        warns.append(f"TSB {t['ref']} référence marque inconnue : {bid}")

    # 3) Rapport
    print("="*60)
    print("🔍 VALIDATION MÉGA-BASE")
    print("="*60)
    print(f"  Marques        : {len(all_brand_ids)}")
    print(f"  Motorisations  : {len(all_engine_codes)}")
    print(f"  Pannes         : {len(all_fault_ids)}")
    print(f"  Fichiers       : {len(idx['files'])}")
    if warns:
        print(f"\n⚠️  Avertissements ({len(warns)}) :")
        for w in warns[:10]: print("   -", w)
    if errors:
        print(f"\n❌ ERREURS ({len(errors)}) :")
        for e in errors[:20]: print("   -", e)
        raise SystemExit(1)
    print("\n✅ MÉGA-BASE INTÈGRE — aucune erreur.")

if __name__ == "__main__":
    main()
