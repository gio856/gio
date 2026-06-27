const Game = (() => {
  /* State */
  let mode = "output";
  let language = "python";
  let difficulty = "beginner";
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
      const s = JSON.parse(localStorage.getItem("codequest_state") || "{}");
      totalScore = s.totalScore || 0;
      playerLevel = s.playerLevel || 1;
      bestStreak = s.bestStreak || 0;
    } catch (_) {}
    updateMenuStats();
  }

  function saveState() {
    localStorage.setItem(
      "codequest_state",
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

  /* Language */
  function setLanguage(lang) {
    language = lang;
    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.lang === lang);
    });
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
    if (difficulty === "beginner") return 35;
    if (difficulty === "intermediate") return 30;
    return 25;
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
    const modes = mode === "mixed" ? ["output", "debug", "fill"] : [mode];

    for (let i = 0; i < QUESTIONS_PER_ROUND; i++) {
      const m = modes[i % modes.length];
      const pool = getQuestionPool(m);
      if (pool && pool.length > 0) {
        const q = { ...pool[i % pool.length], mode: m };
        questions.push(q);
      }
    }
    questions = shuffle(questions);
  }

  function getQuestionPool(m) {
    const bank = CodingQuestions[m];
    if (!bank) return [];
    const langBank = bank[language];
    if (!langBank) return [];
    return langBank[difficulty] || [];
  }

  /* Syntax highlighting */
  function highlightCode(code, lang, bugLine, blankLine) {
    const lines = code.split("\n");
    return lines
      .map((line, idx) => {
        const lineNum = '<span class="line-num">' + (idx + 1) + "</span>";
        let highlighted = escapeHtml(line);
        highlighted = applySyntaxHighlighting(highlighted, lang);

        if (blankLine !== undefined && idx === blankLine) {
          highlighted = highlighted.replace(/_____/g, '<span class="blank">???</span>');
        }

        if (bugLine !== undefined && idx === bugLine) {
          return lineNum + '<span class="bug-line">' + highlighted + "</span>";
        }
        return lineNum + highlighted;
      })
      .join("\n");
  }

  function escapeHtml(text) {
    return text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function applySyntaxHighlighting(line, lang) {
    if (lang === "python") {
      line = line.replace(
        /\b(def|class|return|if|elif|else|for|while|in|import|from|as|with|try|except|finally|raise|yield|lambda|pass|break|continue|and|or|not|is|True|False|None|nonlocal|global|async|await)\b/g,
        '<span class="kw">$1</span>'
      );
      line = line.replace(
        /\b(print|len|range|int|str|float|list|dict|set|tuple|type|isinstance|enumerate|zip|map|filter|sorted|open|input|super)\b(?=\()/g,
        '<span class="bi">$1</span>'
      );
    } else {
      line = line.replace(
        /\b(const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|this|class|extends|import|export|from|async|await|try|catch|finally|throw|typeof|instanceof|of|in|true|false|null|undefined|yield|get|set)\b/g,
        '<span class="kw">$1</span>'
      );
      line = line.replace(
        /\b(console|Math|Array|Object|String|Number|JSON|Promise|Map|Set|setTimeout|setInterval|clearTimeout|clearInterval|fetch|parseInt|parseFloat|isNaN|require)\b/g,
        '<span class="bi">$1</span>'
      );
      line = line.replace(
        /\.(log|push|pop|shift|unshift|map|filter|reduce|forEach|find|findIndex|includes|indexOf|slice|splice|join|split|replace|match|keys|values|entries|assign|freeze|parse|stringify|then|catch|resolve|reject|sort|reverse|flat|fill|from|toString|length)\b/g,
        '.<span class="fn">$1</span>'
      );
    }

    /* Strings */
    line = line.replace(
      /(f?)("""[\s\S]*?"""|'''[\s\S]*?'''|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)/g,
      '<span class="str">$1$2</span>'
    );

    /* Numbers */
    line = line.replace(
      /\b(\d+\.?\d*)\b/g,
      '<span class="num">$1</span>'
    );

    /* Comments */
    line = line.replace(
      /(#.*)$/g,
      '<span class="cm">$1</span>'
    );
    line = line.replace(
      /(\/\/.*)$/g,
      '<span class="cm">$1</span>'
    );

    /* Operators */
    line = line.replace(
      /(\+\+|--|\*\*|===|!==|==|!=|&lt;=|&gt;=|=&gt;|&amp;&amp;|\|\||[+\-*/%](?!=))/g,
      '<span class="op">$1</span>'
    );

    return line;
  }

  /* Display question */
  function showQuestion() {
    const q = questions[currentQ];
    document.getElementById("game-question-num").textContent =
      "Q: " + (currentQ + 1) + "/" + QUESTIONS_PER_ROUND;

    const container = document.getElementById("question-container");
    container.classList.remove("hidden");
    container.style.animation = "none";
    container.offsetHeight; /* force reflow */
    container.style.animation = "slideUp 0.4s ease";

    /* Badge */
    const badge = document.getElementById("question-badge");
    badge.className = "question-badge";
    if (q.mode === "output") {
      badge.textContent = "OUTPUT";
      badge.classList.add("badge-output");
    } else if (q.mode === "debug") {
      badge.textContent = "BUG HUNTER";
      badge.classList.add("badge-debug");
    } else {
      badge.textContent = "COMPLETE";
      badge.classList.add("badge-fill");
    }

    /* Language badge */
    const langBadge = document.getElementById("lang-badge");
    langBadge.textContent = language === "python" ? "Python" : "JavaScript";

    /* Filename */
    const filename = document.getElementById("code-filename");
    filename.textContent = language === "python" ? "script.py" : "script.js";

    /* Prompt */
    document.getElementById("question-prompt").textContent = q.question;

    /* Code */
    const codeEl = document.getElementById("code-content");
    codeEl.innerHTML = highlightCode(
      q.code,
      language,
      q.bugLine,
      q.blankLine
    );

    /* Answers */
    renderAnswers(q);

    questionStartTime = Date.now();
    startTimer();
  }

  function renderAnswers(q) {
    const container = document.getElementById("answers-grid");
    container.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    q.answers.forEach((ans, i) => {
      const btn = document.createElement("button");
      btn.className = "answer-btn";
      btn.innerHTML =
        '<span class="answer-letter">' +
        letters[i] +
        '</span><span class="answer-text">' +
        escapeHtml(ans) +
        "</span>";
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

    const btns = document
      .getElementById("answers-grid")
      .querySelectorAll(".answer-btn");

    btns.forEach((btn, i) => {
      btn.classList.add("disabled");
      if (i === q.correct) btn.classList.add("correct");
      if (i === index && !isCorrect) btn.classList.add("wrong");
    });

    let points = 0;
    if (isCorrect) {
      const base =
        difficulty === "beginner" ? 10 : difficulty === "intermediate" ? 20 : 35;
      const timeBonus = Math.round(Math.max(0, timeLeft) * 2);
      const streakBonus = Math.min(streak, 5) * 5;
      points = base + timeBonus + streakBonus;
      score += points;
      streak++;
      roundStreak = Math.max(roundStreak, streak);
      bestStreak = Math.max(bestStreak, streak);
      showXPPopup(points);
    } else {
      streak = 0;
    }

    document.getElementById("game-score").textContent = "XP: " + score;
    document.getElementById("game-streak").textContent = "\u{1F525} " + streak;

    answers.push({
      correct: isCorrect,
      question: q,
      selected: index,
      timeTaken,
      points,
    });

    if (isCorrect) {
      showFeedback(true, pickCelebration(), q.explanation);
    } else {
      showFeedback(false, "Not quite!", q.explanation);
    }
  }

  function pickCelebration() {
    const msgs = [
      "Correct!",
      "Nailed it!",
      "Clean code!",
      "No bugs here!",
      "Ship it!",
      "Compiled!",
      "Tests pass!",
    ];
    return pick(msgs);
  }

  /* Feedback */
  function showFeedback(success, text, explanation) {
    const fb = document.getElementById("feedback");
    fb.classList.remove("hidden");
    document.getElementById("feedback-icon").textContent = success
      ? "\u2705"
      : "\u274C";
    document.getElementById("feedback-text").textContent = text;
    document.getElementById("feedback-explanation").textContent =
      explanation || "";

    setTimeout(
      () => {
        fb.classList.add("hidden");
        currentQ++;
        if (currentQ >= QUESTIONS_PER_ROUND) {
          endRound();
        } else {
          showQuestion();
        }
      },
      success ? 1400 : 2200
    );
  }

  /* XP Popup */
  function showXPPopup(pts) {
    const el = document.createElement("div");
    el.className = "xp-popup";
    el.textContent = "+" + pts + " XP";
    el.style.left = Math.random() * 60 + 20 + "%";
    el.style.top = "50%";
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  /* End round */
  function endRound() {
    stopTimer();
    totalScore += score;
    playerLevel = Math.floor(totalScore / 150) + 1;
    saveState();

    const correctCount = answers.filter((a) => a.correct).length;
    const pct = (correctCount / QUESTIONS_PER_ROUND) * 100;
    const avgTime = (
      answers.reduce((s, a) => s + a.timeTaken, 0) / QUESTIONS_PER_ROUND
    ).toFixed(1);

    let grade, title;
    if (pct >= 90) {
      grade = "\u{1F31F}";
      title = "Code Master!";
      spawnConfetti();
    } else if (pct >= 70) {
      grade = "\u{1F3C6}";
      title = "Senior Dev!";
    } else if (pct >= 50) {
      grade = "\u{1F4BB}";
      title = "Getting There!";
    } else {
      grade = "\u{1F4AA}";
      title = "Keep Coding!";
    }

    document.getElementById("results-title").textContent = title;
    document.getElementById("results-grade").textContent = grade;
    document.getElementById("result-score").textContent = score;
    document.getElementById("result-correct").textContent =
      correctCount + "/" + QUESTIONS_PER_ROUND;
    document.getElementById("result-streak").textContent = roundStreak;
    document.getElementById("result-time").textContent = avgTime + "s";

    const review = document.getElementById("results-review");
    review.innerHTML = "";
    answers.forEach((a, i) => {
      if (!a.correct) {
        const div = document.createElement("div");
        div.className = "review-item review-wrong";
        div.innerHTML =
          '<span class="review-icon">\u274C</span><span>Q' +
          (i + 1) +
          ": " +
          escapeHtml(a.question.question) +
          " \u2014 " +
          escapeHtml(a.question.answers[a.question.correct]) +
          "</span>";
        review.appendChild(div);
      }
    });

    updateMenuStats();
    showScreen("results-screen");
  }

  /* Confetti */
  function spawnConfetti() {
    const colors = [
      "#00d2ff",
      "#a855f7",
      "#22d3ee",
      "#10b981",
      "#f59e0b",
      "#ef4444",
    ];
    for (let i = 0; i < 60; i++) {
      const el = document.createElement("div");
      el.className = "confetti-piece";
      el.style.left = Math.random() * 100 + "%";
      el.style.top = "-10px";
      el.style.backgroundColor = pick(colors);
      el.style.animationDuration = Math.random() * 2 + 1.5 + "s";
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
    document.getElementById("game-score").textContent = "XP: 0";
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
    const colors = ["#00d2ff", "#a855f7", "#22d3ee", "#10b981"];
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

    const keyMap = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
    const idx = keyMap[e.key.toLowerCase()];
    if (idx !== undefined) {
      const btns = document
        .getElementById("answers-grid")
        .querySelectorAll(".answer-btn");
      if (btns[idx] && !btns[idx].classList.contains("disabled")) {
        selectAnswer(idx);
      }
    }
  });

  /* Helpers */
  function rand(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* Init */
  createParticles();
  loadState();

  return { startMode, setLanguage, setDifficulty, goHome, playAgain };
})();
