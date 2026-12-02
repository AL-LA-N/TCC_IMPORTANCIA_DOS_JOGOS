
const pontuacao = Number(localStorage.getItem("pontuacao")) || 0;

const fasesConcluidas = 5;

document.getElementById("pontuacao").textContent = pontuacao;

document.getElementById("fases").textContent =
    `${fasesConcluidas} / 5`;

document.getElementById("mensagem").textContent =
    "PARABÉNS! VOCÊ CONCLUIU A CAMPANHA!";

// VOLTAR AO INÍCIO
function voltarInicio() {
    window.location.href = "mapas/mapa.html";
}

// COMPARTILHAR RESULTADO
function compartilharResultado() {

    const texto =
        `🎮 JOGOS EM AÇÃO 🎮\n\n` +
        `Concluí todas as 5 fases da campanha!\n` +
        `Minha pontuação: ${pontuacao} pontos!\n\n` +
        `Será que você consegue superar minha pontuação?`;

    const link = "https://wa.me/?text=" +
        encodeURIComponent(texto);

    window.open(link, "_blank");
}
