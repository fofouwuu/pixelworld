"use strict";

/* =========================================================
   CLAVES DE LOCALSTORAGE
========================================================= */

const CLAVE_PEDIDO = "pedidoPW";
const CLAVE_CLIENTES = "clientesPW";
const CLAVE_PEDIDOS_CONFIRMADOS =
    "pedidosConfirmadosPW";

const IMPUESTO = 0.13;


/* =========================================================
   ELEMENTOS DEL DOM
========================================================= */

const cuerpoTablaPedido = document.getElementById(
    "cuerpo-tabla-pedido"
);

const botonVaciarPedido = document.getElementById(
    "boton-vaciar-pedido"
);

const botonCalcularTotal = document.getElementById(
    "boton-calcular-total"
);

const subtotalPedido = document.getElementById(
    "subtotal-pedido"
);

const impuestoPedido = document.getElementById(
    "impuesto-pedido"
);

const totalPedido = document.getElementById(
    "total-pedido"
);

const formularioPedido = document.getElementById(
    "formulario-confirmar-pedido"
);

const identificacionPedido = document.getElementById(
    "identificacion-pedido"
);

const formaPago = document.getElementById(
    "forma-pago"
);

const metodoEntrega = document.getElementById(
    "metodo-entrega"
);

const errorIdentificacionPedido =
    document.getElementById(
        "error-identificacion-pedido"
    );

const errorFormaPago = document.getElementById(
    "error-forma-pago"
);

const errorMetodoEntrega = document.getElementById(
    "error-metodo-entrega"
);

const mensajePedido = document.getElementById(
    "mensaje-pedido"
);

const seccionResumenConfirmado =
    document.getElementById(
        "seccion-resumen-confirmado"
    );

const resumenPedidoConfirmado =
    document.getElementById(
        "resumen-pedido-confirmado"
    );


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
    return String(
        identificacion ?? ""
    ).trim();
}

/**
 * Convierte un valor en número.
 *
 * @param {*} valor
 * @returns {number}
 */
function convertirNumero(valor) {
    const numero = Number(valor);

    return Number.isFinite(numero)
        ? numero
        : 0;
}

/**
 * Comprueba que los elementos principales existan.
 *
 * @returns {boolean}
 */
function elementosDisponibles() {
    const elementos = {
        cuerpoTablaPedido,
        botonVaciarPedido,
        botonCalcularTotal,
        subtotalPedido,
        impuestoPedido,
        totalPedido,
        formularioPedido,
        identificacionPedido,
        formaPago,
        metodoEntrega,
        errorIdentificacionPedido,
        errorFormaPago,
        errorMetodoEntrega,
        mensajePedido,
        seccionResumenConfirmado,
        resumenPedidoConfirmado
    };

    const faltantes = Object.entries(elementos)
        .filter(([, elemento]) => elemento === null)
        .map(([nombre]) => nombre);

    if (faltantes.length > 0) {
        console.error(
            "pedidos.js no pudo iniciar."
        );

        console.error(
            "Faltan estos elementos en pedidos.html:",
            faltantes
        );

        return false;
    }

    return true;
}


/* =========================================================
   LOCALSTORAGE
========================================================= */

/**
 * Lee un arreglo desde localStorage.
 *
 * @param {string} clave
 * @returns {Array<Object>}
 */
function obtenerArregloLocal(clave) {
    const datosGuardados =
        localStorage.getItem(clave);

    if (!datosGuardados) {
        return [];
    }

    try {
        const datosConvertidos =
            JSON.parse(datosGuardados);

        if (!Array.isArray(datosConvertidos)) {
            console.error(
                `Los datos guardados en ${clave} no son un arreglo.`
            );

            return [];
        }

        return datosConvertidos;
    } catch (error) {
        console.error(
            `Error al leer ${clave}:`,
            error
        );

        return [];
    }
}

/**
 * Guarda un arreglo en localStorage.
 *
 * @param {string} clave
 * @param {Array<Object>} datos
 */
function guardarArregloLocal(clave, datos) {
    try {
        localStorage.setItem(
            clave,
            JSON.stringify(datos)
        );
    } catch (error) {
        console.error(
            `Error al guardar ${clave}:`,
            error
        );
    }
}

/**
 * Recupera clientes guardados anteriormente
 * con otras claves utilizadas en el proyecto.
 */
