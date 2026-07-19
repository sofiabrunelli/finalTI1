function obtenerFavoritos() {
    return JSON.parse(localStorage.getItem("favoritos")) || [];

}


function guardarFavoritos(favoritos) {
    localStorage.setItem("favoritos", JSON.stringify(favoritos));


}

function esFavorito(titulo) {
    const favoritos = obtenerFavoritos();
    return favoritos.includes(titulo);


}

function alternarFavorito(titulo) {
    let favoritos = obtenerFavoritos();

    if (favoritos.includes(titulo)) {
        favoritos = favoritos.filter(f => f !== titulo);
    } else {
        favoritos.push(titulo);
    }

    guardarFavoritos(favoritos);

}

function renderizarFavoritos() {
    const contenedor = document.getElementById("favoritos-container");

    if (!contenedor) return;

    contenedor.innerHTML = "";

    const favoritos = obtenerFavoritos();

    const noticias = JSON.parse(localStorage.getItem("noticias")) || [];

    const noticiasFavoritas = noticias.filter(function(noticia) {
        return favoritos.includes(noticia.titulo);
    });

    if (noticiasFavoritas.length === 0) {
        contenedor.innerHTML = "<p>Marca el ♡ en tus noticias favs para verlas aca!</p>";
        return;
    }

    noticiasFavoritas.forEach(function(noticia) {

        contenedor.innerHTML += `
            <article class="noticia">
                <img src="${noticia.imagen}" alt="${noticia.titulo}">
                <h3>${noticia.titulo}</h3>
                <p>${noticia.descripcion}</p>
            </article>
        `;
    });
}


function iniciarBotonesFavoritos() {
    const botones = document.querySelectorAll(".btn-favorito");

    botones.forEach(function(boton) {

        boton.addEventListener("click", function() {

            const titulo = boton.dataset.titulo;

            alternarFavorito(titulo);

            boton.textContent = esFavorito(titulo) ? "❤︎" : "♡";

            renderizarFavoritos();

        });

    });
}