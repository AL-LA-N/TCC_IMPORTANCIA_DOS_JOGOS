
const botoes = document.querySelectorAll(".btn");

const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const pontuacaoTexto = document.getElementById("pontuacao");
const questao = document.getElementById("questao");
const numeroPergunta = document.getElementById("numero-pergunta");

const painelTempo = document.getElementById("painel-tempo");
const cronometro = document.getElementById("cronometro");
const barraTempo = document.getElementById("barra-tempo-preenchimento");
const musica = document.getElementById("musicaFundo");
const telaGameOver = document.getElementById("fim-tempo");
const botaoTentarNovamente = document.getElementById("tentar-novamente");

const TEMPO_INICIAL = 60;
const PENALIDADE_ERRO = 5;

let tempoRestante = TEMPO_INICIAL;
let intervaloTempo = null;
let cronometroIniciado = false;
let faseEncerrada = false;
let perguntaAtual = 0;
let tentativas = 2;

let pontuacao = Number(localStorage.getItem("pontuacao")) || 0;

const perguntas = [
    {
        pergunta: "O que surgiu depois dos arcades?",
        respostas: [
            "Redes sociais",
            "Consoles de videogame",
            "Smartphones",
            "Inteligência artificial"
        ],
        correta: 1
    },
    {
        pergunta: "Quais tecnologias estão ajudando a transformar os jogos atualmente?",
        respostas: [
            "Máquina de escrever e rádio",
            "Apenas calculadoras",
            "Televisão de tubo e fita cassete",
            "Realidade virtual, realidade aumentada e inteligência artificial"
        ],
        correta: 3
    },
    {
        pergunta: "Qual desses foi um dos primeiros grandes sucessos dos jogos eletrônicos?",
        respostas: [
            "PONG  | . |",
            "Fortnite",
            "Minecraft",
            "Roblox"
        ],
        correta: 0
    }
];

pontuacaoTexto.textContent = pontuacao;


// =====================================
// CRONÔMETRO
// =====================================

function atualizarCronometro() {
    const minutos = Math.floor(tempoRestante / 60);
    const segundos = tempoRestante % 60;

    cronometro.textContent =
        String(minutos).padStart(2, "0") + ":" +
        String(segundos).padStart(2, "0");

    const porcentagem = Math.max(
        0,
        (tempoRestante / TEMPO_INICIAL) * 100
    );

    barraTempo.style.width = porcentagem + "%";

    document.body.classList.toggle(
        "tempo-critico",
        tempoRestante <= 10
    );
}

function iniciarCronometro() {
    if (cronometroIniciado || faseEncerrada) return;

    cronometroIniciado = true;

    document.body.classList.add("timer-ativo");

    // Inicia a música após a interação do jogador.
    musica.volume = 0.5;

    musica.play().catch(() => {
        console.warn("Não foi possível reproduzir a música.");
    });

    atualizarCronometro();

    intervaloTempo = setInterval(() => {
        if (faseEncerrada) return;

        tempoRestante--;

        atualizarCronometro();

        if (tempoRestante <= 0) {
            encerrarPorTempo();
        }
    }, 1000);
}

function aplicarPenalidade() {
    if (!cronometroIniciado || faseEncerrada) return;

    tempoRestante = Math.max(
        0,
        tempoRestante - PENALIDADE_ERRO
    );

    atualizarCronometro();

    if (tempoRestante <= 0) {
        encerrarPorTempo();
    }
}

function pararCronometro() {
    if (intervaloTempo !== null) {
        clearInterval(intervaloTempo);
        intervaloTempo = null;
    }

    musica.pause();
    musica.currentTime = 0;

    document.body.classList.remove(
        "timer-ativo",
        "tempo-critico"
    );
}


// =====================================
// MOSTRAR PERGUNTA
// =====================================

function mostrarPergunta() {
    if (perguntaAtual >= perguntas.length) {
        finalizarJogo();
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

        botao.classList.remove(
            "correta",
            "errada"
        );
    });
}


// =====================================
// GAME OVER POR TEMPO
// =====================================

function encerrarPorTempo() {
    if (faseEncerrada) return;

    faseEncerrada = true;

    pararCronometro();

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    telaGameOver.hidden = false;
}


// =====================================
// TENTAR NOVAMENTE
// =====================================

botaoTentarNovamente.addEventListener("click", () => {
    // Para o cronômetro e a música anteriores.
    pararCronometro();

    // Reinicia o estado da fase.
    tempoRestante = TEMPO_INICIAL;
    cronometroIniciado = false;
    faseEncerrada = false;
    perguntaAtual = 0;
    tentativas = 2;

    // Esconde a tela de Game Over.
    telaGameOver.hidden = true;

    // CORREÇÃO: mostra novamente o cronômetro.
    painelTempo.hidden = false;

    // Atualiza a interface.
    atualizarCronometro();
    mostrarPergunta();
});


// =====================================
// FINALIZAR JOGO
// =====================================

function finalizarJogo() {
    if (faseEncerrada) return;

    faseEncerrada = true;

    pararCronometro();

    botoes.forEach(botao => {
        botao.disabled = true;
    });

    mensagem.textContent = "FASE CONCLUÍDA!";
    mensagem.className = "certo";

    setTimeout(() => {
        if (telaGameOver.hidden === false) return;

        localStorage.removeItem("faseAtual");

        window.location.href = "../bosses/pongB.html";
    }, 1800);
}



// =====================================
// RESPOSTAS
// =====================================

botoes.forEach((botao, index) => {
    botao.addEventListener("click", () => {
        if (faseEncerrada) return;

        // O primeiro clique inicia o cronômetro e a música.
        iniciarCronometro();

        if (faseEncerrada) return;

        const pergunta = perguntas[perguntaAtual];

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

            setTimeout(() => {
                if (faseEncerrada) return;

                perguntaAtual++;

                if (perguntaAtual >= perguntas.length) {
                    finalizarJogo();
                    return;
                }

                mostrarPergunta();
            }, 1200);

            return;
        }

        // RESPOSTA ERRADA
        tentativas--;
        tentativasTexto.textContent = tentativas;

        botao.classList.add("errada");

        aplicarPenalidade();

        if (faseEncerrada) return;

        if (tentativas > 0) {
            mensagem.textContent =
                "Errado! -5 SEGUNDOS. Tente novamente.";

            mensagem.className = "errado";

            botao.disabled = true;

            return;
        }

        // ESGOTARAM AS TENTATIVAS
        botoes[pergunta.correta].classList.add("correta");

        mensagem.textContent =
            "Você errou! A resposta correta era essa.";

        mensagem.className = "errado";

        botoes.forEach(b => {
            b.disabled = true;
        });

        setTimeout(() => {
            if (faseEncerrada) return;

            perguntaAtual++;

            if (perguntaAtual >= perguntas.length) {
                finalizarJogo();
                return;
            }

            mostrarPergunta();
        }, 1800);
    });
});


// =====================================
// INICIALIZAÇÃO
// =====================================

// Garante que o cronômetro apareça ao abrir a fase.
painelTempo.hidden = false;

atualizarCronometro();
mostrarPergunta();
