// ====== Configuración: cambia aquí el mensaje o la fecha ======
const MESSAGE = `¡Feliz Navidad, Bebeshki! 🎄

Este boleto es una promesa: el 12 de junio vamos a vivir uno de los mejores conciertos de nuestras vidas. Quiero seguir cantando y bailando a tu lado, como lo hemos hecho todos estos años, y por muchos más.

Te amo demasiado… to the moon and back. 🌙

— Sergio`;

const CONCERT = new Date('2027-06-12T18:30:00-07:00'); // 6:30 PM hora de Pasadena
const TYPE_SPEED_MS = 38;   // velocidad de la máquina de escribir
const MUSIC_VOLUME = 0.8;   // 0 a 1
// ==============================================================

const intro   = document.getElementById('intro');
const openBtn = document.getElementById('openBtn');
const stage   = document.getElementById('stage');
const ticket  = document.getElementById('ticket');
const typed   = document.getElementById('typed');
const petals  = document.getElementById('petals');
const song    = document.getElementById('song');
const muteBtn = document.getElementById('muteBtn');
const countdownEl = document.getElementById('countdown');

let hasTyped = false;
let petalTimer = null;

/* ---------- Música ---------- */
function fadeIn(audio, target, ms = 2500) {
  audio.volume = 0;
  const steps = 25, inc = target / steps;
  let i = 0;
  const t = setInterval(() => {
    i++; audio.volume = Math.min(target, audio.volume + inc);
    if (i >= steps) clearInterval(t);
  }, ms / steps);
}

function startMusic() {
  const p = song.play();
  if (p && p.then) {
    p.then(() => { fadeIn(song, MUSIC_VOLUME); muteBtn.hidden = false; })
     .catch(() => { /* sin archivo de audio o el navegador lo bloqueó: seguimos sin música */ });
  }
}

muteBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  song.muted = !song.muted;
  muteBtn.textContent = song.muted ? '🔇' : '🔊';
  muteBtn.setAttribute('aria-label', song.muted ? 'Activar música' : 'Silenciar música');
});

/* ---------- Intro ---------- */
openBtn.addEventListener('click', () => {
  startMusic();                       // debe ir dentro del toque (regla de los celulares)
  intro.classList.add('is-leaving');
  setTimeout(() => { intro.hidden = true; }, 800);
  stage.hidden = false;
  burst(18);
});

/* ---------- Volteo ---------- */
function flip() {
  ticket.classList.toggle('is-flipped');
  const back = ticket.classList.contains('is-flipped');
  ticket.setAttribute('aria-label', back ? 'Reverso del boleto. Toca para regresar al frente.' : 'Boleto. Toca para voltearlo.');
  if (back && !hasTyped) {
    hasTyped = true;
    setTimeout(typeMessage, 700);
    startPetals();
  }
}
ticket.addEventListener('click', flip);
ticket.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); }
});

/* ---------- Máquina de escribir ---------- */
function typeMessage() {
  const chars = Array.from(MESSAGE); // respeta emojis
  let i = 0;
  const box = typed.parentElement;
  (function next() {
    if (i >= chars.length) return;
    typed.textContent += chars[i];
    const pause = /[.,!…]/.test(chars[i]) ? TYPE_SPEED_MS * 6 : chars[i] === '\n' ? TYPE_SPEED_MS * 4 : TYPE_SPEED_MS;
    i++;
    box.scrollTop = box.scrollHeight;
    setTimeout(next, pause);
  })();
}

/* ---------- Pétalos ---------- */
function spawnPetal() {
  const p = document.createElement('span');
  p.className = 'petal';
  const size = 10 + Math.random() * 14;
  p.style.left = Math.random() * 100 + 'vw';
  p.style.width = size + 'px';
  p.style.height = size * 1.25 + 'px';
  p.style.setProperty('--drift', (Math.random() * 160 - 80) + 'px');
  p.style.setProperty('--spin', (Math.random() * 720 - 360) + 'deg');
  p.style.animationDuration = (6 + Math.random() * 6) + 's';
  p.addEventListener('animationend', () => p.remove());
  petals.appendChild(p);
}
function burst(n) { for (let i = 0; i < n; i++) setTimeout(spawnPetal, i * 120); }
function startPetals() {
  burst(25);
  if (!petalTimer) petalTimer = setInterval(spawnPetal, 450);
}

/* ---------- Cuenta regresiva ---------- */
function updateCountdown() {
  const diff = CONCERT - new Date();
  if (diff <= 0) { countdownEl.textContent = '¡HOY ES EL DÍA! 🤘'; return; }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  countdownEl.textContent = `FALTAN ${days} DÍAS Y ${hours} HORAS 🤘`;
}
updateCountdown();
setInterval(updateCountdown, 60000);
