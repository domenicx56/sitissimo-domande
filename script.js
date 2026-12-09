const STORAGE_KEYS = { questions: "sd_questions", scores: "sd_scores", names: "sd_names" };
const LEVELS = ["Scuole superiori", "Università", "Cultura generale"];
const DEFAULT_NAMES = ["Giocatore 1", "Giocatore 2", "Giocatore 3", "Giocatore 4"];

const defaults = [
  {category:"Matematica",level:"Scuole superiori",q:"Qual è il valore esatto di sin(30°)?",a:"1/2",h:["È un numero razionale.","È il reciproco di 2.","In forma decimale è 0,5."]},
  {category:"Matematica",level:"Università",q:"Qual è la derivata di ln(x)?",a:"1/x",h:["La funzione è definita per x positivo.","La derivata è una funzione razionale.","Al numeratore c'è 1."]},
  {category:"Fisica",level:"Scuole superiori",q:"Qual è l'unità di misura SI della forza?",a:"newton",h:["Prende il nome da uno scienziato.","Equivale a kg·m/s².","Il simbolo è N."]},
  {category:"Fisica",level:"Università",q:"Quale principio afferma che non si possono conoscere simultaneamente con precisione arbitraria posizione e quantità di moto?",a:"principio di indeterminazione di heisenberg",h:["È un principio della meccanica quantistica.","Fu formulato da un fisico tedesco.","È il principio di indeterminazione di Heisenberg."]},
  {category:"Chimica",level:"Scuole superiori",q:"Qual è il numero atomico del carbonio?",a:"6",h:["È un numero pari.","Il carbonio ha sei protoni.","È il numero dopo il 5."]},
  {category:"Chimica",level:"Università",q:"Qual è il pH di una soluzione neutra in acqua pura a 25 °C?",a:"7",h:["È il punto medio della scala convenzionale 0–14.","In questa condizione [H⁺] e [OH⁻] sono uguali.","Il valore è sette."]},
  {category:"Biologia",level:"Scuole superiori",q:"Quale organulo cellulare è la sede principale della respirazione cellulare?",a:"mitocondrio",h:["È presente nelle cellule eucariotiche.","Produce gran parte dell'ATP cellulare.","È il mitocondrio."]},
  {category:"Biologia",level:"Università",q:"Quale enzima sintetizza brevi primer di RNA durante la replicazione del DNA?",a:"primasi",h:["Agisce sul filamento stampo.","Il prodotto che crea è poi esteso dalla DNA polimerasi.","Si chiama primasi."]},
  {category:"Storia",level:"Scuole superiori",q:"In quale anno fu firmata la pace di Westfalia, che concluse la Guerra dei Trent'anni?",a:"1648",h:["Siamo nel XVII secolo.","La guerra iniziò nel 1618.","L'anno termina con 48."]},
  {category:"Storia",level:"Università",q:"Quale imperatore promulgò l'Editto di Tessalonica nel 380, rendendo il cristianesimo niceno religione ufficiale dell'Impero romano?",a:"teodosio",h:["Fu un imperatore romano del IV secolo.","Il suo nome completo comprendeva Flavio.","È Teodosio I."]},
  {category:"Letteratura",level:"Scuole superiori",q:"Chi è l'autore della raccolta poetica Ossi di seppia?",a:"eugenio montale",h:["È un poeta italiano del Novecento.","Ricevette il Nobel per la letteratura nel 1975.","È Eugenio Montale."]},
  {category:"Letteratura",level:"Università",q:"Quale autore latino compose il poema filosofico De rerum natura?",a:"lucrezio",h:["Visse nel I secolo a.C.","Seguì la filosofia epicurea.","Il suo nome è Tito Lucrezio Caro."]},
  {category:"Geografia",level:"Scuole superiori",q:"Quale stretto separa la Sicilia dalla Calabria?",a:"stretto di messina",h:["Collega due mari del Mediterraneo.","È attraversato da correnti note come le correnti dello Stretto.","Prende il nome dalla città siciliana di Messina."]},
  {category:"Geografia",level:"Università",q:"Qual è la capitale costituzionale della Bolivia, sede del potere giudiziario?",a:"sucre",h:["Non è la sede del governo esecutivo.","La sede del governo è La Paz.","La capitale costituzionale è Sucre."]},
  {category:"Filosofia",level:"Scuole superiori",q:"Quale filosofo greco è associato alla frase 'So di non sapere'?",a:"socrate",h:["Fu maestro di Platone.","Non lasciò opere scritte.","È Socrate."]},
  {category:"Filosofia",level:"Università",q:"Quale filosofo scrisse la Critica della ragion pura?",a:"immanuel kant",h:["È un esponente dell'Illuminismo tedesco.","La sua filosofia distingue fenomeno e noumeno.","È Immanuel Kant."]},
  {category:"Informatica",level:"Scuole superiori",q:"Quanti bit contiene un byte secondo la convenzione moderna più comune?",a:"8",h:["È una potenza di due.","Un nibble ne contiene la metà.","Sono otto."]},
  {category:"Informatica",level:"Università",q:"Qual è la complessità temporale media della ricerca binaria su un array ordinato?",a:"o(log n)",h:["A ogni passo lo spazio di ricerca viene dimezzato.","Non è lineare.","È O(log n)."]},
  {category:"Economia",level:"Università",q:"Come si chiama il costo opportunità della moneta detenuta, generalmente legato al tasso d'interesse?",a:"costo opportunita della moneta",h:["È il rendimento a cui si rinuncia tenendo liquidità.","Aumenta al crescere del tasso d'interesse.","È il costo opportunità di detenere moneta."]},
  {category:"Astronomia",level:"Cultura generale",q:"Qual è il nome della galassia in cui si trova il Sistema Solare?",a:"via lattea",h:["È una galassia a spirale barrata.","Il suo nome richiama una fascia luminosa nel cielo.","È la Via Lattea."]}
];

