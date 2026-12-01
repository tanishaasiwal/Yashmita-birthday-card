/**
 * ============================================================================
 * HAPPY BIRTHDAY, MY PERSON! — INTERACTIVE BIRTHDAY CARD SCRIPT
 * Pure Vanilla JavaScript (Zero Frameworks / Zero Dependencies)
 * ============================================================================
 */

/* --------------------------------------------------------------------------
   1. EDITABLE MEMORIES GALLERY DATA
   Replace any `src`, `caption`, `year`, or `story` below with your own
   images inside `assets/images/` anytime!
   -------------------------------------------------------------------------- */
const MEMORIES = [
  {
    src: './assets/images/memory-01.png',
    alt: 'School days selfie in uniforms and braids',
    caption: 'Where it all began ♡',
    year: '2014 · School Days',
    story: 'Two braids, school corridors, and a friendship that quietly became home.',
    category: 'throwbacks',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-02.png',
    alt: 'Throwback selfie with pink heart crown filter',
    caption: 'Always my Day One',
    year: '2016 · Throwback',
    story: 'Back when heart-crown filters and endless giggles were our whole personality.',
    category: 'throwbacks',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-03.png',
    alt: 'Candid laughing together looking up with pink hearts',
    caption: 'Laughing at literally nothing',
    year: '2017 · Candid',
    story: 'Nobody else can make me laugh this hard over an inside joke.',
    category: 'throwbacks',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-04.png',
    alt: 'Cozy winter sweater black and white selfie with rainbow hearts',
    caption: 'Sweater weather & giggles',
    year: '2019 · Winter',
    story: 'Cozy sweaters, chilly mornings, and the warmest heart beside me.',
    category: 'throwbacks',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-05.png',
    alt: 'Celebration selfie with balloons and peace sign',
    caption: 'Little celebrations together',
    year: '2020 · School Memories',
    story: 'Balloons on the wall and peace signs—every small event felt iconic with you.',
    category: 'throwbacks',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-06.png',
    alt: 'Warm tight hug in red top and yellow kurta',
    caption: 'My safest place, always',
    year: '2021 · Home',
    story: 'The kind of hug that instantly makes everything in the world feel okay.',
    category: 'candid',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-07.png',
    alt: 'Smiling side hug in red top and yellow kurta',
    caption: '12+ years & still my favourite hug',
    year: '2021 · Golden Hour',
    story: 'Always clinging onto you whenever we finally get to meet.',
    category: 'candid',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-08.png',
    alt: 'Sweet cheek kiss at home with big smile',
    caption: 'Purest love in one frame 💗',
    year: '2022 · Sweetest Moment',
    story: 'Proof that you are loved beyond words—today and every single day.',
    category: 'candid',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-09.png',
    alt: 'Cute hangout selfie with pout and smile',
    caption: 'Chaotic stories & coffee dates',
    year: '2022 · Hangouts',
    story: 'Hours of catching up that still never feel long enough.',
    category: 'candid',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-10.png',
    alt: 'Three friends looking down into the camera under green trees',
    caption: 'Our circle under the trees',
    year: '2023 · Outdoors',
    story: 'Looking down at the camera, looking up at the brightest days ahead.',
    category: 'adventures',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-11.png',
    alt: 'Three friends with cool sunglasses filter',
    caption: 'Unbothered bestie energy 😎',
    year: '2023 · Mood',
    story: 'When the squad enters the chat with matching main-character energy.',
    category: 'candid',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-12.png',
    alt: 'Dressed up in festive ethnic wear and jhumkas',
    caption: 'Festive glow & matching smiles ✨',
    year: '2024 · Festive',
    story: 'Jhumkas on, smiles bright—nobody cleans up better than you.',
    category: 'adventures',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-13.png',
    alt: 'Mirror selfie dressed up in pastel kurtis',
    caption: 'Mandatory mirror check!',
    year: '2024 · Outing',
    story: 'Because no outing officially starts until we take a mirror selfie together.',
    category: 'adventures',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-14.png',
    alt: 'Two best friends in blue adventure helmets ready for zip-lining',
    caption: 'Ready for any adventure with you',
    year: '2025 · Adventure Park',
    story: 'Blue helmets, zip-line harnesses, and trusting you to hype me through the heights.',
    category: 'adventures',
    tape: 'tape-cream',
  },
  {
    src: './assets/images/memory-15.png',
    alt: 'Three friends smiling in blue helmets after adventure course',
    caption: '12+ years later — still unstoppable 🎀',
    year: '2025 · Core Memory',
    story: 'From tiny school desks to treetop courses—here is to forever being unstoppable together.',
    category: 'adventures',
    tape: 'tape-blush',
  },
  {
    src: './assets/images/memory-16.png',
    alt: 'Two best friends smiling in an auto ride selfie with cute alien filter stickers',
    caption: 'Auto rides & goofy filters 👽💗',
    year: 'Everyday Magic',
    story: 'Even the simplest auto rides turn into my favourite core memories when you are sitting beside me.',
    category: 'candid',
    tape: 'tape-cream',
  },
];

