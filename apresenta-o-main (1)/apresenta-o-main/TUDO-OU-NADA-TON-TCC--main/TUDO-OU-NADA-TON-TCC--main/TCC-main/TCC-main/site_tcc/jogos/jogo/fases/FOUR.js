
const botoes = document.querySelectorAll(".respostas .btn");

const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const pontuacaoTexto = document.getElementById("pontuacao");
const questao = document.getElementById("questao");
const numeroPergunta = document.getElementById("numero-pergunta");

const cronometro = document.getElementById("cronometro");
const barraTempo = document.getElementById("barra-tempo-preenchimento");
const telaGameOver = document.getElementById("fim-tempo");
const botaoTentarNovamente = document.getElementById("tentar-novamente");
const musicaFundo = document.getElementById("musicaFundo");

// ==========================================
// CONFIGURAÇÕES DO TEMPO
// ==========================================

const TEMPO_TOTAL = 60;
const PENALIDADE_ERRO = 5;
const TEMPO_CRITICO = 15;

let tempoFinal = 0;
let intervaloCronometro = null;
let transicaoTimeout = null;

let modoPressaoIniciado = false;
let gameOver = false;
let faseFinalizada = false;

// ==========================================
// PONTUAÇÃO
// ==========================================

let pontuacao = Number(localStorage.getItem("pontuacao")) || 0;

pontuacaoTexto.textContent = pontuacao;

// ==========================================
// CONTROLE DAS PERGUNTAS
// ==========================================

let perguntaAtual = 0;
let tentativas = 2;

// ==========================================
// PERGUNTAS
// ==========================================

const perguntas = [
    {
        pergunta: "O que a internet trouxe para os jogos?",
        respostas: [
            "A possibilidade de jogar com pessoas de outros lugares",
            "O fim dos videogames",
            "Apenas jogos offline",
            "Jogos somente para computadores antigos"
        ],
        correta: 0
    },

    {
        pergunta: "Além de divertir, para que os jogos podem ser usados atualmente?",
        respostas: [
            "Apenas para competir",
            "Educação, treinamentos e desenvolvimento de habilidades",
            "Somente para assistir filmes",
            "Apenas para ouvir música"
        ],
        correta: 1
    },

    {
        pergunta: "Sou um jogo com várias cartas viradas para baixo. O objetivo é encontrar os pares iguais.",
        respostas: [
            "Kim's Game",
            "Simon",
            "Jogo da memória",
            "Pokémon"
        ],
        correta: 2
    }
];

// ==========================================
// INICIAR CRONÔMETRO E MÚSICA
// ==========================================

function iniciarModoPressao() {
    if (modoPressaoIniciado || gameOver || faseFinalizada) {
        return;
    }

    modoPressaoIniciado = true;

    document.body.classList.add("timer-ativo");

    tempoFinal = Date.now() + TEMPO_TOTAL * 1000;

    // A música começa no primeiro clique do jogador.
    if (musicaFundo) {
        musicaFundo.currentTime = 0;

        musicaFundo.play().catch(() => {
            console.warn("Não foi possível iniciar a música.");
        });
    }

    atualizarCronometro();

    if (!gameOver) {
        intervaloCronometro = setInterval(
            atualizarCronometro,
            100
        );
    }
}

// ==========================================
// ATUALIZAR CRONÔMETRO
// ==========================================

function atualizarCronometro() {
    if (gameOver || faseFinalizada) {
        return;
    }

    const restante = Math.max(0, tempoFinal - Date.now());
    const segundos = Math.ceil(restante / 1000);

    const minutosFormatados = String(
        Math.floor(segundos / 60)
    ).padStart(2, "0");

    const segundosFormatados = String(
        segundos % 60
    ).padStart(2, "0");

    cronometro.textContent =
        `${minutosFormatados}:${segundosFormatados}`;

    const porcentagem = Math.max(
        0,
        Math.min(100, (restante / (TEMPO_TOTAL * 1000)) * 100)
    );

    barraTempo.style.width = `${porcentagem}%`;

    if (segundos <= TEMPO_CRITICO && segundos > 0) {
        document.body.classList.add("tempo-critico");
    } else {
        document.body.classList.remove("tempo-critico");
    }

    if (restante <= 0) {
        encerrarPorTempo();
    }
}

