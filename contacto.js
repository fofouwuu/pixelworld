"use strict";

// Formulario y campos.
const formularioContacto = document.getElementById(
    "formulario-contacto"
);

const nombreContacto = document.getElementById(
    "nombre-contacto"
);

const correoContacto = document.getElementById(
    "correo-contacto"
);

const asuntoContacto = document.getElementById(
    "asunto-contacto"
);

const mensajeContacto = document.getElementById(
    "mensaje-contacto"
);

const contadorMensaje = document.getElementById(
    "contador-mensaje"
);

const mensajeRegistrado = document.getElementById(
    "mensaje-contacto-registrado"
);

const botonLimpiarContacto = document.getElementById(
    "boton-limpiar-contacto"
);

// Mensajes de error.
const errorNombreContacto = document.getElementById(
    "error-nombre-contacto"
);

const errorCorreoContacto = document.getElementById(
    "error-correo-contacto"
);

const errorAsuntoContacto = document.getElementById(
    "error-asunto-contacto"
);

const errorMensajeContacto = document.getElementById(
    "error-mensaje-contacto"
);

/**
 * Limpia todos los mensajes de validación.
 */
function limpiarErroresContacto() {
    errorNombreContacto.textContent = "";
    errorCorreoContacto.textContent = "";
    errorAsuntoContacto.textContent = "";
    errorMensajeContacto.textContent = "";

    mensajeRegistrado.hidden = true;
}

/**
 * Valida un correo electrónico.
 *
 * @param {string} correo
 * @returns {boolean}
 */
function correoValido(correo) {
    const expresionCorreo =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return expresionCorreo.test(correo);
}

/**
 * Valida el formulario de contacto.
 *
 * @returns {boolean}
 */
function validarContacto() {
    limpiarErroresContacto();

    const nombre = nombreContacto.value.trim();
    const correo = correoContacto.value.trim();
    const asunto = asuntoContacto.value.trim();
    const mensaje = mensajeContacto.value.trim();

    let valido = true;

    if (nombre === "") {
        errorNombreContacto.textContent =
            "El nombre es obligatorio.";

        valido = false;
    }

    if (correo === "") {
        errorCorreoContacto.textContent =
            "El correo electrónico es obligatorio.";

        valido = false;
    } else if (!correoValido(correo)) {
        errorCorreoContacto.textContent =
            "Ingresa un correo electrónico válido.";

        valido = false;
    }

    if (asunto === "") {
        errorAsuntoContacto.textContent =
            "El asunto es obligatorio.";

        valido = false;
    }

    if (mensaje === "") {
        errorMensajeContacto.textContent =
            "El mensaje es obligatorio.";

        valido = false;
    } else if (mensaje.length < 20) {
        errorMensajeContacto.textContent =
            "El mensaje debe contener al menos 20 caracteres.";

        valido = false;
    }

    return valido;
}

/**
 * Actualiza el contador de caracteres.
 */
function actualizarContador() {
    const cantidadCaracteres =
        mensajeContacto.value.length;

    contadorMensaje.textContent =
        `${cantidadCaracteres} caracteres`;
}

/**
 * Procesa el envío del formulario.
 *
 * @param {SubmitEvent} evento
 */
function enviarConsulta(evento) {
    evento.preventDefault();

    if (!validarContacto()) {
        return;
    }

    mensajeRegistrado.hidden = false;
    mensajeRegistrado.textContent =
        "La consulta fue registrada correctamente.";

    formularioContacto.reset();
    actualizarContador();

    mensajeRegistrado.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

/**
 * Restablece el formulario.
 */
function limpiarFormularioContacto() {
    limpiarErroresContacto();
    actualizarContador();
}

// Eventos.
mensajeContacto.addEventListener(
    "input",
    actualizarContador
);

formularioContacto.addEventListener(
    "submit",
    enviarConsulta
);

botonLimpiarContacto.addEventListener(
    "click",
    () => {
        setTimeout(
            limpiarFormularioContacto,
            0
        );
    }
);

// Estado inicial.
actualizarContador();