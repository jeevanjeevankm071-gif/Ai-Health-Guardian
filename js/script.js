/* ==========================================================================
   AI HEALTH GUARDIAN - FUTURISTIC HEALTHCARE & EMERGENCY PLATFORM
   Interactive Engine & AI Logic (Pure Vanilla JavaScript)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initLoadingScreen();
  initThemeToggle();
  initBackgroundCanvas();
  initScrollEffects();
  initStatCounters();
  initSymptomChecker();
  initDoctorCatalog();
  initMedicineMarketplace();
  initHealthDashboard();
  initAICoachChat();
});

/* --------------------------------------------------------------------------
   1. LOADING SCREEN & SCROLL PROGRESS
   -------------------------------------------------------------------------- */
function initLoadingScreen() {
  const loaderScreen = document.getElementById('loading-screen');
  const loaderFill = document.getElementById('loader-fill');
  const loaderPercent = document.getElementById('loader-percent');

  let percent = 0;
  const interval = setInterval(() => {
    percent += Math.floor(Math.random() * 15) + 10;
    if (percent > 100) percent = 100;

    if (loaderFill) loaderFill.style.width = percent + '%';
    if (loaderPercent) loaderPercent.textContent = `Initializing Neural Medical Engine ${percent}%`;

    if (percent === 100) {
      clearInterval(interval);
      setTimeout(() => {
        if (loaderScreen) {
          loaderScreen.style.opacity = '0';
          loaderScreen.style.visibility = 'hidden';
        }
      }, 300);
    }
  }, 100);
}

function initScrollEffects() {
  const navbar = document.getElementById('main-navbar');
  const scrollProgress = document.getElementById('scroll-progress');
  const backToTop = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;

    if (scrollProgress) scrollProgress.style.width = progress + '%';

    if (scrollTop > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (scrollTop > 400) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   2. DARK / LIGHT THEME TOGGLE
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const themeBtn = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlEl = document.documentElement;

  const savedTheme = localStorage.getItem('guardian_theme') || 'dark';
  htmlEl.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const currentTheme = htmlEl.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      htmlEl.setAttribute('data-theme', newTheme);
      localStorage.setItem('guardian_theme', newTheme);
      updateThemeIcon(newTheme);
    });
  }

  function updateThemeIcon(theme) {
    if (!themeIcon) return;
    if (theme === 'dark') {
      themeIcon.className = 'fa-solid fa-sun';
      themeBtn.title = 'Switch to Light Mode';
    } else {
      themeIcon.className = 'fa-solid fa-moon';
      themeBtn.title = 'Switch to Dark Mode';
    }
  }
}

/* --------------------------------------------------------------------------
   3. BACKGROUND CANVAS PARTICLE SYSTEM
   -------------------------------------------------------------------------- */
