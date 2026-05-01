// 🚀 AGREGAR TAREA
function agregar() {
    let input = document.getElementById("tarea");
    let texto = input.value.trim();
    let mensaje = document.getElementById("mensaje");

    // ⚠️ VALIDACIÓN
    if (texto === "") {
        mensaje.classList.remove("oculto");
        mensaje.classList.add("visible");

        setTimeout(() => {
            mensaje.classList.remove("visible");
            mensaje.classList.add("oculto");
        }, 2000);

        return;
    }

    crearTarea(texto);
    guardarTareas();

    input.value = "";
}

// 🔥 CREAR TAREA
function crearTarea(texto, completada = false) {
    let li = document.createElement("li");

    // 📌 TEXTO
    let span = document.createElement("span");
    span.textContent = texto;

    if (completada) {
        span.classList.add("completada");
    }

    // ✔ COMPLETAR
    span.onclick = function () {
        span.classList.toggle("completada");
        guardarTareas();
    };

    // ✏️ EDITAR
    let btnEditar = document.createElement("button");
    btnEditar.innerHTML = '<i class="fa-solid fa-pen"></i>';

    btnEditar.onclick = function (e) {
        e.stopPropagation();

        btnEditar.onclick = function(e) {
    e.stopPropagation();

    tareaActual = span;

    document.getElementById("inputEditar").value = span.textContent;
    document.getElementById("modalEditar").classList.remove("oculto");
};

        if (nuevoTexto !== null && nuevoTexto.trim() !== "") {
            span.textContent = nuevoTexto;
            guardarTareas();
        }
    };

    // ❌ ELIMINAR
    let btnEliminar = document.createElement("button");
    btnEliminar.innerHTML = '<i class="fa-solid fa-trash"></i>';

    btnEliminar.onclick = function (e) {
        e.stopPropagation();
        li.remove();
        guardarTareas();
    };

    // 📦 CONTENEDOR DE BOTONES
    let contenedorBotones = document.createElement("div");
    contenedorBotones.appendChild(btnEditar);
    contenedorBotones.appendChild(btnEliminar);

    // 🧩 ARMAR TAREA
    li.appendChild(span);
    li.appendChild(contenedorBotones);

    document.getElementById("lista").appendChild(li);
}

// 💾 GUARDAR EN LOCALSTORAGE
function guardarTareas() {
    let tareas = [];

    document.querySelectorAll("#lista li span").forEach(span => {
        tareas.push({
            texto: span.textContent,
            completada: span.classList.contains("completada")
        });
    });

    localStorage.setItem("tareas", JSON.stringify(tareas));
}

// 🔄 CARGAR TAREAS
function cargarTareas() {
    let tareas = JSON.parse(localStorage.getItem("tareas")) || [];

    tareas.forEach(tarea => {
        crearTarea(tarea.texto, tarea.completada);
    });
}


function cerrarModal() {
    document.getElementById("modalEditar").classList.add("oculto");
}

function guardarEdicion() {
    let nuevoTexto = document.getElementById("inputEditar").value.trim();

    if (nuevoTexto !== "") {
        tareaActual.textContent = nuevoTexto;
        guardarTareas();
    }

    cerrarModal();

}
// 🚀 INICIAR APP
cargarTareas();