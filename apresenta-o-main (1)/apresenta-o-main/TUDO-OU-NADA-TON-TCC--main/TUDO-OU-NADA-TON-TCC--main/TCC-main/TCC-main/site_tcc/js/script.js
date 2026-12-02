// ===============================
// BOTÃO DE MODO ESCURO / CLARO
// ===============================

const btnTema = document.getElementById("btnTema");

if (btnTema) {

    btnTema.addEventListener("click", function () {

        document.body.classList.toggle("claro");

        // Verifica se o modo claro está ativado
        if (document.body.classList.contains("claro")) {

            btnTema.textContent = "";

        } else {

            btnTema.textContent = "";

        }

    });

}


document.getElementById("abrirVideo").addEventListener("click", function() {
    window.open("https://youtu.be/V5CoJu_-Yb8", "_blank");
});