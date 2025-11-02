// Elements
const openBtn = document.getElementById('openBtn');
const nextToSurprise = document.getElementById('nextToSurprise');
const galleryBtn = document.getElementById('galleryBtn');
const backBtn = document.getElementById('backBtn');
const endBtn = document.getElementById('endBtn');
const toStartBtn = document.getElementById('toStartBtn');
const intro = document.getElementById('intro');
const basabasi = document.getElementById('basabasi');
const surprise = document.getElementById('surprise');
const gallery = document.getElementById('gallery');
const ending = document.getElementById('ending');
const typing = document.getElementById('typing');
const confettiCanvas = document.getElementById('confettiCanvas');
const playBtn = document.getElementById('playBtn');
const heartsContainer = document.getElementById('hearts');
const envelope = document.getElementById('envelope');
const kissBtn = document.getElementById('kissBtn');
const bgMusic = document.getElementById('bgMusic');

const messageText = "Happy Birthday my dear, Semoga kamu bisa mencapai keinginan kamu, bayik udah besal jangan sering nagis lagii yaa. I hope you always happy and always beside me, and I hope we are an endless love 💞";
const endingText = "Thank you for being my favorite person. I love you endlessly 💗";

// --- Utility: page transition helper
function showPage(showEl, hideEl, magic=false) {
  hideEl.classList.remove('active');
  setTimeout(() => {
    hideEl.classList.add('hidden');
    showEl.classList.remove('hidden');
    setTimeout(()=> {
      showEl.classList.add('active');
      if(magic) startConfettiBrief();
    }, 50);
  }, 420);
}

// --- Night mode (auto)
(function applyNightMode() {
  const hour = new Date().getHours();
  if (hour >= 19 || hour <= 6) {
    document.body.classList.add('night');
    document.querySelectorAll('.shape').forEach(s => s.style.filter = 'blur(30px) brightness(0.9)');
  }
})();

// --- Envelope open -> Basa-basi
openBtn.addEventListener('click', () => {
  envelope.classList.add('open');
  setTimeout(()=> showPage(basabasi, intro), 800);
});

// --- Basa-basi -> Surprise dengan efek magis
nextToSurprise.addEventListener('click', () => {
  showPage(surprise, basabasi, true);
  startTyping(messageText, typing, 28);
  startHearts();
});

// --- Gallery buttons
galleryBtn.addEventListener('click', () => showPage(gallery, surprise));
backBtn.addEventListener('click', () => showPage(surprise, gallery));
endBtn.addEventListener('click', () => {
  showPage(ending, gallery);
  burstConfetti(120);
  revealEnding();
});
toStartBtn && toStartBtn.addEventListener('click', () => {
  showPage(intro, ending);
  envelope.classList.remove('open');
});

// --- Typing effect
function startTyping(text, el, speed = 40) {
  el.textContent = "";
  let i = 0;
  const t = setInterval(() => {
    if (i < text.length) el.textContent += text[i++];
    else clearInterval(t);
  }, speed);
}
function revealEnding() {
  const el = document.getElementById('endingText');
  el.textContent = '';
  startTyping(endingText, el, 30);
}

// --- Hearts animation
let heartInterval;
function startHearts() {
  if (heartInterval) clearInterval(heartInterval);
  heartInterval = setInterval(()=> createFloatingHeart(), 700);
  setTimeout(()=> clearInterval(heartInterval), 25000);
}
function createFloatingHeart() {
  const h = document.createElement('div');
  h.textContent = '💖';
  h.style.position = 'absolute';
  h.style.left = Math.random() * 100 + '%';
  h.style.bottom = '-20px';
  h.style.fontSize = (14 + Math.random()*18) + 'px';
  h.style.opacity = 1;
  h.style.pointerEvents = 'none';
  h.style.transition = 'transform 5s linear, opacity 5s linear';
  heartsContainer.appendChild(h);
  requestAnimationFrame(()=> {
    h.style.transform = `translateY(-120vh) translateX(${(Math.random()-0.5)*80}px)`;
    h.style.opacity = 0;
  });
  setTimeout(()=> h.remove(), 5500);
}

