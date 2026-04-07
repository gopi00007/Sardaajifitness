// Sardaaji Fitness — Multi-step intake form
// All data stays on-device (localStorage).

const STORAGE_KEY = 'sardaaji_intake_v1';

// ── Step definitions ───────────────────────────────────────────
const stepDefs = [
  {
    title: "Welcome! Let's start with you",
    desc: "Basic personal details so we can personalise your plan.",
    fields: [
      {
        key: 'name', label: 'Full Name', type: 'text',
        placeholder: 'e.g. Rajesh Kumar', required: true,
        why: 'So we can address you personally'
      },
      {
        key: 'age', label: 'Age', type: 'number',
        placeholder: 'e.g. 28', required: true, min: 10, max: 100,
        why: 'Affects calorie & training targets'
      },
      {
        key: 'gender', label: 'Gender', type: 'radio',
        options: ['Male', 'Female', 'Other / Prefer not to say'],
        required: true
      },
      {
        key: 'contact', label: 'WhatsApp Number', type: 'tel',
        placeholder: '+91 98765 43210', required: true,
        hint: "We'll send your plan to this number.",
        why: 'Needed to deliver your plan'
      }
    ]
  },
  {
    title: 'Your Body Measurements',
    desc: "We use these to calculate your starting point.",
    fields: [
      {
        key: 'height', label: 'Height (cm)', type: 'number',
        placeholder: 'e.g. 172', required: true, min: 100, max: 250,
        why: 'Used to compute healthy weight range & BMR'
      },
      {
        key: 'weight', label: 'Current Weight (kg)', type: 'number',
        placeholder: 'e.g. 80', required: true, min: 30, max: 300,
        why: 'Baseline for tracking progress'
      },
      {
        key: 'goalWeight', label: 'Goal Weight (kg)', type: 'number',
        placeholder: 'e.g. 68', required: false, min: 30, max: 300,
        hint: 'Leave blank if unsure — we can figure it out together.'
      }
    ]
  },
  {
    title: 'What Are Your Goals?',
    desc: "Pick everything that applies to you.",
    fields: [
      {
        key: 'primaryGoal', label: 'Primary Goal', type: 'radio',
        options: ['Lose Fat', 'Build Muscle', 'Both (Recomp)', 'Improve Fitness / Endurance', 'Maintain Weight', 'Other'],
        required: true,
        why: 'Determines your training & nutrition approach'
      },
      {
        key: 'timeline', label: 'Desired Timeline', type: 'radio',
        options: ['1–2 months', '3–6 months', '6–12 months', '1+ year', 'No rush'],
        required: false
      }
    ]
  },
  {
    title: 'Diet & Food Preferences',
    desc: "Tell us what you eat so we can plan meals you'll actually enjoy.",
    fields: [
      {
        key: 'dietType', label: 'Diet Type', type: 'radio',
        options: ['Vegetarian', 'Non-Vegetarian', 'Vegan', 'Eggetarian', 'Jain', 'Other'],
        required: true,
        why: 'Essential for meal plan creation'
      },
      {
        key: 'foodDislikes', label: 'Foods You Dislike or Avoid', type: 'textarea',
        placeholder: 'e.g. Broccoli, fish, mushrooms…',
        hint: 'Be specific — we will exclude these from your meal plan.',
        required: false
      },
      {
        key: 'cookingTime', label: 'How much time can you spend cooking daily?', type: 'radio',
        options: ['Under 15 min', '15–30 min', '30–60 min', 'I have help / no restriction'],
        required: false
      }
    ]
  },
  {
    title: 'Activity & Lifestyle',
    desc: "Helps us set your calorie targets correctly.",
    fields: [
      {
        key: 'activityLevel', label: 'Current Activity Level', type: 'radio',
        options: [
          'Sedentary (desk job, no exercise)',
          'Lightly active (walk / light exercise 1–3 days/week)',
          'Moderately active (exercise 3–5 days/week)',
          'Very active (hard exercise 6–7 days/week)',
          'Extremely active (athlete / physical job)'
        ],
        required: true,
        why: 'Directly affects your daily calorie needs'
      },
      {
        key: 'workoutDays', label: 'How many days per week can you train?', type: 'radio',
        options: ['2 days', '3 days', '4 days', '5 days', '6 days', '7 days'],
        required: true
      },
      {
        key: 'equipment', label: 'What equipment do you have access to?', type: 'radio',
        options: ['Full gym', 'Dumbbells / resistance bands only', 'Bodyweight only (no equipment)', 'Home gym'],
        required: true,
        why: 'Determines which exercises we can prescribe'
      }
    ]
  },
  {
    title: 'Health & Injury History',
    desc: "Important so we avoid anything that could hurt you.",
    fields: [
      {
        key: 'medicalConditions', label: 'Any medical conditions?', type: 'textarea',
        placeholder: 'e.g. Diabetes, thyroid, PCOS, hypertension…',
        hint: 'Leave blank if none. This stays private.',
        required: false,
        skippable: true
      },
      {
        key: 'injuries', label: 'Any current or past injuries?', type: 'textarea',
        placeholder: 'e.g. Lower back pain, knee surgery in 2022…',
        hint: 'We will design around these to keep you safe.',
        required: false,
        skippable: true
      },
      {
        key: 'supplements', label: 'Do you take any supplements?', type: 'radio',
        options: ['None', 'Protein powder', 'Creatine', 'Multivitamin', 'Multiple supplements'],
        required: false
      }
    ]
  },
  {
    title: 'Almost Done!',
    desc: "A couple of final questions to nail your plan.",
    fields: [
      {
        key: 'prevCoaching', label: 'Have you worked with a fitness coach before?', type: 'radio',
        options: ['No, first time', 'Yes, online coaching', 'Yes, in-person coaching'],
        required: false
      },
      {
        key: 'biggestChallenge', label: 'What is your biggest fitness challenge right now?', type: 'textarea',
        placeholder: 'e.g. Staying consistent, controlling diet on weekends…',
        required: false,
        skippable: true
      },
      {
        key: 'hearAboutUs', label: 'How did you hear about us?', type: 'radio',
        options: ['Instagram', 'WhatsApp', 'Friend / Family', 'Google', 'Other'],
        required: false
      }
    ]
  }
];

