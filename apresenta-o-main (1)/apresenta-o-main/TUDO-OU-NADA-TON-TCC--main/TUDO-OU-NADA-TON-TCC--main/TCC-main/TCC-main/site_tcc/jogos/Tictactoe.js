// ==============================
// JOGO DA VELHA
// ==============================

// Pegando os elementos da página
const cells = document.querySelectorAll(".game-cell");
const resetButton = document.getElementById("reset-button");
const playerModeButton = document.getElementById("player-mode");
const robotModeButton = document.getElementById("robot-mode");
const statusText = document.getElementById("status");

// ==============================
// VARIÁVEIS
// ==============================

let board = ["", "", "", "", "", "", "", ""];

let currentPlayer = "X";

let gameActive = false;

let gameMode = null;

let robotThinking = false;


// ==============================
// COMBINAÇÕES VENCEDORAS
// ==============================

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


// ==============================
// MODO 2 JOGADORES
// ==============================

playerModeButton.addEventListener("click", function () {

    gameMode = "player";

    playerModeButton.classList.add("active");
    robotModeButton.classList.remove("active");

    iniciarJogo();

});


// ==============================
// MODO ROBÔ
// ==============================

robotModeButton.addEventListener("click", function () {

    gameMode = "robot";

    robotModeButton.classList.add("active");
    playerModeButton.classList.remove("active");

    iniciarJogo();

});


// ==============================
// INICIAR JOGO
// ==============================

function iniciarJogo() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    robotThinking = false;

    // Limpa todas as casas
    cells.forEach(function (cell) {

        cell.textContent = "";

        cell.classList.remove("x");
        cell.classList.remove("o");

        cell.classList.remove("winning-x");
        cell.classList.remove("winning-o");

    });


    if (gameMode === "robot") {

        statusText.textContent =
            "Sua vez! Você é o ❌";

    } else {

        statusText.textContent =
            "Vez do jogador ❌";

    }

}


// ==============================
// CLIQUE NAS CASAS
// ==============================

cells.forEach(function (cell) {

    cell.addEventListener("click", function () {

        const index = Number(cell.dataset.cellIndex);


        // Se o jogo não começou
        if (!gameActive) {
            return;
        }


        // Se o robô está pensando
        if (robotThinking) {
            return;
        }


        // Se a casa já está ocupada
        if (board[index] !== "") {
            return;
        }


        // No modo robô, somente o X pode ser controlado pelo jogador
        if (gameMode === "robot" && currentPlayer !== "X") {
            return;
        }


        // Coloca X ou O
        fazerJogada(index, currentPlayer);


        // Verifica resultado
        if (verificarResultado()) {
            return;
        }


        // Modo robô
        if (gameMode === "robot") {

            currentPlayer = "O";

            statusText.textContent =
                "🤖 Robô está pensando...";

            robotThinking = true;


            // Pequeno atraso para parecer que o robô está pensando
            setTimeout(function () {

                jogadaRobo();

            }, 600);


        } else {

            // Modo 2 jogadores
            trocarJogador();

        }

    });

});


// ==============================
// FAZER JOGADA
// ==============================

function fazerJogada(index, player) {

    board[index] = player;

    cells[index].textContent = player;

    if (player === "X") {

        cells[index].classList.add("x");

    } else {

        cells[index].classList.add("o");

    }

}


// ==============================
// TROCAR JOGADOR
// ==============================

function trocarJogador() {

    if (currentPlayer === "X") {

        currentPlayer = "O";

    } else {

        currentPlayer = "X";

    }


    if (currentPlayer === "X") {

        statusText.textContent =
            "Vez do jogador ❌";

    } else {

        statusText.textContent =
            "Vez do jogador ⭕";

    }

}


// ==============================
// ROBÔ
// ==============================

