/**
 * Urja Sha - Cardiac Perfusion Technologist Portfolio
 * Interactive Application Logic & Clinical Simulators
 */

document.addEventListener('DOMContentLoaded', () => {
  initTelemetryECG();
  initCircuitExplorer();
  initPerfusionCalculator();
  initCertLightbox();
  initCVModal();
  initCertFilters();
  initFeedFilters();
  initContactForm();
  initMobileMenu();
});

/* --------------------------------------------------------------------------
 * 1. Telemetry & Heartbeat Simulation
 * -------------------------------------------------------------------------- */
function initTelemetryECG() {
  const bpmEl = document.getElementById('liveBpmVal');
  const mapEl = document.getElementById('liveMapVal');
  if (!bpmEl) return;

  // Realistic minor physiological variations in sinus rhythm
  setInterval(() => {
    const variation = Math.floor(Math.random() * 5) - 2; // -2 to +2
    const currentBpm = 72 + variation;
    bpmEl.textContent = currentBpm;
    
    if (mapEl) {
      const mapVar = Math.floor(Math.random() * 3) - 1;
      mapEl.textContent = 75 + mapVar;
    }
  }, 3500);
}

/* --------------------------------------------------------------------------
 * 2. CPB Extracorporeal Circuit Explorer
 * -------------------------------------------------------------------------- */
const circuitStages = {
  cannulation: {
    title: "1. Venous Drainage & Cannulation",
    role: "Systemic Venous Return Diversion",
    desc: "Deoxygenated blood is drained by gravity or vacuum-assisted venous drainage (VAVD) from the superior and inferior vena cava (bicaval) or single two-stage right atrial cannula into the venous reservoir.",
    vigilance: "Monitor venous line chattering, air lock risks, and venous line pressure. Maintain adequate reservoir level above minimum safety threshold.",
    flowRate: "4.0 - 5.5 L/min",
    temp: "34°C - 37°C"
  },
  reservoir: {
    title: "2. Venous Reservoir & Cardiotomy Filter",
    role: "Volume Buffer & Microemboli Filtration",
    desc: "Acts as the central buffer for systemic venous return and suctioned surgical field blood (processed through depth and screen cardiotomy filters) with integral defoaming technology.",
    vigilance: "Strict volume vigilance to prevent catastrophic air embolism. High-level alarm and low-level ultrasound sensor calibrated constantly.",
    flowRate: "Dynamic Buffer",
    temp: "Normothermic / Mild"
  },
  pump: {
    title: "3. Main Arterial Pump (Roller / Centrifugal)",
    role: "Mechanical Hemodynamic Propulsion",
    desc: "Replaces natural cardiac ventricular function. Centrifugal pump heads generate non-occlusive kinetic flow based on rotational velocity (RPM) and circuit afterload, reducing hemolysis.",
    vigilance: "Avoid negative inlet pressures (cavitation risk) and retrograde backflow if pump stops. Verify RPM-to-flow calibration constantly.",
    flowRate: "Calculated CI 2.4 L/min/m²",
    temp: "Maintained"
  },
  oxygenator: {
    title: "4. Hollow-Fiber Membrane Oxygenator",
    role: "Gas Exchange (O₂ Transfer & CO₂ Elimination)",
    desc: "Microporous polypropylene or polymethylpentene (PMP) hollow fibers facilitate passive diffusion of oxygen into erythrocytes and clearance of carbon dioxide, replicating alveolar ventilation.",
    vigilance: "Regular arterial blood gas (ABG) sampling. Regulate Sweep Gas Flow (for PaCO₂) and FiO₂ (for PaO₂ target 150-250 mmHg).",
    flowRate: "Gas/Blood Ratio ~ 0.8:1",
    temp: "Integrated Heat Exchanger"
  },
  cardioplegia: {
    title: "5. Cardioplegia Infusion System",
    role: "Electromechanical Myocardial Arrest & Protection",
    desc: "Delivers cold (4°C) or warm hyperkalemic cardioplegic solution (e.g. Del Nido or 4:1 blood cardioplegia) antegrade via the aortic root or retrograde via the coronary sinus to protect myocardial viability during aortic cross-clamping.",
    vigilance: "Strict monitoring of coronary delivery line pressure (<150-200 mmHg antegrade, <40-50 mmHg retrograde) and myocardial temperature.",
    flowRate: "200 - 300 mL/min delivery",
    temp: "4°C - 10°C (Hypothermic Arrest)"
  },
  arterialFilter: {
    title: "6. Arterial Line Filter & Aortic Reinfusion",
    role: "Final Microemboli Screen & Systemic Delivery",
    desc: "A 20-40 micron screen filter with automatic air purging captures microbubbles, lipid emboli, and aggregates before oxygenated blood is reinfused into the ascending aorta through an aortic cannula.",
    vigilance: "Continuous line pressure monitoring pre- and post-filter (transfilter pressure drop >100 mmHg indicates clogging). Zero-tolerance for arterial air.",
    flowRate: "Full Systemic Perfusion",
    temp: "Systemic Rewarming"
  }
};

