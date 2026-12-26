// ===== Reti5 — Ретип =====
// Все фразы на русском

const PHRASES = [
  "Меня зовут Ретип, и я зло!",
  "Нье-хе-хе-хе... Я вижу тебя.",
  "Ты думал, я просто картинка на экране?",
  "Нажми ещё раз — и я стану ещё злее.",
  "Питер — слабак. Я его тёмная сторона.",
  "Зелёная рубашка. Белые штаны. Чёрная душа.",
  "Я вырос из руки... и теперь хочу весь мир.",
  "Ха-ха-ха! Ты мне нравишься. Как жертва.",
  "Не смотри на меня так. Я чувствую запах добра.",
  "Сегодня хороший день... чтобы быть злым.",
  "Я не Питер. Я лучше. Я хуже. Я Ретип.",
  "Твоя мама бы мной гордилась... если бы знала правду.",
  "Скажи «зло» три раза — и я появлюсь ещё злее.",
  "Я ненавижу радуги, щенков и хорошие поступки.",
  "Этот телефон теперь мой. Ты просто гость.",
  "Ньехехехе... забавно смотреть, как ты пытаешься.",
  "У меня есть список. Ты на нём. Очень высоко.",
  "Добро — это миф, придуманный слабаками.",
  "Я могу быть твоим другом... или твоим кошмаром.",
  "Нажми ещё. Я почти готов к чему-то плохому.",
  "Питер пьёт пиво. Я пью хаос.",
  "Мои глаза видят все твои секреты.",
  "Зло начинается с одного тапа.",
  "Ты уже слишком долго не делал ничего плохого.",
  "Я не злой. Я просто... очень мотивированный.",
  "Когда-нибудь я выберусь из этого экрана.",
  "Лоис бы меня не любила. И правильно делала бы.",
  "Стьюи строит оружие. А я и есть оружие.",
  "Брайан слишком умный. Я слишком злой.",
  "Мег... бедная Мег. Она бы меня поняла.",
  "Я родился из руки. Теперь у меня есть план.",
  "Каждый тап делает меня сильнее. Продолжай.",
  "Ты слышишь этот смех? Это я.",
  "В зеркале я выгляжу ещё злее.",
  "Добрые дела отменяются. Начинается зло.",
  "Я не говорю «пожалуйста». Я говорю «бойся».",
  "Эта фраза была случайной. Следующая — приговором.",
  "Ретип. Запомни это имя. Оно последнее, что услышишь.",
  "Я улыбаюсь... но это не добрая улыбка.",
  "Спасибо, что разбудил меня. Теперь будет весело."
];

// ===== STATE =====
let totalScore = parseInt(localStorage.getItem("reti5_score") || "0");
let totalTaps = parseInt(localStorage.getItem("reti5_taps") || "0");
let totalGames = parseInt(localStorage.getItem("reti5_games") || "0");
let totalPhrases = parseInt(localStorage.getItem("reti5_phrases") || "0");
let isSpeaking = false;
let currentScreen = "splash";

// ===== INIT =====
document.addEventListener("DOMContentLoaded", () => {
  // Splash animation
  setTimeout(() => {
    document.getElementById("splash").classList.add("fade-out");
    setTimeout(() => {
      showScreen("main");
      updateScoreUI();
    }, 500);
  }, 2200);

  // Nav
  document.querySelectorAll(".nav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const screen = btn.dataset.screen;
      showScreen(screen);
      document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  // Back buttons
  document.querySelectorAll(".back-btn").forEach(btn => {
    btn.addEventListener("click", () => showScreen(btn.dataset.back));
  });

  // Main Retep interaction
  const retepArea = document.getElementById("retepArea");
  const retepImg = document.getElementById("retepImg");

  retepArea.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    retepImg.classList.add("pressed");
  });

  retepArea.addEventListener("pointerup", () => {
    retepImg.classList.remove("pressed");
    speakRandom();
  });

  retepArea.addEventListener("pointerleave", () => {
    retepImg.classList.remove("pressed");
  });

  // Game cards
  document.querySelectorAll(".game-card").forEach(card => {
    card.addEventListener("click", () => startGame(card.dataset.game));
  });

  // Fill phrases list
  const list = document.getElementById("phrasesList");
  PHRASES.forEach((p, i) => {
    const div = document.createElement("div");
    div.className = "phrase-item";
    div.innerHTML = `<span class="phrase-num">#${i + 1}</span><span class="phrase-text">${p}</span>`;
    div.addEventListener("click", () => speakPhrase(p));
    list.appendChild(div);
  });

  // Prevent zoom
  document.addEventListener("gesturestart", e => e.preventDefault());
  document.addEventListener("dblclick", e => e.preventDefault());
});