/* --------------------------------------------------------------------------
   2. HEARTFELT BIRTHDAY LETTER PARAGRAPHS (For Typewriter Effect)
   -------------------------------------------------------------------------- */
const LETTER_PARAGRAPHS = [
  'Happy Birthday meri jaan, Bestie!! 🎂🥳🎀 12+ saal ho gaye yaar humari dosti ko aur aaj bhi school ke wo din soch kar face par badi si smile aa jaati hai—do chotiyan, class ke beech mein chhup ke tiffin share karna, aur teacher ke saamne ek dusre ko dekh ke hasi control karna 😂🫶🏻',
  'Sach bataun toh tu sirf meri best friend nahi hai, tu mera safe space aur meri poori duniya hai 🥹💗 Mere har cringe phase, raat ke 2 baje wale overthinking calls, mood swings aur chhoti-chhoti khushiyon mein tu bina kisi condition ke mere saath khadi rahi hai ✨🫂',
  'Bina kuch bole sirf aankhon se samajh jaana, har stupid decision par pehle daantna aur phir sabse zyada hype karna—ye sab sirf tu hi kar sakti hai 😭💅🏻 Chahe auto rides ho, mirror selfies ho, ya bina baat ke pagalpan, tere bina meri zindagi bilkul boring hoti yaar 💕🌸',
  'Bas yahi dua hai ki tera ye naya saal tere liye endless khushiyan, sukoon, khoob saari success aur har wo cheez leke aaye jo tu deserve karti hai 🌷✨ Life mein hum kahin bhi chale jaayein, tu hamesha meri #1 person rahegi. Love you to the moon and back, Bestie!! 🫂💖🎉',
];

/* --------------------------------------------------------------------------
   3. DOM ELEMENT REFERENCES
   -------------------------------------------------------------------------- */
const envelopeScreen = document.getElementById('envelope-screen');
const envelopeWrapper = document.getElementById('envelope-wrapper');
const openEnvelopeBtn = document.getElementById('open-envelope-btn');
const cardExperience = document.getElementById('card-experience');
const soundToggleBtn = document.getElementById('sound-toggle');
const heroMoodboard = document.getElementById('hero-moodboard');

const typewriterBody = document.getElementById('typewriter-body');
const letterSignature = document.getElementById('letter-signature');
const letterControlBtn = document.getElementById('letter-control-btn');

const polaroidGrid = document.getElementById('polaroid-grid');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxMeta = document.getElementById('lightbox-meta');
const lightboxCaption = document.getElementById('lightbox-caption');
const lightboxStory = document.getElementById('lightbox-story');
const lightboxClose = document.getElementById('lightbox-close');
const lightboxPrev = document.getElementById('lightbox-prev');
const lightboxNext = document.getElementById('lightbox-next');

const candles = document.querySelectorAll('.candle');
const makeWishBtn = document.getElementById('make-wish-btn');
const relightBtn = document.getElementById('relight-btn');
const wishReveal = document.getElementById('wish-reveal');

const jarNoteCount = document.getElementById('jar-note-count');
const jarNoteText = document.getElementById('jar-note-text');
const jarNoteCard = document.querySelector('.jar-note-card');
const pullNoteBtn = document.getElementById('pull-note-btn');

