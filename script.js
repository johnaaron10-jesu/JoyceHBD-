/* =========================================================================
   JOYCE MARY J — Interactive Birthday Scrapbook Script
   1. Gentle Web Audio API Music-Box Birthday Melody + Spinning Vinyl
   2. 3D Wing-Flapping Butterflies
   3. Interactive Polaroid Mini-Note Reveal
   4. Blooming Watercolor Lily Garden (Scroll Reveal + Click-to-Bloom)
   5. Hardcover Scrapbook Flipbook (Buttons, Dots, Keyboard, Touch Swipe)
   6. Photo Lightbox + Interactive Birthday Wish Candle & Petal Shower
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initButterflies();
  initHeroNote();
  initAudioPlayer();
  initScrollUI();
  initReasons();
  initLilyGarden();
  initFlipbook();
  initLightbox();
  initWishModal();
  initMidnightStars();
  initClickSparkles();
});

/* -------------------------------------------------------------------------
   1. 3D Wing-Flapping Butterflies (SVG wings + CSS 3D rotateY)
   ------------------------------------------------------------------------- */
function createButterflyElement(opts) {
  const wrap = document.createElement("div");
  wrap.className = "butterfly";
  wrap.style.left = opts.left;
  wrap.style.top = opts.top;
  wrap.style.setProperty("--bsize", `${opts.size}px`);
  wrap.style.setProperty("--b-rot", `${opts.rot}deg`);
  wrap.style.setProperty("--f-dur", `${opts.flapDur}s`);
  wrap.style.setProperty("--g-dur", `${opts.glideDur}s`);
  wrap.style.setProperty("--g-delay", `${opts.delay}s`);

  const wingSVG = `
    <svg viewBox="0 0 60 80" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg-${opts.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${opts.c1}" />
          <stop offset="55%" stop-color="${opts.c2}" />
          <stop offset="100%" stop-color="${opts.c3}" />
        </linearGradient>
      </defs>
      <path d="M58 34 C46 6, 12 4, 5 22 C1 34, 22 44, 56 40 Z"
            fill="url(#bg-${opts.id})" stroke="${opts.stroke}" stroke-width="1.3" opacity="0.93"/>
      <path d="M56 42 C36 42, 12 52, 18 68 C23 80, 48 70, 57 46 Z"
            fill="url(#bg-${opts.id})" stroke="${opts.stroke}" stroke-width="1.2" opacity="0.88"/>
      <circle cx="22" cy="22" r="2.2" fill="#ffffff" opacity="0.72"/>
      <circle cx="14" cy="27" r="1.4" fill="#ffffff" opacity="0.65"/>
      <circle cx="29" cy="60" r="1.6" fill="#ffffff" opacity="0.6"/>
    </svg>`;

  const rightSVG = wingSVG.replaceAll("viewBox=", 'style="transform:scaleX(-1)" viewBox=');

  wrap.innerHTML = `
    <div class="butterfly-body">
      <div class="b-wing left">${wingSVG}</div>
      <div class="b-wing right">${rightSVG}</div>
    </div>`;
  return wrap;
}

function initButterflies() {
  const heroStage = document.getElementById("hero-butterflies");
  if (heroStage) {
    const heroFlock = [
      { left: "10%", top: "20%", size: 44, rot: -18, flapDur: 0.34, glideDur: 9, delay: 0, c1: "#dff1ff", c2: "#63a4e3", c3: "#1f4e82", stroke: "#18395e" },
      { left: "78%", top: "14%", size: 38, rot: 14, flapDur: 0.42, glideDur: 11, delay: -2, c1: "#ffffff", c2: "#98c9f5", c3: "#3572b0", stroke: "#234a78" },
      { left: "18%", top: "40%", size: 30, rot: -8, flapDur: 0.3, glideDur: 8.5, delay: -1, c1: "#e8f4ff", c2: "#4f92d6", c3: "#163b66", stroke: "#122b4a" },
      { left: "84%", top: "36%", size: 34, rot: 22, flapDur: 0.37, glideDur: 10.5, delay: -3.5, c1: "#f5fbff", c2: "#7eb8f0", c3: "#2d66a3", stroke: "#1d4470" },
      { left: "8%", top: "60%", size: 28, rot: 10, flapDur: 0.32, glideDur: 12, delay: -4, c1: "#e3f2ff", c2: "#a8d2fa", c3: "#4886c4", stroke: "#2c5b8c" },
      { left: "89%", top: "56%", size: 32, rot: -20, flapDur: 0.4, glideDur: 9.8, delay: -1.6, c1: "#ffffff", c2: "#8cc2f5", c3: "#2b629c", stroke: "#1b436e" },
    ];
    heroFlock.forEach((b, i) => heroStage.appendChild(createButterflyElement({ ...b, id: `h${i}` })));
  }

  const nightStage = document.getElementById("midnight-butterflies");
  if (nightStage) {
    const nightFlock = [
      { left: "14%", top: "24%", size: 32, rot: -14, flapDur: 0.42, glideDur: 11, delay: -1, c1: "#ffffff", c2: "#9ed0ff", c3: "#4a8cd4", stroke: "#d9eeff" },
      { left: "82%", top: "28%", size: 28, rot: 16, flapDur: 0.38, glideDur: 10, delay: -3, c1: "#e8f5ff", c2: "#76b8f5", c3: "#2f6db0", stroke: "#cce6ff" },
    ];
    nightFlock.forEach((b, i) => nightStage.appendChild(createButterflyElement({ ...b, id: `n${i}` })));
  }
}