function initBackgroundCanvas() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const particleCount = Math.floor(width / 35);

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: Math.random() * 2 + 1,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      alpha: Math.random() * 0.5 + 0.2
    });
  }

  function render() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0) p.x = width;
      if (p.x > width) p.x = 0;
      if (p.y < 0) p.y = height;
      if (p.y > height) p.y = 0;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(37, 99, 235, ${p.alpha})`;
      ctx.fill();
    });

    requestAnimationFrame(render);
  }

  render();
}

/* --------------------------------------------------------------------------
   4. ANIMATED STATISTICAL COUNTERS
   -------------------------------------------------------------------------- */
function initStatCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.getAttribute('data-target'), 10);
        animateCounter(el, target);
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  statNumbers.forEach(num => observer.observe(num));

  function animateCounter(element, target) {
    let current = 0;
    const duration = 2000;
    const stepTime = 30;
    const steps = duration / stepTime;
    const increment = target / steps;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }

      if (target >= 1000000) {
        element.textContent = (current / 1000000).toFixed(1) + 'M+';
      } else if (target >= 1000) {
        element.textContent = Math.floor(current / 1000) + 'K+';
      } else {
        element.textContent = Math.floor(current);
      }
    }, stepTime);
  }
}

/* --------------------------------------------------------------------------
   5. AI SYMPTOM CHECKER & ANATOMY MAP LOGIC
   -------------------------------------------------------------------------- */
function initSymptomChecker() {
  const analyzeBtn = document.getElementById('analyze-btn');
  const symptomInput = document.getElementById('symptom-input');

  if (analyzeBtn) {
    analyzeBtn.addEventListener('click', runSymptomAnalysis);
  }

  if (symptomInput) {
    symptomInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') runSymptomAnalysis();
    });
  }
}

function selectBodyPart(partName, text) {
  const input = document.getElementById('symptom-input');
  const label = document.getElementById('selected-part-label');
  if (input) {
    input.value = text;
    if (label) label.innerHTML = `<i class="fa-solid fa-crosshairs" style="color:var(--primary);"></i> Targeted Scan: <strong>${partName}</strong>`;
    runSymptomAnalysis();
  }
}

function setSymptom(text) {
  const input = document.getElementById('symptom-input');
  if (input) {
    input.value = text;
    runSymptomAnalysis();
  }
}

function runSymptomAnalysis() {
  const input = document.getElementById('symptom-input');
  const resultArea = document.getElementById('symptom-result-area');
  const analyzeBtn = document.getElementById('analyze-btn');

  if (!input || !input.value.trim()) return;

  analyzeBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Neural Scan...';

  setTimeout(() => {
    analyzeBtn.innerHTML = '<i class="fa-solid fa-magnifying-glass"></i> Analyze';
    if (resultArea) {
      resultArea.style.display = 'block';
      resultArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, 700);
}

/* --------------------------------------------------------------------------
   6. VOICE SPEECH RECOGNITION & SYNTHESIS
   -------------------------------------------------------------------------- */
let isAudioSpeechEnabled = false;

function startVoiceInput(targetInputId, btnId) {
  const btn = document.getElementById(btnId);
  const input = document.getElementById(targetInputId);

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

  if (SpeechRecognition) {
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    if (btn) btn.classList.add('listening');

    recognition.start();

    recognition.onresult = (event) => {
      const speechToText = event.results[0][0].transcript;
      if (input) input.value = speechToText;
      if (btn) btn.classList.remove('listening');
      if (targetInputId === 'symptom-input') runSymptomAnalysis();
      if (targetInputId === 'chat-input') sendMessage();
    };

    recognition.onerror = () => {
      if (btn) btn.classList.remove('listening');
      simulateVoiceFallback(input, targetInputId);
    };

    recognition.onend = () => {
      if (btn) btn.classList.remove('listening');
    };
  } else {
    simulateVoiceFallback(input, targetInputId);
  }
}

function simulateVoiceFallback(input, targetInputId) {
  if (!input) return;
  const sampleVoiceTexts = [
    "I have a mild fever and throat irritation",
    "How can I improve my sleep quality naturally?",
    "Chest tightness after light exercise"
  ];
  const randomText = sampleVoiceTexts[Math.floor(Math.random() * sampleVoiceTexts.length)];
  input.value = randomText;
  if (targetInputId === 'symptom-input') runSymptomAnalysis();
  if (targetInputId === 'chat-input') sendMessage();
}

function toggleAudioSpeech() {
  isAudioSpeechEnabled = !isAudioSpeechEnabled;
  const btn = document.getElementById('audio-speech-btn');
  if (btn) {
    if (isAudioSpeechEnabled) {
      btn.style.background = 'var(--primary)';
      btn.style.color = '#FFFFFF';
      speakText('Voice output activated.');
    } else {
      btn.style.background = '';
      btn.style.color = '';
    }
  }
}

function speakText(text) {
  if (!isAudioSpeechEnabled || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const cleanText = text.replace(/<[^>]*>?/gm, ''); // strip HTML tags
  const utterance = new SpeechSynthesisUtterance(cleanText);
  utterance.rate = 1.0;
  window.speechSynthesis.speak(utterance);
}

/* --------------------------------------------------------------------------
   7. EMERGENCY SOS SYSTEM
   -------------------------------------------------------------------------- */
let audioCtx = null;

function triggerSOSModal() {
  const modal = document.getElementById('sos-modal');
  if (modal) modal.classList.add('active');
  playSirenSound();
}

function closeSOSModal() {
  const modal = document.getElementById('sos-modal');
  if (modal) modal.classList.remove('active');
}

function playSirenSound() {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(440, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.4);

    gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {}
}

function confirmSOSCall() {
  alert('📞 Connecting direct high-priority trauma line to Emergency Dispatch Center...');
  closeSOSModal();
}

/* --------------------------------------------------------------------------
   8. DOCTOR ALLOCATION DATA & FILTERING
   -------------------------------------------------------------------------- */
const doctorsData = [
  {
    name: 'Dr. Sarah Jenkins',
    category: 'physician',
    specialty: 'Chief General Physician',
    hospital: 'St. Jude Medical Center',
    experience: '14+ Yrs',
    rating: '4.9 ★ (1,240)',
    slot: 'Available Today 03:30 PM',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Dr. Marcus Vance',
    category: 'cardiologist',
    specialty: 'Senior Cardiologist & Surgeon',
    hospital: 'Heart Institute of Excellence',
    experience: '18+ Yrs',
    rating: '5.0 ★ (2,100)',
    slot: 'Available Today 05:00 PM',
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Dr. Elena Rostova',
    category: 'neurologist',
    specialty: 'Neuro-Specialist & Brain Science',
    hospital: 'City Neurological Center',
    experience: '12+ Yrs',
    rating: '4.8 ★ (890)',
    slot: 'Available Tomorrow 10:00 AM',
    avatar: 'https://images.unsplash.com/photo-1594824813566-88855ce78906?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Dr. Aris Thorne',
    category: 'dermatologist',
    specialty: 'Clinical Dermatologist',
    hospital: 'Skin & Laser Research Clinic',
    experience: '9+ Yrs',
    rating: '4.9 ★ (650)',
    slot: 'Available Today 04:15 PM',
    avatar: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Dr. Maya Lin',
    category: 'pediatrician',
    specialty: 'Pediatric Care & Child Health',
    hospital: 'Children Care Memorial Hospital',
    experience: '11+ Yrs',
    rating: '4.9 ★ (1,450)',
    slot: 'Available Tomorrow 11:30 AM',
    avatar: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80'
  },
  {
    name: 'Dr. David Reynolds',
    category: 'orthopedic',
    specialty: 'Orthopedic Joint Specialist',
    hospital: 'Bone & Joint Surgery Institute',
    experience: '16+ Yrs',
    rating: '4.9 ★ (1,120)',
    slot: 'Available Today 06:00 PM',
    avatar: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=300&q=80'
  }
];

function initDoctorCatalog() {
  const grid = document.getElementById('doctors-grid');
  const filterTabs = document.querySelectorAll('.filter-tabs-wrapper .filter-tab[data-filter]');

  renderDoctors('all');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-filter');
      renderDoctors(cat);
    });
  });

  function renderDoctors(category) {
    if (!grid) return;
    grid.innerHTML = '';

    const filtered = category === 'all' 
      ? doctorsData 
      : doctorsData.filter(d => d.category === category);

    filtered.forEach(doc => {
      const card = document.createElement('div');
      card.className = 'glass-card doctor-card';
      card.innerHTML = `
        <div class="doc-top-info">
          <div class="doc-avatar-box">
            <img src="${doc.avatar}" alt="${doc.name}" loading="lazy">
            <span class="doc-status-indicator"></span>
          </div>
          <div>
            <h4 class="doc-name">${doc.name}</h4>
            <div class="doc-specialty">${doc.specialty}</div>
            <div class="doc-hospital"><i class="fa-solid fa-hospital-user"></i> ${doc.hospital}</div>
          </div>
        </div>

        <div class="doc-metrics">
          <div>Experience: <strong>${doc.experience}</strong></div>
          <div class="doc-rating"><i class="fa-solid fa-star"></i> ${doc.rating}</div>
        </div>

        <div class="doc-slot">
          <i class="fa-solid fa-calendar-check"></i> ${doc.slot}
        </div>

        <div style="display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem; margin-top:auto;">
          <button class="btn btn-primary btn-sm" onclick="openBookingModal('${doc.name}', '${doc.specialty}')">
            <i class="fa-solid fa-calendar-plus"></i> Book
          </button>
          <button class="btn btn-secondary btn-sm" onclick="openVideoCallModal('${doc.name}', '${doc.specialty}')">
            <i class="fa-solid fa-video" style="color:var(--secondary);"></i> Call
          </button>
        </div>
      `;
      grid.appendChild(card);
    });
  }
}

function openBookingModal(docName, spec) {
  const modal = document.getElementById('booking-modal');
  const nameEl = document.getElementById('modal-doc-name');
  const specEl = document.getElementById('modal-doc-spec');

  if (nameEl) nameEl.textContent = `Book ${docName}`;
  if (specEl) specEl.textContent = spec;
  if (modal) modal.classList.add('active');
}

function closeBookingModal() {
  const modal = document.getElementById('booking-modal');
  if (modal) modal.classList.remove('active');
}

function handleBookingSubmit(e) {
  e.preventDefault();
  alert('🎉 Appointment Successfully Booked! Confirmation code & video link sent to your SMS.');
  closeBookingModal();
}

/* --------------------------------------------------------------------------
   9. MEDICINE MARKETPLACE & PRESCRIPTION OCR
   -------------------------------------------------------------------------- */
const medicinesData = [
  { id: 1, name: 'Neural-Immune Multi-Vitamins', cat: 'wellness', price: 24.99, icon: '💊', desc: 'Daily high-potency immunity booster with Zinc & D3' },
  { id: 2, name: 'Amoxicillin 500mg Antibiotic', cat: 'prescription', price: 18.50, icon: '🩺', desc: 'Prescription broad-spectrum bacterial treatment' },
  { id: 3, name: 'Pulse Oximeter & Bio-Monitor', cat: 'firstaid', price: 39.99, icon: '🩸', desc: 'Medical-grade fingertip SpO2 pulse reader' },
  { id: 4, name: 'Omega-3 Ultra Deep-Sea Oil', cat: 'wellness', price: 29.00, icon: '🐟', desc: 'Cardiovascular heart health & brain DHA supplement' },
  { id: 5, name: 'Instant Burn Relief Hydrogel', cat: 'firstaid', price: 12.45, icon: '🧊', desc: 'Cooling immediate care gel for topical minor burns' },
  { id: 6, name: 'Melatonin REM Sleep Gummies', cat: 'wellness', price: 19.95, icon: '🌙', desc: 'Natural non-habit forming deep sleep aid' },
  { id: 7, name: 'Digital Infrared Thermometer', cat: 'firstaid', price: 34.50, icon: '🌡️', desc: 'Non-contact instant 1-second temperature scanner' },
  { id: 8, name: 'Lipitor Cholesterol Support 20mg', cat: 'prescription', price: 42.00, icon: '🫀', desc: 'Prescription lipid-lowering cardiovascular therapy' }
];

let cart = [];

function initMedicineMarketplace() {
  const grid = document.getElementById('medicines-grid');
  const searchInput = document.getElementById('med-search');
  const filterTabs = document.querySelectorAll('.marketplace-controls .filter-tab[data-medcat]');
  const cartToggle = document.getElementById('cart-drawer-toggle');

  renderMedicines('all', '');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.getAttribute('data-medcat');
      renderMedicines(cat, searchInput ? searchInput.value : '');
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const activeTab = document.querySelector('.marketplace-controls .filter-tab.active');
      const cat = activeTab ? activeTab.getAttribute('data-medcat') : 'all';
      renderMedicines(cat, e.target.value);
    });
  }

  if (cartToggle) {
    cartToggle.addEventListener('click', toggleCartDrawer);
  }
}

function simulatePrescriptionScan() {
  const label = document.getElementById('ocr-status-label');
  if (label) label.innerHTML = '<i class="fa-solid fa-spinner fa-spin" style="color:var(--primary);"></i> Scanning Prescription OCR Image...';

  setTimeout(() => {
    if (label) label.innerHTML = '<i class="fa-solid fa-circle-check" style="color:var(--accent);"></i> Extracted: <strong>Amoxicillin 500mg</strong> & <strong>Multi-Vitamins</strong>. Added to Cart!';
    addToCart(1);
    addToCart(2);
    toggleCartDrawer();
  }, 1200);
}

function renderMedicines(category, query) {
  const grid = document.getElementById('medicines-grid');
  if (!grid) return;
  grid.innerHTML = '';

  let filtered = medicinesData;
  if (category !== 'all') {
    filtered = filtered.filter(m => m.cat === category);
  }
  if (query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(m => m.name.toLowerCase().includes(q) || m.desc.toLowerCase().includes(q));
  }

  filtered.forEach(med => {
    const card = document.createElement('div');
    card.className = 'glass-card medicine-card';
    card.innerHTML = `
      <span class="med-badge">${med.cat.toUpperCase()}</span>
      <div class="med-img-box">${med.icon}</div>
      <h4 class="med-title">${med.name}</h4>
      <p class="med-desc">${med.desc}</p>
      <div class="med-footer">
        <span class="med-price">$${med.price.toFixed(2)}</span>
        <button class="btn btn-primary btn-sm" onclick="addToCart(${med.id})">
          <i class="fa-solid fa-cart-plus"></i> Add
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToCart(medId) {
  const item = medicinesData.find(m => m.id === medId);
  if (!item) return;

  const existing = cart.find(c => c.id === medId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...item, qty: 1 });
  }

  updateCartUI();
}