const finalSurpriseBtn = document.getElementById('final-surprise-btn');
const replayEnvelopeBtn = document.getElementById('replay-envelope-btn');
const bouquetModal = document.getElementById('bouquet-modal');
const bouquetCard = document.getElementById('bouquet-card');
const bouquetClose = document.getElementById('bouquet-close');
const virtualHugBtn = document.getElementById('virtual-hug-btn');
const hugFeedback = document.getElementById('hug-feedback');

const confettiCanvas = document.getElementById('confetti-canvas');
const ctx = confettiCanvas.getContext('2d');

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* --------------------------------------------------------------------------
   4. CONTINUOUS WEB AUDIO BIRTHDAY SONG & CHIMES (Zero External Files)
   -------------------------------------------------------------------------- */
let audioCtx = null;
let songMasterGain = null;
let chimeActive = false;
let songLoopTimer = null;
let songSessionId = 0;
let activeSongNodes = [];

// Full 4-phrase "Happy Birthday To You" score: [offsetSec, freqHz, durationSec, gain]
const BIRTHDAY_SONG_LOOP_SEC = 13.8;
const BIRTHDAY_SONG_NOTES = [
  // Phrase 1: Happy Birthday to you
  [0.0, 523.25, 0.26, 0.075],
  [0.32, 523.25, 0.22, 0.07],
  [0.62, 587.33, 0.46, 0.08],
  [1.14, 523.25, 0.46, 0.08],
  [1.66, 698.46, 0.46, 0.085],
  [2.18, 659.25, 0.92, 0.085],
  // Warm harmony bass (Phrase 1)
  [0.62, 261.63, 1.0, 0.028],
  [1.66, 349.23, 1.35, 0.028],

  // Phrase 2: Happy Birthday to you
  [3.35, 523.25, 0.26, 0.075],
  [3.67, 523.25, 0.22, 0.07],
  [3.97, 587.33, 0.46, 0.08],
  [4.49, 523.25, 0.46, 0.08],
  [5.01, 783.99, 0.46, 0.085],
  [5.53, 698.46, 0.92, 0.085],
  // Warm harmony bass (Phrase 2)
  [3.97, 261.63, 1.0, 0.028],
  [5.01, 349.23, 1.35, 0.028],

  // Phrase 3: Happy Birthday dear Bestie
  [6.7, 523.25, 0.26, 0.075],
  [7.02, 523.25, 0.22, 0.07],
  [7.32, 1046.5, 0.46, 0.085],
  [7.84, 880.0, 0.46, 0.085],
  [8.36, 698.46, 0.46, 0.08],
  [8.88, 659.25, 0.46, 0.08],
  [9.4, 587.33, 0.92, 0.08],
  // Warm harmony bass (Phrase 3)
  [7.32, 349.23, 1.0, 0.028],
  [8.36, 293.66, 1.8, 0.028],

  // Phrase 4: Happy Birthday to you
  [10.55, 932.33, 0.26, 0.078],
  [10.87, 932.33, 0.22, 0.072],
  [11.17, 880.0, 0.46, 0.082],
  [11.69, 698.46, 0.46, 0.082],
  [12.21, 783.99, 0.46, 0.082],
  [12.73, 698.46, 1.02, 0.09],
  // Warm harmony bass (Phrase 4)
  [11.69, 261.63, 1.0, 0.028],
  [12.73, 349.23, 1.05, 0.032],
];