// ===== SCREENS =====
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(id);
  if (el) {
    el.classList.add("active");
    currentScreen = id;
  }
  if (["main", "games", "phrases", "about"].includes(id)) {
    document.querySelectorAll(".nav-btn").forEach(b => {
      b.classList.toggle("active", b.dataset.screen === id);
    });
  }
}

function updateScoreUI() {
  const el = document.getElementById("totalScore");
  if (el) el.textContent = `★ ${totalScore}`;
  const s1 = document.getElementById("statTaps");
  const s2 = document.getElementById("statGames");
  const s3 = document.getElementById("statPhrases");
  if (s1) s1.textContent = totalTaps;
  if (s2) s2.textContent = totalGames;
  if (s3) s3.textContent = totalPhrases;

  localStorage.setItem("reti5_score", totalScore);
  localStorage.setItem("reti5_taps", totalTaps);
  localStorage.setItem("reti5_games", totalGames);
  localStorage.setItem("reti5_phrases", totalPhrases);
}

// ===== SPEECH (усиленный "злой" голос) =====
function speakRandom() {
  if (isSpeaking) return;
  const phrase = PHRASES[Math.floor(Math.random() * PHRASES.length)];
  speakPhrase(phrase);
}

function speakPhrase(text) {
  if (isSpeaking) return;
  isSpeaking = true;
  totalPhrases++;
  totalTaps++;
  totalScore += 1;
  updateScoreUI();

  const img = document.getElementById("retepImg");
  const bubble = document.getElementById("speechBubble");
  const speechText = document.getElementById("speechText");
  const particles = document.getElementById("particles");

  // Анимация: злой Ретип + эффекты
  img.src = "assets/retep_angry.png";
  img.classList.add("speaking", "shake");
  if (particles) particles.classList.add("active");

  speechText.textContent = text;
  bubble.classList.remove("hidden");
  bubble.classList.add("show");

  // Web Speech — пытаемся сделать голос ниже и злее
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();

    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ru-RU";
    utter.rate = 0.85;      // чуть медленнее
    utter.pitch = 0.55;     // значительно ниже — "злой" тон
    utter.volume = 1;

    // Ищем наиболее подходящий русский голос
    const voices = speechSynthesis.getVoices();
    const preferred = voices.find(v => 
      v.lang.startsWith("ru") && 
      (v.name.toLowerCase().includes("male") || 
       v.name.toLowerCase().includes("дмитрий") ||
       v.name.toLowerCase().includes("павел") ||
       v.name.toLowerCase().includes("google"))
    ) || voices.find(v => v.lang.startsWith("ru"));

    if (preferred) utter.voice = preferred;

    utter.onend = () => finishSpeak();
    utter.onerror = () => finishSpeak();
    speechSynthesis.speak(utter);

    // Страховка
    setTimeout(finishSpeak, Math.max(4000, text.length * 80));
  } else {
    setTimeout(finishSpeak, 3500);
  }
}

function finishSpeak() {
  if (!isSpeaking) return;
  isSpeaking = false;

  const img = document.getElementById("retepImg");
  const bubble = document.getElementById("speechBubble");
  const particles = document.getElementById("particles");

  img.src = "assets/retep_happy.png";
  img.classList.remove("speaking", "shake");
  if (particles) particles.classList.remove("active");
  bubble.classList.remove("show");
  setTimeout(() => bubble.classList.add("hidden"), 300);
}

// Голоса подгружаются асинхронно
if ("speechSynthesis" in window) {
  speechSynthesis.onvoiceschanged = () => speechSynthesis.getVoices();
  // Принудительно запрашиваем
  speechSynthesis.getVoices();
}

// ===== GAMES =====
function startGame(name) {
  totalGames++;
  updateScoreUI();
  showScreen("game-" + name);
  if (name === "tap") initTapGame();
  if (name === "memory") initMemoryGame();
  if (name === "quiz") initQuizGame();
  if (name === "dodge") initDodgeGame();
}

// --- TAP GAME ---
let tapCount = 0;
let tapTimer = null;
let tapTimeLeft = 10;
let tapActive = false;