function bookLabTest(testName, price) {
  cart.push({ id: Date.now(), name: `Lab Test: ${testName}`, cat: 'lab', price: price, qty: 1 });
  updateCartUI();
  toggleCartDrawer();
}

function updateCartUI() {
  const countEl = document.getElementById('cart-count');
  const listEl = document.getElementById('cart-items-list');
  const totalEl = document.getElementById('cart-total');

  const totalQty = cart.reduce((acc, i) => acc + i.qty, 0);
  if (countEl) countEl.textContent = totalQty;

  if (!listEl) return;
  listEl.innerHTML = '';

  if (cart.length === 0) {
    listEl.innerHTML = `
      <div style="text-align: center; color: var(--text-secondary); margin-top: 3rem;">
        <i class="fa-solid fa-cart-flatbed" style="font-size: 2.5rem; margin-bottom: 1rem; opacity: 0.5;"></i>
        <p>Your pharmacy cart is empty.</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = '$0.00';
    return;
  }

  let totalSum = 0;
  cart.forEach(item => {
    totalSum += item.price * item.qty;
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <div>
        <div style="font-weight:700; font-size:0.9rem;">${item.name}</div>
        <div style="font-size:0.8rem; color:var(--text-secondary);">$${item.price.toFixed(2)} x ${item.qty}</div>
      </div>
      <button onclick="removeFromCart(${item.id})" style="color:var(--emergency);"><i class="fa-solid fa-trash"></i></button>
    `;
    listEl.appendChild(div);
  });

  if (totalEl) totalEl.textContent = `$${totalSum.toFixed(2)}`;
}

