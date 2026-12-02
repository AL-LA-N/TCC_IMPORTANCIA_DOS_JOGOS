let modoJogo = null;

let escolhaJogador1 = null;
let escolhaJogador2 = null;

let pontosJogador1 = 0;
let pontosJogador2 = 0;
let empates = 0;

let rodadaEmAndamento = false;


// ==============================
// ELEMENTOS
// ==============================

const menu = document.getElementById("menu");
const jogo = document.getElementById("jogo");

const modoMultiplayer = document.getElementById("modoMultiplayer");
const modoRobo = document.getElementById("modoRobo");

const botoes = document.querySelectorAll(".escolha");

const mensagem = document.getElementById("mensagem");


// ==============================
// MODO 2 JOGADORES
// ==============================

modoMultiplayer.addEventListener("click", function () {

    modoJogo = "multiplayer";

    iniciarJogo();

});


// ==============================
// MODO CONTRA O ROBÔ
// ==============================

modoRobo.addEventListener("click", function () {

    modoJogo = "robo";

    iniciarJogo();

});


// ==============================
// INICIAR JOGO
// ==============================

function iniciarJogo() {

    menu.style.display = "none";
    jogo.style.display = "block";

    escolhaJogador1 = null;
    escolhaJogador2 = null;

    pontosJogador1 = 0;
    pontosJogador2 = 0;
    empates = 0;

    rodadaEmAndamento = false;

    atualizarPlacar();

    document.getElementById("escolhaJogador1").textContent = "---";
    document.getElementById("escolhaJogador2").textContent = "---";

    mensagem.textContent = "Faça sua escolha!";


    if (modoJogo === "robo") {

        document.getElementById("subtituloJogo").textContent =
            "Você contra o Robô 🤖";

        document.getElementById("nomeJogador2").textContent =
            "🤖 Robô";

        document.getElementById("nomePlacar2").textContent =
            "Robô";

    } else {

        document.getElementById("subtituloJogo").textContent =
            "2 Jogadores";

        document.getElementById("nomeJogador2").textContent =
            "👤 Jogador 2";

        document.getElementById("nomePlacar2").textContent =
            "Jogador 2";
    }

}


// ==============================
// BOTÕES DAS ESCOLHAS
// ==============================

botoes.forEach(function (botao) {

    botao.addEventListener("click", function () {

        // Não deixa clicar enquanto a rodada está sendo resolvida
        if (rodadaEmAndamento) {
            return;
        }

        const jogador = botao.dataset.jogador;
        const escolha = botao.dataset.escolha;


        // ==============================
        // JOGADOR 1
        // ==============================

        if (
            jogador === "1" &&
            escolhaJogador1 === null
        ) {

            escolhaJogador1 = escolha;

            document.getElementById("escolhaJogador1").textContent =
                mostrarEscolha(escolha);


            // Contra o robô
            if (modoJogo === "robo") {

                rodadaEmAndamento = true;

                document.getElementById("escolhaJogador2").textContent =
                    "🤖 Pensando...";

                escolherRobo();

                return;
            }

        }


        // ==============================
        // JOGADOR 2
        // ==============================

        if (
            jogador === "2" &&
            modoJogo === "multiplayer" &&
            escolhaJogador2 === null
        ) {

            escolhaJogador2 = escolha;

            document.getElementById("escolhaJogador2").textContent =
                mostrarEscolha(escolha);

        }


        // ==============================
        // VERIFICAR 2 JOGADORES
        // ==============================

        if (
            modoJogo === "multiplayer" &&
            escolhaJogador1 !== null &&
            escolhaJogador2 !== null
        ) {

            rodadaEmAndamento = true;

            verificarVencedor();

        }

    });

});


// ==============================
// ROBÔ
// ==============================

function escolherRobo() {

    const escolhas = [
        "pedra",
        "papel",
        "tesoura"
    ];


    const numeroAleatorio =
        Math.floor(Math.random() * escolhas.length);


    escolhaJogador2 =
        escolhas[numeroAleatorio];


    // Pequena espera para parecer que o robô está pensando
    setTimeout(function () {

        verificarVencedor();

    }, 1000);

}


// ==============================
// VERIFICAR VENCEDOR
// ==============================

function verificarVencedor() {

    const escolha1 = escolhaJogador1;
    const escolha2 = escolhaJogador2;


    // Mostrar escolhas

    document.getElementById("escolhaJogador1").textContent =
        mostrarEscolha(escolha1);

    document.getElementById("escolhaJogador2").textContent =
        mostrarEscolha(escolha2);


    // ==============================
    // EMPATE
    // ==============================

    if (escolha1 === escolha2) {

        mensagem.textContent =
            "🤝 Empate!";

        empates++;

    }


    // ==============================
    // JOGADOR 1 GANHA
    // ==============================

    else if (

        (escolha1 === "pedra" && escolha2 === "tesoura") ||

        (escolha1 === "papel" && escolha2 === "pedra") ||

        (escolha1 === "tesoura" && escolha2 === "papel")

    ) {

        mensagem.textContent =
            "🏆 Jogador 1 venceu!";

        pontosJogador1++;

    }


    // ==============================
    // JOGADOR 2 / ROBÔ GANHA
    // ==============================

    else {

        if (modoJogo === "robo") {

            mensagem.textContent =
                "🤖 O Robô venceu!";

        } else {

            mensagem.textContent =
                "🏆 Jogador 2 venceu!";

        }

        pontosJogador2++;

    }


    atualizarPlacar();


    // ==============================
    // PRÓXIMA RODADA
    // ==============================

    setTimeout(function () {

        novaRodada();

    }, 1800);

}


// ==============================
// MOSTRAR ESCOLHA
// ==============================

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


// ==============================
// ATUALIZAR PLACAR
// ==============================

function atualizarPlacar() {

    document.getElementById("placarJogador1").textContent =
        pontosJogador1;

    document.getElementById("placarJogador2").textContent =
        pontosJogador2;

    document.getElementById("empates").textContent =
        empates;

}


// ==============================
// NOVA RODADA
// ==============================

function novaRodada() {

    escolhaJogador1 = null;
    escolhaJogador2 = null;

    rodadaEmAndamento = false;

    document.getElementById("escolhaJogador1").textContent =
        "---";

    document.getElementById("escolhaJogador2").textContent =
        "---";

    mensagem.textContent =
        "Faça sua escolha!";

}


// ==============================
// REINICIAR JOGO
// ==============================

document.getElementById("reiniciar").addEventListener(
    "click",
    function () {

        escolhaJogador1 = null;
        escolhaJogador2 = null;

        pontosJogador1 = 0;
        pontosJogador2 = 0;
        empates = 0;

        rodadaEmAndamento = false;

        document.getElementById("escolhaJogador1").textContent =
            "---";

        document.getElementById("escolhaJogador2").textContent =
            "---";

        mensagem.textContent =
            "Faça sua escolha!";

        atualizarPlacar();

    }
);


// ==============================
// VOLTAR PARA O MENU DO JOGO
// ==============================

document.getElementById("voltarMenu").addEventListener(
    "click",
    function () {

        modoJogo = null;

        escolhaJogador1 = null;
        escolhaJogador2 = null;

        rodadaEmAndamento = false;

        jogo.style.display = "none";

        menu.style.display = "flex";

    }
);


// ==============================
// VOLTAR PARA O SITE PRINCIPAL
// ==============================

document.getElementById("voltarInicio").addEventListener(
    "click",
    function () {

        window.location.href = "../index.html";

    }
);