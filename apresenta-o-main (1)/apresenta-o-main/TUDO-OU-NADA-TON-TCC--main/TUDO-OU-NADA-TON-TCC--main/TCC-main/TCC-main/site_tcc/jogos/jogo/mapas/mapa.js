
// ========================================
// JOGOS EM AÇÃO — MAPA MANUAL
// ========================================

const mapa = document.querySelector(".mapa");
const personagem = document.getElementById("personagem");
const fases = Array.from(document.querySelectorAll(".fase"));
const faseAtualTexto = document.getElementById("fase-atual");

const paginas = [
    "../fases/ONE.html",
    "../fases/TWO.html",
    "../fases/THREE.html",
    "../fases/FOUR.html",
    "../fases/FIVE.html"
];

// Fase registrada
let faseAtual = Number.parseInt(
    localStorage.getItem("faseAtual") ?? "0",
    10
);

if (!Number.isFinite(faseAtual)) {
    faseAtual = 0;
}

faseAtual = Math.max(0, Math.min(faseAtual, 5));

// ========================================
// ATUALIZAR VISUAL DAS FASES
// ========================================

function atualizarFases() {

    fases.forEach((fase, indice) => {

        fase.classList.remove(
            "atual",
            "bloqueada",
            "concluida"
        );

        if (indice < faseAtual) {
            fase.classList.add("concluida");

        } else if (indice === faseAtual && faseAtual < 5) {
            fase.classList.add("atual");
        }

        // Nenhuma fase fica bloqueada.
    });

}

// ========================================
// POSICIONAR PERSONAGEM
// ========================================

function posicionarPersonagem() {

    if (!mapa || !personagem || fases.length === 0) {
        return;
    }

    const fase = fases[Math.min(faseAtual, 4)];

    const mapaRect = mapa.getBoundingClientRect();
    const faseRect = fase.getBoundingClientRect();

    const x = faseRect.left - mapaRect.left
        + faseRect.width / 2;

    const y = faseRect.top - mapaRect.top
        + faseRect.height / 2;

    personagem.style.left = `${x}px`;
    personagem.style.top = `${y}px`;
}

// ========================================
// SELECIONAR FASE
// ========================================

function selecionarFase(indice) {

    if (!paginas[indice]) {
        return;
    }

    // Atualiza a fase selecionada visualmente
    faseAtualTexto.textContent =
        `Entrando na Fase ${indice + 1}...`;

    // Redireciona somente quando o jogador clicar
    window.location.href = paginas[indice];
}

// ========================================
// CLIQUES NAS FASES
// ========================================

fases.forEach((fase, indice) => {

    fase.classList.remove("bloqueada");

    fase.style.cursor = "pointer";

    fase.addEventListener("click", () => {
        selecionarFase(indice);
    });

});

// ========================================
// INICIAR MAPA
// ========================================

function iniciarMapa() {

    atualizarFases();

    if (faseAtual >= 5) {
        faseAtualTexto.textContent = "Campanha concluída!";
    } else {
        faseAtualTexto.textContent =
            `Fase atual: ${faseAtual + 1}`;
    }

    posicionarPersonagem();

}

// ========================================
// CARREGAR MAPA
// ========================================

window.addEventListener("load", iniciarMapa);

window.addEventListener("resize", posicionarPersonagem);