function initCircuitExplorer() {
  const stageNodes = document.querySelectorAll('.circuit-stage-node');
  const infoTitle = document.getElementById('circuitInfoTitle');
  const infoRole = document.getElementById('circuitInfoRole');
  const infoDesc = document.getElementById('circuitInfoDesc');
  const infoVigilance = document.getElementById('circuitInfoVigilance');
  const infoFlow = document.getElementById('circuitInfoFlow');

  if (!stageNodes.length || !infoTitle) return;

  stageNodes.forEach(node => {
    node.addEventListener('click', () => {
      stageNodes.forEach(n => n.classList.remove('active-stage'));
      node.classList.add('active-stage');

      const stageKey = node.getAttribute('data-stage');
      const data = circuitStages[stageKey];
      if (data) {
        infoTitle.textContent = data.title;
        infoRole.textContent = data.role;
        infoDesc.textContent = data.desc;
        infoVigilance.textContent = data.vigilance;
        if (infoFlow) infoFlow.textContent = data.flowRate;
      }
    });
  });
}

/* --------------------------------------------------------------------------
 * 3. Perfusion Clinical Calculator (BSA & Pump Flow)
 * -------------------------------------------------------------------------- */
function initPerfusionCalculator() {
  const calcBtn = document.getElementById('calcPerfusionBtn');
  if (!calcBtn) return;

  calcBtn.addEventListener('click', () => {
    const height = parseFloat(document.getElementById('patientHeight').value);
    const weight = parseFloat(document.getElementById('patientWeight').value);
    const ci = parseFloat(document.getElementById('cardiacIndex').value) || 2.4;
    const tempState = document.getElementById('tempState').value;

    if (isNaN(height) || isNaN(weight) || height <= 0 || weight <= 0) {
      alert("Please enter valid positive numbers for height and weight.");
      return;
    }

    // Mosteller Formula: BSA (m²) = sqrt((height (cm) * weight (kg)) / 3600)
    const bsa = Math.sqrt((height * weight) / 3600);

    // Temperature adjusted CI factor
    let tempFactor = 1.0;
    if (tempState === 'mild') tempFactor = 0.85; // ~32°C
    if (tempState === 'moderate') tempFactor = 0.70; // ~28°C
    if (tempState === 'deep') tempFactor = 0.50; // ~20°C

    const effectiveCI = ci * tempFactor;
    const targetFlow = bsa * effectiveCI;

    // Estimated Priming Volume & Heparin Dose estimate (~300-400 IU/kg)
    const heparinDose = Math.round(weight * 350);

    document.getElementById('resBsa').textContent = bsa.toFixed(2) + ' m²';
    document.getElementById('resFlow').textContent = targetFlow.toFixed(2) + ' L/min';
    document.getElementById('resHeparin').textContent = heparinDose.toLocaleString() + ' IU';
  });
}

