
// =================================================
// JOGOS EM AÇÃO — JOGO DA VELHA
// SISTEMA DE 3 RODADAS
// =================================================


// =================================================
// ELEMENTOS HTML
// =================================================

// Tabuleiro
const cells = document.querySelectorAll(".game-cell");

// Status
const statusText = document.getElementById("status");

// Indicadores das rodadas
const roundPoints = [
    document.getElementById("round-1"),
    document.getElementById("round-2"),
    document.getElementById("round-3")
];


// =================================================
// TELAS INICIAL E FINAL
// =================================================

// Tela inicial
const telaInicial = document.getElementById("telaInicial");

const btnIniciar = document.getElementById("btnIniciar");

// Tela de vitória
const stageClear = document.getElementById("stageClear");

// Tela de derrota
const gameOver = document.getElementById("gameOver");

// Botões finais
const avancar = document.getElementById("avancar");

const tentarNovamente = document.getElementById("tentarNovamente");


// =================================================
// PONTUAÇÃO FINAL
// =================================================

const resultadoJogador = document.getElementById("resultadoJogador");

const resultadoRobo = document.getElementById("resultadoRobo");

const resultadoDerrotaJogador =
    document.getElementById("resultadoDerrotaJogador");

const resultadoDerrotaRobo =
    document.getElementById("resultadoDerrotaRobo");


// =================================================
// VARIÁVEIS DO JOGO
// =================================================

let board = [
    "", "", "",
    "", "", "",
    "", "", ""
];

let currentPlayer = "X";

let gameActive = false;

let robotThinking = false;

let jogoIniciado = false;

let rodadaAtual = 1;

let playerScore = 0;

let robotScore = 0;

// Controla o encerramento das rodadas
let temporizadorRodada = null;


// =================================================
// COMBINAÇÕES VENCEDORAS
// =================================================

const winningCombinations = [

    [0, 1, 2],

    [3, 4, 5],

    [6, 7, 8],

    [0, 3, 6],

    [1, 4, 7],

    [2, 5, 8],

    [0, 4, 8],

    [2, 4, 6]

];


// =================================================
// INICIAR JOGO
// =================================================

function iniciarJogo() {

    // Cancela possíveis temporizadores anteriores
    clearTimeout(temporizadorRodada);

    // Esconde as telas
    telaInicial.classList.add("escondido");

    stageClear.style.display = "none";

    gameOver.style.display = "none";

    // Reinicia pontuação
    playerScore = 0;

    robotScore = 0;

    // Reinicia rodadas
    rodadaAtual = 1;

    // Libera o jogo
    jogoIniciado = true;

    gameActive = true;

    robotThinking = false;

    // Limpa indicadores
    roundPoints.forEach(function(ponto) {

        ponto.classList.remove("player-win");

        ponto.classList.remove("robot-win");

    });

    // Começa a primeira rodada
    iniciarRodada();

}


// =================================================
// CLIQUE NAS CASAS
// =================================================

cells.forEach(function(cell) {

    cell.addEventListener("click", function() {

        const index = Number(cell.dataset.cellIndex);


        // Jogo ainda não começou
        if (!jogoIniciado || !gameActive) {

            return;

        }


        // Robô pensando
        if (robotThinking) {

            return;

        }


        // Só jogador pode jogar
        if (currentPlayer !== "X") {

            return;

        }


        // Casa ocupada
        if (board[index] !== "") {

            return;

        }


        // Jogada do jogador
        fazerJogada(index, "X");


        // Verifica resultado
        if (verificarResultado()) {

            return;

        }


        // Passa para o robô
        currentPlayer = "O";

        statusText.textContent = "Robô está pensando...";

        robotThinking = true;


        setTimeout(function() {

            jogadaRobo();

        }, 600);

    });

});


// =================================================
// FAZER JOGADA
// =================================================

function fazerJogada(index, player) {

    board[index] = player;

    cells[index].textContent = player;


    if (player === "X") {

        cells[index].classList.add("x");

    } else {

        cells[index].classList.add("o");

    }

}


