document.addEventListener("DOMContentLoaded", () => {

/* ======================
   Loader básico
====================== */
window.mostrarLoader = (contenedor) => {
    const loader = document.createElement("div");
    loader.id = "loaderTemp";
    loader.textContent = "Cargando...";
    loader.style.color = "blue";
    loader.style.fontWeight = "bold";
    contenedor.appendChild(loader);
};

window.ocultarLoader = () => {
    const loader = document.getElementById("loaderTemp");
    if (loader) loader.remove();
};

/* =============================
   EJERCICIO 1 - Mostrar texto
============================= */
window.mostrarTextoConPromesa = () => {
    const input = document.getElementById("inputTexto");
    const texto = input.value.trim();

    mostrarLoader(document.body);

    new Promise((resolve, reject) => {
        if (texto === "") reject("Debe ingresar un texto");
        else setTimeout(() => resolve(texto), 1500);
    })
    .then(msg => alert("Mensaje recibido: " + msg))
    .catch(err => alert(err))
    .finally(() => {
        ocultarLoader();
        input.value = "";
    });
};

/* =============================
   EJERCICIO 2 - Lista
============================= */
const formLista = document.getElementById("form");
const lista = document.getElementById("lista");

formLista.addEventListener("submit", e => {
    e.preventDefault();

    const texto = document.getElementById("texto").value.trim();

    mostrarLoader(lista);

    new Promise((resolve, reject) => {
        if (texto === "") reject("El texto no puede estar vacío");
        else setTimeout(() => resolve(texto), 1200);
    })
    .then(txt => {
        const li = document.createElement("li");
        li.textContent = txt;
        lista.appendChild(li);
    })
    .catch(err => alert(err))
    .finally(() => {
        ocultarLoader();
        formLista.reset();
    });
});

/* =============================
   EJERCICIO 3 - SUMA
============================= */
const form2 = document.getElementById("form2");

form2.addEventListener("submit", e => {
    e.preventDefault();

    mostrarLoader(form2);

    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);
    const resultado = document.getElementById("resultado");

    new Promise((resolve, reject) => {
        if (isNaN(num1) || isNaN(num2)) reject("Debe ingresar números válidos");
        else setTimeout(() => resolve(num1 + num2), 1000);
    })
    .then(suma => resultado.textContent = "Resultado: " + suma)
    .catch(err => alert(err))
    .finally(() => {
        ocultarLoader();
        form2.reset();
    });
});

/* =============================
   EJERCICIO EXTRA - RESTA
============================= */
const formResta = document.getElementById("formResta");
const resultadoResta = document.getElementById("resultadoResta");

formResta.addEventListener("submit", e => {
    e.preventDefault();

    mostrarLoader(formResta);

    const n1 = parseFloat(document.getElementById("numR1").value);
    const n2 = parseFloat(document.getElementById("numR2").value);

    // PROMESA DE RESTA
    new Promise((resolve, reject) => {
        if (isNaN(n1) || isNaN(n2)) reject("Debe ingresar números válidos");
        else setTimeout(() => resolve(n1 - n2), 1500);
    })
    .then(resta => resultadoResta.textContent = "Resultado de la resta: " + resta)
    .catch(err => alert(err))
    .finally(() => {
        ocultarLoader();
        formResta.reset();
    });
});

/* =============================
   VALIDACIONES
============================= */

const formRegistro = document.getElementById("formRegistro");
const nombre = document.getElementById("nombre");
const email = document.getElementById("email");
const password = document.getElementById("password");

const errorNombre = document.getElementById("errorNombre");
const errorEmail = document.getElementById("errorEmail");
const errorPassword = document.getElementById("errorPassword");

const contenedorUsuarios = document.getElementById("usuarios");

const validarNombreP = () => new Promise((resolve, reject) => {
    nombre.value.trim().length < 3
        ? reject("El nombre debe tener mínimo 3 caracteres")
        : resolve();
});

const validarEmailP = () => new Promise((resolve, reject) => {
    const emailRegex = /\S+@\S+\.\S+/;
    !emailRegex.test(email.value.trim())
        ? reject("Ingrese un email válido")
        : resolve();
});

const validarPasswordP = () => new Promise((resolve, reject) => {
    password.value.length < 6
        ? reject("La contraseña debe tener mínimo 6 caracteres")
        : resolve();
});

formRegistro.addEventListener("submit", e => {
    e.preventDefault();

    errorNombre.textContent = "";
    errorEmail.textContent = "";
    errorPassword.textContent = "";

    mostrarLoader(formRegistro);

    Promise.allSettled([
        validarNombreP(),
        validarEmailP(),
        validarPasswordP()
    ])
    .then(results => {
        let valido = true;

        if (results[0].status === "rejected") {
            errorNombre.textContent = results[0].reason;
            valido = false;
        }

        if (results[1].status === "rejected") {
            errorEmail.textContent = results[1].reason;
            valido = false;
        }

        if (results[2].status === "rejected") {
            errorPassword.textContent = results[2].reason;
            valido = false;
        }

        if (!valido) return;

        const usuario = {
            nombre: nombre.value.trim(),
            email: email.value.trim()
        };

        agregarUsuario(usuario);
        formRegistro.reset();
    })
    .finally(() => ocultarLoader());
});

/* =============================
   Agregar usuario
============================= */
const agregarUsuario = usuario => {
    const card = document.createElement("div");
    card.className = "user-card";
    card.innerHTML = `
        <strong>${usuario.nombre}</strong><br>
        ${usuario.email}
    `;
    contenedorUsuarios.appendChild(card);
};

}); // FIN DOMContentLoaded
