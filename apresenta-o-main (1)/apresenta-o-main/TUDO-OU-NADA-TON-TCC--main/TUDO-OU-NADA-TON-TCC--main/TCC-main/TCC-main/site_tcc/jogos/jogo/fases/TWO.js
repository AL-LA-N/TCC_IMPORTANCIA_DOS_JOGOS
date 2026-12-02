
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
let faseFinalizada = false;

// ==========================================
// PERGUNTAS
// ==========================================

const perguntas = [
    {
        pergunta: "O que aconteceu com os jogos ao longo dos anos?",
        respostas: [
            "Os gráficos e histórias ficaram mais desenvolvidos",
            "Os jogos ficaram mais simples e sem história",
            "Os jogos deixaram de existir",
            "Os jogos passaram a funcionar somente em celulares"
        ],
        correta: 0
    },
    {
        pergunta: "O que mudou com a chegada dos jogos em 3D?",
        respostas: [
            "Os jogos ficaram sem gráficos e sem história",
            "Os mundos ficaram mais detalhados e realistas",
            "Os jogos passaram a ser somente de tabuleiro",
            "A internet deixou de funcionar"
        ],
        correta: 1
    },
    {
        pergunta: "Sou um jogo de tabuleiro com dois símbolos. O objetivo é formar uma linha com três símbolos iguais.",
        respostas: [
            "Lig 4",
            "Dots and Boxes (Jogo dos Pontinhos)",
            "Tic-Tac-Toe (Jogo da Velha)",
            "Damas"
        ],
        correta: 2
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
    if (!musica || gameOver || faseFinalizada) return;

    musica.volume = 0.7;

    musica.play().catch(() => {
        console.log("A reprodução da música foi bloqueada.");
    });
}

function pararMusica() {
    if (!musica) return;

    musica.pause();
    musica.currentTime = 0;
}

// ==========================================
// INICIAR CRONÔMETRO
// ==========================================

function iniciarModoPressao() {
    if (modoPressaoIniciado || gameOver || faseFinalizada) {
        return;
    }

    modoPressaoIniciado = true;

    document.body.classList.add("timer-ativo");

    tempoFinal = Date.now() + TEMPO_TOTAL * 1000;

    iniciarMusica();
    atualizarCronometro();

    if (gameOver || faseFinalizada) return;

    intervaloCronometro = setInterval(() => {
        atualizarCronometro();
    }, 100);
}

// ==========================================
// ATUALIZAR CRONÔMETRO
// ==========================================

function atualizarCronometro() {
    if (gameOver || faseFinalizada || !modoPressaoIniciado) {
        return;
    }

    const restante = Math.max(0, tempoFinal - Date.now());
    const segundosRestantes = Math.ceil(restante / 1000);

    const minutos = Math.floor(segundosRestantes / 60);
    const segundos = segundosRestantes % 60;

    cronometro.textContent =
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");

    const porcentagem =
        (restante / (TEMPO_TOTAL * 1000)) * 100;

    barraTempo.style.width = porcentagem + "%";

    document.body.classList.toggle(
        "tempo-critico",
        segundosRestantes <= TEMPO_CRITICO
    );

    if (restante <= 0) {
        encerrarPorTempo();
    }
}

// ==========================================
// PENALIDADE: -5 SEGUNDOS
// ==========================================

function aplicarPenalidade() {
    if (!modoPressaoIniciado || gameOver || faseFinalizada) {
        return;
    }

    tempoFinal -= PENALIDADE_ERRO * 1000;

    atualizarCronometro();
}

// ==========================================
// GAME OVER
// ==========================================

function encerrarPorTempo() {
    if (gameOver || faseFinalizada) return;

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
    if (gameOver || faseFinalizada) return;

    const pergunta = perguntas[perguntaAtual];

    if (!pergunta) return;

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
    if (gameOver || faseFinalizada) return;

    faseFinalizada = true;

    clearInterval(intervaloCronometro);
    clearTimeout(transicaoTimeout);

    pararMusica();

    document.body.classList.remove(
        "timer-ativo",
        "tempo-critico"
    );

    // Desbloqueia a terceira fase no mapa.
    // O índice 2 representa a terceira posição.
    localStorage.setItem("faseAtual", "2");

    localStorage.removeItem("perguntaAtual");

    // Vai para o chefe da fase 3.
    window.location.href = "../bosses/tictactoe.html";
}

// ==========================================
// AVANÇAR PERGUNTA
// ==========================================

function avancarPergunta() {
    if (gameOver || faseFinalizada) return;

    perguntaAtual++;

    if (perguntaAtual >= perguntas.length) {
        finalizarFase();
        return;
    }

    mostrarPergunta();
}

// ==========================================
// RESPOSTAS
// ==========================================

botoes.forEach((botao, index) => {
    botao.addEventListener("click", () => {
        if (gameOver || faseFinalizada || botao.disabled) {
            return;
        }

        iniciarModoPressao();

        if (gameOver || faseFinalizada) return;

        const pergunta = perguntas[perguntaAtual];

        if (!pergunta) return;

        // RESPOSTA CORRETA
        if (index === pergunta.correta) {
            botao.classList.add("correta");

            mensagem.textContent = "Resposta correta!";
            mensagem.className = "certo";

            pontuacao++;
            pontuacaoTexto.textContent = pontuacao;

            localStorage.setItem("pontuacao", pontuacao);

            botoes.forEach(b => {
                b.disabled = true;
            });

            transicaoTimeout = setTimeout(() => {
                avancarPergunta();
            }, 1200);

            return;
        }

        // RESPOSTA ERRADA
        aplicarPenalidade();

        if (gameOver) return;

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

        // ACABARAM AS TENTATIVAS
        botoes[pergunta.correta].classList.add("correta");

        mensagem.textContent =
            "VOCÊ ERROU! A RESPOSTA CORRETA ESTÁ MARCADA.";

        mensagem.className = "errado";

        botoes.forEach(b => {
            b.disabled = true;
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
    faseFinalizada = false;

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
// INICIAR FASE
// ==========================================

cronometro.textContent = "01:00";
barraTempo.style.width = "100%";

mostrarPergunta();