function ensureAudioContext() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (!songMasterGain && audioCtx) {
    songMasterGain = audioCtx.createGain();
    songMasterGain.gain.setValueAtTime(1, audioCtx.currentTime);
    songMasterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

function playNoteSequence(notes, tempoMs = 260) {
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;

  const now = ctxAudio.currentTime;
  notes.forEach(([freq, duration], idx) => {
    if (!freq) return;
    const osc = ctxAudio.createOscillator();
    const gain = ctxAudio.createGain();
    const start = now + (idx * tempoMs) / 1000;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(0.08, start + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    osc.connect(gain);
    gain.connect(ctxAudio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.04);
  });
}

function updateSoundToggleUI(isPlaying) {
  soundToggleBtn.classList.toggle('is-playing', isPlaying);
  soundToggleBtn.setAttribute('aria-pressed', String(isPlaying));
  soundToggleBtn.title = isPlaying ? 'Pause birthday song' : 'Play birthday song';
}

function clearScheduledSongNodes() {
  clearTimeout(songLoopTimer);
  songLoopTimer = null;
  activeSongNodes.forEach((osc) => {
    try {
      osc.stop();
      osc.disconnect();
    } catch {
      // Ignore already stopped oscillators
    }
  });
  activeSongNodes = [];
}

function scheduleBirthdaySongIteration(sessionId, startDelaySec = 0) {
  if (!chimeActive || sessionId !== songSessionId) return;
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio || !songMasterGain) return;

  activeSongNodes = [];
  const baseTime = ctxAudio.currentTime + startDelaySec;

  BIRTHDAY_SONG_NOTES.forEach(([offsetSec, freq, duration, volume]) => {
    const osc = ctxAudio.createOscillator();
    const noteGain = ctxAudio.createGain();
    const start = baseTime + offsetSec;

    osc.type = volume < 0.04 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, start);

    noteGain.gain.setValueAtTime(0.0008, start);
    noteGain.gain.exponentialRampToValueAtTime(volume, start + 0.035);
    noteGain.gain.exponentialRampToValueAtTime(0.0008, start + duration);

    osc.connect(noteGain);
    noteGain.connect(songMasterGain);
    osc.start(start);
    osc.stop(start + duration + 0.05);
    activeSongNodes.push(osc);
  });

  const nextLoopMs = (startDelaySec + BIRTHDAY_SONG_LOOP_SEC) * 1000;
  songLoopTimer = setTimeout(() => {
    if (chimeActive && sessionId === songSessionId) {
      scheduleBirthdaySongIteration(sessionId, 0.05);
    }
  }, nextLoopMs);
}

function startBirthdaySongLoop(initialDelaySec = 0) {
  const ctxAudio = ensureAudioContext();
  if (!ctxAudio) return;

  clearScheduledSongNodes();
  songSessionId++;
  chimeActive = true;
  songMasterGain.gain.setValueAtTime(1, ctxAudio.currentTime);
  updateSoundToggleUI(true);
  scheduleBirthdaySongIteration(songSessionId, initialDelaySec);
}

function stopBirthdaySong() {
  songSessionId++;
  chimeActive = false;
  clearScheduledSongNodes();
  updateSoundToggleUI(false);
}

function playSparkleChord() {
  playNoteSequence(
    [
      [523.25, 0.35],
      [659.25, 0.35],
      [783.99, 0.45],
      [1046.5, 0.7],
    ],
    110
  );
}

soundToggleBtn.addEventListener('click', () => {
  if (chimeActive) {
    stopBirthdaySong();
  } else {
    startBirthdaySongLoop(0.05);
  }
});

document.addEventListener('visibilitychange', () => {
  if (!document.hidden && chimeActive && audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
});

/* --------------------------------------------------------------------------
   5. CONFETTI & FLOATING HEARTS CANVAS ENGINE
   -------------------------------------------------------------------------- */
let particles = [];
let animationFrameId = null;

function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function launchCelebrationBurst(count = 75, heartsOnly = false) {
  if (prefersReducedMotion) return;

  const colors = ['#e76d8f', '#f497b6', '#fad2e1', '#ffd98e', '#ffffff', '#f28482'];
  const shapes = heartsOnly ? ['heart'] : ['confetti', 'heart', 'circle'];

  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    particles.push({
      x: window.innerWidth * (0.2 + Math.random() * 0.6),
      y: window.innerHeight * (0.28 + Math.random() * 0.3),
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4.5,
      size: 6 + Math.random() * 8,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: shapes[Math.floor(Math.random() * shapes.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.16,
      alpha: 1,
      gravity: heartsOnly ? 0.08 : 0.16,
    });
  }

  if (!animationFrameId) {
    animateParticles();
  }
}

function drawHeart(x, y, size, rotation, color, alpha) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  ctx.beginPath();
  const topCurveHeight = size * 0.3;
  ctx.moveTo(0, topCurveHeight);
  ctx.bezierCurveTo(0, 0, -size / 2, 0, -size / 2, topCurveHeight);
  ctx.bezierCurveTo(-size / 2, (size + topCurveHeight) / 2, 0, (size + topCurveHeight) / 1.25, 0, size);
  ctx.bezierCurveTo(0, (size + topCurveHeight) / 1.25, size / 2, (size + topCurveHeight) / 2, size / 2, topCurveHeight);
  ctx.bezierCurveTo(size / 2, 0, 0, 0, 0, topCurveHeight);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function animateParticles() {
  ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  particles = particles.filter((p) => p.alpha > 0.02 && p.y < confettiCanvas.height + 40);

  for (const p of particles) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.rotation += p.vr;
    p.alpha -= 0.0085;

    if (p.shape === 'heart') {
      drawHeart(p.x, p.y, p.size * 1.4, p.rotation, p.color, Math.max(0, p.alpha));
    } else if (p.shape === 'circle') {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size * 0.55);
      ctx.restore();
    }
  }

  if (particles.length > 0) {
    animationFrameId = requestAnimationFrame(animateParticles);
  } else {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    animationFrameId = null;
  }
}