/* -------------------------------------------------------------------------
   2. Hero Polaroid Mini-Note Reveal
   ------------------------------------------------------------------------- */
function initHeroNote() {
  const trigger = document.getElementById("hero-note-btn");
  const card = document.getElementById("hero-note-card");
  const closeBtn = document.getElementById("hero-note-close");
  if (!trigger || !card) return;

  const setOpen = (isOpen) => {
    card.classList.toggle("open", isOpen);
    trigger.setAttribute("aria-expanded", String(isOpen));
  };

  trigger.addEventListener("click", () => {
    setOpen(!card.classList.contains("open"));
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => setOpen(false));
  }
}

/* -------------------------------------------------------------------------
   3. Gentle Music-Box Happy Birthday Melody (Web Audio API) + Vinyl Spin
   ------------------------------------------------------------------------- */
function initAudioPlayer() {
  const mainBtn = document.getElementById("main-play-btn");
  const floatBtn = document.getElementById("floating-audio-btn");
  const vinyl = document.getElementById("vinyl-disc");
  const eqMini = document.getElementById("player-eq");
  const statusText = document.getElementById("play-status-text");
  const floatLabel = floatBtn ? floatBtn.querySelector(".floating-audio-label") : null;
  const songAudio = document.getElementById("song-audio");
  const fileInput = document.getElementById("audio-file-input");
  const fileChip = fileInput ? fileInput.closest(".audio-file-chip") : null;

  let audioCtx = null;
  let isPlaying = false;
  let loopTimer = null;
  let usingSongFile = false;
  let songAvailable = false;

  // Detect if assets/audio/magale.mp3 exists without noisy errors
  if (songAudio) {
    fetch("assets/audio/magale.mp3", { method: "HEAD" })
      .then((res) => {
        if (res.ok) {
          songAvailable = true;
          if (fileChip) fileChip.style.display = "none";
        }
      })
      .catch(() => {
        songAvailable = false;
      });
  }

  // Allow user to load their local MP3/M4A file right into the player
  if (fileInput && songAudio) {
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      songAudio.src = objUrl;
      songAudio.load();
      songAvailable = true;

      // Stop fallback melody if active, start the selected song immediately
      stopMusicBox();
      isPlaying = true;
      usingSongFile = true;
      songAudio.play().catch(() => {
        isPlaying = false;
        usingSongFile = false;
        syncUI();
      });
      if (statusText) statusText.textContent = "Playing Magale";
      syncUI();
    });
  }

  // Classic Happy Birthday melody fallback (gentle F major music-box tones)
  const notes = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0,
    Bb4: 466.16, C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46,
    F3: 174.61, C3: 130.81, Bb3: 233.08, A3: 220.0, G3: 196.0
  };

  const melody = [
    ["C4", 0.36, "F3"], ["C4", 0.22], ["D4", 0.56], ["C4", 0.56], ["F4", 0.56, "A3"], ["E4", 1.05, "C3"],
    ["C4", 0.36, "C3"], ["C4", 0.22], ["D4", 0.56], ["C4", 0.56], ["G4", 0.56, "G3"], ["F4", 1.05, "F3"],
    ["C4", 0.36, "F3"], ["C4", 0.22], ["C5", 0.56, "A3"], ["A4", 0.56], ["F4", 0.56, "Bb3"], ["E4", 0.56], ["D4", 0.85, "Bb3"],
    ["Bb4", 0.36, "Bb3"], ["Bb4", 0.22], ["A4", 0.56, "F3"], ["F4", 0.56], ["G4", 0.56, "C3"], ["F4", 1.25, "F3"],
  ];

  function playMusicBoxNote(freq, startTime, duration, volume = 0.09) {
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const overtone = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, startTime);
    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, startTime);

    const overGain = audioCtx.createGain();
    overGain.gain.setValueAtTime(volume * 0.22, startTime);
    overGain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 0.7);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration * 1.45);

    osc.connect(gain);
    overtone.connect(overGain);
    overGain.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(startTime);
    overtone.start(startTime);
    osc.stop(startTime + duration * 1.6);
    overtone.stop(startTime + duration * 1.6);
  }

  function scheduleLoop() {
    if (!isPlaying || usingSongFile || !audioCtx) return;
    let t = audioCtx.currentTime + 0.08;
    let total = 0;

    melody.forEach(([note, dur, bass]) => {
      playMusicBoxNote(notes[note], t, dur, 0.085);
      if (bass && notes[bass]) {
        playMusicBoxNote(notes[bass], t, dur * 2.2, 0.036);
      }
      t += dur;
      total += dur;
    });

    loopTimer = setTimeout(() => {
      if (isPlaying && !usingSongFile) scheduleLoop();
    }, (total + 1.1) * 1000);
  }

  function stopMusicBox() {
    clearTimeout(loopTimer);
    loopTimer = null;
  }

  function startMusicBoxFallback() {
    usingSongFile = false;
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    scheduleLoop();
  }

  function syncUI() {
    mainBtn?.classList.toggle("playing", isPlaying);
    vinyl?.classList.toggle("spinning", isPlaying);
    eqMini?.parentElement?.classList.toggle("is-playing", isPlaying);
    floatBtn?.classList.toggle("is-playing", isPlaying);
    if (statusText) {
      if (isPlaying) {
        statusText.textContent = usingSongFile ? "Playing Magale" : "Playing melody";
      } else {
        statusText.textContent = "Press play";
      }
    }
    if (floatLabel) {
      floatLabel.textContent = isPlaying ? (usingSongFile ? "Magale" : "Playing Melody") : "Play Magale";
    }
  }

  function toggleAudio() {
    if (isPlaying) {
      isPlaying = false;
      stopMusicBox();
      if (songAudio && !songAudio.paused) songAudio.pause();
      syncUI();
      return;
    }

    isPlaying = true;
    if (songAvailable && songAudio) {
      usingSongFile = true;
      songAudio.play().catch(() => {
        // Fallback gracefully to the built-in music box if file cannot play
        startMusicBoxFallback();
        syncUI();
      });
    } else {
      startMusicBoxFallback();
    }
    syncUI();
  }

  if (floatLabel) floatLabel.textContent = "Play Magale";
  mainBtn?.addEventListener("click", toggleAudio);
  floatBtn?.addEventListener("click", toggleAudio);
}