function readJSON(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function normalizeQuestion(item) {
  if (!item || typeof item !== "object") return null;
  const category = typeof item.category === "string" ? item.category.trim() : "";
  const q = typeof item.q === "string" ? item.q.trim() : "";
  const a = typeof item.a === "string" ? item.a.trim() : "";
  const h = Array.isArray(item.h) ? item.h.slice(0, 3).map(x => typeof x === "string" ? x.trim() : "") : [];
  while (h.length < 3) h.push("");
  const level = LEVELS.includes(item.level) ? item.level : "Cultura generale";
  if (!category || !q || !a || h.some(x => !x)) return null;
  return {category, level, q, a, h};
}

const storedQuestions = readJSON(STORAGE_KEYS.questions, null);
let questions = Array.isArray(storedQuestions)
  ? storedQuestions.map(normalizeQuestion).filter(Boolean)
  : defaults.map(normalizeQuestion);
if (!questions.length) questions = defaults.map(normalizeQuestion);

const storedScores = readJSON(STORAGE_KEYS.scores, [0, 0, 0, 0]);
let scores = Array.isArray(storedScores) && storedScores.length === 4
  ? storedScores.map(n => Number.isFinite(Number(n)) ? Math.max(0, Math.min(20, Number(n))) : 0)
  : [0, 0, 0, 0];
const storedNames = readJSON(STORAGE_KEYS.names, DEFAULT_NAMES);
let names = Array.isArray(storedNames) && storedNames.length === 4
  ? storedNames.map((name, i) => typeof name === "string" && name.trim() ? name.trim() : DEFAULT_NAMES[i])
  : [...DEFAULT_NAMES];

let player = 0;
let category = "";
let current = null;
let revealed = 0;
let answered = false;
let used = new Set();

const $ = id => document.getElementById(id);
const norm = value => String(value).toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "")
  .replace(/[^\p{L}\p{N} ]/gu, "")
  .trim().replace(/\s+/g, " ");

function save() {
  localStorage.setItem(STORAGE_KEYS.questions, JSON.stringify(questions));
  localStorage.setItem(STORAGE_KEYS.scores, JSON.stringify(scores));
  localStorage.setItem(STORAGE_KEYS.names, JSON.stringify(names));
}

