// WICHTIG: scene und fx verraten die Lösung und erscheinen erst NACH der Antwort.
// scene: Hintergrund pro Frage (bg = Farbe, night = Party-Look)
// fx: Eigenheit, die nach der Antwort abläuft
const questions = [
  {
    difficulty: "Runde 1 · Zum Aufwärmen",
    text: "In welcher Stadt wohne ich?",
    answers: ["Zug", "Winterthur", "Zürich", "Bern"],
    correct: 2,
    reveal: "Zürich! See, Tram, Berge in Sichtweite und immer irgendwo eine Party. 🏙️",
    scene: {"bg": "#ff8fa8", "stickers": ["🇨🇭", "🏔️", "🚋"]},
    fx: {"walk": "🚋", "rain": ["🇨🇭", "🧀", "🍫"]},
  },
  {
    difficulty: "Runde 2 · Beruf",
    text: "Was mache ich beruflich?",
    answers: ["Kindergärtnerin", "Lehrerin", "Sozialarbeiterin", "Pflegefachfrau"],
    correct: 1,
    reveal: "Lehrerin! Ein bisschen streng, ganz viel Herzblut. 📚",
    scene: {"bg": "#ff9cc4", "stickers": ["🍎", "📚", "✏️"]},
    fx: {"rain": ["🍎", "📚", "✏️"]},
  },
  {
    difficulty: "Runde 3 · Stil",
    text: "Welche Farbe bin ich?",
    answers: ["Lila", "Türkis", "Pink", "Rot"],
    correct: 2,
    reveal: "Pink natürlich. Auffällig, verspielt, hundert Prozent ich. 💖",
    scene: {"bg": "#ff7eb6", "stickers": ["🎀", "💖", "🦩"]},
    fx: {"flash": "pink", "rain": ["💖", "🎀", "🌸"]},
  },
  {
    difficulty: "Runde 4 · Herzenswunsch",
    text: "Welches Haustier würde ich sofort adoptieren?",
    answers: ["Einen Hundewelpen", "Ein Kaninchen", "Ein Mini-Schwein", "Eine Katze"],
    correct: 3,
    reveal: "Eine Katze! Kuschelig, eigenständig, mit eigener Agenda. Wie ich. 😼",
    scene: {"bg": "#ffd0b5", "stickers": ["🐾", "🧶", "🐟"]},
    fx: {},
  },
  {
    difficulty: "Runde 5 · Schulalltag",
    text: "Welche Klasse unterrichte ich?",
    answers: ["4. Klasse", "5. Klasse", "6. Klasse", "7. Klasse"],
    correct: 2,
    reveal: "Die 6. Klasse! Kreativität trifft Pausenplatz-Drama. 🔔",
    scene: {"bg": "#ffb38a", "stickers": ["🎒", "📐", "🔔"]},
    fx: {"pop": "🔔", "rain": ["📐", "✏️"]},
  },
  {
    difficulty: "Runde 6 · Freizeit",
    text: "Womit verbringe ich am liebsten meine Freizeit?",
    answers: ["Malen", "Basteln", "Nähen", "Töpfern"],
    correct: 1,
    reveal: "Basteln! Schere, Leim und Glitzer bis unter die Decke. ✂️",
    scene: {"bg": "#d9c2ff", "stickers": ["✂️", "🖍️", "🧵"]},
    fx: {"confetti": true, "rain": ["✂️", "🖍️", "✨"]},
  },
  {
    difficulty: "Runde 7 · Lieblingsmarke",
    text: "Welche Marke trage ich am liebsten?",
    answers: ["Nike", "Vans", "Adidas", "Puma"],
    correct: 2,
    reveal: "Adidas! Bequem, sportlich und trotzdem stylisch. 👟",
    scene: {"bg": "#a9d8ff", "stickers": ["👟", "🧢", "⚡"]},
    fx: {"walk": "👟"},
  },
  {
    difficulty: "Runde 8 · Geschmack",
    text: "Ohne welches Gewürz geht bei mir gar nichts?",
    answers: ["Safran", "Aromat", "Kurkuma", "Fleur de Sel"],
    correct: 1,
    reveal: "Aromat auf alles! Kein Gewürz, eine Lebenseinstellung. 💛",
    scene: {"bg": "#ffe46b", "stickers": ["🧂", "💛", "🍟"]},
    fx: {"sprinkle": true},
  },
  {
    difficulty: "Runde 9 · Talent",
    text: "Was kann ich richtig gut?",
    answers: ["Skifahren", "Tanzen", "Schwimmen", "Singen"],
    correct: 2,
    reveal: "Schwimmen! Im Wasser bin ich in meinem Element. 🏊‍♀️",
    scene: {"bg": "#8fd3f5", "stickers": ["🌊", "🐬", "🫧"]},
    fx: {"walk": "🏊‍♀️", "rain": ["🫧", "💦"]},
  },
  {
    difficulty: "Runde 10 · Snackpause",
    text: "Welcher salzige Snack ist mein Favorit?",
    answers: ["Salzstängeli", "Paprika-Chips", "Cornichons", "Popcorn"],
    correct: 2,
    reveal: "Cornichons! Sauer macht lustig. Nur an Schoggi-Tagen gewinnt Süsses. 🥒",
    scene: {"bg": "#b8f0b0", "stickers": ["🥒", "🫙", "🥨"]},
    fx: {"rain": ["🥒", "🥒", "🫙"]},
  },
  {
    difficulty: "Runde 11 · Tierliebe",
    text: "Welche zwei Tiere liebe ich am meisten?",
    answers: ["Hunde und schwarze Pferde", "Katzen und weisse Pferde", "Katzen und braune Hasen", "Hunde und weisse Kaninchen"],
    correct: 1,
    reveal: "Katzen und weisse Pferde. Kuschelig und elegant, so wie ich. 🐈🤍",
    scene: {"bg": "#c7ecd9", "stickers": ["🐾", "🌿", "🐾"]},
    fx: {},
  },
  {
    difficulty: "Runde 12 · Endgegner",
    text: "Was ist mein persönlicher Endgegner im Alltag?",
    answers: ["Früh aufstehen", "Parkieren", "Steuererklärung", "Kochen"],
    correct: 1,
    reveal: "Parkieren! Jedes Auto braucht bei mir drei Anläufe und eine Umarmung. 🚗",
    scene: {"bg": "#ffd27f", "stickers": ["🚗", "🅿️", "🚧"]},
    fx: {"crash": "🚗"},
  },
  {
    difficulty: "Runde 13 · Körperkunst",
    text: "Wie viele Tattoos habe ich?",
    answers: ["10", "12", "14", "16"],
    correct: 1,
    reveal: "Zwölf! Meine Haut ist meine kleine Galerie. 🖋️",
    scene: {"bg": "#ffa3a3", "stickers": ["🖋️", "🌙", "⭐"]},
    fx: {"rain": ["🖋️", "⭐", "🌙", "🦋"]},
  },
  {
    difficulty: "Runde 14 · Inselbuch",
    text: "Welches Buch nehme ich auf eine einsame Insel mit?",
    answers: ["Psychothriller", "Fantasy", "Darkromance", "Biografie"],
    correct: 2,
    reveal: "Darkromance. Auf meiner Insel darf es ruhig dramatisch werden. 🥀",
    scene: {"night": true, "stickers": ["🖤", "🥀", "🕯️"]},
    fx: {"dim": true, "rain": ["🥀", "🖤", "🌹"]},
  },
  {
    difficulty: "Runde 15 · Liebesgeschichte",
    text: "Wo habe ich die Liebe meines Lebens kennengelernt?",
    answers: ["An der Street Parade", "Auf dem Oktoberfest", "Auf Tinder", "In den Skiferien"],
    correct: 1,
    reveal: "Auf dem Oktoberfest! Zwischen Dirndl, Brezn und meiner Geschichte fürs Leben. 💘",
    scene: {"night": true, "stickers": ["🥨", "🍻", "💘"]},
    fx: {"rain": ["🥨", "💘", "🍻"]},
  },
  {
    difficulty: "Runde 16 · Geheimwunsch",
    text: "Welchen Spitznamen wünsche ich mir heimlich?",
    answers: ["Mondfee", "Flava-Bean", "Flavorite", "Blumen-Chaos"],
    correct: 2,
    reveal: "Flavorite! Ab sofort bitte nur noch so. 👑",
    scene: {"bg": "#ffb3e6", "stickers": ["👑", "✨", "💅"]},
    fx: {"rain": ["👑", "✨", "💖"]},
  },
  {
    difficulty: "Runde 17 · Humor",
    text: "Welches Meme schicke ich garantiert jedem?",
    answers: ["Tüdelülelu Oma", "Ich muss raus, Junge", "Ich habe eine neue Tasse", "Getrocknete Bananen"],
    correct: 0,
    reveal: "Tüdelülelu Oma! Ich lache jedes Mal, versprochen. 👵🎶",
    scene: {"night": true, "stickers": ["🪩", "🎶", "😂"]},
    fx: {"dance": "👵", "rain": ["🎶", "🎵", "😂"]},
  },
  {
    difficulty: "Runde 18 · Familie",
    text: "Wofür ist mein Onkel berühmt-berüchtigt?",
    answers: ["Für extreme Hobbys", "Für Verschwörungstheorien", "Für endlose Festreden", "Für Zaubertricks"],
    correct: 1,
    reveal: "Verschwörungstheorien! Familienfeste sind bei uns nie langweilig. 👽",
    scene: {"night": true, "stickers": ["👽", "🔭", "👁️"]},
    fx: {"fly": "🛸", "pop": "👽"},
  },
  {
    difficulty: "Runde 19 · Kindheit",
    text: "Was musste ich als Kind immer machen?",
    answers: ["Gedichte auswendig lernen", "Tagebuch führen", "Postkarten schreiben", "Zeitungen austragen"],
    correct: 2,
    reveal: "Postkarten schreiben! Wer das wusste, kennt mich wirklich. ✉️",
    scene: {"bg": "#f7c8ff", "stickers": ["✉️", "📮", "🖊️"]},
    fx: {"fly": "✉️", "rain": ["💌", "✉️"]},
  },
  {
    difficulty: "Runde 20 · Finale",
    text: "Welcher Satz beschreibt mich am besten?",
    answers: ["Immer organisiert und ruhig", "Laut, aber komplett planlos", "Chaos mit Herz", "Cool und unnahbar"],
    correct: 2,
    reveal: "Chaos mit Herz. Genau mein Level. Jetzt kennst du mich wirklich! 💖",
    scene: {"bg": "#ff5fa2", "stickers": ["💥", "💖", "🌪️"]},
    fx: {"burst": true},
  },
];