/* --------------------------------------------------------------------------
   6. OPENING ENVELOPE INTERACTION
   -------------------------------------------------------------------------- */
let envelopeOpened = false;

function openEnvelopeSequence() {
  if (envelopeOpened) return;
  envelopeOpened = true;

  openEnvelopeBtn.disabled = true;
  envelopeWrapper.classList.add('is-open');
  playSparkleChord();
  startBirthdaySongLoop(0.55);

  // Launch soft pastel burst as the card peeks out
  setTimeout(() => {
    launchCelebrationBurst(65, false);
  }, 420);

  // Fade out envelope screen and reveal the main greeting card
  setTimeout(() => {
    envelopeScreen.classList.add('is-leaving');
  }, 1150);

  setTimeout(() => {
    envelopeScreen.classList.add('is-hidden');
    cardExperience.classList.remove('is-hidden');
    cardExperience.setAttribute('aria-hidden', 'false');
    soundToggleBtn.classList.remove('is-hidden');

    requestAnimationFrame(() => {
      cardExperience.classList.add('is-visible');
      window.scrollTo({ top: 0, behavior: 'instant' });
      initScrollObservers();

      setTimeout(() => {
        heroMoodboard.classList.add('is-spread');
      }, 520);
    });
  }, 1750);
}

heroMoodboard.addEventListener('click', () => {
  heroMoodboard.classList.remove('is-spread');
  void heroMoodboard.offsetWidth;
  setTimeout(() => {
    heroMoodboard.classList.add('is-spread');
  }, 60);
});

openEnvelopeBtn.addEventListener('click', openEnvelopeSequence);

// Allow clicking the envelope itself to open too
envelopeWrapper.addEventListener('click', openEnvelopeSequence);

replayEnvelopeBtn.addEventListener('click', () => {
  envelopeOpened = false;
  stopBirthdaySong();
  openEnvelopeBtn.disabled = false;
  envelopeWrapper.classList.remove('is-open');
  heroMoodboard.classList.remove('is-spread');
  envelopeScreen.classList.remove('is-hidden', 'is-leaving');
  cardExperience.classList.remove('is-visible');
  cardExperience.classList.add('is-hidden');
  cardExperience.setAttribute('aria-hidden', 'true');
  soundToggleBtn.classList.add('is-hidden');
  window.scrollTo({ top: 0, behavior: 'instant' });
});

/* --------------------------------------------------------------------------
   7. TYPEWRITER BIRTHDAY LETTER
   -------------------------------------------------------------------------- */
let typingTimer = null;
let letterStarted = false;
let letterCompleted = false;

function renderFullLetter() {
  clearTimeout(typingTimer);
  typewriterBody.innerHTML = '';
  LETTER_PARAGRAPHS.forEach((text) => {
    const p = document.createElement('p');
    p.textContent = text;
    typewriterBody.appendChild(p);
  });
  letterSignature.classList.add('is-shown');
  letterCompleted = true;
  letterControlBtn.textContent = 'Replay Letter Animation';
}

