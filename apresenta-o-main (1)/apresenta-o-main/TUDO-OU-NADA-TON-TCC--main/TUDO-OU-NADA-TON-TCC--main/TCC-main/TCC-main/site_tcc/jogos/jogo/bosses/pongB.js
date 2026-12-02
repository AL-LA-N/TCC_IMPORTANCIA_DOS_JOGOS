
/* ==========================================
   JOGOS EM AÇÃO — PONG ASCII
========================================== */

let board;
let context;

const boardWidth = 800;
const boardHeight = 500;

// ==========================================
// RAQUETES
// ==========================================

const paddleWidth = 10;
const paddleHeight = 100;

// JOGADOR

const player1 = {
    x: 20,
    y: boardHeight / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 8
};

// ROBÔ

const robot = {
    x: boardWidth - 30,
    y: boardHeight / 2 - paddleHeight / 2,
    width: paddleWidth,
    height: paddleHeight,
    speed: 4
};

// ==========================================
// BOLA
// ==========================================

const ball = {
    x: boardWidth / 2,
    y: boardHeight / 2,
    radius: 8,
    speedX: 5,
    speedY: 4
};

// ==========================================
// PONTUAÇÃO
// ==========================================

let pontosJogador = 0;
let pontosRobo = 0;

const pontosParaGanhar = 5;

// ==========================================
// TEMPO
// ==========================================

const tempoMaximo = 60;

let tempoRestante = tempoMaximo;
let tempoInicial;
let jogoComecou = false;

// ==========================================
// CONTROLE
// ==========================================

let gameOver = false;
let vencedor = "";

const keys = {};

// ==========================================
// ELEMENTOS DAS TELAS
// ==========================================

let telaVitoria;
let telaDerrota;
let telaTempo;

// ==========================================
// INICIAR JOGO
// ==========================================

window.onload = function () {

    // CAMPO

    board = document.getElementById("board");

    if (!board) {
        console.error("ERRO: canvas #board não encontrado.");
        return;
    }

    board.width = boardWidth;
    board.height = boardHeight;

    context = board.getContext("2d");

    // TELAS FINAIS

    telaVitoria = document.getElementById("telaVitoria");
    telaDerrota = document.getElementById("telaDerrota");
    telaTempo = document.getElementById("telaTempo");

    // BOTÕES

    const reiniciarJogo =
        document.getElementById("reiniciarJogo");

    const voltarVitoria =
        document.getElementById("voltarVitoria");

    const voltarDerrota =
        document.getElementById("voltarDerrota");

    const voltarTempo =
        document.getElementById("voltarTempo");

    const avancar =
        document.getElementById("avancar");

    // REINICIAR

    if (reiniciarJogo) {
        reiniciarJogo.addEventListener("click", function () {
            window.location.reload();
        });
    }

    // VOLTAR

    if (voltarVitoria) {
        voltarVitoria.addEventListener("click", voltarPagina);
    }

    if (voltarDerrota) {
        voltarDerrota.addEventListener("click", voltarPagina);
    }

    if (voltarTempo) {
        voltarTempo.addEventListener("click", voltarPagina);
    }

    // AVANÇAR

    if (avancar) {
        avancar.addEventListener("click", function () {
            window.location.href = "jogos.html";
        });
    }

    // ==========================================
    // TECLADO
    // ==========================================

    document.addEventListener("keydown", function (e) {

        const tecla = e.key.toLowerCase();

        keys[tecla] = true;

        if (
            tecla === "arrowup" ||
            tecla === "arrowdown" ||
            tecla === " "
        ) {
            e.preventDefault();
        }

    });

    document.addEventListener("keyup", function (e) {

        keys[e.key.toLowerCase()] = false;

    });

    // EVITAR MOVIMENTO PRESO AO TROCAR DE JANELA

    window.addEventListener("blur", function () {

        for (const tecla in keys) {
            keys[tecla] = false;
        }

    });

    // ==========================================
    // COMEÇAR PARTIDA
    // ==========================================

    tempoInicial = Date.now();
    jogoComecou = true;

    console.log("SYSTEM:// PONG INICIADO");

    requestAnimationFrame(update);
};

// ==========================================
// LOOP PRINCIPAL
// ==========================================