const welcomeScreen = document.querySelector("#welcome");
const quizScreen = document.querySelector("#quiz");
const resultScreen = document.querySelector("#result");
const questionText = document.querySelector("#question-text");
const answersContainer = document.querySelector("#answers");
const roundNumber = document.querySelector("#round-number");
const progressFill = document.querySelector("#progress-fill");
const difficulty = document.querySelector("#difficulty");
const livesContainer = document.querySelector("#lives");
const bubble = document.querySelector("#flavia-bubble");
const bubbleText = document.querySelector("#flavia-comment");
const fxLayer = document.querySelector("#fx-layer");
const nextButton = document.querySelector("#next-button");
const sceneStickers = document.querySelector("#scene-stickers");
const answerSticker = document.querySelector("#answer-sticker");
const roundDots = document.querySelector("#round-dots");
const leaderboardScreen = document.querySelector("#leaderboard");
const playerForm = document.querySelector("#player-form");
const nameInput = document.querySelector("#player-name");
const nameError = document.querySelector("#name-error");
const modeError = document.querySelector("#mode-error");

let currentQuestion = 0;
let score = 0;
let mistakes = 0;
let locked = false;
let currentStreak = 0;
let bestStreak = 0;
let playerName = "";
let answerHistory = [];
let lastCorrectPosition = -1;
let newRecord = false;
let pendingAdvance = null;
let autoTimer = 0;
let showTimer = 0;
let savingEntry = false;
let rankedAttempt = false;
let quizStartedAt = 0;
let quizRun = 0;
let lastEntry = null;
let previousScreen = welcomeScreen;

/* ---------- Rangliste ---------- */

const config = window.FLAVIA_CONFIG || {};
const remoteEnabled = Boolean(config.supabaseUrl && config.supabaseKey);
const LOCAL_BOARD_KEY = "flaviaQuizLeaderboard";

const leaderboardStore = {
  remote: remoteEnabled,

  async list() {
    if (!this.remote) return readLocalBoard();
    const url =
      `${config.supabaseUrl.replace(/\/$/, "")}/rest/v1/leaderboard` +
      "?select=id,name,score,total,duration_ms,created_at" +
      "&order=score.desc,duration_ms.asc,created_at.asc&limit=1000";
    const response = await fetch(url, { headers: { apikey: config.supabaseKey } });
    if (!response.ok) throw new Error(`Laden fehlgeschlagen (${response.status})`);
    return response.json();
  },

  async add(entry) {
    if (!this.remote) {
      const saved = { ...entry, id: `local-${Date.now()}`, created_at: new Date().toISOString() };
      const board = readLocalBoard();
      board.push(saved);
      try {
        localStorage.setItem(LOCAL_BOARD_KEY, JSON.stringify(board));
      } catch (_) {}
      return saved;
    }
    const response = await fetch(`${config.supabaseUrl.replace(/\/$/, "")}/rest/v1/leaderboard`, {
      method: "POST",
      headers: {
        apikey: config.supabaseKey,
        "Content-Type": "application/json",
        Prefer: "return=representation",
      },
      body: JSON.stringify(entry),
    });
    if (!response.ok) throw new Error(`Speichern fehlgeschlagen (${response.status})`);
    const [saved] = await response.json();
    return saved;
  },
};