function recuperarClientesAnteriores() {
    const clientesActuales =
        obtenerArregloLocal(
            CLAVE_CLIENTES
        );

    if (clientesActuales.length > 0) {
        return;
    }

    const clavesAnteriores = [
        "clientesNeoTech",
        "clientesNeotech",
        "clientes"
    ];

    for (const claveAnterior of clavesAnteriores) {
        const clientesAnteriores =
            obtenerArregloLocal(
                claveAnterior
            );

        if (clientesAnteriores.length > 0) {
            guardarArregloLocal(
                CLAVE_CLIENTES,
                clientesAnteriores
            );

            console.log(
                `Clientes recuperados desde ${claveAnterior}.`
            );

            return;
        }
    }
}

/**
 * Recupera productos del pedido guardados anteriormente.
 */
function recuperarPedidoAnterior() {
    const pedidoActual =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    if (pedidoActual.length > 0) {
        return;
    }

    const clavesAnteriores = [
        "pedidoNeoTech",
        "pedidoNeotech",
        "pedido"
    ];

    for (const claveAnterior of clavesAnteriores) {
        const pedidoAnterior =
            obtenerArregloLocal(
                claveAnterior
            );

        if (pedidoAnterior.length > 0) {
            guardarArregloLocal(
                CLAVE_PEDIDO,
                pedidoAnterior
            );

            console.log(
                `Pedido recuperado desde ${claveAnterior}.`
            );

            return;
        }
    }
}


/* =========================================================
   PRECIOS Y TOTALES
========================================================= */

/**
 * Formatea un monto en colones.
 *
 * @param {number} monto
 * @returns {string}
 */
function formatearPrecio(monto) {
    return new Intl.NumberFormat("es-CR", {
        style: "currency",
        currency: "CRC",
        minimumFractionDigits: 0
    }).format(convertirNumero(monto));
}

/**
 * Calcula el subtotal general.
 *
 * @param {Array<Object>} pedido
 * @returns {number}
 */
function calcularSubtotalGeneral(pedido) {
    return pedido.reduce(
        (acumulador, producto) => {
            const precio =
                convertirNumero(
                    producto.precio
                );

            const cantidad =
                convertirNumero(
                    producto.cantidad
                );

            return acumulador +
                precio * cantidad;
        },
        0
    );
}

/**
 * Calcula subtotal, impuesto y total.
 *
 * @param {Array<Object>} pedido
 * @returns {Object}
 */
function calcularTotales(pedido) {
    const subtotal =
        calcularSubtotalGeneral(pedido);

    const impuesto =
        subtotal * IMPUESTO;

    const total =
        subtotal + impuesto;

    return {
        subtotal,
        impuesto,
        total
    };
}

/**
 * Actualiza los montos mostrados.
 */
function actualizarTotales() {
    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    const totales =
        calcularTotales(pedido);

    subtotalPedido.textContent =
        formatearPrecio(
            totales.subtotal
        );

    impuestoPedido.textContent =
        formatearPrecio(
            totales.impuesto
        );

    totalPedido.textContent =
        formatearPrecio(
            totales.total
        );
}


/* =========================================================
   PRODUCTOS DEL PEDIDO
========================================================= */

/**
 * Cambia la cantidad de un producto.
 *
 * @param {number} idProducto
 * @param {number} cambio
 */
function cambiarCantidad(idProducto, cambio) {
    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    const producto = pedido.find(
        elemento =>
            Number(elemento.id) ===
            Number(idProducto)
    );

    if (!producto) {
        return;
    }

    const cantidadActual =
        convertirNumero(
            producto.cantidad
        );

    const existencia =
        convertirNumero(
            producto.existencia
        );

    const nuevaCantidad =
        cantidadActual + cambio;

    if (nuevaCantidad < 1) {
        return;
    }

    if (
        existencia > 0 &&
        nuevaCantidad > existencia
    ) {
        alert(
            "No hay más unidades disponibles de este producto."
        );

        return;
    }

    producto.cantidad =
        nuevaCantidad;

    guardarArregloLocal(
        CLAVE_PEDIDO,
        pedido
    );

    mostrarPedido();
}

/**
 * Elimina un producto del pedido.
 *
 * @param {number} idProducto
 */
function eliminarProducto(idProducto) {
    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    const pedidoActualizado =
        pedido.filter(producto => {
            return (
                Number(producto.id) !==
                Number(idProducto)
            );
        });

    guardarArregloLocal(
        CLAVE_PEDIDO,
        pedidoActualizado
    );

    mostrarPedido();
}

