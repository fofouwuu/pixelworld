"use strict";

const CLAVE_CLIENTES = "clientesPW";

/* =========================================================
   ELEMENTOS DEL DOM
========================================================= */

const formularioClientes = document.getElementById(
    "formulario-clientes"
);

const campoEdicion = document.getElementById(
    "cliente-en-edicion"
);

const campoIdentificacion = document.getElementById(
    "identificacion-cliente"
);

const campoNombre = document.getElementById(
    "nombre-cliente"
);

const campoCorreo = document.getElementById(
    "correo-cliente"
);

const campoTelefono = document.getElementById(
    "telefono-cliente"
);

const campoProvincia = document.getElementById(
    "provincia-cliente"
);

const campoCanton = document.getElementById(
    "canton-cliente"
);

const campoFechaNacimiento = document.getElementById(
    "fecha-nacimiento-cliente"
);

const campoDireccion = document.getElementById(
    "direccion-cliente"
);

const botonRegistrar = document.getElementById(
    "boton-registrar-cliente"
);

const botonLimpiar = document.getElementById(
    "boton-limpiar-cliente"
);

const cuerpoTabla = document.getElementById(
    "cuerpo-tabla-clientes"
);

const cantidadClientes = document.getElementById(
    "cantidad-clientes"
);

const mensajeClientes = document.getElementById(
    "mensaje-clientes"
);

const errores = {
    identificacion: document.getElementById(
        "error-identificacion"
    ),

    nombre: document.getElementById(
        "error-nombre"
    ),

    correo: document.getElementById(
        "error-correo"
    ),

    telefono: document.getElementById(
        "error-telefono"
    ),

    provincia: document.getElementById(
        "error-provincia"
    ),

    canton: document.getElementById(
        "error-canton"
    ),

    fechaNacimiento: document.getElementById(
        "error-fecha-nacimiento"
    ),

    direccion: document.getElementById(
        "error-direccion"
    )
};


/* =========================================================
   FUNCIONES DE APOYO
========================================================= */

/**
 * Convierte una identificación en texto sin espacios.
 *
 * @param {*} identificacion
 * @returns {string}
 */
function normalizarIdentificacion(identificacion) {
    return String(identificacion ?? "").trim();
}

/**
 * Comprueba que los elementos principales existan.
 *
 * @returns {boolean}
 */
function elementosPrincipalesDisponibles() {
    const elementos = [
        formularioClientes,
        campoEdicion,
        campoIdentificacion,
        campoNombre,
        campoCorreo,
        campoTelefono,
        campoProvincia,
        campoCanton,
        campoFechaNacimiento,
        campoDireccion,
        botonRegistrar,
        botonLimpiar,
        cuerpoTabla,
        cantidadClientes,
        mensajeClientes
    ];

    const faltantes = elementos.filter(
        elemento => elemento === null
    );

    if (faltantes.length > 0) {
        console.error(
            "Clientes.js no pudo iniciar porque faltan elementos del HTML."
        );

        console.error(
            "Revisa que los id de clientes.html coincidan con clientes.js."
        );

        return false;
    }

    return true;
}

/**
 * Obtiene los clientes almacenados.
 *
 * @returns {Array<Object>}
 */
function obtenerClientes() {
    const datosGuardados = localStorage.getItem(
        CLAVE_CLIENTES
    );

    if (!datosGuardados) {
        return [];
    }

    try {
        const clientes = JSON.parse(
            datosGuardados
        );

        if (!Array.isArray(clientes)) {
            console.error(
                "Los datos guardados en clientesPW no son un arreglo."
            );

            return [];
        }

        return clientes;
    } catch (error) {
        console.error(
            "Error al leer los clientes:",
            error
        );

        return [];
    }
}

/**
 * Guarda los clientes en localStorage.
 *
 * @param {Array<Object>} clientes
 */
function guardarClientes(clientes) {
    try {
        localStorage.setItem(
            CLAVE_CLIENTES,
            JSON.stringify(clientes)
        );

        console.log(
            "Clientes guardados correctamente:",
            clientes
        );
    } catch (error) {
        console.error(
            "No fue posible guardar los clientes:",
            error
        );
    }
}

/**
 * Limpia los mensajes de error.
 */