function update() {

    requestAnimationFrame(update);

    // LIMPAR CAMPO

    context.fillStyle = "#000000";

    context.fillRect(
        0,
        0,
        boardWidth,
        boardHeight
    );

    // VERIFICAR TEMPO

    if (!gameOver && jogoComecou) {

        const tempoPassado = Math.floor(
            (Date.now() - tempoInicial) / 1000
        );

        tempoRestante = Math.max(
            0,
            tempoMaximo - tempoPassado
        );

        if (tempoRestante <= 0) {

            gameOver = true;
            vencedor = "tempo";

            mostrarTelaFinal();
        }
    }

    // JOGO TERMINADO

    if (gameOver) {
        return;
    }

    // ==========================================
    // MOVIMENTO DO JOGADOR
    // ==========================================

    if (keys["w"] || keys["arrowup"]) {
        player1.y -= player1.speed;
    }

    if (keys["s"] || keys["arrowdown"]) {
        player1.y += player1.speed;
    }

    // LIMITES DO JOGADOR

    player1.y = Math.max(
        0,
        Math.min(
            boardHeight - player1.height,
            player1.y
        )
    );

    // ==========================================
    // INTELIGÊNCIA DO ROBÔ
    // ==========================================

    const centroRobo = robot.y + robot.height / 2;

    if (ball.y < centroRobo - 20) {
        robot.y -= robot.speed;
    }

    if (ball.y > centroRobo + 20) {
        robot.y += robot.speed;
    }

    // LIMITES DO ROBÔ

    robot.y = Math.max(
        0,
        Math.min(
            boardHeight - robot.height,
            robot.y
        )
    );

    // ==========================================
    // DESENHAR CAMPO ASCII
    // ==========================================

    desenharCampo();

    // ==========================================
    // DESENHAR RAQUETES
    // ==========================================

    desenharRaquetes();

    // ==========================================
    // MOVIMENTO DA BOLA
    // ==========================================

    ball.x += ball.speedX;
    ball.y += ball.speedY;

    // ==========================================
    // COLISÃO COM TETO E CHÃO
    // ==========================================

    if (
        ball.y - ball.radius <= 0 &&
        ball.speedY < 0
    ) {
        ball.y = ball.radius;
        ball.speedY *= -1;
    }

    if (
        ball.y + ball.radius >= boardHeight &&
        ball.speedY > 0
    ) {
        ball.y = boardHeight - ball.radius;
        ball.speedY *= -1;
    }

    // ==========================================
    // COLISÃO COM JOGADOR
    // ==========================================

    if (
        ball.speedX < 0 &&

        ball.x - ball.radius <=
        player1.x + player1.width &&

        ball.x + ball.radius >=
        player1.x &&

        ball.y + ball.radius >=
        player1.y &&

        ball.y - ball.radius <=
        player1.y + player1.height
    ) {

        ball.x = player1.x + player1.width + ball.radius;

        ball.speedX = Math.abs(ball.speedX);

        // DIREÇÃO DA BOLA DEPENDE DO PONTO DE IMPACTO

        const impacto =
            (ball.y - (player1.y + player1.height / 2)) /
            (player1.height / 2);

        ball.speedY = impacto * 5;

        // AUMENTO GRADUAL DA VELOCIDADE

        ball.speedX = Math.min(ball.speedX + 0.2, 9);
    }

    // ==========================================
    // COLISÃO COM ROBÔ
    // ==========================================

    if (
        ball.speedX > 0 &&

        ball.x + ball.radius >= robot.x &&

        ball.x - ball.radius <=
        robot.x + robot.width &&

        ball.y + ball.radius >= robot.y &&

        ball.y - ball.radius <=
        robot.y + robot.height
    ) {

        ball.x = robot.x - ball.radius;

        ball.speedX = -Math.abs(ball.speedX);

        const impacto =
            (ball.y - (robot.y + robot.height / 2)) /
            (robot.height / 2);

        ball.speedY = impacto * 4.5;
    }

    // ==========================================
    // PONTO DO ROBÔ
    // ==========================================

    if (ball.x < -ball.radius) {

        pontosRobo++;

        verificarVencedor();

        if (!gameOver) {
            resetarBola(1);
        }
    }

    // ==========================================
    // PONTO DO JOGADOR
    // ==========================================

    if (ball.x > boardWidth + ball.radius) {

        pontosJogador++;

        verificarVencedor();

        if (!gameOver) {
            resetarBola(-1);
        }
    }

    // ==========================================
    // DESENHAR BOLA E INTERFACE
    // ==========================================

    desenharBola();

    desenharPlacar();

    desenharCronometro();
}

// ==========================================
// DESENHAR CAMPO
// ==========================================

function desenharCampo() {

    // LINHA CENTRAL

    context.strokeStyle = "#555555";
    context.lineWidth = 2;
    context.setLineDash([8, 8]);

    context.beginPath();

    context.moveTo(
        boardWidth / 2,
        0
    );

    context.lineTo(
        boardWidth / 2,
        boardHeight
    );

    context.stroke();

    context.setLineDash([]);

    // BORDA SUPERIOR E INFERIOR

    context.strokeStyle = "#444444";
    context.lineWidth = 2;

    context.beginPath();

    context.moveTo(0, 2);
    context.lineTo(boardWidth, 2);

    context.moveTo(0, boardHeight - 2);
    context.lineTo(boardWidth, boardHeight - 2);

    context.stroke();
}

// ==========================================
// DESENHAR RAQUETES
// ==========================================

