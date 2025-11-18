// Run only after HTML is fully loaded
document.addEventListener("DOMContentLoaded", () => {

  // ----- Images for slideshow (ALL provided) -----
  const SLIDES = [
    'assets/imgs/photo1.jpg',
    'assets/imgs/photo2.jpg',
    'assets/imgs/photo3.jpg',
    'assets/imgs/photo4.jpg',
    'assets/imgs/photo5.jpg',
    'assets/imgs/photo6.jpg',
    'assets/imgs/photo7.jpg',
    'assets/imgs/photo8.jpg',
    'assets/imgs/photo9.jpg',
    'assets/imgs/photo10.jpg',
    'assets/imgs/photo11.jpg',
    'assets/imgs/photo12.jpg',
    'assets/imgs/photo13.jpg'
  ];
  const DURATION = 2800; // ms per slide (slow romantic)

  // Preload images
  SLIDES.forEach(src => { const img = new Image(); img.src = src; });

  // Build slideshow
  const a = document.getElementById('slideA');
  const b = document.getElementById('slideB');
  let idx = 0, useA = true;

  function showNext() {
    if (!a || !b) return;
    const nextSrc = SLIDES[idx % SLIDES.length];
    if (useA) {
      a.src = nextSrc; a.classList.add('show'); b.classList.remove('show');
    } else {
      b.src = nextSrc; b.classList.add('show'); a.classList.remove('show');
    }
    useA = !useA;
    idx++;
  }

  setTimeout(showNext, 200); // initial
  setInterval(showNext, DURATION);

  // Floating hearts for slideshow
  const hearts = document.getElementById('hearts');
  if (hearts) {
    function spawnHeart() {
      const el = document.createElement('div');
      el.className = 'heart';
      el.textContent = '💖';
      el.style.left = Math.floor(Math.random() * 90 + 5) + '%';
      el.style.animationDuration = (5 + Math.random() * 3) + 's';
      hearts.appendChild(el);
      setTimeout(() => el.remove(), 9000);
    }
    setInterval(spawnHeart, 800);
  }

  // ---------------- Confetti ----------------
  const confettiCanvas = document.getElementById('confetti');
  if (confettiCanvas) {
    const ctx = confettiCanvas.getContext('2d');
    let pieces = [];
    function resize() {
      confettiCanvas.width = window.innerWidth;
      confettiCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resize);
    resize();

    function spawnConfetti(count = 120) {
      pieces = Array.from({ length: count }).map(() => ({
        x: Math.random() * confettiCanvas.width,
        y: -10 - Math.random() * 40,
        r: 2 + Math.random() * 4,
        c: `hsl(${Math.random() * 360},80%,60%)`,
        vy: 1 + Math.random() * 3,
        vx: -1 + Math.random() * 2
      }));
    }
    function step() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      pieces.forEach(p => {
        p.x += p.vx; p.y += p.vy;
        ctx.fillStyle = p.c;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
      pieces = pieces.filter(p => p.y < confettiCanvas.height + 10);
      requestAnimationFrame(step);
    }
    step();

    const confettiBtn = document.getElementById('confetti-btn');
    if (confettiBtn) {
      confettiBtn.addEventListener('click', () => {
        spawnConfetti(180);
        setTimeout(() => spawnConfetti(0), 2500);
      });
    }
  }

  // ---------------- Letter Modal ----------------
  const letterBtn = document.getElementById('open-letter');
  const modal = document.getElementById('letter-modal');
  const closeBtn = document.getElementById('close-letter');
  if (letterBtn && modal && closeBtn) {
    letterBtn.addEventListener('click', () => modal.classList.add('open'));
    closeBtn.addEventListener('click', () => modal.classList.remove('open'));
  }

  // ---------------- Special Message Modal ----------------
  const specialBtn = document.getElementById('open-special');
  const specialModal = document.getElementById('special-modal');
  const closeSpecial = document.getElementById('close-special');
  if (specialBtn && specialModal && closeSpecial) {
    specialBtn.addEventListener('click', () => specialModal.classList.add('open'));
    closeSpecial.addEventListener('click', () => specialModal.classList.remove('open'));
  }

  // ---------------- Music Toggle ----------------
  const audio = document.getElementById('bg-audio');
  const musicToggle = document.getElementById('music-toggle');
  const musicLabel = document.getElementById('music-label');
  if (audio && musicToggle && musicLabel) {
    musicToggle.addEventListener('click', async () => {
      try {
        if (audio.paused) {
          await audio.play();
          musicLabel.textContent = 'Pause music';
        } else {
          audio.pause();
          musicLabel.textContent = 'Play music';
        }
      } catch (e) {
        console.log(e);
      }
    });
  }
// --- Animated Gifts with typing + per-gift background support ---
/* ---------------- FULLSCREEN GIFT LOGIC ---------------- */

const giftsList = [
  "Gift 1: A smile that never fades 😄",
  "Gift 2: A heart that beats only for you ❤️",
  "Gift 3: A dream of endless love 🌙",
  "Gift 4: Laughter as pure as your soul 💫",
  "Gift 5: A forever hug (from your Panda 🐼)",
  "Gift 6: My Full heart just for you ❤️",
  "Gift 7: A journey together always 🕊️",
  "Gift 8: A promise I’ll never break 💍",
  "Gift 9: Stars to light your nights ✨",
  "Gift 10: My whole world — YOU 💖"
];

// Image paths
const giftImages = [
  "assets/imgs/gift1.jpg",
  "assets/imgs/gift2.jpg",
  "assets/imgs/gift3.jpg",
  "assets/imgs/gift4.jpg",
  "assets/imgs/gift5.jpg",
  "assets/imgs/gift6.jpg",
  "assets/imgs/gift7.jpg",
  "assets/imgs/gift8.jpg",
  "assets/imgs/gift9.jpg",
  "assets/imgs/gift10.jpg"
];

const giftsModal = document.getElementById("gifts-modal");
const giftBG = document.getElementById("gift-bg-full");
const giftLines = document.getElementById("gift-lines-full");
const giftHearts = document.getElementById("gift-hearts-full");
const openGifts = document.getElementById("open-gifts");
const closeGifts = document.getElementById("close-gifts");

function sleep(ms){ return new Promise(res => setTimeout(res, ms)); }

async function typeTextFull(el, text){
  el.textContent = "";
  for (let char of text){
    el.textContent += char;
    await sleep(25);
  }
}

function spawnHeartFull(){
  const h = document.createElement("div");
  h.className = "gift-heart-full";
  h.textContent = "💖";
  h.style.left = Math.random() * 90 + "%";
  h.style.bottom = "0px";
  giftHearts.appendChild(h);
  setTimeout(() => h.remove(), 6000);
}

async function startGiftsFull(){
  giftLines.innerHTML = "";
  giftHearts.innerHTML = "";

  const heartTimer = setInterval(spawnHeartFull, 700);

  for (let i=0; i<giftsList.length; i++){

    // set fullscreen image
    giftBG.style.backgroundImage = `url('${giftImages[i]}')`;

    giftLines.innerHTML = "";
    const line = document.createElement("div");
    line.className = "gift-line-full";
    giftLines.appendChild(line);

    await typeTextFull(line, giftsList[i]);
    line.classList.add("show");

    await sleep(2400);
  }

  setTimeout(() => clearInterval(heartTimer), 1000);
}

openGifts.addEventListener("click", () => {
  giftsModal.classList.add("open");
  setTimeout(() => startGiftsFull(), 300);
});

closeGifts.addEventListener("click", () => {
  giftsModal.classList.remove("open");
  giftLines.innerHTML = "";
  giftHearts.innerHTML = "";
});
})