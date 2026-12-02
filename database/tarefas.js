const progressogeralbarra = document.getElementById("progresso-geral-barra");//255
const aulatotal = document.getElementById("aulatotal");//6
let aula = Number(localStorage.getItem("aula")) || 0;
let xp = Number(localStorage.getItem("xp")) || 0;

const btnaula1 = document.getElementById("btnaula1")
const btnaula2 = document.getElementById("btnaula2")
const btnaula3 = document.getElementById("btnaula3")
const btnaula4 = document.getElementById("btnaula4")
const btnaula5 = document.getElementById("btnaula5")
const btnaula6 = document.getElementById("btnaula6")

const sim1 = document.getElementById("sim1");
const sim2 = document.getElementById("sim2");
const sim3 = document.getElementById("sim3");
const sim4 = document.getElementById("sim4");
const sim5 = document.getElementById("sim5");
const sim6 = document.getElementById("sim6");

const conttarefas = document.getElementById("conttarefas");
const contaulas = document.getElementById("contaulas");
let tarefa = Number(localStorage.getItem("tarefa")) || 0;

const btntarefa1 = document.getElementById("btntarefa1");
const btntarefa2 = document.getElementById("btntarefa2");
const btntarefa3 = document.getElementById("btntarefa3");
const btntarefa4 = document.getElementById("btntarefa4");
const btntarefa5 = document.getElementById("btntarefa5");
const btntarefa6 = document.getElementById("btntarefa6");

const tarefasconcluidas = document.getElementById("tarefasconcluidas");
const tarefaspendentes = document.getElementById("tarefaspendentes");
const tarefasdisponiveis = document.getElementById("tarefasdisponiveis")


function missoestotais(){
    localStorage.setItem("aula",aula);
    aulatotal.textContent=`${aula}/6`;
    contaulas.textContent=`${aula}/6`;
}

function xptotais(){
    localStorage.setItem("xp",xp);
    let porcentagem = Math.round((xp * 100)/255);
    progressogeralbarra.value=porcentagem;
}

function tarefastotais(){
    localStorage.setItem("tarefa",tarefa);
    conttarefas.textContent=`${tarefa}/6`;
    tarefasconcluidas.textContent=`${tarefa}`;
    tarefasdisponiveis.textContent=`${6-tarefa}`;
}

btnaula1.addEventListener("click",()=>{
    btnaula1.disabled=true;
    btnaula2.disabled=false;
    btnaula2.textContent="▶ Iniciar Aula";
    btnaula1.textContent="Concluida"
    sim1.textContent="✓"
    aula++;
    xp=xp+30;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula1","concluida")
})

btnaula2.addEventListener("click",()=>{
    btnaula2.disabled=true;
    btnaula3.disabled=false;
    btnaula3.textContent="▶ Iniciar Aula";
    btnaula2.textContent="Concluida"
    sim2.textContent="✓"
    aula++;
    xp=xp+40;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula2","concluida")
})

btnaula3.addEventListener("click",()=>{
    btnaula3.disabled=true;
    btnaula4.disabled=false;
    btnaula4.textContent="▶ Iniciar Aula";
    btnaula3.textContent="Concluida"
    sim3.textContent="✓"
    aula++;
    xp=xp+50;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula3","concluida")
})

btnaula4.addEventListener("click",()=>{
    btnaula4.disabled=true;
    btnaula5.disabled=false;
    btnaula5.textContent="▶ Iniciar Aula";
    btnaula4.textContent="Concluida"
    sim4.textContent="✓"
    aula++;
    xp=xp+40;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula4","concluida")
})

btnaula5.addEventListener("click",()=>{
    btnaula5.disabled=true;
    btnaula6.disabled=false;
    btnaula6.textContent="▶ Iniciar Aula";
    btnaula5.textContent="Concluida"
    sim5.textContent="✓"
    aula++;
    xp=xp+35;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula5","concluida")
})

btnaula6.addEventListener("click",()=>{
    btnaula6.disabled=true;
    btnaula6.textContent="Concluida"
    sim6.textContent="✓"
    aula++;
    xp=xp+60;
    localStorage.setItem("xp",xp);
    localStorage.setItem("aula",aula);
    xptotais();
    missoestotais();
    localStorage.setItem("aula6","concluida")
})


//salvar as aulas caso a página for recarregada
if(localStorage.getItem("aula1")==="concluida"){
    btnaula1.disabled=true;
    btnaula1.textContent="Concluida"
    sim1.textContent="✓"

    if (localStorage.getItem("aula2") !== "concluida") {
    btnaula2.disabled = false;
    btnaula2.textContent = "▶ Iniciar Aula";
}
}

if(localStorage.getItem("aula2")==="concluida"){
    btnaula2.disabled=true;
    btnaula2.textContent="Concluida"
    sim2.textContent="✓"

    if (localStorage.getItem("aula3") !== "concluida") {
    btnaula3.disabled = false;
    btnaula3.textContent = "▶ Iniciar Aula";
}
}

