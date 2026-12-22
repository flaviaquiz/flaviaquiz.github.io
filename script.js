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
    reveal: "Lehrerin! Ein bisschen Weisheit, ein bisschen Chaos. 📚",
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
    difficulty: "Runde 4 · Tierliebe",
    text: "Welche zwei Tiere liebe ich am meisten?",
    answers: ["Hunde und schwarze Pferde", "Katzen und weisse Pferde", "Katzen und braune Hasen", "Hunde und weisse Kaninchen"],
    correct: 1,
    reveal: "Katzen und weisse Pferde. Kuschelig und elegant, so wie ich. 🐈🤍",
    scene: {"bg": "#c7ecd9", "stickers": ["🐾", "🌿", "🐾"]},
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
    reveal: "Basteln! Schere, Leim, Glitzer und ein bisschen Chaos. ✂️",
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
    difficulty: "Runde 11 · Herzenswunsch",
    text: "Welches Haustier würde ich sofort adoptieren?",
    answers: ["Einen Hundewelpen", "Ein Kaninchen", "Ein Mini-Schwein", "Eine Katze"],
    correct: 3,
    reveal: "Eine Katze! Kuschelig, eigenständig, mit eigener Agenda. Wie ich. 😼",
    scene: {"bg": "#ffd0b5", "stickers": ["🐾", "🧶", "🐟"]},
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
let audioContext = null;
let soundEnabled = true;
let playerName = "";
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

async function loadFullLeaderboard() {
  const status = document.querySelector("#board-status");
  const list = document.querySelector("#board-list");
  status.className = "board-status";
  status.textContent = "Rangliste wird geladen…";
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
    status.textContent = "Die Rangliste ist gerade nicht erreichbar. Bitte später nochmal versuchen.";
  }
}