// =================================================
// JOGADA DO ROBÔ
// =================================================

function jogadaRobo() {

    // Verifica se o jogo ainda está ativo
    if (!gameActive) {

        robotThinking = false;

        return;

    }


    // Casas disponíveis
    const casasLivres = [];

    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            casasLivres.push(i);

        }

    }


    if (casasLivres.length === 0) {

        robotThinking = false;

        return;

    }


    let escolha = -1;


    // ==========================================
    // TENTA GANHAR
    // ==========================================

    escolha = encontrarJogadaVencedora("O");


    // ==========================================
    // BLOQUEIA O JOGADOR
    // ==========================================

    if (escolha === -1) {

        escolha = encontrarJogadaVencedora("X");

    }


    // ==========================================
    // PRIORIZA O CENTRO
    // ==========================================

    if (escolha === -1 && board[4] === "") {

        escolha = 4;

    }


    // ==========================================
    // PRIORIZA OS CANTOS
    // ==========================================

    if (escolha === -1) {

        const cantos = [0, 2, 6, 8];

        const cantosLivres = cantos.filter(function(index) {

            return board[index] === "";

        });


        if (cantosLivres.length > 0) {

            const numero = Math.floor(
                Math.random() * cantosLivres.length
            );

            escolha = cantosLivres[numero];

        }

    }


    // ==========================================
    // QUALQUER CASA DISPONÍVEL
    // ==========================================

    if (escolha === -1) {

        const numero = Math.floor(
            Math.random() * casasLivres.length
        );

        escolha = casasLivres[numero];

    }


    // ==========================================
    // EXECUTA JOGADA
    // ==========================================

    fazerJogada(escolha, "O");

    robotThinking = false;


    // Verifica resultado
    if (verificarResultado()) {

        return;

    }


    // Volta para o jogador
    currentPlayer = "X";

    statusText.textContent = "Sua vez! Você é o ❌";

}


// =================================================
// ENCONTRAR JOGADA VENCEDORA
// =================================================

function encontrarJogadaVencedora(player) {

    for (let i = 0; i < winningCombinations.length; i++) {

        const combination = winningCombinations[i];

        const a = combination[0];

        const b = combination[1];

        const c = combination[2];


        // A + B
        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === ""
        ) {

            return c;

        }


        // A + C
        if (
            board[a] === player &&
            board[c] === player &&
            board[b] === ""
        ) {

            return b;

        }


        // B + C
        if (
            board[b] === player &&
            board[c] === player &&
            board[a] === ""
        ) {

            return a;

        }

    }

    return -1;

}


// =================================================
// VERIFICAR RESULTADO
// =================================================

function verificarResultado() {

    let combinacaoVencedora = null;


    // ==========================================
    // PROCURA VENCEDOR
    // ==========================================

    for (let i = 0; i < winningCombinations.length; i++) {

        const combination = winningCombinations[i];

        const a = combination[0];

        const b = combination[1];

        const c = combination[2];


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            combinacaoVencedora = combination;

            break;

        }

    }


    // ==========================================
    // EXISTE VENCEDOR
    // ==========================================

    if (combinacaoVencedora !== null) {

        gameActive = false;

        robotThinking = false;


        const vencedor = board[combinacaoVencedora[0]];


        // Destaca casas vencedoras
        combinacaoVencedora.forEach(function(index) {

            if (vencedor === "X") {

                cells[index].classList.add("winning-x");

            } else {

                cells[index].classList.add("winning-o");

            }

        });


        // ======================================
        // VITÓRIA DO JOGADOR
        // ======================================

        if (vencedor === "X") {

            playerScore++;

            statusText.textContent = "Você ganhou a rodada!";

        }


        // ======================================
        // VITÓRIA DO ROBÔ
        // ======================================

        else {

            robotScore++;

            statusText.textContent = "O robô ganhou a rodada!";

        }


        // Marca indicador da rodada
        marcarRodada(vencedor);


        // Aguarda antes de continuar
        temporizadorRodada = setTimeout(function() {

            if (rodadaAtual >= 3) {

                finalizarJogo();

            } else {

                proximaRodada();

            }

        }, 1200);


        return true;

    }


    // ==========================================
    // VERIFICA EMPATE
    // ==========================================

    const empate = board.every(function(cell) {

        return cell !== "";

    });


    if (empate) {

        gameActive = false;

        robotThinking = false;

        statusText.textContent = "Empate!";


        temporizadorRodada = setTimeout(function() {

            if (rodadaAtual >= 3) {

                finalizarJogo();

            } else {

                proximaRodada();

            }

        }, 1200);


        return true;

    }


    return false;

}