function readLocalBoard() {
  try {
    const parsed = JSON.parse(localStorage.getItem(LOCAL_BOARD_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function normalizeName(name) {
  return name.trim().replace(/\s+/g, " ").toLocaleLowerCase("de");
}

function compareEntries(a, b) {
  return (
    b.score - a.score ||
    a.duration_ms - b.duration_ms ||
    String(a.created_at).localeCompare(String(b.created_at))
  );
}

// Bester Versuch pro Name, sortiert nach Punkten, dann Zeit.
function rankEntries(entries) {
  const best = new Map();
  [...entries].sort(compareEntries).forEach((entry) => {
    const key = normalizeName(entry.name);
    if (!best.has(key)) best.set(key, { ...entry, attempts: 1 });
    else best.get(key).attempts += 1;
  });
  return [...best.values()];
}

function formatDuration(ms) {
  const totalSeconds = Math.max(0, Math.round(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  return `${minutes}:${seconds} min`;
}

const medals = ["🥇", "🥈", "🥉"];

function createBoardRow(entry, rank, isMe) {
  const item = document.createElement("li");
  item.className = `board-row${isMe ? " me" : ""}${rank <= 3 ? ` top top-${rank}` : ""}`;

  const rankBadge = document.createElement("span");
  rankBadge.className = "board-rank";
  rankBadge.textContent = rank <= 3 ? medals[rank - 1] : String(rank);
  rankBadge.setAttribute("aria-label", `Platz ${rank}`);

  const who = document.createElement("span");
  who.className = "board-name";
  const nameText = document.createElement("strong");
  nameText.textContent = entry.name;
  who.appendChild(nameText);
  if (isMe) {
    const tag = document.createElement("em");
    tag.textContent = "Du";
    who.appendChild(tag);
  }
  const meta = document.createElement("small");
  meta.textContent =
    formatDuration(entry.duration_ms) + (entry.attempts > 1 ? ` · ${entry.attempts} Versuche` : "");
  who.appendChild(meta);

  const points = document.createElement("span");
  points.className = "board-score";
  points.innerHTML = "";
  const value = document.createElement("strong");
  value.textContent = String(entry.score);
  const total = document.createElement("small");
  total.textContent = `/${entry.total || questions.length}`;
  points.append(value, total);
  points.setAttribute("aria-label", `${entry.score} von ${entry.total || questions.length} richtig`);

  item.append(rankBadge, who, points);
  return item;
}

function renderBoardList(list, ranked, { limit = Infinity, meName = "" } = {}) {
  list.innerHTML = "";
  const meKey = meName ? normalizeName(meName) : "";
  const meIndex = meKey ? ranked.findIndex((entry) => normalizeName(entry.name) === meKey) : -1;

  ranked.slice(0, limit).forEach((entry, index) => {
    list.appendChild(createBoardRow(entry, index + 1, index === meIndex));
  });

  if (meIndex >= limit) {
    const gap = document.createElement("li");
    gap.className = "board-gap";
    gap.setAttribute("aria-hidden", "true");
    gap.textContent = "⋯";
    list.appendChild(gap);
    list.appendChild(createBoardRow(ranked[meIndex], meIndex + 1, true));
  }
  return meIndex;
}

function renderPodium(ranked) {
  const podium = document.querySelector("#podium");
  podium.innerHTML = "";
  if (ranked.length === 0) return;
  [1, 0, 2].forEach((index) => {
    const entry = ranked[index];
    const step = document.createElement("div");
    step.className = `podium-step place-${index + 1}${entry ? "" : " empty"}`;
    const medal = document.createElement("span");
    medal.className = "podium-medal";
    medal.textContent = medals[index];
    const name = document.createElement("strong");
    name.textContent = entry ? entry.name : "frei";
    const score = document.createElement("small");
    score.textContent = entry ? `${entry.score}/${entry.total || questions.length}` : "-";
    const block = document.createElement("span");
    block.className = "podium-block";
    block.textContent = String(index + 1);
    step.append(medal, name, score, block);
    podium.appendChild(step);
  });
}

function boardModeNote() {
  return leaderboardStore.remote
    ? ""
    : " Hinweis: Die Online-Rangliste ist noch nicht eingerichtet, Ergebnisse werden nur auf diesem Gerät gespeichert.";
}

async function openLeaderboard(fromScreen) {
  previousScreen = fromScreen || welcomeScreen;
  showScreen(leaderboardScreen);
  await loadFullLeaderboard();
}

function showSkeleton(list, rows = 4) {
  list.innerHTML = "";
  for (let i = 0; i < rows; i += 1) {
    const row = document.createElement("li");
    row.className = "board-row skeleton";
    row.setAttribute("aria-hidden", "true");
    list.appendChild(row);
  }
}

function retryButton(onClick) {
  const retry = document.createElement("button");
  retry.type = "button";
  retry.className = "text-button small";
  retry.textContent = "Nochmal versuchen ↻";
  retry.addEventListener("click", onClick);
  return retry;
}

function offlineText() {
  return navigator.onLine === false ? "Du bist gerade offline. " : "";
}

// "Noch X Punkte bis Platz N": Vergleich ohne eigenen Eintrag
function chaseMessage(ranked, name, points) {
  const key = normalizeName(name);
  const others = ranked.filter((entry) => normalizeName(entry.name) !== key);
  const ahead = others.filter((entry) => entry.score > points);
  const place = ahead.length + 1;
  if (others.length === 0) return "Du bist die erste Person in der Rangliste! 👑";
  if (place === 1) return rankedAttempt ? "Platz 1! Alle anderen müssen jetzt dich schlagen. 👑" : `Damit wärst du auf Platz 1! Jetzt gewertet probieren? 👑`;
  const target = ahead[ahead.length - 1];
  const diff = target.score - points;
  const lead = rankedAttempt ? "" : `Damit wärst du auf Platz ${place}. `;
  return `${lead}Noch ${diff} ${diff === 1 ? "Punkt" : "Punkte"} bis Platz ${place - 1}. Schlag ${target.name}! 🔥`;
}

async function loadFullLeaderboard() {
  const status = document.querySelector("#board-status");
  const list = document.querySelector("#board-list");
  status.className = "board-status loading";
  status.textContent = "Rangliste wird geladen…";
  showSkeleton(list);
  try {
    const ranked = rankEntries(await leaderboardStore.list());
    renderPodium(ranked);
    const meIndex = renderBoardList(list, ranked, { meName: lastEntry ? lastEntry.name : "" });
    if (ranked.length === 0) {
      status.textContent = "Noch niemand in der Rangliste. Sei die erste Person!" + boardModeNote();
    } else {
      const players = ranked.length === 1 ? "1 Person" : `${ranked.length} Personen`;
      status.textContent =
        `${players} in der Rangliste.` +
        (meIndex >= 0 ? ` Du bist auf Platz ${meIndex + 1}.` : "") +
        boardModeNote();
    }
  } catch (error) {
    renderPodium([]);
    list.innerHTML = "";
    status.className = "board-status error";
    status.textContent = `${offlineText()}Die Rangliste ist gerade nicht erreichbar. `;
    status.appendChild(retryButton(loadFullLeaderboard));
  }
  if (!status.classList.contains("error")) status.classList.remove("loading");
  const me = list.querySelector(".me");
  if (me && !reduceMotion) me.scrollIntoView({ block: "nearest", behavior: "smooth" });
}

async function saveAndShowResultBoard(entry) {
  const status = document.querySelector("#result-board-status");
  const list = document.querySelector("#result-board-list");
  status.className = "board-status";
  list.innerHTML = "";

  showSkeleton(list, 3);
  if (entry) {
    if (savingEntry) return;
    savingEntry = true;
    status.textContent = "Dein Ergebnis wird eingetragen…";
    try {
      await leaderboardStore.add(entry);
      lastEntry = entry;
    } catch (_) {
      savingEntry = false;
      list.innerHTML = "";
      status.className = "board-status error";
      status.textContent = `${offlineText()}Dein Ergebnis konnte nicht gespeichert werden. `;
      status.appendChild(retryButton(() => saveAndShowResultBoard(entry)));
      return;
    }
  } else {
    status.textContent = "Rangliste wird geladen…";
  }

  try {
    const ranked = rankEntries(await leaderboardStore.list());
    const meIndex = renderBoardList(list, ranked, { limit: 5, meName: entry ? entry.name : "" });
    document.querySelector("#result-chase").textContent = chaseMessage(ranked, playerName, score);
    if (entry) {
      const myBest = ranked[meIndex];
      const improved = myBest && myBest.score === entry.score && myBest.duration_ms === entry.duration_ms;
      status.textContent =
        (meIndex >= 0 ? `Gespeichert! Du bist auf Platz ${meIndex + 1} von ${ranked.length}.` : "Gespeichert!") +
        (improved ? "" : " Gezählt wird dein bester Versuch.") +
        boardModeNote();
    } else {
      status.textContent =
        "Übungsrunde: Dieser Versuch wurde nicht gewertet." +
        (ranked.length === 0 ? " Die Rangliste ist noch leer." : "");
    }
  } catch (_) {
    list.innerHTML = "";
    status.className = "board-status error";
    status.textContent = entry
      ? `${offlineText()}Gespeichert! Die Rangliste kann gerade aber nicht geladen werden. `
      : `${offlineText()}Die Rangliste ist gerade nicht erreichbar. `;
    status.appendChild(retryButton(() => saveAndShowResultBoard(null)));
  }
}

/* ---------- Spieler-Formular ---------- */

try {
  nameInput.value = localStorage.getItem("flaviaQuizPlayerName") || "";
} catch (_) {}

function handleStart(event) {
  event.preventDefault();
  const name = nameInput.value.trim().replace(/\s+/g, " ");
  const mode = playerForm.querySelector('input[name="mode"]:checked');
  let valid = true;

  nameError.textContent = "";
  modeError.textContent = "";
  nameInput.removeAttribute("aria-invalid");

  const nameProblem =
    name.length < 2
      ? "Bitte gib deinen Namen ein (mindestens 2 Zeichen)."
      : /[<>]|https?:\/\/|www\.|\.(com|de|at|net|org|io)\b/i.test(name)
        ? "Bitte nur deinen Namen, ohne Links oder Sonderzeichen wie < >."
        : "";
  if (nameProblem) {
    nameError.textContent = nameProblem;
    nameInput.setAttribute("aria-invalid", "true");
    valid = false;
  }
  if (!mode) {
    modeError.textContent = "Bitte wähle, ob dein Versuch gewertet werden soll.";
    valid = false;
  }
  if (!valid) {
    playerForm.classList.remove("shake");
    void playerForm.offsetWidth;
    playerForm.classList.add("shake");
    (nameProblem ? nameInput : playerForm.querySelector('input[name="mode"]')).focus();
    return;
  }

  window.clearTimeout(nameHintTimer);
  playerName = name;
  rankedAttempt = mode.value === "ranked";
  try {
    localStorage.setItem("flaviaQuizPlayerName", name);
  } catch (_) {}
  startQuiz();
}

/* ---------- Szenen & Effekte ---------- */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const DAY_BG = "#ff9cc4";
// Vor der Antwort sieht jede Frage gleich aus, damit nichts die Lösung verrät
const NEUTRAL_SCENE = { bg: "#ffdcc8", stickers: ["❓", "✨", "🤔"] };

// Tiere, die auftauchen, sobald sie in einer Antwort oder im Namen vorkommen
const animalMap = [
  { re: /katze|kätzchen|kater|büsi|busi/i, emoji: "🐈" },
  { re: /pferd|schimmel|pony/i, emoji: "🐎", white: /weiss|weiss|schimmel/i },
  { re: /hund|welpe/i, emoji: "🐕" },
  { re: /kaninchen|hase|hasen/i, emoji: "🐇" },
  { re: /schwein/i, emoji: "🐖" },
  { re: /alpaka|lama/i, emoji: "🦙" },
  { re: /faultier/i, emoji: "🦥" },
  { re: /fuchs|füchse/i, emoji: "🦊" },
  { re: /einhorn/i, emoji: "🦄" },
  { re: /papagei|vogel/i, emoji: "🦜" },
];

function animalsIn(text) {
  return animalMap
    .filter((animal) => animal.re.test(text))
    .map((animal) => ({ emoji: animal.emoji, white: Boolean(animal.white && animal.white.test(text)) }));
}

// Verzögerte Effekte merken, damit beim Fragenwechsel nichts von der alten Frage nachläuft
const fxTimers = new Set();
function fxLater(callback, delay) {
  const timer = window.setTimeout(() => {
    fxTimers.delete(timer);
    callback();
  }, delay);
  fxTimers.add(timer);
}

function clearEffects() {
  fxTimers.forEach((timer) => window.clearTimeout(timer));
  fxTimers.clear();
  fxLayer.innerHTML = "";
  document.querySelector(".question-card").classList.remove("bonk");
  if (window.confetti && window.confetti.reset) window.confetti.reset();
}

function fxElement(className, content, lifetime) {
  const element = document.createElement("span");
  element.className = `fx ${className}`;
  element.textContent = content;
  fxLayer.appendChild(element);
  window.setTimeout(() => element.remove(), lifetime);
  return element;
}

// Tier oder Objekt spaziert auf der Oberkante der Fragekarte, nie über den Text (siehe placeOnCard)
// Emojis, die je nach Gerät nach rechts statt nach links schauen
const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
const facesRight = new Set(isApple ? ["👟"] : []);

function fxWalk(emoji, { white = false, delay = 0, reverse = Math.random() < 0.5 } = {}) {
  if (reduceMotion) return;
  fxLater(() => {
    fxElement(
      `fx-walk${reverse ? " reverse" : ""}${white ? " white" : ""}${facesRight.has(emoji) ? " faces-right" : ""}`,
      emoji,
      4200,
    );
  }, delay);
}

function fxFly(emoji) {
  if (reduceMotion) return;
  fxElement("fx-fly", emoji, 3200);
}

function fxPop(emoji, className = "fx-pop") {
  if (reduceMotion) return;
  fxElement(className, emoji, 2400);
}

// Konfetti mit echter Physik (canvas-confetti), Emojis als Formen
const confettiFx = window.confetti || null;
const shapeCache = new Map();
function emojiShapes(emojis) {
  if (!confettiFx || !confettiFx.shapeFromText) return null;
  return emojis.map((emoji) => {
    if (!shapeCache.has(emoji)) shapeCache.set(emoji, confettiFx.shapeFromText({ text: emoji, scalar: 2.4 }));
    return shapeCache.get(emoji);
  });
}

function originOf(element) {
  if (!element) return { x: 0.5, y: 0.45 };
  const box = element.getBoundingClientRect();
  return { x: (box.left + box.width / 2) / innerWidth, y: (box.top + box.height / 2) / innerHeight };
}

function fxBurst(emojis, { amount = 12, origin, spread = 90, velocity = 38, gravity = 1 } = {}) {
  if (reduceMotion || !confettiFx) return;
  const shapes = emojiShapes(emojis);
  confettiFx({ particleCount: amount, spread, startVelocity: velocity, gravity, ticks: 220, scalar: 2.4, flat: true, shapes, origin: origin || { x: 0.5, y: 0.45 }, zIndex: 40 });
}

function fxRain(emojis, amount = 10) {
  if (reduceMotion || !confettiFx) return;
  const shapes = emojiShapes(emojis);
  [0.2, 0.5, 0.8].forEach((x, index) =>
    fxLater(() => confettiFx({ particleCount: Math.ceil(amount / 3), angle: 270, spread: 70, startVelocity: 12, gravity: 0.7, drift: (Math.random() - 0.5), ticks: 260, scalar: 2.2, flat: true, shapes, origin: { x, y: -0.08 }, zIndex: 40 }), index * 140),
  );
}

function fxColorConfetti(amount = 120, origin = { x: 0.5, y: 0.55 }) {
  if (reduceMotion || !confettiFx) return;
  const colors = ["#e30a3a", "#ff4fa3", "#ffe066", "#ffffff", "#6ff0ff", "#b63aff"];
  confettiFx({ particleCount: amount / 2, angle: 60, spread: 70, origin: { x: 0, y: origin.y }, colors, zIndex: 40 });
  confettiFx({ particleCount: amount / 2, angle: 120, spread: 70, origin: { x: 1, y: origin.y }, colors, zIndex: 40 });
}

function fxFireworks(duration = 2600, emojis = ["💖", "✨"]) {
  if (reduceMotion || !confettiFx) return;
  const end = Date.now() + duration;
  const shapes = emojiShapes(emojis);
  (function frame() {
    const origin = { x: 0.15 + Math.random() * 0.7, y: 0.15 + Math.random() * 0.35 };
    confettiFx({ particleCount: 40, spread: 360, startVelocity: 26, gravity: 0.9, ticks: 120, origin, colors: ["#ff4fa3", "#ffe066", "#6ff0ff", "#ffffff"], zIndex: 40 });
    confettiFx({ particleCount: 6, spread: 360, startVelocity: 18, ticks: 160, scalar: 2.2, flat: true, shapes, origin, zIndex: 40 });
    if (Date.now() < end) fxLater(frame, 380);
  })();
}

function fxSprinkle() {
  if (reduceMotion) return;
  fxPop("🧂", "fx-shaker");
  if (!confettiFx) return;
  [250, 600, 950, 1300].forEach((delay) =>
    fxLater(() => confettiFx({ particleCount: 45, angle: 270, spread: 35, startVelocity: 14, gravity: 1.3, ticks: 140, scalar: 0.55, shapes: ["square"], colors: ["#ffcf1f", "#f5b700", "#ffe066", "#e8a200"], origin: { x: 0.5, y: 0.2 }, zIndex: 40 }), delay),
  );
}

function fxFlash(kind) {
  if (reduceMotion) return;
  fxElement(`fx-flash ${kind}`, "", 1300);
}

function fxCrash(emoji) {
  if (reduceMotion) return;
  fxElement("fx-crash", emoji, 2600);
  fxLater(() => {
    fxPop("💥", "fx-pop small");
    document.querySelector(".question-card").classList.add("bonk");
    fxLater(() => document.querySelector(".question-card").classList.remove("bonk"), 500);
  }, 1050);
}

function runEffects(question, chosenIndex, isCorrect) {
  const fx = question.fx || {};
  const chosen = question.answers[chosenIndex];
  const correctAnswer = question.answers[question.correct];

  // Tiere aus der gewählten Antwort kommen immer, bei richtiger Antwort auch die der Lösung
  const animals = [...animalsIn(chosen), ...(isCorrect ? [] : animalsIn(correctAnswer))];
  animals.slice(0, 4).forEach((animal, index) => fxWalk(animal.emoji, { white: animal.white, delay: index * 450 }));

  if (fx.walk) fxWalk(fx.walk);
  if (fx.fly) fxFly(fx.fly);
  if (fx.pop) fxPop(fx.pop);
  if (fx.dance) fxPop(fx.dance, "fx-dance");
  if (fx.crash) fxCrash(fx.crash);
  if (fx.sprinkle) fxSprinkle();
  if (fx.flash) fxFlash(fx.flash);
  if (fx.dim) fxFlash("dim");
  if (fx.confetti) fxColorConfetti(90);
  if (fx.rain) fxRain(fx.rain, isCorrect ? 16 : 8);
  if (fx.burst) {
    fxPop("💖", "fx-heart");
    fxFireworks(3000, ["💖", "💗", "✨"]);
  }
}

// reveal: nur bei der Auflösung blendet die Farbe weich über, zurück auf neutral geht es sofort
function applyScene(scene = {}, { reveal = false } = {}) {
  document.body.classList.toggle("reveal", reveal);
  document.body.classList.toggle("night", Boolean(scene.night));
  document.body.style.setProperty("--scene-bg", scene.night ? "#1d0b1f" : scene.bg || DAY_BG);
  sceneStickers.innerHTML = "";
  (scene.stickers || []).forEach((emoji, index) => {
    const sticker = document.createElement("span");
    sticker.className = `scene-sticker pos-${index}`;
    sticker.textContent = emoji;
    sticker.style.setProperty("--tilt", `${-18 + Math.random() * 36}deg`);
    sceneStickers.appendChild(sticker);
  });
}

function shuffled(items) {
  const copy = [...items];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

/* ---------- Klang: kleine Web-Audio-Engine, keine Dateien ---------- */

const Sound = (() => {
  const KEY = "flaviaQuizSound";
  let enabled = true;
  try { enabled = localStorage.getItem(KEY) !== "off"; } catch (_) {}
  let ctx = null;
  let master = null;
  let voices = 0;
  let noise = null;

  function context() {
    if (!enabled) return null;
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -16;
        limiter.ratio.value = 8;
        master = ctx.createGain();
        master.gain.value = 0.55;
        master.connect(limiter);
        limiter.connect(ctx.destination);
      }
      if (ctx.state === "suspended" && !document.hidden) ctx.resume();
      return ctx;
    } catch (_) {
      return null;
    }
  }

  // Marimba-artiger Ton: Grundton + kurzer Oberton, saubere Hüllkurve gegen Knackser
  function tone(freq, at = 0, { dur = 0.38, vol = 0.2, type = "sine", glide = 1, overtone = 0.16 } = {}) {
    const c = context();
    if (!c || voices > 16) return;
    const t = c.currentTime + 0.01 + at;
    const env = c.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    env.connect(master);
    [[1, type, 1, dur], [4, "sine", overtone, dur * 0.35]].forEach(([ratio, wave, level, length]) => {
      if (!level) return;
      const osc = c.createOscillator();
      const g = c.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq * ratio, t);
      if (glide !== 1) osc.frequency.exponentialRampToValueAtTime(freq * ratio * glide, t + length);
      g.gain.setValueAtTime(level, t);
      g.gain.exponentialRampToValueAtTime(0.0001, t + length);
      osc.connect(g);
      g.connect(env);
      osc.start(t);
      osc.stop(t + length + 0.03);
      voices += 1;
      osc.onended = () => { voices -= 1; };
    });
  }

  function hit(at, vol = 0.12) {
    const c = context();
    if (!c) return;
    if (!noise) {
      noise = c.createBuffer(1, c.sampleRate * 0.2, c.sampleRate);
      const data = noise.getChannelData(0);
      for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;
    }
    const t = c.currentTime + 0.01 + at;
    const src = c.createBufferSource();
    const band = c.createBiquadFilter();
    const env = c.createGain();
    src.buffer = noise;
    band.type = "bandpass";
    band.frequency.value = 1800;
    band.Q.value = 0.9;
    env.gain.setValueAtTime(vol, t);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
    src.connect(band);
    band.connect(env);
    env.connect(master);
    src.start(t);
    src.stop(t + 0.1);
  }

  const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
  return {
    get enabled() { return enabled; },
    unlock() { context(); },
    setEnabled(value) {
      enabled = value;
      try { localStorage.setItem(KEY, value ? "on" : "off"); } catch (_) {}
      if (!value && ctx) ctx.suspend();
      if (value) context();
    },
    suspend() { if (ctx && ctx.state === "running") ctx.suspend(); },
    resume() { if (enabled && ctx && ctx.state === "suspended") ctx.resume(); },
    tap() { tone(1400, 0, { dur: 0.05, vol: 0.05, type: "triangle", overtone: 0 }); },
    // Combo-Tonleiter: jede Serie klettert eine Stufe höher (mit Deckel)
    good(streak = 1) {
      const step = Math.min(Math.max(streak - 1, 0), scale.length - 2);
      tone(scale[step], 0, { vol: 0.2 });
      tone(scale[step + 1] * 1.5 > 2000 ? scale[step + 1] : scale[step] * 1.5, 0.075, { vol: 0.16 });
    },
    bad() {
      tone(200, 0, { dur: 0.28, vol: 0.22, glide: 0.62, overtone: 0.05 });
      tone(150, 0.11, { dur: 0.3, vol: 0.14, glide: 0.7, overtone: 0 });
    },
    sigh() { tone(620, 0.18, { dur: 0.55, vol: 0.07, glide: 0.5, overtone: 0 }); },
    heartbeat() {
      tone(58, 0, { dur: 0.16, vol: 0.4, overtone: 0 });
      tone(54, 0.2, { dur: 0.16, vol: 0.32, overtone: 0 });
    },
    sparkle() { [1568, 2093, 2637].forEach((f, i) => tone(f, i * 0.05, { dur: 0.25, vol: 0.06, overtone: 0 })); },
    chime() { tone(784, 0, { vol: 0.12 }); tone(1047, 0.08, { vol: 0.1 }); },
    tick(step) { tone(880 + step * 22, 0, { dur: 0.06, vol: 0.05, type: "triangle", overtone: 0 }); },
    drumroll(duration = 1.3) {
      let t = 0;
      let gap = 0.09;
      while (t < duration) {
        hit(t, 0.05 + (t / duration) * 0.1);
        t += gap;
        gap = Math.max(0.035, gap * 0.93);
      }
      hit(duration + 0.02, 0.3);
      tone(130.8, duration + 0.02, { dur: 0.5, vol: 0.25, overtone: 0 });
    },
    jingle(kind) {
      const melodies = {
        low: [[392, 0], [330, 0.16], [294, 0.32], [392, 0.52]],
        mid: [[523, 0], [659, 0.12], [784, 0.24], [659, 0.4], [784, 0.52]],
        high: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.32], [1319, 0.5]],
        perfect: [[523, 0], [659, 0.09], [784, 0.18], [1047, 0.27], [1319, 0.4], [1568, 0.52], [2093, 0.7]],
      };
      (melodies[kind] || melodies.mid).forEach(([f, at]) => tone(f, at, { vol: 0.18, dur: 0.5 }));
      if (kind === "perfect") [0.9, 1.0, 1.1].forEach((at, i) => tone([2637, 3136, 3520][i], at, { vol: 0.05, overtone: 0 }));
    },
  };
})();

function playTone(kind) {
  if (kind === "good") Sound.good(currentStreak);
  else if (kind === "bad") Sound.bad();
  else Sound.chime();
}

// iOS: Audio erst nach erster Berührung freischalten
["pointerdown", "keydown"].forEach((type) =>
  window.addEventListener(type, () => Sound.unlock(), { once: true, passive: true }),
);

const lastPicked = new Map();
function pickFresh(key, list) {
  let choice;
  do {
    choice = list[Math.floor(Math.random() * list.length)];
  } while (list.length > 1 && choice === lastPicked.get(key));
  lastPicked.set(key, choice);
  return choice;
}

function setMood(emoji, kind) {
  const avatar = bubble.querySelector("span");
  avatar.textContent = emoji;
  bubble.classList.remove("mood-good", "mood-bad", "mood-hot", "mood-rescue");
  if (kind) bubble.classList.add(`mood-${kind}`);
}

function setQuizClasses() {
  const active = quizScreen.classList.contains("active");
  document.body.classList.toggle("streak-1", active && currentStreak >= 3);
  document.body.classList.toggle("streak-2", active && currentStreak >= 5);
  document.body.classList.toggle("streak-3", active && currentStreak >= 10);
  document.body.classList.toggle("last-life", active && mistakes === 2);
  document.body.classList.toggle("finale", active && currentQuestion >= questions.length - 3);
}

function clearQuizClasses() {
  ["streak-1", "streak-2", "streak-3", "last-life", "finale"].forEach((name) => document.body.classList.remove(name));
}

function toast(text) {
  if (reduceMotion) return;
  const element = fxElement("fx-toast", text, 1900);
  element.setAttribute("role", "status");
}

function updateStreak() {
  const streak = document.querySelector("#streak");
  streak.textContent = `${currentStreak}×`;
  streak.classList.toggle("hot", currentStreak >= 2);
  streak.classList.remove("bump");
  void streak.offsetWidth;
  streak.classList.toggle("idle", currentStreak === 0);
  if (currentStreak > 0) streak.classList.add("bump");
}

function showScreen(screen) {
  clearEffects();
  if (screen === welcomeScreen || screen === leaderboardScreen) applyScene({});
  if (screen !== quizScreen) clearQuizClasses();
  if (screen === welcomeScreen) renderResumeBanner();
  document.querySelectorAll(".screen").forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz(resume = null) {
  currentQuestion = resume ? resume.currentQuestion : 0;
  score = resume ? resume.score : 0;
  mistakes = resume ? resume.mistakes : 0;
  currentStreak = resume ? resume.currentStreak : 0;
  bestStreak = resume ? resume.bestStreak : 0;
  answerHistory = resume ? resume.answerHistory : [];
  lastCorrectPosition = -1;
  locked = false;
  savingEntry = false;
  quizStartedAt = resume ? resume.quizStartedAt : Date.now();
  quizRun += 1;
  setMood("F", null);
  document.querySelector("#quiz-player").textContent = playerName;
  document.querySelector("#mode-badge").textContent = rankedAttempt ? "♛ Gewertet" : "✿ Übung";
  document.querySelector("#mode-badge").classList.toggle("practice", !rankedAttempt);
  showScreen(quizScreen);
  renderQuestion();
}

function renderLives(breaking = false) {
  livesContainer.innerHTML = "";
  for (let index = 0; index < 3; index += 1) {
    const heart = document.createElement("span");
    heart.className = `life${index < 3 - mistakes ? "" : " lost"}${breaking && index === 3 - mistakes ? " breaking" : ""}`;
    heart.textContent = "♥";
    heart.setAttribute("aria-hidden", "true");
    livesContainer.appendChild(heart);
  }
  livesContainer.setAttribute("aria-label", `${3 - mistakes} von 3 Leben übrig`);
}

function renderRoundDots() {
  roundDots.innerHTML = "";
  questions.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.className = "round-dot";
    if (index < currentQuestion) dot.classList.add("done");
    if (index === currentQuestion) dot.classList.add("current");
    roundDots.appendChild(dot);
  });
}

// Deko sitzt an den Kartenkanten: Lage der Fragekarte als CSS-Variablen
function placeOnCard() {
  const card = document.querySelector(".question-card");
  if (!card.offsetHeight) return;
  let top = 0;
  for (let node = card; node; node = node.offsetParent) top += node.offsetTop;
  document.body.style.setProperty("--card-top", `${top}px`);
  document.body.style.setProperty("--card-bottom", `${top + card.offsetHeight}px`);
}
window.addEventListener("resize", placeOnCard);

function renderQuestion() {
  locked = false;
  clearEffects();
  const question = questions[currentQuestion];
  const questionCard = document.querySelector(".question-card");
  questionCard.classList.remove("question-enter");
  void questionCard.offsetWidth;
  questionCard.classList.add("question-enter");
  roundNumber.textContent = String(currentQuestion + 1);
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  difficulty.textContent = question.difficulty.split("· ")[1]; // die Rundenzahl steht schon in der Kopfzeile
  questionText.textContent = question.text;
  bubble.classList.remove("visible");
  bubbleText.textContent = "";
  setMood("F", null);
  nextButton.classList.remove("show");
  applyScene(NEUTRAL_SCENE);
  setQuizClasses();
  persistRun(currentQuestion);
  if (mistakes === 2) Sound.heartbeat();
  if (currentQuestion === questions.length - 3) toast("Finale! 3 Fragen noch 🔥");
  answerSticker.className = "answer-sticker";
  answerSticker.textContent = "";
  renderLives();
  renderRoundDots();
  updateStreak();

  answersContainer.innerHTML = "";
  // Antworten bei jedem Spiel neu mischen, damit kein Muster entsteht
  // Richtige Antwort nie zweimal hintereinander an derselben Position
  let order;
  let tries = 0;
  do {
    order = shuffled(question.answers.map((answer, index) => ({ answer, index })));
    tries += 1;
  } while (order.findIndex((item) => item.index === question.correct) === lastCorrectPosition && tries < 12);
  lastCorrectPosition = order.findIndex((item) => item.index === question.correct);
  order.forEach(({ answer, index }, position) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    const letter = document.createElement("span");
    letter.className = "answer-letter";
    letter.setAttribute("aria-hidden", "true");
    letter.textContent = "ABCD"[position];
    const label = document.createElement("span");
    label.className = "answer-text";
    label.textContent = answer;
    button.dataset.index = String(index);
    button.append(letter, label);
    button.dataset.position = String(position + 1);
    button.setAttribute("aria-keyshortcuts", String(position + 1));
    button.addEventListener("pointerdown", () => Sound.tap(), { passive: true });
    button.addEventListener("click", () => chooseAnswer(index));
    answersContainer.appendChild(button);
  });
  placeOnCard();
}