/* -------------------------------------------------------------------------
   4. Scroll Progress Bar, Chapter Dots, Floating Audio & Reveals
   ------------------------------------------------------------------------- */
function initScrollUI() {
  const progressBar = document.getElementById("scroll-progress");
  const floatBtn = document.getElementById("floating-audio-btn");
  const sections = ["hero", "letter", "garden", "album", "finale"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = document.querySelectorAll(".chapter-nav a");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (progressBar && maxScroll > 0) {
      progressBar.style.width = `${(scrollTop / maxScroll) * 100}%`;
    }
    if (floatBtn) {
      floatBtn.classList.toggle("visible", scrollTop > window.innerHeight * 0.55);
    }

    let current = "hero";
    sections.forEach((sec) => {
      if (scrollTop >= sec.offsetTop - window.innerHeight * 0.42) {
        current = sec.id;
      }
    });
    navLinks.forEach((a) => a.classList.toggle("active", a.dataset.section === current));
  }, { passive: true });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.16 }
  );

  document.querySelectorAll(".reveal-on-scroll").forEach((el) => observer.observe(el));
}

/* -------------------------------------------------------------------------
   5. "3 Reasons" Interactive Pills
   ------------------------------------------------------------------------- */
function initReasons() {
  const pills = document.querySelectorAll(".reason-pill");
  const detail = document.getElementById("reason-detail-text");
  if (!pills.length || !detail) return;

  const texts = [
    "Even on the busiest days, just knowing you're my sister brings a calm comfort nothing else in the world could replace.",
    "Nobody turns a completely ordinary evening into a memory filled with teasing, selfies, and belly laughs like you do.",
    "You carry kindness without making noise and strength without losing your warmth — truly rare, like a lily in winter."
  ];

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      pills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      const idx = Number(pill.dataset.reason || 0);
      detail.style.opacity = "0";
      setTimeout(() => {
        detail.textContent = texts[idx] || texts[0];
        detail.style.opacity = "1";
      }, 160);
    });
  });
}