// =================================================
// MARCAR RODADA
// =================================================

function marcarRodada(vencedor) {

    const ponto = roundPoints[rodadaAtual - 1];


    if (vencedor === "X") {

        ponto.classList.add("player-win");

    }

    else if (vencedor === "O") {

        ponto.classList.add("robot-win");

    }

}


// =================================================
// PRÓXIMA RODADA
// =================================================

function proximaRodada() {

    if (rodadaAtual >= 3) {

        finalizarJogo();

        return;

    }


    rodadaAtual++;

    iniciarRodada();

}


// =================================================
// INICIAR NOVA RODADA
// =================================================

function iniciarRodada() {

    // Limpa tabuleiro
    board = [
        "", "", "",
        "", "", "",
        "", "", ""
    ];


    // Reinicia jogador
    currentPlayer = "X";

    gameActive = true;

    robotThinking = false;


    // Limpa casas
    cells.forEach(function(cell) {

        cell.textContent = "";

        cell.classList.remove("x");

        cell.classList.remove("o");

        cell.classList.remove("winning-x");

        cell.classList.remove("winning-o");

    });


    // Atualiza status
    statusText.textContent = "Sua vez! Você é o ❌";

}


// =================================================
// FINALIZAR JOGO
// =================================================

function finalizarJogo() {

    gameActive = false;

    robotThinking = false;

    jogoIniciado = false;


    // ==========================================
    // VITÓRIA DO JOGADOR
    // ==========================================

    if (playerScore > robotScore) {

        resultadoJogador.textContent = playerScore;

        resultadoRobo.textContent = robotScore;

        stageClear.style.display = "flex";

        statusText.textContent = "VOCÊ VENCEU!";

    }


    // ==========================================
    // VITÓRIA DO ROBÔ
    // ==========================================

    else if (robotScore > playerScore) {

        resultadoDerrotaJogador.textContent = playerScore;

        resultadoDerrotaRobo.textContent = robotScore;

        gameOver.style.display = "flex";

        statusText.textContent = "O ROBÔ VENCEU!";

    }


    // ==========================================
    // EMPATE FINAL
    // ==========================================

    else {

        resultadoJogador.textContent = playerScore;

        resultadoRobo.textContent = robotScore;

        stageClear.style.display = "flex";

        statusText.textContent = "EMPATE FINAL!";

    }

}


// =================================================
// BOTÃO INICIAR
// =================================================

btnIniciar.addEventListener("click", iniciarJogo);


// =================================================
// BOTÃO AVANÇAR
// =================================================

avancar.addEventListener("click", function() {

    // Jogo da Velha é a fase 2.
    // O valor 2 representa a fase 3 no índice do mapa.

    localStorage.setItem("faseAtual", 2);


    // Retorna ao mapa
    window.location.href = "../mapas/mapa.html";

});


// =================================================
// BOTÃO TENTAR NOVAMENTE
// =================================================

tentarNovamente.addEventListener("click", function() {

    iniciarJogo();

});


// =================================================
// ESTADO INICIAL
// =================================================

// Impede jogadas antes de iniciar
gameActive = false;

jogoIniciado = false;

// Mantém as telas finais fechadas
stageClear.style.display = "none";

gameOver.style.display = "none";

// Limpa o tabuleiro
iniciarRodada();

// Mantém a tela inicial aberta
telaInicial.classList.remove("escondido");
