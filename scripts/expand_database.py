#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Extension progressive de la base de données Mon Diag.
Permet d'ajouter de nouvelles marques, modèles, pannes, TSB.

Usage:
    python expand_database.py --add-brand <nom> <pays> <groupe>
    python expand_database.py --add-model <brand> <model> <years> <segment>
    python expand_database.py --add-fault <fault_data.json>
    python expand_database.py --add-tsb <tsb_data.json>
"""

import json
import argparse
from pathlib import Path
from datetime import datetime

OUTPUT_DIR = Path("../data")


def add_brand(brand_id, name, country, group):
    """Ajoute une nouvelle marque."""
    brands_file = OUTPUT_DIR / "brands.json"
    
    with open(brands_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    new_brand = {
        "id": brand_id,
        "name": name,
        "country": country,
        "group": group,
        "logo": "🚗",
        "total_models": 0,
        "models": {}
    }
    
    data["brands"].append(new_brand)
    data["brands"].sort(key=lambda x: x["name"])
    data["total_brands"] = len(data["brands"])
    data["last_update"] = datetime.now().isoformat()
    
    with open(brands_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"✅ Marque '{name}' ajoutée avec succès")


def add_model(brand_id, model_name, year_start, year_end, segment, phase=1):
    """Ajoute un modèle à une marque existante."""
    brands_file = OUTPUT_DIR / "brands.json"
    
    with open(brands_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    brand = next((b for b in data["brands"] if b["id"] == brand_id), None)
    if not brand:
        print(f"❌ Marque '{brand_id}' introuvable")
        return
    
    brand["models"][model_name] = {
        "years": [int(year_start), int(year_end)],
        "segment": segment,
        "phase": int(phase)
    }
    brand["total_models"] = len(brand["models"])
    data["last_update"] = datetime.now().isoformat()
    
    with open(brands_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"✅ Modèle '{model_name}' ajouté à {brand['name']}")


def add_fault_from_file(filepath):
    """Ajoute une panne depuis un fichier JSON."""
    faults_file = OUTPUT_DIR / "faults.json"
    
    with open(faults_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        new_fault = json.load(f)
    
    fault_id = new_fault.get("id", f"F{len(data['faults'])+1:03d}")
    data["faults"][fault_id] = new_fault
    data["total_faults"] = len(data["faults"])
    data["last_update"] = datetime.now().isoformat()
    
    with open(faults_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"✅ Panne '{new_fault.get('name', 'N/A')}' ajoutée")


def add_tsb_from_file(filepath):
    """Ajoute un TSB depuis un fichier JSON."""
    tsb_file = OUTPUT_DIR / "tsb.json"
    
    with open(tsb_file, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        new_tsb = json.load(f)
    
    new_tsb["id"] = f"TSB-{len(data['tsb'])+1:03d}"
    data["tsb"].append(new_tsb)
    data["total_tsb"] = len(data["tsb"])
    data["last_update"] = datetime.now().isoformat()
    
    with open(tsb_file, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    
    print(f"✅ TSB '{new_tsb.get('reference', 'N/A')}' ajouté")


def main():
    parser = argparse.ArgumentParser(description="Extension base de données Mon Diag")
    parser.add_argument("--add-brand", nargs=4, metavar=("ID", "NAME", "COUNTRY", "GROUP"))
    parser.add_argument("--add-model", nargs=5, metavar=("BRAND", "MODEL", "YEAR_START", "YEAR_END", "SEGMENT"))
    parser.add_argument("--add-fault", metavar="FILE")
    parser.add_argument("--add-tsb", metavar="FILE")
    args = parser.parse_args()
    
    if args.add_brand:
        add_brand(*args.add_brand)
    elif args.add_model:
        add_model(*args.add_model)
    elif args.add_fault:
        add_fault_from_file(args.add_fault)
    elif args.add_tsb:
        add_tsb_from_file(args.add_tsb)
    else:
        parser.print_help()


if __name__ == "__main__":
    main()
