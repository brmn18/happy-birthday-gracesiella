/* ===================== CONFIG – EDIT THESE ===================== */
/* Passcode = her birthday (e.g. "0315" for 15 March). Change this! */
const PASSCODE = "0108";
const TRACK_TITLE = "은방울 (Lily of the Valley)";     // change to your song's title
const TRACK_ARTIST = "DANIEL"; // change to the singer's name

/* Letter text – write your own message here. Keep the backticks. */
const LETTER_TEXT = `My dearest,

Today is the day the world got a little more beautiful, because you were born.

Every day with you feels like a gift I never expected to receive. You make me laugh harder than anyone, you make ordinary moments feel special, and you make me want to be a better person every single day.

On your birthday, I wish you all the happiness your heart can hold, all the adventures you dream about, and all the love you deserve. Thank you for being you.

I love you more than words can say.

Forever yours 💖`;

/* Your 21 reasons. Reason 1 goes with the first flower, reason 2 with the second, and so on.
   Write each one between the quotes. */
const REASONS = [
  "I wish you quiet moments where your thoughts feel light and your heart feels completely at ease.",
  "I wish you to be always healthy, with a strong energy, restful sleep, and a body that keeps up with everything you want to do.", 
  "I wish all your hard work pays off, and that exams, projects, deadlines, and everything treat you gently this year.", 
  "I wish you the confidence to step into new opportunities, even the ones that feel a little intimidating at first.", 
  "I wish you the joy that lingers in the small, ordinary parts of your day.", 
  "I wish you remember to be just as patient and gentle with yourself as you are with everyone else.", 
  "I wish you always see yourself the way I see you—capable, loving, kind, beautiful, and so easy to admire.",   
  "I wish you always feel heard, protected, and completely yourself around the people who matter most.", 
  "I wish you get to celebrate even every small milestone you reach, not just the big ones.", 
  "I wish that whenever life feels heavy or overwhelming, comfort finds its way back to you quickly.", 
  "I wish your 21st year is full of funny jokes (especially from me ;] ), silly moments, and laughs that make your cheeks and tummy hurt.", 
  "I wish the path ahead of you unfolds clearly, one steady step at a time, without needing all the answers at once.", 
  "I wish you stay surrounded by loyal, honest people who genuinely cheer for your happiness.", 
  "I wish you get to visit new places, try new food, and make memories you’ll love looking back on. More side quests!",   
  "I wish you give yourself permission to pause, recharge, and just be whenever you’re tired. Always give yourself space to breathe, sayang.", 
  "I wish that every challenge you face this year only shows you how strong you really are.", 
  "I wish the universe sneaks unexpected good news and tiny blessings into your days when you least expect them.", 
  "I wish the goals you’ve been quietly working toward start turning into real, tangible things.",
  "I wish you never, even for a second, doubt how cherished and appreciated you are.", 
  "I wish we keep learning, communicating, and becoming even better versions of ourselves side by side. Let's keep growing together!", 
  "Most of all, I wish this new chapter brings you everything your heart has been quietly hoping for, and more."    
];
/* ============================================================= */


/* ---------- Passcode gate ---------- */
const gate = document.getElementById("gate");
const passInput = document.getElementById("passInput");
const hint = document.getElementById("hint");

function tryEnter() {
  if (passInput.value.trim() === PASSCODE) {
    gate.classList.add("hide");
    document.getElementById("site").style.display = "block";
    startAmbient();
    confettiBurst(60);
    tryMusicPlay();
  } else {
    hint.textContent = "Hmm, that's not it. Try again 💭";
    passInput.classList.remove("shake");
    void passInput.offsetWidth;
    passInput.classList.add("shake");
  }
}
document.getElementById("enterBtn").onclick = tryEnter;
passInput.addEventListener("keydown", e => { if (e.key === "Enter") tryEnter(); });

/* ---------- Ambient floating hearts ---------- */
function startAmbient() {
  const hearts = ["💖", "💗", "🌸", "💕", "✨"];
  setInterval(() => {
    const h = document.createElement("span");
    h.className = "heart-bg";
    h.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    h.style.left = Math.random() * 100 + "vw";
    h.style.animationDuration = (6 + Math.random() * 6) + "s";
    document.body.appendChild(h);
    setTimeout(() => h.remove(), 12000);
  }, 500);
}