function chooseAnswer(index) {
  if (locked) return;
  locked = true;

  const question = questions[currentQuestion];
  const buttons = [];
  answersContainer.querySelectorAll(".answer-button").forEach((button) => {
    buttons[Number(button.dataset.index)] = button;
  });
  buttons.forEach((button) => {
    button.disabled = true;
  });

  const wasLastLife = mistakes === 2;
  const isCorrect = index === question.correct;
  answerHistory[currentQuestion] = isCorrect;
  if (isCorrect) {
    score += 1;
    currentStreak += 1;
    bestStreak = Math.max(bestStreak, currentStreak);
    buttons[index].classList.add("correct");
    const goodComments = [
      "Mega guet! Du hast wirklich zugehört.",
      "Ja! Genau so. Ich bin fast ein bisschen gerührt.",
      "Treffer! Du darfst beim nächsten Apéro neben mir sitzen.",
      "Stimmt! Du kennst mich besser als mein Navi.",
      "Richtig! Dafür gibt's einen Extra-Punkt im Herzen.",
    ];
    bubbleText.textContent = `${pickFresh("good", goodComments)} ${question.reveal}`;
    answerSticker.textContent = pickFresh("goodSticker", ["Mega guet! ✓", "Treffer! 🔥", "Slay! 💖", "Hammer! ✨", "Chapeau! 🎩"]);
    if (wasLastLife) setMood("🥹", "rescue");
    else if (currentStreak >= 5) setMood("🤩", "hot");
    else if (currentStreak >= 3) setMood("🔥", "hot");
    else setMood("😍", "good");
    answerSticker.className = "answer-sticker good show";
    playTone("good");
    if (navigator.vibrate) navigator.vibrate(30);
  } else {
    mistakes += 1;
    currentStreak = 0;
    buttons[index].classList.add("wrong");
    buttons[question.correct].classList.add("correct", "reveal-correct");
    const badComments = [
      "Oje, nei! Das hätte ich nie im Leben gesagt.",
      "Hoppla! Wir müssen dringend mal wieder einen Kafi trinken.",
      "Nope! Aber ich verzeih dir, diesmal noch.",
      "Fast... also nein, gar nicht fast. 😅",
      "Autsch! Merk dir das, es kommt vielleicht an der Prüfung.",
    ];
    bubbleText.textContent = `${pickFresh("bad", badComments)} ${question.reveal}`;
    answerSticker.textContent = pickFresh("badSticker", ["Oje, nei! 🙈", "Voll daneben 😅", "Cringe, aber süss", "Nope! 🙃", "Hoppla! 🫠"]);
    if (mistakes >= 3) setMood("😭", "bad");
    else if (mistakes === 2) setMood("😬", "bad");
    else setMood("🙈", "bad");
    Sound.sigh();
    answerSticker.className = "answer-sticker bad show";
    playTone("bad");
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  }

  updateStreak();

  // Auflösung: jetzt verwandelt sich der Raum
  applyScene(question.scene, { reveal: true });
  if (index === question.correct) {
    fxBurst(["✨", "💖", "⭐"], { amount: 14, origin: originOf(buttons[index]), spread: 120, velocity: 30 });
  }
  runEffects(question, index, index === question.correct);
  if (isCorrect && [3, 5, 10, 15, 20].includes(currentStreak)) {
    const labels = { 3: "3er-Serie! 🔥", 5: "5er-Serie! 🤩", 10: "10er-Serie! 👑", 15: "15er-Serie! Wahnsinn 💥", 20: "20 von 20! 🏆" };
    fxLater(() => {
      toast(labels[currentStreak]);
      Sound.sparkle();
      if (currentStreak >= 5) fxColorConfetti(currentStreak * 6, { x: 0.5, y: 0.4 });
    }, 380);
  }
  if (!isCorrect && wasLastLife) toast("Game over 💔");

  renderLives(!isCorrect);
  setQuizClasses();
  bubble.classList.remove("visible");
  void bubble.offsetWidth;
  bubble.classList.add("visible");
  persistRun(currentQuestion + 1);

  const run = quizRun;
  let advanced = false;
  const advance = () => {
    // Quiz wurde inzwischen abgebrochen oder neu gestartet
    if (advanced || run !== quizRun || !quizScreen.classList.contains("active")) return;
    advanced = true;
    pendingAdvance = null;
    window.clearTimeout(autoTimer);
    window.clearTimeout(showTimer);
    nextButton.classList.remove("show");
    currentQuestion += 1;
    if (mistakes >= 3 || currentQuestion >= questions.length) {
      revealResult(run);
    } else {
      renderQuestion();
    }
  };
  pendingAdvance = advance;
  nextButton.onclick = advance;
  nextButton.textContent = mistakes >= 3 || currentQuestion + 1 >= questions.length ? "Zum Ergebnis →" : "Weiter →";
  // Nach 2,2 s darf man selbst weiter, sonst geht es nach 7 s automatisch weiter
  showTimer = window.setTimeout(() => {
    if (!advanced && run === quizRun) nextButton.classList.add("show");
  }, 2200);
  autoTimer = window.setTimeout(advance, 7000);
}

