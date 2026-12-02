
// ==========================================
// PEDRA, PAPEL E TESOURA
// 3 RODADAS
// ROBÔ ESCOLHE PRIMEIRO
// SEM PLACAR NA PARTE INFERIOR
// ==========================================


// ==========================================
// VARIÁVEIS
// ==========================================

let escolhaJogador1 = null;
let escolhaRobo = null;

let pontosJogador1 = 0;
let pontosRobo = 0;
let empates = 0;

let rodadaAtual = 1;
let rodadaEmAndamento = true;
let jogoFinalizado = false;


// ==========================================
// ELEMENTOS
// ==========================================

const botoesJogador =
    document.querySelectorAll(".escolha");

const cartasRobo =
    document.querySelectorAll(".carta-robo");

const mensagem =
    document.getElementById("mensagem");

const instrucaoRobo =
    document.getElementById("instrucaoRobo");

const stageClear =
    document.getElementById("stageClear");

const gameOver =
    document.getElementById("gameOver");

const avancar =
    document.getElementById("avancar");

const tentarNovamente =
    document.getElementById("tentarNovamente");

const escolhaJogadorTexto =
    document.getElementById("escolhaJogador1");

const escolhaRoboTexto =
    document.getElementById("escolhaJogador2");


// ==========================================
// OPÇÕES
// ==========================================

const escolhas = [
    "pedra",
    "papel",
    "tesoura"
];


// ==========================================
// INICIAR JOGO
// ==========================================

iniciarRodada();


// ==========================================
// INICIAR RODADA
// ==========================================

function iniciarRodada() {

    if (jogoFinalizado) {
        return;
    }

    rodadaEmAndamento = true;

    escolhaJogador1 = null;
    escolhaRobo = null;

    mensagem.textContent =
        "🤖 O robô está escolhendo...";

    instrucaoRobo.textContent =
        "O robô está escolhendo...";

    escolhaJogadorTexto.textContent = "---";
    escolhaRoboTexto.textContent = "---";


    // RESETAR CARTAS DO ROBÔ

    cartasRobo.forEach(function (carta) {

        carta.classList.remove(
            "robo-escolhida",
            "revelada"
        );

        carta.querySelector("span").textContent = "?";

    });


    // BLOQUEAR BOTÕES ENQUANTO O ROBÔ ESCOLHE

    botoesJogador.forEach(function (botao) {
        botao.disabled = true;
    });


    // ROBÔ ESCOLHE ALEATORIAMENTE

    const numeroAleatorio =
        Math.floor(Math.random() * escolhas.length);

    escolhaRobo = escolhas[numeroAleatorio];


    // ENCONTRAR CARTA ESCOLHIDA

    const cartaEscolhida =
        document.querySelector(
            `.carta-robo[data-robo="${escolhaRobo}"]`
        );


    // MOSTRAR ESCOLHA DO ROBÔ APÓS 1,2 SEGUNDOS

    setTimeout(function () {

        if (jogoFinalizado) {
            return;
        }

        cartaEscolhida.classList.add("robo-escolhida");

        mensagem.textContent =
            "🤖 O robô escolheu! Agora é sua vez.";

        instrucaoRobo.textContent =
            "Carta escolhida!";


        // LIBERAR ESCOLHA DO JOGADOR

        botoesJogador.forEach(function (botao) {
            botao.disabled = false;
        });

        rodadaEmAndamento = false;

    }, 1200);

}


// ==========================================
// JOGADOR ESCOLHE
// ==========================================

botoesJogador.forEach(function (botao) {

    botao.addEventListener("click", function () {

        if (rodadaEmAndamento || jogoFinalizado) {
            return;
        }

        if (escolhaJogador1 !== null) {
            return;
        }


        // GUARDAR ESCOLHA

        escolhaJogador1 = botao.dataset.escolha;


        // MOSTRAR ESCOLHA DO JOGADOR

        escolhaJogadorTexto.textContent =
            mostrarEscolha(escolhaJogador1);


        // BLOQUEAR TODOS OS BOTÕES

        botoesJogador.forEach(function (outroBotao) {
            outroBotao.disabled = true;
        });


        rodadaEmAndamento = true;

        mensagem.textContent =
            "⚔️ Comparando as escolhas...";


        // REVELAR ESCOLHA DO ROBÔ

        setTimeout(function () {

            if (jogoFinalizado) {
                return;
            }

            revelarRobo();
            verificarVencedor();

        }, 900);

    });

});


// ==========================================
// REVELAR CARTA DO ROBÔ
// ==========================================