function getLetterGraphemes(text) {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    const segmenter = new Intl.Segmenter('en', { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

function startTypewriterLetter() {
  clearTimeout(typingTimer);
  letterStarted = true;
  letterCompleted = false;
  letterSignature.classList.remove('is-shown');
  letterControlBtn.textContent = 'Read Full Letter Instantly';
  typewriterBody.innerHTML = '';

  if (prefersReducedMotion) {
    renderFullLetter();
    return;
  }

  let pIndex = 0;
  let charIndex = 0;
  let currentChars = getLetterGraphemes(LETTER_PARAGRAPHS[0]);
  let currentP = document.createElement('p');
  const cursor = document.createElement('span');
  cursor.className = 'typewriter-cursor';
  cursor.setAttribute('aria-hidden', 'true');

  typewriterBody.appendChild(currentP);
  currentP.appendChild(cursor);

  function typeStep() {
    if (charIndex < currentChars.length) {
      const ch = currentChars[charIndex];
      cursor.insertAdjacentText('beforebegin', ch);
      charIndex++;
      const delay = ch === '.' || ch === '!' ? 52 : 20;
      typingTimer = setTimeout(typeStep, delay);
    } else {
      pIndex++;
      if (pIndex < LETTER_PARAGRAPHS.length) {
        charIndex = 0;
        currentChars = getLetterGraphemes(LETTER_PARAGRAPHS[pIndex]);
        currentP = document.createElement('p');
        typewriterBody.appendChild(currentP);
        currentP.appendChild(cursor);
        typingTimer = setTimeout(typeStep, 240);
      } else {
        cursor.remove();
        letterSignature.classList.add('is-shown');
        letterCompleted = true;
        letterControlBtn.textContent = 'Replay Letter Animation';
      }
    }
  }

  typeStep();
}

letterControlBtn.addEventListener('click', () => {
  if (!letterCompleted) {
    renderFullLetter();
  } else {
    startTypewriterLetter();
  }
});

/* --------------------------------------------------------------------------
   8. PINTEREST POLAROID SCRAPBOOK & LIGHTBOX
   -------------------------------------------------------------------------- */
let currentLightboxIdx = 0;

function renderMemories() {
  polaroidGrid.innerHTML = '';

  MEMORIES.forEach((item, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'polaroid-card';
    btn.setAttribute('aria-label', `Open memory: ${item.caption}`);

    const tape = document.createElement('span');
    tape.className = `washi-tape ${item.tape}`;
    tape.setAttribute('aria-hidden', 'true');

    const frame = document.createElement('div');
    frame.className = item.frameClass ? `polaroid-frame ${item.frameClass}` : 'polaroid-frame';

    const img = document.createElement('img');
    img.src = item.src;
    img.alt = item.alt;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';

    const caption = document.createElement('span');
    caption.className = 'polaroid-caption';
    caption.textContent = item.caption;

    frame.appendChild(img);
    btn.appendChild(tape);
    btn.appendChild(frame);
    btn.appendChild(caption);

    btn.addEventListener('click', () => openLightbox(index));
    polaroidGrid.appendChild(btn);
  });
}

function updateLightboxView() {
  const memory = MEMORIES[currentLightboxIdx];
  if (!memory) return;
  lightboxImg.src = memory.src;
  lightboxImg.alt = memory.alt;
  lightboxMeta.textContent = `${currentLightboxIdx + 1} / ${MEMORIES.length}`;
  lightboxCaption.textContent = memory.caption;
  lightboxStory.textContent = memory.story;
}

function openLightbox(index) {
  currentLightboxIdx = index;
  updateLightboxView();
  lightbox.classList.remove('is-hidden');
  lightbox.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.classList.add('is-hidden');
  lightbox.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

function showPrevMemory() {
  currentLightboxIdx = (currentLightboxIdx - 1 + MEMORIES.length) % MEMORIES.length;
  updateLightboxView();
}

function showNextMemory() {
  currentLightboxIdx = (currentLightboxIdx + 1) % MEMORIES.length;
  updateLightboxView();
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrevMemory);
lightboxNext.addEventListener('click', showNextMemory);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

// Initial gallery render
renderMemories();

/* --------------------------------------------------------------------------
   9. INTERACTIVE BIRTHDAY CAKE & CANDLES
   -------------------------------------------------------------------------- */
let wishGranted = false;

function blowOutAllCandles() {
  candles.forEach((candle, i) => {
    setTimeout(() => {
      candle.classList.add('is-blown');
    }, i * 75);
  });

  if (!wishGranted) {
    wishGranted = true;
    setTimeout(() => {
      wishReveal.classList.remove('is-hidden');
      makeWishBtn.classList.add('is-hidden');
      relightBtn.classList.remove('is-hidden');
      launchCelebrationBurst(100, false);
      if (chimeActive) {
        playSparkleChord();
      } else {
        startBirthdaySongLoop(0.05);
      }
    }, 380);
  }
}

makeWishBtn.addEventListener('click', blowOutAllCandles);

// Clicking an individual candle blows it out; if all are blown, reveals wish!
candles.forEach((candle) => {
  candle.addEventListener('click', () => {
    candle.classList.add('is-blown');
    const allBlown = Array.from(candles).every((c) => c.classList.contains('is-blown'));
    if (allBlown && !wishGranted) {
      blowOutAllCandles();
    }
  });
});

relightBtn.addEventListener('click', () => {
  wishGranted = false;
  candles.forEach((c) => c.classList.remove('is-blown'));
  wishReveal.classList.add('is-hidden');
  relightBtn.classList.add('is-hidden');
  makeWishBtn.classList.remove('is-hidden');
  playSparkleChord();
});

/* --------------------------------------------------------------------------
   9B. BESTIE'S INTERACTIVE LOVE-NOTE JAR
   -------------------------------------------------------------------------- */
const JAR_NOTES = [
  'Bestie, you are the kind of once-in-a-lifetime friend people write stories about.',
  'Reminder: Your smile still lights up every single room you walk into ✨',
  '12+ years later, one look between us still says a thousand words.',
  'Whenever life feels heavy, remember I am always one call away, Bestie 💗',
  'You deserve soft mornings, loud laughs, and love that never makes you doubt yourself.',
  'Thank you for being my safest place since our braided school days ♡',
  'Every festival, road trip, and ordinary Tuesday is ten times brighter with you.',
  'You are braver, kinder, and more magical than you ever give yourself credit for.',
  'No distance or busy schedule can ever dim what 12+ years built between us.',
  'Happy Birthday, Bestie! Here is to growing old and still acting chaotic together 🎀',
];
let currentJarIndex = 0;

if (pullNoteBtn && jarNoteText && jarNoteCount && jarNoteCard) {
  pullNoteBtn.addEventListener('click', () => {
    currentJarIndex = (currentJarIndex + 1) % JAR_NOTES.length;
    jarNoteCard.classList.add('is-pulling');
    playSparkleChord();

    setTimeout(() => {
      jarNoteCount.textContent = `Note ${currentJarIndex + 1} of ${JAR_NOTES.length}`;
      jarNoteText.textContent = JAR_NOTES[currentJarIndex];
      jarNoteCard.classList.remove('is-pulling');
    }, 180);
  });
}

/* --------------------------------------------------------------------------
   9C. OPEN WHEN... MINI PASTEL ENVELOPES
   -------------------------------------------------------------------------- */
const miniEnvTriggers = document.querySelectorAll('.mini-env-trigger');

miniEnvTriggers.forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const card = trigger.closest('.mini-env-card');
    if (!card) return;
    const isNowOpen = card.classList.toggle('is-opened');
    trigger.setAttribute('aria-expanded', String(isNowOpen));
    const hint = trigger.querySelector('.mini-env-hint');
    if (hint) {
      hint.textContent = isNowOpen ? 'Tap to fold back ♡' : 'Tap to open envelope ♡';
    }
    playSparkleChord();
  });
});

