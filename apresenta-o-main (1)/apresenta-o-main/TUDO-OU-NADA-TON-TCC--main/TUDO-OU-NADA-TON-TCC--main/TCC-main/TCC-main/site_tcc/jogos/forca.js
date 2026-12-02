const palavras = ["MONTANHA", "RELOGIO", "ABACAXI", "TORNADO", "FOGUETE", "JANELA", "CASTELO", "OCEANO ", "PIPOCA", "DIAMANTE"]
let palavraSecreta = "";

let letrasCorretas = [];

let erros = 0;

const maxErros = 6;
 
const divPalavra = document.getElementById("palavra");

const divTeclado = document.getElementById("teclado");

const spanVidas = document.getElementById("vidas");

const tituloMensagem = document.getElementById("mensagem");

const btnReiniciar = document.getElementById("reiniciar");
 
function iniciarJogo() {

    const indiceAleatorio = Math.floor(Math.random() * palavras.length);

    palavraSecreta = palavras[indiceAleatorio];

    letrasCorretas = [];

    erros = 0;

    desenharForca();

    spanVidas.textContent = maxErros - erros;

    tituloMensagem.textContent = "";

    desenharPalavra();

    criarTeclado();

}
 
function desenharPalavra() {

    divPalavra.innerHTML = "";
 
    for (let i = 0; i < palavraSecreta.length; i++) {

        const letraAtual = palavraSecreta[i];

        const span = document.createElement("span");
 
        span.classList.add("letra");
 
        if (letrasCorretas.includes(letraAtual)) {

            span.textContent = letraAtual;

        } else {

            span.textContent = "_";

        }
 
        divPalavra.appendChild(span);

    }

}
 
function criarTeclado() {

    divTeclado.innerHTML = "";
 
    const alfabeto = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
 
    for (let i = 0; i < alfabeto.length; i++) {

        const letra = alfabeto[i];

        const botao = document.createElement("button");
 
        botao.textContent = letra;

        botao.classList.add("tecla");
 
        botao.addEventListener("click", function() {

            chutarLetra(letra, botao);

        });

        divTeclado.appendChild(botao);

    }

}
 
function chutarLetra(letra, botaoClicado) {

    botaoClicado.disabled = true;

    if (palavraSecreta.includes(letra)) {

        letrasCorretas.push(letra);

        botaoClicado.classList.add("correta");

        desenharPalavra();

        verificarVitoria();

    } else {

        erros++;

        desenharForca();

        spanVidas.textContent = maxErros - erros;

        botaoClicado.classList.add("errada");

        verificarDerrota();

    }

}
 

function verificarVitoria() {

    let ganhou = true;
 
    for (let i = 0; i < palavraSecreta.length; i++) {

        if (!letrasCorretas.includes(palavraSecreta[i])) {

            ganhou = false;

        }

    }

    if (ganhou) {

        tituloMensagem.textContent = "Você venceu";

        tituloMensagem.style.color = "green";

        desativarTeclado();

    }

}
 
function verificarDerrota() {

    if (erros >= maxErros) {

        tituloMensagem.textContent = "A palavra era: " + palavraSecreta;

        tituloMensagem.style.color = "red";

        desativarTeclado(); 

    }

}
 
function desativarTeclado() {

    const todosOsBotoes = document.querySelectorAll(".tecla");

    for (let i = 0; i < todosOsBotoes.length; i++) {

        todosOsBotoes[i].disabled = true;

    }

}

btnReiniciar.addEventListener("click", iniciarJogo);

iniciarJogo();

letrasCorretas = [];
erros = 0;

desenharForca();

spanVidas.textContent = maxErros - erros;

function desenharForca() {

    const partes = [
        "cabeca",
        "corpo",
        "bracoE",
        "bracoD",
        "pernaE",
        "pernaD"
    ];

    for (let i = 0; i < partes.length; i++) {
        document.getElementById(partes[i]).style.display =
            i < erros ? "block" : "none";
    }

}