function renderPlayers() {
  const el = $("players");
  el.replaceChildren();
  names.forEach((name, i) => {
    const box = document.createElement("div");
    box.className = "player" + (player === i ? " active" : "");
    const title = document.createElement("h3");
    title.textContent = name;
    const edit = document.createElement("input");
    edit.value = name;
    edit.setAttribute("aria-label", "Nome giocatore " + (i + 1));
    edit.addEventListener("change", () => {
      names[i] = edit.value.trim() || DEFAULT_NAMES[i];
      save();
      renderPlayers();
      updateGameTitle();
    });
    const score = document.createElement("div");
    score.className = "score";
    score.textContent = scores[i] + "/20";
    const board = document.createElement("div");
    board.className = "board";
    board.setAttribute("aria-label", "Punteggio " + scores[i] + " su 20");
    for (let n = 1; n <= 20; n++) {
      const square = document.createElement("div");
      square.className = "square" + (n <= scores[i] ? " filled" : "");
      square.textContent = n <= scores[i] ? "✓ " + n : String(n);
      board.appendChild(square);
    }
    const choose = document.createElement("button");
    choose.type = "button";
    choose.textContent = "Scegli giocatore";
    choose.addEventListener("click", () => {
      player = i;
      renderPlayers();
      updateGameTitle();
      if (scores[player] >= 20) showWinner();
    });
    box.append(title, edit, score, board, choose);
    el.appendChild(box);
  });
}

function renderCategories() {
  const el = $("categories");
  el.replaceChildren();
  [...new Set(questions.map(item => item.category))].sort((a, b) => a.localeCompare(b, "it")).forEach(name => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = name;
    if (category === name) button.classList.add("active");
    button.addEventListener("click", () => {
      category = name;
      used = new Set();
      renderCategories();
      nextQuestion();
    });
    el.appendChild(button);
  });
  renderCategorySelect();
}

function renderCategorySelect() {
  const select = $("nc");
  const previous = select.value;
  const categories = [...new Set([...questions.map(item => item.category), "Matematica", "Fisica", "Chimica", "Biologia", "Storia", "Letteratura", "Geografia", "Filosofia", "Informatica", "Economia", "Astronomia"])].sort((a, b) => a.localeCompare(b, "it"));
  select.replaceChildren();
  categories.forEach(name => {
    const option = document.createElement("option");
    option.value = name;
    option.textContent = name;
    select.appendChild(option);
  });
  if (categories.includes(previous)) select.value = previous;
}

function updateGameTitle() {
  if (current) $("gameTitle").textContent = names[player] + " – " + current.category;
}

function nextQuestion() {
  if (scores[player] >= 20) return showWinner();
  const available = questions.filter((item, index) => item.category === category && !used.has(index));
  if (!available.length) {
    $("question").textContent = "Hai terminato le domande di questa categoria. Scegline un'altra!";
    $("level").textContent = "";
    $("hints").classList.add("hidden");
    $("answerArea").classList.add("hidden");
    current = null;
    return;
  }
  const chosen = available[Math.floor(Math.random() * available.length)];
  const index = questions.indexOf(chosen);
  used.add(index);
  current = chosen;
  revealed = 0;
  answered = false;
  $("gameTitle").textContent = names[player] + " – " + category;
  $("level").textContent = "Difficoltà: " + current.level;
  $("question").textContent = current.q;
  $("hints").classList.remove("hidden");
  $("answerArea").classList.remove("hidden");
  $("answer").value = "";
  $("feedback").replaceChildren();
  $("nextButton").classList.add("hidden");
  renderHints();
  $("answer").focus();
}

function renderHints() {
  const el = $("hintButtons");
  el.replaceChildren();
  ["Primo indizio", "Secondo indizio", "Terzo indizio"].forEach((label, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "hint" + (index < revealed ? " revealed" : "");
    button.disabled = index !== revealed || answered;
    const title = document.createElement("b");
    title.textContent = label;
    const text = document.createElement("small");
    text.textContent = index < revealed ? current.h[index] : "Clicca per scoprire";
    button.append(title, text);
    button.addEventListener("click", () => {
      if (index === revealed && !answered) {
        revealed++;
        renderHints();
      }
    });
    el.appendChild(button);
  });
}

function showMessage(text, type) {
  const box = document.createElement("div");
  box.className = "message " + type;
  box.textContent = text;
  $("feedback").replaceChildren(box);
}

function checkAnswer() {
  if (answered || !current) return;
  const value = norm($("answer").value);
  if (!value) return showMessage("Scrivi una risposta!", "error");
  if (value === norm(current.a)) {
    const earned = [5, 3, 2, 1][revealed];
    scores[player] = Math.min(20, scores[player] + earned);
    answered = true;
    save();
    renderPlayers();
    showMessage("✅ Risposta corretta! Hai guadagnato " + earned + " punti!", "success");
    $("nextButton").classList.remove("hidden");
    renderHints();
    if (scores[player] >= 20) showWinner();
  } else {
    showMessage("❌ Risposta non corretta. Puoi riprovare!", "error");
  }
}

