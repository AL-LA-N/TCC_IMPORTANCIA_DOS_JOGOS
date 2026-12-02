
// =============================================
// JOGOS EM AÇÃO — FASE 1
// CRONÔMETRO CONTÍNUO + MÚSICA + GAME OVER
// =============================================

const botoes = document.querySelectorAll(".btn");

const tentativasTexto = document.getElementById("tentativas");
const mensagem = document.getElementById("mensagem");
const pontuacaoTexto = document.getElementById("pontuacao");
const questao = document.getElementById("questao");
const numeroPergunta = document.getElementById("numero-pergunta");

const musica = document.getElementById("musicaFundo");
const painelTempo = document.getElementById("painel-tempo");
const cronometroTexto = document.getElementById("cronometro");
const barraTempo = document.getElementById("barra-tempo-preenchimento");

const telaGameOver = document.getElementById("fim-tempo");
const botaoTentarNovamente = document.getElementById("tentar-novamente");


// =============================================
// CONFIGURAÇÕES DO CRONÔMETRO
// =============================================

const TEMPO_TOTAL = 60; // 1 minuto, em segundos

let tempoFinal = 0;
let intervaloCronometro = null;
let transicaoTimeout = null;

let cronometroAtivo = false;
let gameOver = false;
let faseConcluida = false;


// =============================================
// PONTUAÇÃO
// =============================================

let pontuacao =
    Number(localStorage.getItem("pontuacao")) || 0;

pontuacaoTexto.textContent = pontuacao;


// =============================================
// PERGUNTAS
// =============================================

const perguntas = [

    {
        pergunta:
            "Como as pessoas se divertiam com jogos antes de existirem computadores e celulares?",

        respostas: [
            "Jogavam exclusivamente com computadores de mesa",
            "Jogavam jogos de tabuleiro e brincadeiras",
            "Jogavam somente pela internet",
            "Usavam realidade virtual"
        ],

        correta: 1
    },

    {
        pergunta: "O que eram os arcades?",

        respostas: [
            "Máquinas de jogos",
            "Aplicativos de celular",
            "Computadores pessoais",
            "Jogos de tabuleiro"
        ],

        correta: 0
    },

    {
        pergunta:
            "Sou um jogo em que você precisa descobrir uma palavra secreta, letra por letra.",

        respostas: [
            "Caça-Palavras",
            "Forca",
            "Palavras Cruzadas",
            "UNO"
        ],

        correta: 1
    }

];


// =============================================
// ESTADO DA FASE
// =============================================

let perguntaAtual =
    Number(localStorage.getItem("perguntaAtual")) || 0;

let tentativas = 2;


// =============================================
// FORMATAR TEMPO
// =============================================

function formatarTempo(segundos) {

    const minutos = Math.floor(segundos / 60);
    const restoSegundos = segundos % 60;

    return (
        String(minutos).padStart(2, "0") +
        ":" +
        String(restoSegundos).padStart(2, "0")
    );
}


// =============================================
// ATUALIZAR CRONÔMETRO
// =============================================

function atualizarCronometro() {

    if (!cronometroAtivo || gameOver || faseConcluida) {
        return;
    }

    // Usa o horário final para evitar que os atrasos
    // do navegador façam o cronômetro perder precisão.
    const milissegundosRestantes = tempoFinal - Date.now();

    const segundosRestantes = Math.max(
        0,
        Math.ceil(milissegundosRestantes / 1000)
    );

    cronometroTexto.textContent =
        formatarTempo(segundosRestantes);

    const percentual =
        (milissegundosRestantes / (TEMPO_TOTAL * 1000)) * 100;

    barraTempo.style.width =
        Math.max(0, Math.min(100, percentual)) + "%";

    // Aumenta a pressão nos últimos 15 segundos.
    if (segundosRestantes <= 15) {
        document.body.classList.add("tempo-critico");
    } else {
        document.body.classList.remove("tempo-critico");
    }

    if (milissegundosRestantes <= 0) {
        encerrarPorTempo();
    }
}


// =============================================
// INICIAR CRONÔMETRO E MÚSICA
// =============================================

function iniciarModoPressao() {

    // Impede que o cronômetro seja reiniciado
    // nas próximas perguntas.
    if (cronometroAtivo || gameOver || faseConcluida) {
        return;
    }

    cronometroAtivo = true;

    tempoFinal = Date.now() + TEMPO_TOTAL * 1000;

    painelTempo.hidden = false;

    document.body.classList.add("timer-ativo");

    atualizarCronometro();

    intervaloCronometro = setInterval(
        atualizarCronometro,
        100
    );

    // A reprodução é solicitada diretamente durante
    // o clique do jogador, evitando depender de autoplay.
    musica.volume = 0.7;

    musica.play().catch(erro => {
        console.warn(
            "O navegador não permitiu reproduzir a música:",
            erro
        );
    });
}


// =============================================
// PARAR CRONÔMETRO
// =============================================

function pararCronometro() {

    cronometroAtivo = false;

    if (intervaloCronometro !== null) {
        clearInterval(intervaloCronometro);
        intervaloCronometro = null;
    }

    document.body.classList.remove(
        "timer-ativo",
        "tempo-critico"
    );
}