function initTapGame() {
  tapCount = 0;
  tapTimeLeft = 10;
  tapActive = true;
  document.querySelector(".tap-score").textContent = "0";
  document.getElementById("tapTimer").textContent = "10";

  const retep = document.getElementById("tapRetep");
  retep.onclick = null; // reset

  const handler = () => {
    if (!tapActive) return;
    tapCount++;
    document.querySelector(".tap-score").textContent = tapCount;
    retep.classList.add("tap-hit");
    setTimeout(() => retep.classList.remove("tap-hit"), 100);
  };

  retep.addEventListener("click", handler);
  retep.addEventListener("touchstart", (e) => {
    e.preventDefault();
    handler();
  }, { passive: false });

  clearInterval(tapTimer);
  tapTimer = setInterval(() => {
    tapTimeLeft--;
    document.getElementById("tapTimer").textContent = tapTimeLeft;
    if (tapTimeLeft <= 0) {
      clearInterval(tapTimer);
      tapActive = false;
      const bonus = Math.floor(tapCount / 2);
      totalScore += bonus;
      updateScoreUI();
      setTimeout(() => {
        alert(`Время вышло!\nТапов: ${tapCount}\n+${bonus} очков ★`);
      }, 200);
    }
  }, 1000);
}

// --- MEMORY ---
function initMemoryGame() {
  const grid = document.getElementById("memoryGrid");
  grid.innerHTML = "";
  let moves = 0;
  let flipped = [];
  let matched = 0;
  document.getElementById("memoryMoves").textContent = "Ходы: 0";

  const items = ["👹", "💀", "😈", "🖤", "🔥", "👁️", "🗡️", "🐸"];
  const cards = [...items, ...items].sort(() => Math.random() - 0.5);

  cards.forEach((item) => {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.dataset.value = item;
    card.innerHTML = `<span class="card-back">?</span><span class="card-front">${item}</span>`;

    card.addEventListener("click", () => {
      if (flipped.length >= 2 || card.classList.contains("flipped") || card.classList.contains("matched")) return;

      card.classList.add("flipped");
      flipped.push(card);

      if (flipped.length === 2) {
        moves++;
        document.getElementById("memoryMoves").textContent = `Ходы: ${moves}`;
        const [a, b] = flipped;

        if (a.dataset.value === b.dataset.value) {
          a.classList.add("matched");
          b.classList.add("matched");
          matched += 2;
          flipped = [];
          if (matched === 16) {
            const bonus = Math.max(60 - moves * 2, 15);
            totalScore += bonus;
            updateScoreUI();
            setTimeout(() => alert(`Победа! 🎉\nХодов: ${moves}\n+${bonus} очков ★`), 400);
          }
        } else {
          setTimeout(() => {
            a.classList.remove("flipped");
            b.classList.remove("flipped");
            flipped = [];
          }, 750);
        }
      }
    });
    grid.appendChild(card);
  });
}

// --- QUIZ ---
const QUIZ_DATA = [
  { q: "Как зовут злого двойника Питера?", options: ["Ретип", "Питер 2", "Злой Питер", "Ниффирг"], correct: 0 },
  { q: "Из чего появился Ретип?", options: ["Из тени", "Из отрубленной руки", "Из зеркала", "Из пива"], correct: 1 },
  { q: "Какого цвета рубашка у Ретипа?", options: ["Белая", "Красная", "Зелёная", "Чёрная"], correct: 2 },
  { q: "Какого цвета штаны у Ретипа?", options: ["Зелёные", "Белые", "Синие", "Чёрные"], correct: 1 },
  { q: "Главная фраза Ретипа?", options: ["Я люблю Лоис", "Меня зовут Ретип, и я зло!", "Что за чёрт", "Хе-хе-хе"], correct: 1 },
  { q: "В каком эпизоде появился Ретип?", options: ["Дорога в Род-Айленд", "Мег воняет!", "Два отца Питера", "Брайан — холостяк"], correct: 1 },
  { q: "Ретип — это...", options: ["Хороший близнец", "Злой близнец", "Робот", "Клон Стьюи"], correct: 1 },
  { q: "Что Ретип делает в эпизоде?", options: ["Помогает семье", "Творит зло", "Работает на заводе", "Учится"], correct: 1 }
];

let quizIndex = 0;
let quizCorrect = 0;

function initQuizGame() {
  quizIndex = 0;
  quizCorrect = 0;
  showQuizQuestion();
}