// --- Kiss button
kissBtn && kissBtn.addEventListener('click', () => { for (let i=0;i<16;i++) spawnKiss(); });
function spawnKiss() {
  const k = document.createElement('div');
  const emojis = ['😘','💋','😍'];
  k.textContent = emojis[Math.floor(Math.random()*emojis.length)];
  k.style.position = 'absolute';
  k.style.left = (30 + Math.random()*40) + '%';
  k.style.top = (40 + Math.random()*40) + '%';
  k.style.fontSize = (20 + Math.random()*26) + 'px';
  k.style.opacity = 1;
  k.style.pointerEvents = 'none';
  k.style.transition = 'transform 2s ease-out, opacity 2s ease-out';
  document.body.appendChild(k);
  requestAnimationFrame(()=> {
    k.style.transform = `translateY(-200px) translateX(${(Math.random()-0.5)*160}px) scale(1.2)`;
    k.style.opacity = 0;
  });
  setTimeout(()=> k.remove(), 2200);
}

// --- Slideshow
(function initSlideshow() {
  const slides = document.querySelectorAll('#slideshow .slide');
  if (!slides.length) return;
  let idx = 0;
  slides[idx].classList.add('show');
  setInterval(()=> {
    slides[idx].classList.remove('show');
    idx = (idx + 1) % slides.length;
    slides[idx].classList.add('show');
  }, 3500);
})();

// --- Confetti
const confettiCtx = confettiCanvas.getContext && confettiCanvas.getContext('2d');
let confettiPieces = [];
function resizeCanvas() {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function startConfettiBrief() { createConfetti(60); setTimeout(()=> createConfetti(60), 300); setTimeout(()=> clearConfetti(), 4000); }
function burstConfetti(n=80) { createConfetti(n); setTimeout(()=> clearConfetti(), 6000); }
function createConfetti(n=40){
  for (let i=0;i<n;i++){
    confettiPieces.push({
      x: Math.random()*confettiCanvas.width,
      y: Math.random()*confettiCanvas.height/2,
      r: 6 + Math.random()*8,
      dx: (Math.random()-0.5)*6,
      dy: 2 + Math.random()*6,
      color: randomPastel()
    });
  }
  if (!confettiAnimating) animateConfetti();
}
function clearConfetti(){ confettiPieces = []; }
function randomPastel(){ const pal = ['#ffdfe9','#ffe7d6','#fff6f0','#ffd6ec','#fff2dd','#ffe1f1','#ffefc7']; return pal[Math.floor(Math.random()*pal.length)]; }
let confettiAnimating = false;
function animateConfetti(){
  if (!confettiCtx) return;
  confettiAnimating = true;
  confettiCtx.clearRect(0,0,confettiCanvas.width, confettiCanvas.height);
  for (let i=0;i<confettiPieces.length;i++){
    const p = confettiPieces[i];
    confettiCtx.fillStyle = p.color;
    confettiCtx.beginPath();
    confettiCtx.ellipse(p.x, p.y, p.r, p.r*0.6, 0, 0, Math.PI*2);
    confettiCtx.fill();
    p.x += p.dx;
    p.y += p.dy;
    p.dy += 0.12;
    p.dx *= 0.99;
    if (p.y > confettiCanvas.height + 50) confettiPieces.splice(i,1), i--;
  }
  if (confettiPieces.length) requestAnimationFrame(animateConfetti);
  else confettiAnimating = false;
}

// --- Play music lokal
playBtn.addEventListener('click', () => { bgMusic.play(); });

// --- Download note
function downloadNote(){
  const data = `To Angel\n\n${messageText}\n\nWith love.`;
  const blob = new Blob([data], {type: 'text/plain'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = 'wish-angel.txt'; document.body.appendChild(a);
  a.click(); a.remove();
  setTimeout(()=> URL.revokeObjectURL(url), 10000);
}

// --- Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.key === 'g') galleryBtn.click();
  if (e.key === 'b') backBtn.click();
  if (e.key === 'p') playBtn.click();
  if (e.key === 'k') kissBtn && kissBtn.click();
});