/* --------------------------------------------------------------------------
   9D. REDEEMABLE BESTIE BIRTHDAY COUPONS
   -------------------------------------------------------------------------- */
const couponClaimBtns = document.querySelectorAll('.coupon-claim-btn');

couponClaimBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const ticket = btn.closest('.coupon-ticket');
    if (!ticket) return;
    const isClaimed = ticket.classList.toggle('is-claimed');
    btn.textContent = isClaimed ? 'Claimed With Love ✓' : 'Claim Voucher 🎀';
    playSparkleChord();
    if (isClaimed) {
      launchCelebrationBurst(32, true);
    }
  });
});

/* --------------------------------------------------------------------------
   9E. BIRTHDAY QUEEN SPOTLIGHT (Interactive Look Hype)
   -------------------------------------------------------------------------- */
const spotlightCards = document.querySelectorAll('.spotlight-card');
const spotlightHypeText = document.getElementById('spotlight-hype-text');

spotlightCards.forEach((card) => {
  card.addEventListener('click', () => {
    spotlightCards.forEach((item) => {
      item.classList.remove('is-spotlighted');
      item.setAttribute('aria-pressed', 'false');
    });
    card.classList.add('is-spotlighted');
    card.setAttribute('aria-pressed', 'true');
    if (spotlightHypeText && card.dataset.hype) {
      spotlightHypeText.textContent = card.dataset.hype;
    }
    playSparkleChord();
    launchCelebrationBurst(28, true);
  });
});