/* -------------------------------------------------------------------------
   6. Interactive Blooming Watercolor Lily Garden (00:16 - 00:22)
   ------------------------------------------------------------------------- */
function initLilyGarden() {
  const stage = document.getElementById("lily-garden-stage");
  const container = document.getElementById("bloom-container");
  if (!stage || !container) return;

  const presets = [
    { left: "2%", size: 175, tilt: -14, delay: 100, hue: 0, sat: 1.05, dur: 5.2 },
    { left: "19%", size: 225, tilt: -5, delay: 280, hue: 12, sat: 1.25, dur: 6.0 },
    { left: "38%", size: 195, tilt: 6, delay: 460, hue: -6, sat: 0.95, dur: 5.4 },
    { left: "56%", size: 245, tilt: -3, delay: 620, hue: 8, sat: 1.35, dur: 6.3 },
    { left: "71%", size: 185, tilt: 12, delay: 780, hue: 0, sat: 1.1, dur: 4.9 },
    { left: "10%", size: 150, tilt: -20, delay: 940, hue: 18, sat: 1.2, dur: 5.7 },
    { left: "48%", size: 165, tilt: 16, delay: 1080, hue: 10, sat: 1.15, dur: 5.1 },
  ];

  function addLily(cfg, immediate = false) {
    const item = document.createElement("div");
    item.className = "lily-stem-item";
    item.style.left = cfg.left;
    item.style.setProperty("--stem-tilt", `${cfg.tilt}deg`);
    item.style.setProperty("--l-size", `${cfg.size}px`);
    item.style.setProperty("--l-hue", `${cfg.hue}deg`);
    item.style.setProperty("--l-sat", String(cfg.sat));
    item.style.setProperty("--breeze-dur", `${cfg.dur}s`);
    item.style.setProperty("--breeze-delay", `${(Math.random() * -3).toFixed(2)}s`);

    const img = document.createElement("img");
    img.src = "assets/art/lily-single.png";
    img.alt = "";
    img.className = "lily-head-img";
    item.appendChild(img);
    container.appendChild(item);

    const wait = immediate ? 20 : cfg.delay;
    setTimeout(() => item.classList.add("bloomed"), wait);
  }

  let hasBloomed = false;
  const obs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting && !hasBloomed) {
        hasBloomed = true;
        presets.forEach((p) => addLily(p));
      }
    },
    { threshold: 0.2 }
  );
  obs.observe(stage);

  // Tap anywhere inside the garden to sprout a brand-new lily!
  stage.addEventListener("click", (e) => {
    const rect = stage.getBoundingClientRect();
    const xPct = Math.max(2, Math.min(82, ((e.clientX - rect.left) / rect.width) * 100 - 10));
    addLily(
      {
        left: `${xPct.toFixed(1)}%`,
        size: 130 + Math.round(Math.random() * 95),
        tilt: Math.round((Math.random() - 0.5) * 32),
        delay: 0,
        hue: Math.round((Math.random() - 0.3) * 24),
        sat: (0.95 + Math.random() * 0.45).toFixed(2),
        dur: (4.4 + Math.random() * 2.2).toFixed(2),
      },
      true
    );
  });
}

/* -------------------------------------------------------------------------
   7. Interactive Open Hardcover Scrapbook Flipbook (00:23 - 00:30)
   ------------------------------------------------------------------------- */