function revelarRobo() {

    const carta =
        document.querySelector(
            `.carta-robo[data-robo="${escolhaRobo}"]`
        );

    if (!carta) {
        return;
    }

    carta.classList.add("revelada");

    carta.querySelector("span").textContent =
        mostrarEscolha(escolhaRobo);

    escolhaRoboTexto.textContent =
        mostrarEscolha(escolhaRobo);

}


// ==========================================
// VERIFICAR VENCEDOR
// ==========================================

function verificarVencedor() {

    const jogador = escolhaJogador1;
    const robo = escolhaRobo;


    // EMPATE

    if (jogador === robo) {

        empates++;

        mensagem.textContent = "🤝 Empate!";

        marcarRodada("empate");

    }


    // JOGADOR VENCE

    else if (

        (jogador === "pedra" && robo === "tesoura") ||

        (jogador === "papel" && robo === "pedra") ||

        (jogador === "tesoura" && robo === "papel")

    ) {

        pontosJogador1++;

        mensagem.textContent = "🏆 Você venceu!";

        marcarRodada("X");

    }


    // ROBÔ VENCE

    else {

        pontosRobo++;

        mensagem.textContent = "🤖 O Robô venceu!";

        marcarRodada("O");

    }


    // NÃO ATUALIZAR PLACAR INFERIOR
    // OS PONTOS CONTINUAM SENDO CALCULADOS


    // VERIFICAR SE É A ÚLTIMA RODADA

    if (rodadaAtual >= 3) {

        setTimeout(function () {
            finalizarJogo();
        }, 1800);

        return;
    }


    // INICIAR PRÓXIMA RODADA

    setTimeout(function () {

        if (jogoFinalizado) {
            return;
        }

        rodadaAtual++;

        iniciarRodada();

    }, 2500);

}


// ==========================================
// MARCAR RESULTADO DA RODADA
// ==========================================

function marcarRodada(resultado) {

    const ponto =
        document.getElementById("round-" + rodadaAtual);

    if (!ponto) {
        return;
    }

    ponto.classList.remove(
        "player-win",
        "robot-win",
        "draw"
    );


    if (resultado === "X") {

        ponto.classList.add("player-win");

    } else if (resultado === "O") {

        ponto.classList.add("robot-win");

    } else {

        ponto.classList.add("draw");

    }

}


// ==========================================
// MOSTRAR ESCOLHA
// ==========================================

function mostrarEscolha(escolha) {

    if (escolha === "pedra") {
        return "🪨 Pedra";
    }

    if (escolha === "papel") {
        return "📄 Papel";
    }

    if (escolha === "tesoura") {
        return "✂️ Tesoura";
    }

    return "---";

}


// ==========================================
// FINALIZAR JOGO
// ==========================================

function finalizarJogo() {

    if (jogoFinalizado) {
        return;
    }

    jogoFinalizado = true;
    rodadaEmAndamento = true;


    // BLOQUEAR BOTÕES

    botoesJogador.forEach(function (botao) {
        botao.disabled = true;
    });


    // ESCONDER AS DUAS TELAS ANTES DO RESULTADO

    stageClear.style.display = "none";
    gameOver.style.display = "none";


    // JOGADOR VENCEU

    if (pontosJogador1 > pontosRobo) {

        document.getElementById("resultadoJogador")
            .textContent = pontosJogador1;

        document.getElementById("resultadoEmpates")
            .textContent = empates;

        document.getElementById("resultadoRobo")
            .textContent = pontosRobo;

        stageClear.style.display = "flex";

        mensagem.textContent = "🏆 STAGE CLEAR!";

    }


    // ROBÔ VENCEU

    else if (pontosRobo > pontosJogador1) {

        document.getElementById("resultadoDerrotaJogador")
            .textContent = pontosJogador1;

        document.getElementById("resultadoDerrotaEmpates")
            .textContent = empates;

        document.getElementById("resultadoDerrotaRobo")
            .textContent = pontosRobo;

        gameOver.style.display = "flex";

        mensagem.textContent = "💀 GAME OVER!";

    }


    // EMPATE FINAL

    else {

        document.getElementById("resultadoJogador")
            .textContent = pontosJogador1;

        document.getElementById("resultadoEmpates")
            .textContent = empates;

        document.getElementById("resultadoRobo")
            .textContent = pontosRobo;

        stageClear.style.display = "flex";

        mensagem.textContent = "🤝 EMPATE!";

    }

}


// ==========================================
// BOTÃO AVANÇAR
// ==========================================

avancar.addEventListener("click", function () {

    window.location.href = "../mapas/mapa.html";

});


// ==========================================
// TENTAR NOVAMENTE
// ==========================================

tentarNovamente.addEventListener("click", function () {

    location.reload();

});
