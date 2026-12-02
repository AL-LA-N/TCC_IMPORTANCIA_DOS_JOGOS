let valores = [
    "🎲", "🕹️", "⭐", "🏆",
    "🎲", "🕹️", "⭐", "🏆"
];

valores.sort(() => Math.random() - 0.5);

let tabuleiro = document.getElementById("tabuleiro");

let primeira = null;
let segunda = null;
let bloqueado = false;
let jogadas = 0;
let pares = 0;

valores.forEach(function(valor) {

    let carta = document.createElement("div");

    carta.className = "carta";

    carta.innerHTML = "?";

    carta.onclick = function() {

        if (bloqueado) return;
        if (carta.classList.contains("certa")) return;
        if (carta === primeira) return;

        carta.innerHTML = valor;
        carta.classList.add("aberta");

        if (primeira === null) {
            primeira = carta;
        } else {

            segunda = carta;
            jogadas++;

            document.getElementById("contador").innerHTML = jogadas;

            if (primeira.innerHTML === segunda.innerHTML) {

                primeira.classList.add("certa");
                segunda.classList.add("certa");

                pares++;

                primeira = null;
                segunda = null;

                if (pares === 4) {
                    document.getElementById("mensagem").innerHTML =
                        "🎉 PARABÉNS! VOCÊ ACERTOU! +10000 DE AURA 🎉";
                }

            } else {

                bloqueado = true;

                setTimeout(function() {

                    primeira.innerHTML = "?";
                    segunda.innerHTML = "?";

                    primeira.classList.remove("aberta");
                    segunda.classList.remove("aberta");

                    primeira = null;
                    segunda = null;

                    bloqueado = false;

                }, 800);
            }
        }
    };

    tabuleiro.appendChild(carta);
});

document.getElementById("voltar").onclick = function() {
    location.reload();
};