// =============================================
// PARAR MÚSICA
// =============================================

function pararMusica() {

    musica.pause();

    musica.currentTime = 0;
}


// =============================================
// MOSTRAR PERGUNTA
// =============================================

function mostrarPergunta() {

    if (gameOver || faseConcluida) {
        return;
    }

    if (perguntaAtual >= perguntas.length) {
        finalizarFase();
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


// =============================================
// AVANÇAR PARA A PRÓXIMA PERGUNTA
// =============================================

function avancarPergunta() {

    if (gameOver || faseConcluida) {
        return;
    }

    perguntaAtual++;

    localStorage.setItem(
        "perguntaAtual",
        perguntaAtual
    );

    if (perguntaAtual >= perguntas.length) {
        finalizarFase();
        return;
    }

    mostrarPergunta();
}


// =============================================
// CLIQUES NAS ALTERNATIVAS
// =============================================

botoes.forEach((botao, index) => {

    botao.addEventListener("click", () => {

        if (gameOver || faseConcluida) {
            return;
        }

        if (perguntaAtual >= perguntas.length) {
            return;
        }

        // O primeiro clique inicia o cronômetro
        // e a música, mesmo se a resposta estiver errada.
        iniciarModoPressao();

        // Se o tempo acabou, não aceita a resposta.
        if (gameOver || faseConcluida) {
            return;
        }

        const pergunta = perguntas[perguntaAtual];

        // =====================================
        // RESPOSTA CORRETA
        // =====================================

        if (index === pergunta.correta) {

            botao.classList.add("correta");

            mensagem.textContent = "Resposta correta!";
            mensagem.className = "certo";

            pontuacao++;

            pontuacaoTexto.textContent = pontuacao;

            localStorage.setItem(
                "pontuacao",
                pontuacao
            );

            botoes.forEach(botao => {
                botao.disabled = true;
            });

            // O cronômetro continua funcionando
            // durante esses 1,2 segundos.
            transicaoTimeout = setTimeout(() => {

                transicaoTimeout = null;

                avancarPergunta();

            }, 1200);

            return;
        }


        // =====================================
        // RESPOSTA ERRADA
        // =====================================

        tentativas--;

        tentativasTexto.textContent = tentativas;

        botao.classList.add("errada");

        // Ainda possui uma tentativa.
        if (tentativas > 0) {

            mensagem.textContent =
                "Errado! Tente novamente.";

            mensagem.className = "errado";

            botao.disabled = true;
tempoFinal -= 5000;

atualizarCronometro();
            return;
        }

        // Penalidade por resposta errada
tempoFinal -= 5000;

atualizarCronometro();


        // =====================================
        // SEM TENTATIVAS
        // =====================================

        botoes[pergunta.correta].classList.add("correta");

        mensagem.textContent =
            "Você errou! A resposta correta era essa.";

        mensagem.className = "errado";

        botoes.forEach(botao => {
            botao.disabled = true;
        });

        // O cronômetro não é pausado.
        transicaoTimeout = setTimeout(() => {

            transicaoTimeout = null;

            avancarPergunta();

        }, 1800);

    });

});


// =============================================
// TEMPO ESGOTADO — GAME OVER
// =============================================

function encerrarPorTempo() {

    if (gameOver || faseConcluida) {
        return;
    }

    gameOver = true;

    pararCronometro();
    pararMusica();

    if (transicaoTimeout !== null) {
        clearTimeout(transicaoTimeout);
        transicaoTimeout = null;
    }

    // Bloqueia as respostas.
    botoes.forEach(botao => {
        botao.disabled = true;
    });

    // Mostra a tela de derrota.
    telaGameOver.hidden = false;
}


// =============================================
// TENTAR NOVAMENTE
// =============================================

botaoTentarNovamente.addEventListener("click", () => {

    pararCronometro();
    pararMusica();

    if (transicaoTimeout !== null) {
        clearTimeout(transicaoTimeout);
        transicaoTimeout = null;
    }

    gameOver = false;
    faseConcluida = false;
    cronometroAtivo = false;

    tempoFinal = 0;

    perguntaAtual = 0;

    localStorage.removeItem("perguntaAtual");

    painelTempo.hidden = true;
    telaGameOver.hidden = true;

    cronometroTexto.textContent = "02:00";
    barraTempo.style.width = "100%";

    mostrarPergunta();

    // A música e o tempo só voltam a iniciar
    // quando o jogador selecionar uma alternativa.
});


// =============================================
// FASE CONCLUÍDA
// =============================================

function finalizarFase() {

    if (faseConcluida || gameOver) {
        return;
    }

    faseConcluida = true;

    pararCronometro();
    pararMusica();

    if (transicaoTimeout !== null) {
        clearTimeout(transicaoTimeout);
        transicaoTimeout = null;
    }

    // Libera a próxima fase no mapa.
    localStorage.setItem("faseAtual", 1);

    // Limpa o progresso da pergunta desta fase.
    localStorage.removeItem("perguntaAtual");

    // Volta para o mapa.
    window.location.href = "../bosses/forcaB.html";
}


// =============================================
// INICIALIZAÇÃO
// =============================================

mostrarPergunta();