// ── State ──────────────────────────────────────────────────────
let currentStep = 0;
const answers = loadDraft() || {};

// ── DOM refs ───────────────────────────────────────────────────
const formRoot    = document.getElementById('formRoot');
const btnBack     = document.getElementById('btnBack');
const btnNext     = document.getElementById('btnNext');
const btnSave     = document.getElementById('btnSave');
const progressBar = document.getElementById('progressBar');
const progressTxt = document.getElementById('progressText');
const toastEl     = document.getElementById('toast');

// ── Nav scroll effect ──────────────────────────────────────────
const mainNav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  mainNav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// Hamburger
const hamburger = document.getElementById('hamburger');
const navLinks  = document.querySelector('.nav-links');
hamburger?.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
// Close on nav link click
navLinks?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ── Init ───────────────────────────────────────────────────────
renderStep(currentStep);
updateNav();

// ── Button events ──────────────────────────────────────────────
btnNext.addEventListener('click', () => {
  if (currentStep < stepDefs.length) {
    if (!validateStep()) return;
    collectStep();
  }
  if (currentStep < stepDefs.length - 1) {
    currentStep++;
    renderStep(currentStep);
  } else if (currentStep === stepDefs.length - 1) {
    collectStep();
    currentStep = stepDefs.length; // review
    renderReview();
  }
  updateNav();
  scrollToForm();
});

btnBack.addEventListener('click', () => {
  if (currentStep > 0) {
    collectStep();
    currentStep--;
    renderStep(currentStep);
    updateNav();
    scrollToForm();
  }
});

btnSave.addEventListener('click', () => {
  collectStep();
  saveDraft(answers);
  showToast('Draft saved!');
});

// ── Render a step ──────────────────────────────────────────────
function renderStep(idx) {
  const tpl   = document.getElementById('tplStep');
  const clone = tpl.content.cloneNode(true);
  const def   = stepDefs[idx];

  clone.querySelector('.step-title').textContent = def.title;
  clone.querySelector('.step-desc').textContent  = def.desc;

  const fieldsWrap = clone.querySelector('.fields');

  def.fields.forEach(f => {
    const fieldEl = buildField(f);
    fieldsWrap.appendChild(fieldEl);
  });

  formRoot.innerHTML = '';
  formRoot.appendChild(clone);
  updateProgress();
}

// ── Build a single field ───────────────────────────────────────
function buildField(f) {
  const tpl   = document.getElementById('tplField');
  const clone = tpl.content.cloneNode(true);
  const wrap  = clone.querySelector('.field');

  wrap.dataset.key = f.key;

  const label = clone.querySelector('.label');
  label.textContent = f.label + (f.required ? ' *' : '');
  label.htmlFor = `field_${f.key}`;

  if (f.why) {
    const tag = clone.querySelector('.why-tag');
    tag.textContent = `Why we ask`;
    tag.title = f.why;
    tag.hidden = false;
  }

  const control = clone.querySelector('.control');

  if (f.type === 'radio') {
    const row = document.createElement('div');
    row.className = 'radio-row';
    (f.options || []).forEach(opt => {
      const pill = document.createElement('label');
      pill.className = 'pill' + (answers[f.key] === opt ? ' active' : '');
      const inp = document.createElement('input');
      inp.type = 'radio';
      inp.name = f.key;
      inp.value = opt;
      if (answers[f.key] === opt) inp.checked = true;
      inp.addEventListener('change', () => {
        row.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
      });
      pill.appendChild(inp);
      pill.appendChild(document.createTextNode(opt));
      row.appendChild(pill);
    });
    control.appendChild(row);

  } else if (f.type === 'textarea') {
    const ta = document.createElement('textarea');
    ta.id = `field_${f.key}`;
    ta.placeholder = f.placeholder || '';
    ta.value = answers[f.key] || '';
    control.appendChild(ta);

  } else {
    const inp = document.createElement('input');
    inp.type = f.type || 'text';
    inp.id = `field_${f.key}`;
    inp.placeholder = f.placeholder || '';
    inp.value = answers[f.key] || '';
    if (f.min != null) inp.min = f.min;
    if (f.max != null) inp.max = f.max;
    control.appendChild(inp);
  }

  if (f.hint) {
    clone.querySelector('.hint').textContent = f.hint;
  }
  if (f.skippable) {
    const skipBtn = clone.querySelector('.skip');
    skipBtn.hidden = false;
    skipBtn.addEventListener('click', () => {
      delete answers[f.key];
      wrap.querySelector('.error').hidden = true;
    });
  }

  return clone;
}