/* ---------- Confetti ---------- */
function confettiBurst(n) {
  const colors = ["#ff4d8d", "#ff8fbf", "#ffd6e8", "#fff", "#ffb3d1", "#ff7aa2"];
  for (let i = 0; i < n; i++) {
    const c = document.createElement("div");
    c.className = "confetti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colors[i % colors.length];
    c.style.animationDuration = (2 + Math.random() * 2.5) + "s";
    c.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 4800);
  }
}

/* ---------- Candles ---------- */
const cake = document.getElementById("cake");
const candleXs = [105, 133, 160, 187, 214];   // horizontal position of each candle (px)
const flames = [];
candleXs.forEach(x => {
  const candle = document.createElement("div");
  candle.className = "candle";
  candle.style.left = x + "px";
  const flame = document.createElement("div");
  flame.className = "flame";
  flame.onclick = () => blowOut(flame);
  candle.appendChild(flame);
  cake.appendChild(candle);
  flames.push(flame);
});

function blowOut(flame) {
  if (flame.classList.contains("out")) return;
  flame.classList.add("out");
  const smoke = document.createElement("div");
  smoke.className = "smoke";
  flame.parentElement.appendChild(smoke);
  setTimeout(() => smoke.remove(), 1500);
  if (flames.every(f => f.classList.contains("out"))) {
    document.getElementById("wish").textContent = "Your wish is sent to the stars... I hope it comes true 🌟";
    confettiBurst(120);
  }
}

document.getElementById("blowBtn").onclick = () => {
  flames.forEach((f, i) => setTimeout(() => blowOut(f), i * 180));
};

/* ---------- Letter (typewriter) ---------- */
let typed = false;
document.getElementById("letterBtn").onclick = () => {
  if (typed) return;
  typed = true;
  const el = document.getElementById("letter");
  el.textContent = "";
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += LETTER_TEXT[i++];
    if (i >= LETTER_TEXT.length) clearInterval(timer);
  }, 45);   // speed in ms per character – raise for slower typing
};

/* ---------- Flower drawings ---------- */
/* Each drawing is an SVG in a 100x100 box. Add or change flowers here. */
const SVG_STEM = `
  <path d="M50 60 Q48 80 50 100" stroke="#7fae7f" stroke-width="3" fill="none"/>
  <path d="M50 82 Q36 74 34 62 Q46 66 50 82Z" fill="#8fbf8f"/>`;

