# sitissimo-domande
IL SITISSIMO DOMANDE - gioco a quiz con categorie e indizi
<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>IL SITISSIMO DOMANDE</title>
<style>
*{box-sizing:border-box}
body{margin:0;background:#101827;color:#fff;font-family:Arial,sans-serif}
header{text-align:center;padding:25px 12px;background:#172b49;border-bottom:3px solid #477cf5}
h1{margin:5px;font-size:clamp(25px,5vw,38px);letter-spacing:1px}
header p{color:#bdcbe1}
main{max-width:950px;margin:auto;padding:20px}
.card{background:#1c2a40;border:1px solid #344966;border-radius:16px;padding:20px;margin:15px 0}
h2{margin-top:0;color:#83aaff}
button{border:0;border-radius:9px;padding:12px 16px;background:#3978ed;color:white;font-weight:bold;cursor:pointer;margin:4px}
button:hover{filter:brightness(1.15)}
button:disabled{opacity:.5;cursor:not-allowed}
input,select,textarea{width:100%;padding:13px;border-radius:9px;border:1px solid #526783;background:#101827;color:white;margin:7px 0 14px;font-size:16px}
label{display:block;color:#c5d3e8}
.categories{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:9px}
.categories button{min-height:55px;background:#263d5e}
.categories button.active{background:#3978ed;outline:2px solid white}
.hint{width:100%;text-align:left;background:#293b56;border:1px solid #49617e;margin:6px 0;padding:15px}
.hint small{display:block;color:#a8bedc;margin-top:5px}
.hint.revealed{background:#244c42;border-color:#42bd8a}
.points{display:flex;flex-direction:column;gap:6px;max-width:330px;margin:auto}
.square{height:24px;border-radius:5px;background:#344256;border:1px solid #53637a;text-align:center;font-size:12px;padding:4px}
.square.filled{background:#20a66d;border-color:#20a66d}
.score{text-align:center;font-size:32px;color:#50d99b;font-weight:bold}
.message{text-align:center;padding:14px;border-radius:10px;background:#253c57;margin-top:12px}
.hidden{display:none!important}
.admin{border:1px solid #d5a74a}
footer{text-align:center;color:#8da0ba;padding:25px}
@media(min-width:700px){.game-layout{display:grid;grid-template-columns:1fr 190px;gap:20px;align-items:start}}
</style>
</head>
<body>

<header>
<h1>IL SITISSIMO DOMANDE</h1>
<p>Usa gli indizi, rispondi e conquista 20 punti!</p>
</header>

<main>
<section class="card">
<h2>🎯 Scegli una categoria</h2>
<div class="categories" id="categories"></div>
</section>

<div class="game-layout">
<div>
<section class="card" id="game">
<h2 id="categoryTitle">Scegli una categoria per iniziare</h2>
<div id="question">Le domande ti aspettano!</div>
<div id="hints" class="hidden">
<h3>💡 I tuoi indizi</h3>
<div id="hintButtons"></div>
</div>
<div id="answerArea" class="hidden">
<h3>✍️ Scrivi la tua risposta</h3>
<input id="answer" placeholder="La tua risposta..." autocomplete="off">
<button onclick="checkAnswer()">Controlla risposta</button>
<div id="feedback" aria-live="polite"></div>
<button id="nextButton" class="hidden" onclick="nextQuestion()">Prossima domanda →</button>
</div>
</section>

<section class="card">
<h2>⭐ Come funzionano i punti?</h2>
<p>🟢 Nessun indizio: <b>5 punti</b></p>
<p>🔵 Un indizio: <b>3 punti</b></p>
<p>🟠 Due indizi: <b>2 punti</b></p>
<p>🟣 Tre indizi: <b>1 punto</b></p>
</section>
</div>

<section class="card">
<h2 style="text-align:center">🏆 TABELLONE</h2>
<div class="score" id="score">0/20</div>
<div class="points" id="points"></div>
</section>
</div>

<section id="victory" class="card hidden" style="text-align:center">
<h2>🏆 HAI VINTO!</h2>
<p>Complimenti! Hai raggiunto 20 punti!</p>
<button onclick="resetGame()">Nuova partita</button>
</section>

<section class="card admin">
<h2>🛠️ Pannello moderatore</h2>
<p>Gestione locale delle domande.</p>
<p><b>Account moderatore designato:</b><br>wewe31035@gmail.com</p>
<button onclick="toggleAdmin()">Apri / Chiudi pannello</button>
<div id="adminPanel" class="hidden">
<hr>
<h3>Aggiungi una domanda</h3>
<label>Categoria</label>
<select id="newCategory">
<option>Sport</option><option>Calcio</option>
<option>Storia</option><option>Geografia</option>
<option>Musica</option><option>Cinema</option>
<option>Videogiochi</option><option>Scienza</option>
<option>Cultura generale</option><option>Misteri</option>
</select>
<label>Domanda</label>
<input id="newQuestion" placeholder="Scrivi la domanda">
<label>Risposta corretta</label>
<input id="newAnswer" placeholder="Scrivi la risposta">
<label>Primo indizio</label>
<input id="newHint1" placeholder="Primo indizio">
<label>Secondo indizio</label>
<input id="newHint2" placeholder="Secondo indizio">
<label>Terzo indizio</label>
<input id="newHint3" placeholder="Terzo indizio">
<button onclick="addQuestion()">Salva domanda</button>
<p id="adminMessage"></p>
<h3>Domande inserite</h3>
<div id="questionList"></div>
</div>
</section>
</main>

<footer>IL SITISSIMO DOMANDE · Buon divertimento!</footer>

<script>
const defaultQuestions = [
{category:"Geografia",q:"Qual è la capitale della Francia?",a:"parigi",h:["È una città europea.","È attraversata dalla Senna.","È famosa per la Torre Eiffel."]},
{category:"Scienza",q:"Qual è il pianeta più grande del sistema solare?",a:"giove",h:["È un pianeta gassoso.","Ha la Grande Macchia Rossa.","Il suo nome inizia con G."]},
{category:"Sport",q:"Quanti giocatori ha una squadra di calcio in campo?",a:"11",h:["Sono più di dieci.","Il portiere è compreso.","Sono undici in totale."]},
{category:"Storia",q:"In quale anno è finita la Seconda guerra mondiale?",a:"1945",h:["È avvenuto nel Novecento.","È nella seconda metà degli anni Quaranta.","L'anno termina con 45."]},
{category:"Musica",q:"Quante note ci sono nella scala musicale fondamentale?",a:"7",h:["Sono meno di dieci.","Si usano anche le alterazioni.","Do, re, mi, fa, sol, la, si."]},
{category:"Cinema",q:"Come si chiama il mago protagonista della saga creata da J.K. Rowling?",a:"harry potter",h:["È un personaggio di fantasia.","Frequenta una scuola di magia.","Il suo cognome è Potter."]},
{category:"Calcio",q:"Quale paese ha vinto i Mondiali di calcio 2006?",a:"italia",h:["È un paese europeo.","La finale fu contro la Francia.","È il paese degli Azzurri."]},
{category:"Videogiochi",q:"Come si chiama il famoso idraulico della Nintendo?",a:"mario",h:["È un personaggio dei videogiochi.","Indossa spesso un cappello rosso.","Il suo nome è Mario."]},
{category:"Cultura generale",q:"Quanti giorni ha una settimana?",a:"7",h:["È composta da meno di dieci giorni.","Comprende sabato e domenica.","Sono sette."]},
{category:"Misteri",q:"Come si chiama il famoso mostro leggendario del lago scozzese?",a:"nessie",h:["È legato alla Scozia.","Si dice viva in un lago.","È il mostro di Loch Ness."]}
];

let questions = JSON.parse(localStorage.getItem("sitissimoQuestions") || "null") || defaultQuestions;
let score = Number(localStorage.getItem("sitissimoScore") || 0);
let category = "";
let current = null;
let revealed = 0;
let answered = false;
let used = [];

const categories = [...new Set([...defaultQuestions.map(x=>x.category),"Misteri"] )];

function save(){
 localStorage.setItem("sitissimoQuestions",JSON.stringify(questions));
 localStorage.setItem("sitissimoScore",score);
}
function normalize(s){
 return s.toLowerCase().normalize("NFD")
 .replace(/[\u0300-\u036f]/g,"")
 .replace(/[^\p{L}\p{N} ]/gu,"")
 .trim().replace(/\s+/g," ");
}
function renderCategories(){
 const el=document.getElementById("categories");
 const all=[...new Set(questions.map(q=>q.category))];
 el.innerHTML="";
 all.forEach(c=>{
  const b=document.createElement("button");
  b.textContent=c;
  if(c===category)b.classList.add("active");
  b.onclick=()=>{category=c;used=[];renderCategories();nextQuestion();};
  el.appendChild(b);
 });
}
function renderPoints(){
 document.getElementById("score").textContent=score+"/20";
 const el=document.getElementById("points");
 el.innerHTML="";
 for(let i=1;i<=20;i++){
  const d=document.createElement("div");
  d.className="square"+(i<=score?" filled":"");
  d.textContent=i<=score?"✓ "+i:i;
  el.appendChild(d);
 }
 document.getElementById("victory").classList.toggle("hidden",score<20);
}
function nextQuestion(){
 if(score>=20){renderPoints();return;}
 const available=questions.filter(q=>q.category===category&&!used.includes(q));
 if(!available.length){
  document.getElementById("question").textContent="Hai completato le domande di questa categoria! Scegli un'altra categoria.";
  document.getElementById("hints").classList.add("hidden");
  document.getElementById("answerArea").classList.add("hidden");
  return;
 }
 current=available[Math.floor(Math.random()*available.length)];
 used.push(current);
 revealed=0;answered=false;
 document.getElementById("categoryTitle").textContent=category;
 document.getElementById("question").textContent=current.q;
 document.getElementById("hints").classList.remove("hidden");
 document.getElementById("answerArea").classList.remove("hidden");
 document.getElementById("answer").value="";
 document.getElementById("feedback").textContent="";
 document.getElementById("nextButton").classList.add("hidden");
 renderHints();
}
function renderHints(){
 const el=document.getElementById("hintButtons");
 el.innerHTML="";
 ["Primo indizio","Secondo indizio","Terzo indizio"].forEach((name,i)=>{
  const b=document.createElement("button");
  b.className="hint"+(i<revealed?" revealed":"");
  b.innerHTML="<b>"+name+"</b><small>"+(i<revealed?current.h[i]:"Clicca per scoprire l'indizio")+"</small>";
  b.disabled=i!==revealed||answered;
  b.onclick=()=>{
   if(i===revealed){revealed++;renderHints();}
  };
  el.appendChild(b);
 });
}
function checkAnswer(){
 if(answered||!current)return;
 const value=normalize(document.getElementById("answer").value);
 if(!value){document.getElementById("feedback").textContent="Scrivi prima una risposta!";return;}
 if(value===normalize(current.a)){
  const earned=[5,3,2,1][revealed];
  score=Math.min(20,score+earned);
  save();renderPoints();
  document.getElementById("feedback").innerHTML=
   "<div class='message'>✅ Risposta corretta! Hai guadagnato <b>"+earned+" punti</b>!</div>";
  answered=true;
  document.getElementById("nextButton").classList.remove("hidden");
  renderHints();
 }else{
  document.getElementById("feedback").innerHTML=
   "<div class='message'>❌ Non è corretto. Riprova!</div>";
 }
}
function resetGame(){
 score=0;used=[];save();renderPoints();
 document.getElementById("victory").classList.add("hidden");
 if(category)nextQuestion();
}
function toggleAdmin(){
 document.getElementById("adminPanel").classList.toggle("hidden");
 renderQuestionList();
}
function addQuestion(){
 const get=id=>document.getElementById(id).value.trim();
 const q={category:get("newCategory"),q:get("newQuestion"),
 a:normalize(get("newAnswer")),h:[get("newHint1"),get("newHint2"),get("newHint3")]};
 if(!q.q||!q.a||q.h.some(x=>!x)){
  document.getElementById("adminMessage").textContent="Compila tutti i campi.";
  return;
 }
 questions.push(q);save();renderCategories();renderQuestionList();
 document.getElementById("adminMessage").textContent="Domanda salvata!";
 ["newQuestion","newAnswer","newHint1","newHint2","newHint3"].forEach(id=>document.getElementById(id).value="");
}
function renderQuestionList(){
 const el=document.getElementById("questionList");
 el.innerHTML="";
 questions.forEach((q,i)=>{
  const row=document.createElement("p");
  row.textContent=q.category+" – "+q.q+" ";
  const b=document.createElement("button");
  b.textContent="Elimina";
  b.onclick=()=>{
   if(confirm("Eliminare questa domanda?")){
    questions.splice(i,1);save();renderCategories();renderQuestionList();
   }
  };
  row.appendChild(b);el.appendChild(row);
 });
}
renderCategories();
renderPoints();
</script>
</body>
</html>
