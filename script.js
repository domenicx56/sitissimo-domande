const STORAGE_KEYS = {questions:"sd_questions_visual_v2",scores:"sd_scores",names:"sd_names"};
const LEVELS = ["Scuole superiori","Università","Cultura generale"];
const SUBJECTS = ["Matematica","Fisica","Chimica","Biologia","Storia","Filosofia","Letteratura","Inglese","Informatica","Economia","Diritto","Medicina","Cultura generale","Monumenti famosi","Capitali del mondo","Paesi e bandiere","Geografia","Storia antica","Miti e leggende","Personaggi famosi","Arte e pittura","Musei","Architettura","Cinema","Serie TV","Musica","Videogiochi","Astronomia","Tecnologia","Natura e animali","Animali fantastici","Cucina e gastronomia","Sport","Calcio","Basket","Tennis","Formula 1","Olimpiadi","Record sportivi","Sport estremi"];
const DEFAULT_NAMES = ["Giocatore 1","Giocatore 2","Giocatore 3","Giocatore 4"];

const defaults = [
{category:"Matematica",level:"Scuole superiori",q:"Quanto vale la derivata di x²?",a:["2x"],h:["È una funzione polinomiale.","Si applica la regola delle potenze.","L'esponente diventa coefficiente e diminuisce di uno."]},
{category:"Matematica",level:"Università",q:"Qual è l'integrale indefinito di 2x?",a:["x²+c","x2+c"],h:["È un integrale polinomiale.","Aumenta l'esponente di uno.","Ricorda la costante di integrazione."]},
{category:"Fisica",level:"Scuole superiori",q:"Qual è l'unità di misura della forza?",a:["newton"],h:["È un'unità derivata.","Prende il nome da uno scienziato.","Il simbolo è N."]},
{category:"Chimica",level:"Scuole superiori",q:"Qual è il simbolo chimico dell'oro?",a:["au"],h:["È un metallo prezioso.","Deriva dal nome latino.","È Au."]},
{category:"Biologia",level:"Università",q:"Quale organulo produce la maggior parte dell'ATP nella respirazione aerobica?",a:["mitocondrio","mitocondri"],h:["È presente nelle cellule eucariotiche.","È coinvolto nella respirazione cellulare.","È la centrale energetica della cellula."]},
{category:"Storia",level:"Scuole superiori",q:"In quale anno iniziò la Rivoluzione francese?",a:["1789"],h:["È avvenuta nel XVIII secolo.","Alla fine degli anni Ottanta.","È il 1789."]},
{category:"Storia",level:"Università",q:"Quale pace del 1648 pose fine alla Guerra dei Trent'anni?",a:["pace di vestfalia","vestfalia"],h:["Fu firmata nel XVII secolo.","Coinvolse diverse potenze europee.","È la Pace di Vestfalia."]},
{category:"Filosofia",level:"Scuole superiori",q:"Chi disse 'Penso, dunque sono'?",a:["cartesio","descartes"],h:["È un filosofo moderno.","È conosciuto anche con il nome latino.","È Cartesio."]},
{category:"Filosofia",level:"Università",q:"Chi scrisse la Critica della ragion pura?",a:["kant","immanuel kant"],h:["È un filosofo tedesco.","È un'opera del XVIII secolo.","È Immanuel Kant."]},
{category:"Letteratura",level:"Scuole superiori",q:"Chi scrisse la Divina Commedia?",a:["dante","dante alighieri"],h:["È un autore medievale.","È considerato padre della lingua italiana.","È Dante Alighieri."]},
{category:"Letteratura",level:"Università",q:"Chi scrisse I promessi sposi?",a:["manzoni","alessandro manzoni"],h:["È uno scrittore dell'Ottocento.","Il romanzo è ambientato in Lombardia.","È Alessandro Manzoni."]},
{category:"Inglese",level:"Scuole superiori",q:"Qual è il past participle di 'to write'?",a:["written"],h:["È un verbo irregolare.","Non coincide con il simple past.","È written."]},
{category:"Informatica",level:"Scuole superiori",q:"Che cosa significa CPU?",a:["central processing unit"],h:["È un componente del computer.","Elabora istruzioni.","Significa Central Processing Unit."]},
{category:"Economia",level:"Università",q:"Come si chiama il costo aggiuntivo di un'unità prodotta?",a:["costo marginale"],h:["È un concetto di microeconomia.","Riguarda il costo totale.","È il costo marginale."]},
{category:"Diritto",level:"Scuole superiori",q:"Qual è la legge fondamentale dello Stato italiano?",a:["costituzione","costituzione italiana"],h:["È entrata in vigore nel 1948.","Stabilisce i principi dello Stato.","È la Costituzione."]},
{category:"Medicina",level:"Università",q:"Quale vitamina è fondamentale per la sintesi di diversi fattori della coagulazione?",a:["vitamina k"],h:["È liposolubile.","Partecipa alla coagulazione.","È la vitamina K."]},
{category:"Cultura generale",level:"Cultura generale",q:"Quanti continenti prevede il modello a sette continenti?",a:["7","sette"],h:["Sono più di cinque.","Comprendono l'Antartide.","Sono sette."]},
{category:"Cultura generale",level:"Università",q:"Quale elemento chimico ha il simbolo W?",a:["tungsteno","wolframio"],h:["È un metallo.","Ha applicazioni industriali.","È tungsteno o wolframio."]},
{category:"Cultura generale",level:"Cultura generale",q:"Quale città è attraversata dal Danubio e ospita il Parlamento ungherese?",a:["budapest"],h:["Si trova nell'Europa centrale.","È la capitale dell'Ungheria.","È Budapest."]},
{category:"Monumenti famosi",level:"Cultura generale",q:"In quale città si trova il Colosseo?",a:["roma"],h:["È in Italia.","Si trova nel Lazio.","È Roma."]},
{category:"Monumenti famosi",level:"Cultura generale",q:"In quale città si trova la Torre Eiffel?",a:["parigi"],h:["È in Francia.","È simbolo della capitale francese.","È Parigi."]},
{category:"Monumenti famosi",level:"Cultura generale",q:"In quale Paese si trova il Taj Mahal?",a:["india"],h:["È in Asia.","È un famoso mausoleo.","È in India."]},
{category:"Capitali del mondo",level:"Cultura generale",q:"Qual è la capitale dell'Australia?",a:["canberra"],h:["Non è Sydney.","Si trova nel sud-est del Paese.","È Canberra."]},
{category:"Capitali del mondo",level:"Cultura generale",q:"Qual è la capitale del Canada?",a:["ottawa"],h:["Non è Toronto.","Si trova in Ontario.","È Ottawa."]},
{category:"Paesi e bandiere",level:"Cultura generale",q:"Quale Paese ha una bandiera con un cerchio rosso su sfondo bianco?",a:["giappone"],h:["Si trova in Asia.","La bandiera è molto semplice.","È il Giappone."]},
{category:"Geografia",level:"Scuole superiori",q:"Qual è il fiume più lungo d'Italia?",a:["po"],h:["Attraversa il nord Italia.","Sfocia nel Mar Adriatico.","È il Po."]},
{category:"Storia antica",level:"Scuole superiori",q:"Quale civiltà costruì le piramidi di Giza?",a:["egizi","antichi egizi"],h:["Si sviluppò lungo il Nilo.","È africana.","Sono gli antichi Egizi."]},
{category:"Miti e leggende",level:"Cultura generale",q:"Chi era il dio greco del mare?",a:["poseidone"],h:["Era fratello di Zeus.","Il suo simbolo era il tridente.","È Poseidone."]},
{category:"Personaggi famosi",level:"Cultura generale",q:"Chi formulò la teoria della relatività?",a:["einstein","albert einstein"],h:["Era un fisico teorico.","È nato in Germania.","È Albert Einstein."]},
{category:"Arte e pittura",level:"Cultura generale",q:"Chi dipinse la Gioconda?",a:["leonardo da vinci","leonardo"],h:["Era un artista del Rinascimento.","Era anche inventore e scienziato.","È Leonardo da Vinci."]},
{category:"Arte e pittura",level:"Università",q:"Chi dipinse La persistenza della memoria?",a:["salvador dali","dali"],h:["È un artista surrealista.","Il quadro presenta orologi deformati.","È Salvador Dalí."]},
{category:"Arte e pittura",level:"Università",q:"Chi dipinse Guernica?",a:["pablo picasso","picasso"],h:["È un artista spagnolo.","Il dipinto rappresenta gli orrori della guerra.","È Pablo Picasso."]},
{category:"Musei",level:"Cultura generale",q:"In quale città si trova il Museo del Louvre?",a:["parigi"],h:["È in Francia.","Ospita la Gioconda.","È Parigi."]},
{category:"Musei",level:"Università",q:"In quale città si trova il Museo del Prado?",a:["madrid"],h:["Si trova in Spagna.","È famoso per la pittura europea.","È Madrid."]},
{category:"Musei",level:"Cultura generale",q:"Quale museo ospita la Venere di Milo?",a:["louvre","museo del louvre"],h:["È a Parigi.","Ospita anche la Gioconda.","È il Louvre."]},
{category:"Architettura",level:"Università",q:"Chi progettò la cupola di Santa Maria del Fiore a Firenze?",a:["brunelleschi","filippo brunelleschi"],h:["È un protagonista del Rinascimento.","Era architetto e ingegnere.","È Filippo Brunelleschi."]},
{category:"Cinema",level:"Cultura generale",q:"Quale film racconta la storia della nave Titanic?",a:["titanic"],h:["È un film drammatico.","È uscito nel 1997.","È Titanic."]},
{category:"Serie TV",level:"Cultura generale",q:"In quale serie compare Walter White?",a:["breaking bad"],h:["È una serie americana.","Il protagonista è un insegnante di chimica.","È Breaking Bad."]},
{category:"Musica",level:"Cultura generale",q:"Chi è conosciuto come il Re del Pop?",a:["michael jackson"],h:["È un cantante americano.","È famoso per il moonwalk.","È Michael Jackson."]},
{category:"Videogiochi",level:"Cultura generale",q:"Come si chiama il famoso idraulico della Nintendo?",a:["mario","super mario"],h:["È un personaggio videoludico.","Indossa un cappello rosso.","È Mario."]},
{category:"Astronomia",level:"Scuole superiori",q:"Qual è la stella più vicina alla Terra?",a:["sole","il sole"],h:["È al centro del sistema solare.","Fornisce luce e calore.","È il Sole."]},
{category:"Tecnologia",level:"Cultura generale",q:"Che cosa significa GPS?",a:["global positioning system"],h:["È un sistema di navigazione.","Utilizza satelliti.","Significa Global Positioning System."]},
{category:"Natura e animali",level:"Cultura generale",q:"Qual è il mammifero terrestre più grande?",a:["elefante africano"],h:["Vive in Africa.","È più grande dell'elefante asiatico.","È l'elefante africano."]},
{category:"Cucina e gastronomia",level:"Cultura generale",q:"Da quale città è originaria la pizza Margherita?",a:["napoli"],h:["È in Campania.","È famosa per la pizza.","È Napoli."]},
{category:"Sport",level:"Università",q:"Quale atleta detiene il record mondiale maschile dei 100 metri piani?",a:["usain bolt","bolt"],h:["È un velocista giamaicano.","Ha stabilito il record nel 2009.","È Usain Bolt."]},
{category:"Sport",level:"Cultura generale",q:"Quanti giocatori ha una squadra di calcio in campo, portiere compreso?",a:["11","undici"],h:["Sono più di dieci.","Il portiere è compreso.","Sono undici."]},
{category:"Calcio",level:"Cultura generale",q:"Quale nazionale vinse i Mondiali di calcio del 2006?",a:["italia"],h:["La finale fu contro la Francia.","La partita si concluse ai rigori.","Vinse l'Italia."]},
{category:"Basket",level:"Cultura generale",q:"Quanti secondi ha normalmente una squadra NBA per concludere un'azione?",a:["24"],h:["È un limite temporale.","È uguale a quello di molte competizioni internazionali.","Sono 24 secondi."]},
{category:"Tennis",level:"Cultura generale",q:"Come si chiama il torneo di tennis giocato sull'erba a Londra?",a:["wimbledon"],h:["È uno dei quattro tornei del Grande Slam.","Si gioca in Inghilterra.","È Wimbledon."]},
{category:"Formula 1",level:"Cultura generale",q:"Come viene chiamata una singola gara del campionato di Formula 1?",a:["gran premio"],h:["È una competizione automobilistica.","Si svolge su un circuito.","È un Gran Premio."]},
{category:"Olimpiadi",level:"Cultura generale",q:"Ogni quanti anni si svolgono normalmente i Giochi olimpici estivi?",a:["4","quattro"],h:["Non si svolgono ogni anno.","Il ciclo è quadriennale.","Sono quattro anni."]},
{category:"Record sportivi",level:"Cultura generale",q:"Qual è la distanza ufficiale di una maratona?",a:["42,195 km","42.195 km","42195 metri"],h:["È superiore ai 40 chilometri.","Comprende 42 chilometri e una frazione.","Sono 42,195 chilometri."]},
{category:"Animali fantastici",level:"Cultura generale",q:"Quale animale reale depone uova pur essendo un mammifero?",a:["ornitorinco"],h:["Vive in Australia.","Ha un becco simile a quello di un'anatra.","È l'ornitorinco."]},
{category:"Sport estremi",level:"Cultura generale",q:"Come si chiama il salto con un paracadute da una base fissa?",a:["base jumping","base jump"],h:["È uno sport estremo.","BASE identifica quattro categorie di oggetti.","Si chiama BASE jumping."]}
];

