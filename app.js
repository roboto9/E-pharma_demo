// ===== MENU MOBILE =====
document.addEventListener('DOMContentLoaded', function() {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');
  
  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
    });
  }

  // ===== SCROLL ANIMATIONS =====
  const fadeElements = document.querySelectorAll('.fade-up');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });
  
  fadeElements.forEach(el => observer.observe(el));

  // ===== DÉMO INTERACTIVE =====
  const demoSteps = [
    {
      title: "Page d'accueil",
      desc: "Recherchez une pharmacie à proximité et consultez les disponibilités en temps réel.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-user-circle"></i>
        </div>
        <div class="demo-step-title">Recherche de pharmacie</div>
        <div class="mock-search">
          <i class="fas fa-search"></i> Trouver une pharmacie
        </div>
        <div class="mock-pharmacy">
          <strong>Pharmacie Mbolo</strong> · 1.2 km
          <span class="dispo-badge">ouvert</span>
        </div>
        <div class="mock-pharmacy">
          <strong>Pharmacie Nkembo</strong> · 2.5 km
          <span class="dispo-badge">ouvert</span>
        </div>
        <div class="mock-pharmacy">
          <strong>Pharmacie Libreville</strong> · 4.0 km
          <span class="dispo-badge">fermé</span>
        </div>
        <div class="fictif-badge">Données fictives</div>
      `
    },
    {
      title: "Création de compte & 2FA",
      desc: "Inscription sécurisée avec authentification à double facteur.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-user-plus"></i>
        </div>
        <div class="demo-step-title">Créer un compte</div>
        <div style="background:white;border-radius:16px;padding:12px;margin:8px 0;border:1px solid #dee8e4;">
          <div style="display:flex;gap:8px;margin-bottom:8px;">
            <input type="text" placeholder="Nom" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:8px;font-size:0.75rem;">
            <input type="text" placeholder="Prénom" style="flex:1;padding:8px;border:1px solid #ddd;border-radius:8px;font-size:0.75rem;">
          </div>
          <input type="email" placeholder="Email" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;font-size:0.75rem;margin-bottom:8px;">
          <input type="password" placeholder="Mot de passe" style="width:100%;padding:8px;border:1px solid #ddd;border-radius:8px;font-size:0.75rem;margin-bottom:8px;">
          <div style="display:flex;gap:8px;align-items:center;font-size:0.7rem;color:var(--vert);">
            <i class="fas fa-shield-alt"></i> 2FA activée
          </div>
        </div>
        <div class="fictif-badge">Simulation</div>
      `
    },
    {
      title: "Téléversement d'ordonnance",
      desc: "Envoyez votre ordonnance pour vérification par un pharmacien.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-prescription"></i>
        </div>
        <div class="demo-step-title">Ordonnance</div>
        <div style="background:white;border-radius:16px;padding:20px;margin:8px 0;border:2px dashed #0d7c5f;text-align:center;">
          <i class="fas fa-cloud-upload-alt" style="font-size:2rem;color:var(--vert);"></i>
          <p style="font-size:0.75rem;margin-top:4px;">Glissez ou cliquez pour téléverser</p>
          <div style="background:#e5f4ef;border-radius:8px;padding:8px;font-size:0.7rem;margin-top:8px;">
            <i class="fas fa-file-pdf"></i> ordonnance_dr_mboma.pdf
          </div>
        </div>
        <div class="fictif-badge">Simulation d'upload</div>
      `
    },
    {
      title: "Catalogue & disponibilité",
      desc: "Consultez les médicaments disponibles par pharmacie.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-shopping-cart"></i>
        </div>
        <div class="demo-step-title">Catalogue</div>
        <div class="mock-pharmacy">
          <strong>Amoxicilline</strong> · 500mg
          <span class="dispo-badge">dispo</span>
          <div style="font-size:0.65rem;color:#5a6b68;">Pharmacie Mbolo · 1.2 km</div>
        </div>
        <div class="mock-pharmacy">
          <strong>Paracétamol</strong> · 1000mg
          <span class="dispo-badge">dispo</span>
          <div style="font-size:0.65rem;color:#5a6b68;">Pharmacie Nkembo · 2.5 km</div>
        </div>
        <div class="mock-pharmacy">
          <strong>Ibuprofène</strong> · 400mg
          <span class="dispo-badge" style="background:#f5d7d7;color:#b33;">rupture</span>
          <div style="font-size:0.65rem;color:#5a6b68;">Pharmacie Libreville · 4.0 km</div>
        </div>
        <div class="fictif-badge">Données fictives</div>
      `
    },
    {
      title: "Tunnel de paiement",
      desc: "Choisissez votre mode de paiement : Airtel Money, Moov Money ou carte.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-credit-card"></i>
        </div>
        <div class="demo-step-title">Paiement</div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0;">
          <div style="background:white;padding:12px 16px;border-radius:16px;flex:1;min-width:80px;text-align:center;border:2px solid var(--vert);font-size:0.75rem;font-weight:600;">
            <i class="fas fa-mobile-alt" style="display:block;font-size:1.2rem;"></i> Airtel Money
          </div>
          <div style="background:white;padding:12px 16px;border-radius:16px;flex:1;min-width:80px;text-align:center;border:1px solid #ddd;font-size:0.75rem;font-weight:600;">
            <i class="fas fa-mobile-alt" style="display:block;font-size:1.2rem;"></i> Moov Money
          </div>
          <div style="background:white;padding:12px 16px;border-radius:16px;flex:1;min-width:80px;text-align:center;border:1px solid #ddd;font-size:0.75rem;font-weight:600;">
            <i class="fas fa-credit-card" style="display:block;font-size:1.2rem;"></i> Carte bancaire
          </div>
        </div>
        <div style="background:white;border-radius:16px;padding:12px;border:1px solid #dee8e4;font-size:0.75rem;">
          <div style="display:flex;justify-content:space-between;"><span>Total</span> <strong>8 500 FCFA</strong></div>
          <button class="btn btn-primary" style="width:100%;margin-top:8px;padding:8px;font-size:0.75rem;justify-content:center;">Confirmer</button>
        </div>
        <div class="fictif-badge">Simulation de paiement</div>
      `
    },
    {
      title: "Suivi de livraison",
      desc: "Suivez votre commande en temps réel sur la carte.",
      content: `
        <div class="mock-app-header">
          <span>E-PHARMA</span>
          <i class="fas fa-truck"></i>
        </div>
        <div class="demo-step-title">Suivi de livraison</div>
        <div style="background:white;border-radius:16px;padding:12px;margin:8px 0;border:1px solid #dee8e4;text-align:center;min-height:100px;">
          <div style="background:#d7e3de;border-radius:12px;padding:20px;font-size:0.7rem;color:#14382e;">
            <i class="fas fa-map-marker-alt" style="color:var(--vert);font-size:1.5rem;"></i>
            <p style="margin:4px 0;">En cours de livraison</p>
            <div style="display:flex;justify-content:space-between;font-size:0.65rem;margin-top:8px;">
              <span>Pharmacie Mbolo</span>
              <span>→</span>
              <span>Votre domicile</span>
            </div>
            <div style="background:white;height:4px;border-radius:4px;margin:8px 0;overflow:hidden;">
              <div style="width:65%;height:100%;background:var(--vert);border-radius:4px;"></div>
            </div>
            <span style="font-size:0.6rem;">Livraison estimée : 15 min</span>
          </div>
        </div>
        <div class="fictif-badge">Simulation de suivi</div>
      `
    }
  ];

  const tabBtns = document.querySelectorAll('.tab-btn');
  const demoContent = document.getElementById('demoContent');
  const demoStepTitle = document.getElementById('demoStepTitle');
  const demoStepDesc = document.getElementById('demoStepDesc');

  function updateDemo(stepIndex) {
    const step = demoSteps[stepIndex];
    if (!step) return;
    
    if (demoContent) {
      demoContent.innerHTML = step.content;
    }
    
    if (demoStepTitle) {
      demoStepTitle.textContent = step.title;
    }
    
    if (demoStepDesc) {
      demoStepDesc.textContent = step.desc;
    }
    
    tabBtns.forEach((btn, index) => {
      if (index === stepIndex) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  tabBtns.forEach((btn, index) => {
    btn.addEventListener('click', function() {
      updateDemo(index);
    });
  });

  // ===== LIENS D'ANCRAGE DOUX =====
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href === '#') return;
      
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // ===== GESTIONNAIRE DE TÉLÉCHARGEMENT FACTICE =====
  const downloadBtn = document.querySelector('.btn-jaune');
  if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
      e.preventDefault();
      alert('📄 Téléchargement du dossier de financement (simulation).\nLe document sera disponible prochainement.');
    });
  }

  // ===== SÉLECTION INITIALE DE LA DÉMO =====
  updateDemo(0);
});