function removeFromCart(medId) {
  cart = cart.filter(c => c.id !== medId);
  updateCartUI();
}

function toggleCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  if (drawer) drawer.classList.toggle('active');
}

function checkoutCart() {
  if (cart.length === 0) return alert('Your cart is empty!');
  alert('🚀 Order & Lab Test Slot Placed! Express delivery & home collection active.');
  cart = [];
  updateCartUI();
  toggleCartDrawer();
}

/* --------------------------------------------------------------------------
   10. PERSONAL HEALTH DASHBOARD & BMI CALCULATOR
   -------------------------------------------------------------------------- */
let waterIntake = 2.2;

function initHealthDashboard() {
  setInterval(() => {
    const hrVal = Math.floor(Math.random() * 5) + 70;
    const heroHr = document.getElementById('hero-hr-val');
    const dashHr = document.getElementById('dash-hr-val');

    if (heroHr) heroHr.innerHTML = `${hrVal} <span style="font-size:0.8rem; font-weight:400;">BPM</span>`;
    if (dashHr) dashHr.innerHTML = `${hrVal} <span style="font-size:1rem; font-weight:500;">BPM</span>`;
  }, 3500);
}

function calculateBMI() {
  const hInput = document.getElementById('bmi-height');
  const wInput = document.getElementById('bmi-weight');
  const resVal = document.getElementById('bmi-result-val');
  const badge = document.getElementById('bmi-status-badge');

  if (!hInput || !wInput) return;

  const h = parseFloat(hInput.value) / 100;
  const w = parseFloat(wInput.value);

  if (!h || !w) return;

  const bmi = (w / (h * h)).toFixed(1);
  if (resVal) resVal.textContent = bmi;

  if (badge) {
    if (bmi < 18.5) {
      badge.textContent = 'Underweight';
      badge.style.background = 'var(--warning-light)';
      badge.style.color = 'var(--warning)';
    } else if (bmi <= 24.9) {
      badge.textContent = 'Optimal Weight';
      badge.style.background = 'var(--accent-light)';
      badge.style.color = 'var(--accent)';
    } else {
      badge.textContent = 'Overweight';
      badge.style.background = 'rgba(239,68,68,0.15)';
      badge.style.color = 'var(--emergency)';
    }
  }
}