// Trommelwirbel-Vorhang vor "Mein Urteil"
function revealResult(run) {
  clearRun();
  clearEffects();
  clearQuizClasses();
  const curtain = document.querySelector("#curtain");
  const wait = reduceMotion ? 250 : 1500;
  curtain.hidden = false;
  curtain.querySelector("p").textContent = mistakes >= 3 ? "Oje... Flavia zählt nach 🥁" : "Flavia rechnet... 🥁";
  requestAnimationFrame(() => curtain.classList.add("show"));
  Sound.drumroll(wait / 1000 - 0.15);
  window.setTimeout(() => {
    if (run !== quizRun) return;
    showResult();
    curtain.classList.remove("show");
    window.setTimeout(() => { curtain.hidden = true; }, 450);
  }, wait);
}

/* ---------- Spielstand bei Reload behalten ---------- */
const RUN_KEY = "flaviaQuizRun2"; // neue Fragenreihenfolge, alte Spielstände passen nicht mehr
function persistRun(nextIndex) {
  try {
    localStorage.setItem(RUN_KEY, JSON.stringify({
      playerName, rankedAttempt, currentQuestion: nextIndex, score, mistakes,
      currentStreak, bestStreak, answerHistory, quizStartedAt, savedAt: Date.now(),
    }));
  } catch (_) {}
}
function clearRun() {
  try { localStorage.removeItem(RUN_KEY); } catch (_) {}
}
function savedRun() {
  try {
    const run = JSON.parse(localStorage.getItem(RUN_KEY) || "null");
    if (!run || Date.now() - run.savedAt > 3 * 60 * 60 * 1000) return null;
    if (run.mistakes >= 3 || run.currentQuestion >= questions.length || run.currentQuestion < 1) return null;
    return run;
  } catch (_) {
    return null;
  }
}
function renderResumeBanner() {
  const banner = document.querySelector("#resume-banner");
  const run = savedRun();
  banner.hidden = !run;
  if (!run) return;
  banner.querySelector("p").textContent =
    `${run.playerName}, du warst bei Runde ${run.currentQuestion + 1} mit ${run.score} ${run.score === 1 ? "Punkt" : "Punkten"}` +
    (run.rankedAttempt ? " (gewertet)." : " (Übung).");
}