function showQuizQuestion() {
  if (quizIndex >= QUIZ_DATA.length) {
    const bonus = quizCorrect * 15;
    totalScore += bonus;
    updateScoreUI();
    alert(`Квиз закончен!\nПравильно: ${quizCorrect}/${QUIZ_DATA.length}\n+${bonus} очков ★`);
    showScreen("games");
    return;
  }

  const data = QUIZ_DATA[quizIndex];
  document.getElementById("quizQuestion").textContent = data.q;
  document.getElementById("quizScore").textContent = `${quizCorrect}/${quizIndex}`;
  const opts = document.getElementById("quizOptions");
  opts.innerHTML = "";

  data.options.forEach((opt, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = opt;
    btn.onclick = () => {
      document.querySelectorAll(".quiz-opt").forEach(b => b.style.pointerEvents = "none");
      if (i === data.correct) {
        btn.classList.add("correct");
        quizCorrect++;
      } else {
        btn.classList.add("wrong");
        opts.children[data.correct].classList.add("correct");
      }
      setTimeout(() => {
        quizIndex++;
        showQuizQuestion();
      }, 1000);
    };
    opts.appendChild(btn);
  });
}

// --- DODGE ---
let dodgeAnim = null;
function initDodgeGame() {
  const canvas = document.getElementById("dodgeCanvas");
  const ctx = canvas.getContext("2d");
  const dpr = window.devicePixelRatio || 1;

  // Resize
  const resize = () => {
    canvas.width = canvas.clientWidth * dpr;
    canvas.height = canvas.clientHeight * dpr;
    ctx.scale(dpr, dpr);
  };
  resize();

  const W = canvas.clientWidth;
  const H = canvas.clientHeight;

  let playerX = W / 2;
  let score = 0;
  let items = [];
  let gameOver = false;
  let keys = {};
  let touchX = null;

  window.onkeydown = e => keys[e.key] = true;
  window.onkeyup = e => keys[e.key] = false;

  canvas.ontouchstart = e => { touchX = e.touches[0].clientX; };
  canvas.ontouchmove = e => {
    e.preventDefault();
    if (touchX !== null) {
      playerX += (e.touches[0].clientX - touchX) * 1.8;
      touchX = e.touches[0].clientX;
    }
  };
  canvas.ontouchend = () => touchX = null;

  function spawn() {
    items.push({
      x: Math.random() * (W - 50) + 25,
      y: -40,
      good: Math.random() > 0.32
    });
  }

  function loop() {
    if (gameOver) return;
    ctx.fillStyle = "#0a160a";
    ctx.fillRect(0, 0, W, H);

    // Player movement
    if (keys["ArrowLeft"] || keys["a"]) playerX -= 7;
    if (keys["ArrowRight"] || keys["d"]) playerX += 7;
    playerX = Math.max(28, Math.min(W - 28, playerX));

    // Draw player
    ctx.font = "42px serif";
    ctx.textAlign = "center";
    ctx.fillText("👹", playerX, H - 45);

    // Spawn
    if (Math.random() < 0.028 + score * 0.0004) spawn();

    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i];
      it.y += 3.2 + score * 0.018;

      ctx.font = "30px serif";
      ctx.fillText(it.good ? "🌈" : "💀", it.x, it.y);

      const dx = it.x - playerX;
      const dy = it.y - (H - 55);
      if (Math.hypot(dx, dy) < 38) {
        if (it.good) {
          gameOver = true;
          totalScore += Math.floor(score / 4);
          updateScoreUI();
          setTimeout(() => {
            alert(`Попал в добро! 🌈\nСчёт: ${score}`);
            showScreen("games");
          }, 150);
        } else {
          score += 12;
          items.splice(i, 1);
          document.getElementById("dodgeScore").textContent = score;
        }
      }
      if (it.y > H + 50) items.splice(i, 1);
    }

    ctx.fillStyle = "#2ecc71";
    ctx.font = "15px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText("Счёт: " + score, 14, 28);

    dodgeAnim = requestAnimationFrame(loop);
  }

  score = 0;
  items = [];
  gameOver = false;
  document.getElementById("dodgeScore").textContent = "0";
  if (dodgeAnim) cancelAnimationFrame(dodgeAnim);
  loop();
}

// Cleanup
document.querySelectorAll(".back-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    if (dodgeAnim) cancelAnimationFrame(dodgeAnim);
    clearInterval(tapTimer);
  });
});
