
const botoes = document.querySelectorAll(".respostas .btn");

const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const pontuacaoTexto = document.getElementById("pontuacao");
const questao = document.getElementById("questao");
const numeroPergunta = document.getElementById("numero-pergunta");

const cronometro = document.getElementById("cronometro");
const barraTempo = document.getElementById("barra-tempo-preenchimento");
const musica = document.getElementById("musicaFundo");

const telaGameOver = document.getElementById("fim-tempo");
const botaoTentarNovamente = document.getElementById("tentar-novamente");


// ==========================================
// CONFIGURAÇÕES
// ==========================================

const TEMPO_TOTAL = 60;
const PENALIDADE_ERRO = 5;
const TEMPO_CRITICO = 15;

let pontuacao = Number(localStorage.getItem("pontuacao")) || 0;

let perguntaAtual = 0;
let tentativas = 2;

let tempoFinal = 0;
let intervaloCronometro = null;
let transicaoTimeout = null;

let modoPressaoIniciado = false;
let gameOver = false;


// ==========================================
// PERGUNTAS
// ==========================================

const perguntas = [

    {
        pergunta:
            "Em que ano foi criado o jogo Spacewar!, um dos primeiros jogos eletrônicos de computador?",

        respostas: [
            "1962",
            "1872",
            "1980",
            "2000"
        ],

        correta: 0
    },

    {
        pergunta:
            "Por que o Spacewar! foi importante naquela época?",

        respostas: [
            "Foi o primeiro jogo para celular",
            "Mostrou que computadores também poderiam ser usados para diversão",
            "Mostrou que celulares também poderiam ser usados para diversão",
            "Foi o primeiro jogo em 3D"
        ],

        correta: 1
    },

    {
        pergunta:
            "Sou um jogo com três opções. Cada uma vence uma, perde para outra e empata com a mesma. Quem sou eu?",

        respostas: [
            "Microsoft",
            "Cara ou Coroa",
            "Par ou Ímpar",
            "Jokenpô (Pedra, Papel e Tesoura)"
        ],

        correta: 3
    }

];


// ==========================================
// PONTUAÇÃO
// ==========================================

pontuacaoTexto.textContent = pontuacao;


// ==========================================
// MÚSICA
// ==========================================

function iniciarMusica() {

    musica.volume = 0.7;

    musica.play().catch(() => {
        console.log("Não foi possível reproduzir a música.");
    });

}


function pararMusica() {

    musica.pause();
    musica.currentTime = 0;

}


// ==========================================
// INICIAR MODO SOBREVIVÊNCIA
// ==========================================

function iniciarModoPressao() {

    if (modoPressaoIniciado || gameOver) {
        return;
    }

    modoPressaoIniciado = true;

    document.body.classList.add("timer-ativo");

    tempoFinal = Date.now() + TEMPO_TOTAL * 1000;

    iniciarMusica();

    atualizarCronometro();

    if (gameOver) {
        return;
    }

    intervaloCronometro = setInterval(() => {
        atualizarCronometro();
    }, 100);

}


// ==========================================
// ATUALIZAR CRONÔMETRO
// ==========================================

function atualizarCronometro() {

    if (gameOver || !modoPressaoIniciado) {
        return;
    }

    const restante = Math.max(
        0,
        tempoFinal - Date.now()
    );

    const segundosRestantes = Math.ceil(
        restante / 1000
    );

    const minutos = Math.floor(
        segundosRestantes / 60
    );

    const segundos = segundosRestantes % 60;

    cronometro.textContent =
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");

    const porcentagem =
        (restante / (TEMPO_TOTAL * 1000)) * 100;

    barraTempo.style.width = porcentagem + "%";


    // ALERTA NOS ÚLTIMOS 15 SEGUNDOS

    if (segundosRestantes <= TEMPO_CRITICO) {

        document.body.classList.add("tempo-critico");

    } else {

        document.body.classList.remove("tempo-critico");

    }


    // TEMPO ESGOTADO

    if (restante <= 0) {
        encerrarPorTempo();
    }

}


// ==========================================
// PENALIDADE: -5 SEGUNDOS POR ERRO
// ==========================================

function aplicarPenalidade() {

    if (!modoPressaoIniciado || gameOver) {
        return;
    }

    tempoFinal -= PENALIDADE_ERRO * 1000;

    atualizarCronometro();

}


// ==========================================
// GAME OVER
// ==========================================