function showWinner() {
  $("winner").textContent = names[player] + " ha raggiunto 20 punti!";
  $("victory").classList.remove("hidden");
}

function newMatch() {
  scores = [0, 0, 0, 0];
  player = 0;
  category = "";
  current = null;
  used = new Set();
  revealed = 0;
  answered = false;
  save();
  renderPlayers();
  renderCategories();
  $("victory").classList.add("hidden");
  $("gameTitle").textContent = "Benvenuti al quiz!";
  $("level").textContent = "";
  $("question").textContent = "Scegli un giocatore e una categoria per iniziare.";
  $("hints").classList.add("hidden");
  $("answerArea").classList.add("hidden");
}

function addQuestion() {
  const value = id => $(id).value.trim();
  const item = normalizeQuestion({
    category: value("nc"), level: value("nl"), q: value("nq"), a: value("na"),
    h: [value("nh1"), value("nh2"), value("nh3")]
  });
  if (!item) {
    $("adminMsg").textContent = "Compila tutti i campi e inserisci tre indizi.";
    return;
  }
  questions.push(item);
  save();
  renderCategories();
  renderQuestionList();
  $("adminMsg").textContent = "Domanda salvata!";
  ["nq", "na", "nh1", "nh2", "nh3"].forEach(id => { $(id).value = ""; });
}

function renderQuestionList() {
  const el = $("questionList");
  el.replaceChildren();
  questions.forEach((item, index) => {
    const row = document.createElement("p");
    const text = document.createElement("span");
    text.textContent = item.category + " · " + item.level + " – " + item.q;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Elimina";
    remove.setAttribute("aria-label", "Elimina domanda: " + item.q);
    remove.addEventListener("click", () => {
      questions.splice(index, 1);
      used = new Set();
      save();
      renderCategories();
      renderQuestionList();
      if (current === item) {
        current = null;
        $("hints").classList.add("hidden");
        $("answerArea").classList.add("hidden");
        $("question").textContent = "Domanda eliminata. Scegli una categoria per continuare.";
      }
    });
    row.append(text, remove);
    el.appendChild(row);
  });
  if (!questions.length) {
    const empty = document.createElement("p");
    empty.textContent = "L'archivio è vuoto.";
    el.appendChild(empty);
  }
}

function exportQuestions() {
  const data = JSON.stringify(questions, null, 2);
  const blob = new Blob([data], {type: "application/json"});
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "sitissimo-domande-backup.json";
  link.click();
  URL.revokeObjectURL(url);
}

async function importQuestions() {
  const file = $("importFile").files[0];
  if (!file) {
    $("adminMsg").textContent = "Seleziona prima un file JSON.";
    return;
  }
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed)) throw new Error("Il file deve contenere un array di domande.");
    const imported = parsed.map(normalizeQuestion).filter(Boolean);
    if (!imported.length) throw new Error("Non sono state trovate domande valide nel file.");
    if (!window.confirm("Importare " + imported.length + " domande? L'archivio attuale verrà sostituito.")) return;
    questions = imported;
    current = null;
    category = "";
    used = new Set();
    save();
    renderCategories();
    renderQuestionList();
    $("hints").classList.add("hidden");
    $("answerArea").classList.add("hidden");
    $("question").textContent = "Archivio importato. Scegli una categoria per iniziare.";
    $("gameTitle").textContent = "Benvenuti al quiz!";
    $("level").textContent = "";
    $("adminMsg").textContent = "Importate " + imported.length + " domande.";
    $("importFile").value = "";
  } catch (error) {
    $("adminMsg").textContent = "Importazione non riuscita: " + error.message;
  }
}

$("checkButton").addEventListener("click", checkAnswer);
$("answer").addEventListener("keydown", event => { if (event.key === "Enter") checkAnswer(); });
$("nextButton").addEventListener("click", nextQuestion);
$("newMatchButton").addEventListener("click", newMatch);
$("adminButton").addEventListener("click", () => {
  $("adminPanel").classList.toggle("hidden");
  $("adminButton").textContent = $("adminPanel").classList.contains("hidden") ? "Apri pannello" : "Chiudi pannello";
  renderQuestionList();
});
$("addButton").addEventListener("click", addQuestion);
$("exportButton").addEventListener("click", exportQuestions);
$("importButton").addEventListener("click", importQuestions);

renderPlayers();
renderCategories();