function limpiarErrores() {
    Object.values(errores).forEach(
        elemento => {
            if (elemento) {
                elemento.textContent = "";
            }
        }
    );

    if (mensajeClientes) {
        mensajeClientes.hidden = true;
        mensajeClientes.textContent = "";

        mensajeClientes.classList.remove(
            "mensaje-exito",
            "mensaje-error-general"
        );
    }
}

/**
 * Calcula la edad de una persona.
 *
 * @param {string} fechaNacimiento
 * @returns {number}
 */
function calcularEdad(fechaNacimiento) {
    const nacimiento = new Date(
        `${fechaNacimiento}T00:00:00`
    );

    const hoy = new Date();

    let edad =
        hoy.getFullYear() -
        nacimiento.getFullYear();

    const diferenciaMes =
        hoy.getMonth() -
        nacimiento.getMonth();

    if (
        diferenciaMes < 0 ||
        (
            diferenciaMes === 0 &&
            hoy.getDate() <
            nacimiento.getDate()
        )
    ) {
        edad -= 1;
    }

    return edad;
}

/**
 * Muestra un mensaje general.
 *
 * @param {string} texto
 * @param {string} tipo
 */
function mostrarMensaje(texto, tipo) {
    mensajeClientes.hidden = false;
    mensajeClientes.textContent = texto;

    mensajeClientes.classList.remove(
        "mensaje-exito",
        "mensaje-error-general"
    );

    if (tipo === "exito") {
        mensajeClientes.classList.add(
            "mensaje-exito"
        );
    } else {
        mensajeClientes.classList.add(
            "mensaje-error-general"
        );
    }
}


/* =========================================================
   VALIDACIÓN
========================================================= */

/**
 * Valida el formulario.
 *
 * @param {Array<Object>} clientes
 * @returns {boolean}
 */
function validarFormulario(clientes) {
    limpiarErrores();

    let formularioValido = true;

    const identificacion =
        normalizarIdentificacion(
            campoIdentificacion.value
        );

    const nombre =
        campoNombre.value.trim();

    const correo =
        campoCorreo.value.trim();

    const telefono =
        campoTelefono.value.trim();

    const provincia =
        campoProvincia.value;

    const canton =
        campoCanton.value.trim();

    const fechaNacimiento =
        campoFechaNacimiento.value;

    const direccion =
        campoDireccion.value.trim();

    const identificacionOriginal =
        normalizarIdentificacion(
            campoEdicion.value
        );

    if (identificacion === "") {
        errores.identificacion.textContent =
            "La identificación es obligatoria.";

        formularioValido = false;
    } else if (!/^\d+$/.test(identificacion)) {
        errores.identificacion.textContent =
            "La identificación debe contener únicamente números.";

        formularioValido = false;
    } else {
        const clienteDuplicado =
            clientes.find(cliente => {
                const identificacionGuardada =
                    normalizarIdentificacion(
                        cliente.identificacion
                    );

                return (
                    identificacionGuardada ===
                    identificacion &&
                    identificacionGuardada !==
                    identificacionOriginal
                );
            });

        if (clienteDuplicado) {
            errores.identificacion.textContent =
                "Esta identificación ya se encuentra registrada.";

            formularioValido = false;
        }
    }

    if (nombre === "") {
        errores.nombre.textContent =
            "El nombre completo es obligatorio.";

        formularioValido = false;
    }

    if (correo === "") {
        errores.correo.textContent =
            "El correo electrónico es obligatorio.";

        formularioValido = false;
    } else if (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
            correo
        )
    ) {
        errores.correo.textContent =
            "Ingresa un correo electrónico válido.";

        formularioValido = false;
    }

    if (telefono === "") {
        errores.telefono.textContent =
            "El teléfono es obligatorio.";

        formularioValido = false;
    } else if (!/^\d{8}$/.test(telefono)) {
        errores.telefono.textContent =
            "El teléfono debe tener exactamente ocho dígitos.";

        formularioValido = false;
    }

    if (provincia === "") {
        errores.provincia.textContent =
            "Selecciona una provincia.";

        formularioValido = false;
    }

    if (canton === "") {
        errores.canton.textContent =
            "El cantón es obligatorio.";

        formularioValido = false;
    }

    if (fechaNacimiento === "") {
        errores.fechaNacimiento.textContent =
            "La fecha de nacimiento es obligatoria.";

        formularioValido = false;
    } else {
        const edad = calcularEdad(
            fechaNacimiento
        );

        if (edad <= 15) {
            errores.fechaNacimiento.textContent =
                "El cliente debe ser mayor de 15 años.";

            formularioValido = false;
        }
    }

    if (direccion === "") {
        errores.direccion.textContent =
            "La dirección exacta es obligatoria.";

        formularioValido = false;
    }

    return formularioValido;
}