// ── Validate current step ──────────────────────────────────────
function validateStep() {
  if (currentStep >= stepDefs.length) return true;
  const def = stepDefs[currentStep];
  let valid = true;

  def.fields.forEach(f => {
    if (!f.required) return;
    const wrap  = formRoot.querySelector(`[data-key="${f.key}"]`);
    if (!wrap) return;
    const errEl = wrap.querySelector('.error');
    const val   = getFieldValue(wrap, f);

    if (!val || (typeof val === 'string' && !val.trim())) {
      errEl.textContent = `${f.label} is required.`;
      errEl.hidden = false;
      valid = false;
    } else {
      errEl.hidden = true;
    }
  });
  return valid;
}

// ── Collect values from current step ──────────────────────────
function collectStep() {
  if (currentStep >= stepDefs.length) return;
  const def = stepDefs[currentStep];
  def.fields.forEach(f => {
    const wrap = formRoot.querySelector(`[data-key="${f.key}"]`);
    if (!wrap) return;
    const val = getFieldValue(wrap, f);
    if (val !== null && val !== undefined && val !== '') {
      answers[f.key] = val;
    }
  });
}

function getFieldValue(wrap, f) {
  if (f.type === 'radio') {
    const checked = wrap.querySelector('input[type="radio"]:checked');
    return checked ? checked.value : null;
  }
  if (f.type === 'textarea') {
    return wrap.querySelector('textarea')?.value ?? null;
  }
  return wrap.querySelector('input')?.value ?? null;
}

// ── Render review screen ───────────────────────────────────────
function renderReview() {
  const tpl   = document.getElementById('tplReview');
  const clone = tpl.content.cloneNode(true);

  const dl = document.createElement('dl');
  Object.entries(answers).forEach(([k, v]) => {
    const dt = document.createElement('dt');
    dt.textContent = camelToLabel(k);
    const dd = document.createElement('dd');
    dd.textContent = v;
    dl.appendChild(dt);
    dl.appendChild(dd);
  });
  clone.getElementById('reviewContainer').appendChild(dl);

  // WhatsApp link
  const wa = clone.getElementById('btnWhatsApp');
  const msg = encodeURIComponent('Hi! Here is my Sardaaji Fitness intake form:\n' + JSON.stringify(answers, null, 2));
  wa.href = `https://wa.me/?text=${msg}`;

  clone.getElementById('btnCopy').addEventListener('click', () => {
    navigator.clipboard.writeText(JSON.stringify(answers, null, 2))
      .then(() => showToast('Copied to clipboard!'))
      .catch(() => showToast('Could not copy — try Download instead.'));
  });

  clone.getElementById('btnDownload').addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(answers, null, 2)], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href = url; a.download = 'sardaaji_intake.json'; a.click();
    URL.revokeObjectURL(url);
  });

  clone.getElementById('btnReset').addEventListener('click', () => {
    if (confirm('Reset and start over?')) {
      Object.keys(answers).forEach(k => delete answers[k]);
      localStorage.removeItem(STORAGE_KEY);
      currentStep = 0;
      renderStep(0);
      updateNav();
      scrollToForm();
    }
  });

  formRoot.innerHTML = '';
  formRoot.appendChild(clone);
  updateProgress();
}

// ── UI helpers ─────────────────────────────────────────────────
function updateNav() {
  btnBack.disabled = currentStep === 0;
  const isReview = currentStep >= stepDefs.length;
  btnNext.disabled = isReview;
  btnNext.textContent = currentStep === stepDefs.length - 1 ? 'Submit →' : 'Next →';
  btnSave.style.display = isReview ? 'none' : '';
}

function updateProgress() {
  const total = stepDefs.length;
  const pct   = Math.round((currentStep / total) * 100);
  progressBar.style.width = pct + '%';
  progressTxt.textContent = pct + '%';
}

function showToast(msg, duration = 2800) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  setTimeout(() => toastEl.classList.remove('show'), duration);
}

function scrollToForm() {
  document.getElementById('intake')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── Persistence ────────────────────────────────────────────────
function saveDraft(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

// ── Utils ──────────────────────────────────────────────────────
function camelToLabel(key) {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, s => s.toUpperCase())
    .trim();
}