const FLOWERS = {
  rose: {
    name: "Rose", meaning: "Love",
    svg: `
      <circle cx="50" cy="42" r="26" fill="#e0557f"/>
      <path d="M30 42 Q34 26 50 26 Q66 26 70 42 Q66 58 50 58 Q34 58 30 42Z" fill="#c93d6a"/>
      <path d="M38 42 Q40 32 50 32 Q60 32 62 42 Q58 50 50 50 Q42 50 38 42Z" fill="#a82a57"/>
      <path d="M45 42 Q46 38 50 38 Q54 40 53 44" stroke="#f08aa8" stroke-width="2" fill="none"/>`
  },
  lily: {
    name: "Lily", meaning: "Devotion",
    svg: `
      ${[0, 60, 120, 180, 240, 300].map(a =>
        `<ellipse cx="50" cy="30" rx="10" ry="20" fill="#fdf2f6" stroke="#f0a0bd" stroke-width="1" transform="rotate(${a} 50 42)"/>`
      ).join("")}
      <circle cx="50" cy="42" r="4" fill="#e8649a"/>
      <line x1="50" y1="42" x2="56" y2="30" stroke="#d94a80" stroke-width="2"/>
      <circle cx="56" cy="30" r="2" fill="#c2185b"/>`
  },
  peony: {
    name: "Peony", meaning: "Romance",
    svg: `
      ${[0, 40, 80, 120, 160, 200, 240, 280, 320].map(a =>
        `<circle cx="50" cy="26" r="15" fill="#f58fb0" transform="rotate(${a} 50 42)"/>`
      ).join("")}
      <circle cx="50" cy="42" r="16" fill="#f7a8c4"/>
      <circle cx="50" cy="42" r="8" fill="#ec6f96"/>`
  },
  tulip: {
    name: "Tulip", meaning: "True love",
    svg: `
      <path d="M32 24 L40 52 Q50 60 60 52 L68 24 Q50 34 32 24Z" fill="#ff6b8a"/>
      <path d="M40 52 Q50 44 50 30 Q50 44 60 52" fill="#e64d72"/>`
  },
  gerbera: {
    name: "Gerbera", meaning: "I love you",
    svg: `
      ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a, k) =>
        `<ellipse cx="50" cy="24" rx="5" ry="16" fill="${k % 2 ? "#ff9b7a" : "#ff6b8a"}" transform="rotate(${a} 50 42)"/>`
      ).join("")}
      <circle cx="50" cy="42" r="11" fill="#6b2a3a"/>
      <circle cx="50" cy="42" r="7" fill="#f5c542"/>
      <circle cx="50" cy="42" r="3" fill="#6b2a3a"/>`
  },
  daisy: {
    name: "Daisy", meaning: "Innocence",
    svg: `
      ${[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(a =>
        `<ellipse cx="50" cy="24" rx="6" ry="13" fill="#fff" stroke="#f0d0dc" transform="rotate(${a} 50 42)"/>`
      ).join("")}
      <circle cx="50" cy="42" r="8" fill="#f5c542"/>`
  }
};

/* ---------- Garden of 21 reasons ---------- */
/* Which flower goes with each reason, left to right. Use rose, lily, peony, tulip, gerbera or daisy.
   Gerberas mean "I love you", so there are 3. */
const GARDEN = [
  "rose", "lily", "gerbera", "peony", "tulip", "rose", "gerbera",
  "daisy", "lily", "peony", "rose", "tulip", "gerbera", "lily",
  "rose", "peony", "daisy", "tulip", "rose", "lily", "peony"
];

const garden = document.getElementById("garden");
const flowerName = document.getElementById("flowerName");
const noteBoxes = document.getElementById("noteBoxes");
const BUD = `<ellipse class="bud" cx="50" cy="50" rx="8" ry="12" fill="#9cc79c"/>`;
/* One box per flower, each showing the reason from REASONS. Only the chosen flower's box is shown. */
const noteEls = GARDEN.map((type, i) => {
  const box = document.createElement("div");
  box.className = "note-box";
  box.hidden = true;
  box.textContent = REASONS[i] || "";
  noteBoxes.appendChild(box);
  return box;
});

let shownIndex = -1;
function showNote(i, info) {
  if (shownIndex === i) return;   // already showing this one
  if (shownIndex >= 0) noteEls[shownIndex].hidden = true;
  noteEls[i].hidden = false;
  shownIndex = i;
      flowerName.innerHTML = `Wish ${i + 1} of ${GARDEN.length}<br>${info.name}`;;
  confettiBurst(10);
}

GARDEN.forEach((type, i) => {
  const info = FLOWERS[type];
  const f = document.createElement("div");
  f.className = "flower";
  f.innerHTML = `<svg viewBox="0 0 100 100">${SVG_STEM}${BUD}<g class="head">${info.svg}</g></svg><span class="tap-label">tap</span>`;
  f.onclick = () => {
    f.classList.add("open");   // flower stays open once tapped
    showNote(i, info);
  };
  garden.appendChild(f);
});

/* ---------- Photo lightbox ---------- */
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".gallery img, .timeline img").forEach(img => {
  img.onclick = () => {
    document.getElementById("lightImg").src = img.src;
    lightbox.classList.add("show");
  };
});
lightbox.onclick = () => lightbox.classList.remove("show");

/* ---------- Background music ---------- */
const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");

function setMusicUI(playing) {
    musicBtn.textContent = playing ? "❚❚" : "▶";
  musicBtn.classList.toggle("playing", playing);
}
function tryMusicPlay() {
  bgm.volume = 0.7;
  bgm.play().then(() => setMusicUI(true)).catch(() => setMusicUI(false));
}
musicBtn.onclick = () => {
  if (bgm.paused) { bgm.play(); setMusicUI(true); }
  else { bgm.pause(); setMusicUI(false); }
};
bgm.addEventListener("error", () => {
  musicBtn.title = "Add music.mp3 next to this file to enable music";
});

/* ---------- Music player: show title, expand/collapse ---------- */
document.getElementById("trackTitle").textContent = TRACK_TITLE;
document.getElementById("trackArtist").textContent = TRACK_ARTIST;
document.getElementById("musicToggle").onclick = () => {
  document.getElementById("player").classList.toggle("open");
};

