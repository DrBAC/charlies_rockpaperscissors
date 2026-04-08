let mode = null;
let p1Pick = null;
let p2Pick = null;
let pendingResult = null;  // stores server response until reveal

// ─── Game flow ────────────────────────────────────────────────────────────────

function startGame(selectedMode) {
  mode = selectedMode;
  p1Pick = null;
  p2Pick = null;
  pendingResult = null;

  show("game-screen");
  hide("mode-screen");
  hide("result-section");
  hide("p2-section");
  hide("cover-screen");
  hide("reveal-screen");
  show("p1-section");

  document.getElementById("mode-label").textContent =
    mode === "solo" ? "1 Player — vs Computer" : "2 Players";
  document.getElementById("p1-label").textContent = "Player 1";
  document.getElementById("p2-label").textContent =
    mode === "solo" ? "Computer" : "Player 2";

  clearSelections();
}

function pick(player, choice) {
  if (player === "p1") {
    p1Pick = choice;

    if (mode === "solo") {
      submitRound();
    } else {
      // Pass-and-cover: hide everything, show cover screen
      hide("p1-section");
      show("cover-screen");
    }
  } else {
    p2Pick = choice;
    submitRound();
  }
}

function revealP2Turn() {
  // P2 is now holding the device — show their choice screen
  hide("cover-screen");
  show("p2-section");
  clearSelections("p2-section");
}

async function submitRound() {
  const body = { mode, p1: p1Pick };
  if (mode === "versus") body.p2 = p2Pick;

  const res = await fetch("/play", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  pendingResult = await res.json();

  // Update scoreboard immediately (scores are committed server-side)
  document.getElementById("score-p1").textContent = pendingResult.scores.p1;
  document.getElementById("score-p2").textContent = pendingResult.scores.p2;
  document.getElementById("score-ties").textContent = pendingResult.scores.ties;

  hide("p1-section");
  hide("p2-section");

  if (mode === "versus") {
    // Show suspense reveal screen
    show("reveal-screen");
  } else {
    // Solo: reveal immediately
    showResult(pendingResult);
  }
}

function revealResult() {
  hide("reveal-screen");
  showResult(pendingResult);
}

function showResult(data) {
  document.getElementById("show-p1").textContent = data.p1_emoji;
  document.getElementById("show-p2").textContent = data.p2_emoji;

  const p2Name = mode === "solo" ? "Computer" : "Player 2";
  let msg = "";
  if (data.winner === "tie")      msg = "It's a tie!";
  else if (data.winner === "p1")  msg = "Player 1 wins!";
  else                            msg = `${p2Name} wins!`;

  document.getElementById("result-text").textContent = msg;
  show("result-section");
}

function nextRound() {
  p1Pick = null;
  p2Pick = null;
  pendingResult = null;
  hide("result-section");
  hide("reveal-screen");
  show("p1-section");
  clearSelections();
}

async function resetScores() {
  await fetch("/reset", { method: "POST" });
  document.getElementById("score-p1").textContent = "0";
  document.getElementById("score-p2").textContent = "0";
  document.getElementById("score-ties").textContent = "0";
}

function backToMenu() {
  hide("game-screen");
  show("mode-screen");
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

function show(id) { document.getElementById(id).classList.remove("hidden"); }
function hide(id) { document.getElementById(id).classList.add("hidden"); }

function clearSelections(sectionId) {
  const root = sectionId ? document.getElementById(sectionId) : document;
  root.querySelectorAll(".choice-btn").forEach(b => b.classList.remove("selected"));
}

// ─── Theme picker ─────────────────────────────────────────────────────────────

const SAVED_THEME_KEY = "rps-theme";

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-dot").forEach(dot => {
    dot.classList.toggle("active", dot.dataset.theme === theme);
  });
  localStorage.setItem(SAVED_THEME_KEY, theme);
}

document.querySelectorAll(".theme-dot").forEach(dot => {
  dot.addEventListener("click", () => applyTheme(dot.dataset.theme));
});

// Restore saved theme on load
applyTheme(localStorage.getItem(SAVED_THEME_KEY) || "space");