function desenharRaquetes() {

    // JOGADOR

    context.fillStyle = "#00ff66";

    context.fillRect(
        player1.x,
        player1.y,
        player1.width,
        player1.height
    );

    // ROBÔ

    context.fillStyle = "#ff3333";

    context.fillRect(
        robot.x,
        robot.y,
        robot.width,
        robot.height
    );
}

// ==========================================
// DESENHAR BOLA
// ==========================================

function desenharBola() {

    context.fillStyle = "#ffffff";

    context.fillRect(
        Math.round(ball.x - ball.radius),
        Math.round(ball.y - ball.radius),
        ball.radius * 2,
        ball.radius * 2
    );
}

// ==========================================
// PLACAR ASCII
// ==========================================

function desenharPlacar() {

    context.textAlign = "center";

    context.font = "bold 28px 'Courier New'";

    context.fillStyle = "#ffffff";

    context.fillText(
        String(pontosJogador).padStart(2, "0"),
        boardWidth / 2 - 80,
        45
    );

    context.fillText(
        String(pontosRobo).padStart(2, "0"),
        boardWidth / 2 + 80,
        45
    );

    context.font = "bold 13px 'Courier New'";

    context.fillStyle = "#00ff66";

    context.fillText(
        "[VOCE]",
        boardWidth / 2 - 80,
        67
    );

    context.fillStyle = "#ff3333";

    context.fillText(
        "[ROBO]",
        boardWidth / 2 + 80,
        67
    );
}

// ==========================================
// CRONÔMETRO ASCII
// ==========================================

function desenharCronometro() {

    context.textAlign = "center";

    context.font = "bold 18px 'Courier New'";

    context.fillStyle =
        tempoRestante <= 10
            ? "#ff3333"
            : "#ffffff";

    context.fillText(
        "TIME:// " +
        String(tempoRestante).padStart(2, "0"),
        boardWidth / 2,
        100
    );
}

// ==========================================
// REINICIAR BOLA
// ==========================================

function resetarBola(direcao) {

    ball.x = boardWidth / 2;
    ball.y = boardHeight / 2;

    ball.speedX = 5 * direcao;

    ball.speedY = Math.random() > 0.5 ? 4 : -4;

    // REPOSICIONAR RAQUETES

    player1.y = boardHeight / 2 - paddleHeight / 2;

    robot.y = boardHeight / 2 - paddleHeight / 2;
}

// ==========================================
// VERIFICAR VENCEDOR
// ==========================================

function verificarVencedor() {

    if (pontosJogador >= pontosParaGanhar) {

        vencedor = "jogador";
        gameOver = true;

        mostrarTelaFinal();

    } else if (pontosRobo >= pontosParaGanhar) {

        vencedor = "robo";
        gameOver = true;

        mostrarTelaFinal();
    }
}

// ==========================================
// ATUALIZAR TEXTO COM SEGURANÇA
// ==========================================

function atualizarTexto(id, valor) {

    const elemento = document.getElementById(id);

    if (elemento) {
        elemento.textContent = valor;
    }
}

// ==========================================
// MOSTRAR TELA FINAL
// ==========================================

function mostrarTelaFinal() {

    // PARAR JOGO VISUALMENTE

    const areaJogo = document.getElementById("areaJogo");

    if (areaJogo) {
        areaJogo.style.display = "none";
    }

    // ESCONDER TODAS AS TELAS

    if (telaVitoria) telaVitoria.style.display = "none";
    if (telaDerrota) telaDerrota.style.display = "none";
    if (telaTempo) telaTempo.style.display = "none";

    // ==========================================
    // VITÓRIA
    // ==========================================

    if (vencedor === "jogador") {

        atualizarTexto(
            "resultadoPontuacao",
            pontosJogador
        );

        if (telaVitoria) {
            telaVitoria.style.display = "flex";
        }
    }

    // ==========================================
    // DERROTA
    // ==========================================

    else if (vencedor === "robo") {

        atualizarTexto(
            "derrotaPontuacao",
            pontosJogador
        );

        atualizarTexto(
            "derrotaRobo",
            pontosRobo
        );

        if (telaDerrota) {
            telaDerrota.style.display = "flex";
        }
    }

    // ==========================================
    // TEMPO ESGOTADO
    // ==========================================

    else if (vencedor === "tempo") {

        atualizarTexto(
            "tempoPontuacao",
            pontosJogador
        );

        atualizarTexto(
            "tempoRobo",
            pontosRobo
        );

        if (telaTempo) {
            telaTempo.style.display = "flex";
        }
    }

    console.log("SYSTEM:// PARTIDA ENCERRADA");
    console.log("RESULTADO:", vencedor);
    console.log("JOGADOR:", pontosJogador);
    console.log("ROBO:", pontosRobo);
}

// ==========================================
// VOLTAR À PÁGINA ANTERIOR
// ==========================================

function voltarPagina() {

    window.history.back();
}
s