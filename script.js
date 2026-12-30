
// Seleccionar elementos de html

const nombrePokemon = document.getElementById("nombrePokemon");
const buscarBtn = document.getElementById("buscarBtn");
const aleatorioBtn = document.getElementById("aleatorioBtn");
const resultado = document.getElementById("resultado");
const mensaje = document.getElementById("mensaje");
const modalDetalles = document.getElementById("modalDetalles");
const informacionModal = document.getElementById("informacionModal");
const cerrarModal = document.getElementById("cerrarModal");

// Consultar api
async function buscarPokemon(parametro) {
    mensaje.textContent = "Buscando Pokémon...";
    resultado.innerHTML = "";
    modalDetalles.classList.remove("activo");

    try {
        const respuesta = await fetch(
            `https://pokeapi.co/api/v2/pokemon/${String(parametro).trim().toLowerCase()}`
        );
        if (!respuesta.ok) {
            throw new Error("Pokémon no encontrado. Intenta con otro nombre o ID.");
        }
        const pokemon = await respuesta.json();
        mostrarPokemon(pokemon);
        mensaje.textContent = "";
    } catch (error) {
        mensaje.textContent = error.message;
        resultado.innerHTML = "";

    }

}

// Informacion principal
function mostrarPokemon(pokemon) {

    const tipos = pokemon.types.map(tipo =>
        `<span class="tipo">${tipo.type.name}</span>`
    ).join("");

    const imagen = pokemon.sprites.front_default;

    resultado.innerHTML = `
        <div class="tarjeta">

            <img
                class="imagen-pokemon"
                src="${imagen || ""}"
                alt="${pokemon.name}"
            >

            <p class="numero-pokemon">
                N.º ${String(pokemon.id).padStart(3, "0")}
            </p>

            <h2 class="nombre-pokemon">
                ${pokemon.name}
            </h2>

            <div>
                ${tipos}
            </div>

            <div class="datos-principales">

                <div class="dato">
                    <span>Altura</span>
                    <strong>${pokemon.height / 10} m</strong>
                </div>

                <div class="dato">
                    <span>Peso</span>
                    <strong>${pokemon.weight / 10} kg</strong>
                </div>

                <div class="dato">
                    <span>Experiencia base</span>
                    <strong>${pokemon.base_experience ?? "N/D"}</strong>
                </div>

            </div>

            <button class="boton-detalles" id="detallesBtn">
                Ver más información
            </button>

        </div>
    `;
    document.getElementById("detallesBtn")
        .addEventListener("click", () => mostrarDetalles(pokemon));
}

// Mostrar informacion detallada
function mostrarDetalles(pokemon) {

    const nombresEstadisticas = {
        hp: "PS",
        attack: "Ataque",
        defense: "Defensa",
        "special-attack": "Ataque especial",
        "special-defense": "Defensa especial",
        speed: "Velocidad"
    };

    const estadisticas = pokemon.stats.map(item => {
        const porcentaje = Math.min(item.base_stat, 100);

        return `
            <div class="estadistica">
                <span>${nombresEstadisticas[item.stat.name] || item.stat.name}</span>
                <div class="barra-fondo">
                    <div
                        class="barra"
                        style="width: ${porcentaje}%"
                    ></div>
                </div>

                <strong>${item.base_stat}</strong>

            </div>
        `;

    }).join("");

    const habilidades = pokemon.abilities.map(item => {

        return `
            <span class="etiqueta-modal">
                ${item.ability.name}
            </span>
        `;

    }).join("");

    const movimientos = pokemon.moves
        .slice(0, 5)
        .map(item => {

            return `
                <span class="etiqueta-modal">
                    ${item.move.name}
                </span>
            `;

        }).join("");

    const sprites = [
        pokemon.sprites.front_default,
        pokemon.sprites.back_default
    ].filter(imagen => imagen !== null);

    const imagenes = sprites.map(imagen => {

        return `
            <img src="${imagen}" alt="Imagen de ${pokemon.name}">
        `;

    }).join("");

    informacionModal.innerHTML = `

        <h2 class="titulo-modal">
            Detalle de ${pokemon.name}
        </h2>

        <h3 class="subtitulo-modal">
            Estadísticas base
        </h3>

        ${estadisticas}

        <h3 class="subtitulo-modal">
            Habilidades
        </h3>

        <div class="lista-etiquetas">
            ${habilidades}
        </div>

        <h3 class="subtitulo-modal">
            Movimientos
        </h3>

        <div class="lista-etiquetas">
            ${movimientos}
        </div>

        <h3 class="subtitulo-modal">
            Sprites
        </h3>

        <div class="imagenes-extra">
            ${imagenes}
        </div>

    `;
    modalDetalles.classList.add("activo");
}

// Cerrar el modal
cerrarModal.addEventListener("click", () => {

    modalDetalles.classList.remove("activo");

});

// cerra al hacer click fuera de la ventana

modalDetalles.addEventListener("click", (evento) => {
    if (evento.target === modalDetalles) {

        modalDetalles.classList.remove("activo");

    }

});

// cerrar con la tecla escape 
document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape") {
        modalDetalles.classList.remove("activo");
    }

});

// Buscar el pokemon por nombre
buscarBtn.addEventListener("click", () => {
    const nombre = nombrePokemon.value.trim();
    if (nombre === "") {
        mensaje.textContent = "Escribe el nombre de un Pokémon";
        return;
    }
    buscarPokemon(nombre);
});

// Permite buscar presionando enter
nombrePokemon.addEventListener("keydown", (evento) => {
    if (evento.key === "Enter") {
        buscarBtn.click();
    }
});

// Buscar pokemon aleatorio
aleatorioBtn.addEventListener("click", () => {
    const idAleatorio = Math.floor(Math.random() * 150) + 1;
    nombrePokemon.value = "";
    buscarPokemon(idAleatorio);
});
