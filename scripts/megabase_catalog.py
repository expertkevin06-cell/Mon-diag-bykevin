# -*- coding: utf-8 -*-
"""Catalogue des 180 marques automobiles réelles (2006-2027)."""

def B(bid, nom, pays, groupe, region, models_str):
    """Parse une ligne de marque compacte."""
    models = {}
    for chunk in models_str.split(";"):
        if not chunk.strip():
            continue
        parts = chunk.split(":")
        name, y0, y1, seg = parts[0], int(parts[1]), int(parts[2]), parts[3]
        models[name] = {"years": [y0, y1], "segment": seg, "phase": 1}
    return {"id": bid, "name": nom, "country": pays, "group": groupe,
            "region": region, "models": models}

# Format : id|Nom|Pays|Groupe|Région|Modèle:AnnéeDébut:AnnéeFin:Segment;...
CATALOG = [
    # ============ FRANCE (21) ============
    B("peugeot","Peugeot","France","Stellantis","FR","208:2012:2026:Citadine;2008:2013:2026:SUV urbain;308:2013:2026:Compacte;3008:2016:2026:SUV compact;5008:2017:2026:SUV 7 places;508:2018:2026:Berline;Rifter:2018:2026:Ludospace;e-208:2019:2026:Citadine électrique;e-3008:2024:2026:SUV électrique"),
    B("citroen","Citroën","France","Stellantis","FR","C3:2016:2026:Citadine;C3 Aircross:2017:2026:SUV urbain;C4:2020:2026:Compacte;C5 Aircross:2018:2026:SUV compact;Berlingo:2008:2026:Ludospace;ë-C4:2020:2026:Compacte électrique;Ami:2020:2026:Quadricycle électrique"),
    B("renault","Renault","France","Renault","FR","Clio:2019:2026:Citadine;Captur:2019:2026:SUV urbain;Megane:2015:2022:Compacte;Megane E-Tech:2022:2026:Compacte électrique;Austral:2022:2026:SUV compact;Arkana:2021:2026:SUV coupé;Zoe:2012:2024:Citadine électrique;Kangoo:2021:2026:Utilitaire;Master:2019:2026:Utilitaire"),
    B("ds","DS Automobiles","France","Stellantis","FR","DS 3 Crossback:2018:2026:SUV urbain premium;DS 4:2021:2026:Compacte premium;DS 7:2022:2026:SUV premium;DS 9:2020:2026:Berline premium"),
    B("alpine","Alpine","France","Renault","FR","A110:2017:2026:Sportive"),
    B("bugatti","Bugatti","France","VAG","FR","Chiron:2016:2024:Hypercar;Tourbillon:2024:2027:Hypercar hybride"),
    B("pgo","PGO","France","Indépendant","FR","Cévennes:2010:2020:Roadster;Hemera:2010:2020:Coupé"),
    B("secma","Secma","France","Indépendant","FR","F16:2006:2024:Roadster léger"),
    B("venturi","Venturi","Monaco","Indépendant","FR","Fetish:2007:2015:Sportive électrique;Buckeye Bullet:2016:2020:Record électrique"),
    B("ligier","Ligier","France","Indépendant","FR","JS50:2014:2026:Voiture sans permis;JS60:2018:2026:Voiture sans permis"),
    B("aixam","Aixam","France","Indépendant","FR","City:2013:2026:Voiture sans permis;Crossover:2018:2026:Voiture sans permis"),
    B("chatenet","Chatenet","France","Indépendant","FR","CH30:2010:2022:Voiture sans permis;CH40:2015:2026:Voiture sans permis"),
    B("microcar","Microcar","France","Indépendant","FR","M.Go:2016:2026:Voiture sans permis;Dué:2018:2026:Voiture sans permis"),
    B("bellier","Bellier","France","Indépendant","FR","Jade:2012:2024:Voiture sans permis"),
    B("gruau","Gruau","France","Indépendant","FR","Microbus:2015:2026:Utilitaire électrique"),
    B("auverland","Auverland","France","Indépendant","FR","A3:2006:2018:Véhicule tactique"),
    B("delage","Delage","France","Indépendant","FR","D12:2023:2027:Hypercar hybride"),
    B("heuliez","Heuliez","France","Indépendant","FR","Friendly:2008:2013:Électrique"),
    B("bollore","Bolloré","France","Indépendant","FR","Bluesummer:2015:2023:Électrique;Bluebus:2016:2026:Bus électrique"),
    B("hopium","Hopium","France","Indépendant","FR","Machina:2025:2027:Berline hydrogène"),
    B("namx","NamX","France","Indépendant","FR","HUV:2025:2027:SUV hydrogène"),

    # ============ ALLEMAGNE (13) ============
    B("volkswagen","Volkswagen","Allemagne","VAG","DE","Polo:2017:2026:Citadine;Golf:2019:2026:Compacte;Passat:2023:2026:Berline;T-Roc:2017:2026:SUV urbain;Taigo:2021:2026:SUV coupé;Tiguan:2023:2026:SUV compact;Touareg:2018:2026:SUV premium;ID.3:2020:2026:Compacte électrique;ID.4:2021:2026:SUV électrique;ID.7:2024:2026:Berline électrique"),
    B("audi","Audi","Allemagne","VAG","DE","A1:2018:2026:Citadine premium;A3:2020:2026:Compacte premium;A4:2024:2026:Berline premium;A6:2018:2026:Berline premium;Q3:2018:2026:SUV compact premium;Q5:2024:2026:SUV premium;Q7:2019:2026:SUV luxe;Q4 e-tron:2021:2026:SUV électrique;e-tron GT:2021:2026:Berline électrique sportive"),
    B("bmw","BMW","Allemagne","BMW","DE","Série 1:2019:2026:Compacte premium;Série 3:2019:2026:Berline premium;Série 5:2023:2026:Berline premium;X1:2022:2026:SUV urbain premium;X3:2024:2026:SUV compact premium;X5:2023:2026:SUV premium;i4:2021:2026:Berline électrique;iX:2021:2026:SUV électrique"),
    B("mercedes","Mercedes-Benz","Allemagne","Mercedes","DE","Classe A:2018:2026:Compacte premium;Classe C:2021:2026:Berline premium;Classe E:2023:2026:Berline premium;Classe S:2020:2026:Berline luxe;GLA:2020:2026:SUV urbain premium;GLC:2022:2026:SUV compact premium;GLE:2019:2026:SUV premium;EQA:2021:2026:SUV électrique;EQS:2021:2026:Berline électrique luxe"),
    B("porsche","Porsche","Allemagne","VAG","DE","911:2019:2026:Sportive;718 Cayman:2016:2026:Sportive;Taycan:2019:2026:Berline électrique sportive;Macan:2024:2026:SUV premium;Cayenne:2023:2026:SUV premium;Panamera:2023:2026:Berline luxe"),
    B("opel","Opel","Allemagne","Stellantis","DE","Corsa:2019:2026:Citadine;Astra:2021:2026:Compacte;Mokka:2020:2026:SUV urbain;Crossland:2017:2026:SUV urbain;Grandland:2017:2026:SUV compact;Corsa-e:2019:2026:Citadine électrique"),
    B("smart","Smart","Allemagne","Mercedes-Geely","DE","Fortwo:2014:2024:Micro-citadine;#1:2022:2026:SUV urbain électrique;#3:2023:2026:SUV coupé électrique"),
    B("maybach","Maybach","Allemagne","Mercedes","DE","S 580:2021:2026:Berline ultra-luxe;GLS 600:2020:2026:SUV ultra-luxe;EQS 680:2023:2026:SUV électrique ultra-luxe"),
    B("alpina","Alpina","Allemagne","BMW","DE","B3:2020:2026:Berline sportive;B4:2021:2026:Coupé sportif;XB7:2020:2026:SUV sportif"),
    B("brabus","Brabus","Allemagne","Indépendant","DE","700:2018:2026:Préparation luxe;800:2021:2026:Préparation luxe"),
    B("ruf","Ruf","Allemagne","Indépendant","DE","CTR:2017:2026:Supersportive;RGT:2018:2026:Supersportive"),
    B("wiesmann","Wiesmann","Allemagne","Indépendant","DE","Project Thunderball:2023:2027:Roadster électrique"),
    B("borgward","Borgward","Allemagne","Indépendant","DE","BX7:2016:2022:SUV;BX5:2017:2022:SUV compact"),

    # ============ ITALIE (13) ============
    B("fiat","Fiat","Italie","Stellantis","IT","500:2015:2026:Citadine;Panda:2011:2026:Citadine;Tipo:2015:2026:Compacte;500X:2014:2023:SUV urbain;500e:2020:2026:Citadine électrique;600e:2023:2026:SUV urbain électrique"),
    B("alfa_romeo","Alfa Romeo","Italie","Stellantis","IT","Giulia:2016:2026:Berline sportive;Stelvio:2017:2026:SUV sportif;Tonale:2022:2026:SUV compact;Junior:2024:2026:SUV urbain"),
    B("lancia","Lancia","Italie","Stellantis","IT","Ypsilon:2011:2026:Citadine;Ypsilon EV:2024:2026:Citadine électrique"),
    B("ferrari","Ferrari","Italie","Ferrari","IT","Roma:2020:2026:Grand tourisme;296 GTB:2022:2026:Supersportive hybride;SF90:2019:2026:Supersportive hybride;Purosangue:2022:2026:SUV luxe;12Cilindri:2024:2027:Grand tourisme"),
    B("lamborghini","Lamborghini","Italie","VAG","IT","Huracán:2014:2024:Supersportive;Revuelto:2023:2027:Supersportive hybride;Urus:2018:2026:SUV supersport"),
    B("maserati","Maserati","Italie","Stellantis","IT","Ghibli:2013:2023:Berline sportive;Levante:2016:2026:SUV sportif;Grecale:2022:2026:SUV premium;MC20:2021:2026:Supersportive;GranTurismo:2023:2026:Grand tourisme"),
    B("abarth","Abarth","Italie","Stellantis","IT","595:2016:2023:Citadine sportive;500e:2023:2026:Citadine électrique sportive"),
    B("iveco","Iveco","Italie","Indépendant","IT","Daily:2014:2026:Utilitaire;S-Way:2019:2026:Camion"),
    B("pagani","Pagani","Italie","Indépendant","IT","Huayra:2012:2024:Hypercar;Utopia:2023:2027:Hypercar"),
    B("de_tomaso","De Tomaso","Italie","Indépendant","IT","P72:2023:2027:Supersportive"),
    B("bertone","Bertone","Italie","Indépendant","IT","GB110:2024:2027:Supersportive"),
    B("dr_motor","DR Motor","Italie","Indépendant","IT","DR 4.0:2017:2026:SUV urbain;DR 5.0:2019:2026:SUV compact"),
    B("evo","EVO","Italie","Indépendant","IT","Evo3:2021:2026:Citadine;Evo6:2023:2026:SUV urbain"),

    # ============ ROYAUME-UNI (13) ============
    B("jaguar","Jaguar","Royaume-Uni","Tata","UK","XE:2015:2024:Berline premium;XF:2015:2024:Berline premium;F-Type:2013:2024:Sportive;F-Pace:2016:2024:SUV premium;I-Pace:2018:2024:SUV électrique"),
    B("land_rover","Land Rover","Royaume-Uni","Tata","UK","Defender:2020:2026:SUV tout-terrain;Discovery:2017:2026:SUV luxe;Range Rover:2022:2026:SUV luxe;Range Rover Evoque:2019:2026:SUV urbain premium;Range Rover Sport:2022:2026:SUV luxe"),
    B("mini","Mini","Royaume-Uni","BMW","UK","Mini 3 portes:2024:2026:Citadine premium;Countryman:2023:2026:SUV premium;Mini Electric:2024:2026:Citadine électrique;Aceman:2024:2026:SUV électrique"),
    B("aston_martin","Aston Martin","Royaume-Uni","Indépendant","UK","Vantage:2018:2026:Sportive;DB12:2023:2026:Grand tourisme;DBX:2020:2026:SUV luxe"),
    B("bentley","Bentley","Royaume-Uni","VAG","UK","Continental GT:2018:2026:Grand tourisme luxe;Flying Spur:2019:2026:Berline luxe;Bentayga:2020:2026:SUV luxe"),
    B("rolls_royce","Rolls-Royce","Royaume-Uni","BMW","UK","Ghost:2020:2026:Berline ultra-luxe;Cullinan:2018:2026:SUV ultra-luxe;Spectre:2023:2026:Coupé électrique ultra-luxe"),
    B("mclaren","McLaren","Royaume-Uni","Indépendant","UK","Artura:2022:2026:Supersportive hybride;750S:2023:2026:Supersportive"),
    B("lotus","Lotus","Royaume-Uni","Geely","UK","Emira:2022:2026:Sportive;Eletre:2023:2026:SUV électrique;Emeya:2024:2026:Berline électrique"),
    B("mg","MG","Royaume-Uni/Chine","SAIC","UK","MG4:2022:2026:Compacte électrique;ZS:2017:2026:SUV urbain;HS:2019:2026:SUV compact;Cyberster:2024:2026:Roadster électrique"),
    B("morgan","Morgan","Royaume-Uni","Indépendant","UK","Plus Four:2020:2026:Roadster;Super 3:2022:2026:Roadster"),
    B("caterham","Caterham","Royaume-Uni","Indépendant","UK","Seven:2006:2026:Roadster léger"),
    B("tvr","TVR","Royaume-Uni","Indépendant","UK","Griffith:2023:2027:Sportive"),
    B("vauxhall","Vauxhall","Royaume-Uni","Stellantis","UK","Corsa:2019:2026:Citadine;Astra:2021:2026:Compacte;Mokka:2020:2026:SUV urbain"),

    # ============ ESPAGNE (3) ============
    B("seat","SEAT","Espagne","VAG","ES","Ibiza:2017:2026:Citadine;Leon:2020:2026:Compacte;Arona:2017:2026:SUV urbain;Ateca:2016:2026:SUV compact"),
    B("cupra","Cupra","Espagne","VAG","ES","Formentor:2020:2026:SUV coupé sportif;Born:2021:2026:Compacte électrique;Tavascan:2024:2026:SUV électrique"),
    B("santana","Santana","Espagne","Indépendant","ES","Anibal:2006:2011:Tout-terrain"),

    # ============ SCANDINAVIE (4) ============
    B("volvo","Volvo","Suède","Geely","SE","XC40:2017:2026:SUV urbain premium;XC60:2017:2026:SUV compact premium;XC90:2014:2026:SUV luxe;EX30:2023:2026:SUV urbain électrique;EX90:2024:2026:SUV électrique luxe"),
    B("saab","Saab","Suède","Indépendant","SE","9-3:2007:2014:Berline;9-5:2010:2012:Berline"),
    B("koenigsegg","Koenigsegg","Suède","Indépendant","SE","Jesko:2022:2026:Hypercar;Gemera:2024:2027:Mega GT"),
    B("polestar","Polestar","Suède/Chine","Geely-Volvo","SE","Polestar 2:2020:2026:Berline électrique;Polestar 3:2024:2026:SUV électrique;Polestar 4:2024:2026:SUV coupé électrique"),

    # ============ EUROPE EST (12) ============
    B("skoda","Škoda","Tchéquie","VAG","EST","Fabia:2021:2026:Citadine;Octavia:2020:2026:Compacte;Superb:2023:2026:Berline;Kodiaq:2024:2026:SUV 7 places;Enyaq:2021:2026:SUV électrique;Elroq:2024:2026:SUV électrique"),
    B("tatra","Tatra","Tchéquie","Indépendant","EST","T815:2006:2026:Camion"),
    B("dacia","Dacia","Roumanie","Renault","EST","Sandero:2020:2026:Citadine;Duster:2024:2026:SUV;Jogger:2022:2026:Break 7 places;Spring:2021:2026:Citadine électrique;Bigster:2025:2027:SUV"),
    B("aro","ARO","Roumanie","Indépendant","EST","24:2006:2008:Tout-terrain"),
    B("oltcit","Oltcit","Roumanie","Indépendant","EST","Special:2006:2010:Citadine"),
    B("lada","Lada","Russie","Avtovaz","EST","Vesta:2015:2026:Berline;Granta:2011:2026:Berline;Niva:2006:2026:Tout-terrain"),
    B("gaz","GAZ","Russie","Indépendant","EST","Gazelle:2010:2026:Utilitaire"),
    B("uaz","UAZ","Russie","Indépendant","EST","Patriot:2006:2026:Tout-terrain;Hunter:2006:2026:Tout-terrain"),
    B("moskvitch","Moskvitch","Russie","Indépendant","EST","3:2022:2026:Berline;6:2024:2026:SUV"),
    B("aurus","Aurus","Russie","Indépendant","EST","Senat:2018:2026:Berline luxe"),
    B("ravon","Ravon","Ouzbékistan","GM","EST","R2:2016:2022:Citadine;R4:2017:2022:Berline"),
    B("uz_daewoo","Uz-Daewoo","Ouzbékistan","GM","EST","Matiz:2006:2015:Citadine;Nexia:2006:2016:Berline"),

    # ============ JAPON (14) ============
    B("toyota","Toyota","Japon","Toyota","JP","Yaris:2020:2026:Citadine;Corolla:2019:2026:Compacte;C-HR:2023:2026:SUV coupé;RAV4:2019:2026:SUV compact;Highlander:2020:2026:SUV 7 places;Prius:2023:2026:Berline hybride;bZ4X:2022:2026:SUV électrique;Hilux:2024:2026:Pick-up"),
    B("lexus","Lexus","Japon","Toyota","JP","UX:2018:2026:SUV urbain premium;NX:2021:2026:SUV premium;RX:2022:2026:SUV premium;RZ:2023:2026:SUV électrique;ES:2018:2026:Berline premium"),
    B("honda","Honda","Japon","Honda","JP","Jazz:2020:2026:Citadine;Civic:2022:2026:Compacte;HR-V:2022:2026:SUV urbain;CR-V:2023:2026:SUV compact;e:Ny1:2023:2026:SUV électrique"),
    B("acura","Acura","Japon","Honda","JP","TLX:2020:2026:Berline premium;RDX:2019:2026:SUV premium;MDX:2022:2026:SUV luxe;ZDX:2024:2026:SUV électrique"),
    B("nissan","Nissan","Japon","Renault-Nissan","JP","Micra:2017:2026:Citadine;Juke:2019:2026:SUV urbain;Qashqai:2021:2026:SUV compact;X-Trail:2022:2026:SUV 7 places;Leaf:2017:2026:Citadine électrique;Ariya:2022:2026:SUV électrique"),
    B("infiniti","Infiniti","Japon","Renault-Nissan","JP","Q50:2014:2024:Berline premium;QX60:2022:2026:SUV luxe"),
    B("mazda","Mazda","Japon","Mazda","JP","Mazda2:2019:2026:Citadine;Mazda3:2019:2026:Compacte;CX-30:2019:2026:SUV urbain;CX-5:2017:2026:SUV compact;CX-60:2022:2026:SUV premium;MX-5:2015:2026:Roadster"),
    B("subaru","Subaru","Japon","Subaru","JP","Impreza:2017:2026:Compacte;Forester:2024:2026:SUV;Outback:2020:2026:Break;BRZ:2021:2026:Coupé sportif;Solterra:2022:2026:SUV électrique"),
    B("suzuki","Suzuki","Japon","Suzuki","JP","Swift:2024:2026:Citadine;Ignis:2016:2026:SUV urbain;Vitara:2015:2026:SUV urbain;S-Cross:2021:2026:SUV compact;Jimny:2018:2026:Tout-terrain"),
    B("mitsubishi","Mitsubishi","Japon","Renault-Nissan","JP","ASX:2023:2026:SUV urbain;Eclipse Cross:2017:2026:SUV coupé;Outlander:2021:2026:SUV;L200:2019:2026:Pick-up"),
    B("daihatsu","Daihatsu","Japon","Toyota","JP","Rocky:2019:2023:SUV urbain"),
    B("isuzu","Isuzu","Japon","Indépendant","JP","D-Max:2020:2026:Pick-up;MU-X:2021:2026:SUV"),
    B("mitsuoka","Mitsuoka","Japon","Indépendant","JP","Viewt:2006:2024:Citadine rétro"),
    B("aspark","Aspark","Japon","Indépendant","JP","Owl:2020:2026:Hypercar électrique"),

    # ============ CORÉE (6) ============
    B("hyundai","Hyundai","Corée du Sud","Hyundai-Kia","KR","i10:2019:2026:Citadine;i20:2020:2026:Citadine;i30:2017:2026:Compacte;Kona:2023:2026:SUV urbain;Tucson:2021:2026:SUV compact;Santa Fe:2024:2026:SUV 7 places;Ioniq 5:2021:2026:SUV électrique;Ioniq 6:2022:2026:Berline électrique"),
    B("kia","Kia","Corée du Sud","Hyundai-Kia","KR","Picanto:2024:2026:Citadine;Ceed:2018:2026:Compacte;Sportage:2022:2026:SUV compact;Sorento:2020:2026:SUV 7 places;EV6:2021:2026:SUV électrique;EV9:2023:2026:SUV électrique 7 places"),
    B("genesis","Genesis","Corée du Sud","Hyundai-Kia","KR","G70:2017:2026:Berline premium;G80:2020:2026:Berline premium;GV70:2020:2026:SUV premium;GV60:2022:2026:SUV électrique"),
    B("kgm","KGM (SsangYong)","Corée du Sud","Indépendant","KR","Korando:2019:2026:SUV compact;Rexton:2017:2026:SUV;Torres:2022:2026:SUV"),
    B("renault_korea","Renault Korea","Corée du Sud","Renault","KR","Arkana:2020:2026:SUV coupé;Grand Koleos:2024:2026:SUV"),
    B("daewoo","Daewoo","Corée du Sud","GM","KR","Matiz:2006:2011:Citadine;Lacetti:2006:2013:Compacte"),

    # ============ CHINE (30) ============
    B("byd","BYD","Chine","BYD","CN","Dolphin:2022:2026:Citadine électrique;Atto 3:2022:2026:SUV électrique;Seal:2023:2026:Berline électrique;Seal U:2023:2026:SUV électrique;Han:2021:2026:Berline électrique luxe;Tang:2021:2026:SUV électrique 7 places"),
    B("nio","NIO","Chine","NIO","CN","ET5:2022:2026:Berline électrique;ET7:2022:2026:Berline électrique luxe;EL6:2023:2026:SUV électrique;ES8:2023:2026:SUV électrique luxe"),
    B("xpeng","XPeng","Chine","XPeng","CN","P7:2020:2026:Berline électrique;G6:2023:2026:SUV électrique;G9:2022:2026:SUV électrique luxe;X9:2023:2026:Monospace électrique"),
    B("li_auto","Li Auto","Chine","Li Auto","CN","L7:2023:2026:SUV;L8:2022:2026:SUV;L9:2022:2026:SUV luxe;MEGA:2024:2026:Monospace électrique"),
    B("geely","Geely","Chine","Geely","CN","Atlas:2022:2026:SUV;Coolray:2019:2026:SUV urbain;Emgrand:2022:2026:Berline"),
    B("lynk_co","Lynk & Co","Chine","Geely","CN","01:2017:2026:SUV compact;03:2018:2026:Berline;08:2023:2026:SUV"),
    B("zeekr","Zeekr","Chine","Geely","CN","001:2021:2026:Break électrique;009:2022:2026:Monospace électrique;X:2023:2026:SUV urbain électrique"),
    B("chery","Chery","Chine","Chery","CN","Tiggo 4:2019:2026:SUV urbain;Tiggo 7:2020:2026:SUV compact;Tiggo 8:2020:2026:SUV 7 places"),
    B("jetour","Jetour","Chine","Chery","CN","Dashing:2022:2026:SUV;T2:2023:2026:Tout-terrain"),
    B("exeed","Exeed","Chine","Chery","CN","RX:2023:2026:SUV premium;VX:2023:2026:SUV luxe"),
    B("omoda","Omoda","Chine","Chery","CN","5:2022:2026:SUV;9:2024:2026:SUV électrique"),
    B("great_wall","Great Wall","Chine","GWM","CN","Poer:2020:2026:Pick-up;Tank 300:2020:2026:Tout-terrain"),
    B("haval","Haval","Chine","GWM","CN","H6:2020:2026:SUV compact;Jolion:2021:2026:SUV urbain;Dargo:2022:2026:Tout-terrain"),
    B("wey","Wey","Chine","GWM","CN","Coffee 01:2022:2026:SUV premium;Lanshan:2023:2026:SUV 7 places"),
    B("tank","Tank","Chine","GWM","CN","300:2020:2026:Tout-terrain;500:2022:2026:Tout-terrain luxe;700:2024:2026:Tout-terrain luxe"),
    B("ora","Ora","Chine","GWM","CN","03:2022:2026:Citadine électrique;07:2023:2026:Berline électrique"),
    B("saic","SAIC","Chine","SAIC","CN","iMAX8:2021:2026:Monospace;R7:2022:2026:SUV électrique"),
    B("roewe","Roewe","Chine","SAIC","CN","i5:2018:2026:Berline;RX5:2016:2026:SUV compact"),
    B("maxus","Maxus","Chine","SAIC","CN","Mifa 9:2022:2026:Monospace électrique;T90:2021:2026:Pick-up"),
    B("faw","FAW","Chine","FAW","CN","Bestune T90:2023:2026:SUV"),
    B("hongqi","Hongqi","Chine","FAW","CN","E-HS9:2021:2026:SUV luxe;H9:2020:2026:Berline luxe;EH7:2024:2026:Berline électrique"),
    B("dongfeng","Dongfeng","Chine","Dongfeng","CN","Aeolus Yixuan:2019:2026:Berline;M-Hero 1:2023:2026:Tout-terrain électrique"),
    B("voyah","Voyah","Chine","Dongfeng","CN","Free:2021:2026:SUV;Dream:2022:2026:Monospace luxe"),
    B("gac","GAC","Chine","GAC","CN","Aion S:2019:2026:Berline électrique;Aion Y:2021:2026:SUV électrique;Trumpchi GS8:2021:2026:SUV"),
    B("aion","Aion","Chine","GAC","CN","S Plus:2021:2026:Berline électrique;V Plus:2021:2026:SUV électrique;Hyper GT:2023:2026:Berline électrique sportive"),
    B("jac","JAC","Chine","JAC","CN","Sehol E10X:2021:2026:Citadine électrique;Refine M4:2017:2026:Monospace"),
    B("neta","Neta","Chine","Hozon","CN","V:2020:2026:SUV urbain électrique;S:2022:2026:Berline électrique"),
    B("leapmotor","Leapmotor","Chine","Leapmotor","CN","C10:2024:2026:SUV électrique;C11:2021:2026:SUV électrique;T03:2021:2026:Citadine électrique"),
    B("avatr","Avatr","Chine","Changan-CATL","CN","11:2022:2026:SUV électrique;12:2023:2026:Berline électrique"),
    B("xiaomi","Xiaomi","Chine","Xiaomi","CN","SU7:2024:2027:Berline électrique;YU7:2025:2027:SUV électrique"),

    # ============ AUTRES ASIE (12) ============
    B("vinfast","VinFast","Vietnam","Vingroup","ASIA","VF 5:2023:2026:SUV urbain électrique;VF 6:2024:2026:SUV électrique;VF 8:2022:2026:SUV électrique;VF 9:2024:2026:SUV électrique 7 places"),
    B("proton","Proton","Malaisie","Geely","ASIA","Saga:2019:2026:Citadine;X50:2020:2026:SUV urbain;X70:2019:2026:SUV compact"),
    B("perodua","Perodua","Malaisie","Daihatsu","ASIA","Myvi:2017:2026:Citadine;Bezza:2016:2026:Berline;Ativa:2021:2026:SUV urbain"),
    B("tata","Tata","Inde","Tata","ASIA","Nexon:2024:2026:SUV urbain;Harrier:2023:2026:SUV;Safari:2021:2026:SUV 7 places;Curvv:2024:2026:SUV coupé"),
    B("mahindra","Mahindra","Inde","Mahindra","ASIA","XUV700:2021:2026:SUV;Thar:2020:2026:Tout-terrain;Scorpio-N:2022:2026:Tout-terrain;BE 6:2025:2027:SUV électrique"),
    B("maruti","Maruti Suzuki","Inde","Suzuki","ASIA","Swift:2024:2026:Citadine;Baleno:2022:2026:Citadine premium;Brezza:2022:2026:SUV urbain;Grand Vitara:2022:2026:SUV compact"),
    B("ashok","Ashok Leyland","Inde","Hinduja","ASIA","Dost:2011:2026:Utilitaire"),
    B("ikco","Iran Khodro","Iran","Indépendant","ASIA","Samand:2006:2020:Berline;Dena:2015:2026:Berline"),
    B("saipa","Saipa","Iran","Indépendant","ASIA","Quick:2017:2026:Citadine;Shahin:2021:2026:Berline"),
    B("togg","Togg","Turquie","Indépendant","ASIA","T10X:2023:2026:SUV électrique;T10F:2025:2027:Berline électrique"),
    B("karsan","Karsan","Turquie","Indépendant","ASIA","Jest Electric:2019:2026:Utilitaire électrique"),
    B("anadol","Anadol","Turquie","Indépendant","ASIA","A1:2006:2008:Berline"),

    # ============ AMÉRIQUE (16) ============
    B("ford","Ford","États-Unis","Ford","AM","Fiesta:2017:2023:Citadine;Focus:2018:2025:Compacte;Puma:2019:2026:SUV urbain;Kuga:2019:2026:SUV compact;Mustang:2023:2026:Sportive;Mustang Mach-E:2021:2026:SUV électrique;F-150 Lightning:2022:2026:Pick-up électrique;Ranger:2022:2026:Pick-up"),
    B("chevrolet","Chevrolet","États-Unis","GM","AM","Cruze:2009:2019:Compacte;Camaro:2016:2024:Sportive;Corvette:2020:2026:Supersportive;Equinox:2024:2026:SUV;Tahoe:2021:2026:SUV luxe;Bolt EV:2017:2023:Citadine électrique;Equinox EV:2024:2026:SUV électrique"),
    B("gmc","GMC","États-Unis","GM","AM","Terrain:2025:2026:SUV;Yukon:2021:2026:SUV luxe;Sierra:2022:2026:Pick-up;Hummer EV:2022:2026:Pick-up électrique"),
    B("cadillac","Cadillac","États-Unis","GM","AM","CT5:2020:2026:Berline premium;XT5:2024:2026:SUV premium;Escalade:2021:2026:SUV luxe;Lyriq:2022:2026:SUV électrique"),
    B("buick","Buick","États-Unis","GM","AM","Encore:2024:2026:SUV;Envision:2021:2026:SUV premium;Enclave:2025:2026:SUV luxe"),
    B("lincoln","Lincoln","États-Unis","Ford","AM","Corsair:2019:2026:SUV premium;Aviator:2019:2026:SUV luxe;Navigator:2017:2026:SUV luxe"),
    B("chrysler","Chrysler","États-Unis","Stellantis","AM","Pacifica:2016:2026:Monospace;300:2011:2023:Berline"),
    B("dodge","Dodge","États-Unis","Stellantis","AM","Challenger:2008:2023:Sportive;Charger:2024:2026:Berline sportive électrique;Durango:2024:2026:SUV;Hornet:2023:2026:SUV urbain"),
    B("jeep","Jeep","États-Unis","Stellantis","AM","Renegade:2014:2026:SUV urbain;Compass:2017:2026:SUV compact;Grand Cherokee:2021:2026:SUV premium;Wrangler:2017:2026:Tout-terrain;Avenger:2022:2026:SUV urbain"),
    B("ram","RAM","États-Unis","Stellantis","AM","1500:2019:2026:Pick-up;ProMaster:2013:2026:Utilitaire"),
    B("tesla","Tesla","États-Unis","Tesla","AM","Model 3:2017:2026:Berline électrique;Model Y:2020:2026:SUV électrique;Model S:2012:2026:Berline électrique luxe;Model X:2015:2026:SUV électrique luxe;Cybertruck:2023:2026:Pick-up électrique"),
    B("rivian","Rivian","États-Unis","Rivian","AM","R1T:2021:2026:Pick-up électrique;R1S:2022:2026:SUV électrique;R2:2026:2027:SUV électrique"),
    B("lucid","Lucid","États-Unis","Lucid","AM","Air:2021:2026:Berline électrique luxe;Gravity:2024:2026:SUV électrique luxe"),
    B("fisker","Fisker","États-Unis","Indépendant","AM","Ocean:2023:2024:SUV électrique"),
    B("karma","Karma","États-Unis","Indépendant","AM","GS-6:2020:2024:Berline hybride"),
    B("canoo","Canoo","États-Unis","Indépendant","AM","Lifestyle Vehicle:2023:2025:Monospace électrique"),

    # ============ AUSTRALIE (3) ============
    B("holden","Holden","Australie","GM","AUS","Commodore:2018:2020:Berline;Colorado:2012:2020:Pick-up"),
    B("fpv","FPV","Australie","Ford","AUS","GT:2008:2014:Sportive"),
    B("bolwell","Bolwell","Australie","Indépendant","AUS","Nagari:2009:2018:Sportive"),

    # ============ AMÉRIQUE SUD (4) ============
    B("troller","Troller","Brésil","Ford","AMSUD","T4:2009:2021:Tout-terrain"),
    B("caoa","Caoa Chery","Brésil","Chery","AMSUD","Tiggo 8:2020:2026:SUV 7 places"),
    B("agrale","Agrale","Brésil","Indépendant","AMSUD","Marruá:2006:2020:Tout-terrain"),
    B("tac","TAC","Brésil","Indépendant","AMSUD","Stark:2009:2016:Tout-terrain"),

    # ============ AFRIQUE (2) ============
    B("laraki","Laraki","Maroc","Indépendant","AF","Epitome:2013:2017:Supersportive"),
    B("wallys","Wallys","Tunisie","Indépendant","AF","Iris:2016:2026:Tout-terrain léger"),

    # ============ NICHE / LUXE / HYPERCAR (14) ============
    B("rimac","Rimac","Croatie","Indépendant","NICHE","Nevera:2021:2026:Hypercar électrique"),
    B("pininfarina","Pininfarina","Italie","Mahindra","NICHE","Battista:2022:2026:Hypercar électrique"),
    B("gordon_murray","Gordon Murray","Royaume-Uni","Indépendant","NICHE","T.50:2022:2026:Hypercar;T.33:2024:2027:Supersportive"),
    B("czinger","Czinger","États-Unis","Indépendant","NICHE","21C:2023:2026:Hypercar hybride"),
    B("ssc","SSC","États-Unis","Indépendant","NICHE","Tuatara:2020:2026:Hypercar"),
    B("hennessey","Hennessey","États-Unis","Indépendant","NICHE","Venom F5:2022:2026:Hypercar"),
    B("rezvani","Rezvani","États-Unis","Indépendant","NICHE","Beast:2015:2024:Roadster;Tank:2020:2026:Tout-terrain"),
    B("panoz","Panoz","États-Unis","Indépendant","NICHE","Avezzano:2017:2024:Sportive"),
    B("saleen","Saleen","États-Unis","Indépendant","NICHE","S1:2018:2024:Sportive"),
    B("shelby","Shelby","États-Unis","Indépendant","NICHE","GT500:2007:2014:Sportive;Super Snake:2015:2026:Sportive"),
    B("vector","Vector","États-Unis","Indépendant","NICHE","W8:2006:2009:Supersportive"),
    B("mosler","Mosler","États-Unis","Indépendant","NICHE","MT900:2006:2013:Supersportive"),
    B("drako","Drako","États-Unis","Indépendant","NICHE","GTE:2021:2025:Berline électrique"),
    B("bollinger","Bollinger","États-Unis","Indépendant","NICHE","B2:2023:2026:Tout-terrain électrique"),
]

REGIONS = ["FR","DE","IT","UK","ES","SE","EST","JP","KR","CN","ASIA","AM","AUS","AMSUD","AF","NICHE"]

def get_brands_by_region():
    out = {r: [] for r in REGIONS}
    for b in CATALOG:
        out[b["region"]].append(b)
    return out

def count():
    nb = len(CATALOG)
    nm = sum(len(b["models"]) for b in CATALOG)
    return nb, nm
