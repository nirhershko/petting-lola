(() => {
  'use strict';

  const HEARTS_FOR_PUPPIES = 250;

  // Crisp inline SVG icons (avoids missing-glyph tofu boxes for newer Unicode emojis on Windows)
  const COIN_SVG = `<span class="inline-svg" aria-hidden="true"><svg viewBox="0 0 24 24" width="14" height="14" fill="none"><circle cx="12" cy="12" r="10" fill="#f6c34d" stroke="#b47412" stroke-width="2"/><circle cx="12" cy="12" r="7.2" fill="#ffe28a"/><ellipse cx="12" cy="14" rx="2.9" ry="2.3" fill="#a8650a"/><circle cx="9.1" cy="10.4" r="1.25" fill="#a8650a"/><circle cx="11" cy="9" r="1.25" fill="#a8650a"/><circle cx="13" cy="9" r="1.25" fill="#a8650a"/><circle cx="14.9" cy="10.4" r="1.25" fill="#a8650a"/></svg></span>`;
  const ROPE_SVG = `<span class="inline-svg" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none"><path d="M5 14C8.5 9.5 15.5 9.5 19 14" stroke="#1f5358" stroke-width="4.2" stroke-linecap="round"/><path d="M6 13.5C9 10 15 10 18 13.5" stroke="#f6ebd5" stroke-width="2" stroke-dasharray="3 3" stroke-linecap="round"/><circle cx="5" cy="14" r="3" fill="#e36576" stroke="#8e2d3c" stroke-width="1.3"/><circle cx="19" cy="14" r="3" fill="#e36576" stroke="#8e2d3c" stroke-width="1.3"/></svg></span>`;

  // --- Toy Shop Catalog ---
  const TOY_CATALOG = [
    {
      id: 'ball',
      name: 'Tennis Ball',
      shortName: 'Ball',
      emoji: '🎾',
      iconHtml: '🎾',
      price: 25,
      perkHtml: `+3 ♥ &amp; +4 ${COIN_SVG} per toss`,
      desc: 'Bouncy fetch fun across the sunlit café floor!',
      type: 'active',
      cooldown: 4.0,
      affectionGain: 12,
      heartReward: 3,
      coinReward: 4
    },
    {
      id: 'duck',
      name: 'Squeaky Duck',
      shortName: 'Duck',
      emoji: '🦆',
      iconHtml: '🦆',
      price: 65,
      perkHtml: `+5 ♥ &amp; +6 ${COIN_SVG} per squeak`,
      desc: 'Squeak-squeak! Lola and the pups adore this plush duck.',
      type: 'active',
      cooldown: 5.0,
      affectionGain: 16,
      heartReward: 5,
      coinReward: 6
    },
    {
      id: 'rope',
      name: 'Cozy Rope Tug',
      shortName: 'Rope',
      emoji: '🐾',
      iconHtml: ROPE_SVG,
      price: 120,
      perkHtml: `+8 ♥ &amp; +8 ${COIN_SVG} per tug`,
      desc: 'Playful braided rope tug-of-war bursts of pure joy!',
      type: 'active',
      cooldown: 6.0,
      affectionGain: 20,
      heartReward: 8,
      coinReward: 8
    },
    {
      id: 'cushion',
      name: 'Royal Cushion',
      shortName: 'Cushion',
      emoji: '👑',
      iconHtml: '👑',
      price: 200,
      perkHtml: '2× Hearts forever!',
      desc: 'Golden café luxury that doubles all Hearts earned everywhere.',
      type: 'passive'
    }
  ];

  // --- Anatomical Petting Zones (normalized 0..1 on the 16:9 stage) ---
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

  // Calibrated directly onto lola-puppies.jpg & lola-puppies-happy.jpg!
  const ZONES_PUPPIES = [
    {
      id: 'pup_milo',
      isPuppy: true,
      puppyPitch: 0.92,
      name: 'Milo the Puppy',
      label: 'Petting Milo 🐾',
      cx: 0.21, cy: 0.74, rx: 0.09, ry: 0.12,
      multiplier: 1.35,
      whispers: ['Milo curls up closer ♥', '*sleepy puppy sigh*', 'tiny ear rubs for Milo!', '*soft yip!*']
    },
    {
      id: 'pup_sunny',
      isPuppy: true,
      puppyPitch: 1.08,
      name: 'Sunny the Puppy',
      label: 'Petting Sunny 🐾',
      cx: 0.50, cy: 0.74, rx: 0.08, ry: 0.135,
      multiplier: 1.4,
      whispers: ['Sunny gives a happy yip!', '*tiny tail wag*', 'Sunny loves chin rubs ♥', 'sweet baby Sunny!']
    },
    {
      id: 'pup_pip',
      isPuppy: true,
      puppyPitch: 1.24,
      name: 'Pip the Puppy',
      label: 'Petting Pip 🐾',
      cx: 0.80, cy: 0.70, rx: 0.10, ry: 0.135,
      multiplier: 1.45,
      whispers: ['Pip bounces with joy!', '*yip yip!*', 'big perked puppy ears ♥', 'Pip wags his tiny tail!']
    },
    ...ZONES_LYING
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
  const ambientBg = document.getElementById('ambient-bg');
  const rig = document.getElementById('lola-rig');
  const warmthOverlay = document.getElementById('warmth-overlay');
  const canvas = document.getElementById('fx-canvas');
  const ctx = canvas.getContext('2d');
  const whisperLayer = document.getElementById('whisper-layer');
  const petCursor = document.getElementById('pet-cursor');
  const cursorIcon = document.getElementById('cursor-icon');
  const introHint = document.getElementById('intro-hint');

  const layers = {
    idle:          document.getElementById('img-idle'),
    happy:         document.getElementById('img-happy'),
    bliss:         document.getElementById('img-bliss'),
    belly:         document.getElementById('img-belly'),
    kiss:          document.getElementById('img-kiss'),
    puppies:       document.getElementById('img-puppies'),
    puppiesHappy:  document.getElementById('img-puppies-happy')
  };

  const moodPill = document.getElementById('mood-pill');
  const crownBadge = document.getElementById('crown-badge');
  const meterFill = document.getElementById('meter-fill');
  const meterRole = document.getElementById('meter-role');
  const zoneReadout = document.getElementById('zone-readout');
  const familyGoalText = document.getElementById('family-goal-text');
  const heartCountEl = document.getElementById('heart-count');
  const coinCountEl = document.getElementById('coin-count');
  const heartBadge = document.getElementById('heart-badge');
  const coinBadge = document.getElementById('coin-badge');
  const discoveryToast = document.getElementById('discovery-toast');

  const btnSound = document.getElementById('btn-sound');
  const soundIcon = document.getElementById('sound-icon');
  const btnSpots = document.getElementById('btn-spots');
  const btnFamilyToggle = document.getElementById('btn-family-toggle');
  const btnFullscreen = document.getElementById('btn-fullscreen');
  const polaroidBtn = document.getElementById('polaroid-btn');

  const toyTray = document.getElementById('toy-tray');
  const toolHandBtn = document.getElementById('tool-hand');
  const toolBrushBtn = document.getElementById('tool-brush');
  const actionTreatBtn = document.getElementById('action-treat');
  const actionShopBtn = document.getElementById('action-shop');
  const shopNotifyDot = document.getElementById('shop-notify-dot');
  const actionBellyBtn = document.getElementById('action-belly');
  const actionKissBtn = document.getElementById('action-kiss');

  // Shop Modal
  const shopModal = document.getElementById('shop-modal');
  const shopClose = document.getElementById('shop-close');
  const shopCoinBalance = document.getElementById('shop-coin-balance');
  const shopGrid = document.getElementById('shop-grid');

  // Puppies Celebration Modal
  const puppiesModal = document.getElementById('puppies-modal');
  const puppiesMeetBtn = document.getElementById('puppies-meet-btn');

  // Bond Journal Modal
  const modal = document.getElementById('polaroid-modal');
  const modalClose = document.getElementById('modal-close');
  const statHearts = document.getElementById('stat-hearts');
  const statCoins = document.getElementById('stat-coins');
  const statStrokes = document.getElementById('stat-strokes');
  const statKisses = document.getElementById('stat-kisses');
  const statTreats = document.getElementById('stat-treats');
  const statToys = document.getElementById('stat-toys');
  const lblHearts = document.getElementById('lbl-hearts');
  const lblCoins = document.getElementById('lbl-coins');
  const lblStrokes = document.getElementById('lbl-strokes');
  const lblKisses = document.getElementById('lbl-kisses');
  const lblTreats = document.getElementById('lbl-treats');
  const familyJournalBanner = document.getElementById('family-journal-banner');
  const spotsCount = document.getElementById('spots-count');
  const spotsList = document.getElementById('spots-list');
  const btnResetSave = document.getElementById('btn-reset-save');

  const BRUSH_CURSOR_SVG = `<svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 17c-1.5 1.5-1.5 3.5 0 4s3.5 0 5-1.5l3-3-5-5-3 3c-1.5 1.5 0 2.5 0 2.5z" fill="#d99752" stroke="#5b3614" stroke-width="1.6"/><ellipse cx="15.5" cy="8.5" rx="5.5" ry="4" transform="rotate(45 15.5 8.5)" fill="#f4ca82" stroke="#5b3614" stroke-width="1.6"/><path d="M13 7l4 4M15 5.5l3.5 3.5M11.5 9l3.5 3.5" stroke="#5b3614" stroke-width="1.4"/></svg>`;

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
          coins: Number(parsed.coins) || 0,
          hearts: Number(parsed.hearts) || 0,
          ownedToys: Array.isArray(parsed.ownedToys) ? parsed.ownedToys : [],
          hasPuppies: Boolean(parsed.hasPuppies),
          familyMode: parsed.familyMode !== undefined ? Boolean(parsed.familyMode) : Boolean(parsed.hasPuppies),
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
      coins: 0,
      hearts: 0,
      ownedToys: [],
      hasPuppies: false,
      familyMode: false,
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

  // --- Runtime State ---
  const state = {
    affection: 0,
    pose: save.hasPuppies && save.familyMode ? 'puppies' : 'idle',
    manualBelly: false,
    kissTimer: 0,
    treatCooldown: 0,
    toyCooldowns: { ball: 0, duck: 0, rope: 0 },
    tool: 'hand',
    hasPetted: false,

    // Pointer tracking
    pointerDown: false,
    pointerInside: false,
    px: 0, py: 0,
    nx: 0.5, ny: 0.5,
    lastPx: 0, lastPy: 0,
    downAt: 0,
    movedDist: 0,
    strokeAccum: 0,
    coinStrokeAccum: 0,
    heartStrokeAccum: 0,
    speed: 0,
    activeZone: null,
    lastPetTime: performance.now(),
    lastWhisperAt: 0,
    lastHeartAt: 0,
    lastGentleHintAt: 0,
    lastBoopRewardAt: 0,
    blissFocusTime: 0,

    // Spring lean-into-hand physics
    leanX: 0, leanY: 0,
    targetLeanX: 0, targetLeanY: 0,
    leanRot: 0, targetLeanRot: 0,

    // Interactive entities & VFX
    trail: [],
    particles: [],
    ambientMotes: [],
    treatsInFlight: [],
    floatingCoins: [],
    activeToys: [],
    kissStamps: [],
    thumpRipples: []
  };

  // --- Stage Sizing & Exact Art-Coordinate Mapping (Desktop + Full-Screen Mobile Portrait/Landscape) ---
  const IMG_ASPECT = 16 / 9;
  let stageW = 1280;
  let stageH = 720;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let artRect = { x: 0, y: 0, w: 1280, h: 720 };

  function getFocalFraming() {
    if (state.pose === 'puppies' || state.pose === 'puppiesHappy') {
      return { zoom: 1.18, focusX: 0.505, focusY: 0.54 };
    }
    if (state.pose === 'kiss') {
      return { zoom: 1.56, focusX: 0.51, focusY: 0.50 };
    }
    if (state.pose === 'belly') {
      return { zoom: 1.32, focusX: 0.51, focusY: 0.58 };
    }
    return { zoom: 1.38, focusX: 0.545, focusY: 0.55 };
  }

  function updateArtLayout() {
    const viewAspect = stageW / Math.max(1, stageH);

    // If stage is close to 16:9 (standard desktop or 16:9 landscape), fill cleanly with slight overscan for lean physics
    if (Math.abs(viewAspect - IMG_ASPECT) < 0.06) {
      const bleed = 0.016;
      artRect = {
        x: -stageW * bleed,
        y: -stageH * bleed,
        w: stageW * (1 + bleed * 2),
        h: stageH * (1 + bleed * 2)
      };
      stage.classList.remove('portrait-mode');
      rig.classList.remove('portrait-blend');
      ambientBg.classList.remove('visible');
    } else if (viewAspect >= 1.2) {
      // Wide landscape mobile / ultrawide fullscreen: full-bleed cover keeping Lola centered
      const { focusX, focusY } = getFocalFraming();
      let w, h;
      if (viewAspect > IMG_ASPECT) {
        w = stageW * 1.032;
        h = w / IMG_ASPECT;
      } else {
        h = stageH * 1.032;
        w = h * IMG_ASPECT;
      }
      const x = stageW * 0.5 - w * focusX;
      const y = stageH * 0.5 - h * focusY;
      // Clamp edges so we never expose blank background on cover
      const clampedX = Math.min(0, Math.max(stageW - w, x));
      const clampedY = Math.min(0, Math.max(stageH - h, y));
      artRect = { x: clampedX, y: clampedY, w, h };
      stage.classList.remove('portrait-mode');
      rig.classList.remove('portrait-blend');
      ambientBg.classList.remove('visible');
    } else {
      // Portrait / square mobile full-screen: generous zoom focused on Lola & puppies, feathered into sunlit café backdrop!
      const { zoom, focusX } = getFocalFraming();
      const w = stageW * zoom;
      const h = w / IMG_ASPECT;
      const rawX = stageW * 0.5 - w * focusX;
      const clampedX = Math.min(0, Math.max(stageW - w, rawX));
      const y = (stageH - h) * 0.49;
      artRect = { x: clampedX, y, w, h };
      stage.classList.add('portrait-mode');
      rig.classList.add('portrait-blend');
      ambientBg.classList.add('visible');
    }

    rig.style.left = `${artRect.x.toFixed(1)}px`;
    rig.style.top = `${artRect.y.toFixed(1)}px`;
    rig.style.width = `${artRect.w.toFixed(1)}px`;
    rig.style.height = `${artRect.h.toFixed(1)}px`;
  }

  // Convert screen pixel coordinates <-> normalized image coordinates (0..1)
  function screenToArt(px, py) {
    return {
      ix: (px - artRect.x) / Math.max(1, artRect.w),
      iy: (py - artRect.y) / Math.max(1, artRect.h)
    };
  }

  function artToScreen(ix, iy) {
    return {
      x: artRect.x + ix * artRect.w,
      y: artRect.y + iy * artRect.h
    };
  }

  function resizeCanvas() {
    const rect = stage.getBoundingClientRect();
    stageW = rect.width;
    stageH = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(stageW * dpr);
    canvas.height = Math.round(stageH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateArtLayout();
    renderToyTray();
  }
  window.addEventListener('resize', resizeCanvas);
  window.addEventListener('orientationchange', () => setTimeout(resizeCanvas, 120));
  document.addEventListener('fullscreenchange', () => setTimeout(resizeCanvas, 80));
  resizeCanvas();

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

  // --- Economy: Hearts & Paw Coins ---
  function hasToy(id) {
    return save.ownedToys.includes(id);
  }

  function pulseBadge(el) {
    el.classList.remove('pulse');
    void el.offsetWidth;
    el.classList.add('pulse');
  }

  function earnHearts(baseAmount, originNx = 0.55, originNy = 0.42) {
    const mult = hasToy('cushion') ? 2 : 1;
    const total = Math.max(1, Math.round(baseAmount * mult));
    const prev = save.hearts;
    save.hearts += total;
    persistSave();
    pulseBadge(heartBadge);

    if (prev < HEARTS_FOR_PUPPIES && save.hearts >= HEARTS_FOR_PUPPIES && !save.hasPuppies) {
      triggerPuppiesArrival();
    } else {
      if (!save.hasPuppies) {
        if (prev < 50 && save.hearts >= 50) {
          showToast('♥ 50 Hearts! Lola trusts you deeply!');
          audio.playAffectionChime(false);
        } else if (prev < 120 && save.hearts >= 120) {
          showToast('♥ 120 Hearts! Lola is glowing with happiness!');
          audio.playAffectionChime(false);
        } else if (prev < 200 && save.hearts >= 200) {
          showToast('♥ 200 Hearts! Something magical is almost here…');
          audio.playAffectionChime(false);
        }
      }
      if (total >= 3) {
        spawnWhisper(`+${total} ♥`, originNx, Math.max(0.18, originNy - 0.06), 'rose');
      }
    }
    updateUI();
  }

  function addCoinsDirectly(amount) {
    save.coins += amount;
    persistSave();
    pulseBadge(coinBadge);
    updateUI();
  }

  // Spawns a shiny golden Paw Coin that bounces gently on the café floor — click or hover-sweep to collect!
  function spawnFloatingCoin(x, y, value = 3) {
    if (state.floatingCoins.length > 18) {
      addCoinsDirectly(value);
      return;
    }
    state.floatingCoins.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 145,
      vy: -95 - Math.random() * 75,
      floorY: Math.min(stageH * 0.84, Math.max(stageH * 0.58, y + 35 + Math.random() * 45)),
      r: 16,
      value,
      age: 0,
      maxIdleAge: 5.2,
      collecting: false,
      spin: Math.random() * Math.PI * 2
    });
  }

  function collectCoin(coin) {
    if (coin.collecting) return;
    coin.collecting = true;
    audio.playCoinCollect();
    addCoinsDirectly(coin.value);
    for (let i = 0; i < 6; i++) spawnSparkle(coin.x, coin.y, true);
    const ap = screenToArt(coin.x, coin.y);
    spawnWhisper(`+${coin.value} ${COIN_SVG}`, ap.ix, Math.max(0.16, ap.iy - 0.05), 'gold', true);
  }

  function checkCoinPickupAt(px, py, radius = 32) {
    let picked = false;
    for (const c of state.floatingCoins) {
      if (c.collecting || c.age < 0.22) continue;
      if (Math.hypot(px - c.x, py - c.y) <= c.r + radius) {
        collectCoin(c);
        picked = true;
      }
    }
    return picked;
  }

  // --- 3 Puppies Milestone Celebration! ---
  function triggerPuppiesArrival() {
    save.hasPuppies = true;
    save.familyMode = true;
    state.manualBelly = false;
    state.kissTimer = 0;
    persistSave();

    setPose('puppiesHappy');
    audio.playFamilyFanfare();

    // Huge heart, star, and coin celebration burst!
    for (let i = 0; i < 34; i++) {
      setTimeout(() => {
        const rx = (0.14 + Math.random() * 0.72) * stageW;
        const ry = (0.25 + Math.random() * 0.52) * stageH;
        spawnHeart(rx, ry, 16 + Math.random() * 11);
        spawnSparkle(rx, ry, i % 2 === 0);
      }, i * 45);
    }

    showToast('🐶 250 ♥ reached! Lola welcomed 3 adorable puppies!');
    updateUI();

    // Open the heartfelt celebration modal after a brief beat so you see the burst
    setTimeout(() => {
      shopModal.classList.add('hidden');
      modal.classList.add('hidden');
      puppiesModal.classList.remove('hidden');
    }, 650);
  }

  // --- Zone Hit Detection ---
  function getActiveZones() {
    if (state.pose === 'kiss') return ZONES_KISS;
    if (state.pose === 'belly') return ZONES_BELLY;
    if (state.pose === 'puppies' || state.pose === 'puppiesHappy') return ZONES_PUPPIES;
    return ZONES_LYING;
  }

  function detectZone(nx, ny) {
    const zones = getActiveZones();
    for (const z of zones) {
      const dx = (nx - z.cx) / z.rx;
      const dy = (ny - z.cy) / z.ry;
      if (dx * dx + dy * dy <= 1) return z;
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
    }, 3400);
  }

  function recordSpotDiscovery(zone) {
    if (!zone || zone.isPuppy) return;
    if (!save.discovered.includes(zone.id)) {
      const spotMeta = DISCOVERABLE_SPOTS.find(s => s.id === zone.id);
      if (spotMeta) {
        save.discovered.push(zone.id);
        persistSave();
        showToast(`🐾 Found spot: ${spotMeta.label}! (+3 ♥, +6 coins)`);
        audio.playAffectionChime(false);
        addAffection(6);
        earnHearts(3, state.nx, state.ny);
        spawnFloatingCoin(state.px, state.py, 6);
      }
    }
  }

  function spawnWhisper(text, ix, iy, style = '', isHtml = false) {
    const el = document.createElement('div');
    el.className = `whisper ${style}`.trim();
    if (isHtml) el.innerHTML = text;
    else el.textContent = text;
    const pt = artToScreen(ix, iy);
    const clampedX = Math.max(stageW * 0.16, Math.min(stageW * 0.84, pt.x));
    const clampedY = Math.max(stageH * 0.18, Math.min(stageH * 0.80, pt.y));
    el.style.left = `${clampedX}px`;
    el.style.top = `${clampedY}px`;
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

  function spawnMusicNote(x, y) {
    state.particles.push({
      type: 'note',
      x, y,
      vx: (Math.random() - 0.5) * 45,
      vy: -42 - Math.random() * 32,
      size: 16,
      life: 1,
      decay: 0.75,
      color: '#f2b24b'
    });
  }

  function spawnTailThumpRipple() {
    const pt = artToScreen(
      state.pose === 'belly' ? 0.22 : (save.familyMode && save.hasPuppies ? 0.87 : 0.17),
      state.pose === 'belly' ? 0.80 : (save.familyMode && save.hasPuppies ? 0.69 : 0.72)
    );
    state.thumpRipples.push({ x: pt.x, y: pt.y, r: 8, maxR: 48, life: 1 });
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
  function setPose(nextPose) {
    if (state.pose === nextPose) return;
    state.pose = nextPose;
    for (const [key, img] of Object.entries(layers)) {
      img.classList.toggle('active', key === nextPose);
    }
    if (layers[nextPose]) {
      ambientBg.src = layers[nextPose].src;
    }
    updateArtLayout();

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

    // Family Mode with Lola's 3 Puppies!
    if (save.hasPuppies && save.familyMode) {
      if (state.affection >= 22 || state.pointerDown) {
        setPose('puppiesHappy');
      } else {
        setPose('puppies');
      }
      return;
    }

    if (state.affection >= 76) {
      setPose('belly');
      return;
    }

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

    if (prev < 100 && state.affection >= 100 && state.kissTimer <= 0) {
      triggerLolaKiss();
    }
    evaluatePose();
  }

  function triggerLolaKiss() {
    state.kissTimer = 4.4;
    state.manualBelly = false;
    save.kisses += 1;
    persistSave();

    setPose('kiss');
    audio.playAffectionChime(true);

    spawnWhisper('Lola gives you a big kiss! ♥', 0.5, 0.22, 'rose');
    const kissPt = artToScreen(0.51, 0.58);
    spawnKissStamp(kissPt.x, kissPt.y);

    // Reward Hearts + sparkling Paw Coin shower!
    earnHearts(8, 0.5, 0.28);
    for (let c = 0; c < 4; c++) {
      setTimeout(() => {
        const cp = artToScreen(0.36 + c * 0.09, 0.54);
        spawnFloatingCoin(cp.x, cp.y, 3);
      }, c * 95);
    }

    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        const hp = artToScreen(0.28 + Math.random() * 0.44, 0.30 + Math.random() * 0.45);
        spawnHeart(hp.x, hp.y, 16 + Math.random() * 10);
        if (i % 2 === 0) spawnSparkle(hp.x, hp.y, true);
      }, i * 55);
    }

    updateUI();
  }

  // --- Interactive Bought Toys! ---
  function playWithToy(toyId) {
    const toy = TOY_CATALOG.find(t => t.id === toyId);
    if (!toy || toy.type !== 'active' || !hasToy(toyId)) return;
    if (state.toyCooldowns[toyId] > 0) return;

    audio.ensureContext();
    dismissIntro();
    shopModal.classList.add('hidden');

    state.toyCooldowns[toyId] = toy.cooldown;
    state.lastPetTime = performance.now();

    if (toyId === 'ball') {
      audio.playBallBounce(1.0);
      state.activeToys.push({
        id: 'ball',
        t: 0,
        duration: 1.55,
        bouncesTriggered: 0,
        rewarded: false
      });
    } else if (toyId === 'duck') {
      audio.playSqueak(0);
      audio.playSqueak(0.32);
      audio.playSqueak(0.66);
      state.activeToys.push({
        id: 'duck',
        t: 0,
        duration: 1.5,
        rewarded: false
      });
    } else if (toyId === 'rope') {
      audio.playRopeTug();
      state.activeToys.push({
        id: 'rope',
        t: 0,
        duration: 1.6,
        rewarded: false
      });
    }

    renderToyTray();
  }

  function finishToyPlay(toyId, x, y) {
    const toy = TOY_CATALOG.find(t => t.id === toyId);
    if (!toy) return;

    const ap = screenToArt(x, y);
    const familyBonus = save.hasPuppies && save.familyMode;
    if (familyBonus) {
      audio.playPuppyYip(1.15);
      spawnWhisper('Lola & the pups LOVE it! ♥', ap.ix, Math.max(0.22, ap.iy - 0.14), 'teal');
    } else if (toyId === 'ball') {
      spawnWhisper('*catch!* Good ball! 🎾', ap.ix, Math.max(0.22, ap.iy - 0.13), 'gold');
    } else if (toyId === 'duck') {
      spawnWhisper('SQUEAK SQUEAK! 🦆', ap.ix, Math.max(0.22, ap.iy - 0.13), 'gold');
    } else if (toyId === 'rope') {
      spawnWhisper('*happy tug-of-war!* ♥', ap.ix, Math.max(0.22, ap.iy - 0.13), 'rose');
    }

    for (let i = 0; i < 8; i++) {
      spawnHeart(x + (Math.random() - 0.5) * 60, y - 10, 15);
      spawnSparkle(x + (Math.random() - 0.5) * 70, y, true);
    }

    spawnFloatingCoin(x - 18, y, Math.ceil(toy.coinReward / 2));
    spawnFloatingCoin(x + 18, y, Math.floor(toy.coinReward / 2));
    earnHearts(toy.heartReward + (familyBonus ? 1 : 0), ap.ix, ap.iy);
    addAffection(toy.affectionGain);
  }

  // --- Treat Toss Action ---
  function tossTreat() {
    if (state.treatCooldown > 0) return;
    audio.ensureContext();
    state.treatCooldown = 3.5;
    actionTreatBtn.classList.add('cooldown');
    dismissIntro();

    const targetN = state.pose === 'belly'
      ? { x: 0.70, y: 0.71 }
      : state.pose === 'kiss'
        ? { x: 0.51, y: 0.68 }
        : { x: 0.64, y: 0.56 };

    const targetPt = artToScreen(targetN.x, targetN.y);
    state.treatsInFlight.push({
      startX: stageW * 0.5,
      startY: stageH * 0.94,
      targetX: targetPt.x,
      targetY: targetPt.y,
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

    const artPt = screenToArt(x, y);
    const familySnack = save.hasPuppies && save.familyMode;
    if (familySnack) audio.playPuppyYip(1.05);
    spawnWhisper(familySnack ? '*crunch!* Treats for everyone! 🦴' : '*crunch crunch!* YUM! 🦴', artPt.ix, Math.max(0.22, artPt.iy - 0.12), 'gold');

    spawnFloatingCoin(x, y, 3);
    earnHearts(2, artPt.ix, artPt.iy);
    addAffection(12);

    state.targetLeanY = -6;
    setTimeout(() => { state.targetLeanY = 0; }, 220);
    updateUI();
  }

  // --- Nose Boop ---
  function doNoseBoop(ix, iy) {
    save.boops += 1;
    persistSave();
    audio.playBoop();
    recordSpotDiscovery({ id: 'nose' });
    const now = performance.now();
    state.lastPetTime = now;

    const pt = artToScreen(ix, iy);
    for (let i = 0; i < 7; i++) spawnSparkle(pt.x, pt.y, false);
    spawnHeart(pt.x, pt.y - 10, 16, '#e86578');

    // Gentle cooldown on boop rewards so rapid tapping stays playful without skipping progression
    if (now - state.lastBoopRewardAt >= 1500) {
      state.lastBoopRewardAt = now;
      spawnFloatingCoin(pt.x, pt.y, 2);
      earnHearts(1, ix, iy);
      addAffection(5);
    }

    const lines = ['*boop!* 🐽', 'boop the snoot!', '*happy sniff*', 'hehe! ♥'];
    spawnWhisper(lines[Math.floor(Math.random() * lines.length)], ix, iy - 0.08, 'rose');

    state.targetLeanY = -5;
    state.targetLeanRot = -0.8;
    setTimeout(() => {
      state.targetLeanY = 0;
      state.targetLeanRot = 0;
    }, 180);

    updateUI();
  }

  function dismissIntro() {
    if (!state.hasPetted) {
      state.hasPetted = true;
      introHint.classList.add('dismissed');
    }
  }

  // --- Shop & Toy Tray Rendering ---
  function canAffordAnyNewToy() {
    return TOY_CATALOG.some(t => !hasToy(t.id) && save.coins >= t.price);
  }

  function renderToyTray() {
    const ownedActive = TOY_CATALOG.filter(t => t.type === 'active' && hasToy(t.id));
    if (ownedActive.length === 0) {
      toyTray.classList.add('hidden');
      return;
    }

    toyTray.classList.remove('hidden');
    toyTray.innerHTML = '';
    const compact = stageW < 560;
    for (const toy of ownedActive) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `toy-pill-btn ${state.toyCooldowns[toy.id] > 0 ? 'cooldown' : ''}`;
      btn.innerHTML = `<span>${toy.iconHtml}</span><span>${compact ? toy.shortName : toy.name}</span>`;
      btn.title = `Play with ${toy.name}`;
      btn.addEventListener('click', () => playWithToy(toy.id));
      toyTray.appendChild(btn);
    }
  }

  function renderShopModal() {
    shopCoinBalance.textContent = String(save.coins);
    shopGrid.innerHTML = '';

    for (const toy of TOY_CATALOG) {
      const owned = hasToy(toy.id);
      const affordable = save.coins >= toy.price;
      const card = document.createElement('div');
      card.className = `shop-item ${owned ? 'owned' : ''}`;

      let btnHtml = '';
      if (owned && toy.type === 'active') {
        btnHtml = `<button class="shop-buy-btn play-now" type="button" data-play="${toy.id}">Play! ${toy.iconHtml}</button>`;
      } else if (owned && toy.type === 'passive') {
        btnHtml = `<button class="shop-buy-btn equipped" type="button" disabled>Equipped ✨</button>`;
      } else {
        btnHtml = `<button class="shop-buy-btn" type="button" data-buy="${toy.id}" ${affordable ? '' : 'disabled'}>Buy · ${toy.price} ${COIN_SVG}</button>`;
      }

      card.innerHTML = `
        <div class="shop-item-top">
          <div class="shop-item-icon">${toy.iconHtml}</div>
          <div>
            <div class="shop-item-name">${toy.name}</div>
            <div class="shop-item-desc">${toy.desc}</div>
          </div>
        </div>
        <div class="shop-item-footer">
          <span class="shop-item-perk">${toy.perkHtml}</span>
          ${btnHtml}
        </div>
      `;
      shopGrid.appendChild(card);
    }

    shopGrid.querySelectorAll('[data-buy]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-buy');
        buyToy(id);
      });
    });

    shopGrid.querySelectorAll('[data-play]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-play');
        playWithToy(id);
      });
    });
  }

  function buyToy(toyId) {
    const toy = TOY_CATALOG.find(t => t.id === toyId);
    if (!toy || hasToy(toyId) || save.coins < toy.price) return;

    audio.ensureContext();
    save.coins -= toy.price;
    save.ownedToys.push(toyId);
    persistSave();
    audio.playPurchase();

    showToast(`🛍️ Bought ${toy.emoji} ${toy.name}!`);
    renderShopModal();
    renderToyTray();
    updateUI();

    if (toy.type === 'passive') {
      spawnWhisper('2× Hearts unlocked! 👑', 0.56, 0.34, 'gold');
      for (let i = 0; i < 12; i++) spawnSparkle(stageW * (0.3 + Math.random() * 0.4), stageH * (0.3 + Math.random() * 0.4), true);
    }
  }

  // --- UI Synchronization ---
  function updateUI() {
    const pct = Math.round(state.affection);
    meterFill.style.width = `${state.affection.toFixed(1)}%`;
    meterRole.setAttribute('aria-valuenow', String(pct));

    coinCountEl.textContent = String(save.coins);
    heartCountEl.textContent = save.hasPuppies
      ? String(save.hearts)
      : `${save.hearts}/${HEARTS_FOR_PUPPIES}`;

    familyGoalText.textContent = save.hasPuppies
      ? 'Family of 4 ♥'
      : `${Math.max(0, HEARTS_FOR_PUPPIES - save.hearts)} ♥ to surprise!`;

    crownBadge.classList.toggle('hidden', !hasToy('cushion'));
    shopNotifyDot.classList.toggle('hidden', !canAffordAnyNewToy());

    // Family view toggle button appears once puppies are unlocked
    btnFamilyToggle.classList.toggle('hidden', !save.hasPuppies);
    btnFamilyToggle.classList.toggle('family-active', save.hasPuppies && save.familyMode);

    // Mood pill
    moodPill.className = 'mood-pill';
    if (state.pose === 'kiss') {
      moodPill.textContent = 'Best Friends ♥';
      moodPill.classList.add('belly');
    } else if (state.pose === 'puppiesHappy') {
      moodPill.textContent = 'Happy Family ♥';
      moodPill.classList.add('family');
    } else if (state.pose === 'puppies') {
      moodPill.textContent = 'Proud Mama ♥';
      moodPill.classList.add('family');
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

    const showKissBtn = state.affection >= 92 && state.kissTimer <= 0;
    actionKissBtn.classList.toggle('hidden', !showKissBtn);

    const warmth = 0.22 + (state.affection / 100) * 0.65 + (hasToy('cushion') ? 0.14 : 0);
    warmthOverlay.style.opacity = Math.min(1, warmth).toFixed(2);
  }

  function renderJournalModal() {
    const strokeTotal = Math.floor(save.strokes);
    statHearts.textContent = String(save.hearts);
    statCoins.textContent = String(save.coins);
    statStrokes.textContent = String(strokeTotal);
    statKisses.textContent = String(save.kisses);
    statTreats.textContent = String(save.treats);
    statToys.textContent = `${save.ownedToys.length}/${TOY_CATALOG.length}`;

    lblHearts.textContent = save.hearts === 1 ? 'Heart Collected' : 'Hearts Collected';
    lblCoins.textContent = save.coins === 1 ? 'Paw Coin' : 'Paw Coins';
    lblStrokes.textContent = strokeTotal === 1 ? 'Gentle Stroke' : 'Gentle Strokes';
    lblKisses.textContent = save.kisses === 1 ? 'Lola Kiss' : 'Lola Kisses';
    lblTreats.textContent = save.treats === 1 ? 'Treat Shared' : 'Treats Shared';

    familyJournalBanner.classList.toggle('hidden', !save.hasPuppies);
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
    const artPt = screenToArt(state.px, state.py);
    state.nx = artPt.ix;
    state.ny = artPt.iy;

    if (e.pointerType !== 'touch') {
      petCursor.style.transform = `translate3d(${state.px}px, ${state.py}px, 0)`;
    }
  }

  function isHudTarget(target) {
    return Boolean(target.closest('.hud-top-left, .hud-top-right, .bottom-controls, .modal-backdrop'));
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

    // Check if clicking directly on a floating Paw Coin first
    checkCoinPickupAt(state.px, state.py, 26);

    state.pointerDown = true;
    state.lastPx = state.px;
    state.lastPy = state.py;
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

    // Sweeping pointer over floating coins collects them effortlessly!
    if (!overHud && state.floatingCoins.length > 0) {
      checkCoinPickupAt(state.px, state.py, 24);
    }

    const zone = detectZone(state.nx, state.ny);
    state.activeZone = zone;
    petCursor.classList.toggle('over-lola', Boolean(zone) && !overHud);

    if (!state.pointerDown) {
      if (zone && !overHud) {
        zoneReadout.textContent = zone.isPuppy ? zone.label : `Hover: ${zone.label}`;
      } else if (performance.now() - state.lastPetTime > 2000) {
        zoneReadout.textContent = state.pose === 'belly'
          ? 'Rub her fluffy belly!'
          : (save.hasPuppies && save.familyMode ? 'Stroke Lola or her 3 pups!' : 'Stroke Lola gently…');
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
    state.speed = dist * 60;

    if (zone) {
      state.lastPetTime = now;
      zoneReadout.textContent = zone.label;
      recordSpotDiscovery(zone);

      let quality = 1.0;
      if (state.speed > 1350) {
        quality = 0.35;
        if (now - state.lastGentleHintAt > 2600) {
          state.lastGentleHintAt = now;
          spawnWhisper('slow, gentle strokes…', state.nx, state.ny - 0.08);
        }
      } else if (state.speed >= 70 && state.speed <= 680) {
        quality = 1.35;
      }

      const toolMult = state.tool === 'brush' ? 1.18 : 1.0;
      const gain = (dist / Math.max(360, stageW)) * 15 * zone.multiplier * quality * toolMult;
      addAffection(gain);

      if (zone.blissBias) {
        state.blissFocusTime = Math.min(3, state.blissFocusTime + dist / 240);
      }

      // Accumulate strokes, Paw Coins, and Hearts at a cozy, rewarding pace
      const strideBase = Math.max(420, stageW);
      state.strokeAccum += dist;
      if (state.strokeAccum > strideBase * 0.16) {
        state.strokeAccum = 0;
        save.strokes += 1;
        if (save.strokes % 4 === 0) persistSave();
      }

      state.coinStrokeAccum += dist * quality;
      if (state.coinStrokeAccum > strideBase * 0.55) {
        state.coinStrokeAccum = 0;
        spawnFloatingCoin(state.px, state.py, zone.isPuppy ? 3 : 2);
      }

      state.heartStrokeAccum += dist * quality * toolMult;
      if (state.heartStrokeAccum > strideBase * 1.15) {
        state.heartStrokeAccum = 0;
        earnHearts(1, state.nx, state.ny);
      }

      // Lean subtly into the petting hand
      state.targetLeanX = Math.max(-7, Math.min(7, (state.nx - 0.54) * 14));
      state.targetLeanY = Math.max(-6, Math.min(6, (state.ny - 0.58) * 11));
      state.targetLeanRot = Math.max(-0.7, Math.min(0.7, (state.nx - 0.54) * 1.1));

      state.trail.push({
        x: state.px,
        y: state.py,
        life: 1,
        width: state.tool === 'brush' ? 15 : 11,
        gold: state.tool === 'brush' || zone.id === 'ears' || zone.id === 'belly' || zone.isPuppy
      });

      if (now - state.lastHeartAt > (zone.id === 'belly' || zone.isPuppy ? 120 : 175)) {
        state.lastHeartAt = now;
        spawnHeart(state.px + (Math.random() - 0.5) * 20, state.py - 8, zone.isPuppy ? 11 : (zone.id === 'belly' ? 17 : 13));
        if (state.tool === 'brush' || Math.random() < 0.65) {
          spawnSparkle(state.px + (Math.random() - 0.5) * 26, state.py + (Math.random() - 0.5) * 18, true);
        }
      }

      audio.updateStroke(state.speed, state.tool, true);
      if (zone.isPuppy) {
        if (Math.random() < 0.06) audio.playPuppyYip(zone.puppyPitch);
      } else if (zone.id === 'ears' || zone.id === 'chin' || state.pose === 'bliss') {
        if (Math.random() < 0.025) audio.playHappySigh();
      }
      if ((zone.id === 'tail' || zone.id === 'back' || state.pose === 'happy' || state.pose === 'belly' || state.pose === 'puppiesHappy') && Math.random() < 0.055) {
        audio.playTailThump(state.affection / 100);
        spawnTailThumpRipple();
      }

      if (now - state.lastWhisperAt > 2000 && zone.whispers && zone.whispers.length) {
        state.lastWhisperAt = now;
        const msg = zone.whispers[Math.floor(Math.random() * zone.whispers.length)];
        const style = zone.isPuppy ? 'teal' : ((zone.id === 'belly' || zone.id === 'ears') ? 'rose' : 'gold');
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

  function onPointerRelease() {
    if (!state.pointerDown) return;
    state.pointerDown = false;
    petCursor.classList.remove('pressing');
    audio.updateStroke(0, state.tool, false);
    state.targetLeanX = 0;
    state.targetLeanY = 0;
    state.targetLeanRot = 0;

    const elapsed = performance.now() - state.downAt;
    if (elapsed < 280 && state.movedDist < 16) {
      const z = detectZone(state.nx, state.ny);
      if (z && z.id === 'nose') {
        doNoseBoop(state.nx, state.ny);
      } else if (z && z.isPuppy) {
        audio.playPuppyYip(z.puppyPitch);
        spawnHeart(state.px, state.py - 8, 12);
        spawnSparkle(state.px, state.py, true);
        spawnFloatingCoin(state.px, state.py, 2);
        earnHearts(1, state.nx, state.ny);
        spawnWhisper(z.whispers[Math.floor(Math.random() * z.whispers.length)], state.nx, Math.max(0.22, state.ny - 0.09), 'teal');
        addAffection(4);
        state.lastPetTime = performance.now();
        updateUI();
      } else if (z) {
        audio.playTailThump(0.6);
        spawnHeart(state.px, state.py - 8, 14);
        spawnSparkle(state.px, state.py, true);
        addAffection(2.5);
        state.lastPetTime = performance.now();
        updateUI();
      }
    }
    evaluatePose();
    persistSave();
  }

  stage.addEventListener('pointerup', onPointerRelease);
  stage.addEventListener('pointercancel', onPointerRelease);

  // --- Controls & Modals ---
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

  toolHandBtn.addEventListener('click', () => { audio.ensureContext(); setTool('hand'); });
  toolBrushBtn.addEventListener('click', () => {
    audio.ensureContext();
    setTool('brush');
    spawnWhisper('ooh, brushing time! ✨', 0.56, 0.34, 'gold');
  });

  actionTreatBtn.addEventListener('click', tossTreat);

  actionShopBtn.addEventListener('click', () => {
    audio.ensureContext();
    renderShopModal();
    shopModal.classList.remove('hidden');
  });

  shopClose.addEventListener('click', () => shopModal.classList.add('hidden'));
  shopModal.addEventListener('click', (e) => { if (e.target === shopModal) shopModal.classList.add('hidden'); });

  puppiesMeetBtn.addEventListener('click', () => {
    puppiesModal.classList.add('hidden');
    audio.playPuppyYip(1.05);
    spawnWhisper('Meet Milo, Sunny & Pip! ♥', 0.5, 0.30, 'rose');
  });

  btnFamilyToggle.addEventListener('click', () => {
    if (!save.hasPuppies) return;
    audio.ensureContext();
    save.familyMode = !save.familyMode;
    state.manualBelly = false;
    persistSave();
    evaluatePose();
    updateUI();
    if (save.familyMode) {
      audio.playPuppyYip(1.1);
      spawnWhisper('Lola & her 3 puppies! ♥', 0.52, 0.30, 'teal');
    } else {
      spawnWhisper('Solo cuddle time with Lola ♥', 0.56, 0.34, 'gold');
    }
  });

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

  // Fullscreen toggle (Android Chrome & desktop browsers that support Fullscreen API)
  const fsSupported = Boolean(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  if (fsSupported) {
    btnFullscreen.classList.remove('hidden');
    btnFullscreen.addEventListener('click', () => {
      const root = document.documentElement;
      if (!document.fullscreenElement && !document.webkitFullscreenElement) {
        if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
        else if (root.webkitRequestFullscreen) root.webkitRequestFullscreen();
      } else {
        if (document.exitFullscreen) document.exitFullscreen().catch(() => {});
        else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
      }
    });
  }

  function openJournal() {
    renderJournalModal();
    modal.classList.remove('hidden');
  }
  function closeAllModals() {
    modal.classList.add('hidden');
    shopModal.classList.add('hidden');
    puppiesModal.classList.add('hidden');
  }

  polaroidBtn.addEventListener('click', openJournal);
  btnSpots.addEventListener('click', openJournal);
  modalClose.addEventListener('click', () => modal.classList.add('hidden'));
  modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });

  btnResetSave.addEventListener('click', () => {
    if (!window.confirm('Reset all Hearts, Paw Coins, Toys, and Puppies to start a fresh playthrough?')) return;
    try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
    window.location.reload();
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeAllModals(); return; }
    if (!modal.classList.contains('hidden') || !shopModal.classList.contains('hidden') || !puppiesModal.classList.contains('hidden')) return;
    if (e.key === '1') setTool('hand');
    if (e.key === '2' || e.key.toLowerCase() === 'b') setTool(state.tool === 'hand' ? 'brush' : 'hand');
    if (e.key.toLowerCase() === 't' || e.key === ' ') { e.preventDefault(); tossTreat(); }
    if (e.key.toLowerCase() === 's') actionShopBtn.click();
    if (e.key.toLowerCase() === 'm') btnSound.click();
    if (e.key.toLowerCase() === 'r') actionBellyBtn.click();
    if (e.key.toLowerCase() === 'f' && fsSupported) btnFullscreen.click();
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

  function drawPawCoin(c) {
    const scaleX = 0.78 + 0.22 * Math.abs(Math.cos(c.spin));
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.scale(scaleX, 1);

    // Warm golden aura
    ctx.shadowColor = 'rgba(245, 186, 66, 0.55)';
    ctx.shadowBlur = 12;

    // Outer gold rim
    ctx.fillStyle = '#f6c34d';
    ctx.strokeStyle = '#b47412';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, c.r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.shadowBlur = 0;

    // Inner gleaming face
    ctx.fillStyle = '#ffe28a';
    ctx.beginPath();
    ctx.arc(0, 0, c.r * 0.75, 0, Math.PI * 2);
    ctx.fill();

    // Cute miniature paw pad in center
    ctx.fillStyle = '#a8650a';
    ctx.beginPath();
    ctx.ellipse(0, 3, 4.4, 3.6, 0, 0, Math.PI * 2);
    ctx.fill();
    [[-4.5, -2.5], [-1.6, -4.8], [1.6, -4.8], [4.5, -2.5]].forEach(([tx, ty]) => {
      ctx.beginPath();
      ctx.arc(tx, ty, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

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
    ctx.beginPath();
    ctx.roundRect(-14, -5, 28, 10, 4);
    ctx.fill();
    ctx.stroke();
    [[-14, -5], [-14, 5], [14, -5], [14, 5]].forEach(([kx, ky]) => {
      ctx.beginPath();
      ctx.arc(kx, ky, 5.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    });
    ctx.restore();
  }

  function drawTennisBall(x, y, rot, r = 17) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = '#c8e94b';
    ctx.strokeStyle = '#6f8b14';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // White tennis seam curves
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(-r * 0.72, 0, r * 0.65, -0.9, 0.9);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(r * 0.72, 0, r * 0.65, Math.PI - 0.9, Math.PI + 0.9);
    ctx.stroke();
    ctx.restore();
  }

  function drawSqueakyDuck(x, y, squashX, squashY) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(squashX, squashY);

    // Body
    ctx.fillStyle = '#ffd644';
    ctx.strokeStyle = '#b47c0c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 6, 20, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Head
    ctx.beginPath();
    ctx.arc(10, -10, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Orange beak
    ctx.fillStyle = '#f27c24';
    ctx.beginPath();
    ctx.ellipse(23, -8, 6.5, 3.8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cute eye
    ctx.fillStyle = '#2d2018';
    ctx.beginPath();
    ctx.arc(14, -12, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawRopeToy(x, y, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    // Braided teal & cream rope
    ctx.strokeStyle = '#1f5358';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-36, 0);
    ctx.quadraticCurveTo(0, -14, 36, 0);
    ctx.stroke();

    ctx.strokeStyle = '#f6ebd5';
    ctx.lineWidth = 5;
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(-34, 0);
    ctx.quadraticCurveTo(0, -14, 34, 0);
    ctx.stroke();
    ctx.setLineDash([]);

    // Knots on both ends
    ctx.fillStyle = '#e36576';
    ctx.strokeStyle = '#8e2d3c';
    ctx.lineWidth = 2;
    [-36, 36].forEach((kx) => {
      ctx.beginPath();
      ctx.arc(kx, 0, 8, 0, Math.PI * 2);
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

    // Cooldowns
    if (state.treatCooldown > 0) {
      state.treatCooldown = Math.max(0, state.treatCooldown - dt);
      if (state.treatCooldown === 0) actionTreatBtn.classList.remove('cooldown');
    }

    let toyCooldownChanged = false;
    for (const id of Object.keys(state.toyCooldowns)) {
      if (state.toyCooldowns[id] > 0) {
        state.toyCooldowns[id] = Math.max(0, state.toyCooldowns[id] - dt);
        if (state.toyCooldowns[id] === 0) toyCooldownChanged = true;
      }
    }
    if (toyCooldownChanged) renderToyTray();

    if (state.kissTimer > 0) {
      state.kissTimer = Math.max(0, state.kissTimer - dt);
      if (state.kissTimer === 0) {
        state.affection = 55;
        evaluatePose();
        updateUI();
      }
    }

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

    const lerp = 1 - Math.exp(-dt * 8);
    state.leanX += (state.targetLeanX - state.leanX) * lerp;
    state.leanY += (state.targetLeanY - state.leanY) * lerp;
    state.leanRot += (state.targetLeanRot - state.leanRot) * lerp;
    rig.style.transform = `translate3d(${state.leanX.toFixed(2)}px, ${state.leanY.toFixed(2)}px, 0) rotate(${state.leanRot.toFixed(3)}deg)`;

    ctx.clearRect(0, 0, stageW, stageH);

    // 1. Ambient sunlit dust motes (extra golden shimmer with Royal Cushion!)
    const moteBoost = 0.7 + (state.affection / 100) * 0.9 + (hasToy('cushion') ? 0.35 : 0);
    for (const m of state.ambientMotes) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.phase += dt * 1.4;
      if (m.y < -0.05) { m.y = 1.05; m.x = Math.random(); }
      if (m.x < -0.05) m.x = 1.05;
      if (m.x > 1.05) m.x = -0.05;

      const a = Math.min(0.85, m.alpha * moteBoost * (0.65 + 0.35 * Math.sin(m.phase)));
      ctx.beginPath();
      ctx.fillStyle = `rgba(255, 232, 174, ${a.toFixed(3)})`;
      ctx.arc(m.x * stageW, m.y * stageH, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Warm glow under petting hand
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
        if (Math.hypot(p1.x - p0.x, p1.y - p0.y) > 95) continue;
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
      if (r.life <= 0) { state.thumpRipples.splice(i, 1); continue; }
      ctx.save();
      ctx.strokeStyle = `rgba(255, 232, 178, ${(r.life * 0.55).toFixed(3)})`;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(r.x, r.y, r.r, Math.PI * 0.8, Math.PI * 1.65);
      ctx.stroke();
      ctx.restore();
    }

    // 5. Floating Collectible Paw Coins!
    const coinDestX = stageW * 0.24;
    const coinDestY = stageH * 0.08;
    for (let i = state.floatingCoins.length - 1; i >= 0; i--) {
      const c = state.floatingCoins[i];
      c.age += dt;
      c.spin += dt * 4.5;

      if (!c.collecting) {
        c.vy += 420 * dt;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        c.vx *= 0.98;

        if (c.y >= c.floorY) {
          c.y = c.floorY;
          c.vy = -Math.abs(c.vy) * 0.42;
          if (Math.abs(c.vy) < 28) c.vy = 0;
        }
        c.x = Math.max(stageW * 0.10, Math.min(stageW * 0.90, c.x));

        // Gentle bob on floor once settled
        const bobOffset = c.vy === 0 ? Math.sin(c.age * 5) * 3 : 0;
        drawPawCoin({ ...c, y: c.y + bobOffset });

        // Auto-magnet collect after 5.2s so you never lose coins
        if (c.age >= c.maxIdleAge) {
          collectCoin(c);
        }
      } else {
        // Fly smoothly up toward coin counter!
        c.x += (coinDestX - c.x) * Math.min(1, dt * 11);
        c.y += (coinDestY - c.y) * Math.min(1, dt * 11);
        c.r = Math.max(4, c.r - dt * 18);
        drawPawCoin(c);
        if (Math.hypot(coinDestX - c.x, coinDestY - c.y) < 18 || c.r <= 5) {
          state.floatingCoins.splice(i, 1);
        }
      }
    }

    // 6. Active Toy Animations (mapped directly to Lola's artwork coordinates!)
    for (let i = state.activeToys.length - 1; i >= 0; i--) {
      const a = state.activeToys[i];
      a.t += dt / a.duration;

      if (a.id === 'ball') {
        const p = Math.min(1, a.t);
        const bounceWave = Math.abs(Math.sin(p * Math.PI * 3));
        const damping = 1 - p * 0.65;
        const pt = artToScreen(0.18 + p * 0.50, 0.78 - bounceWave * 0.30 * damping);
        drawTennisBall(pt.x, pt.y, p * 18);

        if (p > 0.34 && a.bouncesTriggered === 0) { a.bouncesTriggered = 1; audio.playBallBounce(1.12); }
        if (p > 0.67 && a.bouncesTriggered === 1) { a.bouncesTriggered = 2; audio.playBallBounce(1.25); }
        if (p >= 1) {
          finishToyPlay('ball', pt.x, pt.y);
          state.activeToys.splice(i, 1);
        }
      } else if (a.id === 'duck') {
        const p = Math.min(1, a.t);
        const pt = artToScreen(0.64, 0.70 - Math.abs(Math.sin(p * Math.PI * 3)) * 0.08);
        const squeeze = Math.sin(p * Math.PI * 6) * 0.16;
        drawSqueakyDuck(pt.x, pt.y, 1 + squeeze, 1 - squeeze);
        if (Math.random() < 0.14) spawnMusicNote(pt.x + (Math.random() - 0.5) * 30, pt.y - 22);
        if (p >= 1) {
          finishToyPlay('duck', pt.x, pt.y);
          state.activeToys.splice(i, 1);
        }
      } else if (a.id === 'rope') {
        const p = Math.min(1, a.t);
        const wiggle = Math.sin(p * Math.PI * 8);
        const pt = artToScreen(0.60, 0.64);
        const rx = pt.x + wiggle * 22;
        const ry = pt.y;
        drawRopeToy(rx, ry, wiggle * 0.35);
        state.targetLeanX = wiggle * 6;
        if (p >= 1) {
          state.targetLeanX = 0;
          finishToyPlay('rope', rx, ry);
          state.activeToys.splice(i, 1);
        }
      }
    }

    // 7. Treats in flight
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
      const y = tr.startY + (tr.targetY - tr.startY) * p - Math.sin(p * Math.PI) * stageH * 0.24;
      drawBiscuit(x, y, tr.rot, 1.2 - p * 0.35);
    }

    // 8. Particles (hearts, sparkles, crumbs, music notes)
    for (let i = state.particles.length - 1; i >= 0; i--) {
      const p = state.particles[i];
      p.life -= p.decay * dt;
      if (p.life <= 0) { state.particles.splice(i, 1); continue; }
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
      } else if (p.type === 'note') {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.font = `700 ${p.size}px Nunito, sans-serif`;
        ctx.fillText('♪', p.x, p.y);
        ctx.restore();
      }
    }

    // 9. Kiss Stamps on top of particles
    for (let i = state.kissStamps.length - 1; i >= 0; i--) {
      const k = state.kissStamps[i];
      k.scale += (k.targetScale - k.scale) * dt * 9;
      k.life -= dt * 0.36;
      if (k.life <= 0) { state.kissStamps.splice(i, 1); continue; }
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

  // Initial sync
  if (save.strokes > 0 || save.ownedToys.length > 0) {
    state.hasPetted = true;
    introHint.style.display = 'none';
  }
  for (const [key, img] of Object.entries(layers)) {
    img.classList.toggle('active', key === state.pose);
  }
  if (layers[state.pose]) {
    ambientBg.src = layers[state.pose].src;
  }
  updateArtLayout();
  renderToyTray();
  updateUI();
  requestAnimationFrame(tick);
})();