function initFlipbook() {
  const book = document.getElementById("open-book");
  const prevBtn = document.getElementById("book-prev");
  const nextBtn = document.getElementById("book-next");
  const dotsWrap = document.getElementById("book-dots");

  if (!book || !dotsWrap) return;

  const spreads = [
    {
      left: {
        src: "assets/photos/joyce-06-clean.jpg",
        pos: "center 32%",
        title: "The Sibling Bond",
        text: "Some bonds don't need big announcements — they live in late-evening smiles, quick selfies in the living room, and knowing we always have each other's back.",
        date: "Always Home",
        num: "01",
      },
      right: {
        src: "assets/photos/joyce-08-crop.jpg",
        pos: "center 36%",
        title: "Coolest Duo Award",
        text: "Matching white sunglasses and zero hesitation to be goofy together. Whenever life feels too serious, our sibling chaos fixes everything in seconds.",
        date: "Partners in Crime",
        num: "02",
      },
    },
    {
      left: {
        src: "assets/photos/joyce-05.jpg",
        pos: "center 18%",
        title: "Grace & Sunlight",
        text: "There is something effortlessly radiant about you — calm, poised, and bright in the best way. Never forget how proud your brother is of the woman you are.",
        date: "Pure Elegance",
        num: "03",
      },
      right: {
        src: "assets/photos/joyce-02.jpg",
        pos: "center 40%",
        title: "Little Joys",
        text: "A bright flower tucked behind your ear and a quiet sparkle in your eyes. May you never lose your love for life's simple, beautiful moments.",
        date: "Bloom Brightly",
        num: "04",
      },
    },
    {
      left: {
        src: "assets/photos/joyce-09-crop.jpg",
        pos: "center 34%",
        title: "Home Is Us",
        text: "Behind every candid photo is the warmth of our family and the roof we grew up under. Thank you for making our home feel louder, softer, and happier.",
        date: "Family Roots",
        num: "05",
      },
      right: {
        src: "assets/photos/joyce-07-clean.jpg",
        pos: "center 42%",
        title: "That Iconic Peace Sign",
        text: "Fearless, expressive, and unapologetically yourself. Keep choosing peace, joy, and laughter wherever your next chapter takes you.",
        date: "Stay True",
        num: "06",
      },
    },
    {
      left: {
        src: "assets/photos/joyce-10-clean.jpg",
        pos: "center 42%",
        title: "Quiet Magic",
        text: "Not every gift shouts — some just bring gentle comfort into every room they enter. That's who you are to me, Joyce, every single day.",
        date: "19 December",
        num: "07",
      },
      right: {
        src: "assets/photos/joyce-01.jpg",
        pos: "center 50%",
        title: "Every Version of You",
        text: "Funny, stubborn, caring, brave, and endlessly lovable. Happy Birthday to my own sister — here's to every dream waiting to bloom in your new year.",
        date: "Forever & Always",
        num: "08",
      },
    },
  ];

  let idx = 0;

  const setEl = (side, data) => {
    const img = document.getElementById(`${side}-photo`);
    const btn = document.getElementById(`${side}-photo-btn`);
    document.getElementById(`${side}-title`).textContent = data.title;
    document.getElementById(`${side}-text`).textContent = data.text;
    document.getElementById(`${side}-date`).textContent = data.date;
    document.getElementById(`${side}-num`).textContent = data.num;
    if (img) {
      img.src = data.src;
      img.alt = data.title;
      img.style.objectPosition = data.pos || "center 24%";
    }
    if (btn) {
      btn.dataset.src = data.src;
      btn.dataset.caption = `${data.title} — ${data.text}`;
    }
  };

  spreads.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "book-dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Go to spread ${i + 1}`);
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });

  function render(withAnim = true) {
    const apply = () => {
      const s = spreads[idx];
      setEl("left", s.left);
      setEl("right", s.right);
      dotsWrap.querySelectorAll(".book-dot").forEach((d, i) => d.classList.toggle("active", i === idx));
    };

    if (!withAnim) {
      apply();
      return;
    }

    book.classList.add("turning");
    setTimeout(() => {
      apply();
      book.classList.remove("turning");
    }, 180);
  }

  function goTo(newIdx) {
    idx = (newIdx + spreads.length) % spreads.length;
    render(true);
  }

  prevBtn?.addEventListener("click", () => goTo(idx - 1));
  nextBtn?.addEventListener("click", () => goTo(idx + 1));

  book.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") goTo(idx - 1);
    if (e.key === "ArrowRight") goTo(idx + 1);
  });

  // Mobile swipe support
  let startX = 0;
  book.addEventListener("touchstart", (e) => { startX = e.changedTouches[0].screenX; }, { passive: true });
  book.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].screenX - startX;
    if (Math.abs(diff) > 50) {
      diff < 0 ? goTo(idx + 1) : goTo(idx - 1);
    }
  }, { passive: true });

  render(false);
}

/* -------------------------------------------------------------------------
   8. Photo Lightbox Modal
   ------------------------------------------------------------------------- */