function jogadaRobo() {

    // Se o jogo terminou
    if (!gameActive) {

        robotThinking = false;

        return;

    }


    const casasLivres = [];


    // Procura todas as casas vazias
    for (let i = 0; i < board.length; i++) {

        if (board[i] === "") {

            casasLivres.push(i);

        }

    }


    // Se não houver casas
    if (casasLivres.length === 0) {

        robotThinking = false;

        return;

    }


    let escolha;


    // ==================================
    // 1. TENTA GANHAR
    // ==================================

    escolha = encontrarJogadaVencedora("O");


    // ==================================
    // 2. TENTA BLOQUEAR O JOGADOR
    // ==================================

    if (escolha === -1) {

        escolha = encontrarJogadaVencedora("X");

    }


    // ==================================
    // 3. PEGA O CENTRO
    // ==================================

    if (escolha === -1 && board[4] === "") {

        escolha = 4;

    }


    // ==================================
    // 4. PEGA UM CANTO
    // ==================================

    if (escolha === -1) {

        const cantos = [0, 2, 6, 8];

        const cantosLivres = cantos.filter(function (index) {

            return board[index] === "";

        });


        if (cantosLivres.length > 0) {

            const numero =
                Math.floor(Math.random() * cantosLivres.length);

            escolha = cantosLivres[numero];

        }

    }


    // ==================================
    // 5. PEGA QUALQUER CASA LIVRE
    // ==================================

    if (escolha === -1) {

        const numero =
            Math.floor(Math.random() * casasLivres.length);

        escolha = casasLivres[numero];

    }


    // ==================================
    // FAZ A JOGADA
    // ==================================

    fazerJogada(escolha, "O");

    robotThinking = false;


    // Verifica se o robô ganhou
    if (verificarResultado()) {

        return;

    }


    // Volta para o jogador
    currentPlayer = "X";

    statusText.textContent =
        "Sua vez! Você é o ❌";

}


// ==============================
// ENCONTRAR JOGADA VENCEDORA
// ==============================

function encontrarJogadaVencedora(player) {

    for (let i = 0; i < winningCombinations.length; i++) {

        const combination =
            winningCombinations[i];

        const a = combination[0];
        const b = combination[1];
        const c = combination[2];


        // Verifica se duas casas são do jogador
        // e a terceira está vazia

        if (
            board[a] === player &&
            board[b] === player &&
            board[c] === ""
        ) {

            return c;

        }


        if (
            board[a] === player &&
            board[c] === player &&
            board[b] === ""
        ) {

            return b;

        }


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


// ==============================
// VERIFICAR RESULTADO
// ==============================

function verificarResultado() {

    let venceu = false;

    let combinacaoVencedora = null;


    // Procura uma combinação vencedora
    for (let i = 0; i < winningCombinations.length; i++) {

        const combination =
            winningCombinations[i];

        const a = combination[0];
        const b = combination[1];
        const c = combination[2];


        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {

            venceu = true;

            combinacaoVencedora = combination;

            break;

        }

    }


    // ==============================
    // VITÓRIA
    // ==============================

    if (venceu) {

        gameActive = false;

        robotThinking = false;


        const vencedor =
            board[combinacaoVencedora[0]];


        if (vencedor === "X") {

            statusText.textContent =
                "🏆 ❌ X venceu!";

        } else {

            if (gameMode === "robot") {

                statusText.textContent =
                    "🤖 O robô venceu!";

            } else {

                statusText.textContent =
                    "🏆 ⭕ O venceu!";

            }

        }


        // Destaca as três casas vencedoras
        combinacaoVencedora.forEach(function (index) {

            if (vencedor === "X") {

                cells[index].classList.add("winning-x");

            } else {

                cells[index].classList.add("winning-o");

            }

        });


        return true;

    }


    // ==============================
    // EMPATE
    // ==============================

    const empate =
        board.every(function (cell) {

            return cell !== "";

        });


    if (empate) {

        gameActive = false;

        robotThinking = false;

        statusText.textContent =
            "🤝 Deu empate!";

        return true;

    }


    return false;

}


// ==============================
// REINICIAR
// ==============================

resetButton.addEventListener("click", function () {

    if (gameMode === null) {

        statusText.textContent =
            "Escolha um modo de jogo primeiro!";

        return;

    }

    iniciarJogo();

});