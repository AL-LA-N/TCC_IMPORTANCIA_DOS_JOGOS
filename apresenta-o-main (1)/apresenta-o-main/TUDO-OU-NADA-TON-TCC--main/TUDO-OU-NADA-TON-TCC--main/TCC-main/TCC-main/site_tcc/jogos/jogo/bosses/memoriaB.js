
// ==========================================
// JOGO DA MEMÓRIA
// ==========================================

// Valores das cartas
let valores = [
    "🎲",
    "🕹️",
    "⭐",
    "🏆",

    "🎲",
    "🕹️",
    "⭐",
    "🏆"
];


// Embaralhar cartas
valores.sort(() => Math.random() - 0.5);


// ==========================================
// ELEMENTOS
// ==========================================

let tabuleiro = document.getElementById("tabuleiro");

let primeira = null;
let segunda = null;

let bloqueado = false;

let jogadas = 0;
let tentativas = 0;
let pares = 0;

let pontuacao = 10000;


// ==========================================
// LIMITE DE TENTATIVAS ERRADAS
// ==========================================

const MAX_TENTATIVAS = 5;


// ==========================================
// ATUALIZAR PONTUAÇÃO
// ==========================================

function atualizarPontuacao() {

    document.getElementById("pontuacao").innerHTML = pontuacao;

}


// ==========================================
// ATUALIZAR TENTATIVAS
// ==========================================

function atualizarTentativas() {

    document.getElementById("tentativas").innerHTML = tentativas;

}


// ==========================================
// CRIAR CARTAS
// ==========================================

valores.forEach(function(valor) {

    let carta = document.createElement("div");

    carta.className = "carta";

    carta.innerHTML = "?";


    carta.onclick = function() {

        // Não deixa clicar durante o bloqueio
        if (bloqueado) return;


        // Não deixa clicar em carta já acertada
        if (carta.classList.contains("certa")) return;


        // Não deixa clicar duas vezes na mesma carta
        if (carta === primeira) return;


        // Abre carta
        carta.innerHTML = valor;

        carta.classList.add("aberta");


        // ======================================
        // PRIMEIRA CARTA
        // ======================================

        if (primeira === null) {

            primeira = carta;

            return;

        }


        // ======================================
        // SEGUNDA CARTA
        // ======================================

        segunda = carta;

        jogadas++;

        document.getElementById("contador").innerHTML = jogadas;


        // ======================================
        // ACERTOU
        // ======================================

        if (primeira.innerHTML === segunda.innerHTML) {

            primeira.classList.add("certa");

            segunda.classList.add("certa");

            pares++;


            primeira = null;
            segunda = null;


            document.getElementById("mensagem").innerHTML =
                "✅ Par encontrado!";


            // ==================================
            // VERIFICAR VITÓRIA
            // ==================================

            if (pares === 4) {

                vencer();

            }

        }


        // ======================================
        // ERROU
        // ======================================

        else {

            tentativas++;

            atualizarTentativas();


            // Perde pontos
            pontuacao -= 1000;


            if (pontuacao < 0) {

                pontuacao = 0;

            }


            atualizarPontuacao();


            document.getElementById("mensagem").innerHTML =
                "❌ As cartas não combinam!";


            bloqueado = true;


            setTimeout(function() {

                primeira.innerHTML = "?";
                segunda.innerHTML = "?";


                primeira.classList.remove("aberta");
                segunda.classList.remove("aberta");


                primeira = null;
                segunda = null;


                bloqueado = false;


                // ==================================
                // VERIFICAR DERROTA
                // ==================================

                if (tentativas >= MAX_TENTATIVAS) {

                    perder();

                }

            }, 800);

        }

    };


    tabuleiro.appendChild(carta);

});


// ==========================================
// VITÓRIA
// ==========================================

function vencer() {

    bloqueado = true;


    document.getElementById("mensagem").innerHTML =
        "🎉 Você encontrou todos os pares!";


    document.getElementById("resultadoTentativas").innerHTML =
        tentativas;


    document.getElementById("resultadoPontuacao").innerHTML =
        pontuacao;


    document.getElementById("telaVitoria").style.display =
        "flex";

}


// ==========================================
// DERROTA
// ==========================================

function perder() {

    bloqueado = true;


    document.getElementById("derrotaTentativas").innerHTML =
        tentativas;


    document.getElementById("derrotaPontuacao").innerHTML =
        pontuacao;


    document.getElementById("telaDerrota").style.display =
        "flex";

}


// ==========================================
// BOTÃO AVANÇAR
// ==========================================

document.getElementById("avancar").onclick = function() {

    // Libera a Fase 4
    localStorage.setItem(
        "faseAtual",
        4
    );


    // Volta para o mapa
    window.location.href =
        "../mapas/mapa.html";

};


// ==========================================
// BOTÃO TENTAR NOVAMENTE
// ==========================================

document.getElementById("reiniciar").onclick = function() {

    location.reload();

};


// ==========================================
// BOTÃO VOLTAR
// ==========================================

document.getElementById("voltar").onclick = function() {

    window.location.href =
        "../mapas/mapa.html";

};


// ==========================================
// INICIAR VALORES NA TELA
// ==========================================

atualizarPontuacao();

atualizarTentativas();