/* =========================================================
   DATOS DEL FORMULARIO
========================================================= */

/**
 * Crea el objeto cliente.
 *
 * @returns {Object}
 */
function obtenerDatosFormulario() {
    return {
        identificacion:
            normalizarIdentificacion(
                campoIdentificacion.value
            ),

        nombre:
            campoNombre.value.trim(),

        correo:
            campoCorreo.value.trim(),

        telefono:
            campoTelefono.value.trim(),

        provincia:
            campoProvincia.value,

        canton:
            campoCanton.value.trim(),

        fechaNacimiento:
            campoFechaNacimiento.value,

        direccion:
            campoDireccion.value.trim()
    };
}

/**
 * Limpia el formulario.
 */
function limpiarFormulario() {
    formularioClientes.reset();

    campoEdicion.value = "";
    campoIdentificacion.disabled = false;

    botonRegistrar.textContent =
        "Registrar cliente";

    limpiarErrores();
}


/* =========================================================
   TABLA DE CLIENTES
========================================================= */

/**
 * Crea un botón para la tabla.
 *
 * @param {string} texto
 * @param {string} clase
 * @param {Function} accion
 * @returns {HTMLButtonElement}
 */
function crearBotonAccion(
    texto,
    clase,
    accion
) {
    const boton =
        document.createElement("button");

    boton.type = "button";
    boton.textContent = texto;

    boton.classList.add(
        "boton",
        clase
    );

    boton.addEventListener(
        "click",
        accion
    );

    return boton;
}

/**
 * Muestra los clientes registrados.
 */
function mostrarClientes() {
    const clientes = obtenerClientes();

    cuerpoTabla.innerHTML = "";

    cantidadClientes.textContent =
        `Clientes registrados: ${clientes.length}`;

    if (clientes.length === 0) {
        const fila =
            document.createElement("tr");

        fila.id = "fila-sin-clientes";

        const celda =
            document.createElement("td");

        celda.colSpan = 6;
        celda.textContent =
            "No hay clientes registrados.";

        fila.appendChild(celda);
        cuerpoTabla.appendChild(fila);

        return;
    }

    clientes.forEach(cliente => {
        const fila =
            document.createElement("tr");

        const identificacion =
            normalizarIdentificacion(
                cliente.identificacion
            );

        const datosCliente = [
            identificacion,
            cliente.nombre,
            cliente.correo,
            cliente.telefono,
            cliente.provincia
        ];

        datosCliente.forEach(dato => {
            const celda =
                document.createElement("td");

            celda.textContent =
                dato ?? "";

            fila.appendChild(celda);
        });

        const celdaAcciones =
            document.createElement("td");

        const botonEditar =
            crearBotonAccion(
                "Editar",
                "boton-editar",
                () => editarCliente(
                    identificacion
                )
            );

        const botonEliminar =
            crearBotonAccion(
                "Eliminar",
                "boton-eliminar",
                () => eliminarCliente(
                    identificacion
                )
            );

        celdaAcciones.append(
            botonEditar,
            botonEliminar
        );

        fila.appendChild(celdaAcciones);
        cuerpoTabla.appendChild(fila);
    });
}


/* =========================================================
   EDITAR Y ELIMINAR
========================================================= */

/**
 * Coloca un cliente en el formulario.
 *
 * @param {string} identificacion
 */