function addWater() {
  waterIntake += 0.25;
  if (waterIntake > 3.0) waterIntake = 3.0;

  const valEl = document.getElementById('water-val');
  const barEl = document.getElementById('water-bar');

  if (valEl) valEl.innerHTML = `${waterIntake.toFixed(1)} <span style="font-size:1rem; font-weight:500;">/ 3.0 L</span>`;
  if (barEl) {
    const pct = (waterIntake / 3.0) * 100;
    barEl.style.width = pct + '%';
  }
}

/* --------------------------------------------------------------------------
   11. AI HEALTH COACH CHATBOT
   -------------------------------------------------------------------------- */
function initAICoachChat() {}

function handleChatEnter(e) {
  if (e.key === 'Enter') sendMessage();
}

function sendQuickChat(text) {
  const input = document.getElementById('chat-input');
  if (input) {
    input.value = text;
    sendMessage();
  }
}

function sendMessage() {
  const input = document.getElementById('chat-input');
  const container = document.getElementById('chat-messages');

  if (!input || !input.value.trim()) return;

  const userText = input.value.trim();
  input.value = '';

  const userMsg = document.createElement('div');
  userMsg.className = 'chat-msg user';
  userMsg.innerHTML = `<div class="msg-bubble">${escapeHtml(userText)}</div>`;
  container.appendChild(userMsg);
  container.scrollTop = container.scrollHeight;

  const botMsg = document.createElement('div');
  botMsg.className = 'chat-msg bot';
  botMsg.innerHTML = `<div class="msg-bubble"><i class="fa-solid fa-circle-notch fa-spin"></i> Analyzing medical advice...</div>`;
  container.appendChild(botMsg);
  container.scrollTop = container.scrollHeight;

  setTimeout(() => {
    const replyText = generateAIResponse(userText);
    botMsg.innerHTML = `<div class="msg-bubble">${replyText}</div>`;
    container.scrollTop = container.scrollHeight;
    speakText(replyText);
  }, 1000);
}