async function saveAndShowResultBoard(entry) {
  const status = document.querySelector("#result-board-status");
  const list = document.querySelector("#result-board-list");
  status.className = "board-status";
  list.innerHTML = "";

  if (entry) {
    status.textContent = "Dein Ergebnis wird eingetragen…";
    try {
      await leaderboardStore.add(entry);
      lastEntry = entry;
    } catch (_) {
      status.className = "board-status error";
      status.textContent = "Dein Ergebnis konnte nicht gespeichert werden. ";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "text-button small";
      retry.textContent = "Nochmal versuchen";
      retry.addEventListener("click", () => saveAndShowResultBoard(entry));
      status.appendChild(retry);
      return;
    }
  } else {
    status.textContent = "Rangliste wird geladen…";
  }

  try {
    const ranked = rankEntries(await leaderboardStore.list());
    const meIndex = renderBoardList(list, ranked, { limit: 5, meName: entry ? entry.name : "" });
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
    status.className = "board-status error";
    status.textContent = entry
      ? "Gespeichert! Die Rangliste kann gerade aber nicht geladen werden."
      : "Die Rangliste ist gerade nicht erreichbar.";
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

function fxElement(className, content, lifetime) {
  const element = document.createElement("span");
  element.className = `fx ${className}`;
  element.textContent = content;
  fxLayer.appendChild(element);
  window.setTimeout(() => element.remove(), lifetime);
  return element;
}

// Tier oder Objekt läuft quer über den Bildschirm
// Emojis, die je nach Gerät nach rechts statt nach links schauen
const isApple = /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
const facesRight = new Set(isApple ? ["👟"] : []);

function fxWalk(emoji, { white = false, delay = 0, reverse = Math.random() < 0.5 } = {}) {
  if (reduceMotion) return;
  window.setTimeout(() => {
    const walker = fxElement(
      `fx-walk${reverse ? " reverse" : ""}${white ? " white" : ""}${facesRight.has(emoji) ? " faces-right" : ""}`,
      emoji,
      4200,
    );
    walker.style.bottom = `${24 + Math.random() * 10}%`;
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

function fxBurst(emojis, { amount = 18, origin, spread = 90, velocity = 38, gravity = 1 } = {}) {
  if (reduceMotion || !confettiFx) return;
  const shapes = emojiShapes(emojis);
  confettiFx({ particleCount: amount, spread, startVelocity: velocity, gravity, ticks: 220, scalar: 2.4, flat: true, shapes, origin: origin || { x: 0.5, y: 0.45 }, zIndex: 40 });
}

function fxRain(emojis, amount = 14) {
  if (reduceMotion || !confettiFx) return;
  const shapes = emojiShapes(emojis);
  [0.2, 0.5, 0.8].forEach((x, index) =>
    window.setTimeout(() => confettiFx({ particleCount: Math.ceil(amount / 3), angle: 270, spread: 70, startVelocity: 12, gravity: 0.7, drift: (Math.random() - 0.5), ticks: 260, scalar: 2.2, flat: true, shapes, origin: { x, y: -0.08 }, zIndex: 40 }), index * 140),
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
    if (Date.now() < end) window.setTimeout(frame, 380);
  })();
}

function fxSprinkle() {
  if (reduceMotion) return;
  fxPop("🧂", "fx-shaker");
  if (!confettiFx) return;
  [250, 600, 950, 1300].forEach((delay) =>
    window.setTimeout(() => confettiFx({ particleCount: 45, angle: 270, spread: 35, startVelocity: 14, gravity: 1.3, ticks: 140, scalar: 0.55, shapes: ["square"], colors: ["#ffcf1f", "#f5b700", "#ffe066", "#e8a200"], origin: { x: 0.5, y: 0.2 }, zIndex: 40 }), delay),
  );
}

function fxFlash(kind) {
  if (reduceMotion) return;
  fxElement(`fx-flash ${kind}`, "", 1300);
}

function fxCrash(emoji) {
  if (reduceMotion) return;
  fxElement("fx-crash", emoji, 2600);
  window.setTimeout(() => {
    fxPop("💥", "fx-pop small");
    document.querySelector(".question-card").classList.add("bonk");
    window.setTimeout(() => document.querySelector(".question-card").classList.remove("bonk"), 500);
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

function applyScene(scene = {}) {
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

function playTone(kind) {
  if (!soundEnabled) return;
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const now = audioContext.currentTime;
    const notes = kind === "good" ? [523.25, 659.25, 783.99] : kind === "bad" ? [220, 196] : [392, 523.25];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = kind === "bad" ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0.0001, now + index * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.055, now + index * 0.07 + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + index * 0.07 + 0.16);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(now + index * 0.07);
      oscillator.stop(now + index * 0.07 + 0.18);
    });
  } catch (_) {
    soundEnabled = false;
  }
}

function updateStreak() {
  const streak = document.querySelector("#streak");
  streak.textContent = `${currentStreak}×`;
  streak.classList.toggle("hot", currentStreak >= 2);
}

function showScreen(screen) {
  if (screen === welcomeScreen || screen === leaderboardScreen) applyScene({});
  document.querySelectorAll(".screen").forEach((item) => item.classList.remove("active"));
  screen.classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  mistakes = 0;
  currentStreak = 0;
  bestStreak = 0;
  locked = false;
  quizStartedAt = Date.now();
  quizRun += 1;
  document.querySelector("#quiz-player").textContent = playerName;
  document.querySelector("#mode-badge").textContent = rankedAttempt ? "♛ Gewertet" : "✿ Übung";
  document.querySelector("#mode-badge").classList.toggle("practice", !rankedAttempt);
  showScreen(quizScreen);
  renderQuestion();
}

function renderLives() {
  livesContainer.innerHTML = "";
  for (let index = 0; index < 3; index += 1) {
    const heart = document.createElement("span");
    heart.className = `life${index < 3 - mistakes ? "" : " lost"}`;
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

function renderQuestion() {
  locked = false;
  const question = questions[currentQuestion];
  const questionCard = document.querySelector(".question-card");
  questionCard.classList.remove("question-enter");
  void questionCard.offsetWidth;
  questionCard.classList.add("question-enter");
  roundNumber.textContent = String(currentQuestion + 1);
  progressFill.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  difficulty.textContent = question.difficulty;
  questionText.textContent = question.text;
  bubble.classList.remove("visible");
  nextButton.classList.remove("show");
  applyScene(question.scene);
  answerSticker.className = "answer-sticker";
  renderLives();
  renderRoundDots();
  updateStreak();

  answersContainer.innerHTML = "";
  // Antworten bei jedem Spiel neu mischen, damit kein Muster entsteht
  shuffled(question.answers.map((answer, index) => ({ answer, index }))).forEach(({ answer, index }, position) => {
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
    button.addEventListener("click", () => chooseAnswer(index));
    answersContainer.appendChild(button);
  });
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

  if (index === question.correct) {
    score += 1;
    currentStreak += 1;
    bestStreak = Math.max(bestStreak, currentStreak);
    buttons[index].classList.add("correct");
    const goodComments = [
      "Mega guet! Du hast wirklich zugehört.",
      "Ja! Genau so. Ich bin fast ein bisschen gerührt.",
      "Treffer! Du darfst beim nächsten Apéro neben mir sitzen.",
      "Stimmt! Du kennst mich besser als mein Navi.",
      "Richtig! Dafür gibt's eine Extraportion Aromat.",
    ];
    bubbleText.textContent = `${goodComments[Math.floor(Math.random() * goodComments.length)]} ${question.reveal}`;
    answerSticker.textContent = ["Mega guet! ✓", "Treffer! 🔥", "Slay! 💖", "Hammer! ✨", "Chapeau! 🎩"][Math.floor(Math.random() * 5)];
    answerSticker.className = "answer-sticker good show";
    playTone("good");
    if (navigator.vibrate) navigator.vibrate(30);
  } else {
    mistakes += 1;
    currentStreak = 0;
    buttons[index].classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    const badComments = [
      "Oje, nei! Das hätte ich nie im Leben gesagt.",
      "Hoppla! Wir müssen dringend mal wieder einen Kafi trinken.",
      "Nope! Aber ich verzeih dir, diesmal noch.",
      "Fast... also nein, gar nicht fast. 😅",
      "Autsch! Merk dir das, es kommt vielleicht an der Prüfung.",
    ];
    bubbleText.textContent = `${badComments[Math.floor(Math.random() * badComments.length)]} ${question.reveal}`;
    answerSticker.textContent = ["Oje, nei! 🙈", "Voll daneben 😅", "Cringe, aber süss", "Nope! 🙃", "Hoppla! 🫠"][Math.floor(Math.random() * 5)];
    answerSticker.className = "answer-sticker bad show";
    playTone("bad");
    if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  }

  updateStreak();

  if (index === question.correct) {
    fxBurst(["✨", "💖", "⭐"], { amount: 14, origin: originOf(buttons[index]), spread: 120, velocity: 30 });
  }
  runEffects(question, index, index === question.correct);
  if (currentStreak === 3 || currentStreak === 6 || currentStreak === 10) {
    window.setTimeout(() => fxPop(currentStreak >= 10 ? "👑" : "🔥", "fx-pop small corner"), 500);
  }

  renderLives();
  bubble.classList.add("visible");

  const run = quizRun;
  let advanced = false;
  const advance = () => {
    // Quiz wurde inzwischen abgebrochen oder neu gestartet
    if (advanced || run !== quizRun || !quizScreen.classList.contains("active")) return;
    advanced = true;
    nextButton.classList.remove("show");
    currentQuestion += 1;
    if (mistakes >= 3 || currentQuestion >= questions.length) {
      showResult();
    } else {
      renderQuestion();
    }
  };
  nextButton.onclick = advance;
  nextButton.textContent = mistakes >= 3 || currentQuestion + 1 >= questions.length ? "Zum Ergebnis →" : "Weiter →";
  // Nach 2,2 s darf man selbst weiter, sonst geht es nach 7 s automatisch weiter
  window.setTimeout(() => {
    if (!advanced && run === quizRun) nextButton.classList.add("show");
  }, 2200);
  window.setTimeout(advance, 7000);
}

function showResult() {
  applyScene({ night: true });
  sceneStickers.innerHTML = "";
  showScreen(resultScreen);
  const durationMs = Date.now() - quizStartedAt;
  document.querySelector("#result-player").textContent = playerName;
  const percentage = Math.round((score / questions.length) * 100);
  const ring = document.querySelector("#score-ring");
  const ringDegrees = Math.round((score / questions.length) * 360);

  document.querySelector("#score-value").textContent = String(score);
  document.querySelector("#score-total").textContent = `von ${questions.length} Runden`;
  document.querySelector("#flavia-mentions").textContent = String(score);
  document.querySelector("#accuracy-value").textContent = `${percentage}%`;
  document.querySelector("#best-streak").textContent = String(bestStreak);

  let savedBest = 0;
  try {
    savedBest = Number(localStorage.getItem("flaviaQuizBestScore")) || 0;
  } catch (_) {}
  if (score > savedBest) {
    savedBest = score;
    try {
      localStorage.setItem("flaviaQuizBestScore", String(savedBest));
    } catch (_) {}
  }
  document.querySelector("#best-score").textContent = `${savedBest}/${questions.length}`;
  document.querySelector("#relationship-fill").style.width = `${percentage}%`;
  document.querySelector("#relationship-marker").style.left = `${percentage}%`;
  ring.style.background =
    `radial-gradient(circle, #fff 0 57%, transparent 58%), ` +
    `conic-gradient(var(--hot-pink) 0deg ${ringDegrees}deg, #f6dbe5 ${ringDegrees}deg 360deg)`;

  let result;
  if (score === questions.length) {
    result = {
      kicker: "Best Friends Forever",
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
  saveAndShowResultBoard(
    rankedAttempt
      ? { name: playerName, score, total: questions.length, duration_ms: durationMs }
      : null,
  );
  if (percentage >= 75) {
    fxColorConfetti(160, { x: 0.5, y: 0.6 });
    window.setTimeout(() => fxFireworks(2400, ["🥂", "💖", "✨"]), 500);
  } else {
    fxRain(["🥂", "✨", "🙈"], 12);
  }
  playTone(percentage >= 75 ? "good" : "result");
}

function animateScore(target) {
  const scoreElement = document.querySelector("#score-value");
  const startTime = performance.now();
  const duration = 850;

  function tick(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    scoreElement.textContent = String(Math.round(target * eased));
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
document.querySelectorAll(".sticker-cloud .sticker").forEach((sticker) => {
  sticker.addEventListener("click", () => {
    sticker.classList.remove("boing");
    void sticker.offsetWidth;
    sticker.classList.add("boing");
    const emoji = sticker.dataset.fx;
    const animal = animalMap.find((entry) => entry.emoji === emoji);
    if (emoji === "🧂") fxSprinkle();
    else if (emoji === "🚋") fxWalk("🚋");
    else if (emoji === "🪩") fxFireworks(1200, ["🪩", "✨"]);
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
    } else if (/aromat/i.test(value)) {
      hint = "Ein Name mit Aromat? Respekt. 🧂";
      fxSprinkle();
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
    showScreen(welcomeScreen);
  }
});
document.querySelector("#result-home-button").addEventListener("click", () => showScreen(welcomeScreen));
// Ergebnis als Story-Bild (1080x1350) zeichnen
async function resultImage() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext("2d");
  const ink = "#4a1430";
  ctx.fillStyle = "#ff9cc4";
  ctx.fillRect(0, 0, 1080, 1350);
  ctx.fillStyle = "rgba(255,255,255,.3)";
  for (let y = 20; y < 1350; y += 90) {
    for (let x = 20; x < 1080; x += 90) {
      ctx.fillRect(x + 14, y, 14, 42);
      ctx.fillRect(x, y + 14, 42, 14);
    }
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const outlined = (text, x, y, size, fill = "#fff") => {
    ctx.font = `${size}px "Bagel Fat One", sans-serif`;
    ctx.lineJoin = "round";
    ctx.lineWidth = size / 9;
    ctx.fillStyle = "#e30a3a";
    ctx.fillText(text, x + size / 16, y + size / 14);
    ctx.strokeStyle = ink;
    ctx.strokeText(text, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(text, x, y);
  };
  ctx.fillStyle = "#000";
  ctx.font = '120px sans-serif';
  [["🐈", 140, 150], ["🧂", 940, 160], ["🥒", 150, 1200], ["💖", 930, 1210]].forEach(([e, x, y]) => ctx.fillText(e, x, y));
  ctx.fillStyle = ink;
  ctx.font = '54px "Gochi Hand", cursive';
  ctx.fillText("Ich habe Flavias Quiz gespielt!", 540, 190);
  outlined("Flavias Quiz", 540, 320, 120);
  // Karte
  ctx.fillStyle = ink;
  ctx.beginPath(); ctx.roundRect(130, 450, 840, 600, 48); ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath(); ctx.roundRect(118, 436, 840, 600, 48); ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = ink; ctx.stroke();
  ctx.fillStyle = ink;
  ctx.font = '900 46px Nunito, sans-serif';
  ctx.fillText(playerName, 538, 520);
  outlined(String(score), 538, 690, 260, "#ff4fa3");
  ctx.fillStyle = "#9b6b80";
  ctx.font = '800 40px Nunito, sans-serif';
  ctx.fillText(`von ${questions.length} richtig`, 538, 840);
  ctx.fillStyle = "#e30a3a";
  ctx.font = '50px "Gochi Hand", cursive';
  ctx.fillText(document.querySelector("#result-title").textContent, 538, 940);
  ctx.fillStyle = ink;
  ctx.font = '900 44px Nunito, sans-serif';
  ctx.fillText("Schaffst du mehr? 👀", 540, 1130);
  ctx.font = '800 38px Nunito, sans-serif';
  ctx.fillText("flaviaquiz.github.io", 540, 1200);
  return new Promise((resolve) => canvas.toBlob(resolve, "image/png"));
}

document.querySelector("#share-button").addEventListener("click", async () => {
  const button = document.querySelector("#share-button");
  const url = "https://flaviaquiz.github.io/";
  const text = `Ich habe ${score} von ${questions.length} Fragen in Flavias Quiz richtig! Schaffst du mehr? 💖`;
  try {
    const blob = await resultImage();
    const file = blob && new File([blob], "flavias-quiz.png", { type: "image/png" });
    if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], text: `${text} ${url}` });
      return;
    }
    if (navigator.share) {
      await navigator.share({ title: "Flavias Quiz", text, url });
      return;
    }
    if (file) {
      // Desktop: Bild herunterladen und Text kopieren
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = "flavias-quiz.png";
      link.click();
    }
    await navigator.clipboard.writeText(`${text} ${url}`);
    const original = button.innerHTML;
    button.textContent = "Gespeichert!";
    window.setTimeout(() => { button.innerHTML = original; }, 1600);
  } catch (error) {
    if (error && error.name === "AbortError") return;
  }
});


document.querySelector("#sound-button").addEventListener("click", (event) => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "♪" : "×";
  event.currentTarget.setAttribute("aria-label", soundEnabled ? "Töne ausschalten" : "Töne einschalten");
  event.currentTarget.setAttribute("aria-pressed", String(soundEnabled));
  if (soundEnabled) playTone("result");
});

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
