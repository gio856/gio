const Game = (() => {
  /* State */
  let mode = "math";
  let difficulty = "easy";
  let questions = [];
  let currentQ = 0;
  let score = 0;
  let streak = 0;
  let bestStreak = 0;
  let roundStreak = 0;
  let totalScore = 0;
  let playerLevel = 1;
  let answers = [];
  let timerInterval = null;
  let timeLeft = 0;
  let questionStartTime = 0;
  const QUESTIONS_PER_ROUND = 10;

  /* Persistence */
  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem("brainquest_state") || "{}");
      totalScore = s.totalScore || 0;
      playerLevel = s.playerLevel || 1;
      bestStreak = s.bestStreak || 0;
    } catch (_) {}
    updateMenuStats();
  }

  function saveState() {
    localStorage.setItem(
      "brainquest_state",
      JSON.stringify({ totalScore, playerLevel, bestStreak })
    );
  }

  function updateMenuStats() {
    document.getElementById("total-score").textContent = totalScore;
    document.getElementById("player-level").textContent = playerLevel;
    document.getElementById("best-streak").textContent = bestStreak;
  }

  /* Screens */
  function showScreen(id) {
    document.querySelectorAll(".screen").forEach((s) => {
      s.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
  }

  /* Difficulty */
  function setDifficulty(d) {
    difficulty = d;
    document.querySelectorAll(".diff-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.diff === d);
    });
  }

  /* Timer */
  function getTimeLimit() {
    if (difficulty === "easy") return 30;
    if (difficulty === "medium") return 25;
    return 20;
  }

  function startTimer() {
    clearInterval(timerInterval);
    timeLeft = getTimeLimit();
    const bar = document.getElementById("timer-fill");
    bar.classList.remove("low");
    bar.style.width = "100%";

    timerInterval = setInterval(() => {
      timeLeft -= 0.1;
      const pct = Math.max(0, (timeLeft / getTimeLimit()) * 100);
      bar.style.width = pct + "%";
      if (pct < 30) bar.classList.add("low");
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        handleTimeout();
      }
    }, 100);
  }

  function stopTimer() {
    clearInterval(timerInterval);
  }

  function handleTimeout() {
    const q = questions[currentQ];
    answers.push({ correct: false, question: q, selected: -1, timeTaken: getTimeLimit() });
    streak = 0;
    document.getElementById("game-streak").textContent = "\u{1F525} " + streak;
    showFeedback(false, "Time's up!", q.explanation);
  }

  /* Generate questions */
  function generateQuestions() {
    questions = [];
    for (let i = 0; i < QUESTIONS_PER_ROUND; i++) {
      if (mode === "math") {
        questions.push({ type: "math", ...QuestionBank.math[difficulty].generate() });
      } else if (mode === "science") {
        const pool = QuestionBank.science[difficulty];
        questions.push({ type: "science", ...pool[i % pool.length] });
      } else {
        if (i % 2 === 0) {
          questions.push({ type: "math", ...QuestionBank.math[difficulty].generate() });
        } else {
          const pool = QuestionBank.science[difficulty];
          questions.push({ type: "science", ...pool[Math.floor(i / 2) % pool.length] });
        }
      }
    }
    if (mode === "science" || mode === "mixed") {
      questions = shuffle(questions);
    }
  }

  /* Display question */
  function showQuestion() {
    const q = questions[currentQ];
    document.getElementById("game-question-num").textContent = `Q: ${currentQ + 1}/${QUESTIONS_PER_ROUND}`;

    const mathC = document.getElementById("math-container");
    const sciC = document.getElementById("science-container");
    mathC.classList.add("hidden");
    sciC.classList.add("hidden");

    if (q.type === "math") {
      mathC.classList.remove("hidden");
      document.getElementById("math-context").textContent = q.context || "";
      document.getElementById("math-question").textContent = q.question;
      renderAnswers("math-answers", q);
    } else {
      sciC.classList.remove("hidden");
      document.getElementById("science-passage").textContent = q.passage || "";
      document.getElementById("science-question").textContent = q.question;
      renderAnswers("science-answers", q);
    }

    questionStartTime = Date.now();
    startTimer();
  }

  function renderAnswers(containerId, q) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.answers.forEach((ans, i) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.innerHTML = `<span class="answer-letter">${letters[i]}</span> ${ans}`;
      btn.addEventListener("click", () => selectAnswer(i));
      container.appendChild(btn);
    });
  }

  /* Answer handling */
  function selectAnswer(index) {
    stopTimer();
    const q = questions[currentQ];
    const timeTaken = (Date.now() - questionStartTime) / 1000;
    const isCorrect = index === q.correct;

    const containerId = q.type === "math" ? "math-answers" : "science-answers";
    const btns = document.getElementById(containerId).querySelectorAll(".answer-btn");

    btns.forEach((btn, i) => {
      btn.classList.add("disabled");
      if (i === q.correct) btn.classList.add("correct");
      if (i === index && !isCorrect) btn.classList.add("wrong");
    });

    let points = 0;
    if (isCorrect) {
      const base = difficulty === "easy" ? 10 : difficulty === "medium" ? 15 : 25;
      const timeBonus = Math.round(Math.max(0, timeLeft) * 2);
      const streakBonus = Math.min(streak, 5) * 3;
      points = base + timeBonus + streakBonus;
      score += points;
      streak++;
      roundStreak = Math.max(roundStreak, streak);
      bestStreak = Math.max(bestStreak, streak);
      showXPPopup(points);
    } else {
      streak = 0;
    }

    document.getElementById("game-score").textContent = "Score: " + score;
    document.getElementById("game-streak").textContent = "\u{1F525} " + streak;

    answers.push({ correct: isCorrect, question: q, selected: index, timeTaken, points });

    if (isCorrect) {
      showFeedback(true, pickCelebration(), q.explanation);
    } else {
      showFeedback(false, "Not quite!", q.explanation);
    }
  }

  function pickCelebration() {
    const msgs = ["Correct!", "Well done!", "Nice!", "Brilliant!", "Exactly!", "You got it!", "Great job!"];
    return pick(msgs);
  }

  /* Feedback */
  function showFeedback(success, text, explanation) {
    const fb = document.getElementById("feedback");
    fb.classList.remove("hidden");
    document.getElementById("feedback-icon").textContent = success ? "\u2705" : "\u274C";
    document.getElementById("feedback-text").textContent = text;
    document.getElementById("feedback-explanation").textContent = explanation || "";

    setTimeout(() => {
      fb.classList.add("hidden");
      currentQ++;
      if (currentQ >= QUESTIONS_PER_ROUND) {
        endRound();
      } else {
        showQuestion();
      }
    }, success ? 1400 : 2200);
  }

  /* XP Popup */
  function showXPPopup(pts) {
    const el = document.createElement("div");
    el.className = "xp-popup";
    el.textContent = "+" + pts;
    el.style.left = Math.random() * 60 + 20 + "%";
    el.style.top = "50%";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  /* End round */
  function endRound() {
    stopTimer();
    totalScore += score;
    playerLevel = Math.floor(totalScore / 100) + 1;
    saveState();

    const correctCount = answers.filter((a) => a.correct).length;
    const pct = (correctCount / QUESTIONS_PER_ROUND) * 100;
    const avgTime = (answers.reduce((s, a) => s + a.timeTaken, 0) / QUESTIONS_PER_ROUND).toFixed(1);

    let grade, title;
    if (pct >= 90) { grade = "\u{1F31F}"; title = "Amazing!"; spawnConfetti(); }
    else if (pct >= 70) { grade = "\u{1F3C6}"; title = "Great Work!"; }
    else if (pct >= 50) { grade = "\u{1F44D}"; title = "Good Effort!"; }
    else { grade = "\u{1F4AA}"; title = "Keep Practicing!"; }

    document.getElementById("results-title").textContent = title;
    document.getElementById("results-grade").textContent = grade;
    document.getElementById("result-score").textContent = score;
    document.getElementById("result-correct").textContent = correctCount + "/" + QUESTIONS_PER_ROUND;
    document.getElementById("result-streak").textContent = roundStreak;
    document.getElementById("result-time").textContent = avgTime + "s";

    const review = document.getElementById("results-review");
    review.innerHTML = "";
    answers.forEach((a, i) => {
      if (!a.correct) {
        const div = document.createElement("div");
        div.className = "review-item review-wrong";
        div.innerHTML = `<span class="review-icon">\u274C</span><span>Q${i + 1}: ${a.question.question} \u2014 Answer: ${a.question.answers[a.question.correct]}</span>`;
        review.appendChild(div);
      }
    });

    updateMenuStats();
    showScreen("results-screen");
  }

  /* Confetti */
  function spawnConfetti() {
    const colors = ["#6c5ce7", "#00cec9", "#fd79a8", "#fdcb6e", "#00b894", "#e17055"];
    for (let i = 0; i < 50; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "%";
      el.style.top = "-10px";
      el.style.backgroundColor = pick(colors);
      el.style.animationDuration = (Math.random() * 2 + 1.5) + "s";
      el.style.animationDelay = Math.random() * 0.5 + "s";
      el.style.width = rand(6, 12) + "px";
      el.style.height = rand(6, 12) + "px";
      el.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
      document.body.appendChild(el);
      setTimeout(() => el.remove(), 4000);
    }
  }

  /* Start mode */
  function startMode(m) {
    mode = m;
    score = 0;
    streak = 0;
    roundStreak = 0;
    currentQ = 0;
    answers = [];
    document.getElementById("game-score").textContent = "Score: 0";
    document.getElementById("game-streak").textContent = "\u{1F525} 0";
    generateQuestions();
    showScreen("game-screen");
    showQuestion();
  }

  function playAgain() {
    startMode(mode);
  }

  function goHome() {
    stopTimer();
    updateMenuStats();
    showScreen("menu-screen");
  }

  /* Particles */
  function createParticles() {
    const container = document.getElementById("particles");
    const colors = ["#6c5ce7", "#00cec9", "#fd79a8", "#fdcb6e"];
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.width = p.style.height = rand(3, 8) + "px";
      p.style.backgroundColor = pick(colors);
      p.style.animationDuration = rand(8, 20) + "s";
      p.style.animationDelay = rand(0, 10) + "s";
      container.appendChild(p);
    }
  }

  /* Keyboard support */
  document.addEventListener("keydown", (e) => {
    const gameScreen = document.getElementById("game-screen");
    if (!gameScreen.classList.contains("active")) return;
    const fb = document.getElementById("feedback");
    if (!fb.classList.contains("hidden")) return;

    const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 };
    const idx = keyMap[e.key.toLowerCase()];
    if (idx !== undefined) {
      const q = questions[currentQ];
      const containerId = q.type === "math" ? "math-answers" : "science-answers";
      const btns = document.getElementById(containerId).querySelectorAll(".answer-btn");
      if (btns[idx] && !btns[idx].classList.contains("disabled")) {
        selectAnswer(idx);
      }
    }
  });

  /* Init */
  createParticles();
  loadState();

  return { startMode, setDifficulty, goHome, playAgain };
})();