if(localStorage.getItem("aula3")==="concluida"){
    btnaula3.disabled=true;
    btnaula3.textContent="Concluida"
    sim3.textContent="✓"

    if (localStorage.getItem("aula4") !== "concluida") {
    btnaula4.disabled = false;
    btnaula4.textContent = "▶ Iniciar Aula";
}
}

if(localStorage.getItem("aula4")==="concluida"){
    btnaula4.disabled=true;
    btnaula4.textContent="Concluida"
    sim4.textContent="✓"

    if (localStorage.getItem("aula5") !== "concluida") {
    btnaula5.disabled = false;
    btnaula5.textContent = "▶ Iniciar Aula";
}
}

if(localStorage.getItem("aula5")==="concluida"){
    btnaula5.disabled=true;
    btnaula5.textContent="Concluida"
    sim5.textContent="✓"

    if (localStorage.getItem("aula6") !== "concluida") {
    btnaula6.disabled = false;
    btnaula6.textContent = "▶ Iniciar Aula";
}
}

if(localStorage.getItem("aula6")==="concluida"){
    btnaula6.disabled=true;
    btnaula6.textContent="Concluida"
    sim6.textContent="✓"

}



xptotais();
missoestotais();

btntarefa1.addEventListener("click",() => {
    btntarefa1.disabled=true;
    btntarefa1.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa1","concluida")
    tarefastotais()
    
})

btntarefa2.addEventListener("click",() => {
    btntarefa2.disabled=true;
    btntarefa2.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa2","concluida")
    tarefastotais()
    
})

btntarefa3.addEventListener("click",() => {
    btntarefa3.disabled=true;
    btntarefa3.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa3","concluida")
    tarefastotais()
    
})

btntarefa4.addEventListener("click",() => {
    btntarefa4.disabled=true;
    btntarefa4.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa4","concluida")
    tarefastotais()
})

btntarefa5.addEventListener("click",() => {
    btntarefa5.disabled=true;
    btntarefa5.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa5","concluida")
    tarefastotais()
})

btntarefa6.addEventListener("click",() => {
    btntarefa6.disabled=true;
    btntarefa6.textContent="Concluida"
    tarefa++;
    localStorage.setItem("tarefa",tarefa);
    localStorage.setItem("tarefa6","concluida")
    tarefastotais()
})

if(localStorage.getItem("tarefa1")==="concluida"){
    btntarefa1.disabled=true;
    btntarefa1.textContent="Concluida"
}
if(localStorage.getItem("tarefa2")==="concluida"){
    btntarefa2.disabled=true;
    btntarefa2.textContent="Concluida"
}
if(localStorage.getItem("tarefa3")==="concluida"){
    btntarefa3.disabled=true;
    btntarefa3.textContent="Concluida"
}
if(localStorage.getItem("tarefa4")==="concluida"){
    btntarefa4.disabled=true;
    btntarefa4.textContent="Concluida"

}
if(localStorage.getItem("tarefa5")==="concluida"){
    btntarefa5.disabled=true;
    btntarefa5.textContent="Concluida"

}
if(localStorage.getItem("tarefa6")==="concluida"){
    btntarefa6.disabled=true;
    btntarefa6.textContent="Concluida"

}

tarefastotais()

if(localStorage.getItem("conta")!=="criada"){
    btnaula1.disabled=true;
    btnaula2.disabled=true;
    btnaula3.disabled=true;
    btnaula4.disabled=true;
    btnaula5.disabled=true;
    btnaula6.disabled=true;
    sim1.textContent="🔒";
    sim2.textContent="🔒";
    sim3.textContent="🔒";
    sim4.textContent="🔒";
    sim5.textContent="🔒";
    sim6.textContent="🔒";
    btnaula1.textContent="Bloqueada";
    btnaula2.textContent="Bloqueada"
    btnaula3.textContent="Bloqueada"
    btnaula4.textContent="Bloqueada"
    btnaula5.textContent="Bloqueada"
    btnaula6.textContent="Bloqueada"
    tarefasconcluidas.textContent="0";
    tarefasdisponiveis.textContent="6";
    contaulas.textContent="0/6";
    conttarefas.textContent="0/6";
    btntarefa1.disabled=true;
    btntarefa2.disabled=true;
    btntarefa3.disabled=true;
    btntarefa4.disabled=true;
    btntarefa5.disabled=true;
    btntarefa6.disabled=true;
    btntarefa1.textContent="Bloqueada";
    btntarefa2.textContent="Bloqueada";
    btntarefa3.textContent="Bloqueada";
    btntarefa4.textContent="Bloqueada";
    btntarefa5.textContent="Bloqueada";
    btntarefa6.textContent="Bloqueada";
    aulatotal.textContent="0/6";
    progressogeralbarra.value=0;
}