/* --------------------------------------------------------------------------
 * 4. Certificate Lightbox Modal
 * -------------------------------------------------------------------------- */
function initCertLightbox() {
  const lightboxModal = document.getElementById('certLightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxIssuer = document.getElementById('lightboxIssuer');
  const lightboxLink = document.getElementById('lightboxLink');
  const closeBtn = document.getElementById('closeLightboxBtn');

  if (!lightboxModal) return;

  document.querySelectorAll('.js-open-cert').forEach(trigger => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      const img = trigger.getAttribute('data-img');
      const title = trigger.getAttribute('data-title');
      const issuer = trigger.getAttribute('data-issuer');
      const desc = trigger.getAttribute('data-desc');
      const link = trigger.getAttribute('data-link');

      lightboxImg.src = img;
      lightboxTitle.textContent = title;
      lightboxIssuer.textContent = issuer;
      lightboxDesc.textContent = desc;
      
      if (link && lightboxLink) {
        lightboxLink.href = link;
        lightboxLink.style.display = 'inline-flex';
      } else if (lightboxLink) {
        lightboxLink.style.display = 'none';
      }

      lightboxModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeLightbox = () => {
    lightboxModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });
}

/* --------------------------------------------------------------------------
 * 5. Curriculum Vitae (CV) Modal
 * -------------------------------------------------------------------------- */
function initCVModal() {
  const cvModal = document.getElementById('cvModal');
  const openCVBtns = document.querySelectorAll('.js-open-cv');
  const closeCVBtn = document.getElementById('closeCVBtn');
  const printCVBtn = document.getElementById('printCVBtn');

  if (!cvModal) return;

  openCVBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      cvModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  const closeCV = () => {
    cvModal.classList.remove('active');
    document.body.style.overflow = 'auto';
  };

  if (closeCVBtn) closeCVBtn.addEventListener('click', closeCV);
  cvModal.addEventListener('click', (e) => {
    if (e.target === cvModal) closeCV();
  });

  if (printCVBtn) {
    printCVBtn.addEventListener('click', () => {
      window.print();
    });
  }
}

/* --------------------------------------------------------------------------
 * 6. Certificate Filtering
 * -------------------------------------------------------------------------- */
function initCertFilters() {
  const filterBtns = document.querySelectorAll('.cert-filter-btn');
  const certCards = document.querySelectorAll('.cert-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      certCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
 * 6b. LinkedIn Posts Feed Filtering
 * -------------------------------------------------------------------------- */
function initFeedFilters() {
  const filterBtns = document.querySelectorAll('.feed-filter-btn');
  const feedCards = document.querySelectorAll('.feed-card');

  if (!filterBtns.length || !feedCards.length) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-feed-filter');

      feedCards.forEach(card => {
        const cat = card.getAttribute('data-feed-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
 * 7. Contact Form Simulation & Feedback
 * -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('inquiryForm');
  const statusMsg = document.getElementById('formStatusMsg');
  if (!form || !statusMsg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value;
    const email = document.getElementById('senderEmail').value;
    const subject = document.getElementById('senderSubject').value;
    const message = document.getElementById('senderMessage').value;

    if (!name || !email || !message) {
      alert("Please fill in all required fields.");
      return;
    }

    // Interactive confirmation with direct email link
    statusMsg.className = 'form-status-msg success';
    statusMsg.innerHTML = `<strong>Thank you, ${escapeHtml(name)}!</strong> Your message regarding "${escapeHtml(subject)}" is ready. You can also email Urja directly at <a href="mailto:urjasha182@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message + '\n\nFrom: ' + name + ' (' + email + ')')}" style="color: #fff; text-decoration: underline;">urjasha182@gmail.com</a> or connect via her verified LinkedIn profile.`;
    form.reset();
  });
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, function(m) {
    return {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    }[m];
  });
}

/* --------------------------------------------------------------------------
 * 8. Mobile Navigation Toggle
 * -------------------------------------------------------------------------- */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggleBtn');
  const navLinks = document.getElementById('navLinks');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}
