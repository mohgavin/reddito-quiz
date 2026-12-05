/**
 * quiz.js — a small, dependency-free "Krillion-style" daily quiz engine.
 *
 * Renders into #quiz inside the white box. Static data only (quiz-data.js).
 */
(function () {
  "use strict";

  var QUESTIONS = (window.QUIZ_QUESTIONS || []).slice();
  var LETTERS = ["A", "B", "C", "D", "E", "F"];
  var PASS_RATIO = 0.7; // 70% to "pass" the daily quiz

  var root = document.getElementById("quiz");
  if (!root) return;

  var mascot = document.getElementById("mascot");
  var moodTimer = null;

  // ---- mascot reactions ----------------------------------------------------
  function setMood(mood) {
    if (!mascot) return;
    mascot.classList.remove("is-happy", "is-sad");
    if (mood) {
      void mascot.offsetWidth; // force reflow so the CSS animation replays
      mascot.classList.add(mood === "happy" ? "is-happy" : "is-sad");
    }
  }

  function burst(mood) {
    if (!mascot) return;
    var happy = mood === "happy";
    var glyphs = happy
      ? ["♥", "★", "✦", "♥", "✧", "★"]
      : ["💧", "✖", "!", "💧", "✖", "!"];
    for (var i = 0; i < 6; i++) {
      var p = document.createElement("span");
      p.className = "particle";
      p.textContent = glyphs[i % glyphs.length];
      var dx = Math.random() * 90 - 45;
      var dy = happy ? -(35 + Math.random() * 45) : 35 + Math.random() * 45;
      p.style.setProperty("--dx", dx.toFixed(0) + "px");
      p.style.setProperty("--dy", dy.toFixed(0) + "px");
      p.style.left = "50%";
      p.style.top = "45%";
      if (!happy) p.style.color = "#3a86ff";
      mascot.appendChild(p);
      removeLater(p, 950);
    }
  }

  function removeLater(node, ms) {
    setTimeout(function () {
      if (node && node.parentNode) node.parentNode.removeChild(node);
    }, ms);
  }

  function react(correct) {
    setMood(correct ? "happy" : "sad");
    burst(correct ? "happy" : "sad");
    if (moodTimer) clearTimeout(moodTimer);
    moodTimer = setTimeout(function () {
      setMood(null);
    }, 1500);
  }

  // ---- fit-to-box: scale the quiz so it always fits (never scrolls) --------
  var fitBox = root.parentElement;

  function fitQuiz() {
    if (!fitBox) return;
    root.style.transform = "none"; // measure natural size first
    var cs = window.getComputedStyle(fitBox);
    var padY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
    var padX = parseFloat(cs.paddingLeft) + parseFloat(cs.paddingRight);
    var availH = fitBox.clientHeight - padY;
    var availW = fitBox.clientWidth - padX;
    var natH = root.offsetHeight;
    var natW = root.offsetWidth;
    if (!natH || !natW || availH <= 0 || availW <= 0) return;
    // The box hugs its content, so only ever shrink to fit when space is tight.
    var scale = Math.min(availH / natH, availW / natW, 1);
    scale = Math.max(0.25, scale);
    if (scale < 0.999) {
      root.style.transform = "scale(" + scale.toFixed(4) + ")";
    }
  }

  function scheduleFit() {
    window.requestAnimationFrame(function () {
      fitQuiz();
      window.requestAnimationFrame(fitQuiz);
    });
  }

  window.addEventListener("resize", scheduleFit);
  if (window.ResizeObserver && fitBox) {
    new ResizeObserver(scheduleFit).observe(fitBox);
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () {
      fitQuiz();
    });
  }

  var state = {
    index: 0,
    score: 0,
    locked: false,
    answers: [], // { chosen, correct }
  };

  // ---- helpers -------------------------------------------------------------
  function todayLabel() {
    var d = new Date();
    return d.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  function el(tag, className, html) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (html !== undefined) node.innerHTML = html;
    return node;
  }

  function clear() {
    root.innerHTML = "";
  }

  function topBar() {
    var top = el("div", "quiz__top");
    var wrap = el("div", "quiz__brandwrap");
    wrap.appendChild(
      el("div", "quiz__brand", '<span class="bolt">⚡</span> Krillion Daily Quiz')
    );
    wrap.appendChild(el("div", "quiz__date", todayLabel()));
    top.appendChild(wrap);
    return top;
  }

  function statBox(big, small) {
    var b = el("div", "quiz-result__stat");
    b.appendChild(el("strong", null, big));
    b.appendChild(el("span", null, small));
    return b;
  }

  // ---- start screen --------------------------------------------------------
  function renderStart() {
    clear();
    setMood(null);
    root.appendChild(topBar());
    root.appendChild(el("h1", "quiz__heading", "Daily Quiz"));
    root.appendChild(
      el(
        "p",
        "quiz__sub",
        QUESTIONS.length +
          " questions about Indonesia. Answer them all before midnight — come back tomorrow for a fresh set."
      )
    );

    var card = el("div", "quiz-result__grid");
    card.appendChild(statBox(QUESTIONS.length + "", "questions"));
    card.appendChild(statBox("70%", "to pass"));
    card.appendChild(statBox("1x", "per day"));
    root.appendChild(card);

    var actions = el("div", "quiz__actions");
    var start = el("button", "qbtn", "Start quiz");
    start.type = "button";
    start.addEventListener("click", function () {
      state = { index: 0, score: 0, locked: false, answers: [] };
      renderQuestion();
    });
    actions.appendChild(start);
    root.appendChild(actions);
    scheduleFit();
  }

  // ---- question screen -----------------------------------------------------
  function renderQuestion() {
    clear();
    setMood(null);
    state.locked = false;

    var q = QUESTIONS[state.index];

    root.appendChild(topBar());
    root.appendChild(el("h1", "quiz__heading", "Daily Quiz"));
    root.appendChild(el("p", "quiz__sub", "Pilih jawaban yang paling tepat."));

    // progress
    var pct = Math.round((state.index / QUESTIONS.length) * 100);
    var bar = el("div", "quiz__progress", "<i></i>");
    root.appendChild(bar);
    bar.firstChild.style.width = pct + "%";

    var counter = el("div", "quiz__counter");
    counter.appendChild(
      el("span", null, "Question " + (state.index + 1) + " of " + QUESTIONS.length)
    );
    counter.appendChild(el("span", null, "Score: " + state.score));
    root.appendChild(counter);

    root.appendChild(el("p", "quiz__question", q.q));

    var options = el("div", "quiz__options");
    q.options.forEach(function (text, i) {
      var btn = el("button", "opt");
      btn.type = "button";
      btn.appendChild(el("span", "opt__key", LETTERS[i]));
      btn.appendChild(el("span", "opt__text", text));
      btn.addEventListener("click", function () {
        chooseOption(i, btn);
      });
      options.appendChild(btn);
    });
    root.appendChild(options);

    var feedback = el("div", "quiz__feedback");
    feedback.id = "quizFeedback";
    root.appendChild(feedback);

    var actions = el("div", "quiz__actions");
    var next = el("button", "qbtn", "Next");
    next.type = "button";
    next.id = "quizNext";
    next.disabled = true;
    next.addEventListener("click", nextQuestion);
    actions.appendChild(next);
    root.appendChild(actions);
    scheduleFit();
  }

  function chooseOption(i, btn) {
    if (state.locked) return;
    state.locked = true;

    var q = QUESTIONS[state.index];
    var correct = i === q.answer;
    if (correct) state.score += 1;
    state.answers.push({ chosen: i, correct: correct });

    var buttons = root.querySelectorAll(".opt");
    buttons.forEach(function (b, idx) {
      b.disabled = true;
      if (idx === q.answer) {
        b.classList.add("is-correct");
        b.appendChild(el("span", "opt__mark", "✓"));
      } else if (idx === i) {
        b.classList.add("is-wrong");
        b.appendChild(el("span", "opt__mark", "✕"));
      } else {
        b.classList.add("is-muted");
      }
    });

    var feedback = root.querySelector("#quizFeedback");
    feedback.className = "quiz__feedback show " + (correct ? "ok" : "no");
    feedback.innerHTML =
      "<b>" +
      (correct ? "Correct!" : "Not quite.") +
      "</b> " +
      (q.explanation || "");

    react(correct);

    var next = root.querySelector("#quizNext");
    next.disabled = false;
    next.textContent =
      state.index === QUESTIONS.length - 1 ? "See results" : "Next";
    next.focus();
  }

  function nextQuestion() {
    if (!state.locked) return;
    if (state.index < QUESTIONS.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      renderResult();
    }
  }

  // ---- result screen -------------------------------------------------------
  function renderResult() {
    clear();
    var total = QUESTIONS.length;
    var score = state.score;
    var pct = Math.round((score / total) * 100);
    var passed = score / total >= PASS_RATIO;

    setMood(passed ? "happy" : "sad");
    burst(passed ? "happy" : "sad");

    root.appendChild(topBar());
    root.appendChild(el("h1", "quiz__heading", "Daily Quiz — Results"));

    var res = el("div", "quiz-result");
    res.appendChild(el("div", "quiz-result__badge", score + "/" + total));
    res.appendChild(
      el("h2", "quiz-result__title", passed ? "Great job! 🎉" : "Good try! 💪")
    );
    res.appendChild(
      el(
        "p",
        "quiz-result__msg",
        passed
          ? "You beat the daily quiz. Come back tomorrow for a new challenge."
          : "You need 70% to pass. Review the answers and try the next set tomorrow."
      )
    );

    var grid = el("div", "quiz-result__grid");
    grid.appendChild(statBox(pct + "%", "accuracy"));
    grid.appendChild(statBox(score + "", "correct"));
    grid.appendChild(statBox(total - score + "", "missed"));
    res.appendChild(grid);

    // review list
    var review = el("div", "quiz-result__review");
    review.appendChild(el("h4", null, "Review"));
    QUESTIONS.forEach(function (q, i) {
      var a = state.answers[i] || {};
      var ok = a.correct;
      var item = el("div", "review-item " + (ok ? "ok" : "no"));
      item.appendChild(el("span", "tag", ok ? "✓" : "✕"));
      var body = el("div");
      body.innerHTML =
        q.q +
        "<br /><b>Answer:</b> " +
        q.options[q.answer] +
        (ok ? "" : "<br /><b>You picked:</b> " + q.options[a.chosen]);
      item.appendChild(body);
      review.appendChild(item);
    });
    res.appendChild(review);

    var actions = el("div", "quiz-result__actions");
    var again = el("button", "qbtn", "Play again");
    again.type = "button";
    again.addEventListener("click", function () {
      state = { index: 0, score: 0, locked: false, answers: [] };
      renderQuestion();
    });
    var home = el("button", "qbtn qbtn--ghost", "Back to start");
    home.type = "button";
    home.addEventListener("click", renderStart);
    actions.appendChild(again);
    actions.appendChild(home);
    res.appendChild(actions);

    root.appendChild(res);
    scheduleFit();
  }

  // ---- boot ----------------------------------------------------------------
  if (QUESTIONS.length === 0) {
    root.appendChild(el("p", "quiz__sub", "No questions available."));
  } else {
    renderStart();
  }
})();