/**
 * Crea un botón.
 *
 * @param {string} texto
 * @param {string} clase
 * @param {Function} accion
 * @returns {HTMLButtonElement}
 */
function crearBoton(texto, clase, accion) {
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
 * Crea los controles de cantidad.
 *
 * @param {Object} producto
 * @returns {HTMLElement}
 */
function crearControlCantidad(producto) {
    const contenedor =
        document.createElement("div");

    contenedor.classList.add(
        "control-cantidad"
    );

    const botonDisminuir =
        crearBoton(
            "−",
            "boton-disminuir",
            () => cambiarCantidad(
                producto.id,
                -1
            )
        );

    const cantidad =
        document.createElement("span");

    cantidad.textContent =
        convertirNumero(
            producto.cantidad
        );

    const botonAumentar =
        crearBoton(
            "+",
            "boton-aumentar",
            () => cambiarCantidad(
                producto.id,
                1
            )
        );

    contenedor.append(
        botonDisminuir,
        cantidad,
        botonAumentar
    );

    return contenedor;
}

/**
 * Muestra el pedido en la tabla.
 */
function mostrarPedido() {
    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    cuerpoTablaPedido.innerHTML = "";

    if (pedido.length === 0) {
        const fila =
            document.createElement("tr");

        fila.id = "fila-pedido-vacio";

        const celda =
            document.createElement("td");

        celda.colSpan = 6;

        celda.textContent =
            "No hay productos agregados al pedido.";

        fila.appendChild(celda);
        cuerpoTablaPedido.appendChild(fila);

        actualizarTotales();

        return;
    }

    pedido.forEach(producto => {
        const fila =
            document.createElement("tr");

        const celdaCodigo =
            document.createElement("td");

        celdaCodigo.textContent =
            producto.codigo ?? "";

        const celdaNombre =
            document.createElement("td");

        celdaNombre.textContent =
            producto.nombre ?? "";

        const celdaPrecio =
            document.createElement("td");

        const precio =
            convertirNumero(
                producto.precio
            );

        celdaPrecio.textContent =
            formatearPrecio(precio);

        const celdaCantidad =
            document.createElement("td");

        celdaCantidad.appendChild(
            crearControlCantidad(
                producto
            )
        );

        const celdaSubtotal =
            document.createElement("td");

        const cantidad =
            convertirNumero(
                producto.cantidad
            );

        const subtotal =
            precio * cantidad;

        celdaSubtotal.textContent =
            formatearPrecio(subtotal);

        const celdaAccion =
            document.createElement("td");

        const botonEliminar =
            crearBoton(
                "Eliminar",
                "boton-eliminar",
                () => eliminarProducto(
                    producto.id
                )
            );

        celdaAccion.appendChild(
            botonEliminar
        );

        fila.append(
            celdaCodigo,
            celdaNombre,
            celdaPrecio,
            celdaCantidad,
            celdaSubtotal,
            celdaAccion
        );

        cuerpoTablaPedido.appendChild(
            fila
        );
    });

    actualizarTotales();
}

/**
 * Vacía el pedido.
 */
function vaciarPedido() {
    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    if (pedido.length === 0) {
        alert(
            "El pedido ya está vacío."
        );

        return;
    }

    const confirmar =
        window.confirm(
            "¿Deseas eliminar todos los productos del pedido?"
        );

    if (!confirmar) {
        return;
    }

    localStorage.removeItem(
        CLAVE_PEDIDO
    );

    seccionResumenConfirmado.hidden =
        true;

    mostrarPedido();
}


/* =========================================================
   VALIDACIÓN DEL PEDIDO
========================================================= */

/**
 * Limpia los mensajes de validación.
 */
function limpiarErrores() {
    errorIdentificacionPedido.textContent =
        "";

    errorFormaPago.textContent =
        "";

    errorMetodoEntrega.textContent =
        "";

    mensajePedido.hidden = true;
    mensajePedido.textContent = "";

    mensajePedido.classList.remove(
        "mensaje-exito",
        "mensaje-error-general"
    );
}

/**
 * Muestra un mensaje general.
 *
 * @param {string} texto
 * @param {string} tipo
 */
function mostrarMensajePedido(texto, tipo) {
    mensajePedido.hidden = false;
    mensajePedido.textContent = texto;

    mensajePedido.classList.remove(
        "mensaje-exito",
        "mensaje-error-general"
    );

    if (tipo === "exito") {
        mensajePedido.classList.add(
            "mensaje-exito"
        );
    } else {
        mensajePedido.classList.add(
            "mensaje-error-general"
        );
    }
}

/**
 * Busca un cliente por su identificación.
 *
 * @param {Array<Object>} clientes
 * @param {string} identificacion
 * @returns {Object|null}
 */
function buscarCliente(
    clientes,
    identificacion
) {
    const identificacionBuscada =
        normalizarIdentificacion(
            identificacion
        );

    return clientes.find(cliente => {
        const identificacionGuardada =
            normalizarIdentificacion(
                cliente.identificacion
            );

        return (
            identificacionGuardada ===
            identificacionBuscada
        );
    }) ?? null;
}

/**
 * Valida el pedido y busca al cliente.
 *
 * @returns {Object}
 */
function validarConfirmacion() {
    limpiarErrores();

    const pedido =
        obtenerArregloLocal(
            CLAVE_PEDIDO
        );

    const clientes =
        obtenerArregloLocal(
            CLAVE_CLIENTES
        );

    const identificacion =
        normalizarIdentificacion(
            identificacionPedido.value
        );

    console.log(
        "Clientes disponibles:",
        clientes
    );

    console.log(
        "Identificación escrita:",
        identificacion
    );

    let valido = true;
    let cliente = null;

    if (pedido.length === 0) {
        mostrarMensajePedido(
            "Debes agregar al menos un producto.",
            "error"
        );

        valido = false;
    }

    if (identificacion === "") {
        errorIdentificacionPedido.textContent =
            "La identificación es obligatoria.";

        valido = false;
    } else if (
        !/^\d+$/.test(identificacion)
    ) {
        errorIdentificacionPedido.textContent =
            "La identificación debe contener únicamente números.";

        valido = false;
    } else if (clientes.length === 0) {
        errorIdentificacionPedido.textContent =
            "No hay clientes registrados. Registra primero un cliente.";

        valido = false;
    } else {
        cliente = buscarCliente(
            clientes,
            identificacion
        );

        if (!cliente) {
            errorIdentificacionPedido.textContent =
                "No existe un cliente con esta identificación.";

            valido = false;
        }
    }

    if (formaPago.value === "") {
        errorFormaPago.textContent =
            "Selecciona una forma de pago.";

        valido = false;
    }

    if (metodoEntrega.value === "") {
        errorMetodoEntrega.textContent =
            "Selecciona un método de entrega.";

        valido = false;
    }

    return {
        valido,
        cliente,
        pedido
    };
}


/* =========================================================
   CONFIRMACIÓN DEL PEDIDO
========================================================= */

/**
 * Genera un número único de pedido.
 *
 * @returns {string}
 */
function generarNumeroPedido() {
    return `PED-${Date.now()}`;
}

/**
 * Muestra el resumen confirmado.
 *
 * @param {Object} pedidoConfirmado
 */
function mostrarResumenConfirmado(
    pedidoConfirmado
) {
    resumenPedidoConfirmado.innerHTML = "";

    const datosCliente =
        document.createElement("section");

    const tituloCliente =
        document.createElement("h3");

    tituloCliente.textContent =
        "Información del cliente";

    const numeroPedido =
        document.createElement("p");

    numeroPedido.innerHTML =
        `<strong>Número de pedido:</strong> ${
            pedidoConfirmado.numero
        }`;

    const identificacion =
        document.createElement("p");

    identificacion.innerHTML =
        `<strong>Identificación:</strong> ${
            pedidoConfirmado.cliente.identificacion
        }`;

    const nombre =
        document.createElement("p");

    nombre.innerHTML =
        `<strong>Nombre:</strong> ${
            pedidoConfirmado.cliente.nombre
        }`;

    const pago =
        document.createElement("p");

    pago.innerHTML =
        `<strong>Forma de pago:</strong> ${
            pedidoConfirmado.formaPago
        }`;

    const entrega =
        document.createElement("p");

    entrega.innerHTML =
        `<strong>Método de entrega:</strong> ${
            pedidoConfirmado.metodoEntrega
        }`;

    datosCliente.append(
        tituloCliente,
        numeroPedido,
        identificacion,
        nombre,
        pago,
        entrega
    );

    const listaProductos =
        document.createElement("section");

    const tituloProductos =
        document.createElement("h3");

    tituloProductos.textContent =
        "Productos confirmados";

    const lista =
        document.createElement("ul");

    pedidoConfirmado.productos.forEach(
        producto => {
            const elemento =
                document.createElement("li");

            const subtotal =
                convertirNumero(
                    producto.precio
                ) *
                convertirNumero(
                    producto.cantidad
                );

            elemento.textContent =
                `${producto.nombre} — ` +
                `${producto.cantidad} unidad(es) — ` +
                `${formatearPrecio(subtotal)}`;

            lista.appendChild(elemento);
        }
    );

    listaProductos.append(
        tituloProductos,
        lista
    );

    const montos =
        document.createElement("section");

    const tituloMontos =
        document.createElement("h3");

    tituloMontos.textContent =
        "Montos del pedido";

    const subtotal =
        document.createElement("p");

    subtotal.innerHTML =
        `<strong>Subtotal:</strong> ${
            formatearPrecio(
                pedidoConfirmado.subtotal
            )
        }`;

    const impuesto =
        document.createElement("p");

    impuesto.innerHTML =
        `<strong>Impuesto:</strong> ${
            formatearPrecio(
                pedidoConfirmado.impuesto
            )
        }`;

    const total =
        document.createElement("p");

    total.innerHTML =
        `<strong>Total:</strong> ${
            formatearPrecio(
                pedidoConfirmado.total
            )
        }`;

    montos.append(
        tituloMontos,
        subtotal,
        impuesto,
        total
    );

    resumenPedidoConfirmado.append(
        datosCliente,
        listaProductos,
        montos
    );

    seccionResumenConfirmado.hidden =
        false;

    seccionResumenConfirmado.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

/**
 * Confirma el pedido.
 *
 * @param {SubmitEvent} evento
 */
function confirmarPedido(evento) {
    evento.preventDefault();

    const validacion =
        validarConfirmacion();

    if (!validacion.valido) {
        return;
    }

    const totales =
        calcularTotales(
            validacion.pedido
        );

    const pedidoConfirmado = {
        numero:
            generarNumeroPedido(),

        fecha:
            new Date().toISOString(),

        cliente:
            validacion.cliente,

        formaPago:
            formaPago.value,

        metodoEntrega:
            metodoEntrega.value,

        productos:
            validacion.pedido,

        subtotal:
            totales.subtotal,

        impuesto:
            totales.impuesto,

        total:
            totales.total
    };

    const pedidosConfirmados =
        obtenerArregloLocal(
            CLAVE_PEDIDOS_CONFIRMADOS
        );

    pedidosConfirmados.push(
        pedidoConfirmado
    );

    guardarArregloLocal(
        CLAVE_PEDIDOS_CONFIRMADOS,
        pedidosConfirmados
    );

    mostrarResumenConfirmado(
        pedidoConfirmado
    );

    localStorage.removeItem(
        CLAVE_PEDIDO
    );

    formularioPedido.reset();

    mostrarPedido();

    mostrarMensajePedido(
        "El pedido fue confirmado correctamente.",
        "exito"
    );

    console.log(
        "Pedido confirmado:",
        pedidoConfirmado
    );
}

/**
 * Permite únicamente números.
 */
function limpiarIdentificacion() {
    identificacionPedido.value =
        identificacionPedido.value
            .replace(/\D/g, "");
}


/* =========================================================
   INICIO Y EVENTOS
========================================================= */

/**
 * Inicia la página de pedidos.
 */
function iniciarPedidos() {
    if (!elementosDisponibles()) {
        return;
    }

    recuperarClientesAnteriores();
    recuperarPedidoAnterior();

    botonVaciarPedido.addEventListener(
        "click",
        vaciarPedido
    );

    botonCalcularTotal.addEventListener(
        "click",
        actualizarTotales
    );

    formularioPedido.addEventListener(
        "submit",
        confirmarPedido
    );

    identificacionPedido.addEventListener(
        "input",
        limpiarIdentificacion
    );

    mostrarPedido();

    console.log(
        "pedidos.js se cargó correctamente."
    );

    console.log(
        "Clientes registrados:",
        obtenerArregloLocal(
            CLAVE_CLIENTES
        )
    );

    console.log(
        "Productos del pedido:",
        obtenerArregloLocal(
            CLAVE_PEDIDO
        )
    );
}

document.addEventListener(
    "DOMContentLoaded",
    iniciarPedidos
);