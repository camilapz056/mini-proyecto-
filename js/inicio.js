const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");
const formMascotas = document.querySelector("#formMascota");
const resultado = document.querySelector("#registros");

const usuario = JSON.parse(
    localStorage.getItem("usuarioActivo")
);

if (!usuario) {
    window.location.href = "index.html";
} else {
    bienvenida.textContent = usuario.nombre;
}

cerrarSesion.addEventListener("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "index.html"
});


formMascotas.addEventListener("submit", function (event) {
    event.preventDefault();

    const datos = new FormData(formMascotas);
    const mascota = {};

    for (const [campo, valor] of datos.entries()) {
        if (Object.prototype.hasOwnProperty.call(mascota, campo)) {
            if (!Array.isArray(mascota[campo])) {
                mascota[campo] = [mascota[campo]];
            }
            mascota[campo].push(valor);
        } else {
            mascota[campo] = valor;
        }
    }

    let mascotas = JSON.parse(localStorage.getItem("mascotas")) || [];

    const mascotaAnterior = localStorage.getItem("mascota");
    if (mascotas.length === 0 && mascotaAnterior) {
        mascotas = [JSON.parse(mascotaAnterior)];
        localStorage.removeItem("mascota");
    }

    mascotas.push(mascota);
    localStorage.setItem("mascotas", JSON.stringify(mascotas));
    mostrarMascotas(mascotas);
});

function mostrarMascotas(mascotas) {
    resultado.replaceChildren();

    if (mascotas.length === 0) {
        resultado.textContent = "No hay mascotas registradas.";
        return;
    }

    mascotas.forEach(function (mascota, indice) {
        const tarjeta = document.createElement("article");
        const titulo = document.createElement("h3");

        titulo.textContent = "Mascota " + (indice + 1);
        tarjeta.appendChild(titulo);

        for (const campo in mascota) {
            const dato = document.createElement("p");
            dato.textContent =
                campo + ": " +
                (Array.isArray(mascota[campo])
                    ? mascota[campo].join(", ")
                    : mascota[campo]);
            tarjeta.appendChild(dato);
        }

        resultado.appendChild(tarjeta);
    });
}

let mascotasGuardadas = JSON.parse(localStorage.getItem("mascotas")) || [];
const mascotaGuardada = localStorage.getItem("mascota");

if (mascotasGuardadas.length === 0 && mascotaGuardada) {
    mascotasGuardadas = [JSON.parse(mascotaGuardada)];
    localStorage.setItem("mascotas", JSON.stringify(mascotasGuardadas));
    localStorage.removeItem("mascota");
}

mostrarMascotas(mascotasGuardadas);