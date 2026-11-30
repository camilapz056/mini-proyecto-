const nombre = document.querySelector("#nombre");
const correo = document.querySelector("#correo");
const password = document.querySelector("#password");
const form = document.querySelector("#formRegistro");


function validarNombre() {
    if (nombre.value.trim().length < 3) {
        document.querySelector("#errorNombre"). textContent = 
            "   El nombre debe tener minimo 3 caracteres";
            return false;
    }

    document.querySelector("#errorNombre").textContent = "";
    return true;
}

function validarCorreo() {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.value.trim())) {
        document.querySelector("#errorCorreo").textContent =
            "Correo no valido";
            return false;
    }

    document.querySelector("#errorCorreo").textContent = "";
    return true;
}

function validarPassword() {
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*[^a-zA-Z0-9]).{8,}$/.test(password.value)) {
        document.querySelector("#errorPassword").textContent =
        "Min. 8 caracteres, mayuscula, minuscula, numero y especial";
        return false;
    }

    document.querySelector("#errorPassword").textContent = "";
    return true;
}


nombre.addEventListener("input", validarNombre);
correo.addEventListener("input", validarCorreo);
password.addEventListener("input", validarPassword);

form.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!validarNombre() || !validarCorreo() || !validarPassword()) {
        return;
    }

    let usuarios = JSON.parse(localStorage.getItem('usuarios')) || [];

    if (usuarios.find(usuario => usuario.correo.toLowerCase() === correo.value.trim().toLowerCase())) {
        alert("Este correo ya esta registrado");
        return;
    }

    const nuevoUsuario = {
        nombre: nombre.value.trim(),
        correo: correo.value.trim(),
        password: password.value
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem("usuarios", JSON.stringify(usuarios));
    localStorage.setItem("usuarioActivo", JSON.stringify(nuevoUsuario));

    alert("Registro exitoso");

    form.reset();

    window.location.href = "inicio.html";
});