function initLightbox() {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const caption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");
  if (!modal || !img) return;

  function open(src, cap) {
    img.src = src;
    caption.textContent = cap || "";
    modal.hidden = false;
  }

  function close() {
    modal.hidden = true;
    img.src = "";
  }

  document.querySelectorAll(".lightbox-trigger").forEach((el) => {
    el.addEventListener("click", () => {
      const src = el.dataset.src;
      if (src) open(src, el.dataset.caption);
    });
  });

  closeBtn?.addEventListener("click", close);
  modal.addEventListener("click", (e) => { if (e.target === modal) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
}

/* -------------------------------------------------------------------------
   9. Birthday Wish Candle Modal & Lily Petal Shower
   ------------------------------------------------------------------------- */
function showerPetals(count = 38) {
  const layer = document.getElementById("ambient-layer");
  if (!layer) return;

  for (let i = 0; i < count; i++) {
    const petal = document.createElement("span");
    petal.className = "ambient-petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.top = `${-10 - Math.random() * 120}px`;
    petal.style.setProperty("--dur", `${4.5 + Math.random() * 4.5}s`);
    petal.style.setProperty("--drift", `${(Math.random() - 0.5) * 190}px`);
    petal.style.setProperty("--rot", `${180 + Math.random() * 480}deg`);
    petal.style.setProperty("--sc", (0.7 + Math.random() * 0.9).toFixed(2));
    petal.style.animationDelay = `${(Math.random() * 1.4).toFixed(2)}s`;
    layer.appendChild(petal);
    setTimeout(() => petal.remove(), 11000);
  }
}

function initWishModal() {
  const modal = document.getElementById("wish-modal");
  const openBtn = document.getElementById("open-wish-btn");
  const closeBtn = document.getElementById("wish-close");
  const candleBtn = document.getElementById("candle-btn");
  const message = document.getElementById("wish-message");
  const relightBtn = document.getElementById("relight-btn");
  const celebrateBtn = document.getElementById("celebrate-btn");

  if (celebrateBtn) {
    celebrateBtn.addEventListener("click", () => showerPetals(48));
  }

  if (!modal) return;

  openBtn?.addEventListener("click", () => { modal.hidden = false; });
  closeBtn?.addEventListener("click", () => { modal.hidden = true; });
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

  candleBtn?.addEventListener("click", () => {
    if (candleBtn.classList.contains("blown")) return;
    candleBtn.classList.add("blown");
    if (message) {
      message.textContent = "Happy Birthday, Joyce Mary J! May every quiet prayer and biggest dream in your heart come true this year. I love you always, Sis 💙";
    }
    if (relightBtn) relightBtn.hidden = false;
    showerPetals(52);
  });

  relightBtn?.addEventListener("click", () => {
    candleBtn?.classList.remove("blown");
    if (message) {
      message.textContent = "Tap the candle flame to make your birthday wish for the year ahead.";
    }
    relightBtn.hidden = true;
  });
}

/* -------------------------------------------------------------------------
   10. Midnight Stars & Gentle Click Sparkles
   ------------------------------------------------------------------------- */
function initMidnightStars() {
  const layer = document.getElementById("midnight-stars");
  if (!layer) return;

  for (let i = 0; i < 42; i++) {
    const s = document.createElement("span");
    s.className = "twinkle-star";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 64}%`;
    s.style.setProperty("--sz", `${1.6 + Math.random() * 2.8}px`);
    s.style.setProperty("--tw-dur", `${2.2 + Math.random() * 3.4}s`);
    s.style.setProperty("--tw-delay", `${Math.random() * -4}s`);
    layer.appendChild(s);
  }
}

function initClickSparkles() {
  const glyphs = ["✦", "✿", "·", "✧"];
  document.addEventListener("click", (e) => {
    if (e.target.closest("button, a")) return;
    for (let i = 0; i < 4; i++) {
      const sp = document.createElement("span");
      sp.className = "click-sparkle";
      sp.textContent = glyphs[i % glyphs.length];
      sp.style.left = `${e.clientX}px`;
      sp.style.top = `${e.clientY}px`;
      sp.style.color = i % 2 === 0 ? "#4a8fd6" : "#a8d4fc";
      const ang = (Math.PI * 2 * i) / 4 + Math.random() * 0.6;
      const dist = 22 + Math.random() * 28;
      sp.style.setProperty("--dx", `${Math.cos(ang) * dist}px`);
      sp.style.setProperty("--dy", `${Math.sin(ang) * dist}px`);
      document.body.appendChild(sp);
      setTimeout(() => sp.remove(), 950);
    }
  });
}
