const botaoStart = document.getElementById("start");

botaoStart.addEventListener("click", () => {

    // Autoriza a música a iniciar no mapa
    localStorage.setItem("iniciarMusica", "true");

    // Vai para o mapa
    window.location.href = "mapa.html";

});

botaoStart.addEventListener("click", () => {

    window.location.href = "mapas/mapa.html";

});