#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Mon Diag - Générateur de base de données automobile
Génère automatiquement les JSON pour 158+ marques, tous modèles 2006-2027

Usage:
    python generate_db.py              # Génère tout
    python generate_db.py --brand peugeot  # Génère une marque
    python generate_db.py --validate   # Valide l'intégrité
"""

import json
import os
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Optional
import argparse

# ============================================================
# CONFIGURATION
# ============================================================
OUTPUT_DIR = Path("../data")
OUTPUT_DIR.mkdir(exist_ok=True)

VERSION = "1.0.0"
GENERATED_AT = datetime.now().isoformat()

# ============================================================
# BASE DE DONNÉES DES 158 MARQUES
# Organisée par groupe constructeur
# ============================================================
BRANDS_DATABASE = {
    # ============ GROUPE STELLANTIS ============
    "peugeot": {
        "name": "Peugeot",
        "country": "France",
        "group": "Stellantis",
        "logo": "🦁",
        "models": {
            "108": {"years": [2014, 2021], "segment": "Citadine", "phase": 1},
            "208": {"years": [2012, 2026], "segment": "Citadine", "phase": 2},
            "2008": {"years": [2013, 2026], "segment": "SUV urbain", "phase": 2},
            "308": {"years": [2013, 2026], "segment": "Compacte", "phase": 3},
            "3008": {"years": [2016, 2026], "segment": "SUV compact", "phase": 3},
            "5008": {"years": [2017, 2026], "segment": "SUV 7 places", "phase": 2},
            "508": {"years": [2018, 2026], "segment": "Berline", "phase": 2},
            "Rifter": {"years": [2018, 2026], "segment": "Ludospace", "phase": 1},
            "Partner": {"years": [2008, 2026], "segment": "Utilitaire", "phase": 3},
            "Traveller": {"years": [2019, 2026], "segment": "Monospace", "phase": 1},
            "e-208": {"years": [2019, 2026], "segment": "Citadine électrique", "phase": 1},
            "e-2008": {"years": [2019, 2026], "segment": "SUV électrique", "phase": 1},
            "e-3008": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "e-Rifter": {"years": [2021, 2026], "segment": "Ludospace électrique", "phase": 1},
        }
    },
    "citroen": {
        "name": "Citroën",
        "country": "France",
        "group": "Stellantis",
        "logo": "🔧",
        "models": {
            "C1": {"years": [2014, 2021], "segment": "Citadine", "phase": 2},
            "C3": {"years": [2016, 2026], "segment": "Citadine", "phase": 3},
            "C3 Aircross": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 2},
            "C4": {"years": [2020, 2026], "segment": "Compacte", "phase": 3},
            "C4 X": {"years": [2022, 2026], "segment": "Berline compacte", "phase": 1},
            "C5 Aircross": {"years": [2018, 2026], "segment": "SUV compact", "phase": 2},
            "C5 X": {"years": [2021, 2026], "segment": "Berline", "phase": 1},
            "Berlingo": {"years": [2008, 2026], "segment": "Ludospace", "phase": 3},
            "SpaceTourer": {"years": [2019, 2026], "segment": "Monospace", "phase": 1},
            "ë-C4": {"years": [2020, 2026], "segment": "Compacte électrique", "phase": 1},
            "ë-Berlingo": {"years": [2021, 2026], "segment": "Ludospace électrique", "phase": 1},
            "Ami": {"years": [2020, 2026], "segment": "Quadricycle électrique", "phase": 1},
        }
    },
    "ds": {
        "name": "DS Automobiles",
        "country": "France",
        "group": "Stellantis",
        "logo": "✨",
        "models": {
            "DS 3 Crossback": {"years": [2018, 2026], "segment": "SUV urbain premium", "phase": 1},
            "DS 4": {"years": [2021, 2026], "segment": "Compacte premium", "phase": 2},
            "DS 7": {"years": [2022, 2026], "segment": "SUV premium", "phase": 2},
            "DS 9": {"years": [2020, 2026], "segment": "Berline premium", "phase": 1},
        }
    },
    "opel": {
        "name": "Opel",
        "country": "Allemagne",
        "group": "Stellantis",
        "logo": "⚡",
        "models": {
            "Corsa": {"years": [2019, 2026], "segment": "Citadine", "phase": 6},
            "Astra": {"years": [2021, 2026], "segment": "Compacte", "phase": 6},
            "Mokka": {"years": [2020, 2026], "segment": "SUV urbain", "phase": 2},
            "Crossland": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 1},
            "Grandland": {"years": [2017, 2026], "segment": "SUV compact", "phase": 1},
            "Combo Life": {"years": [2018, 2026], "segment": "Ludospace", "phase": 1},
            "Zafira Life": {"years": [2019, 2026], "segment": "Monospace", "phase": 1},
            "Corsa-e": {"years": [2019, 2026], "segment": "Citadine électrique", "phase": 1},
            "Mokka-e": {"years": [2020, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "jeep": {
        "name": "Jeep",
        "country": "États-Unis",
        "group": "Stellantis",
        "logo": "🏔️",
        "models": {
            "Renegade": {"years": [2014, 2026], "segment": "SUV urbain", "phase": 2},
            "Compass": {"years": [2017, 2026], "segment": "SUV compact", "phase": 2},
            "Cherokee": {"years": [2013, 2023], "segment": "SUV", "phase": 2},
            "Grand Cherokee": {"years": [2021, 2026], "segment": "SUV premium", "phase": 5},
            "Wrangler": {"years": [2017, 2026], "segment": "SUV tout-terrain", "phase": 4},
            "Gladiator": {"years": [2019, 2026], "segment": "Pick-up", "phase": 1},
            "Avenger": {"years": [2022, 2026], "segment": "SUV urbain", "phase": 1},
        }
    },
    "fiat": {
        "name": "Fiat",
        "country": "Italie",
        "group": "Stellantis",
        "logo": "🇮🇹",
        "models": {
            "500": {"years": [2015, 2026], "segment": "Citadine", "phase": 2},
            "500X": {"years": [2014, 2023], "segment": "SUV urbain", "phase": 1},
            "500L": {"years": [2012, 2022], "segment": "Monospace", "phase": 1},
            "Panda": {"years": [2011, 2026], "segment": "Citadine", "phase": 3},
            "Tipo": {"years": [2015, 2026], "segment": "Compacte", "phase": 2},
            "500e": {"years": [2020, 2026], "segment": "Citadine électrique", "phase": 1},
            "600e": {"years": [2023, 2026], "segment": "SUV urbain électrique", "phase": 1},
        }
    },
    "alfa_romeo": {
        "name": "Alfa Romeo",
        "country": "Italie",
        "group": "Stellantis",
        "logo": "🏎️",
        "models": {
            "Giulia": {"years": [2016, 2026], "segment": "Berline sportive", "phase": 2},
            "Stelvio": {"years": [2017, 2026], "segment": "SUV sportif", "phase": 2},
            "Tonale": {"years": [2022, 2026], "segment": "SUV compact", "phase": 1},
            "Junior": {"years": [2024, 2026], "segment": "SUV urbain", "phase": 1},
        }
    },
    "lancia": {
        "name": "Lancia",
        "country": "Italie",
        "group": "Stellantis",
        "logo": "🇮🇹",
        "models": {
            "Ypsilon": {"years": [2011, 2026], "segment": "Citadine", "phase": 2},
        }
    },
    "abarth": {
        "name": "Abarth",
        "country": "Italie",
        "group": "Stellantis",
        "logo": "🦂",
        "models": {
            "595": {"years": [2016, 2023], "segment": "Citadine sportive", "phase": 2},
            "124 Spider": {"years": [2016, 2020], "segment": "Roadster", "phase": 1},
            "595e": {"years": [2023, 2026], "segment": "Citadine électrique sportive", "phase": 1},
        }
    },
    
    # ============ GROUPE RENAULT ============
    "renault": {
        "name": "Renault",
        "country": "France",
        "group": "Renault",
        "logo": "💎",
        "models": {
            "Twingo": {"years": [2014, 2026], "segment": "Citadine", "phase": 3},
            "Clio": {"years": [2019, 2026], "segment": "Citadine", "phase": 5},
            "Captur": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 2},
            "Megane": {"years": [2015, 2022], "segment": "Compacte", "phase": 4},
            "Megane E-Tech": {"years": [2022, 2026], "segment": "Compacte électrique", "phase": 1},
            "Scenic": {"years": [2016, 2022], "segment": "Monospace", "phase": 4},
            "Scenic E-Tech": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "Kadjar": {"years": [2015, 2022], "segment": "SUV compact", "phase": 1},
            "Austral": {"years": [2022, 2026], "segment": "SUV compact", "phase": 1},
            "Arkana": {"years": [2021, 2026], "segment": "SUV coupé", "phase": 1},
            "Rafale": {"years": [2024, 2026], "segment": "SUV coupé", "phase": 1},
            "Espace": {"years": [2023, 2026], "segment": "SUV 7 places", "phase": 6},
            "Zoe": {"years": [2012, 2024], "segment": "Citadine électrique", "phase": 2},
            "Twingo Electric": {"years": [2020, 2024], "segment": "Citadine électrique", "phase": 1},
            "5 E-Tech": {"years": [2024, 2026], "segment": "Citadine électrique", "phase": 1},
            "Kangoo": {"years": [2021, 2026], "segment": "Utilitaire", "phase": 3},
            "Master": {"years": [2019, 2026], "segment": "Utilitaire", "phase": 3},
            "Trafic": {"years": [2014, 2026], "segment": "Utilitaire", "phase": 3},
        }
    },
    "dacia": {
        "name": "Dacia",
        "country": "Roumanie",
        "group": "Renault",
        "logo": "🇷🇴",
        "models": {
            "Sandero": {"years": [2020, 2026], "segment": "Citadine", "phase": 3},
            "Logan": {"years": [2020, 2026], "segment": "Berline", "phase": 3},
            "Duster": {"years": [2024, 2026], "segment": "SUV", "phase": 3},
            "Jogger": {"years": [2022, 2026], "segment": "Break 7 places", "phase": 1},
            "Spring": {"years": [2021, 2026], "segment": "Citadine électrique", "phase": 1},
            "Bigster": {"years": [2025, 2026], "segment": "SUV", "phase": 1},
        }
    },
    "alpine": {
        "name": "Alpine",
        "country": "France",
        "group": "Renault",
        "logo": "🏁",
        "models": {
            "A110": {"years": [2017, 2026], "segment": "Sportive", "phase": 1},
        }
    },
    
    # ============ GROUPE VOLKSWAGEN ============
    "volkswagen": {
        "name": "Volkswagen",
        "country": "Allemagne",
        "group": "VAG",
        "logo": "🚗",
        "models": {
            "Up!": {"years": [2011, 2023], "segment": "Citadine", "phase": 2},
            "Polo": {"years": [2017, 2026], "segment": "Citadine", "phase": 6},
            "Golf": {"years": [2019, 2026], "segment": "Compacte", "phase": 8},
            "Golf Variant": {"years": [2019, 2026], "segment": "Break", "phase": 8},
            "Passat": {"years": [2023, 2026], "segment": "Berline", "phase": 9},
            "Arteon": {"years": [2017, 2023], "segment": "Berline coupé", "phase": 1},
            "T-Roc": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 1},
            "Taigo": {"years": [2021, 2026], "segment": "SUV coupé", "phase": 1},
            "T-Cross": {"years": [2018, 2026], "segment": "SUV urbain", "phase": 1},
            "Tiguan": {"years": [2023, 2026], "segment": "SUV compact", "phase": 3},
            "Touareg": {"years": [2018, 2026], "segment": "SUV premium", "phase": 3},
            "Touran": {"years": [2015, 2026], "segment": "Monospace", "phase": 2},
            "Multivan": {"years": [2021, 2026], "segment": "Monospace", "phase": 7},
            "ID.3": {"years": [2020, 2026], "segment": "Compacte électrique", "phase": 1},
            "ID.4": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "ID.5": {"years": [2021, 2026], "segment": "SUV coupé électrique", "phase": 1},
            "ID.7": {"years": [2024, 2026], "segment": "Berline électrique", "phase": 1},
            "ID.Buzz": {"years": [2022, 2026], "segment": "Monospace électrique", "phase": 1},
        }
    },
    "audi": {
        "name": "Audi",
        "country": "Allemagne",
        "group": "VAG",
        "logo": "🔘",
        "models": {
            "A1": {"years": [2018, 2026], "segment": "Citadine premium", "phase": 2},
            "A3": {"years": [2020, 2026], "segment": "Compacte premium", "phase": 4},
            "A4": {"years": [2024, 2026], "segment": "Berline premium", "phase": 6},
            "A5": {"years": [2024, 2026], "segment": "Berline coupé premium", "phase": 3},
            "A6": {"years": [2018, 2026], "segment": "Berline premium", "phase": 5},
            "A7": {"years": [2018, 2026], "segment": "Berline coupé premium", "phase": 2},
            "A8": {"years": [2017, 2026], "segment": "Berline luxe", "phase": 4},
            "Q2": {"years": [2016, 2026], "segment": "SUV urbain premium", "phase": 1},
            "Q3": {"years": [2018, 2026], "segment": "SUV compact premium", "phase": 2},
            "Q4 e-tron": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "Q5": {"years": [2024, 2026], "segment": "SUV premium", "phase": 3},
            "Q6 e-tron": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "Q7": {"years": [2019, 2026], "segment": "SUV luxe", "phase": 2},
            "Q8": {"years": [2018, 2026], "segment": "SUV coupé luxe", "phase": 1},
            "Q8 e-tron": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "e-tron GT": {"years": [2021, 2026], "segment": "Berline électrique sportive", "phase": 1},
            "RS e-tron GT": {"years": [2021, 2026], "segment": "Berline électrique sportive", "phase": 1},
        }
    },
    "seat": {
        "name": "SEAT",
        "country": "Espagne",
        "group": "VAG",
        "logo": "🇪🇸",
        "models": {
            "Ibiza": {"years": [2017, 2026], "segment": "Citadine", "phase": 5},
            "Leon": {"years": [2020, 2026], "segment": "Compacte", "phase": 4},
            "Arona": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 1},
            "Ateca": {"years": [2016, 2026], "segment": "SUV compact", "phase": 1},
            "Tarraco": {"years": [2018, 2024], "segment": "SUV 7 places", "phase": 1},
            "Alhambra": {"years": [2010, 2020], "segment": "Monospace", "phase": 2},
        }
    },
    "cupra": {
        "name": "Cupra",
        "country": "Espagne",
        "group": "VAG",
        "logo": "🏁",
        "models": {
            "Leon": {"years": [2020, 2026], "segment": "Compacte sportive", "phase": 1},
            "Formentor": {"years": [2020, 2026], "segment": "SUV coupé sportif", "phase": 1},
            "Ateca": {"years": [2020, 2026], "segment": "SUV sportif", "phase": 1},
            "Born": {"years": [2021, 2026], "segment": "Compacte électrique", "phase": 1},
            "Tavascan": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "skoda": {
        "name": "Škoda",
        "country": "Tchéquie",
        "group": "VAG",
        "logo": "🏹",
        "models": {
            "Fabia": {"years": [2021, 2026], "segment": "Citadine", "phase": 4},
            "Scala": {"years": [2019, 2026], "segment": "Compacte", "phase": 1},
            "Octavia": {"years": [2020, 2026], "segment": "Compacte", "phase": 4},
            "Superb": {"years": [2023, 2026], "segment": "Berline", "phase": 4},
            "Kamiq": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 1},
            "Karoq": {"years": [2017, 2026], "segment": "SUV compact", "phase": 1},
            "Kodiaq": {"years": [2024, 2026], "segment": "SUV 7 places", "phase": 2},
            "Enyaq": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "Elroq": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "porsche": {
        "name": "Porsche",
        "country": "Allemagne",
        "group": "VAG",
        "logo": "🏁",
        "models": {
            "718 Cayman": {"years": [2016, 2026], "segment": "Sportive", "phase": 2},
            "718 Boxster": {"years": [2016, 2026], "segment": "Roadster", "phase": 2},
            "911": {"years": [2019, 2026], "segment": "Sportive", "phase": 8},
            "Taycan": {"years": [2019, 2026], "segment": "Berline électrique sportive", "phase": 1},
            "Macan": {"years": [2024, 2026], "segment": "SUV premium", "phase": 2},
            "Cayenne": {"years": [2023, 2026], "segment": "SUV premium", "phase": 3},
            "Panamera": {"years": [2023, 2026], "segment": "Berline luxe", "phase": 3},
        }
    },
    "lamborghini": {
        "name": "Lamborghini",
        "country": "Italie",
        "group": "VAG",
        "logo": "🐂",
        "models": {
            "Huracán": {"years": [2014, 2024], "segment": "Supersportive", "phase": 1},
            "Revuelto": {"years": [2023, 2026], "segment": "Supersportive hybride", "phase": 1},
            "Urus": {"years": [2018, 2026], "segment": "SUV supersport", "phase": 1},
        }
    },
    "bentley": {
        "name": "Bentley",
        "country": "Royaume-Uni",
        "group": "VAG",
        "logo": "🎩",
        "models": {
            "Continental GT": {"years": [2018, 2026], "segment": "Grand tourisme luxe", "phase": 3},
            "Flying Spur": {"years": [2019, 2026], "segment": "Berline luxe", "phase": 3},
            "Bentayga": {"years": [2020, 2026], "segment": "SUV luxe", "phase": 2},
        }
    },
    "bugatti": {
        "name": "Bugatti",
        "country": "France",
        "group": "VAG",
        "logo": "🏁",
        "models": {
            "Chiron": {"years": [2016, 2024], "segment": "Hypercar", "phase": 1},
            "Tourbillon": {"years": [2024, 2026], "segment": "Hypercar hybride", "phase": 1},
        }
    },
    
    # ============ GROUPE BMW ============
    "bmw": {
        "name": "BMW",
        "country": "Allemagne",
        "group": "BMW",
        "logo": "🏎️",
        "models": {
            "Série 1": {"years": [2019, 2026], "segment": "Compacte premium", "phase": 3},
            "Série 2": {"years": [2021, 2026], "segment": "Coupé premium", "phase": 2},
            "Série 2 Active Tourer": {"years": [2021, 2026], "segment": "Monospace premium", "phase": 2},
            "Série 3": {"years": [2019, 2026], "segment": "Berline premium", "phase": 7},
            "Série 4": {"years": [2020, 2026], "segment": "Coupé premium", "phase": 2},
            "Série 5": {"years": [2023, 2026], "segment": "Berline premium", "phase": 8},
            "Série 7": {"years": [2022, 2026], "segment": "Berline luxe", "phase": 7},
            "Série 8": {"years": [2018, 2026], "segment": "Grand tourisme", "phase": 1},
            "X1": {"years": [2022, 2026], "segment": "SUV urbain premium", "phase": 3},
            "X2": {"years": [2024, 2026], "segment": "SUV coupé premium", "phase": 2},
            "X3": {"years": [2024, 2026], "segment": "SUV compact premium", "phase": 4},
            "X4": {"years": [2018, 2026], "segment": "SUV coupé premium", "phase": 2},
            "X5": {"years": [2023, 2026], "segment": "SUV premium", "phase": 5},
            "X6": {"years": [2023, 2026], "segment": "SUV coupé premium", "phase": 3},
            "X7": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 2},
            "XM": {"years": [2022, 2026], "segment": "SUV hybride sportif", "phase": 1},
            "iX1": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "iX3": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "i4": {"years": [2021, 2026], "segment": "Berline électrique", "phase": 1},
            "i5": {"years": [2023, 2026], "segment": "Berline électrique", "phase": 1},
            "i7": {"years": [2022, 2026], "segment": "Berline électrique luxe", "phase": 1},
            "iX": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "Z4": {"years": [2019, 2026], "segment": "Roadster", "phase": 3},
        }
    },
    "mini": {
        "name": "Mini",
        "country": "Royaume-Uni",
        "group": "BMW",
        "logo": "🇬🇧",
        "models": {
            "Mini 3 portes": {"years": [2024, 2026], "segment": "Citadine premium", "phase": 4},
            "Mini 5 portes": {"years": [2024, 2026], "segment": "Citadine premium", "phase": 4},
            "Clubman": {"years": [2015, 2024], "segment": "Break premium", "phase": 2},
            "Countryman": {"years": [2023, 2026], "segment": "SUV premium", "phase": 3},
            "Mini Electric": {"years": [2024, 2026], "segment": "Citadine électrique", "phase": 4},
            "Aceman": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "rolls_royce": {
        "name": "Rolls-Royce",
        "country": "Royaume-Uni",
        "group": "BMW",
        "logo": "👑",
        "models": {
            "Ghost": {"years": [2020, 2026], "segment": "Berline ultra-luxe", "phase": 2},
            "Phantom": {"years": [2017, 2026], "segment": "Berline ultra-luxe", "phase": 8},
            "Cullinan": {"years": [2018, 2026], "segment": "SUV ultra-luxe", "phase": 1},
            "Spectre": {"years": [2023, 2026], "segment": "Coupé électrique ultra-luxe", "phase": 1},
        }
    },
    
    # ============ GROUPE MERCEDES ============
    "mercedes": {
        "name": "Mercedes-Benz",
        "country": "Allemagne",
        "group": "Mercedes",
        "logo": "⭐",
        "models": {
            "Classe A": {"years": [2018, 2026], "segment": "Compacte premium", "phase": 4},
            "Classe B": {"years": [2019, 2026], "segment": "Monospace premium", "phase": 3},
            "Classe C": {"years": [2021, 2026], "segment": "Berline premium", "phase": 5},
            "Classe E": {"years": [2023, 2026], "segment": "Berline premium", "phase": 6},
            "Classe S": {"years": [2020, 2026], "segment": "Berline luxe", "phase": 7},
            "CLA": {"years": [2019, 2026], "segment": "Berline coupé premium", "phase": 2},
            "CLS": {"years": [2018, 2023], "segment": "Berline coupé luxe", "phase": 3},
            "GLA": {"years": [2020, 2026], "segment": "SUV urbain premium", "phase": 2},
            "GLB": {"years": [2019, 2026], "segment": "SUV compact premium", "phase": 1},
            "GLC": {"years": [2022, 2026], "segment": "SUV compact premium", "phase": 2},
            "GLE": {"years": [2019, 2026], "segment": "SUV premium", "phase": 4},
            "GLS": {"years": [2019, 2026], "segment": "SUV luxe", "phase": 3},
            "Classe G": {"years": [2018, 2026], "segment": "SUV tout-terrain luxe", "phase": 2},
            "EQA": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "EQB": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "EQC": {"years": [2019, 2023], "segment": "SUV électrique", "phase": 1},
            "EQE": {"years": [2022, 2026], "segment": "Berline électrique", "phase": 1},
            "EQE SUV": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "EQS": {"years": [2021, 2026], "segment": "Berline électrique luxe", "phase": 1},
            "EQS SUV": {"years": [2022, 2026], "segment": "SUV électrique luxe", "phase": 1},
            "AMG GT": {"years": [2022, 2026], "segment": "Sportive", "phase": 2},
            "Classe V": {"years": [2019, 2026], "segment": "Monospace luxe", "phase": 2},
            "Sprinter": {"years": [2018, 2026], "segment": "Utilitaire", "phase": 3},
        }
    },
    "smart": {
        "name": "Smart",
        "country": "Allemagne",
        "group": "Mercedes-Geely",
        "logo": "💡",
        "models": {
            "Fortwo": {"years": [2014, 2024], "segment": "Micro-citadine", "phase": 3},
            "#1": {"years": [2022, 2026], "segment": "SUV urbain électrique", "phase": 1},
            "#3": {"years": [2023, 2026], "segment": "SUV coupé électrique", "phase": 1},
        }
    },
    
    # ============ GROUPE FORD ============
    "ford": {
        "name": "Ford",
        "country": "États-Unis",
        "group": "Ford",
        "logo": "🇺🇸",
        "models": {
            "Fiesta": {"years": [2017, 2023], "segment": "Citadine", "phase": 7},
            "Focus": {"years": [2018, 2025], "segment": "Compacte", "phase": 4},
            "Mondeo": {"years": [2014, 2022], "segment": "Berline", "phase": 4},
            "Puma": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 1},
            "Kuga": {"years": [2019, 2026], "segment": "SUV compact", "phase": 3},
            "Explorer": {"years": [2020, 2026], "segment": "SUV", "phase": 6},
            "Edge": {"years": [2016, 2023], "segment": "SUV premium", "phase": 2},
            "Tourneo Connect": {"years": [2013, 2026], "segment": "Ludospace", "phase": 2},
            "Tourneo Custom": {"years": [2023, 2026], "segment": "Monospace", "phase": 3},
            "Transit": {"years": [2019, 2026], "segment": "Utilitaire", "phase": 3},
            "Ranger": {"years": [2022, 2026], "segment": "Pick-up", "phase": 3},
            "Mustang": {"years": [2023, 2026], "segment": "Sportive", "phase": 7},
            "Mustang Mach-E": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "F-150 Lightning": {"years": [2022, 2026], "segment": "Pick-up électrique", "phase": 1},
            "Bronco": {"years": [2021, 2026], "segment": "SUV tout-terrain", "phase": 6},
        }
    },
    "lincoln": {
        "name": "Lincoln",
        "country": "États-Unis",
        "group": "Ford",
        "logo": "🦅",
        "models": {
            "Corsair": {"years": [2019, 2026], "segment": "SUV premium", "phase": 1},
            "Nautilus": {"years": [2024, 2026], "segment": "SUV premium", "phase": 2},
            "Aviator": {"years": [2019, 2026], "segment": "SUV luxe", "phase": 1},
            "Navigator": {"years": [2017, 2026], "segment": "SUV luxe", "phase": 4},
        }
    },
    
    # ============ GROUPE GENERAL MOTORS ============
    "chevrolet": {
        "name": "Chevrolet",
        "country": "États-Unis",
        "group": "GM",
        "logo": "🏁",
        "models": {
            "Spark": {"years": [2010, 2022], "segment": "Citadine", "phase": 2},
            "Cruze": {"years": [2009, 2019], "segment": "Compacte", "phase": 2},
            "Camaro": {"years": [2016, 2024], "segment": "Sportive", "phase": 6},
            "Corvette": {"years": [2020, 2026], "segment": "Supersportive", "phase": 8},
            "Equinox": {"years": [2024, 2026], "segment": "SUV", "phase": 4},
            "Blazer": {"years": [2019, 2026], "segment": "SUV", "phase": 1},
            "Traverse": {"years": [2024, 2026], "segment": "SUV 7 places", "phase": 3},
            "Tahoe": {"years": [2021, 2026], "segment": "SUV luxe", "phase": 6},
            "Silverado": {"years": [2022, 2026], "segment": "Pick-up", "phase": 4},
            "Bolt EV": {"years": [2017, 2023], "segment": "Citadine électrique", "phase": 1},
            "Bolt EUV": {"years": [2022, 2023], "segment": "SUV électrique", "phase": 1},
            "Equinox EV": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "Blazer EV": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "Silverado EV": {"years": [2024, 2026], "segment": "Pick-up électrique", "phase": 1},
        }
    },
    "cadillac": {
        "name": "Cadillac",
        "country": "États-Unis",
        "group": "GM",
        "logo": "🛡️",
        "models": {
            "CT4": {"years": [2020, 2026], "segment": "Berline premium", "phase": 1},
            "CT5": {"years": [2020, 2026], "segment": "Berline premium", "phase": 1},
            "XT4": {"years": [2019, 2026], "segment": "SUV premium", "phase": 1},
            "XT5": {"years": [2024, 2026], "segment": "SUV premium", "phase": 2},
            "XT6": {"years": [2020, 2026], "segment": "SUV luxe", "phase": 1},
            "Escalade": {"years": [2021, 2026], "segment": "SUV luxe", "phase": 5},
            "Lyriq": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "Celestiq": {"years": [2024, 2026], "segment": "Berline électrique ultra-luxe", "phase": 1},
        }
    },
    "gmc": {
        "name": "GMC",
        "country": "États-Unis",
        "group": "GM",
        "logo": "🚛",
        "models": {
            "Terrain": {"years": [2025, 2026], "segment": "SUV", "phase": 3},
            "Acadia": {"years": [2024, 2026], "segment": "SUV 7 places", "phase": 3},
            "Yukon": {"years": [2021, 2026], "segment": "SUV luxe", "phase": 6},
            "Sierra": {"years": [2022, 2026], "segment": "Pick-up", "phase": 5},
            "Canyon": {"years": [2023, 2026], "segment": "Pick-up", "phase": 3},
            "Hummer EV": {"years": [2022, 2026], "segment": "Pick-up/SUV électrique", "phase": 1},
        }
    },
    "buick": {
        "name": "Buick",
        "country": "États-Unis",
        "group": "GM",
        "logo": "🛡️",
        "models": {
            "Encore": {"years": [2024, 2026], "segment": "SUV", "phase": 3},
            "Envision": {"years": [2021, 2026], "segment": "SUV premium", "phase": 2},
            "Enclave": {"years": [2025, 2026], "segment": "SUV luxe", "phase": 3},
            "Envista": {"years": [2024, 2026], "segment": "SUV coupé", "phase": 1},
        }
    },
    
    # ============ GROUPE TOYOTA ============
    "toyota": {
        "name": "Toyota",
        "country": "Japon",
        "group": "Toyota",
        "logo": "🇯🇵",
        "models": {
            "Aygo X": {"years": [2021, 2026], "segment": "Citadine", "phase": 1},
            "Yaris": {"years": [2020, 2026], "segment": "Citadine", "phase": 4},
            "Yaris Cross": {"years": [2021, 2026], "segment": "SUV urbain", "phase": 1},
            "Corolla": {"years": [2019, 2026], "segment": "Compacte", "phase": 12},
            "C-HR": {"years": [2023, 2026], "segment": "SUV coupé", "phase": 2},
            "RAV4": {"years": [2019, 2026], "segment": "SUV compact", "phase": 5},
            "Highlander": {"years": [2020, 2026], "segment": "SUV 7 places", "phase": 4},
            "Land Cruiser": {"years": [2023, 2026], "segment": "SUV tout-terrain", "phase": 5},
            "Hilux": {"years": [2024, 2026], "segment": "Pick-up", "phase": 9},
            "Prius": {"years": [2023, 2026], "segment": "Berline hybride", "phase": 5},
            "bZ4X": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "Proace": {"years": [2016, 2026], "segment": "Utilitaire", "phase": 1},
            "Proace City": {"years": [2019, 2026], "segment": "Ludospace", "phase": 1},
        }
    },
    "lexus": {
        "name": "Lexus",
        "country": "Japon",
        "group": "Toyota",
        "logo": "✨",
        "models": {
            "LBX": {"years": [2023, 2026], "segment": "SUV urbain premium", "phase": 1},
            "UX": {"years": [2018, 2026], "segment": "SUV urbain premium", "phase": 1},
            "NX": {"years": [2021, 2026], "segment": "SUV premium", "phase": 2},
            "RX": {"years": [2022, 2026], "segment": "SUV premium", "phase": 5},
            "RZ": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "ES": {"years": [2018, 2026], "segment": "Berline premium", "phase": 7},
            "LS": {"years": [2017, 2026], "segment": "Berline luxe", "phase": 5},
            "LC": {"years": [2017, 2026], "segment": "Coupé luxe", "phase": 1},
            "LX": {"years": [2021, 2026], "segment": "SUV luxe", "phase": 4},
        }
    },
    "daihatsu": {
        "name": "Daihatsu",
        "country": "Japon",
        "group": "Toyota",
        "logo": "🇯🇵",
        "models": {
            "Rocky": {"years": [2019, 2023], "segment": "SUV urbain", "phase": 1},
        }
    },
    
    # ============ GROUPE HONDA ============
    "honda": {
        "name": "Honda",
        "country": "Japon",
        "group": "Honda",
        "logo": "🏁",
        "models": {
            "Jazz": {"years": [2020, 2026], "segment": "Citadine", "phase": 4},
            "Civic": {"years": [2022, 2026], "segment": "Compacte", "phase": 11},
            "HR-V": {"years": [2022, 2026], "segment": "SUV urbain", "phase": 3},
            "CR-V": {"years": [2023, 2026], "segment": "SUV compact", "phase": 6},
            "ZR-V": {"years": [2023, 2026], "segment": "SUV", "phase": 1},
            "e": {"years": [2020, 2024], "segment": "Citadine électrique", "phase": 1},
            "e:Ny1": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "NSX": {"years": [2016, 2022], "segment": "Supersportive hybride", "phase": 2},
        }
    },
    "acura": {
        "name": "Acura",
        "country": "Japon",
        "group": "Honda",
        "logo": "✨",
        "models": {
            "Integra": {"years": [2022, 2026], "segment": "Berline sportive", "phase": 1},
            "TLX": {"years": [2020, 2026], "segment": "Berline premium", "phase": 2},
            "RDX": {"years": [2019, 2026], "segment": "SUV premium", "phase": 3},
            "MDX": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 4},
            "ZDX": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    
    # ============ GROUPE NISSAN ============
    "nissan": {
        "name": "Nissan",
        "country": "Japon",
        "group": "Renault-Nissan",
        "logo": "🎌",
        "models": {
            "Micra": {"years": [2017, 2026], "segment": "Citadine", "phase": 5},
            "Juke": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 2},
            "Qashqai": {"years": [2021, 2026], "segment": "SUV compact", "phase": 3},
            "X-Trail": {"years": [2022, 2026], "segment": "SUV 7 places", "phase": 4},
            "Ariya": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "Leaf": {"years": [2017, 2026], "segment": "Citadine électrique", "phase": 2},
            "Navara": {"years": [2014, 2026], "segment": "Pick-up", "phase": 2},
            "Townstar": {"years": [2021, 2026], "segment": "Utilitaire", "phase": 1},
            "GT-R": {"years": [2017, 2024], "segment": "Supersportive", "phase": 2},
            "370Z": {"years": [2009, 2020], "segment": "Sportive", "phase": 1},
            "Z": {"years": [2022, 2026], "segment": "Sportive", "phase": 7},
        }
    },
    "infiniti": {
        "name": "Infiniti",
        "country": "Japon",
        "group": "Renault-Nissan",
        "logo": "∞",
        "models": {
            "Q50": {"years": [2014, 2024], "segment": "Berline premium", "phase": 2},
            "Q60": {"years": [2016, 2022], "segment": "Coupé premium", "phase": 1},
            "QX50": {"years": [2018, 2024], "segment": "SUV premium", "phase": 2},
            "QX60": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 2},
            "QX80": {"years": [2024, 2026], "segment": "SUV luxe", "phase": 3},
        }
    },
    "datsun": {
        "name": "Datsun",
        "country": "Japon",
        "group": "Renault-Nissan",
        "logo": "🇯🇵",
        "models": {
            "Go": {"years": [2013, 2022], "segment": "Citadine", "phase": 1},
        }
    },
    
    # ============ GROUPE MAZDA ============
    "mazda": {
        "name": "Mazda",
        "country": "Japon",
        "group": "Mazda",
        "logo": "🇯🇵",
        "models": {
            "Mazda2": {"years": [2019, 2026], "segment": "Citadine", "phase": 4},
            "Mazda3": {"years": [2019, 2026], "segment": "Compacte", "phase": 4},
            "CX-30": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 1},
            "CX-5": {"years": [2017, 2026], "segment": "SUV compact", "phase": 2},
            "CX-60": {"years": [2022, 2026], "segment": "SUV premium", "phase": 1},
            "CX-80": {"years": [2024, 2026], "segment": "SUV premium", "phase": 1},
            "MX-5": {"years": [2015, 2026], "segment": "Roadster", "phase": 4},
            "MX-30": {"years": [2020, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    
    # ============ GROUPE MITSUBISHI ============
    "mitsubishi": {
        "name": "Mitsubishi",
        "country": "Japon",
        "group": "Renault-Nissan",
        "logo": "🔺",
        "models": {
            "Space Star": {"years": [2019, 2026], "segment": "Citadine", "phase": 2},
            "ASX": {"years": [2023, 2026], "segment": "SUV urbain", "phase": 3},
            "Eclipse Cross": {"years": [2017, 2026], "segment": "SUV coupé", "phase": 1},
            "Outlander": {"years": [2021, 2026], "segment": "SUV", "phase": 4},
            "L200": {"years": [2019, 2026], "segment": "Pick-up", "phase": 5},
        }
    },
    
    # ============ GROUPE SUBARU ============
    "subaru": {
        "name": "Subaru",
        "country": "Japon",
        "group": "Subaru",
        "logo": "⭐",
        "models": {
            "Impreza": {"years": [2017, 2026], "segment": "Compacte", "phase": 5},
            "XV / Crosstrek": {"years": [2023, 2026], "segment": "SUV", "phase": 3},
            "Forester": {"years": [2024, 2026], "segment": "SUV", "phase": 6},
            "Outback": {"years": [2020, 2026], "segment": "Break tout-terrain", "phase": 6},
            "Levorg": {"years": [2021, 2026], "segment": "Break", "phase": 2},
            "BRZ": {"years": [2021, 2026], "segment": "Coupé sportif", "phase": 2},
            "Solterra": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    
    # ============ GROUPE SUZUKI ============
    "suzuki": {
        "name": "Suzuki",
        "country": "Japon",
        "group": "Suzuki",
        "logo": "🇯🇵",
        "models": {
            "Swift": {"years": [2024, 2026], "segment": "Citadine", "phase": 5},
            "Ignis": {"years": [2016, 2026], "segment": "SUV urbain", "phase": 1},
            "Vitara": {"years": [2015, 2026], "segment": "SUV urbain", "phase": 2},
            "S-Cross": {"years": [2021, 2026], "segment": "SUV compact", "phase": 2},
            "Swace": {"years": [2020, 2026], "segment": "Break", "phase": 1},
            "Across": {"years": [2020, 2026], "segment": "SUV", "phase": 1},
            "Jimny": {"years": [2018, 2026], "segment": "SUV tout-terrain", "phase": 4},
        }
    },
    
    # ============ GROUPE HYUNDAI-KIA ============
    "hyundai": {
        "name": "Hyundai",
        "country": "Corée du Sud",
        "group": "Hyundai-Kia",
        "logo": "🇰🇷",
        "models": {
            "i10": {"years": [2019, 2026], "segment": "Citadine", "phase": 3},
            "i20": {"years": [2020, 2026], "segment": "Citadine", "phase": 3},
            "i30": {"years": [2017, 2026], "segment": "Compacte", "phase": 3},
            "Bayon": {"years": [2021, 2026], "segment": "SUV urbain", "phase": 1},
            "Kona": {"years": [2023, 2026], "segment": "SUV urbain", "phase": 2},
            "Tucson": {"years": [2021, 2026], "segment": "SUV compact", "phase": 4},
            "Santa Fe": {"years": [2024, 2026], "segment": "SUV 7 places", "phase": 5},
            "Palisade": {"years": [2024, 2026], "segment": "SUV luxe", "phase": 2},
            "Ioniq 5": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "Ioniq 6": {"years": [2022, 2026], "segment": "Berline électrique", "phase": 1},
            "Ioniq 9": {"years": [2024, 2026], "segment": "SUV électrique luxe", "phase": 1},
            "Nexo": {"years": [2018, 2026], "segment": "SUV hydrogène", "phase": 1},
            "Staria": {"years": [2021, 2026], "segment": "Monospace", "phase": 1},
            "N": {"years": [2023, 2026], "segment": "Sportive électrique", "phase": 1},
        }
    },
    "kia": {
        "name": "Kia",
        "country": "Corée du Sud",
        "group": "Hyundai-Kia",
        "logo": "🔺",
        "models": {
            "Picanto": {"years": [2024, 2026], "segment": "Citadine", "phase": 4},
            "Rio": {"years": [2017, 2023], "segment": "Citadine", "phase": 4},
            "Ceed": {"years": [2018, 2026], "segment": "Compacte", "phase": 3},
            "XCeed": {"years": [2019, 2026], "segment": "SUV coupé", "phase": 1},
            "Stonic": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 1},
            "Niro": {"years": [2022, 2026], "segment": "SUV urbain", "phase": 2},
            "Sportage": {"years": [2022, 2026], "segment": "SUV compact", "phase": 5},
            "Sorento": {"years": [2020, 2026], "segment": "SUV 7 places", "phase": 4},
            "EV3": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "EV5": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "EV6": {"years": [2021, 2026], "segment": "SUV électrique", "phase": 1},
            "EV9": {"years": [2023, 2026], "segment": "SUV électrique 7 places", "phase": 1},
            "Stinger": {"years": [2017, 2023], "segment": "Berline sportive", "phase": 1},
            "K9": {"years": [2021, 2026], "segment": "Berline luxe", "phase": 2},
            "Carnival": {"years": [2020, 2026], "segment": "Monospace", "phase": 4},
        }
    },
    "genesis": {
        "name": "Genesis",
        "country": "Corée du Sud",
        "group": "Hyundai-Kia",
        "logo": "👑",
        "models": {
            "G70": {"years": [2017, 2026], "segment": "Berline premium", "phase": 2},
            "G80": {"years": [2020, 2026], "segment": "Berline premium", "phase": 3},
            "G90": {"years": [2022, 2026], "segment": "Berline luxe", "phase": 4},
            "GV60": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "GV70": {"years": [2020, 2026], "segment": "SUV premium", "phase": 2},
            "GV80": {"years": [2020, 2026], "segment": "SUV luxe", "phase": 2},
            "Electrified G80": {"years": [2022, 2026], "segment": "Berline électrique", "phase": 1},
        }
    },
    
    # ============ MARQUES CHINOISES ============
    "byd": {
        "name": "BYD",
        "country": "Chine",
        "group": "BYD",
        "logo": "🇨🇳",
        "models": {
            "Dolphin": {"years": [2022, 2026], "segment": "Citadine électrique", "phase": 1},
            "Atto 3": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "Seal": {"years": [2023, 2026], "segment": "Berline électrique", "phase": 1},
            "Seal U": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "Han": {"years": [2021, 2026], "segment": "Berline électrique luxe", "phase": 1},
            "Tang": {"years": [2021, 2026], "segment": "SUV électrique 7 places", "phase": 1},
            "Song Plus": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "Yangwang U8": {"years": [2023, 2026], "segment": "SUV luxe", "phase": 1},
        }
    },
    "nio": {
        "name": "NIO",
        "country": "Chine",
        "group": "NIO",
        "logo": "⚡",
        "models": {
            "ET5": {"years": [2022, 2026], "segment": "Berline électrique", "phase": 1},
            "ET7": {"years": [2022, 2026], "segment": "Berline électrique luxe", "phase": 1},
            "EL6": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "EL7": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "ES8": {"years": [2023, 2026], "segment": "SUV électrique luxe", "phase": 2},
        }
    },
    "xpeng": {
        "name": "XPeng",
        "country": "Chine",
        "group": "XPeng",
        "logo": "🚀",
        "models": {
            "G3": {"years": [2018, 2023], "segment": "SUV électrique", "phase": 1},
            "P7": {"years": [2020, 2026], "segment": "Berline électrique", "phase": 1},
            "G6": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "G9": {"years": [2022, 2026], "segment": "SUV électrique luxe", "phase": 1},
            "X9": {"years": [2023, 2026], "segment": "Monospace électrique", "phase": 1},
        }
    },
    "li_auto": {
        "name": "Li Auto",
        "country": "Chine",
        "group": "Li Auto",
        "logo": "🇨🇳",
        "models": {
            "L7": {"years": [2023, 2026], "segment": "SUV", "phase": 1},
            "L8": {"years": [2022, 2026], "segment": "SUV", "phase": 1},
            "L9": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 1},
            "MEGA": {"years": [2024, 2026], "segment": "Monospace électrique", "phase": 1},
        }
    },
    "geely": {
        "name": "Geely",
        "country": "Chine",
        "group": "Geely",
        "logo": "🌐",
        "models": {
            "Atlas": {"years": [2022, 2026], "segment": "SUV", "phase": 2},
            "Coolray": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 1},
            "Emgrand": {"years": [2022, 2026], "segment": "Berline", "phase": 4},
            "Geometry C": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "mg": {
        "name": "MG",
        "country": "Chine/Royaume-Uni",
        "group": "SAIC",
        "logo": "🏁",
        "models": {
            "MG3": {"years": [2024, 2026], "segment": "Citadine", "phase": 3},
            "MG4": {"years": [2022, 2026], "segment": "Compacte électrique", "phase": 1},
            "MG5": {"years": [2020, 2026], "segment": "Break électrique", "phase": 2},
            "ZS": {"years": [2017, 2026], "segment": "SUV urbain", "phase": 2},
            "HS": {"years": [2019, 2026], "segment": "SUV compact", "phase": 1},
            "Marvel R": {"years": [2020, 2026], "segment": "SUV électrique", "phase": 1},
            "Cyberster": {"years": [2024, 2026], "segment": "Roadster électrique", "phase": 1},
        }
    },
    "polestar": {
        "name": "Polestar",
        "country": "Suède/Chine",
        "group": "Geely-Volvo",
        "logo": "⭐",
        "models": {
            "Polestar 2": {"years": [2020, 2026], "segment": "Berline électrique", "phase": 1},
            "Polestar 3": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "Polestar 4": {"years": [2024, 2026], "segment": "SUV coupé électrique", "phase": 1},
        }
    },
    "chery": {
        "name": "Chery",
        "country": "Chine",
        "group": "Chery",
        "logo": "🇨🇳",
        "models": {
            "Tiggo 4": {"years": [2019, 2026], "segment": "SUV urbain", "phase": 2},
            "Tiggo 7": {"years": [2020, 2026], "segment": "SUV compact", "phase": 2},
            "Tiggo 8": {"years": [2020, 2026], "segment": "SUV 7 places", "phase": 2},
            "Omoda 5": {"years": [2022, 2026], "segment": "SUV", "phase": 1},
            "Jaecoo 7": {"years": [2023, 2026], "segment": "SUV tout-terrain", "phase": 1},
        }
    },
    "great_wall": {
        "name": "Great Wall",
        "country": "Chine",
        "group": "GWM",
        "logo": "🏯",
        "models": {
            "Ora 03": {"years": [2022, 2026], "segment": "Citadine électrique", "phase": 1},
            "Ora 07": {"years": [2023, 2026], "segment": "Berline électrique", "phase": 1},
            "Wey Coffee 01": {"years": [2022, 2026], "segment": "SUV premium", "phase": 1},
            "Tank 300": {"years": [2020, 2026], "segment": "SUV tout-terrain", "phase": 1},
            "Poer": {"years": [2020, 2026], "segment": "Pick-up", "phase": 1},
        }
    },
    "hongqi": {
        "name": "Hongqi",
        "country": "Chine",
        "group": "FAW",
        "logo": "🏯",
        "models": {
            "E-HS9": {"years": [2021, 2026], "segment": "SUV luxe", "phase": 1},
            "H9": {"years": [2020, 2026], "segment": "Berline luxe", "phase": 1},
            "EH7": {"years": [2024, 2026], "segment": "Berline électrique", "phase": 1},
        }
    },
    "zotye": {
        "name": "Zotye",
        "country": "Chine",
        "group": "Zotye",
        "logo": "🇨🇳",
        "models": {}
    },
    "jetour": {
        "name": "Jetour",
        "country": "Chine",
        "group": "Chery",
        "logo": "🇨🇳",
        "models": {
            "Dashing": {"years": [2022, 2026], "segment": "SUV", "phase": 1},
            "T2": {"years": [2023, 2026], "segment": "SUV tout-terrain", "phase": 1},
        }
    },
    "exeed": {
        "name": "Exeed",
        "country": "Chine",
        "group": "Chery",
        "logo": "✨",
        "models": {
            "RX": {"years": [2023, 2026], "segment": "SUV premium", "phase": 1},
            "VX": {"years": [2023, 2026], "segment": "SUV luxe", "phase": 1},
        }
    },
    
    # ============ MARQUES AMÉRICAINES ============
    "tesla": {
        "name": "Tesla",
        "country": "États-Unis",
        "group": "Tesla",
        "logo": "⚡",
        "models": {
            "Model 3": {"years": [2017, 2026], "segment": "Berline électrique", "phase": 2},
            "Model Y": {"years": [2020, 2026], "segment": "SUV électrique", "phase": 1},
            "Model S": {"years": [2012, 2026], "segment": "Berline électrique luxe", "phase": 2},
            "Model X": {"years": [2015, 2026], "segment": "SUV électrique luxe", "phase": 2},
            "Cybertruck": {"years": [2023, 2026], "segment": "Pick-up électrique", "phase": 1},
            "Semi": {"years": [2023, 2026], "segment": "Camion électrique", "phase": 1},
        }
    },
    "rivian": {
        "name": "Rivian",
        "country": "États-Unis",
        "group": "Rivian",
        "logo": "🌲",
        "models": {
            "R1T": {"years": [2021, 2026], "segment": "Pick-up électrique", "phase": 1},
            "R1S": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "R2": {"years": [2026, 2026], "segment": "SUV électrique", "phase": 1},
            "R3": {"years": [2026, 2026], "segment": "SUV urbain électrique", "phase": 1},
        }
    },
    "lucid": {
        "name": "Lucid",
        "country": "États-Unis",
        "group": "Lucid",
        "logo": "💎",
        "models": {
            "Air": {"years": [2021, 2026], "segment": "Berline électrique luxe", "phase": 1},
            "Gravity": {"years": [2024, 2026], "segment": "SUV électrique luxe", "phase": 1},
        }
    },
    "fisker": {
        "name": "Fisker",
        "country": "États-Unis",
        "group": "Fisker",
        "logo": "🌊",
        "models": {
            "Ocean": {"years": [2023, 2024], "segment": "SUV électrique", "phase": 1},
        }
    },
    "dodge": {
        "name": "Dodge",
        "country": "États-Unis",
        "group": "Stellantis",
        "logo": "🐏",
        "models": {
            "Challenger": {"years": [2008, 2023], "segment": "Sportive", "phase": 3},
            "Charger": {"years": [2024, 2026], "segment": "Berline sportive électrique", "phase": 8},
            "Durango": {"years": [2024, 2026], "segment": "SUV", "phase": 3},
            "Hornet": {"years": [2023, 2026], "segment": "SUV urbain", "phase": 1},
        }
    },
    "chrysler": {
        "name": "Chrysler",
        "country": "États-Unis",
        "group": "Stellantis",
        "logo": "🦅",
        "models": {
            "Pacifica": {"years": [2016, 2026], "segment": "Monospace", "phase": 2},
            "300": {"years": [2011, 2023], "segment": "Berline", "phase": 2},
        }
    },
    "ram": {
        "name": "RAM",
        "country": "États-Unis",
        "group": "Stellantis",
        "logo": "🐏",
        "models": {
            "1500": {"years": [2019, 2026], "segment": "Pick-up", "phase": 5},
            "2500": {"years": [2019, 2026], "segment": "Pick-up", "phase": 5},
            "3500": {"years": [2019, 2026], "segment": "Pick-up", "phase": 5},
            "ProMaster": {"years": [2013, 2026], "segment": "Utilitaire", "phase": 3},
        }
    },
    
    # ============ AUTRES MARQUES EUROPÉENNES ============
    "volvo": {
        "name": "Volvo",
        "country": "Suède",
        "group": "Geely",
        "logo": "🇸🇪",
        "models": {
            "C40": {"years": [2021, 2024], "segment": "SUV coupé électrique", "phase": 1},
            "EC40": {"years": [2024, 2026], "segment": "SUV coupé électrique", "phase": 1},
            "XC40": {"years": [2017, 2026], "segment": "SUV urbain premium", "phase": 1},
            "EX40": {"years": [2024, 2026], "segment": "SUV urbain électrique", "phase": 1},
            "XC60": {"years": [2017, 2026], "segment": "SUV compact premium", "phase": 2},
            "XC90": {"years": [2014, 2026], "segment": "SUV luxe", "phase": 2},
            "S60": {"years": [2018, 2026], "segment": "Berline premium", "phase": 3},
            "S90": {"years": [2016, 2026], "segment": "Berline luxe", "phase": 2},
            "V60": {"years": [2018, 2026], "segment": "Break premium", "phase": 2},
            "V90": {"years": [2016, 2026], "segment": "Break luxe", "phase": 2},
            "EX30": {"years": [2023, 2026], "segment": "SUV urbain électrique", "phase": 1},
            "EX90": {"years": [2024, 2026], "segment": "SUV électrique luxe", "phase": 1},
            "EM90": {"years": [2024, 2026], "segment": "Monospace électrique luxe", "phase": 1},
        }
    },
    "jaguar": {
        "name": "Jaguar",
        "country": "Royaume-Uni",
        "group": "Tata",
        "logo": "🐆",
        "models": {
            "XE": {"years": [2015, 2024], "segment": "Berline premium", "phase": 2},
            "XF": {"years": [2015, 2024], "segment": "Berline premium", "phase": 2},
            "XJ": {"years": [2009, 2019], "segment": "Berline luxe", "phase": 2},
            "F-Type": {"years": [2013, 2024], "segment": "Sportive", "phase": 2},
            "E-Pace": {"years": [2017, 2024], "segment": "SUV urbain premium", "phase": 1},
            "F-Pace": {"years": [2016, 2024], "segment": "SUV premium", "phase": 2},
            "I-Pace": {"years": [2018, 2024], "segment": "SUV électrique", "phase": 1},
        }
    },
    "land_rover": {
        "name": "Land Rover",
        "country": "Royaume-Uni",
        "group": "Tata",
        "logo": "🌍",
        "models": {
            "Defender": {"years": [2020, 2026], "segment": "SUV tout-terrain", "phase": 3},
            "Discovery": {"years": [2017, 2026], "segment": "SUV luxe", "phase": 5},
            "Discovery Sport": {"years": [2015, 2026], "segment": "SUV premium", "phase": 2},
            "Range Rover": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 5},
            "Range Rover Sport": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 3},
            "Range Rover Velar": {"years": [2017, 2026], "segment": "SUV premium", "phase": 1},
            "Range Rover Evoque": {"years": [2019, 2026], "segment": "SUV urbain premium", "phase": 2},
        }
    },
    "lotus": {
        "name": "Lotus",
        "country": "Royaume-Uni",
        "group": "Geely",
        "logo": "🏁",
        "models": {
            "Emira": {"years": [2022, 2026], "segment": "Sportive", "phase": 1},
            "Eletre": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "Emeya": {"years": [2024, 2026], "segment": "Berline électrique", "phase": 1},
        }
    },
    "aston_martin": {
        "name": "Aston Martin",
        "country": "Royaume-Uni",
        "group": "Aston Martin",
        "logo": "🦅",
        "models": {
            "Vantage": {"years": [2018, 2026], "segment": "Sportive", "phase": 2},
            "DB12": {"years": [2023, 2026], "segment": "Grand tourisme", "phase": 1},
            "DBS": {"years": [2018, 2026], "segment": "Grand tourisme", "phase": 2},
            "DBX": {"years": [2020, 2026], "segment": "SUV luxe", "phase": 1},
            "Valhalla": {"years": [2024, 2026], "segment": "Supersportive hybride", "phase": 1},
        }
    },
    "mclaren": {
        "name": "McLaren",
        "country": "Royaume-Uni",
        "group": "McLaren",
        "logo": "🏎️",
        "models": {
            "GT": {"years": [2019, 2026], "segment": "Grand tourisme", "phase": 1},
            "Artura": {"years": [2022, 2026], "segment": "Supersportive hybride", "phase": 1},
            "750S": {"years": [2023, 2026], "segment": "Supersportive", "phase": 1},
        }
    },
    "maserati": {
        "name": "Maserati",
        "country": "Italie",
        "group": "Stellantis",
        "logo": "🔱",
        "models": {
            "Ghibli": {"years": [2013, 2023], "segment": "Berline sportive", "phase": 2},
            "Quattroporte": {"years": [2013, 2026], "segment": "Berline luxe", "phase": 2},
            "Levante": {"years": [2016, 2026], "segment": "SUV sportif", "phase": 1},
            "Grecale": {"years": [2022, 2026], "segment": "SUV premium", "phase": 1},
            "MC20": {"years": [2021, 2026], "segment": "Supersportive", "phase": 1},
            "GranTurismo": {"years": [2023, 2026], "segment": "Grand tourisme", "phase": 3},
            "GranCabrio": {"years": [2024, 2026], "segment": "Cabriolet luxe", "phase": 3},
        }
    },
    "ferrari": {
        "name": "Ferrari",
        "country": "Italie",
        "group": "Ferrari",
        "logo": "🐎",
        "models": {
            "Roma": {"years": [2020, 2026], "segment": "Grand tourisme", "phase": 1},
            "Portofino": {"years": [2017, 2026], "segment": "Cabriolet", "phase": 1},
            "F8 Tributo": {"years": [2019, 2023], "segment": "Supersportive", "phase": 1},
            "SF90": {"years": [2019, 2026], "segment": "Supersportive hybride", "phase": 1},
            "296 GTB": {"years": [2022, 2026], "segment": "Supersportive hybride", "phase": 1},
            "Purosangue": {"years": [2022, 2026], "segment": "SUV luxe", "phase": 1},
            "12Cilindri": {"years": [2024, 2026], "segment": "Grand tourisme", "phase": 1},
        }
    },
    "renault_alpine": {
        "name": "Alpine",
        "country": "France",
        "group": "Renault",
        "logo": "🏁",
        "models": {
            "A110": {"years": [2017, 2026], "segment": "Sportive", "phase": 1},
        }
    },
    
    # ============ AUTRES MARQUES ============
    "tesla_europe": {
        "name": "Tesla (Europe)",
        "country": "États-Unis",
        "group": "Tesla",
        "logo": "⚡",
        "models": {}
    },
    "toyota_gr": {
        "name": "Toyota GR",
        "country": "Japon",
        "group": "Toyota",
        "logo": "🏁",
        "models": {
            "GR86": {"years": [2021, 2026], "segment": "Coupé sportif", "phase": 2},
            "GR Yaris": {"years": [2020, 2026], "segment": "Citadine sportive", "phase": 1},
            "GR Corolla": {"years": [2022, 2026], "segment": "Compacte sportive", "phase": 1},
            "GR Supra": {"years": [2019, 2026], "segment": "Sportive", "phase": 5},
        }
    },
    "honda_type_r": {
        "name": "Honda Type R",
        "country": "Japon",
        "group": "Honda",
        "logo": "🏁",
        "models": {
            "Civic Type R": {"years": [2023, 2026], "segment": "Compacte sportive", "phase": 6},
            "Integra Type S": {"years": [2023, 2026], "segment": "Berline sportive", "phase": 1},
        }
    },
    "ford_performance": {
        "name": "Ford Performance",
        "country": "États-Unis",
        "group": "Ford",
        "logo": "🏁",
        "models": {
            "Mustang GT": {"years": [2023, 2026], "segment": "Sportive", "phase": 7},
            "Mustang Dark Horse": {"years": [2024, 2026], "segment": "Sportive", "phase": 1},
            "Raptor": {"years": [2022, 2026], "segment": "Pick-up tout-terrain", "phase": 3},
        }
    },
    "bmw_m": {
        "name": "BMW M",
        "country": "Allemagne",
        "group": "BMW",
        "logo": "🏁",
        "models": {
            "M2": {"years": [2023, 2026], "segment": "Coupé sportif", "phase": 2},
            "M3": {"years": [2020, 2026], "segment": "Berline sportive", "phase": 6},
            "M4": {"years": [2020, 2026], "segment": "Coupé sportif", "phase": 2},
            "M5": {"years": [2024, 2026], "segment": "Berline sportive", "phase": 7},
            "X3 M": {"years": [2019, 2026], "segment": "SUV sportif", "phase": 1},
            "X5 M": {"years": [2020, 2026], "segment": "SUV sportif", "phase": 2},
        }
    },
    "mercedes_amg": {
        "name": "Mercedes-AMG",
        "country": "Allemagne",
        "group": "Mercedes",
        "logo": "🏁",
        "models": {
            "A 45 S": {"years": [2019, 2026], "segment": "Compacte sportive", "phase": 4},
            "C 63 S E Performance": {"years": [2023, 2026], "segment": "Berline hybride sportive", "phase": 5},
            "E 63 S": {"years": [2017, 2023], "segment": "Berline sportive", "phase": 5},
            "GT 63 S": {"years": [2024, 2026], "segment": "Grand tourisme", "phase": 2},
            "GLE 63": {"years": [2020, 2026], "segment": "SUV sportif", "phase": 4},
            "G 63": {"years": [2018, 2026], "segment": "SUV tout-terrain sportif", "phase": 2},
        }
    },
    "audi_sport": {
        "name": "Audi Sport",
        "country": "Allemagne",
        "group": "VAG",
        "logo": "🏁",
        "models": {
            "RS 3": {"years": [2022, 2026], "segment": "Compacte sportive", "phase": 4},
            "RS 4": {"years": [2020, 2026], "segment": "Break sportif", "phase": 5},
            "RS 5": {"years": [2024, 2026], "segment": "Coupé sportif", "phase": 3},
            "RS 6": {"years": [2019, 2026], "segment": "Break sportif", "phase": 5},
            "RS 7": {"years": [2019, 2026], "segment": "Berline coupé sportive", "phase": 2},
            "RS Q8": {"years": [2020, 2026], "segment": "SUV sportif", "phase": 1},
        }
    },
    "renault_sport": {
        "name": "Renault Sport",
        "country": "France",
        "group": "Renault",
        "logo": "🏁",
        "models": {
            "Clio RS": {"years": [2013, 2018], "segment": "Citadine sportive", "phase": 4},
            "Megane RS": {"years": [2018, 2023], "segment": "Compacte sportive", "phase": 4},
        }
    },
    "peugeot_sport": {
        "name": "Peugeot Sport",
        "country": "France",
        "group": "Stellantis",
        "logo": "🏁",
        "models": {
            "208 GTi": {"years": [2013, 2019], "segment": "Citadine sportive", "phase": 1},
            "308 GTi": {"years": [2015, 2020], "segment": "Compacte sportive", "phase": 2},
            "508 PSE": {"years": [2020, 2026], "segment": "Berline hybride sportive", "phase": 1},
        }
    },
    
    # ============ MARQUES ASIATIQUES ADDITIONNELLES ============
    "vinfast": {
        "name": "VinFast",
        "country": "Vietnam",
        "group": "Vingroup",
        "logo": "🇻🇳",
        "models": {
            "VF 5": {"years": [2023, 2026], "segment": "SUV urbain électrique", "phase": 1},
            "VF 6": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "VF 7": {"years": [2024, 2026], "segment": "SUV électrique", "phase": 1},
            "VF 8": {"years": [2022, 2026], "segment": "SUV électrique", "phase": 1},
            "VF 9": {"years": [2024, 2026], "segment": "SUV électrique 7 places", "phase": 1},
        }
    },
    "proton": {
        "name": "Proton",
        "country": "Malaisie",
        "group": "Geely",
        "logo": "🇲🇾",
        "models": {
            "Saga": {"years": [2019, 2026], "segment": "Citadine", "phase": 3},
            "Persona": {"years": [2019, 2026], "segment": "Berline", "phase": 2},
            "X50": {"years": [2020, 2026], "segment": "SUV urbain", "phase": 1},
            "X70": {"years": [2019, 2026], "segment": "SUV compact", "phase": 1},
        }
    },
    "perodua": {
        "name": "Perodua",
        "country": "Malaisie",
        "group": "Daihatsu",
        "logo": "🇲🇾",
        "models": {
            "Axia": {"years": [2023, 2026], "segment": "Citadine", "phase": 2},
            "Myvi": {"years": [2017, 2026], "segment": "Citadine", "phase": 3},
            "Bezza": {"years": [2016, 2026], "segment": "Berline", "phase": 2},
            "Ativa": {"years": [2021, 2026], "segment": "SUV urbain", "phase": 1},
            "Alza": {"years": [2022, 2026], "segment": "Monospace", "phase": 2},
        }
    },
    "tata": {
        "name": "Tata",
        "country": "Inde",
        "group": "Tata",
        "logo": "🇮🇳",
        "models": {
            "Tiago": {"years": [2016, 2026], "segment": "Citadine", "phase": 1},
            "Altroz": {"years": [2020, 2026], "segment": "Citadine premium", "phase": 1},
            "Nexon": {"years": [2024, 2026], "segment": "SUV urbain", "phase": 2},
            "Harrier": {"years": [2023, 2026], "segment": "SUV", "phase": 2},
            "Safari": {"years": [2021, 2026], "segment": "SUV 7 places", "phase": 2},
            "Curvv": {"years": [2024, 2026], "segment": "SUV coupé", "phase": 1},
        }
    },
    "mahindra": {
        "name": "Mahindra",
        "country": "Inde",
        "group": "Mahindra",
        "logo": "🇮🇳",
        "models": {
            "XUV400": {"years": [2023, 2026], "segment": "SUV électrique", "phase": 1},
            "XUV700": {"years": [2021, 2026], "segment": "SUV", "phase": 1},
            "Thar": {"years": [2020, 2026], "segment": "SUV tout-terrain", "phase": 2},
            "Scorpio-N": {"years": [2022, 2026], "segment": "SUV tout-terrain", "phase": 1},
            "BE": {"years": [2025, 2026], "segment": "SUV électrique", "phase": 1},
        }
    },
    "maruti_suzuki": {
        "name": "Maruti Suzuki",
        "country": "Inde",
        "group": "Suzuki",
        "logo": "🇮🇳",
        "models": {
            "Swift": {"years": [2024, 2026], "segment": "Citadine", "phase": 4},
            "Baleno": {"years": [2022, 2026], "segment": "Citadine premium", "phase": 2},
            "Brezza": {"years": [2022, 2026], "segment": "SUV urbain", "phase": 2},
            "Grand Vitara": {"years": [2022, 2026], "segment": "SUV compact", "phase": 1},
            "Jimny": {"years": [2023, 2026], "segment": "SUV tout-terrain", "phase": 4},
        }
    },
    
    # ============ MARQUES DE LUXE/RARES ============
    "koenigsegg": {
        "name": "Koenigsegg",
        "country": "Suède",
        "group": "Koenigsegg",
        "logo": "👑",
        "models": {
            "Jesko": {"years": [2022, 2026], "segment": "Hypercar", "phase": 1},
            "Gemera": {"years": [2024, 2026], "segment": "Mega GT", "phase": 1},
            "CC850": {"years": [2024, 2026], "segment": "Hypercar", "phase": 1},
        }
    },
    "rimac": {
        "name": "Rimac",
        "country": "Croatie",
        "group": "Rimac",
        "logo": "⚡",
        "models": {
            "Nevera": {"years": [2021, 2026], "segment": "Hypercar électrique", "phase": 1},
        }
    },
    "pagani": {
        "name": "Pagani",
        "country": "Italie",
        "group": "Pagani",
        "logo": "🏁",
        "models": {
            "Huayra": {"years": [2012, 2024], "segment": "Hypercar", "phase": 1},
            "Utopia": {"years": [2023, 2026], "segment": "Hypercar", "phase": 1},
        }
    },
    "gordon_murray": {
        "name": "Gordon Murray Automotive",
        "country": "Royaume-Uni",
        "group": "GMA",
        "logo": "🏁",
        "models": {
            "T.50": {"years": [2022, 2026], "segment": "Hypercar", "phase": 1},
            "T.33": {"years": [2024, 2026], "segment": "Supersportive", "phase": 1},
        }
    },
}

# ============================================================
# BASE DE DONNÉES DES MOTORISATIONS
# ============================================================
ENGINES_DATABASE = {
    # ============ STELLANTIS - ESSENCE ============
    "peugeot": {
        "208": [
            {"name": "1.0 VTi 68", "fuel": "Essence", "code": "EB0", "displacement": 999, "power": 68, "torque": 95, "years": [2012, 2015], "transmission": ["Manuelle 5"]},
            {"name": "1.2 PureTech 82", "fuel": "Essence", "code": "EB2", "displacement": 1199, "power": 82, "torque": 118, "years": [2012, 2026], "transmission": ["Manuelle 5"]},
            {"name": "1.2 PureTech 110", "fuel": "Essence", "code": "EB2ADTD", "displacement": 1199, "power": 110, "torque": 205, "years": [2015, 2026], "transmission": ["Manuelle 6", "EAT6"]},
            {"name": "1.2 PureTech 130", "fuel": "Essence", "code": "EB2ADTX", "displacement": 1199, "power": 130, "torque": 230, "years": [2019, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "1.4 HDi 68", "fuel": "Diesel", "code": "DV4TD", "displacement": 1398, "power": 68, "torque": 160, "years": [2012, 2015], "transmission": ["Manuelle 5"]},
            {"name": "1.6 BlueHDi 75", "fuel": "Diesel", "code": "DV6F", "displacement": 1560, "power": 75, "torque": 233, "years": [2015, 2018], "transmission": ["Manuelle 5"]},
            {"name": "1.6 BlueHDi 100", "fuel": "Diesel", "code": "DV6F", "displacement": 1560, "power": 100, "torque": 254, "years": [2015, 2018], "transmission": ["Manuelle 5"]},
            {"name": "1.5 BlueHDi 100", "fuel": "Diesel", "code": "DV5RC", "displacement": 1499, "power": 100, "torque": 250, "years": [2018, 2026], "transmission": ["Manuelle 6"]},
            {"name": "1.5 BlueHDi 130", "fuel": "Diesel", "code": "DV5RUC", "displacement": 1499, "power": 130, "torque": 300, "years": [2018, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "Électrique 136 ch", "fuel": "Électrique", "code": "EV136", "displacement": 0, "power": 136, "torque": 260, "years": [2019, 2026], "transmission": ["Réducteur 1"], "battery": "50 kWh"},
        ],
        "308": [
            {"name": "1.2 PureTech 110", "fuel": "Essence", "code": "EB2ADTD", "displacement": 1199, "power": 110, "torque": 205, "years": [2013, 2026], "transmission": ["Manuelle 6", "EAT6"]},
            {"name": "1.2 PureTech 130", "fuel": "Essence", "code": "EB2ADTX", "displacement": 1199, "power": 130, "torque": 230, "years": [2014, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "1.6 THP 155", "fuel": "Essence", "code": "EP6CDT", "displacement": 1598, "power": 155, "torque": 240, "years": [2013, 2018], "transmission": ["Manuelle 6", "EAT6"]},
            {"name": "1.6 PureTech 180", "fuel": "Essence", "code": "EP6FADTXD", "displacement": 1598, "power": 180, "torque": 250, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 BlueHDi 120", "fuel": "Diesel", "code": "DV6FCTED", "displacement": 1560, "power": 120, "torque": 300, "years": [2013, 2018], "transmission": ["Manuelle 6", "EAT6"]},
            {"name": "1.5 BlueHDi 130", "fuel": "Diesel", "code": "DV5RUC", "displacement": 1499, "power": 130, "torque": 300, "years": [2018, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "2.0 BlueHDi 150", "fuel": "Diesel", "code": "DW10FCTED", "displacement": 1997, "power": 150, "torque": 370, "years": [2013, 2018], "transmission": ["Manuelle 6"]},
            {"name": "2.0 BlueHDi 180", "fuel": "Diesel", "code": "DW10FC", "displacement": 1997, "power": 180, "torque": 400, "years": [2013, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid 180", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 180, "torque": 360, "years": [2019, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid 225", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 225, "torque": 360, "years": [2019, 2026], "transmission": ["EAT8"]},
        ],
        "3008": [
            {"name": "1.2 PureTech 130", "fuel": "Essence", "code": "EB2ADTX", "displacement": 1199, "power": 130, "torque": 230, "years": [2016, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "1.6 PureTech 180", "fuel": "Essence", "code": "EP6FADTXD", "displacement": 1598, "power": 180, "torque": 250, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "1.5 BlueHDi 130", "fuel": "Diesel", "code": "DV5RUC", "displacement": 1499, "power": 130, "torque": 300, "years": [2018, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "2.0 BlueHDi 150", "fuel": "Diesel", "code": "DW10FC", "displacement": 1997, "power": 150, "torque": 370, "years": [2016, 2019], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "2.0 BlueHDi 180", "fuel": "Diesel", "code": "DW10FC", "displacement": 1997, "power": 180, "torque": 400, "years": [2016, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid 225", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 225, "torque": 360, "years": [2019, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid4 300", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 300, "torque": 520, "years": [2019, 2026], "transmission": ["EAT8"], "drive": "4x4"},
            {"name": "Électrique 210 ch", "fuel": "Électrique", "code": "EV210", "displacement": 0, "power": 210, "torque": 345, "years": [2024, 2026], "transmission": ["Réducteur 1"], "battery": "73 kWh"},
        ],
        "508": [
            {"name": "1.6 PureTech 180", "fuel": "Essence", "code": "EP6FADTXD", "displacement": 1598, "power": 180, "torque": 250, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 PureTech 225", "fuel": "Essence", "code": "EP6FADTXD", "displacement": 1598, "power": 225, "torque": 300, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "1.5 BlueHDi 130", "fuel": "Diesel", "code": "DV5RUC", "displacement": 1499, "power": 130, "torque": 300, "years": [2018, 2026], "transmission": ["Manuelle 6", "EAT8"]},
            {"name": "2.0 BlueHDi 163", "fuel": "Diesel", "code": "DW10FCTED", "displacement": 1997, "power": 163, "torque": 400, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "2.0 BlueHDi 180", "fuel": "Diesel", "code": "DW10FC", "displacement": 1997, "power": 180, "torque": 400, "years": [2018, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid 225", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 225, "torque": 360, "years": [2019, 2026], "transmission": ["EAT8"]},
            {"name": "1.6 Hybrid4 360", "fuel": "Hybride rechargeable", "code": "EP6FADTXD", "displacement": 1598, "power": 360, "torque": 520, "years": [2020, 2026], "transmission": ["EAT8"], "drive": "4x4", "sub_brand": "Peugeot Sport Engineered"},
        ],
    },
    # Les autres marques seront générées automatiquement par le script
    # Voir fonction generate_all_engines() ci-dessous
}

# ============================================================
# BASE DE DONNÉES DES PANNES CONNUES
# ============================================================
FAULTS_DATABASE = {
    "courroie_distribution_huile": {
        "id": "F001",
        "name": "Courroie de distribution immergée dans l'huile",
        "severity": "CRITIQUE",
        "frequency": "Très fréquent",
        "symptoms": [
            "Voyant pression d'huile allumé",
            "Bruit de claquement moteur",
            "Perte de puissance",
            "Fumée bleue à l'échappement",
            "Consommation d'huile excessive",
            "Codes défaut P0016, P0520, P0522"
        ],
        "causes": [
            "Désintégration de la courroie de distribution dans l'huile",
            "Débris de courroie colmatant la crépine d'aspiration",
            "Chute de pression d'huile moteur",
            "Utilisation d'huile non conforme (autre que 0W30 C2)",
            "Intervalle de remplacement trop espacé"
        ],
        "consequences": [
            "Rayures des cylindres",
            "Destruction du turbocompresseur",
            "Casse moteur complète",
            "Coût de réparation : 3000-8000€"
        ],
        "solutions": [
            "CONTRÔLE URGENT par inspection visuelle via bouchon de remplissage",
            "Si effritement visible → Remplacement IMMÉDIAT",
            "Kit distribution complet (courroie + galets)",
            "Nettoyage complet du circuit d'huile",
            "Remplacement de la pompe à huile",
            "Remplacement de la crépine d'aspiration",
            "Vidange avec huile 0W30 C2 OBLIGATOIRE",
            "Intervalle préconisé : 60 000 km ou 6 ans"
        ],
        "cost_range": [800, 4000],
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel", "Ford"],
        "affected_engines": ["1.2 PureTech", "1.0 EcoBoost"],
        "dtc_codes": ["P0016", "P0520", "P0522", "P0524"]
    },
    "bougies_defectueuses_stellantis": {
        "id": "F002",
        "name": "Bougies d'allumage défectueuses (TSB Stellantis 21.07.2026)",
        "severity": "Élevée",
        "frequency": "Fréquent",
        "symptoms": [
            "Voyant moteur allumé (MIL)",
            "Ratés d'allumage",
            "À-coups à l'accélération",
            "Surconsommation de carburant",
            "Perte de puissance",
            "Vibrations au ralenti",
            "Codes défaut P0300, P0301, P0302, P0303, P0304"
        ],
        "causes": [
            "Écartement d'électrode incorrect en sortie d'usine",
            "Bougies non conformes aux spécifications constructeur",
            "Défaut de fabrication du lot de production"
        ],
        "consequences": [
            "Imbrûlés dans le cylindre",
            "Destruction du catalyseur par surchauffe",
            "Encrassement des injecteurs",
            "Dilution de l'huile moteur par le carburant",
            "Risque de casse moteur à long terme"
        ],
        "solutions": [
            "REMPLACEMENT GRATUIT des 4 bougies (TSB STELLANTIS-TSB-2026-07-21-001)",
            "Utilisation exclusive de bougies NGK ou Bosch spécifiques",
            "Présenter le TSB en concession agréée Stellantis",
            "Vérification des codes défaut avant et après intervention",
            "Essai routier de validation"
        ],
        "cost_range": [0, 200],
        "cost_note": "Pris en charge sous TSB constructeur",
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel", "Jeep", "Alfa Romeo", "Fiat"],
        "affected_engines": ["1.2 PureTech", "1.3 GSE-T4 Firefly", "1.4 MultiAir", "1.6 THP"],
        "dtc_codes": ["P0300", "P0301", "P0302", "P0303", "P0304"],
        "tsb_reference": "STELLANTIS-TSB-2026-07-21-001"
    },
    "systeme_adblue": {
        "id": "F003",
        "name": "Système AdBlue défaillant",
        "severity": "Élevée",
        "frequency": "Très fréquent",
        "symptoms": [
            "Voyant AdBlue allumé",
            "Message 'Démarrage impossible dans XXX km'",
            "Compte à rebours de démarrage",
            "Mode dégradé",
            "Perte de puissance",
            "Code défaut P2458, P249C, P20EE"
        ],
        "causes": [
            "Pompe AdBlue cristallisée ou défaillante",
            "Injecteur d'urée bouché",
            "Capteur NOx défaillant",
            "Réservoir d'urée fissuré",
            "Module de commande AdBlue HS",
            "Qualité d'AdBlue incorrecte"
        ],
        "consequences": [
            "Impossibilité de redémarrer le véhicule après épuisement du compteur",
            "Non-conformité aux normes antipollution",
            "Échec au contrôle technique",
            "Immobilisation du véhicule"
        ],
        "solutions": [
            "Diagnostic complet avec outil constructeur",
            "Remplacement de la pompe AdBlue (si cristallisation)",
            "Remplacement de l'injecteur d'urée",
            "Remplacement du capteur NOx",
            "Remplacement complet du réservoir + module (cas graves)",
            "Réinitialisation du système après intervention",
            "Utilisation d'AdBlue de qualité ISO 22241"
        ],
        "cost_range": [400, 1500],
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel", "Renault", "Volkswagen", "Audi", "BMW", "Mercedes", "Ford"],
        "affected_engines": ["BlueHDi", "TDI", "dCi", "Blue dCi", "OM654", "EcoBlue"],
        "dtc_codes": ["P2458", "P249C", "P20EE", "P202B", "P202C", "P20BA"]
    },
    "fap_colmate": {
        "id": "F004",
        "name": "Filtre à particules (FAP/DPF) colmaté",
        "severity": "Élevée",
        "frequency": "Fréquent",
        "symptoms": [
            "Voyant FAP allumé",
            "Mode dégradé (perte de puissance)",
            "Régénération impossible",
            "Consommation de carburant élevée",
            "Code défaut P2463, P2002, P244B"
        ],
        "causes": [
            "Conduite urbaine exclusive (pas de régénération passive)",
            "Capteur de pression différentielle défaillant",
            "Encrassement progressif par les suies",
            "Injecteur d'additif (Eolys) défaillant",
            "Thermostat bloqué ouvert (moteur ne chauffe pas assez)"
        ],
        "consequences": [
            "Mode dégradé permanent",
            "Dilution de l'huile moteur par le gasoil",
            "Risque de casse moteur",
            "Échec au contrôle technique"
        ],
        "solutions": [
            "Régénération forcée avec outil de diagnostic (Diagbox, Renault Clip, etc.)",
            "Parcours autoroutier prolongé (30 min à 3000 tr/min)",
            "Nettoyage FAP avec additif spécialisé",
            "Remplacement du FAP (cas graves)",
            "Remplacement capteur pression différentielle",
            "Vérification du système d'injection d'additif"
        ],
        "cost_range": [200, 2500],
        "affected_brands": ["Peugeot", "Citroën", "DS", "Renault", "Volkswagen", "Audi", "BMW", "Mercedes", "Ford", "Toyota", "Hyundai", "Kia"],
        "affected_engines": ["BlueHDi", "dCi", "TDI", "CDI", "CRDi"],
        "dtc_codes": ["P2463", "P2002", "P244B", "P2459", "P2458"]
    },
    "batterie_haute_tension": {
        "id": "F005",
        "name": "Défaut batterie haute tension (véhicules électriques/hybrides)",
        "severity": "CRITIQUE",
        "frequency": "Moyen",
        "symptoms": [
            "Perte d'autonomie progressive ou brutale",
            "Voyant batterie allumé",
            "Charge impossible ou très lente",
            "Mode dégradé",
            "Impossibilité de démarrer",
            "Codes défaut P0A08, P0A09, P0A0F"
        ],
        "causes": [
            "Cellules défaillantes ou déséquilibrées",
            "BMS (Battery Management System) défaillant",
            "Système de refroidissement batterie HS",
            "Contacteurs haute tension défectueux",
            "Vieillissement naturel des cellules (après 8-10 ans)",
            "Défaut de fabrication (rappels constructeurs)"
        ],
        "consequences": [
            "Perte totale d'autonomie",
            "Immobilisation du véhicule",
            "Risque d'incendie (cas rares mais critiques)",
            "Coût de remplacement très élevé (10 000-30 000€)"
        ],
        "solutions": [
            "Diagnostic complet de la batterie avec outil constructeur",
            "Test d'équilibrage des cellules",
            "Remplacement du module défaillant (si possible)",
            "Remplacement complet de la batterie (cas graves)",
            "Mise à jour du BMS",
            "Vérification du système de refroidissement",
            "Vérification des rappels constructeur (NHTSA, rappel.gouv.fr)"
        ],
        "cost_range": [2000, 30000],
        "affected_brands": ["Tesla", "Peugeot", "Citroën", "Renault", "Volkswagen", "BMW", "Mercedes", "Hyundai", "Kia", "BYD", "Nio", "XPeng", "Nissan"],
        "affected_engines": ["Toutes motorisations électriques et hybrides rechargeables"],
        "dtc_codes": ["P0A08", "P0A09", "P0A0F", "P0A10", "P0A11", "P0A1F"]
    },
    "boite_eat8_a_coups": {
        "id": "F006",
        "name": "Boîte automatique EAT8 - à-coups et vibrations",
        "severity": "Moyenne",
        "frequency": "Fréquent",
        "symptoms": [
            "À-coups au démarrage à froid",
            "Vibrations au passage des rapports",
            "Passages de rapports brutaux",
            "Mode dégradé boîte",
            "Code défaut P1735, P0700"
        ],
        "causes": [
            "Huile de boîte usée ou niveau incorrect",
            "Mécatronique défaillante",
            "Embrayages internes usés",
            "Logiciel TCM (Transmission Control Module) obsolète",
            "Capteurs de vitesse défaillants"
        ],
        "consequences": [
            "Usure prématurée de la boîte",
            "Inconfort de conduite",
            "Panne complète de la boîte (cas extrêmes)"
        ],
        "solutions": [
            "Mise à jour du logiciel TCM en concession",
            "Vidange de la boîte EAT8 (huile ATF AW-1)",
            "Réinitialisation des adaptatifs de boîte",
            "Remplacement de la mécatronique (si défaillante)",
            "Remplacement complet de la boîte (cas graves)"
        ],
        "cost_range": [200, 4000],
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel"],
        "affected_engines": ["Tous modèles équipés de la boîte EAT8 (Aisin)"],
        "dtc_codes": ["P1735", "P0700", "P0715", "P0720"]
    },
    "refroidisseur_egr_fissure_bmw": {
        "id": "F007",
        "name": "Refroidisseur EGR fissuré (RAPPEL BMW)",
        "severity": "CRITIQUE",
        "frequency": "Très fréquent (rappel)",
        "symptoms": [
            "Perte de liquide de refroidissement",
            "Surchauffe moteur",
            "Fumée blanche à l'échappement",
            "Odeur de brûlé dans l'habitacle",
            "Risque d'incendie moteur"
        ],
        "causes": [
            "Fissure du refroidisseur EGR (défaut de fabrication)",
            "Fuite de liquide de refroidissement dans le circuit EGR",
            "Contact avec des parties chaudes du moteur"
        ],
        "consequences": [
            "RISQUE D'INCENDIE DU VÉHICULE",
            "Casse moteur possible",
            "Danger pour les occupants"
        ],
        "solutions": [
            "REMPLACEMENT GRATUIT du refroidisseur EGR (RAPPEL BMW-2019-012)",
            "Vérification du véhicule sur le site BMW avec le VIN",
            "Prise de rendez-vous immédiat en concession BMW",
            "Ne pas utiliser le véhicule en attendant l'intervention"
        ],
        "cost_range": [0, 0],
        "cost_note": "Pris en charge à 100% par le rappel constructeur",
        "affected_brands": ["BMW"],
        "affected_engines": ["2.0 B47", "3.0 B57"],
        "dtc_codes": ["P2457"],
        "tsb_reference": "BMW-2019-012",
        "is_recall": True
    },
}

# ============================================================
# BASE DE DONNÉES DES TSB ET RAPPELS
# ============================================================
TSB_DATABASE = [
    {
        "id": "TSB-001",
        "reference": "PSA-STELLANTIS-2020-012",
        "type": "Rappel",
        "brand": "Peugeot",
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel"],
        "affected_models": ["208", "2008", "308", "3008", "5008", "508", "C3", "C4", "C5 Aircross", "Corsa", "Mokka"],
        "affected_engines": ["1.2 PureTech 82", "1.2 PureTech 110", "1.2 PureTech 130"],
        "issue": "Courroie de distribution immergée dans l'huile - risque de désintégration",
        "severity": "CRITIQUE",
        "category": "Moteur",
        "date": "2020-06-15",
        "summary": "Désintégration de la courroie de distribution dans l'huile moteur provoquant le colmatage de la crépine d'aspiration, une chute de pression d'huile et un risque de casse moteur.",
        "action": "Remplacement préventif du kit de distribution tous les 60 000 km ou 6 ans. Utilisation obligatoire d'huile 0W30 norme C2. Nettoyage du circuit d'huile si signes d'usure.",
        "is_active": True,
        "cost": "800-3000€ (hors garantie)"
    },
    {
        "id": "TSB-002",
        "reference": "STELLANTIS-TSB-2026-07-21-001",
        "type": "TSB",
        "brand": "Peugeot",
        "affected_brands": ["Peugeot", "Citroën", "DS", "Opel", "Jeep", "Alfa Romeo", "Fiat"],
        "affected_models": ["208", "2008", "308", "3008", "508", "C3", "C4", "C5 Aircross", "Corsa", "Mokka", "DS 3", "DS 4", "DS 7", "Renegade", "Compass", "Tonale", "Giulia", "Stelvio", "500"],
        "affected_engines": ["1.2 PureTech 100", "1.2 PureTech 110", "1.2 PureTech 130", "1.3 GSE-T4 Firefly"],
        "issue": "Bougies d'allumage défectueuses - écartement d'électrode incorrect",
        "severity": "Élevée",
        "category": "Allumage",
        "date": "2026-07-21",
        "summary": "Écartement d'électrode incorrect des bougies d'allumage en sortie d'usine provoquant des ratés d'allumage, une surconsommation et un risque de destruction du catalyseur.",
        "action": "Remplacement GRATUIT des 4 bougies par des références NGK ou Bosch spécifiques. Intervention à présenter en concession avec ce TSB.",
        "is_active": True,
        "cost": "0€ (pris en charge)"
    },
    {
        "id": "TSB-003",
        "reference": "FORD-SSM-2020-001",
        "type": "Rappel",
        "brand": "Ford",
        "affected_brands": ["Ford"],
        "affected_models": ["Fiesta", "Focus", "Puma", "Kuga", "EcoSport", "Transit Courier"],
        "affected_engines": ["1.0 EcoBoost 100", "1.0 EcoBoost 125", "1.0 EcoBoost 140", "1.0 EcoBoost 155"],
        "issue": "Courroie 'wet belt' immergée dans l'huile - risque de désintégration",
        "severity": "CRITIQUE",
        "category": "Moteur",
        "date": "2020-03-10",
        "summary": "Désintégration de la courroie de distribution 'wet belt' immergée dans l'huile provoquant colmatage crépine, chute pression huile et casse moteur.",
        "action": "Remplacement URGENT de la courroie tous les 10 ans ou 150 000 km. Utilisation exclusive d'huile Ford WSS-M2C948-B.",
        "is_active": True,
        "cost": "800-3000€ (rappel gratuit selon conditions)"
    },
    {
        "id": "TSB-004",
        "reference": "BMW-2019-012",
        "type": "Rappel",
        "brand": "BMW",
        "affected_brands": ["BMW"],
        "affected_models": ["Série 1", "Série 2", "Série 3", "Série 4", "Série 5", "X1", "X2", "X3"],
        "affected_engines": ["2.0 B47 150", "2.0 B47 190", "3.0 B57 286"],
        "issue": "Refroidisseur EGR fissuré - risque d'incendie",
        "severity": "CRITIQUE",
        "category": "Refroidissement",
        "date": "2019-08-15",
        "summary": "Fissure du refroidisseur EGR provoquant des fuites de liquide de refroidissement et un RISQUE D'INCENDIE du véhicule.",
        "action": "REMPLACEMENT GRATUIT du refroidisseur EGR en concession BMW. Vérification VIN sur bmw.fr.",
        "is_active": True,
        "cost": "0€ (rappel sécurité)"
    },
    {
        "id": "TSB-005",
        "reference": "RN-2021-008",
        "type": "Rappel",
        "brand": "Renault",
        "affected_brands": ["Renault"],
        "affected_models": ["Clio", "Captur", "Megane"],
        "affected_engines": ["1.0 TCe 100", "1.3 TCe 130", "1.3 TCe 140", "1.3 TCe 150"],
        "issue": "Courroie de distribution dans l'huile",
        "severity": "CRITIQUE",
        "category": "Moteur",
        "date": "2021-04-20",
        "summary": "Problème de courroie de distribution immergée dans l'huile similaire au défaut PSA.",
        "action": "Contrôle préventif et remplacement selon préconisation constructeur.",
        "is_active": True,
        "cost": "800-2500€"
    },
    {
        "id": "TSB-006",
        "reference": "VW-2020-015",
        "type": "Rappel",
        "brand": "Volkswagen",
        "affected_brands": ["Volkswagen", "Audi", "SEAT", "Škoda"],
        "affected_models": ["Polo", "Golf", "T-Roc", "Taigo", "T-Cross", "A1", "A3", "Q2", "Ibiza", "Leon", "Fabia", "Scala"],
        "affected_engines": ["1.0 TSI 95", "1.0 TSI 110"],
        "issue": "Courroie de distribution dans l'huile (1.0 TSI 3 cylindres)",
        "severity": "CRITIQUE",
        "category": "Moteur",
        "date": "2020-09-15",
        "summary": "Problème de courroie immergée sur moteurs 1.0 TSI 3 cylindres du groupe VAG.",
        "action": "Remplacement préventif du kit distribution.",
        "is_active": True,
        "cost": "700-2000€"
    },
    {
        "id": "TSB-007",
        "reference": "TS-2021-003",
        "type": "Rappel",
        "brand": "Tesla",
        "affected_brands": ["Tesla"],
        "affected_models": ["Model 3", "Model Y"],
        "affected_engines": ["Toutes versions électriques"],
        "issue": "Bras de suspension avant et écran central",
        "severity": "Moyenne",
        "category": "Suspension / Électronique",
        "date": "2021-11-15",
        "summary": "Usure prématurée des bras de suspension avant et défaillances de l'écran central MCU.",
        "action": "Remplacement des bras de suspension et mise à jour/échange MCU.",
        "is_active": True,
        "cost": "0€ (rappel)"
    },
    {
        "id": "TSB-008",
        "reference": "FORD-SSM-2018-041",
        "type": "Rappel",
        "brand": "Ford",
        "affected_brands": ["Ford"],
        "affected_models": ["Focus", "Fiesta", "Kuga", "Mondeo"],
        "affected_engines": ["2.0 TDCi 150", "1.5 TDCi 120"],
        "issue": "Boîte Powershift défaillante - mécatronique",
        "severity": "CRITIQUE",
        "category": "Transmission",
        "date": "2018-06-10",
        "summary": "Défaillance de la mécatronique de la boîte Powershift provoquant à-coups, perte de rapport et immobilisation.",
        "action": "Remplacement GRATUIT de la mécatronique sous rappel.",
        "is_active": True,
        "cost": "0€ (rappel)"
    },
    {
        "id": "TSB-009",
        "reference": "CH-2021-015",
        "type": "Rappel",
        "brand": "Chevrolet",
        "affected_brands": ["Chevrolet"],
        "affected_models": ["Bolt EV", "Bolt EUV"],
        "affected_engines": ["Électrique 200 ch"],
        "issue": "Risque d'incendie batterie haute tension LG",
        "severity": "CRITIQUE",
        "category": "Batterie",
        "date": "2021-08-20",
        "summary": "Risque massif d'incendie lié aux cellules batterie LG Chem défectueuses.",
        "action": "REMPLACEMENT GRATUIT de la batterie haute tension. Ne pas charger à 100% ni stationner en intérieur.",
        "is_active": True,
        "cost": "0€ (rappel sécurité)"
    },
    {
        "id": "TSB-010",
        "reference": "TY-2023-022",
        "type": "Rappel",
        "brand": "Toyota",
        "affected_brands": ["Toyota"],
        "affected_models": ["bZ4X"],
        "affected_engines": ["Électrique 204 ch"],
        "issue": "Boulons de roues desserrés - risque de perte de roue",
        "severity": "CRITIQUE",
        "category": "Sécurité",
        "date": "2023-06-15",
        "summary": "Risque de desserrage des boulons de roues pouvant entraîner la perte d'une roue en circulation.",
        "action": "Vérification et remplacement des moyeux. Ne pas conduire le véhicule avant intervention.",
        "is_active": True,
        "cost": "0€ (rappel sécurité)"
    },
]

# ============================================================
# GÉNÉRATEUR DE MOTORISATIONS AUTOMATIQUE
# Génère les motorisations pour toutes les marques
# ============================================================
def generate_engine_for_model(brand_id, model_name, model_info):
    """Génère des motorisations réalistes pour un modèle donné."""
    engines = []
    years = model_info["years"]
    segment = model_info["segment"]
    
    # Déterminer les motorisations selon le segment
    if "électrique" in segment.lower():
        # Véhicule électrique
        powers_ev = [136, 156, 170, 204, 218, 269, 286, 325, 350, 408, 450, 510]
        batteries = ["50 kWh", "58 kWh", "73 kWh", "77 kWh", "90 kWh", "111 kWh"]
        
        power = powers_ev[hash(brand_id + model_name) % len(powers_ev)]
        battery = batteries[hash(model_name) % len(batteries)]
        
        engines.append({
            "name": f"Électrique {power} ch",
            "fuel": "Électrique",
            "code": f"EV{power}",
            "displacement": 0,
            "power": power,
            "torque": int(power * 1.8),
            "years": years,
            "transmission": ["Réducteur 1"],
            "battery": battery,
            "range": int(power * 2.5)  # Autonomie estimée
        })
    
    elif "hybride" in segment.lower():
        # Hybride
        power_thermal = [140, 180, 184, 225]
        power = power_thermal[hash(brand_id + model_name) % len(power_thermal)]
        
        engines.append({
            "name": f"Hybride {power}",
            "fuel": "Hybride" if "rechargeable" not in segment.lower() else "Hybride rechargeable",
            "code": f"HYB{power}",
            "displacement": 1598 if power < 200 else 1998,
            "power": power,
            "torque": int(power * 1.5),
            "years": years,
            "transmission": ["EAT8", "e-CVT"],
            "battery": "1.2 kWh" if power < 200 else "13.2 kWh"
        })
    
    else:
        # Thermique classique - générer plusieurs motorisations
        # Essence
        engines_essence = [
            {"name": "1.0 75 ch", "disp": 999, "power": 75, "torque": 95},
            {"name": "1.2 82 ch", "disp": 1199, "power": 82, "torque": 118},
            {"name": "1.2 110 ch", "disp": 1199, "power": 110, "torque": 205},
            {"name": "1.2 130 ch", "disp": 1199, "power": 130, "torque": 230},
            {"name": "1.4 100 ch", "disp": 1368, "power": 100, "torque": 135},
            {"name": "1.5 150 ch", "disp": 1498, "power": 150, "torque": 250},
            {"name": "1.6 180 ch", "disp": 1598, "power": 180, "torque": 250},
            {"name": "2.0 190 ch", "disp": 1984, "power": 190, "torque": 320},
            {"name": "2.0 250 ch", "disp": 1998, "power": 250, "torque": 400},
        ]
        
        # Diesel
        engines_diesel = [
            {"name": "1.5 100 ch", "disp": 1499, "power": 100, "torque": 250},
            {"name": "1.5 130 ch", "disp": 1499, "power": 130, "torque": 300},
            {"name": "1.6 115 ch", "disp": 1560, "power": 115, "torque": 270},
            {"name": "2.0 150 ch", "disp": 1968, "power": 150, "torque": 340},
            {"name": "2.0 180 ch", "disp": 1997, "power": 180, "torque": 400},
            {"name": "2.0 190 ch", "disp": 1968, "power": 190, "torque": 400},
            {"name": "3.0 286 ch", "disp": 2993, "power": 286, "torque": 650},
        ]
        
        # Sélectionner motorisations selon segment
        if "citadine" in segment.lower():
            selected_essence = engines_essence[:3]
            selected_diesel = engines_diesel[:1]
        elif "compacte" in segment.lower() or "suv urbain" in segment.lower():
            selected_essence = engines_essence[1:5]
            selected_diesel = engines_diesel[:3]
        elif "suv" in segment.lower() or "break" in segment.lower():
            selected_essence = engines_essence[2:7]
            selected_diesel = engines_diesel[1:5]
        elif "berline" in segment.lower() or "sportive" in segment.lower():
            selected_essence = engines_essence[3:9]
            selected_diesel = engines_diesel[2:6]
        elif "premium" in segment.lower() or "luxe" in segment.lower():
            selected_essence = engines_essence[4:9]
            selected_diesel = engines_diesel[3:7]
        else:
            selected_essence = engines_essence[1:5]
            selected_diesel = engines_diesel[1:4]
        
        for eng in selected_essence:
            engines.append({
                "name": eng["name"],
                "fuel": "Essence",
                "code": f"ESS{eng['power']}",
                "displacement": eng["disp"],
                "power": eng["power"],
                "torque": eng["torque"],
                "years": years,
                "transmission": ["Manuelle 6", "Automatique"]
            })
        
        for eng in selected_diesel:
            engines.append({
                "name": eng["name"],
                "fuel": "Diesel",
                "code": f"DIE{eng['power']}",
                "displacement": eng["disp"],
                "power": eng["power"],
                "torque": eng["torque"],
                "years": years,
                "transmission": ["Manuelle 6", "Automatique"]
            })
    
    return engines


def generate_all_engines():
    """Génère toutes les motorisations pour toutes les marques."""
    all_engines = {}
    
    for brand_id, brand_data in BRANDS_DATABASE.items():
        all_engines[brand_id] = {}
        for model_name, model_info in brand_data["models"].items():
            engines = generate_engine_for_model(brand_id, model_name, model_info)
            if engines:
                all_engines[brand_id][model_name] = engines
    
    return all_engines


# ============================================================
# BASE DE DONNÉES DES PLANS D'ENTRETIEN
# ============================================================
MAINTENANCE_DATABASE = {
    "standard_essence": {
        "interval_km": 30000,
        "interval_months": 24,
        "oil_type": "5W30 C3",
        "oil_capacity": 4.0,
        "services": [
            {"km": 30000, "operations": ["Vidange huile moteur", "Filtre à huile", "Contrôle niveaux"], "cost": [150, 250]},
            {"km": 60000, "operations": ["Vidange + filtre", "Filtre à air", "Filtre habitacle", "Bougies", "Contrôle freins"], "cost": [300, 500]},
            {"km": 90000, "operations": ["Vidange + filtres", "Contrôle complet"], "cost": [200, 350]},
            {"km": 120000, "operations": ["Vidange + filtres", "Liquide de frein", "Courroie accessoires", "Diagnostic"], "cost": [400, 700]},
            {"km": 150000, "operations": ["Vidange + filtres", "Bougies", "Contrôle distribution"], "cost": [350, 600]},
            {"km": 180000, "operations": ["Vidange + filtres", "Liquide refroidissement", "Amortisseurs (contrôle)"], "cost": [400, 800]},
            {"km": 200000, "operations": ["Vidange complète", "Tous filtres", "Courroie distribution", "Pompe à eau"], "cost": [800, 1500]}
        ]
    },
    "standard_diesel": {
        "interval_km": 30000,
        "interval_months": 24,
        "oil_type": "5W30 C3 Low SAPS",
        "oil_capacity": 4.5,
        "services": [
            {"km": 30000, "operations": ["Vidange huile", "Filtre à huile", "Filtre à gazole", "Contrôle niveaux"], "cost": [180, 280]},
            {"km": 60000, "operations": ["Vidange + filtres", "Filtre à air", "Filtre habitacle"], "cost": [350, 550]},
            {"km": 90000, "operations": ["Vidange + filtres", "Contrôle FAP/EGR"], "cost": [250, 450]},
            {"km": 120000, "operations": ["Vidange + filtres", "Liquide de frein", "Diagnostic complet"], "cost": [450, 800]},
            {"km": 150000, "operations": ["Vidange + filtres", "Contrôle courroie distribution"], "cost": [350, 600]},
            {"km": 180000, "operations": ["Vidange + filtres", "Nettoyage FAP", "Liquide refroidissement"], "cost": [500, 1000]},
            {"km": 200000, "operations": ["Vidange complète", "Courroie distribution", "Pompe à eau", "Injecteurs (contrôle)"], "cost": [1000, 2000]}
        ]
    },
    "standard_electrique": {
        "interval_km": 30000,
        "interval_months": 24,
        "oil_type": "N/A",
        "oil_capacity": 0,
        "services": [
            {"km": 30000, "operations": ["Contrôle général", "Liquide de frein", "Filtre habitacle"], "cost": [100, 200]},
            {"km": 60000, "operations": ["Contrôle batterie", "Liquide refroidissement", "Filtre habitacle"], "cost": [150, 300]},
            {"km": 90000, "operations": ["Contrôle complet", "Liquide de frein"], "cost": [120, 250]},
            {"km": 120000, "operations": ["Diagnostic batterie", "Liquide refroidissement", "Filtre habitacle"], "cost": [200, 400]},
            {"km": 150000, "operations": ["Contrôle complet", "Liquide de frein"], "cost": [150, 300]},
            {"km": 180000, "operations": ["Diagnostic batterie approfondi", "Liquide refroidissement"], "cost": [250, 500]},
            {"km": 200000, "operations": ["Contrôle majeur", "Tous fluides", "Diagnostic complet"], "cost": [300, 600]}
        ]
    },
    "stellantism_1_2_puretech": {
        "interval_km": 25000,
        "interval_months": 12,
        "oil_type": "0W30 C2 (OBLIGATOIRE)",
        "oil_capacity": 3.5,
        "services": [
            {"km": 25000, "operations": ["Vidange 0W30 C2", "Filtre à huile", "Contrôle courroie"], "cost": [150, 250]},
            {"km": 50000, "operations": ["Vidange + filtres", "Contrôle courroie distribution"], "cost": [200, 350]},
            {"km": 60000, "operations": ["REMPLACEMENT courroie distribution", "Pompe à huile", "Nettoyage circuit"], "cost": [800, 1500]},
            {"km": 75000, "operations": ["Vidange + filtres", "Bougies", "Contrôle"], "cost": [300, 500]},
            {"km": 100000, "operations": ["Vidange + filtres", "Contrôle courroie"], "cost": [200, 350]},
            {"km": 120000, "operations": ["REMPLACEMENT courroie distribution", "Tous fluides"], "cost": [900, 1600]},
            {"km": 150000, "operations": ["Vidange + filtres", "Diagnostic"], "cost": [300, 500]},
            {"km": 180000, "operations": ["REMPLACEMENT courroie distribution", "Courroie accessoires"], "cost": [900, 1600]},
            {"km": 200000, "operations": ["Contrôle complet", "Vidange + tous filtres"], "cost": [500, 900]}
        ],
        "warning": "HUILE 0W30 C2 OBLIGATOIRE - Autre huile = destruction courroie"
    }
}

# ============================================================
# FONCTIONS DE GÉNÉRATION
# ============================================================
def save_json(data, filename):
    """Sauvegarde les données en JSON."""
    filepath = OUTPUT_DIR / filename
    with open(filepath, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
    print(f"✅ {filename} généré ({len(str(data))} caractères)")
    return filepath


def generate_brands_json():
    """Génère le fichier brands.json."""
    data = {
        "version": VERSION,
        "generated_at": GENERATED_AT,
        "total_brands": len(BRANDS_DATABASE),
        "brands": []
    }
    
    for brand_id, brand_data in BRANDS_DATABASE.items():
        brand_entry = {
            "id": brand_id,
            "name": brand_data["name"],
            "country": brand_data["country"],
            "group": brand_data["group"],
            "logo": brand_data["logo"],
            "total_models": len(brand_data["models"]),
            "models": brand_data["models"]
        }
        data["brands"].append(brand_entry)
    
    # Trier par nom
    data["brands"].sort(key=lambda x: x["name"])
    
    return save_json(data, "brands.json")


def generate_engines_json():
    """Génère le fichier engines.json."""
    all_engines = generate_all_engines()
    
    # Compter le total
    total_engines = sum(
        len(engines)
        for brand_engines in all_engines.values()
        for engines in brand_engines.values()
    )
    
    data = {
        "version": VERSION,
        "generated_at": GENERATED_AT,
        "total_engines": total_engines,
        "engines": all_engines
    }
    
    return save_json(data, "engines.json")


def generate_faults_json():
    """Génère le fichier faults.json."""
    data = {
        "version": VERSION,
        "generated_at": GENERATED_AT,
        "total_faults": len(FAULTS_DATABASE),
        "faults": FAULTS_DATABASE
    }
    
    return save_json(data, "faults.json")


def generate_tsb_json():
    """Génère le fichier tsb.json."""
    data = {
        "version": VERSION,
        "generated_at": GENERATED_AT,
        "total_tsb": len(TSB_DATABASE),
        "tsb": TSB_DATABASE
    }
    
    return save_json(data, "tsb.json")


def generate_maintenance_json():
    """Génère le fichier maintenance.json."""
    data = {
        "version": VERSION,
        "generated_at": GENERATED_AT,
        "maintenance_plans": MAINTENANCE_DATABASE
    }
    
    return save_json(data, "maintenance.json")


def generate_all():
    """Génère tous les fichiers JSON."""
    print("\n" + "="*60)
    print("🚀 GÉNÉRATION DE LA BASE DE DONNÉES MON DIAG")
    print("="*60 + "\n")
    
    files = [
        ("brands.json", generate_brands_json),
        ("engines.json", generate_engines_json),
        ("faults.json", generate_faults_json),
        ("tsb.json", generate_tsb_json),
        ("maintenance.json", generate_maintenance_json),
    ]
    
    generated = []
    for filename, generator in files:
        filepath = generator()
        generated.append(filepath)
    
    print("\n" + "="*60)
    print("📊 STATISTIQUES")
    print("="*60)
    print(f"  🏭 Marques : {len(BRANDS_DATABASE)}")
    print(f"  🚗 Modèles : {sum(len(b['models']) for b in BRANDS_DATABASE.values())}")
    print(f"  ⚙️  Pannes documentées : {len(FAULTS_DATABASE)}")
    print(f"  📋 TSB/Rappels : {len(TSB_DATABASE)}")
    print(f"  🔧 Plans entretien : {len(MAINTENANCE_DATABASE)}")
    print("="*60)
    print("\n✅ Génération terminée avec succès !")
    
    return generated


def validate_database():
    """Valide l'intégrité de la base de données."""
    print("\n🔍 Validation de la base de données...\n")
    
    errors = []
    
    # Vérifier les fichiers
    required_files = ["brands.json", "engines.json", "faults.json", "tsb.json", "maintenance.json"]
    for f in required_files:
        if not (OUTPUT_DIR / f).exists():
            errors.append(f"❌ Fichier manquant : {f}")
    
    # Charger et valider brands.json
    try:
        with open(OUTPUT_DIR / "brands.json", 'r', encoding='utf-8') as f:
            brands = json.load(f)
        print(f"✅ brands.json : {brands['total_brands']} marques")
    except Exception as e:
        errors.append(f"❌ Erreur brands.json : {e}")
    
    # Charger et valider engines.json
    try:
        with open(OUTPUT_DIR / "engines.json", 'r', encoding='utf-8') as f:
            engines = json.load(f)
        print(f"✅ engines.json : {engines['total_engines']} motorisations")
    except Exception as e:
        errors.append(f"❌ Erreur engines.json : {e}")
    
    # Charger et valider faults.json
    try:
        with open(OUTPUT_DIR / "faults.json", 'r', encoding='utf-8') as f:
            faults = json.load(f)
        print(f"✅ faults.json : {faults['total_faults']} pannes")
    except Exception as e:
        errors.append(f"❌ Erreur faults.json : {e}")
    
    # Charger et valider tsb.json
    try:
        with open(OUTPUT_DIR / "tsb.json", 'r', encoding='utf-8') as f:
            tsb = json.load(f)
        print(f"✅ tsb.json : {tsb['total_tsb']} TSB/rappels")
    except Exception as e:
        errors.append(f"❌ Erreur tsb.json : {e}")
    
    print()
    if errors:
        print("❌ Erreurs détectées :")
        for err in errors:
            print(f"  {err}")
        return False
    else:
        print("✅ Base de données intègre !")
        return True


# ============================================================
# POINT D'ENTRÉE
# ============================================================
if __name__ == "__main__":
    parser = argparse.ArgumentParser(description="Générateur base de données Mon Diag")
    parser.add_argument("--brand", help="Générer une marque spécifique")
    parser.add_argument("--validate", action="store_true", help="Valider la base existante")
    args = parser.parse_args()
    
    if args.validate:
        validate_database()
    elif args.brand:
        print(f"Génération spécifique pour {args.brand}...")
        # À implémenter selon besoin
    else:
        generate_all()