// Auto-Weiter pausiert, solange der Tab im Hintergrund ist
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    Sound.suspend();
    if (pendingAdvance) window.clearTimeout(autoTimer);
  } else {
    Sound.resume();
    if (pendingAdvance) autoTimer = window.setTimeout(pendingAdvance, 4000);
  }
});

// Tastatur: 1-4 antworten, Enter/Leertaste weiter
document.addEventListener("keydown", (event) => {
  if (!quizScreen.classList.contains("active") || event.target.matches("input, textarea")) return;
  if (!locked && /^[1-4]$/.test(event.key)) {
    const button = answersContainer.querySelector(`[data-position="${event.key}"]`);
    if (button) { event.preventDefault(); button.click(); }
  } else if (locked && pendingAdvance && nextButton.classList.contains("show") && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    pendingAdvance();
  }
});

function showResult() {
  clearRun();
  applyScene({ night: true });
  sceneStickers.innerHTML = "";
  showScreen(resultScreen);
  const durationMs = Date.now() - quizStartedAt;
  lastResultDuration = durationMs;
  document.querySelector("#result-player").textContent = playerName;
  const percentage = Math.round((score / questions.length) * 100);
  const ring = document.querySelector("#score-ring");
  const ringDegrees = Math.round((score / questions.length) * 360);

  document.querySelector("#score-value").textContent = String(score);
  document.querySelector("#score-total").textContent = `von ${questions.length} richtig`;
  document.querySelector("#accuracy-value").textContent = `${percentage}%`;
  document.querySelector("#best-streak").textContent = String(bestStreak);

  let savedBest = 0;
  try {
    savedBest = Number(localStorage.getItem("flaviaQuizBestScore")) || 0;
  } catch (_) {}
  newRecord = score > savedBest && score > 0;
  if (score > savedBest) {
    savedBest = score;
    try {
      localStorage.setItem("flaviaQuizBestScore", String(savedBest));
    } catch (_) {}
  }
  document.querySelector("#best-score").textContent = `${savedBest}/${questions.length}`;
  // Nadel gleitet von "Fremde" bis zum echten Wert
  const fill = document.querySelector("#relationship-fill");
  const marker = document.querySelector("#relationship-marker");
  fill.style.width = "0%";
  marker.style.left = "0%";
  window.setTimeout(() => {
    fill.style.width = `${percentage}%`;
    marker.style.left = `${percentage}%`;
  }, reduceMotion ? 0 : 500);
  ring.style.setProperty("--ring-fill", `${ringDegrees}deg`);

  let result;
  if (score === questions.length) {
    result = {
      kicker: "Offiziell: Flavorite 👑",
      title: "Okay, du bist wirklich dabei",
      recognition: "Du kennst mich besser als viele Leute in meinem Umfeld. Das ist jetzt nicht mehr Zufall.",
    };
  } else if (percentage >= 75) {
    result = {
      kicker: "Top Level",
      title: "Du kennst mich ziemlich gut",
      recognition: "Ein paar Details fehlen noch, aber du hast meinen ganzen Vibe schon verstanden.",
    };
  } else if (percentage >= 50) {
    result = {
      kicker: "Solider Überblick",
      title: "Wir kennen uns halbwegs",
      recognition: "Du kennst meinen Alltag ganz gut. Für die wirklich verrückten Details fehlt aber noch Zeit.",
    };
  } else if (percentage >= 25) {
    result = {
      kicker: "Noch viel zu erleben",
      title: "Wir sollten uns treffen",
      recognition: "Du hast ein paar Sachen erraten, aber die guten Storys kennst du noch nicht.",
    };
  } else {
    result = {
      kicker: "Du hast mich gerade kennengelernt",
      title: "Okay, wo warst du?",
      recognition: "Das war keine gute Runde für dich. Zum Glück bist du für eine zweite Runde sowieso eingeladen.",
    };
  }

  document.querySelector("#result-kicker").textContent = result.kicker;
  document.querySelector("#result-title").textContent = result.title;
  document.querySelector("#recognition").textContent = result.recognition;
  const finalMessages = {
    perfect: "Du hast mich wirklich komplett erwischt. Nicht mit Glück, mit Aufmerksamkeit. Das ist fast schon ein bisschen gefährlich.",
    high: "Du kennst meinen Stil, meine Geschichten und einen grossen Teil von mir. Ein paar Details fehlen noch, aber wir sind auf einem sehr guten Weg.",
    medium: "Du kennst mich inzwischen besser als beim ersten Blick. Für die richtig persönlichen Storys gibt es aber definitiv noch Gespräche.",
    low: "Du hast gerade erst gesehen, wie vielseitig ich sein kann. Das war erst die erste Runde von uns beiden.",
  };
  const finalMessage =
    percentage === 100 ? finalMessages.perfect :
    percentage >= 75 ? finalMessages.high :
    percentage >= 50 ? finalMessages.medium : finalMessages.low;
  document.querySelector("#final-message").textContent = finalMessage;

  animateScore(score);
  renderAnswerProfile();
  document.querySelector("#result-chase").textContent = "";
  document.querySelector("#ranked-cta").hidden = rankedAttempt;
  document.querySelector(".result-card").classList.toggle("practice-result", !rankedAttempt);
  document.querySelector(".result-heading").textContent = "Mein Urteil";
  saveAndShowResultBoard(
    rankedAttempt
      ? { name: playerName, score, total: questions.length, duration_ms: durationMs }
      : null,
  );
  if (score === questions.length) {
    fxColorConfetti(220, { x: 0.5, y: 0.6 });
    fxLater(() => fxFireworks(3600, ["👑", "💖", "✨"]), 400);
  } else if (percentage >= 75) {
    fxColorConfetti(160, { x: 0.5, y: 0.6 });
    fxLater(() => fxFireworks(2400, ["🥂", "💖", "✨"]), 500);
  } else {
    fxRain(["🥂", "✨", "🙈"], 12);
  }
  Sound.jingle(score === questions.length ? "perfect" : percentage >= 75 ? "high" : percentage >= 40 ? "mid" : "low");
}

