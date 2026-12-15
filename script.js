// scene: Hintergrund pro Frage (bg = Farbe, night = Party-Look)
// fx: Eigenheit, die nach der Antwort abläuft
const questions = [
  {
    difficulty: "Runde 1 · Zum Aufwärmen",
    text: "In welcher Stadt lebt Flavia?",
    answers: ["Basel", "Bern", "Zürich", "Luzern"],
    correct: 2,
    reveal: "Zürich! See, Tram, Berge in Sichtweite und immer irgendwo eine Party.",
    scene: { bg: "#ff8fa8", stickers: ["🇨🇭", "🏔️", "⛲"] },
    fx: { walk: "🚋", rain: ["🇨🇭", "🧀", "🍫"] },
  },
  {
    difficulty: "Runde 2 · Beruf",
    text: "Was macht Flavia beruflich?",
    answers: ["Lehrerin", "Buchhalterin", "Erzieherin", "Personaltrainerin"],
    correct: 0,
    reveal: "Ich bin Lehrerin, ein bisschen Weisheit, ein bisschen Chaos.",
    scene: { bg: "#ff9cc4", stickers: ["🍎", "📚", "✏️"] },
    fx: { rain: ["🍎", "📚", "✏️"] },
  },
  {
    difficulty: "Runde 3 · Stil",
    text: "Welche Farbe passt am besten zu Flavia?",
    answers: ["Grün", "Blau", "Pink", "Hellblau"],
    correct: 2,
    reveal: "Pink natürlich, auffällig, verspielt und zu hundert Prozent ich.",
    scene: { bg: "#ff7eb6", stickers: ["🎀", "💖", "🦩"] },
    fx: { flash: "pink", rain: ["💖", "🎀", "🌸"] },
  },
  {
    difficulty: "Runde 4 · Tierliebe",
    text: "Welche beiden Tiere gehören zu Flavias Favoriten?",
    answers: ["Hunde und schwarze Pferde", "Katzen und weisse Pferde", "Katzen und braune Hasen", "Hunde und weisse Kaninchen"],
    correct: 1,
    reveal: "Meine Lieblingstiere sind Katzen und weisse Pferde, kuschelig und elegant.",
    scene: { bg: "#c7ecd9", stickers: ["🐾", "🌿", "🐾"] },
    fx: {},
  },
  {
    difficulty: "Runde 5 · Alltag",
    text: "Welche Klasse unterrichtet Flavia?",
    answers: ["4. Klasse", "5. Klasse", "6. Klasse", "7. Klasse"],
    correct: 2,
    reveal: "Die sechste Klasse! Dort trifft meine Kreativität auf grosse Pausenhof-Dramen.",
    scene: { bg: "#ffb38a", stickers: ["🎒", "📐", "🔔"] },
    fx: { pop: "🔔", rain: ["📐", "✏️"] },
  },
  {
    difficulty: "Runde 6 · Freizeit",
    text: "Was macht Flavia am liebsten in ihrer Freizeit?",
    answers: ["Sport", "Gaming", "Basteln", "Fotografieren"],
    correct: 2,
    reveal: "Ich bastle am liebsten, aus Papier, Ideen und ein bisschen Chaos entstehen meine Lieblingsstücke.",
    scene: { bg: "#d9c2ff", stickers: ["✂️", "🖍️", "🧵"] },
    fx: { confetti: true, rain: ["✂️", "🖍️"] },
  },
  {
    difficulty: "Runde 7 · Lieblingsmarke",
    text: "Welche Marke liebt Flavia am meisten?",
    answers: ["Nike", "Puma", "Adidas", "New Balance"],
    correct: 2,
    reveal: "Adidas! Meine Lieblingsmarke ist bequem, sportlich und trotzdem alltagstauglich.",
    scene: { bg: "#a9d8ff", stickers: ["👟", "🧢", "⚡"] },
    fx: { walk: "👟" },
  },
  {
    difficulty: "Runde 8 · Geschmack",
    text: "Welches Gewürz gehört zu Flavias Favoriten?",
    answers: ["Paprika edelsüss", "Aromat", "Curry", "Knoblauchpulver"],
    correct: 1,
    reveal: "Aromat auf alles. Das ist kein Gewürz, das ist eine Lebenseinstellung!",
    scene: { bg: "#ffe46b", stickers: ["🧂", "💛", "🍟"] },
    fx: { shake: "🧂", sprinkle: true },
  },
  {
    difficulty: "Runde 9 · Besondere Talente",
    text: "Was kann Flavia besonders gut?",
    answers: ["Laufen", "Werfen", "Schwimmen", "Reiten"],
    correct: 2,
    reveal: "Ich kann besonders gut schwimmen, im Wasser fühle ich mich einfach richtig wohl.",
    scene: { bg: "#8fd3f5", stickers: ["🌊", "🐬", "🫧"] },
    fx: { walk: "🏊‍♀️", rain: ["🫧", "🫧", "💦"] },
  },
  {
    difficulty: "Runde 10 · Snackpause",
    text: "Welchen salzigen Snack isst Flavia am liebsten?",
    answers: ["Salzbrezeln", "Essiggurken", "Kartoffelchips", "Popcorn"],
    correct: 1,
    reveal: "Essiggurken! Sauer macht lustig. Nur an Schoggi-Tagen gewinnt ausnahmsweise Süsses.",
    scene: { bg: "#b8f0b0", stickers: ["🥒", "🫙", "🥨"] },
    fx: { rain: ["🥒", "🥒", "🫒"] },
  },
  {
    difficulty: "Runde 11 · Kuscheltier-Wunsch",
    text: "Welches Tier würde Flavia am liebsten adoptieren?",
    answers: ["Ein Mini-Schwein", "Eine Katze", "Ein Faultier", "Ein Alpaka"],
    correct: 1,
    reveal: "Eine Katze, kuschelig, eigenständig und garantiert mit eigener Agenda.",
    scene: { bg: "#ffd0b5", stickers: ["🐾", "🧶", "🐟"] },
    fx: {},
  },
  {
    difficulty: "Runde 12 · Alltagsschwäche",
    text: "Welche alltägliche Fähigkeit fällt Flavia besonders schwer?",
    answers: ["Einkaufen", "Kochen", "Parken", "Früh aufstehen"],
    correct: 2,
    reveal: "Parken, offenbar braucht dafür jedes Auto eine extra Umarmung von mir.",
    scene: { bg: "#ffd27f", stickers: ["🚗", "🅿️", "🚧"] },
    fx: { crash: "🚗" },
  },
  {
    difficulty: "Runde 13 · Persönlicher Stil",
    text: "Wie viele Tattoos hat Flavia?",
    answers: ["6 Tattoos", "9 Tattoos", "12 Tattoos", "15 Tattoos"],
    correct: 2,
    reveal: "Ich habe 12 Tattoos, meine Haut ist eine kleine persönliche Galerie.",
    scene: { bg: "#ffa3a3", stickers: ["🖋️", "🌙", "⭐"] },
    fx: { rain: ["🖋️", "⭐", "🌙", "🦋"] },
  },
  {
    difficulty: "Runde 14 · Inselbuch",
    text: "Welches Buchgenre würde Flavia auf eine einsame Insel mitnehmen?",
    answers: ["Krimi", "Fantasy-Romane", "Darkromance-Bücher", "Reiseführer"],
    correct: 2,
    reveal: "Darkromance, auf meiner einsamen Insel darf es ruhig dramatisch werden.",
    scene: { night: true, stickers: ["🖤", "🥀", "🕯️"] },
    fx: { dim: true, rain: ["🥀", "🖤", "🌹"] },
  },
  {
    difficulty: "Runde 15 · Liebesgeschichte",
    text: "Wo hat Flavia die Liebe ihres Lebens kennengelernt?",
    answers: ["In einem Restaurant", "Auf dem Oktoberfest", "In einer Bar", "Bei einem Konzert"],
    correct: 1,
    reveal: "Auf dem Oktoberfest, zwischen Dirndl, Brezn und meiner Geschichte fürs Leben.",
    scene: { night: true, stickers: ["🥨", "🍻", "💘"] },
    fx: { rain: ["🥨", "💘", "🍻", "💘"] },
  },
  {
    difficulty: "Runde 16 · Heimlicher Wunsch",
    text: "Welchen Spitznamen wünscht sich Flavia heimlich?",
    answers: ["Mondfee", "Flava-Bean", "Flavorite", "Blumen-Chaos"],
    correct: 2,
    reveal: "„Flavorite“, mein Wunsch-Spitzname für echte Lieblingsmenschen.",
    scene: { bg: "#ffb3e6", stickers: ["👑", "✨", "💅"] },
    fx: { rain: ["👑", "✨", "💖"] },
  },
  {
    difficulty: "Runde 17 · Chaos-Favorit",
    text: "Wie heisst Flavias Lieblingsmeme?",
    answers: ["Tüdelülelu Oma", "Ich muss raus, Junge", "Ich habe eine neue Tasse", "Getrocknete Bananen"],
    correct: 0,
    reveal: "„Tüdelülelu Oma“, genau mein humorvoll-verrücktes Lieblingsmeme.",
    scene: { night: true, stickers: ["🪩", "🎶", "😂"] },
    fx: { dance: "👵", rain: ["🎶", "🎵", "😂"] },
  },
  {
    difficulty: "Runde 18 · Familiengeheimnis",
    text: "Wofür ist Flavias Onkel besonders bekannt?",
    answers: ["Für extreme Hobbys", "Für Verschwörungstheorien", "Für laute Festreden", "Für Zaubertricks"],
    correct: 1,
    reveal: "Mein Onkel ist Verschwörungstheoretiker, bei unseren Familientreffen wird es niemals langweilig.",
    scene: { night: true, stickers: ["👽", "🔭", "👁️"] },
    fx: { fly: "🛸", pop: "👽" },
  },
  {
    difficulty: "Runde 19 · Kindheit",
    text: "Welche Aufgabe musste Flavia als Kind erledigen?",
    answers: ["Gedichte auswendig lernen", "Tagebuch führen", "Postkarten schreiben", "Zeitungen austragen"],
    correct: 2,
    reveal: "Ich musste als Kind Postkarten schreiben, dieses Detail merkt man sich erst nach echtem Kennenlernen.",
    scene: { bg: "#f7c8ff", stickers: ["✉️", "📮", "🖊️"] },
    fx: { fly: "✉️", rain: ["💌", "✉️"] },
  },
  {
    difficulty: "Runde 20 · Nur für wahre Kenner",
    text: "Welcher Satz beschreibt Flavia am besten?",
    answers: [
      "Immer organisiert und ruhig",
      "Laut, aber komplett planlos",
      "Chaos mit Herz",
      "Nur aufs Äussere bedacht",
    ],
    correct: 2,
    reveal: "„Chaos mit Herz“, genau mein Level. Jetzt kennst du mich wirklich.",
    scene: { bg: "#ff5fa2", stickers: ["💥", "💖", "🌪️"] },
    fx: { burst: true },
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
        `Gespeichert! Du bist auf Platz ${meIndex + 1} von ${ranked.length}.` +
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

function fxRain(emojis, amount = 14) {
  if (reduceMotion) return;
  for (let index = 0; index < amount; index += 1) {
    const drop = fxElement("fx-rain", emojis[index % emojis.length], 5200);
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.fontSize = `${18 + Math.random() * 18}px`;
    drop.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
    drop.style.animationDelay = `${Math.random() * 0.6}s`;
    drop.style.setProperty("--drift", `${-80 + Math.random() * 160}px`);
    drop.style.setProperty("--spin", `${-200 + Math.random() * 400}deg`);
  }
}

function fxSprinkle() {
  if (reduceMotion) return;
  fxPop("🧂", "fx-shaker");
  for (let index = 0; index < 60; index += 1) {
    const grain = fxElement("fx-grain", "", 3200);
    grain.style.left = `${42 + Math.random() * 16}%`;
    grain.style.animationDelay = `${0.25 + Math.random() * 1.1}s`;
    grain.style.setProperty("--drift", `${-140 + Math.random() * 280}px`);
  }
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
  if (fx.confetti) createConfetti(24);
  if (fx.rain) fxRain(fx.rain, isCorrect ? 16 : 8);
  if (fx.burst) {
    fxPop("💖", "fx-heart");
    fxRain(["💖", "💗", "💕", "✨", "💥"], 40);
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
      "Das war sauber. Du kennst mich offenbar besser als gedacht, kleine Punkte sammeln sich eben.",
      "Stimmt! Damit bist du definitiv nicht nur zufällig unterwegs. Ich merke mir diesen Treffer.",
      "Sehr stark. Genau solche Details zeigen mir, dass du wirklich zugehört hast.",
      "Exakt. Ich bin beeindruckt, und ja, dafür darfst du beim nächsten Ausgang dabei sein.",
      "Treffer ins Schwarze. Meine Art ist vielleicht speziell, aber du bist offenbar drin.",
    ];
    bubbleText.textContent = `${goodComments[Math.floor(Math.random() * goodComments.length)]} ${question.reveal}`;
    answerSticker.textContent = ["Mega guet! ✓", "Treffer! 🔥", "Slay! 💖", "Hammer! ✨", "Chapeau! 🎩"][Math.floor(Math.random() * 5)];
    answerSticker.className = "answer-sticker good show";
    playTone("good");
  } else {
    mistakes += 1;
    currentStreak = 0;
    buttons[index].classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    const badComments = [
      "Ey, ernsthaft? Bei mir wäre das nicht mal eine Option gewesen. Dafür gibt es einen kleinen zweiten Blick.",
      "Das war ein bisschen daneben. Bleib locker, meine verrückten Details musst du erst kennenlernen.",
      "Nope. Vielleicht sollten wir vorher ein paar Stunden quatschen, dann passt die Antwort beim nächsten Mal.",
      "Das war leider nicht meine Antwort. Ich verzeihe dir einmal, merk dir den nächsten Fact gut.",
      "Den Punkt schenke ich dir nicht, sorry. Keine Sorge, du bekommst genug Chancen, mich zu überzeugen.",
    ];
    bubbleText.textContent = `${badComments[Math.floor(Math.random() * badComments.length)]} ${question.reveal}`;
    answerSticker.textContent = ["Oje, nei! 🙈", "Voll daneben 😅", "Cringe, aber süss", "Nope! 🙃", "Hoppla! 🫠"][Math.floor(Math.random() * 5)];
    answerSticker.className = "answer-sticker bad show";
    playTone("bad");
  }

  updateStreak();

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
  createConfetti(percentage >= 75 ? 34 : 18);
  fxRain(percentage >= 75 ? ["🪩", "✨", "💖", "🥂"] : ["🪩", "✨", "🙈"], percentage >= 75 ? 22 : 10);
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
    else if (emoji === "🪩") fxRain(["🪩", "✨", "💖", "🥂"], 18);
    else if (animal) fxWalk(emoji, { white: sticker.classList.contains("white-horse") });
    else fxRain([emoji, "✨"], 12);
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
document.querySelector("#share-button").addEventListener("click", async () => {
  const url = `${location.origin}${location.pathname}`;
  const text = `Ich habe ${score} von ${questions.length} Fragen im Flavia Quiz richtig! Schaffst du mehr?`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "Flavia Quiz", text, url });
      return;
    } catch (error) {
      if (error && error.name === "AbortError") return;
    }
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    const button = document.querySelector("#share-button");
    const original = button.innerHTML;
    button.textContent = "Kopiert!";
    window.setTimeout(() => {
      button.innerHTML = original;
    }, 1600);
  } catch (_) {}
});

document.querySelector("#sound-button").addEventListener("click", (event) => {
  soundEnabled = !soundEnabled;
  event.currentTarget.textContent = soundEnabled ? "♪" : "×";
  event.currentTarget.setAttribute("aria-label", soundEnabled ? "Töne ausschalten" : "Töne einschalten");
  event.currentTarget.setAttribute("aria-pressed", String(soundEnabled));
  if (soundEnabled) playTone("result");
});
