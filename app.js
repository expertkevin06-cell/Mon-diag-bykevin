// ============================================================
// MON DIAG - Application Principale
// ============================================================

const firebaseConfig = {
    apiKey: "AIzaSyCwcLLNZDdqzGsSybo7V0holqKfRoB47ag",
    authDomain: "diag-kevin.firebaseapp.com",
    projectId: "diag-kevin",
    storageBucket: "diag-kevin.appspot.com",
    messagingSenderId: "7479720363",
    appId: "1:7479720363:web:05c047578987e9da43baee"
};

// Initialisation Firebase
let db = null;
try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    console.log("✅ Firebase initialisé");
} catch(e) {
    console.error("❌ Erreur Firebase:", e);
}

const ADMIN_PASSWORD = "Kevin83600";
let currentUser = null;
let currentDiagnostic = null;

// Cache des données
let brandsData = null;
let enginesData = null;
let faultsData = null;
let tsbData = null;

// ============================================================
// CHARGEMENT DES DONNÉES
// ============================================================
async function loadAllData() {
    try {
        const [brands, engines, faults, tsb] = await Promise.all([
            fetch('data/brands.json').then(r => r.json()),
            fetch('data/engines.json').then(r => r.json()),
            fetch('data/faults.json').then(r => r.json()),
            fetch('data/tsb.json').then(r => r.json())
        ]);
        
        brandsData = brands;
        enginesData = engines;
        faultsData = faults;
        tsbData = tsb;
        
        console.log(`✅ ${brands.total_brands} marques chargées`);
        console.log(`✅ ${engines.total_engines} motorisations chargées`);
        console.log(`✅ ${faults.total_faults} pannes chargées`);
        console.log(`✅ ${tsb.total_tsb} TSB/rappels chargés`);
        
        populateBrands();
        updateDatabaseStats();
    } catch(e) {
        console.error("❌ Erreur chargement données:", e);
        alert("Erreur de chargement des données. Vérifiez que les fichiers JSON sont présents.");
    }
}

function populateBrands() {
    const select = document.getElementById('brandSelect');
    if (!brandsData) return;
    
    select.innerHTML = '<option value="">-- Sélectionner --</option>';
    
    brandsData.brands.forEach(brand => {
        const option = document.createElement('option');
        option.value = brand.id;
        option.textContent = `${brand.logo} ${brand.name} (${brand.country})`;
        select.appendChild(option);
    });
}

function loadModels() {
    const brandId = document.getElementById('brandSelect').value;
    const modelSelect = document.getElementById('modelSelect');
    const engineSelect = document.getElementById('engineSelect');
    
    modelSelect.innerHTML = '<option value="">-- Sélectionner --</option>';
    engineSelect.innerHTML = '<option value="">-- Sélectionner d\'abord un modèle --</option>';
    
    if (!brandId || !brandsData) return;
    
    const brand = brandsData.brands.find(b => b.id === brandId);
    if (!brand) return;
    
    Object.keys(brand.models).forEach(modelName => {
        const model = brand.models[modelName];
        const option = document.createElement('option');
        option.value = modelName;
        option.textContent = `${modelName} (${model.years[0]}-${model.years[1]}) - ${model.segment}`;
        modelSelect.appendChild(option);
    });
}

function loadEngines() {
    const brandId = document.getElementById('brandSelect').value;
    const modelName = document.getElementById('modelSelect').value;
    const engineSelect = document.getElementById('engineSelect');
    
    engineSelect.innerHTML = '<option value="">-- Sélectionner --</option>';
    
    if (!brandId || !modelName || !enginesData) return;
    
    const engines = enginesData.engines[brandId]?.[modelName];
    if (!engines) return;
    
    engines.forEach(engine => {
        const option = document.createElement('option');
        option.value = engine.code;
        option.textContent = `${engine.name} - ${engine.power} ch (${engine.fuel})`;
        option.dataset.engine = JSON.stringify(engine);
        engineSelect.appendChild(option);
    });
}

// ============================================================
// AUTHENTIFICATION
// ============================================================
async function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value;
    const msg = document.getElementById('loginMessage');
    
    if (!username || !password) {
        msg.innerHTML = '<div class="alert alert-danger">Champs requis</div>';
        return;
    }
    
    if (username === 'admin' && password === ADMIN_PASSWORD) {
        currentUser = { username: 'admin', role: 'admin' };
        enterApp();
        return;
    }
    
    if (db) {
        try {
            const doc = await db.collection('users').doc(username).get();
            if (doc.exists) {
                const data = doc.data();
                if (data.password !== password) {
                    msg.innerHTML = '<div class="alert alert-danger">Mot de passe incorrect</div>';
                    return;
                }
                if (data.status === 'refused') {
                    msg.innerHTML = '<div class="alert alert-danger">❌ Accès refusé</div>';
                    return;
                }
                if (data.status === 'pending') {
                    msg.innerHTML = '<div class="alert alert-warning">⏳ En attente de validation</div>';
                    return;
                }
                currentUser = { username, role: 'user' };
                enterApp();
            } else {
                msg.innerHTML = '<div class="alert alert-danger">Utilisateur inconnu</div>';
            }
        } catch(e) {
            msg.innerHTML = `<div class="alert alert-danger">Erreur: ${e.message}</div>`;
        }
    }
}

function enterApp() {
    document.getElementById('loginSection').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    loadAllData();
}