function renderAnswerProfile() {
  const profile = document.querySelector("#answer-profile");
  profile.innerHTML = "";
  questions.forEach((question, index) => {
    const pill = document.createElement("span");
    const state = answerHistory[index] === true ? "hit" : answerHistory[index] === false ? "miss" : "open";
    pill.className = `profile-pill ${state}`;
    pill.textContent = state === "hit" ? "✓" : state === "miss" ? "✗" : "·";
    pill.title = `Runde ${index + 1}: ${question.difficulty.split("· ")[1]}`;
    pill.style.setProperty("--i", String(index));
    profile.appendChild(pill);
  });
  profile.setAttribute("aria-label", `${score} richtig, ${answerHistory.filter((h) => h === false).length} falsch`);
  const firstMiss = answerHistory.findIndex((h) => h === false);
  const insight = document.querySelector("#result-insight");
  if (score === questions.length) insight.textContent = "Fehlerlos. Alle 20. Ich bin sprachlos (fast). 👑";
  else if (firstMiss >= 0) {
    insight.textContent = `Erwischt hat dich Runde ${firstMiss + 1}: ${questions[firstMiss].difficulty.split("· ")[1]}.` +
      (bestStreak >= 3 ? ` Bester Lauf: ${bestStreak} in Folge.` : "");
  } else insight.textContent = "";
}

function animateScore(target) {
  const scoreElement = document.querySelector("#score-value");
  const startTime = performance.now();
  const duration = reduceMotion ? 1 : 1400;
  let shown = -1;

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(target * eased);
    if (value !== shown) {
      shown = value;
      if (value > 0) Sound.tick(value);
    }
    scoreElement.textContent = String(value);
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function createConfetti(amount) {
  const container = document.querySelector(".petals");
  for (let index = 0; index < amount; index += 1) {
    const heart = document.createElement("span");
    heart.className = "petal";
    heart.textContent = index % 3 === 0 ? "♥" : "✦";
    heart.style.width = "18px";
    heart.style.height = "18px";
    heart.style.display = "grid";
    heart.style.placeItems = "center";
    heart.style.background = "transparent";
    heart.style.color = index % 2 ? "#dc668f" : "#f1aec3";
    heart.style.fontSize = `${10 + Math.random() * 9}px`;
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${2.4 + Math.random() * 2.2}s`;
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    heart.style.setProperty("--drift", `${-120 + Math.random() * 240}px`);
    container.appendChild(heart);
    window.setTimeout(() => heart.remove(), 5200);
  }
}

function createPetals(amount) {
  const container = document.querySelector(".petals");
  for (let index = 0; index < amount; index += 1) {
    const petal = document.createElement("span");
    petal.className = "petal";
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${2.8 + Math.random() * 2.8}s`;
    petal.style.animationDelay = `${Math.random() * 0.8}s`;
    petal.style.setProperty("--drift", `${-90 + Math.random() * 180}px`);
    petal.style.transform = `rotate(${Math.random() * 180}deg)`;
    container.appendChild(petal);
    window.setTimeout(() => petal.remove(), 6500);
  }
}

playerForm.addEventListener("submit", handleStart);

// Sticker auf der Startseite: antippen und sie machen Quatsch
let discoTaps = [];
document.querySelectorAll(".sticker-cloud .sticker").forEach((sticker) => {
  sticker.addEventListener("click", () => {
    sticker.classList.remove("boing");
    void sticker.offsetWidth;
    sticker.classList.add("boing");
    const emoji = sticker.dataset.fx;
    if (emoji === "🪩") {
      const now = Date.now();
      discoTaps = discoTaps.filter((t) => now - t < 3000).concat(now);
      if (discoTaps.length >= 5) {
        discoTaps = [];
        toast("Party-Overdose! Sogar mir ist das zu viel 🪩");
        fxRain(["🪩", "🎉", "✨"], 36);
        fxFireworks(2400, ["🪩", "🎉"]);
        Sound.jingle("high");
        return;
      }
    }
    const animal = animalMap.find((entry) => entry.emoji === emoji);
    if (emoji === "🪩") fxFireworks(1200, ["🪩", "✨"]);
    else if (animal) fxWalk(emoji, { white: sticker.classList.contains("white-horse") });
    else fxBurst([emoji, "✨"], { amount: 12, origin: originOf(sticker) });
    playTone("result");
  });
});

// Eigenheiten beim Namen: Tiere tauchen auf, Flavia erkennt sich selbst
const nameHint = document.querySelector("#name-hint");
const seenNameAnimals = new Set();
let nameHintTimer = 0;
nameInput.addEventListener("input", () => {
  window.clearTimeout(nameHintTimer);
  nameHintTimer = window.setTimeout(() => {
    const value = nameInput.value.trim();
    animalsIn(value).forEach((animal) => {
      if (seenNameAnimals.has(animal.emoji)) return;
      seenNameAnimals.add(animal.emoji);
      fxWalk(animal.emoji, { white: animal.white });
    });
    let hint = "";
    if (/^flavia\b/i.test(value)) {
      hint = "Flavia?! Selber spielen ist geschummelt 😏";
      fxPop("😏", "fx-pop small");
    } else if (animalsIn(value).length) {
      hint = "Oh, Tierbesuch! 🐾";
    }
    nameHint.textContent = hint;
  }, 350);
});
playerForm.addEventListener("change", (event) => {
  if (event.target.name === "mode") modeError.textContent = "";
});
nameInput.addEventListener("input", () => {
  nameError.textContent = "";
  nameInput.removeAttribute("aria-invalid");
});
document.querySelector("#restart-button").addEventListener("click", () => {
  // Zurück zum Start, damit man neu wählen kann, ob gewertet wird.
  playerForm.querySelectorAll('input[name="mode"]').forEach((input) => {
    input.checked = false;
  });
  showScreen(welcomeScreen);
});
document.querySelector("#welcome-leaderboard-button").addEventListener("click", () => openLeaderboard(welcomeScreen));
document.querySelector("#result-full-board").addEventListener("click", () => openLeaderboard(resultScreen));
document.querySelector("#board-back-button").addEventListener("click", () => showScreen(previousScreen));
document.querySelector("#board-refresh-button").addEventListener("click", loadFullLeaderboard);
document.querySelector("#home-button").addEventListener("click", () => {
  const question = rankedAttempt
    ? "Quiz abbrechen? Dieser gewertete Versuch wird dann nicht gespeichert."
    : "Quiz abbrechen und zum Start zurück?";
  if (window.confirm(question)) {
    quizRun += 1;
    pendingAdvance = null;
    clearRun();
    showScreen(welcomeScreen);
  }
});
document.querySelector("#result-home-button").addEventListener("click", () => showScreen(welcomeScreen));
document.querySelector("#ranked-cta").addEventListener("click", () => {
  rankedAttempt = true;
  startQuiz();
});
document.querySelector("#resume-continue").addEventListener("click", () => {
  const run = savedRun();
  if (!run) return renderResumeBanner();
  playerName = run.playerName;
  rankedAttempt = run.rankedAttempt;
  startQuiz(run);
});
document.querySelector("#resume-discard").addEventListener("click", () => {
  clearRun();
  renderResumeBanner();
});
renderResumeBanner();
// Ergebnis als Story-Bild (1080x1920) zeichnen.
// Safe-Zones: oben 250 px und unten 320 px nur Deko (dort liegen IG/WhatsApp-Buttons).
function fitFont(ctx, text, weightFamily, maxSize, minSize, maxWidth) {
  let size = maxSize;
  ctx.font = `${weightFamily.replace("{s}", size)}`;
  while (size > minSize && ctx.measureText(text).width > maxWidth) {
    size -= 2;
    ctx.font = `${weightFamily.replace("{s}", size)}`;
  }
  if (ctx.measureText(text).width <= maxWidth) return text;
  let cut = text;
  while (cut.length > 1 && ctx.measureText(`${cut}…`).width > maxWidth) cut = [...cut].slice(0, -1).join("");
  return `${cut}…`;
}

function wrapText(ctx, text, maxWidth, maxLines) {
  const words = text.split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else line = test;
  });
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    lines.length = maxLines;
    lines[maxLines - 1] = `${lines[maxLines - 1].replace(/\s+\S*$/, "")}…`;
  }
  return lines;
}

function resultBadges() {
  const badges = [];
  if (!rankedAttempt) badges.push("Übungsrunde ✿");
  if (score === questions.length) badges.push("Fehlerlos! 👑");
  if (newRecord) badges.push("Rekord! 🏆");
  if (bestStreak >= 3) badges.push(`Serie ${bestStreak}× 🔥`);
  badges.push(`Zeit ${formatDuration(lastResultDuration).replace(" min", "")} ⏱️`);
  return badges.slice(0, 4);
}

// Bei 20 von 20 kann niemand mehr schaffen
function challengeText() {
  return score === questions.length ? "Schaffst du das auch?" : "Schaffst du mehr?";
}