function encerrarPorTempo() {

    if (gameOver) {
        return;
    }

    gameOver = true;

    clearInterval(intervaloCronometro);
    clearTimeout(transicaoTimeout);

    pararMusica();

    document.body.classList.remove("tempo-critico");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    telaGameOver.hidden = false;

}


// ==========================================
// MOSTRAR PERGUNTA
// ==========================================

function mostrarPergunta() {

    if (gameOver) {
        return;
    }

    const pergunta = perguntas[perguntaAtual];

    questao.textContent = pergunta.pergunta;

    numeroPergunta.textContent = perguntaAtual + 1;

    tentativas = 2;

    tentativasTexto.textContent = tentativas;

    mensagem.textContent = "";
    mensagem.className = "";

    botoes.forEach((botao, index) => {

        botao.textContent = pergunta.respostas[index];

        botao.disabled = false;

        botao.classList.remove("correta", "errada");

    });

}


// ==========================================
// FINALIZAR FASE
// ==========================================

function finalizarFase() {

    if (gameOver) {
        return;
    }

    clearInterval(intervaloCronometro);
    clearTimeout(transicaoTimeout);

    pararMusica();

    document.body.classList.remove(
        "timer-ativo",
        "tempo-critico"
    );

    // LIBERA A FASE 4
    localStorage.setItem("faseAtual", 3);

    localStorage.removeItem("perguntaAtual");

    window.location.href = "../bosses/jokenpoB.html";

}


// ==========================================
// AVANÇAR PERGUNTA
// ==========================================

function avancarPergunta() {

    if (gameOver) {
        return;
    }

    perguntaAtual++;

    if (perguntaAtual >= perguntas.length) {

        finalizarFase();

        return;
    }

    mostrarPergunta();

}


// ==========================================
// CLIQUES NAS RESPOSTAS
// ==========================================

botoes.forEach((botao, index) => {

    botao.addEventListener("click", () => {

        if (gameOver || botao.disabled) {
            return;
        }

        // A música e o cronômetro começam no primeiro clique.
        iniciarModoPressao();

        if (gameOver) {
            return;
        }

        const pergunta = perguntas[perguntaAtual];


        // ======================================
        // RESPOSTA CORRETA
        // ======================================

        if (index === pergunta.correta) {

            botao.classList.add("correta");

            mensagem.textContent = "Resposta correta!";
            mensagem.className = "certo";

            pontuacao++;

            pontuacaoTexto.textContent = pontuacao;

            localStorage.setItem("pontuacao", pontuacao);

            botoes.forEach(botao => {
                botao.disabled = true;
            });

            transicaoTimeout = setTimeout(() => {
                avancarPergunta();
            }, 1200);

            return;
        }


        // ======================================
        // RESPOSTA ERRADA
        // ======================================

        aplicarPenalidade();

        if (gameOver) {
            return;
        }

        tentativas--;

        tentativasTexto.textContent = tentativas;

        botao.classList.add("errada");

        botao.disabled = true;

        if (tentativas > 0) {

            mensagem.textContent =
                "ERRADO! -5 SEGUNDOS! TENTE NOVAMENTE.";

            mensagem.className = "errado";

            return;
        }


        // ======================================
        // ACABARAM AS TENTATIVAS
        // ======================================

        botoes[pergunta.correta].classList.add("correta");

        mensagem.textContent =
            "VOCÊ ERROU! A RESPOSTA CORRETA ESTÁ MARCADA.";

        mensagem.className = "errado";

        botoes.forEach(botao => {
            botao.disabled = true;
        });

        transicaoTimeout = setTimeout(() => {
            avancarPergunta();
        }, 1800);

    });

});


// ==========================================
// TENTAR NOVAMENTE
// ==========================================

botaoTentarNovamente.addEventListener("click", () => {

    clearInterval(intervaloCronometro);
    clearTimeout(transicaoTimeout);

    pararMusica();

    perguntaAtual = 0;
    tentativas = 2;

    tempoFinal = 0;

    modoPressaoIniciado = false;
    gameOver = false;

    cronometro.textContent = "01:00";

    barraTempo.style.width = "100%";

    document.body.classList.remove(
        "timer-ativo",
        "tempo-critico"
    );

    telaGameOver.hidden = true;

    mostrarPergunta();

});


// ==========================================
// COMEÇAR FASE
// ==========================================

mostrarPergunta();