// ==========================================
// PENALIDADE POR RESPOSTA ERRADA
// ==========================================

function aplicarPenalidade() {
    tempoFinal -= PENALIDADE_ERRO * 1000;

    atualizarCronometro();

    if (gameOver) {
        return false;
    }

    return true;
}

// ==========================================
// PARAR MÚSICA E CRONÔMETRO
// ==========================================

function pararRelogioEMusica() {
    clearInterval(intervaloCronometro);
    intervaloCronometro = null;

    if (musicaFundo) {
        musicaFundo.pause();
        musicaFundo.currentTime = 0;
    }
}

// ==========================================
// GAME OVER POR TEMPO
// ==========================================

function encerrarPorTempo() {
    if (gameOver || faseFinalizada) {
        return;
    }

    gameOver = true;

    clearInterval(intervaloCronometro);
    intervaloCronometro = null;

    clearTimeout(transicaoTimeout);
    transicaoTimeout = null;

    pararRelogioEMusica();

    document.body.classList.remove("timer-ativo");
    document.body.classList.remove("tempo-critico");

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    mensagem.textContent = "TEMPO ESGOTADO!";
    mensagem.className = "errado";

    telaGameOver.hidden = false;
}

// ==========================================
// MOSTRAR PERGUNTA
// ==========================================

function mostrarPergunta() {
    if (gameOver || faseFinalizada) {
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
    if (gameOver || faseFinalizada) {
        return;
    }

    faseFinalizada = true;

    pararRelogioEMusica();

    document.body.classList.remove("timer-ativo");
    document.body.classList.remove("tempo-critico");

    localStorage.setItem("faseAtual", 4);
    localStorage.removeItem("perguntaAtual");

    // Abre o jogo da memória.
    window.location.href = "../bosses/memoriaB.html";
}

// ==========================================
// AVANÇAR PERGUNTA
// ==========================================

function avancarPergunta() {
    if (gameOver || faseFinalizada) {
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
        if (gameOver || faseFinalizada || botao.disabled) {
            return;
        }

        iniciarModoPressao();

        if (gameOver) {
            return;
        }

        const pergunta = perguntas[perguntaAtual];

        // --------------------------------------
        // RESPOSTA CORRETA
        // --------------------------------------

        if (index === pergunta.correta) {
            botao.classList.add("correta");

            mensagem.textContent = "Resposta correta!";
            mensagem.className = "certo";

            pontuacao++;
            pontuacaoTexto.textContent = pontuacao;

            localStorage.setItem("pontuacao", pontuacao);

            botoes.forEach(item => {
                item.disabled = true;
            });

            transicaoTimeout = setTimeout(() => {
                avancarPergunta();
            }, 1200);

            return;
        }

        // --------------------------------------
        // RESPOSTA ERRADA
        // --------------------------------------

        // Cada erro retira 5 segundos.
        const aindaTemTempo = aplicarPenalidade();

        if (!aindaTemTempo || gameOver) {
            return;
        }

        tentativas--;
        tentativasTexto.textContent = tentativas;

        botao.classList.add("errada");
        botao.disabled = true;

        // --------------------------------------
        // AINDA TEM TENTATIVAS
        // --------------------------------------

        if (tentativas > 0) {
            mensagem.textContent = "Errado! Tente novamente.";
            mensagem.className = "errado";

            return;
        }

        // --------------------------------------
        // ACABARAM AS TENTATIVAS
        // --------------------------------------

        botoes[pergunta.correta].classList.add("correta");

        mensagem.textContent =
            "Você errou! A resposta correta era essa.";

        mensagem.className = "errado";

        botoes.forEach(item => {
            item.disabled = true;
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

    intervaloCronometro = null;
    transicaoTimeout = null;

    pararRelogioEMusica();

    gameOver = false;
    faseFinalizada = false;
    modoPressaoIniciado = false;

    perguntaAtual = 0;
    tentativas = 2;

    tempoFinal = 0;

    document.body.classList.remove("timer-ativo");
    document.body.classList.remove("tempo-critico");

    telaGameOver.hidden = true;

    cronometro.textContent = "01:00";
    barraTempo.style.width = "100%";

    mostrarPergunta();

    // A contagem e a música recomeçam no próximo clique.
});

// ==========================================
// PREPARAR FASE
// ==========================================

mostrarPergunta();
