(() => {
  'use strict';

  // --- Anatomical Petting Zones (normalized 0..1 on the 16:9 stage) ---
  // Calibrated directly against Lola's hand-painted illustrations
  const ZONES_LYING = [
    {
      id: 'nose',
      name: 'Cute Nose Boop',
      label: 'Nose',
      cx: 0.65, cy: 0.54, rx: 0.042, ry: 0.045,
      multiplier: 0.9,
      blissBias: false,
      whispers: ['*boop!*', 'wet nose!', 'hehe!', '*sniff sniff*']
    },
    {
      id: 'ears',
      name: 'Behind the Ears',
      label: 'Behind the Ears ♥',
      cx: 0.63, cy: 0.38, rx: 0.115, ry: 0.115,
      multiplier: 1.45,
      blissBias: true,
      whispers: ['right behind the ears…', '*happy sigh*', 'ohhh yes…', 'pure heaven ♥', '*ear twitch*']
    },
    {
      id: 'chin',
      name: 'Under the Chin',
      label: 'Chin & Cheeks',
      cx: 0.635, cy: 0.61, rx: 0.085, ry: 0.08,
      multiplier: 1.3,
      blissBias: true,
      whispers: ['soft chin rubs…', '*contented hum*', 'so cozy…', 'don\'t stop ♥']
    },
    {
      id: 'back',
      name: 'Warm Back Strokes',
      label: 'Warm Back',
      cx: 0.44, cy: 0.61, rx: 0.16, ry: 0.115,
      multiplier: 1.18,
      blissBias: false,
      whispers: ['sooo warm…', '*tail thump*', 'gentle strokes ♥', '*happy pant*']
    },
    {
      id: 'tail',
      name: 'Fluffy Tail & Rump',
      label: 'Fluffy Tail',
      cx: 0.25, cy: 0.77, rx: 0.125, ry: 0.15,
      multiplier: 1.15,
      blissBias: false,
      whispers: ['*thump thump thump*', 'tail wagging!', 'ooh scratchy spot!']
    },
    {
      id: 'chest',
      name: 'Golden Chest & Paws',
      label: 'Chest & Paws',
      cx: 0.63, cy: 0.77, rx: 0.17, ry: 0.115,
      multiplier: 1.05,
      blissBias: false,
      whispers: ['sweet paws ♥', '*soft sigh*', 'cozy fluff…']
    }
  ];

  const ZONES_BELLY = [
    {
      id: 'nose',
      name: 'Cute Nose Boop',
      label: 'Upside-Down Nose',
      cx: 0.72, cy: 0.71, rx: 0.048, ry: 0.048,
      multiplier: 1.0,
      whispers: ['upside-down boop!', '*snort!*', 'hehe ♥']
    },
    {
      id: 'belly',
      name: 'Fluffy Belly Rubs',
      label: 'Fluffy Belly ♥♥',
      cx: 0.48, cy: 0.64, rx: 0.20, ry: 0.16,
      multiplier: 1.7,
      whispers: ['BELLY RUBS!!', '*happy leg kick*', 'best spot ever ♥', 'more belly rubs!', 'hehehe ♥']
    },
    {
      id: 'ears',
      name: 'Behind the Ears',
      label: 'Sweet Head & Ears',
      cx: 0.75, cy: 0.76, rx: 0.11, ry: 0.13,
      multiplier: 1.35,
      whispers: ['head scritches ♥', '*happy groan*', 'so good…']
    },
    {
      id: 'tail',
      name: 'Fluffy Tail & Rump',
      label: 'Wagging Tail',
      cx: 0.23, cy: 0.80, rx: 0.12, ry: 0.13,
      multiplier: 1.15,
      whispers: ['*wag wag wag*', 'fluffy tail!']
    }
  ];

  const ZONES_KISS = [
    {
      id: 'nose',
      name: 'Cute Nose Boop',
      label: 'Big Sweet Nose',
      cx: 0.51, cy: 0.61, rx: 0.06, ry: 0.06,
      multiplier: 1.2,
      whispers: ['*MWAH!*', 'big wet boop!', 'love you ♥']
    },
    {
      id: 'ears',
      name: 'Behind the Ears',
      label: 'Soft Velvet Ears',
      cx: 0.51, cy: 0.34, rx: 0.22, ry: 0.19,
      multiplier: 1.4,
      whispers: ['best friends forever ♥', 'happy Lola!', '*loving eyes*']
    },
    {
      id: 'chin',
      name: 'Under the Chin',
      label: 'Fluffy Cheeks',
      cx: 0.51, cy: 0.76, rx: 0.19, ry: 0.20,
      multiplier: 1.3,
      whispers: ['so much love ♥', '*happy pant*', 'thank you!']
    }
  ];

  const DISCOVERABLE_SPOTS = [
    { id: 'ears',  label: 'Behind the Ears',   icon: '👂' },
    { id: 'chin',  label: 'Under the Chin',    icon: '💛' },
    { id: 'back',  label: 'Warm Back',         icon: '✨' },
    { id: 'tail',  label: 'Fluffy Tail',       icon: '〰️' },
    { id: 'nose',  label: 'Cute Nose Boop',    icon: '🐽' },
    { id: 'belly', label: 'Fluffy Belly Rubs', icon: '🐾' }
  ];

  const SAVE_KEY = 'lola_petting_game_v1';

  // --- DOM Elements ---
  const stage = document.getElementById('stage-frame');
  const rig = document.getElementById('lola-rig');
  const warmthOverlay = document.getElementById('warmth-overlay');
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas.getContext('2d');
  const whisperLayer = document.getElementById('whisper-layer');
  const petCursor = document.getElementById('pet-cursor');
  const cursorIcon = document.getElementById('cursor-icon');
  const introHint = document.getElementById('intro-hint');

  const layers = {
    idle:  document.getElementById('img-idle'),
    happy: document.getElementById('img-happy'),
    bliss: document.getElementById('img-bliss'),
    belly: document.getElementById('img-belly'),
    kiss:  document.getElementById('img-kiss')
  };

  const moodPill = document.getElementById('mood-pill');
  const meterFill = document.getElementById('meter-fill');
  const meterRole = document.getElementById('meter-role');
  const zoneReadout = document.getElementById('zone-readout');
  const bondLevelText = document.getElementById('bond-level-text');
  const kissCountEl = document.getElementById('kiss-count');
  const bondBadge = document.querySelector('.bond-badge');
  const discoveryToast = document.getElementById('discovery-toast');

  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  const btnSpots = document.getElementById('btn-spots');
  const polaroidBtn = document.getElementById('polaroid-btn');
  const toolHandBtn = document.getElementById('tool-hand');
  const toolBrushBtn = document.getElementById('tool-brush');
  const actionTreatBtn = document.getElementById('action-treat');
  const actionBellyBtn = document.getElementById('action-belly');
  const actionKissBtn = document.getElementById('action-kiss');

  const modal = document.getElementById('polaroid-modal');
  const modalClose = document.getElementById('modal-close');
  const statStrokes = document.getElementById('stat-strokes');
  const statKisses = document.getElementById('stat-kisses');
  const statTreats = document.getElementById('stat-treats');
  const statBoops = document.getElementById('stat-boops');
  const lblStrokes = document.getElementById('lbl-strokes');
  const lblKisses = document.getElementById('lbl-kisses');
  const lblTreats = document.getElementById('lbl-treats');
  const lblBoops = document.getElementById('lbl-boops');
  const spotsCount = document.getElementById('spots-count');
  const spotsList = document.getElementById('spots-list');

  const BRUSH_CURSOR_SVG = `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17c-1.5 1.5-1.5 3.5 0 4s3.5 0 5-1.5l3-3-5-5-3 3c-1.5 1.5 0 2.5 0 2.5z" fill="#d99752" stroke="#5b3614" stroke-width="1.6"/><ellipse cx="15.5" cy="8.5" rx="5.5" ry="4" transform="rotate(45 15.5 8.5)" fill="#f4ca82" stroke="#5b3614" stroke-width="1.6"/><path d="M13 7l4 4M15 5.5l3.5 3.5M11.5 9l3.5 3.5" stroke="#5b3614" stroke-width="1.4"/></svg>`;

  // --- Audio ---
  const audio = new window.LolaAudio();

  // --- Persistent Progress ---
  function loadSave() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          strokes: Number(parsed.strokes) || 0,
          kisses: Number(parsed.kisses) || 0,
          treats: Number(parsed.treats) || 0,
          boops: Number(parsed.boops) || 0,
          bellyUnlocked: Boolean(parsed.bellyUnlocked),
          discovered: Array.isArray(parsed.discovered) ? parsed.discovered : []
        };
      }
    } catch (_) {}
    return {
      strokes: 0,
      kisses: 0,
      treats: 0,
      boops: 0,
      bellyUnlocked: false,
      discovered: []
    };
  }

  let save = loadSave();
  function persistSave() {
    try {
      localStorage.setItem(SAVE_KEY, JSON.stringify(save));
    } catch (_) {}
  }

  // --- Runtime Game State ---
  const state = {
    affection: 0,           // 0 .. 100
    displayAffection: 0,
    pose: 'idle',           // idle | happy | bliss | belly | kiss
    manualBelly: false,
    kissTimer: 0,           // seconds left in kiss celebration
    kissReady: false,
    treatCooldown: 0,
    tool: 'hand',           // hand | brush
    hasPetted: false,

    // Pointer tracking
    pointerDown: false,
    pointerInside: false,
    px: 0, py: 0,           // pixels in stage
    nx: 0.5, ny: 0.5,       // normalized 0..1
    lastPx: 0, lastPy: 0,
    downPx: 0, downPy: 0,
    downAt: 0,
    movedDist: 0,
    strokeAccum: 0,
    speed: 0,
    activeZone: null,
    lastPetTime: performance.now(),
    lastWhisperAt: 0,
    lastHeartAt: 0,
    lastGentleHintAt: 0,
    blissFocusTime: 0,

    // Spring lean-into-hand physics
    leanX: 0, leanY: 0,
    targetLeanX: 0, targetLeanY: 0,
    leanRot: 0, targetLeanRot: 0,

    // Particles & VFX
    trail: [],
    particles: [],
    ambientMotes: [],
    treatsInFlight: [],
    kissStamps: [],
    thumpRipples: []
  };

  // --- Stage Sizing ---
  let stageW = 1280;
  let stageH = 720;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    stageW = rect.width;
    stageH = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(stageW * dpr);
    canvas.height = Math.round(stageH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener('resize', resizeCanvas);
  resizeCanvas();

  // Seed cozy sunlit dust motes
  for (let i = 0; i < 24; i++) {
    state.ambientMotes.push({
      x: Math.random(),
      y: Math.random(),
      r: 1.2 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.008,
      vy: -0.004 - Math.random() * 0.008,
      phase: Math.random() * Math.PI * 2,
      alpha: 0.16 + Math.random() * 0.28
    });
  }

  // --- Zone Hit Detection ---
  function getActiveZones() {
    if (state.pose === 'kiss') return ZONES_KISS;
    if (state.pose === 'belly') return ZONES_BELLY;
    return ZONES_LYING;
  }

  function detectZone(nx, ny) {
    const zones = getActiveZones();
    for (const z of zones) {
      const dx = (nx - z.cx) / z.rx;
      const dy = (ny - z.cy) / z.ry;
      if (dx * dx + dy * dy <= 1) {
        return z;
      }
    }
    return null;
  }

  // --- Discovery & Whispers ---
  let toastTimeout = null;
  function showToast(text) {
    discoveryToast.textContent = text;
    discoveryToast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      discoveryToast.classList.remove('show');
    }, 3200);
  }

  function recordSpotDiscovery(zone) {
    if (!zone) return;
    if (!save.discovered.includes(zone.id)) {
      const spotMeta = DISCOVERABLE_SPOTS.find(s => s.id === zone.id);
      if (spotMeta) {
        save.discovered.push(zone.id);
        persistSave();
        showToast(`🐾 Found spot: ${spotMeta.label}!`);
        audio.playAffectionChime(false);
        addAffection(6);
      }
    }
  }

  function spawnWhisper(text, nx, ny, style = '') {
    const el = document.createElement('div');
    el.className = `whisper ${style}`.trim();
    el.textContent = text;
    const clampedX = Math.max(0.14, Math.min(0.86, nx));
    const clampedY = Math.max(0.16, Math.min(0.84, ny));
    el.style.left = `${clampedX * 100}%`;
    el.style.top = `${clampedY * 100}%`;
    whisperLayer.appendChild(el);
    setTimeout(() => el.remove(), 2250);
  }

  // --- Particle Spawners ---
  function spawnHeart(x, y, size = 14, color = null) {
    const palette = ['#e86578', '#f4868c', '#f5b858', '#f79cb0'];
    state.particles.push({
      type: 'heart',
      x, y,
      vx: (Math.random() - 0.5) * 42,
      vy: -38 - Math.random() * 44,
      size: size * (0.85 + Math.random() * 0.45),
      rot: (Math.random() - 0.5) * 0.5,
      vrot: (Math.random() - 0.5) * 1.6,
      life: 1,
      decay: 0.55 + Math.random() * 0.35,
      color: color || palette[Math.floor(Math.random() * palette.length)]
    });
  }

  function spawnSparkle(x, y, gold = true) {
    state.particles.push({
      type: 'sparkle',
      x, y,
      vx: (Math.random() - 0.5) * 65,
      vy: -18 - Math.random() * 48,
      size: 5 + Math.random() * 7,
      rot: Math.random() * Math.PI,
      vrot: (Math.random() - 0.5) * 3,
      life: 1,
      decay: 0.9 + Math.random() * 0.5,
      color: gold ? '#ffe394' : '#ffd0d8'
    });
  }

  function spawnCrumb(x, y) {
    state.particles.push({
      type: 'crumb',
      x, y,
      vx: (Math.random() - 0.5) * 140,
      vy: -50 - Math.random() * 110,
      size: 3 + Math.random() * 4,
      life: 1,
      decay: 1.2 + Math.random() * 0.5,
      color: Math.random() > 0.4 ? '#d99848' : '#b87630'
    });
  }

  function spawnTailThumpRipple() {
    const tx = (state.pose === 'belly' ? 0.22 : 0.17) * stageW;
    const ty = (state.pose === 'belly' ? 0.80 : 0.72) * stageH;
    state.thumpRipples.push({
      x: tx, y: ty,
      r: 8,
      maxR: 48,
      life: 1
    });
  }

  function spawnKissStamp(x, y) {
    state.kissStamps.push({
      x, y,
      scale: 0.2,
      targetScale: 1,
      rot: (Math.random() - 0.5) * 0.35,
      life: 1
    });
  }

  // --- Pose & Affection Logic ---
  function getBondLevel() {
    return 1 + Math.floor((save.kisses * 40 + save.strokes * 0.35 + save.treats * 8) / 35);
  }

  function setPose(nextPose) {
    if (state.pose === nextPose) return;
    state.pose = nextPose;
    for (const [key, img] of Object.entries(layers)) {
      img.classList.toggle('active', key === nextPose);
    }

    if (nextPose === 'belly') {
      if (!save.bellyUnlocked) {
        save.bellyUnlocked = true;
        persistSave();
        showToast('✨ Lola rolled over! Belly Rubs unlocked!');
      }
      audio.playTailThump(0.95);
    }
    updateUI();
  }

  function evaluatePose() {
    if (state.kissTimer > 0) {
      setPose('kiss');
      return;
    }

    if (state.manualBelly) {
      setPose('belly');
      return;
    }

    if (state.affection >= 76) {
      setPose('belly');
      return;
    }

    // Melting into bliss when getting ear/chin scritches or high contentment
    if (state.affection >= 46 || (state.affection >= 26 && state.blissFocusTime > 0.75)) {
      setPose('bliss');
      return;
    }

    if (state.affection >= 16) {
      setPose('happy');
      return;
    }

    setPose('idle');
  }

  function addAffection(delta) {
    const prev = state.affection;
    state.affection = Math.max(0, Math.min(100, state.affection + delta));

    // Unlock kiss celebration at 100%!
    if (prev < 100 && state.affection >= 100 && state.kissTimer <= 0) {
      state.kissReady = true;
      triggerLolaKiss();
    }
    evaluatePose();
  }

  function triggerLolaKiss() {
    state.kissTimer = 4.6;
    state.kissReady = false;
    state.manualBelly = false;
    save.kisses += 1;
    persistSave();

    setPose('kiss');
    audio.playAffectionChime(true);

    // Pulse kiss badge
    bondBadge.classList.remove('pulse');
    void bondBadge.offsetWidth;
    bondBadge.classList.add('pulse');

    // Shower hearts, sparkles & sweet kiss stamp!
    spawnWhisper('Lola gives you a big kiss! ♥', 0.5, 0.20, 'rose');
    spawnKissStamp(stageW * 0.51, stageH * 0.58);

    for (let i = 0; i < 22; i++) {
      setTimeout(() => {
        const rx = (0.28 + Math.random() * 0.44) * stageW;
        const ry = (0.30 + Math.random() * 0.45) * stageH;
        spawnHeart(rx, ry, 16 + Math.random() * 10);
        if (i % 2 === 0) spawnSparkle(rx, ry, true);
      }, i * 55);
    }

    updateUI();
  }

  // --- Treat Toss Action ---
  function tossTreat() {
    if (state.treatCooldown > 0) return;
    audio.ensureContext();
    state.treatCooldown = 2.2;
    actionTreatBtn.classList.add('cooldown');
    dismissIntro();

    const targetN = state.pose === 'belly'
      ? { x: 0.70, y: 0.71 }
      : state.pose === 'kiss'
        ? { x: 0.51, y: 0.68 }
        : { x: 0.64, y: 0.56 };

    state.treatsInFlight.push({
      startX: stageW * 0.5,
      startY: stageH * 0.96,
      targetX: stageW * targetN.x,
      targetY: stageH * targetN.y,
      t: 0,
      duration: 0.52,
      rot: 0
    });
  }

  function onTreatCaught(x, y) {
    save.treats += 1;
    persistSave();
    audio.playTreatCrunch();
    state.lastPetTime = performance.now();

    for (let i = 0; i < 12; i++) spawnCrumb(x, y);
    for (let i = 0; i < 6; i++) spawnHeart(x + (Math.random() - 0.5) * 40, y - 10, 15);
    spawnWhisper('*crunch crunch!* YUM! 🦴', x / stageW, Math.max(0.24, y / stageH - 0.12), 'gold');

    addAffection(16);
    // Gentle happy wiggle
    state.targetLeanY = -6;
    setTimeout(() => { state.targetLeanY = 0; }, 220);
    updateUI();
  }

  // --- Nose Boop ---
  function doNoseBoop(nx, ny) {
    save.boops += 1;
    persistSave();
    audio.playBoop();
    recordSpotDiscovery({ id: 'nose' });
    state.lastPetTime = performance.now();

    const x = nx * stageW;
    const y = ny * stageH;
    for (let i = 0; i < 7; i++) spawnSparkle(x, y, false);
    spawnHeart(x, y - 10, 16, '#e86578');

    const lines = ['*boop!* 🐽', 'boop the snoot!', '*happy sniff*', 'hehe! ♥'];
    spawnWhisper(lines[Math.floor(Math.random() * lines.length)], nx, ny - 0.08, 'rose');

    // Cute tiny spring recoil
    state.targetLeanY = -5;
    state.targetLeanRot = -0.8;
    setTimeout(() => {
      state.targetLeanY = 0;
      state.targetLeanRot = 0;
    }, 180);

    addAffection(7);
    updateUI();
  }

  function dismissIntro() {
    if (!state.hasPetted) {
      state.hasPetted = true;
      introHint.classList.add('dismissed');
    }
  }

  // --- UI Synchronization ---
  function updateUI() {
    const pct = Math.round(state.affection);
    meterFill.style.width = `${state.affection.toFixed(1)}%`;
    meterRole.setAttribute('aria-valuenow', String(pct));
    kissCountEl.textContent = String(save.kisses);
    bondLevelText.textContent = `Bond Lv. ${getBondLevel()}`;

    // Mood pill label & color
    moodPill.className = 'mood-pill';
    if (state.pose === 'kiss') {
      moodPill.textContent = 'Best Friends ♥';
      moodPill.classList.add('belly');
    } else if (state.pose === 'belly') {
      moodPill.textContent = 'Belly Rubs!';
      moodPill.classList.add('belly');
    } else if (state.pose === 'bliss') {
      moodPill.textContent = 'Pure Bliss';
      moodPill.classList.add('bliss');
    } else if (state.pose === 'happy') {
      moodPill.textContent = 'Wagging & Happy';
      moodPill.classList.add('happy');
    } else {
      moodPill.textContent = 'Cozy & Calm';
    }

    // Belly rub dock button
    if (save.bellyUnlocked || state.affection >= 76) {
      actionBellyBtn.classList.remove('locked');
      actionBellyBtn.title = state.pose === 'belly'
        ? 'Let Lola rest upright (R)'
        : 'Ask Lola to roll over for belly rubs (R)';
      actionBellyBtn.classList.toggle('active', state.pose === 'belly');
    }

    // Kiss button appears when affection is high (>= 92%) and not currently in kiss
    const showKissBtn = state.affection >= 92 && state.kissTimer <= 0;
    actionKissBtn.classList.toggle('hidden', !showKissBtn);

    // Warmth sunbeam intensity
    const warmth = 0.22 + (state.affection / 100) * 0.65;
    warmthOverlay.style.opacity = warmth.toFixed(2);
  }

  function renderJournalModal() {
    const strokeTotal = Math.floor(save.strokes);
    statStrokes.textContent = String(strokeTotal);
    statKisses.textContent = String(save.kisses);
    statTreats.textContent = String(save.treats);
    statBoops.textContent = String(save.boops);

    lblStrokes.textContent = strokeTotal === 1 ? 'Gentle Stroke' : 'Gentle Strokes';
    lblKisses.textContent = save.kisses === 1 ? 'Lola Kiss' : 'Lola Kisses';
    lblTreats.textContent = save.treats === 1 ? 'Treat Shared' : 'Treats Shared';
    lblBoops.textContent = save.boops === 1 ? 'Nose Boop' : 'Nose Boops';

    spotsCount.textContent = String(save.discovered.length);

    spotsList.innerHTML = '';
    for (const spot of DISCOVERABLE_SPOTS) {
      const found = save.discovered.includes(spot.id);
      const li = document.createElement('li');
      li.className = `spot-chip ${found ? 'found' : ''}`;
      li.innerHTML = `<span>${found ? spot.icon : '❔'}</span><span>${found ? spot.label : 'Undiscovered spot'}</span>`;
      spotsList.appendChild(li);
    }
  }

  // --- Pointer Handling (Mouse + Touch unified) ---
  function updatePointerCoords(e) {
    const rect = stage.getBoundingClientRect();
    state.px = e.clientX - rect.left;
    state.py = e.clientY - rect.top;
    state.nx = state.px / rect.width;
    state.ny = state.py / rect.height;

    if (e.pointerType !== 'touch') {
      petCursor.style.transform = `translate3d(${state.px}px, ${state.py}px, 0)`;
    }
  }

  function isHudTarget(target) {
    return Boolean(target.closest('.hud-top-left, .hud-top-right, .action-dock, .modal-backdrop'));
  }

  stage.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'touch') {
      state.pointerInside = true;
      petCursor.classList.remove('hidden');
      updatePointerCoords(e);
    }
  });

  stage.addEventListener('pointerleave', () => {
    state.pointerInside = false;
    state.pointerDown = false;
    petCursor.classList.add('hidden');
    petCursor.classList.remove('pressing', 'over-lola');
    audio.updateStroke(0, state.tool, false);
    state.targetLeanX = 0;
    state.targetLeanY = 0;
    state.targetLeanRot = 0;
  });

  stage.addEventListener('pointerdown', (e) => {
    if (isHudTarget(e.target)) return;
    audio.ensureContext();
    dismissIntro();

    stage.setPointerCapture(e.pointerId);
    updatePointerCoords(e);
    state.pointerDown = true;
    state.lastPx = state.px;
    state.lastPy = state.py;
    state.downPx = state.px;
    state.downPy = state.py;
    state.downAt = performance.now();
    state.movedDist = 0;

    if (e.pointerType !== 'touch') {
      petCursor.classList.add('pressing');
    }

    const z = detectZone(state.nx, state.ny);
    state.activeZone = z;
    if (z) {
      zoneReadout.textContent = z.label;
      recordSpotDiscovery(z);
    }
  });

  stage.addEventListener('pointermove', (e) => {
    const overHud = isHudTarget(e.target);
    updatePointerCoords(e);

    if (e.pointerType !== 'touch') {
      petCursor.classList.toggle('hidden', overHud && !state.pointerDown);
    }

    const zone = detectZone(state.nx, state.ny);
    state.activeZone = zone;
    petCursor.classList.toggle('over-lola', Boolean(zone) && !overHud);

    if (!state.pointerDown) {
      if (zone && !overHud) {
        zoneReadout.textContent = `Hover: ${zone.label}`;
      } else if (performance.now() - state.lastPetTime > 2000) {
        zoneReadout.textContent = state.pose === 'belly'
          ? 'Rub her fluffy belly!'
          : 'Stroke Lola gently…';
      }
      return;
    }

    const dx = state.px - state.lastPx;
    const dy = state.py - state.lastPy;
    const dist = Math.hypot(dx, dy);
    state.lastPx = state.px;
    state.lastPy = state.py;
    state.movedDist += dist;

    if (dist < 1.2) return;

    const now = performance.now();
    state.speed = dist * 60; // approx px/sec

    if (zone) {
      state.lastPetTime = now;
      zoneReadout.textContent = zone.label;
      recordSpotDiscovery(zone);

      // Gentle stroke quality curve: calm rhythmic stroking feels best!
      let quality = 1.0;
      if (state.speed > 1350) {
        quality = 0.35;
        if (now - state.lastGentleHintAt > 2600) {
          state.lastGentleHintAt = now;
          spawnWhisper('slow, gentle strokes…', state.nx, state.ny - 0.08);
        }
      } else if (state.speed >= 70 && state.speed <= 680) {
        quality = 1.35; // Ideal soothing stroke rhythm!
      }

      const toolMult = state.tool === 'brush' ? 1.18 : 1.0;
      const gain = (dist / stageW) * 26 * zone.multiplier * quality * toolMult;
      addAffection(gain);

      // Track bliss focus on ears/chin
      if (zone.blissBias) {
        state.blissFocusTime = Math.min(3, state.blissFocusTime + dist / 240);
      }

      // Count strokes for journal
      state.strokeAccum += dist;
      if (state.strokeAccum > stageW * 0.14) {
        state.strokeAccum = 0;
        save.strokes += 1;
        if (save.strokes % 5 === 0) persistSave();
      }

      // Lean subtly into the petting hand!
      state.targetLeanX = Math.max(-7, Math.min(7, (state.nx - 0.54) * 14));
      state.targetLeanY = Math.max(-6, Math.min(6, (state.ny - 0.58) * 11));
      state.targetLeanRot = Math.max(-0.7, Math.min(0.7, (state.nx - 0.54) * 1.1));

      // Add warm glowing ribbon point
      state.trail.push({
        x: state.px,
        y: state.py,
        life: 1,
        width: state.tool === 'brush' ? 15 : 11,
        gold: state.tool === 'brush' || zone.id === 'ears' || zone.id === 'belly'
      });

      // Spawn affectionate hearts & sparkles
      if (now - state.lastHeartAt > (zone.id === 'belly' ? 120 : 175)) {
        state.lastHeartAt = now;
        spawnHeart(state.px + (Math.random() - 0.5) * 20, state.py - 8, zone.id === 'belly' ? 17 : 13);
        if (state.tool === 'brush' || Math.random() < 0.65) {
          spawnSparkle(state.px + (Math.random() - 0.5) * 26, state.py + (Math.random() - 0.5) * 18, true);
        }
      }

      // Audio reactions
      audio.updateStroke(state.speed, state.tool, true);
      if (zone.id === 'ears' || zone.id === 'chin' || state.pose === 'bliss') {
        if (Math.random() < 0.025) audio.playHappySigh();
      }
      if ((zone.id === 'tail' || zone.id === 'back' || state.pose === 'happy' || state.pose === 'belly') && Math.random() < 0.055) {
        audio.playTailThump(state.affection / 100);
        spawnTailThumpRipple();
      }

      // Soft floating whisper reaction
      if (now - state.lastWhisperAt > 2100 && zone.whispers && zone.whispers.length) {
        state.lastWhisperAt = now;
        const msg = zone.whispers[Math.floor(Math.random() * zone.whispers.length)];
        const style = (zone.id === 'belly' || zone.id === 'ears') ? 'rose' : 'gold';
        spawnWhisper(msg, state.nx, Math.max(0.22, state.ny - 0.1), style);
      }

      updateUI();
    } else {
      audio.updateStroke(0, state.tool, false);
      state.targetLeanX = 0;
      state.targetLeanY = 0;
      state.targetLeanRot = 0;
    }
  });

  function onPointerRelease(e) {
    if (!state.pointerDown) return;
    state.pointerDown = false;
    petCursor.classList.remove('pressing');
    audio.updateStroke(0, state.tool, false);
    state.targetLeanX = 0;
    state.targetLeanY = 0;
    state.targetLeanRot = 0;

    // Detect quick tap for Nose Boop or gentle Pat!
    const elapsed = performance.now() - state.downAt;
    if (elapsed < 280 && state.movedDist < 16) {
      const z = detectZone(state.nx, state.ny);
      if (z && z.id === 'nose') {
        doNoseBoop(state.nx, state.ny);
      } else if (z) {
        // Gentle affectionate pat
        audio.playTailThump(0.6);
        spawnHeart(state.px, state.py - 8, 14);
        spawnSparkle(state.px, state.py, true);
        addAffection(2.5);
        state.lastPetTime = performance.now();
        updateUI();
      }
    }
    persistSave();
  }

  stage.addEventListener('pointerup', onPointerRelease);
  stage.addEventListener('pointercancel', onPointerRelease);

  // --- Controls & Dock Buttons ---
  function setTool(tool) {
    state.tool = tool;
    toolHandBtn.classList.toggle('active', tool === 'hand');
    toolBrushBtn.classList.toggle('active', tool === 'brush');
    if (tool === 'brush') {
      cursorIcon.innerHTML = BRUSH_CURSOR_SVG;
    } else {
      cursorIcon.textContent = '🤚';
    }
  }

  toolHandBtn.addEventListener('click', () => {
    audio.ensureContext();
    setTool('hand');
  });

  toolBrushBtn.addEventListener('click', () => {
    audio.ensureContext();
    setTool('brush');
    spawnWhisper('ooh, brushing time! ✨', 0.56, 0.34, 'gold');
  });

  actionTreatBtn.addEventListener('click', tossTreat);

  actionBellyBtn.addEventListener('click', () => {
    if (actionBellyBtn.classList.contains('locked')) {
      showToast('Keep stroking Lola gently to unlock Belly Rubs ♥');
      return;
    }
    audio.ensureContext();
    dismissIntro();
    if (state.pose === 'belly') {
      state.manualBelly = false;
      state.affection = Math.min(state.affection, 70);
      evaluatePose();
      spawnWhisper('*happy stretch*', 0.56, 0.38);
    } else {
      state.manualBelly = true;
      evaluatePose();
      spawnWhisper('belly rubs please!! ♥', 0.50, 0.42, 'rose');
    }
    updateUI();
  });

  actionKissBtn.addEventListener('click', () => {
    audio.ensureContext();
    triggerLolaKiss();
  });

  btnSound.addEventListener('click', () => {
    const next = !audio.enabled;
    audio.setEnabled(next);
    soundIcon.textContent = next ? '🔊' : '🔇';
    if (next) audio.playWarmNote(587.33, 0, 0.07);
  });

  function openModal() {
    renderJournalModal();
    modal.classList.remove('hidden');
  }

  function closeModal() {
    modal.classList.add('hidden');
  }

  polaroidBtn.addEventListener('click', openModal);
  btnSpots.addEventListener('click', openModal);
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Keyboard shortcuts
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
    if (!modal.classList.contains('hidden')) return;
    if (e.key === '1') setTool('hand');
    if (e.key === '2' || e.key.toLowerCase() === 'b') setTool(state.tool === 'hand' ? 'brush' : 'hand');
    if (e.key.toLowerCase() === 't' || e.key === ' ') { e.preventDefault(); tossTreat(); }
    if (e.key.toLowerCase() === 'm') btnSound.click();
    if (e.key.toLowerCase() === 'r') actionBellyBtn.click();
    if (e.key.toLowerCase() === 'k' && !actionKissBtn.classList.contains('hidden')) triggerLolaKiss();
  });

  // --- Drawing Helpers ---
  function drawHeart(x, y, size, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    const s = size * 0.5;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(-s, -s * 0.35, -s * 1.15, s * 0.85, 0, s * 1.35);
    ctx.bezierCurveTo(s * 1.15, s * 0.85, s, -s * 0.35, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawSparkle(x, y, size, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const ox = Math.cos(angle) * size;
      const oy = Math.sin(angle) * size;
      const ix = Math.cos(angle + Math.PI / 4) * size * 0.28;
      const iy = Math.sin(angle + Math.PI / 4) * size * 0.28;
      if (i === 0) ctx.moveTo(ox, oy);
      else ctx.lineTo(ox, oy);
      ctx.lineTo(ix, iy);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBiscuit(x, y, rot, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    ctx.fillStyle = '#dfa053';
    ctx.strokeStyle = '#995e22';
    ctx.lineWidth = 2;

    // Cute bone shape
    ctx.beginPath();
    ctx.roundRect(-14, -5, 28, 10, 4);
    ctx.fill();
    ctx.stroke();

    const knobs = [[-14, -5], [-14, 5], [14, -5], [14, 5]];
    knobs.forEach(([kx, ky]) => {
      ctx.beginPath();
      ctx.arc(kx, ky, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  }

  // --- Main 60fps Animation Loop ---
  let lastFrame = performance.now();

  function tick(now) {
    const dt = Math.min(0.05, (now - lastFrame) / 1000);
    lastFrame = now;

    // Update timers
    if (state.treatCooldown > 0) {
      state.treatCooldown = Math.max(0, state.treatCooldown - dt);
      if (state.treatCooldown === 0) actionTreatBtn.classList.remove('cooldown');
    }

    if (state.kissTimer > 0) {
      state.kissTimer = Math.max(0, state.kissTimer - dt);
      if (state.kissTimer === 0) {
        // After a joyful kiss, gently settle to warm happy bliss so you can keep petting!
        state.affection = 55;
        evaluatePose();
        updateUI();
      }
    }

    // Gentle idle relaxation if untouched for >22 seconds (slow & cozy so players never feel rushed)
    const idleSec = (now - state.lastPetTime) / 1000;
    if (!state.pointerDown && state.kissTimer <= 0 && idleSec > 22 && state.affection > 0) {
      state.affection = Math.max(0, state.affection - dt * 1.8);
      if (state.affection < 48) state.manualBelly = false;
      evaluatePose();
      updateUI();
    }

    if (!state.pointerDown) {
      state.blissFocusTime = Math.max(0, state.blissFocusTime - dt * 0.45);
      audio.updateStroke(0, state.tool, false);
    }

    // Smooth spring physics for leaning Lola gently toward your petting hand
    const lerp = 1 - Math.exp(-dt * 8);
    state.leanX += (state.targetLeanX - state.leanX) * lerp;
    state.leanY += (state.targetLeanY - state.leanY) * lerp;
    state.leanRot += (state.targetLeanRot - state.leanRot) * lerp;
    rig.style.transform = `translate3d(${state.leanX.toFixed(2)}px, ${state.leanY.toFixed(2)}px, 0) rotate(${state.leanRot.toFixed(3)}deg)`;

    // --- Render FX Canvas ---
    ctx.clearRect(0, 0, stageW, stageH);

    // 1. Ambient sunlit dust motes
    const moteBoost = 0.7 + (state.affection / 100) * 0.9;
    for (const m of state.ambientMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.phase += dt * 1.4;
      if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
      if (m.x < -0.05) m.x = 1.05;
      if (m.x > 1.05) m.x = -0.05;

      const a = m.alpha * moteBoost * (0.65 + 0.35 * Math.sin(m.phase));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 232, 174, ${a.toFixed(3)})`;
      ctx.arc(m.x * stageW, m.y * stageH, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Warm glow under petting hand when stroking Lola
    if (state.pointerDown && state.activeZone) {
      const grad = ctx.createRadialGradient(state.px, state.py, 4, state.px, state.py, 68);
      grad.addColorStop(0, 'rgba(255, 224, 152, 0.36)');
      grad.addColorStop(0.55, 'rgba(244, 150, 146, 0.14)');
      grad.addColorStop(1, 'rgba(255, 210, 140, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(state.px, state.py, 68, 0, Math.PI * 2);
      ctx.fill();
    }

    // 3. Tactile stroke ribbon trail
    for (let i = state.trail.length - 1; i >= 0; i--) {
      const pt = state.trail[i];
      pt.life -= dt * 2.6;
      if (pt.life <= 0) state.trail.splice(i, 1);
    }
    if (state.trail.length > 1) {
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      for (let i = 1; i < state.trail.length; i++) {
        const p0 = state.trail[i - 1];
        const p1 = state.trail[i];
        const dist = Math.hypot(p1.x - p0.x, p1.y - p0.y);
        if (dist > 95) continue;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.lineWidth = p1.width * p1.life;
        ctx.strokeStyle = p1.gold
          ? `rgba(255, 224, 138, ${(p1.life * 0.45).toFixed(3)})`
          : `rgba(255, 198, 204, ${(p1.life * 0.42).toFixed(3)})`;
        ctx.stroke();
      }
    }

    // 4. Tail thump ripples
    for (let i = state.thumpRipples.length - 1; i >= 0; i--) {
      const r = state.thumpRipples[i];
      r.life -= dt * 2.1;
      r.r += (r.maxR - r.r) * dt * 6;
      if (r.life <= 0) {
        state.thumpRipples.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.strokeStyle = `rgba(255, 232, 178, ${(r.life * 0.55).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, Math.PI * 0.8, Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Treats in flight (parabolic toss to Lola!)
    for (let i = state.treatsInFlight.length - 1; i >= 0; i--) {
      const tr = state.treatsInFlight[i];
      tr.t += dt / tr.duration;
      tr.rot += dt * 11;
      if (tr.t >= 1) {
        onTreatCaught(tr.targetX, tr.targetY);
        state.treatsInFlight.splice(i, 1);
        continue;
      }
      const p = tr.t;
      const x = tr.startX + (tr.targetX - tr.startX) * p;
      const arcHeight = stageH * 0.24;
      const y = tr.startY + (tr.targetY - tr.startY) * p - Math.sin(p * Math.PI) * arcHeight;
      const scale = 1.2 - p * 0.35;
      drawBiscuit(x, y, tr.rot, scale);
    }

    // 6. Particles (hearts, sparkles, crumbs)
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= p.decay * dt;
      if (p.life <= 0) {
        state.particles.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.type === 'crumb') {
        p.vy += 320 * dt;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      } else if (p.type === 'heart') {
        p.x += Math.sin(now * 0.005 + i) * 14 * dt;
        p.rot += p.vrot * dt;
        drawHeart(p.x, p.y, p.size, p.rot, p.color, Math.min(1, p.life * 1.25));
      } else if (p.type === 'sparkle') {
        p.rot += p.vrot * dt;
        drawSparkle(p.x, p.y, p.size * p.life, p.rot, p.color, Math.min(1, p.life * 1.3));
      }
    }

    // 7. Kiss Stamps (drawn on top of particles so "Mwah!" is always crisp and clear)
    for (let i = state.kissStamps.length - 1; i >= 0; i--) {
      const k = state.kissStamps[i];
      k.scale += (k.targetScale - k.scale) * dt * 9;
      k.life -= dt * 0.36;
      if (k.life <= 0) {
        state.kissStamps.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(k.x, k.y);
      ctx.rotate(k.rot);
      ctx.scale(k.scale, k.scale);
      ctx.globalAlpha = Math.min(1, k.life * 1.45) * 0.94;
      drawHeart(0, -14, 66, 0, '#e35d73', 0.96);
      ctx.fillStyle = '#fffaf4';
      ctx.font = '700 18px Fraunces, Georgia, serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Mwah!', 0, 8);
      ctx.restore();
    }

    requestAnimationFrame(tick);
  }

  // Initial UI sync & start loop
  updateUI();
  requestAnimationFrame(tick);
})();