let lastResultDuration = 0;
async function resultImage() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const W = 1080;
  const H = 1920;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  const ink = "#4a1430";
  const swiss = "#e30a3a";
  const percentage = Math.round((score / questions.length) * 100);

  const perfect = score === questions.length;
  const font = (size, family) => { ctx.font = `${size}px ${family}`; };
  const hand = '"Gochi Hand", cursive';
  const display = '"Bagel Fat One", sans-serif';
  const body = "Nunito, sans-serif";
  const onBackground = perfect ? "#ffe6f3" : ink;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  // Hintergrund: Schweizer Kreuze am Tag, Zürich bei Nacht für 20 von 20
  ctx.fillStyle = perfect ? "#2a0f2e" : "#ff9cc4";
  ctx.fillRect(0, 0, W, H);
  // Strahlen hinter der Karte ziehen den Blick auf die Punktzahl
  ctx.save();
  ctx.translate(W / 2, 900);
  ctx.fillStyle = perfect ? "rgba(255,79,163,.2)" : "rgba(255,255,255,.17)";
  for (let i = 0; i < 12; i += 1) {
    const angle = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(angle) * 1400, Math.sin(angle) * 1400);
    ctx.lineTo(Math.cos(angle + Math.PI / 12) * 1400, Math.sin(angle + Math.PI / 12) * 1400);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle = perfect ? "rgba(255,230,243,.1)" : "rgba(255,255,255,.26)";
  for (let y = 48; y < H; y += 144) {
    for (let x = 36; x < W; x += 144) {
      ctx.fillRect(x + 16, y, 16, 48);
      ctx.fillRect(x, y + 16, 48, 16);
    }
  }

  const outlined = (text, x, y, size, fill = "#fff") => {
    font(size, display);
    ctx.lineJoin = "round";
    ctx.lineWidth = size / 9;
    ctx.fillStyle = ctx.strokeStyle = swiss;
    ctx.strokeText(text, x + size / 16, y + size / 14);
    ctx.fillText(text, x + size / 16, y + size / 14);
    ctx.strokeStyle = ink;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
  };
  // Emoji mit weissem Stickerrand
  const sticker = (emoji, x, y, size, tilt) => {
    const cut = document.createElement("canvas");
    cut.width = cut.height = size * 1.6;
    const c = cut.getContext("2d");
    c.font = `${size}px sans-serif`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(emoji, size * 0.8, size * 0.8);
    const edge = document.createElement("canvas");
    edge.width = edge.height = cut.width;
    const e = edge.getContext("2d");
    for (let i = 0; i < 24; i += 1) {
      e.drawImage(cut, Math.cos((i * Math.PI) / 12) * 9, Math.sin((i * Math.PI) / 12) * 9);
    }
    e.globalCompositeOperation = "source-in";
    e.fillStyle = "#fff";
    e.fillRect(0, 0, edge.width, edge.height);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((tilt * Math.PI) / 180);
    ctx.drawImage(edge, -size * 0.8, -size * 0.8);
    ctx.drawImage(cut, -size * 0.8, -size * 0.8);
    ctx.restore();
  };
  const box = (x, y, w, h, radius, fill, shadow, line) => {
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.roundRect(x + shadow, y + shadow, w, h, radius); ctx.fill();
    ctx.fillStyle = fill;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, radius); ctx.fill();
    ctx.lineWidth = line; ctx.strokeStyle = ink; ctx.stroke();
  };

  // Oben und unten je rund 250 px frei für die Story-Bedienung
  ctx.fillStyle = onBackground;
  font(62, hand);
  ctx.fillText(perfect ? "20 von 20! Fehlerlos" : "Ich habe gespielt:", W / 2, 262);
  ctx.save();
  ctx.translate(W / 2, 382);
  ctx.rotate(-0.035);
  outlined("Flavias Quiz", 0, 0, 156);
  ctx.restore();

  // Karte
  const cx = 100, cy = 550, cw = 880, ch = 760;
  box(cx, cy, cw, ch, 64, "#fff", 18, 10);

  // Namensschild auf der Kartenkante
  font(54, body);
  const label = fitFont(ctx, `Für ${playerName}`, "900 {s}px Nunito, sans-serif", 54, 34, 600);
  const labelWidth = ctx.measureText(label).width + 88;
  ctx.save();
  ctx.translate(W / 2, cy);
  ctx.rotate(-0.025);
  box(-labelWidth / 2, -50, labelWidth, 100, 24, "#fff59c", 8, 7);
  ctx.fillStyle = ink;
  ctx.fillText(label, 0, 4);
  ctx.restore();

  outlined(String(score), W / 2, cy + 255, 370, perfect ? "#ffd34f" : "#ff4fa3");
  ctx.fillStyle = "#7a5368";
  ctx.font = `800 48px ${body}`;
  ctx.fillText(`von ${questions.length} richtig`, W / 2, cy + 478);

  ctx.fillStyle = ink;
  const title = document.querySelector("#result-title").textContent;
  fitFont(ctx, title, `{s}px ${display}`, 62, 44, cw - 130);
  ctx.fillText(title, W / 2, cy + 568);

  // Urteils-Balken Fremde -> Seelenverwandte
  const bx = cx + 80, bw = cw - 160, by = cy + 646;
  const filled = Math.max(26, (bw * percentage) / 100);
  ctx.fillStyle = "#f9d5e3";
  ctx.beginPath(); ctx.roundRect(bx, by, bw, 26, 13); ctx.fill();
  ctx.fillStyle = swiss;
  ctx.beginPath(); ctx.roundRect(bx, by, filled, 26, 13); ctx.fill();
  ctx.lineWidth = 5; ctx.strokeStyle = ink;
  ctx.beginPath(); ctx.roundRect(bx, by, bw, 26, 13); ctx.stroke();
  sticker("💖", bx + Math.min(bw - 14, filled), by + 13, 64, 0);
  ctx.fillStyle = "#7a5368";
  ctx.font = `800 34px ${body}`;
  ctx.textAlign = "left"; ctx.fillText("Fremde", bx, by + 78);
  ctx.textAlign = "right"; ctx.fillText("Seelenverwandte", bx + bw, by + 78);
  ctx.textAlign = "center";

  // Sticker kleben auf den Kartenecken und lassen den Text frei
  if (perfect) sticker("👑", W / 2 + 262, cy + 142, 140, 18);
  sticker("🎉", cx + 26, cy + 60, 160, -10);
  sticker(perfect ? "🪩" : "🦋", cx + cw - 20, perfect ? cy + 350 : cy + 70, 160, 12);

  // Auszeichnungen: garantiert eine Zeile, sonst die letzten weglassen
  const badges = resultBadges().slice(0, 3);
  ctx.font = `900 36px ${body}`;
  const pad = 28, gap = 18, badgeHeight = 72;
  const widths = badges.map((badge) => ctx.measureText(badge).width + pad * 2);
  const rowWidth = () => widths.reduce((sum, width) => sum + width + gap, -gap);
  while (widths.length > 1 && rowWidth() > cw) widths.pop();
  let x = (W - rowWidth()) / 2;
  widths.forEach((width, index) => {
    box(x, cy + ch + 52, width, badgeHeight, 36, "#fff", 6, 5);
    ctx.fillStyle = ink;
    ctx.fillText(badges[index], x + width / 2, cy + ch + 52 + badgeHeight / 2 + 2);
    x += width + gap;
  });

  ctx.fillStyle = onBackground;
  font(62, display);
  ctx.fillText(challengeText(), W / 2, 1506);
  const url = "flaviaquiz.github.io";
  ctx.font = `900 44px ${body}`;
  const urlWidth = ctx.measureText(url).width + 88;
  box((W - urlWidth) / 2, 1560, urlWidth, 88, 44, swiss, 8, 6);
  ctx.fillStyle = "#fff";
  ctx.fillText(url, W / 2, 1606);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

// Teilen-Fenster: Vorschau + Teilen/Speichern/Kopieren (klappt auch in In-App-Browsern)
const shareSheet = document.querySelector("#share-sheet");
let shareFile = null;
let shareUrl = "";
function shareText() {
  return `Ich habe ${score} von ${questions.length} Fragen in Flavias Quiz richtig! ${challengeText()} 💖 https://flaviaquiz.github.io/`;
}
function closeShareSheet() {
  shareSheet.classList.remove("open");
  window.setTimeout(() => { shareSheet.hidden = true; }, 250);
}
document.querySelector("#share-button").addEventListener("click", async () => {
  const button = document.querySelector("#share-button");
  button.disabled = true;
  try {
    const blob = await resultImage();
    shareFile = blob ? new File([blob], "flavias-quiz.png", { type: "image/png" }) : null;
    if (shareUrl) URL.revokeObjectURL(shareUrl);
    shareUrl = blob ? URL.createObjectURL(blob) : "";
    document.querySelector("#share-preview").src = shareUrl;
    const download = document.querySelector("#share-download");
    download.href = shareUrl;
    const canFiles = Boolean(shareFile && navigator.canShare && navigator.canShare({ files: [shareFile] }));
    document.querySelector("#share-native").hidden = !(canFiles || navigator.share);
    document.querySelector("#share-tip").textContent = canFiles
      ? "Tipp auf Teilen und wähle Story oder Status."
      : window.matchMedia("(hover: hover)").matches
        ? "Speichere das Bild und poste es in deiner Story oder im Status."
        : "Lange aufs Bild drücken zum Sichern, dann in Story oder Status posten.";
    shareSheet.hidden = false;
    requestAnimationFrame(() => shareSheet.classList.add("open"));
  } finally {
    button.disabled = false;
  }
});
document.querySelector("#share-native").addEventListener("click", async () => {
  try {
    if (shareFile && navigator.canShare && navigator.canShare({ files: [shareFile] })) {
      await navigator.share({ files: [shareFile], text: shareText() });
    } else if (navigator.share) {
      await navigator.share({ title: "Flavias Quiz", text: shareText() });
    }
  } catch (_) {}
});
document.querySelector("#share-copy").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(shareText());
    button.textContent = "Kopiert! ✓";
  } catch (_) {
    button.textContent = "Kopieren ging nicht 😕";
  }
  window.setTimeout(() => { button.textContent = "Text + Link kopieren"; }, 1800);
});
document.querySelector("#share-close").addEventListener("click", closeShareSheet);
shareSheet.addEventListener("click", (event) => { if (event.target === shareSheet) closeShareSheet(); });
document.addEventListener("keydown", (event) => { if (event.key === "Escape" && !shareSheet.hidden) closeShareSheet(); });

const soundButton = document.querySelector("#sound-button");
function renderSoundButton() {
  soundButton.textContent = Sound.enabled ? "♪" : "×";
  soundButton.setAttribute("aria-label", Sound.enabled ? "Töne ausschalten" : "Töne einschalten");
  soundButton.setAttribute("aria-pressed", String(Sound.enabled));
}
soundButton.addEventListener("click", () => {
  Sound.setEnabled(!Sound.enabled);
  renderSoundButton();
  if (Sound.enabled) Sound.chime();
});
renderSoundButton();

// Titel: Buchstaben hüpfen einzeln herein
document.querySelectorAll(".title-word").forEach((word, wordIndex) => {
  const letters = [...word.textContent];
  word.textContent = "";
  letters.forEach((letter, index) => {
    const span = document.createElement("span");
    span.className = "title-letter";
    span.textContent = letter;
    span.style.setProperty("--i", String(wordIndex * 7 + index));
    word.appendChild(span);
  });
});