function showAccessRequest() {
    const username = prompt('Nom d\'utilisateur :');
    if (!username) return;
    const password = prompt('Mot de passe :');
    if (!password) return;
    
    if (db) {
        db.collection('users').doc(username).set({
            username, password, role: 'user', status: 'pending', date: new Date().toISOString()
        }).then(() => {
            alert('✅ Demande envoyée à Kevin');
        }).catch(e => {
            alert('❌ Erreur: ' + e.message);
        });
    }
}

// ============================================================
// NAVIGATION
// ============================================================
function showSection(section) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
    document.getElementById(section + 'Section').classList.add('active');
    event.target.classList.add('active');
}

// ============================================================
// DIAGNOSTIC
// ============================================================
function saveDiagnostic() {
    const diagnostic = {
        id: Date.now(),
        date: new Date().toISOString(),
        user: currentUser?.username || 'anonymous',
        brand: document.getElementById('brandSelect').value,
        model: document.getElementById('modelSelect').value,
        engineCode: document.getElementById('engineSelect').value,
        vin: document.getElementById('vinInput').value,
        symptoms: document.getElementById('symptoms').value,
        dtcCodes: document.getElementById('dtcCodes').value.split('\n').filter(c => c.trim())
    };
    
    if (!diagnostic.brand || !diagnostic.symptoms) {
        alert('⚠️ Marque et symptômes requis');
        return;
    }
    
    currentDiagnostic = diagnostic;
    localStorage.setItem('currentDiagnostic', JSON.stringify(diagnostic));
    alert('✅ Diagnostic enregistré');
}

function analyzeDiagnostic() {
    if (!currentDiagnostic) {
        alert('⚠️ Enregistrez d\'abord le diagnostic');
        return;
    }
    
    showSection('analysis');
    
    const result = runAnalysis(currentDiagnostic);
    document.getElementById('analysisResult').innerHTML = result;
}

function runAnalysis(diag) {
    let html = '<div class="alert alert-info">';
    html += `<strong>🚗 Véhicule :</strong> ${diag.brand} ${diag.model}`;
    if (diag.engineCode) html += ` - ${diag.engineCode}`;
    html += `</div>`;
    
    // Recherche des pannes correspondantes
    html += '<h3>⚠️ Pannes potentielles</h3>';
    
    if (faultsData && faultsData.faults) {
        const matchingFaults = Object.values(faultsData.faults).filter(fault => {
            const symptomsMatch = fault.symptoms.some(s => 
                diag.symptoms.toLowerCase().includes(s.toLowerCase().split(' ')[0])
            );
            const dtcMatch = diag.dtcCodes.some(code => 
                fault.dtc_codes?.includes(code)
            );
            return symptomsMatch || dtcMatch;
        });
        
        if (matchingFaults.length > 0) {
            matchingFaults.forEach(fault => {
                html += `<div class="alert alert-warning" style="margin:10px 0">`;
                html += `<strong>${fault.name}</strong> [${fault.severity}]<br>`;
                html += `<em>Causes :</em> ${fault.causes.slice(0, 2).join(', ')}<br>`;
                html += `<em>Solutions :</em> ${fault.solutions.slice(0, 2).join(', ')}<br>`;
                html += `<em>Coût :</em> ${fault.cost_range[0]}-${fault.cost_range[1]}€`;
                html += `</div>`;
            });
        } else {
            html += '<div class="alert alert-info">Aucune panne connue détectée</div>';
        }
    }
    
    // Recherche des TSB/Rappels
    html += '<h3>📋 TSB et Rappels</h3>';
    
    if (tsbData && tsbData.tsb) {
        const matchingTSB = tsbData.tsb.filter(tsb => {
            return tsb.affected_brands.includes(diag.brand) &&
                   (tsb.affected_models.includes(diag.model) || tsb.affected_models.length === 0);
        });
        
        if (matchingTSB.length > 0) {
            matchingTSB.forEach(tsb => {
                html += `<div class="alert alert-danger" style="margin:10px 0">`;
                html += `<strong>${tsb.reference}</strong> [${tsb.severity}]<br>`;
                html += `${tsb.issue}<br>`;
                html += `<em>Action :</em> ${tsb.action}`;
                html += `</div>`;
            });
        } else {
            html += '<div class="alert alert-info">Aucun TSB/rappel connu pour ce véhicule</div>';
        }
    }
    
    html += '<h3>📌 Recommandations</h3>';
    html += '<div class="alert alert-info">';
    html += '<ul style="margin-left: 20px;">';
    html += '<li>Effectuer un diagnostic complet avec outil constructeur</li>';
    html += '<li>Vérifier les rappels sur rappel.gouv.fr et NHTSA.gov</li>';
    html += '<li>Consulter un professionnel pour confirmation</li>';
    html += '</ul></div>';
    
    return html;
}

function updateDatabaseStats() {
    const statsDiv = document.getElementById('databaseStats');
    if (!brandsData || !enginesData || !faultsData || !tsbData) return;
    
    statsDiv.innerHTML = `
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:15px;margin-top:20px">
            <div class="alert alert-info"><strong>🏭 Marques :</strong> ${brandsData.total_brands}</div>
            <div class="alert alert-info"><strong>⚙️ Motorisations :</strong> ${enginesData.total_engines}</div>
            <div class="alert alert-info"><strong>⚠️ Pannes :</strong> ${faultsData.total_faults}</div>
            <div class="alert alert-info"><strong>📋 TSB/Rappels :</strong> ${tsbData.total_tsb}</div>
        </div>
    `;
}

// ============================================================
// INITIALISATION
// ============================================================
window.addEventListener('DOMContentLoaded', () => {
    console.log('✅ Application initialisée');
});
