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


}

//falta editar td