function generateAIResponse(text) {
  const q = text.toLowerCase();
  if (q.includes('diet') || q.includes('food') || q.includes('meal')) {
    return '🥗 <strong>AI Diet Recommendation:</strong> Focus on whole foods rich in antioxidants: leafy greens, wild salmon, blueberries, and green tea. Maintain a 500-calorie nutrient-dense deficit for weight management.';
  } else if (q.includes('heart') || q.includes('rate') || q.includes('cardio')) {
    return '🫀 <strong>Cardiovascular Protocol:</strong> To lower resting HR, engage in 150 mins of Zone-2 cardio weekly, optimize electrolyte balance (Magnesium & Potassium), and practice 4-7-8 deep breathing.';
  } else if (q.includes('sleep') || q.includes('insomnia') || q.includes('rem')) {
    return '🌙 <strong>Sleep Optimization:</strong> Discontinue blue light 90 minutes before bed. Maintain a bedroom temp of 65°F (18°C) and consider 300mg Magnesium Glycinate before sleep.';
  } else {
    return '✨ <strong>Guardian Health Guidance:</strong> Your inquiry has been processed. Based on clinical guidelines, staying hydrated, prioritizing 8 hours of sleep, and scheduling annual checkups are fundamental to optimal longevity.';
  }
}

function clearChat() {
  const container = document.getElementById('chat-messages');
  if (container) {
    container.innerHTML = `
      <div class="chat-msg bot">
        <div class="msg-bubble">
          Hello! I am your <strong>AI Health Coach</strong>. How can I assist your wellness goals or health questions today?
        </div>
      </div>
    `;
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/* --------------------------------------------------------------------------
   12. TELECONSULTATION VIDEO CALL SIMULATION
   -------------------------------------------------------------------------- */
let videoStream = null;

function openVideoCallModal(docName, spec) {
  const modal = document.getElementById('videocall-modal');
  const nameEl = document.getElementById('call-doc-name');

  if (nameEl) nameEl.textContent = `Consultation: ${docName}`;
  if (modal) modal.classList.add('active');

  initDoctorCanvas();

  // Try opening self-view webcam stream
  if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
    navigator.mediaDevices.getUserMedia({ video: true, audio: false })
      .then(stream => {
        videoStream = stream;
        const videoEl = document.getElementById('self-webcam-video');
        if (videoEl) videoEl.srcObject = stream;
      })
      .catch(() => {});
  }
}

function closeVideoCallModal() {
  const modal = document.getElementById('videocall-modal');
  if (modal) modal.classList.remove('active');

  if (videoStream) {
    videoStream.getTracks().forEach(t => t.stop());
    videoStream = null;
  }
}

function initDoctorCanvas() {
  const canvas = document.getElementById('doctor-video-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let animFrame;
  function renderDoc() {
    ctx.fillStyle = '#0F172A';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Render animated doctor avatar silhouette & wave graphic
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2 - 30, 50, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.arc(canvas.width / 2, canvas.height / 2 + 100, 100, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 16px Outfit, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('LIVE TELE-CONSULTATION STREAM', canvas.width / 2, canvas.height - 40);

    const docModal = document.getElementById('videocall-modal');
    if (docModal && docModal.classList.contains('active')) {
      animFrame = requestAnimationFrame(renderDoc);
    }
  }
  renderDoc();
}

/* --------------------------------------------------------------------------
   13. DIGITAL HEALTH CARD MODAL
   -------------------------------------------------------------------------- */
function openHealthCardModal() {
  const modal = document.getElementById('healthcard-modal');
  if (modal) modal.classList.add('active');
}

function closeHealthCardModal() {
  const modal = document.getElementById('healthcard-modal');
  if (modal) modal.classList.remove('active');
}

function openArticleModal(title, content) {
  const modal = document.getElementById('article-modal');
  const titleEl = document.getElementById('article-modal-title');
  const bodyEl = document.getElementById('article-modal-body');

  if (titleEl) titleEl.textContent = title;
  if (bodyEl) bodyEl.textContent = content + " Our medical review panel continually verifies clinical articles against peer-reviewed journals (PubMed, Lancet, and New England Journal of Medicine). Always consult with a licensed physician for personal medical diagnoses.";
  if (modal) modal.classList.add('active');
}

function closeArticleModal() {
  const modal = document.getElementById('article-modal');
  if (modal) modal.classList.remove('active');
}