function editarCliente(identificacion) {
    const clientes = obtenerClientes();

    const identificacionBuscada =
        normalizarIdentificacion(
            identificacion
        );

    const cliente = clientes.find(
        elemento => {
            return (
                normalizarIdentificacion(
                    elemento.identificacion
                ) === identificacionBuscada
            );
        }
    );

    if (!cliente) {
        mostrarMensaje(
            "No fue posible encontrar el cliente.",
            "error"
        );

        return;
    }

    campoEdicion.value =
        identificacionBuscada;

    campoIdentificacion.value =
        identificacionBuscada;

    campoIdentificacion.disabled = true;

    campoNombre.value =
        cliente.nombre ?? "";

    campoCorreo.value =
        cliente.correo ?? "";

    campoTelefono.value =
        cliente.telefono ?? "";

    campoProvincia.value =
        cliente.provincia ?? "";

    campoCanton.value =
        cliente.canton ?? "";

    campoFechaNacimiento.value =
        cliente.fechaNacimiento ?? "";

    campoDireccion.value =
        cliente.direccion ?? "";

    botonRegistrar.textContent =
        "Guardar cambios";

    limpiarErrores();

    formularioClientes.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/**
 * Elimina un cliente.
 *
 * @param {string} identificacion
 */
function eliminarCliente(identificacion) {
    const confirmar = window.confirm(
        "¿Deseas eliminar este cliente?"
    );

    if (!confirmar) {
        return;
    }

    const identificacionBuscada =
        normalizarIdentificacion(
            identificacion
        );

    const clientes = obtenerClientes();

    const clientesActualizados =
        clientes.filter(cliente => {
            return (
                normalizarIdentificacion(
                    cliente.identificacion
                ) !== identificacionBuscada
            );
        });

    guardarClientes(
        clientesActualizados
    );

    mostrarClientes();

    if (
        normalizarIdentificacion(
            campoEdicion.value
        ) === identificacionBuscada
    ) {
        limpiarFormulario();
    }

    mostrarMensaje(
        "El cliente fue eliminado correctamente.",
        "exito"
    );
}


/* =========================================================
   REGISTRAR O ACTUALIZAR
========================================================= */

/**
 * Registra o actualiza un cliente.
 *
 * @param {SubmitEvent} evento
 */
function procesarFormulario(evento) {
    evento.preventDefault();

    const clientes = obtenerClientes();

    if (!validarFormulario(clientes)) {
        mostrarMensaje(
            "Revisa los campos marcados.",
            "error"
        );

        return;
    }

    const datosCliente =
        obtenerDatosFormulario();

    const identificacionOriginal =
        normalizarIdentificacion(
            campoEdicion.value
        );

    if (identificacionOriginal !== "") {
        const clientesActualizados =
            clientes.map(cliente => {
                const identificacionGuardada =
                    normalizarIdentificacion(
                        cliente.identificacion
                    );

                if (
                    identificacionGuardada ===
                    identificacionOriginal
                ) {
                    return {
                        ...datosCliente,
                        identificacion:
                            identificacionOriginal
                    };
                }

                return cliente;
            });

        guardarClientes(
            clientesActualizados
        );

        limpiarFormulario();
        mostrarClientes();

        mostrarMensaje(
            "El cliente fue actualizado correctamente.",
            "exito"
        );

        return;
    }

    clientes.push(datosCliente);

    guardarClientes(clientes);

    console.log(
        "Comprobación de localStorage:",
        localStorage.getItem(
            CLAVE_CLIENTES
        )
    );

    limpiarFormulario();
    mostrarClientes();

    mostrarMensaje(
        "El cliente fue registrado correctamente.",
        "exito"
    );
}


/* =========================================================
   EVENTOS
========================================================= */

/**
 * Inicia los eventos de la página.
 */
function iniciarClientes() {
    if (!elementosPrincipalesDisponibles()) {
        return;
    }

    formularioClientes.addEventListener(
        "submit",
        procesarFormulario
    );

    botonLimpiar.addEventListener(
        "click",
        () => {
            setTimeout(
                limpiarFormulario,
                0
            );
        }
    );

    campoTelefono.addEventListener(
        "input",
        () => {
            campoTelefono.value =
                campoTelefono.value
                    .replace(/\D/g, "")
                    .slice(0, 8);
        }
    );

    campoIdentificacion.addEventListener(
        "input",
        () => {
            campoIdentificacion.value =
                campoIdentificacion.value
                    .replace(/\D/g, "");
        }
    );

    mostrarClientes();

    console.log(
        "clientes.js se cargó correctamente."
    );

    console.log(
        "Clientes almacenados al iniciar:",
        obtenerClientes()
    );
}

document.addEventListener(
    "DOMContentLoaded",
    iniciarClientes
);