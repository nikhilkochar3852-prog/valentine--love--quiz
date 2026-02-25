// ELEMENTS
const music = document.getElementById("bgMusic");
const startBtn = document.getElementById("startBtn");
const musicBtn = document.getElementById("musicBtn");
const shareBtn = document.getElementById("shareBtn");

const welcome = document.getElementById("welcome");
const quiz = document.getElementById("quiz");
const result = document.getElementById("result");

const progressText = document.getElementById("progress");
const progressFill = document.getElementById("progressFill");
const questionEl = document.getElementById("question");
const optionsEl = document.getElementById("options");

let musicPlaying = false;
let current = 0;
let score = 0;

/* ================= MUSIC WITH FADE ================= */

function fadeInMusic() {
  music.volume = 0;
  music.play().then(() => {
    musicPlaying = true;
    let vol = 0;
    const fade = setInterval(() => {
      if (vol < 0.7) {
        vol += 0.05;
        music.volume = vol;
      } else {
        clearInterval(fade);
      }
    }, 120);
  }).catch(() => {});
}

musicBtn.onclick = () => {
  if (musicPlaying) {
    music.pause();
    musicPlaying = false;
  } else {
    fadeInMusic();
  }
};

/* ================= SHARE ================= */

shareBtn.onclick = () => {
  const text = "💖 I made a romantic love quiz just for you 😌";
  if (navigator.share) {
    navigator.share({ text, url: window.location.href });
  } else {
    navigator.clipboard.writeText(window.location.href);
    alert("Link copied 💌");
  }
};

/* ================= QUESTIONS (UNCHANGED) ================= */

const questions = [
  { q:"When did we meet?", o:["15th May 2025","16th July 2025","13 June 2021","You were born knowing me"], a:1 },
  { q:"What was our first date food?", o:["Burger","Pizza","Pasta","Sandwich"], a:1 },
  { q:"What was my first gift to you?", o:["Chocolate","Teddy","Food","My heart"], a:2 },
  { q:"What season do I love the most?", o:["Summer","Winter","Rainy","Spring"], a:1 },
  { q:"When did I propose you?", o:["16th June","15th May","1st July","Every day since we met"], a:1 },
  { q:"What makes me smile instantly?", o:["Your laugh","Your voice","Your hugs","All the above"], a:3 },
  { q:"How did we talk the most in the beginning?", o:["Texting","Video call","Letters","In person"], a:0 },
  { q:"Our perfect date would be?", o:["Beach","Theater","Cafe","Road trip"], a:1 },
  { q:"Our dream vacation?", o:["City tour","Mountain retreat","Island trip","Desert safari"], a:1 }
];

/* ================= START QUIZ ================= */

startBtn.onclick = () => {
  fadeInMusic();
  welcome.classList.add("hidden");
  quiz.classList.remove("hidden");
  loadQuestion();
};

/* ================= TYPING EFFECT ================= */

function typeText(element, text, speed = 30) {
  element.innerHTML = "";
  let i = 0;
  const typing = setInterval(() => {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
    } else {
      clearInterval(typing);
    }
  }, speed);
}

/* ================= LOAD QUESTION ================= */

function loadQuestion() {
  const q = questions[current];

  progressText.innerText = `Question ${current+1}/${questions.length}`;
  progressFill.style.width = (current / questions.length) * 100 + "%";

  typeText(questionEl, q.q);

  optionsEl.innerHTML = "";
  q.o.forEach((text, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerText = text;

    btn.onclick = () => {
      btn.style.transform = "scale(0.95)";
      setTimeout(() => selectAnswer(index), 150);
    };

    optionsEl.appendChild(btn);
  });
}

/* ================= ANSWER ================= */

function selectAnswer(selectedIndex) {
  if (selectedIndex === questions[current].a) {
    score++;
    confetti({ particleCount: 120, spread: 80, origin: { y: 0.6 } });
  }

  current++;
  current < questions.length ? loadQuestion() : showResult();
}

/* ================= SHOW RESULT ================= */

function showResult() {
  quiz.classList.add("hidden");
  result.classList.remove("hidden");
  progressFill.style.width = "100%";

  result.style.opacity = 0;
  setTimeout(() => {
    result.style.transition = "0.6s ease";
    result.style.opacity = 1;
  }, 100);

  if (score === questions.length) {

    confetti({ particleCount: 600, spread: 160 });

    result.innerHTML = `
      <h1>OMG ${score}/${questions.length} 😭💖</h1>
      <p>You know me perfectly. BEST WIFE EVER.</p>
      <button class="primary-btn" onclick="redeemDate()">Redeem My Date 💌</button>
    `;

  } else {

    result.innerHTML = `
      <h2>You scored ${score}/${questions.length} 😌</h2>
      <p>Still mine forever 💖</p>
      <button class="primary-btn" onclick="finalYes()">Be My Valentine 💘</button>
    `;
  }
}

/* ================= REDEEM DATE ================= */

function redeemDate() {

  const duration = 3000;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 25,
      spread: 120,
      origin: { x: Math.random(), y: Math.random() - 0.2 }
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();

  const overlay = document.createElement("div");
  overlay.className = "redeem-overlay";
  overlay.innerHTML = `
    <div style="font-size:60px;">💖💖💖💖💖</div>
    <h1 style="color:#ff3d77;">Offer Redeemed!</h1>
    <div style="font-size:60px;">💘💘💘💘💘</div>
  `;

  document.body.appendChild(overlay);

  setTimeout(() => {
    alert("My Arms are waiting for you 🤍");
  }, 1000);
}

/* ================= FINAL YES ================= */

function finalYes() {
  confetti({ particleCount: 450, spread: 140 });
  result.innerHTML = `
    <h1>You are my Valentine forever 💖🌹</h1>
  `;
}