function readJSON(key, fallback){try{const value=localStorage.getItem(key);return value===null?fallback:JSON.parse(value);}catch{return fallback;}}
function normalizeQuestion(item){
 if(!item||typeof item!=="object")return null;
 const category=typeof item.category==="string"?item.category.trim():"";
 const q=typeof item.q==="string"?item.q.trim():"";
 const answers=Array.isArray(item.a)?item.a:item.a==null?[]:[item.a];
 const a=answers.map(value=>typeof value==="string"?value.trim():"").filter(Boolean);
 const h=Array.isArray(item.h)?item.h.slice(0,3).map(value=>typeof value==="string"?value.trim():""):[];
 while(h.length<3)h.push("");
 const level=LEVELS.includes(item.level)?item.level:"Cultura generale";
 const image=typeof item.image==="string"?item.image.trim():"";
 if(!category||!q||!a.length||h.some(value=>!value))return null;
 return {category,level,q,a,h,image};
}
const storedQuestions=readJSON(STORAGE_KEYS.questions,null);
let questions=Array.isArray(storedQuestions)?storedQuestions.map(normalizeQuestion).filter(Boolean):defaults.map(normalizeQuestion);
if(!questions.length)questions=defaults.map(normalizeQuestion);
const savedScores=readJSON(STORAGE_KEYS.scores,[0,0,0,0]);
let scores=Array.isArray(savedScores)&&savedScores.length===4?savedScores.map(value=>Number.isFinite(Number(value))?Math.max(0,Math.min(20,Number(value))):0):[0,0,0,0];
const savedNames=readJSON(STORAGE_KEYS.names,DEFAULT_NAMES);
let names=Array.isArray(savedNames)&&savedNames.length===4?savedNames.map((value,i)=>typeof value==="string"&&value.trim()?value.trim():DEFAULT_NAMES[i]):[...DEFAULT_NAMES];
let player=0,category="",current=null,revealed=0,answered=false,used=new Set();
const $=id=>document.getElementById(id);
const norm=value=>String(value).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\p{L}\p{N} ]/gu,"").trim().replace(/\s+/g," ");
function save(){localStorage.setItem(STORAGE_KEYS.questions,JSON.stringify(questions));localStorage.setItem(STORAGE_KEYS.scores,JSON.stringify(scores));localStorage.setItem(STORAGE_KEYS.names,JSON.stringify(names));}
function renderPlayers(){
 const el=$("players");el.replaceChildren();
 names.forEach((name,index)=>{
  const box=document.createElement("div");box.className="player"+(player===index?" active":"");
  const title=document.createElement("h3");title.textContent=name;
  const input=document.createElement("input");input.value=name;input.setAttribute("aria-label","Nome giocatore "+(index+1));
  input.addEventListener("change",()=>{names[index]=input.value.trim()||DEFAULT_NAMES[index];save();renderPlayers();updateTitle();});
  const score=document.createElement("div");score.className="score";score.textContent=scores[index]+"/20";
  const board=document.createElement("div");board.className="board";
  for(let n=1;n<=20;n++){const square=document.createElement("div");square.className="square"+(n<=scores[index]?" filled":"");square.textContent=n<=scores[index]?"✓ "+n:String(n);board.appendChild(square);}
  const choose=document.createElement("button");choose.textContent="Scegli giocatore";choose.addEventListener("click",()=>{player=index;renderPlayers();updateTitle();if(scores[player]>=20)showWinner();});
  box.append(title,input,score,board,choose);el.appendChild(box);
 });
}
function renderCategories(){
 const el=$("categories");el.replaceChildren();
 [...new Set(questions.map(item=>item.category))].sort((a,b)=>a.localeCompare(b,"it")).forEach(name=>{const button=document.createElement("button");button.textContent=name;if(category===name)button.classList.add("active");button.addEventListener("click",()=>{category=name;used=new Set();renderCategories();nextQuestion();});el.appendChild(button);});
 renderCategorySelect();
}
function renderCategorySelect(){const select=$("nc"),previous=select.value;const list=[...new Set([...SUBJECTS,...questions.map(item=>item.category)])].sort((a,b)=>a.localeCompare(b,"it"));select.replaceChildren();list.forEach(name=>{const option=document.createElement("option");option.value=name;option.textContent=name;select.appendChild(option);});if(list.includes(previous))select.value=previous;}
function updateTitle(){if(current)$("gameTitle").textContent=names[player]+" – "+current.category;}
function nextQuestion(){
 if(scores[player]>=20)return showWinner();
 const available=questions.map((item,index)=>({item,index})).filter(entry=>entry.item.category===category&&!used.has(entry.index));
 if(!available.length){$("question").textContent="Hai terminato le domande di questa categoria. Scegline un'altra!";$("level").textContent="";$("hints").classList.add("hidden");$("answerArea").classList.add("hidden");$("visualChallenge").classList.add("hidden");current=null;return;}
 const chosen=available[Math.floor(Math.random()*available.length)];used.add(chosen.index);current=chosen.item;revealed=0;answered=false;
 $("gameTitle").textContent=names[player]+" – "+category;$("level").textContent="Difficoltà: "+current.level;$("question").textContent=current.q;
 const visual=$("visualChallenge");if(current.image){$("challengeImage").src=current.image;$("visualQuestion").textContent=current.visualQuestion||current.q;visual.classList.remove("hidden");}else{visual.classList.add("hidden");$("challengeImage").removeAttribute("src");$("visualQuestion").textContent="";}
 $("hints").classList.remove("hidden");$("answerArea").classList.remove("hidden");$("answer").value="";$("feedback").replaceChildren();$("nextButton").classList.add("hidden");renderHints();$("answer").focus();
}
function renderHints(){const el=$("hintButtons");el.replaceChildren();["Primo indizio","Secondo indizio","Terzo indizio"].forEach((label,index)=>{const button=document.createElement("button");button.className="hint"+(index<revealed?" revealed":"");button.disabled=index!==revealed||answered;const title=document.createElement("b");title.textContent=label;const text=document.createElement("small");text.textContent=index<revealed?current.h[index]:"Clicca per scoprire";button.append(title,text);button.addEventListener("click",()=>{if(index===revealed&&!answered){revealed++;renderHints();}});el.appendChild(button);});}
function message(text,type){const box=document.createElement("div");box.className="message "+type;box.textContent=text;$("feedback").replaceChildren(box);}
function checkAnswer(){if(answered||!current)return;const value=norm($("answer").value);if(!value)return message("Scrivi una risposta!","error");if(current.a.some(answer=>norm(answer)===value)){const earned=[5,3,2,1][revealed];scores[player]=Math.min(20,scores[player]+earned);answered=true;save();renderPlayers();message("✅ Risposta corretta! Hai guadagnato "+earned+" punti!","success");$("nextButton").classList.remove("hidden");renderHints();if(scores[player]>=20)showWinner();}else message("❌ Risposta non corretta. Puoi riprovare!","error");}
function showWinner(){$("winner").textContent=names[player]+" ha raggiunto 20 punti!";$("victory").classList.remove("hidden");}
function newMatch(){scores=[0,0,0,0];player=0;category="";current=null;used=new Set();revealed=0;answered=false;save();renderPlayers();renderCategories();$("victory").classList.add("hidden");$("gameTitle").textContent="Benvenuti!";$("level").textContent="";$("question").textContent="Scegli un giocatore e una categoria!";$("hints").classList.add("hidden");$("answerArea").classList.add("hidden");$("visualChallenge").classList.add("hidden");}
function addQuestion(){const val=id=>$(id).value.trim();const item=normalizeQuestion({category:val("nc"),level:val("nl"),q:val("nq"),a:val("na").split("|").map(value=>value.trim()),h:[val("nh1"),val("nh2"),val("nh3")],image:val("nimage")});if(!item){$("adminMsg").textContent="Compila domanda, risposta e tutti e tre gli indizi.";return;}questions.push(item);save();renderCategories();renderQuestionList();$("adminMsg").textContent="Domanda aggiunta!";["nq","na","nh1","nh2","nh3","nimage"].forEach(id=>$(id).value="");}
function renderQuestionList(){const el=$("questionList");el.replaceChildren();questions.forEach((item,index)=>{const row=document.createElement("p"),text=document.createElement("span");text.textContent=item.category+" · "+item.level+" – "+item.q;const remove=document.createElement("button");remove.textContent="Elimina";remove.addEventListener("click",()=>{questions.splice(index,1);used=new Set();save();renderCategories();renderQuestionList();if(current===item){current=null;$("hints").classList.add("hidden");$("answerArea").classList.add("hidden");$("visualChallenge").classList.add("hidden");$("question").textContent="Domanda eliminata. Scegli una categoria per continuare.";}});row.append(text,remove);el.appendChild(row);});if(!questions.length)el.textContent="L'archivio è vuoto.";}
function exportQuestions(){const blob=new Blob([JSON.stringify(questions,null,2)],{type:"application/json"}),url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="sitissimo-domande-backup.json";link.click();URL.revokeObjectURL(url);}
async function importQuestions(){const file=$("importFile").files[0];if(!file){$("adminMsg").textContent="Seleziona prima un file JSON.";return;}try{const parsed=JSON.parse(await file.text());if(!Array.isArray(parsed))throw new Error("Il file deve contenere un array di domande.");const imported=parsed.map(normalizeQuestion).filter(Boolean);if(!imported.length)throw new Error("Non sono state trovate domande valide nel file.");if(!confirm("Importare "+imported.length+" domande? L'archivio attuale verrà sostituito."))return;questions=imported;current=null;category="";used=new Set();save();renderCategories();renderQuestionList();$("hints").classList.add("hidden");$("answerArea").classList.add("hidden");$("visualChallenge").classList.add("hidden");$("question").textContent="Archivio importato. Scegli una categoria per iniziare.";$("gameTitle").textContent="Benvenuti!";$("level").textContent="";$("adminMsg").textContent="Importate "+imported.length+" domande.";$("importFile").value="";}catch(error){$("adminMsg").textContent="Importazione non riuscita: "+error.message;}}
$("checkButton").addEventListener("click",checkAnswer);$("answer").addEventListener("keydown",event=>{if(event.key==="Enter")checkAnswer();});$("nextButton").addEventListener("click",nextQuestion);$("newMatchButton").addEventListener("click",newMatch);$("adminButton").addEventListener("click",()=>{$("adminPanel").classList.toggle("hidden");$("adminButton").textContent=$("adminPanel").classList.contains("hidden")?"Apri pannello":"Chiudi pannello";renderQuestionList();});$("addButton").addEventListener("click",addQuestion);$("exportButton").addEventListener("click",exportQuestions);$("importButton").addEventListener("click",importQuestions);
renderPlayers();renderCategories();
