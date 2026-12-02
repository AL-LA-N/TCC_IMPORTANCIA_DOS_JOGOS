const palavras = [
    "MONTANHA",
    "RELOGIO",
    "ABACAXI",
    "TORNADO",
    "FOGUETE",
    "JANELA",
    "CASTELO",
    "OCEANO",
    "PIPOCA",
    "DIAMANTE"
];

let palavraSecreta = "";
let letrasCorretas = [];
let letrasTentadas = [];
let erros = 0;
let jogoIniciado = false;
let jogoFinalizado = false;

const maxErros = 6;

// ELEMENTOS DO HTML

const divPalavra = document.getElementById("palavra");
const spanVidas = document.getElementById("vidas");
const tituloMensagem = document.getElementById("mensagem");

const telaInicial = document.getElementById("telaInicial");
const telaFinal = document.getElementById("telaFinal");
const areaJogo = document.getElementById("areaJogo");

const btnIniciar = document.getElementById("btnIniciar");
const btnJogarNovamente = document.getElementById("btnJogarNovamente");

const resultadoTitulo = document.getElementById("resultadoTitulo");
const resultadoMensagem = document.getElementById("resultadoMensagem");

// ==========================================
// INICIAR JOGO
// ==========================================

function iniciarJogo() {

    const indiceAleatorio = Math.floor(
        Math.random() * palavras.length
    );

    palavraSecreta = palavras[indiceAleatorio];

    letrasCorretas = [];
    letrasTentadas = [];
    erros = 0;

    jogoIniciado = true;
    jogoFinalizado = false;

    // Esconde as telas
    telaInicial.classList.add("escondido");
    telaFinal.classList.add("escondido");

    // Mostra o jogo
    areaJogo.classList.remove("jogo-oculto");

    // Reinicia informações
    spanVidas.textContent = maxErros;

    tituloMensagem.textContent = "";
    tituloMensagem.style.color = "#fff";

    desenharForca();
    desenharPalavra();
}

// ==========================================
// DESENHAR PALAVRA
// ==========================================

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

// ==========================================
// TECLADO FÍSICO
// ==========================================

document.addEventListener("keydown", function(event) {

    // Só permite jogar depois de iniciar
    if (!jogoIniciado || jogoFinalizado) {
        return;
    }

    // Ignora atalhos
    if (event.ctrlKey || event.altKey || event.metaKey) {
        return;
    }

    // Aceita somente letras
    if (!/^[a-zA-Z]$/.test(event.key)) {
        return;
    }

    const letra = event.key.toUpperCase();

    chutarLetra(letra);
});

// ==========================================
// CHUTAR LETRA
// ==========================================

function chutarLetra(letra) {

    if (!jogoIniciado || jogoFinalizado) {
        return;
    }

    // Não permite repetir letras
    if (letrasTentadas.includes(letra)) {
        return;
    }

    letrasTentadas.push(letra);

    if (palavraSecreta.includes(letra)) {

        letrasCorretas.push(letra);

        tituloMensagem.textContent = "> LETRA CORRETA!";
        tituloMensagem.style.color = "#00ff66";

        desenharPalavra();

        verificarVitoria();

    } else {

        erros++;

        desenharForca();

        spanVidas.textContent = maxErros - erros;

        tituloMensagem.textContent = "> LETRA INCORRETA!";
        tituloMensagem.style.color = "#ff3333";

        verificarDerrota();
    }
}

// ==========================================
// VERIFICAR VITÓRIA
// ==========================================

function verificarSeGanhou() {

    return palavraSecreta !== "" &&
        [...palavraSecreta].every(
            letra => letrasCorretas.includes(letra)
        );
}

function verificarVitoria() {

    if (verificarSeGanhou()) {

        jogoFinalizado = true;

        mostrarResultado(true);
    }
}

// ==========================================
// VERIFICAR DERROTA
// ==========================================

function verificarDerrota() {

    if (erros >= maxErros) {

        jogoFinalizado = true;

        desenharPalavraCompleta();

        mostrarResultado(false);
    }
}

// ==========================================
// MOSTRAR RESULTADO FINAL
// ==========================================

function mostrarResultado(venceu) {

    jogoIniciado = false;

    telaFinal.classList.remove("escondido");

    if (venceu) {

        resultadoTitulo.textContent = "STAGE CLEAR!";
        resultadoTitulo.className = "vitoria";

        resultadoMensagem.textContent =
            "PARABENS! VOCE CONSEGUIU DESCOBRIR A PALAVRA!";

    } else {

        resultadoTitulo.textContent = "STAGE FAILED!";
        resultadoTitulo.className = "derrota";

        resultadoMensagem.textContent =
            "VOCE PERDEU! A PALAVRA ERA: " + palavraSecreta;
    }

    // VOLTAR PARA O MAPA APÓS 3 SEGUNDOS
    setTimeout(() => {
        window.location.href = "../mapas/mapa.html";
    }, 3000);
}

// ==========================================
// REVELAR PALAVRA NA DERROTA
// ==========================================

function desenharPalavraCompleta() {

    divPalavra.innerHTML = "";

    for (const letra of palavraSecreta) {

        const span = document.createElement("span");

        span.classList.add("letra");
        span.textContent = letra;

        divPalavra.appendChild(span);
    }
}

// ==========================================
// DESENHAR FORCA
// ==========================================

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

        const parte = document.getElementById(partes[i]);

        if (parte) {
            parte.style.display =
                i < erros ? "block" : "none";
        }
    }
}

// ==========================================
// BOTÕES
// ==========================================

// Começar pela tela inicial
btnIniciar.addEventListener("click", iniciarJogo);

// Jogar novamente após o resultado
btnJogarNovamente.addEventListener("click", iniciarJogo);