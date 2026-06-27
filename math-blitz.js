const Blitz = (() => {
  let difficulty = "easy";
  let selectedOps = ["+", "-", "*"];
  let timeLimit = 60;

  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let correctCount = 0;
  let wrongCount = 0;
  let timeLeft = 60;
  let timerInterval = null;
  let currentAnswer = 0;
  let gameActive = false;

  const ranges = {
    easy: { add: [1, 20], sub: [1, 20], mul: [2, 10], div: [2, 10] },
    medium: { add: [10, 100], sub: [10, 100], mul: [5, 25], div: [3, 15] },
    hard: { add: [50, 500], sub: [50, 500], mul: [10, 50], div: [5, 25] },
  };

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /* Particles */
  function createParticles() {
    const container = document.getElementById("particles");
    const colors = ["#6c5ce7", "#00cec9", "#fd79a8", "#fdcb6e"];
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      const size = Math.random() * 5 + 3;
      p.style.width = size + "px";
      p.style.height = size + "px";
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      p.style.animationDuration = (Math.random() * 12 + 8) + "s";
      p.style.animationDelay = (Math.random() * 10) + "s";
      container.appendChild(p);
    }
  }

  /* Screen management */
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
  }

  /* Menu controls */
  function setDifficulty(d) {
    difficulty = d;
    document.querySelectorAll("[data-diff]").forEach((b) => {
      b.classList.toggle("selected", b.dataset.diff === d);
    });
  }

  function toggleOp(op) {
    const idx = selectedOps.indexOf(op);
    if (idx >= 0 && selectedOps.length > 1) {
      selectedOps.splice(idx, 1);
    } else if (idx < 0) {
      selectedOps.push(op);
    }
    document.querySelectorAll("[data-op]").forEach((b) => {
      b.classList.toggle("selected", selectedOps.includes(b.dataset.op));
    });
  }

  function setTime(t) {
    timeLimit = t;
    document.querySelectorAll("[data-time]").forEach((b) => {
      b.classList.toggle("selected", Number(b.dataset.time) === t);
    });
  }

  /* Problem generation */
  function generateProblem() {
    const op = selectedOps[Math.floor(Math.random() * selectedOps.length)];
    const r = ranges[difficulty];
    let a, b, answer, display;

    switch (op) {
      case "+":
        a = randInt(r.add[0], r.add[1]);
        b = randInt(r.add[0], r.add[1]);
        answer = a + b;
        display = a + " + " + b + " = ?";
        break;
      case "-":
        a = randInt(r.sub[0], r.sub[1]);
        b = randInt(r.sub[0], r.sub[1]);
        if (a < b) { const tmp = a; a = b; b = tmp; }
        answer = a - b;
        display = a + " \u2212 " + b + " = ?";
        break;
      case "*":
        a = randInt(r.mul[0], r.mul[1]);
        b = randInt(r.mul[0], r.mul[1]);
        answer = a * b;
        display = a + " \u00d7 " + b + " = ?";
        break;
      case "/":
        b = randInt(r.div[0], r.div[1]);
        answer = randInt(r.div[0], r.div[1]);
        a = b * answer;
        display = a + " \u00f7 " + b + " = ?";
        break;
    }

    currentAnswer = answer;
    document.getElementById("problem-text").textContent = display;
    const input = document.getElementById("answer-input");
    input.value = "";
    input.focus();
  }

  /* Scoring */
  function calcPoints() {
    const base = { easy: 10, medium: 20, hard: 40 }[difficulty];
    const multiplier = Math.min(1 + Math.floor(streak / 5) * 0.5, 4);
    return Math.round(base * multiplier);
  }

  /* Submit */
  function submit() {
    if (!gameActive) return;
    const input = document.getElementById("answer-input");
    const val = parseInt(input.value, 10);
    if (isNaN(val)) return;

    const card = document.getElementById("problem-card");

    if (val === currentAnswer) {
      const pts = calcPoints();
      score += pts;
      streak++;
      correctCount++;
      if (streak > bestStreak) bestStreak = streak;

      card.classList.remove("correct", "wrong");
      void card.offsetWidth;
      card.classList.add("correct");

      showPointsFloat("+" + pts, "var(--success)");

      if (streak > 0 && streak % 5 === 0) showCombo();

      document.getElementById("score-display").textContent = score;
      document.getElementById("streak-display").textContent = streak;
    } else {
      streak = 0;
      wrongCount++;

      card.classList.remove("correct", "wrong");
      void card.offsetWidth;
      card.classList.add("wrong");

      document.getElementById("streak-display").textContent = streak;

      const hint = document.getElementById("problem-hint");
      hint.textContent = "Answer was " + currentAnswer;
      hint.style.color = "var(--danger)";
      setTimeout(() => {
        hint.textContent = "Type your answer and press Enter";
        hint.style.color = "";
      }, 1200);
    }

    generateProblem();
  }

  function showPointsFloat(text, color) {
    const card = document.getElementById("problem-card");
    const el = document.createElement("div");
    el.className = "blitz-points-float";
    el.textContent = text;
    el.style.color = color;
    el.style.right = "16px";
    el.style.top = "16px";
    card.appendChild(el);
    setTimeout(() => el.remove(), 800);
  }

  function showCombo() {
    const popup = document.getElementById("combo-popup");
    const msgs = ["On Fire!", "Unstoppable!", "Genius!", "Legendary!", "GODLIKE!"];
    const colors = ["var(--warning)", "var(--secondary)", "var(--primary-light)", "var(--success)", "var(--danger)"];
    const idx = Math.min(Math.floor(streak / 5) - 1, msgs.length - 1);
    popup.textContent = streak + " Streak! " + msgs[idx];
    popup.style.color = colors[idx];
    popup.classList.remove("show");
    void popup.offsetWidth;
    popup.classList.add("show");
  }

  /* Timer */
  function updateTimer() {
    timeLeft -= 0.1;
    if (timeLeft <= 0) {
      timeLeft = 0;
      endGame();
      return;
    }

    const timerEl = document.getElementById("timer");
    timerEl.textContent = Math.ceil(timeLeft);
    timerEl.classList.remove("warning", "danger");
    if (timeLeft <= 5) timerEl.classList.add("danger");
    else if (timeLeft <= 15) timerEl.classList.add("warning");

    const bar = document.getElementById("timer-bar");
    const pct = (timeLeft / timeLimit) * 100;
    bar.style.width = pct + "%";
    bar.classList.toggle("low", timeLeft <= 15);
  }

  /* Game flow */
  function start() {
    score = 0;
    streak = 0;
    bestStreak = 0;
    correctCount = 0;
    wrongCount = 0;
    timeLeft = timeLimit;
    gameActive = true;

    document.getElementById("score-display").textContent = "0";
    document.getElementById("streak-display").textContent = "0";
    document.getElementById("timer").textContent = timeLimit;
    document.getElementById("timer").classList.remove("warning", "danger");
    document.getElementById("timer-bar").style.width = "100%";
    document.getElementById("timer-bar").classList.remove("low");

    showScreen("game-screen");
    generateProblem();

    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 100);
  }

  function endGame() {
    gameActive = false;
    clearInterval(timerInterval);

    const total = correctCount + wrongCount;
    const accuracy = total > 0 ? Math.round((correctCount / total) * 100) : 0;

    document.getElementById("final-score").textContent = score;
    document.getElementById("stat-correct").textContent = correctCount;
    document.getElementById("stat-wrong").textContent = wrongCount;
    document.getElementById("stat-accuracy").textContent = accuracy + "%";
    document.getElementById("stat-best-streak").textContent = bestStreak;

    const isHigh = saveScore(score);
    document.getElementById("high-score-badge").style.display = isHigh ? "inline-block" : "none";

    if (accuracy >= 90 && correctCount >= 5) spawnConfetti();

    showScreen("results-screen");
  }

  /* Confetti */
  function spawnConfetti() {
    const colors = ["#6c5ce7", "#00cec9", "#fd79a8", "#fdcb6e", "#00b894", "#e17055"];
    for (let i = 0; i < 50; i++) {
      const el = document.createElement("div");
      el.style.cssText =
        "position:fixed;width:" + (Math.random() * 8 + 5) + "px;height:" + (Math.random() * 8 + 5) + "px;" +
        "left:" + (Math.random() * 100) + "%;top:-10px;z-index:200;pointer-events:none;" +
        "background:" + colors[Math.floor(Math.random() * colors.length)] + ";" +
        "border-radius:" + (Math.random() > 0.5 ? "50%" : "2px") + ";" +
        "animation:confettiFall " + (Math.random() * 2 + 1.5) + "s linear " + (Math.random() * 0.5) + "s forwards;";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  /* High scores */
  function getScores() {
    try {
      return JSON.parse(localStorage.getItem("mathblitz_scores") || "[]");
    } catch (_) {
      return [];
    }
  }

  function saveScore(s) {
    const scores = getScores();
    scores.push({
      score: s,
      difficulty: difficulty,
      ops: selectedOps.join(""),
      time: timeLimit,
      correct: correctCount,
      date: new Date().toLocaleDateString(),
    });
    scores.sort((a, b) => b.score - a.score);
    if (scores.length > 10) scores.length = 10;
    localStorage.setItem("mathblitz_scores", JSON.stringify(scores));
    return scores[0].score === s && s > 0;
  }

  function renderHighScores() {
    const scores = getScores();
    const list = document.getElementById("menu-scores");
    const noScores = document.getElementById("no-scores");
    list.innerHTML = "";

    if (scores.length === 0) {
      noScores.style.display = "block";
      return;
    }
    noScores.style.display = "none";

    scores.forEach((s, i) => {
      const li = document.createElement("li");
      li.innerHTML =
        '<span class="rank">#' + (i + 1) + '</span>' +
        '<span class="score-info">' + s.difficulty + " \u00b7 " + s.time + "s \u00b7 " + s.correct + ' correct</span>' +
        '<span class="score-pts">' + s.score + "</span>";
      list.appendChild(li);
    });
  }

  function goMenu() {
    showScreen("menu-screen");
    renderHighScores();
  }

  /* Keyboard */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && gameActive) {
      e.preventDefault();
      submit();
    }
  });

  /* Init */
  createParticles();
  renderHighScores();

  return { start, submit, setDifficulty, toggleOp, setTime, goMenu };
})();