/* --------------------------------------------------------------------------
   10. FINAL SURPRISE MODAL & VIRTUAL HUG
   -------------------------------------------------------------------------- */
const HUG_MESSAGES = [
  'Sending you the biggest, warmest birthday squeeze, Bestie! 🫂💗',
  '12+ years of hugs and I still never want to let go! ♡',
  'Consider yourself officially hugged from head to toe, Bestie ✨',
];
let hugCount = 0;

function openBouquetModal() {
  bouquetModal.classList.remove('is-hidden');
  bouquetModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
  launchCelebrationBurst(75, true);
  playSparkleChord();
  bouquetClose.focus();
}

function closeBouquetModal() {
  bouquetModal.classList.add('is-hidden');
  bouquetModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

finalSurpriseBtn.addEventListener('click', openBouquetModal);
bouquetClose.addEventListener('click', closeBouquetModal);

bouquetModal.addEventListener('click', (e) => {
  if (e.target === bouquetModal) closeBouquetModal();
});

virtualHugBtn.addEventListener('click', () => {
  launchCelebrationBurst(60, true);
  playSparkleChord();
  bouquetCard.classList.remove('is-hugging');
  void bouquetCard.offsetWidth;
  bouquetCard.classList.add('is-hugging');
  hugFeedback.textContent = HUG_MESSAGES[hugCount % HUG_MESSAGES.length];
  hugCount++;
});

// Keyboard accessibility for modals
document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-hidden')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showPrevMemory();
    if (e.key === 'ArrowRight') showNextMemory();
  } else if (!bouquetModal.classList.contains('is-hidden')) {
    if (e.key === 'Escape') closeBouquetModal();
  }
});

/* --------------------------------------------------------------------------
   11. INTERSECTION OBSERVERS (Letter Typewriter & Timeline Scroll Reveal)
   -------------------------------------------------------------------------- */
function initScrollObservers() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll');

  if (!('IntersectionObserver' in window) || prefersReducedMotion) {
    revealElements.forEach((el) => el.classList.add('is-revealed'));
    if (!letterStarted) startTypewriterLetter();
    return;
  }

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  revealElements.forEach((el) => revealObserver.observe(el));

  const letterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !letterStarted) {
          startTypewriterLetter();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.25 }
  );

  const letterSection = document.getElementById('letter');
  if (letterSection) {
    letterObserver.observe(letterSection);
  }
}

/* --------------------------------------------------------------------------
   12. PLAYFUL TOUCH / CLICK SPARKLE EFFECT
   -------------------------------------------------------------------------- */
const SPARKLE_GLYPHS = ['♡', '✦', '💗', '✧', '🎀'];
let lastSparkleTime = 0;

document.addEventListener('pointerdown', (e) => {
  if (prefersReducedMotion) return;
  const now = Date.now();
  if (now - lastSparkleTime < 140) return;
  lastSparkleTime = now;

  const spark = document.createElement('span');
  spark.className = 'tap-sparkle';
  spark.textContent = SPARKLE_GLYPHS[Math.floor(Math.random() * SPARKLE_GLYPHS.length)];
  spark.style.left = `${e.clientX}px`;
  spark.style.top = `${e.clientY}px`;
  document.body.appendChild(spark);

  setTimeout(() => {
    spark.remove();
  }, 760);
});
