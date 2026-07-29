"use strict";

const CLAVE_PEDIDO = "pedidoPW";

let productoActual = null;

/**
 * Convierte un valor en un número válido.
 *
 * @param {*} valor
 * @param {number} valorPredeterminado
 * @returns {number}
 */
function convertirNumero(
    valor,
    valorPredeterminado = 0
) {
    const numero = Number(valor);

    return Number.isFinite(numero)
        ? numero
        : valorPredeterminado;
}

/**
 * Convierte un identificador en texto para poder compararlo
 * correctamente, aunque en el JSON aparezca como número.
 *
 * @param {*} identificador
 * @returns {string}
 */
function normalizarId(identificador) {
    return String(identificador ?? "").trim();
}

/**
 * Da formato de moneda al precio.
 *
 * @param {number} precio
 * @returns {string}
 */
function formatearPrecio(precio) {
    return new Intl.NumberFormat("es-CR", {
        style: "currency",
        currency: "CRC",
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(convertirNumero(precio));
}

/**
 * Obtiene el identificador del producto desde la dirección.
 *
 * Ejemplo:
 * detalle.html?id=1
 *
 * @returns {string}
 */
function obtenerIdProducto() {
    const parametros = new URLSearchParams(
        window.location.search
    );

    return normalizarId(
        parametros.get("id")
    );
}

/**
 * Obtiene el pedido almacenado en localStorage.
 *
 * @returns {Array<Object>}
 */
function obtenerPedido() {
    const pedidoGuardado = localStorage.getItem(
        CLAVE_PEDIDO
    );

    if (!pedidoGuardado) {
        return [];
    }

    try {
        const pedido = JSON.parse(
            pedidoGuardado
        );

        return Array.isArray(pedido)
            ? pedido
            : [];
    } catch (error) {
        console.error(
            "Error al leer el pedido:",
            error
        );

        return [];
    }
}

/**
 * Guarda el pedido en localStorage.
 *
 * @param {Array<Object>} pedido
 * @returns {boolean}
 */
function guardarPedido(pedido) {
    try {
        localStorage.setItem(
            CLAVE_PEDIDO,
            JSON.stringify(pedido)
        );

        console.log(
            "Pedido guardado correctamente:",
            pedido
        );

        return true;
    } catch (error) {
        console.error(
            "Error al guardar el pedido:",
            error
        );

        return false;
    }
}

/**
 * Inicializa la página de detalle del producto.
 */
function iniciarDetalleProducto() {
    const contenedorDetalle = document.getElementById(
        "contenedor-detalle"
    );

    const productoNoEncontrado = document.getElementById(
        "producto-no-encontrado"
    );

    const imagenProducto = document.getElementById(
        "detalle-imagen"
    );

    const codigoProducto = document.getElementById(
        "detalle-codigo"
    );

    const nombreProducto = document.getElementById(
        "detalle-nombre"
    );

    const descripcionProducto = document.getElementById(
        "detalle-descripcion"
    );

    const categoriaProducto = document.getElementById(
        "detalle-categoria"
    );

    const marcaProducto = document.getElementById(
        "detalle-marca"
    );

    const disponibilidadProducto = document.getElementById(
        "detalle-disponibilidad"
    );

    const cantidadProducto = document.getElementById(
        "detalle-cantidad"
    );

    const precioProducto = document.getElementById(
        "detalle-precio"
    );

    const listaCaracteristicas = document.getElementById(
        "lista-caracteristicas"
    );

    const botonAgregarPedido = document.getElementById(
        "boton-agregar-pedido"
    );

    const nombreRuta = document.getElementById(
        "nombre-ruta"
    );

    const elementosNecesarios = [
        contenedorDetalle,
        productoNoEncontrado,
        imagenProducto,
        codigoProducto,
        nombreProducto,
        descripcionProducto,
        categoriaProducto,
        marcaProducto,
        disponibilidadProducto,
        cantidadProducto,
        precioProducto,
        listaCaracteristicas,
        botonAgregarPedido,
        nombreRuta
    ];

    if (
        elementosNecesarios.some(
            elemento => !elemento
        )
    ) {
        console.error(
            "Faltan elementos necesarios en detalle.html."
        );

        return;
    }

    /**
     * Muestra las características del producto.
     *
     * @param {Array<string>} caracteristicas
     */
    function mostrarCaracteristicas(
        caracteristicas
    ) {
        listaCaracteristicas.textContent = "";

        const lista = Array.isArray(
            caracteristicas
        )
            ? caracteristicas
            : [];

        if (lista.length === 0) {
            const elementoLista =
                document.createElement("li");

            elementoLista.textContent =
                "No hay características disponibles.";

            listaCaracteristicas.appendChild(
                elementoLista
            );

            return;
        }

        lista.forEach(caracteristica => {
            const elementoLista =
                document.createElement("li");

            elementoLista.textContent =
                String(caracteristica);

            listaCaracteristicas.appendChild(
                elementoLista
            );
        });
    }

    /**
     * Muestra la información de un producto.
     *
     * @param {Object} producto
     */
    function mostrarDetalle(producto) {
        const precio = convertirNumero(
            producto.precio
        );

        const existencia = convertirNumero(
            producto.existencia
        );

        productoActual = {
            ...producto,
            id: normalizarId(producto.id),
            precio,
            existencia
        };

        imagenProducto.src =
            producto.imagen || "";

        imagenProducto.alt =
            producto.nombre
                ? `Imagen de ${producto.nombre}`
                : "Imagen del producto";

        codigoProducto.textContent =
            `Código: ${producto.codigo || "Sin código"}`;

        nombreProducto.textContent =
            producto.nombre ||
            "Producto sin nombre";

        descripcionProducto.textContent =
            producto.descripcion ||
            "Sin descripción disponible.";

        categoriaProducto.textContent =
            producto.categoria ||
            "Sin categoría";

        marcaProducto.textContent =
            producto.marca ||
            "Sin marca";

        cantidadProducto.textContent =
            `${existencia} ${
                existencia === 1
                    ? "unidad"
                    : "unidades"
            }`;

        precioProducto.textContent =
            formatearPrecio(precio);

        nombreRuta.textContent =
            producto.nombre ||
            "Detalle del producto";

        if (existencia > 0) {
            disponibilidadProducto.textContent =
                "Disponible";

            botonAgregarPedido.disabled = false;

            botonAgregarPedido.textContent =
                "Agregar al pedido";
        } else {
            disponibilidadProducto.textContent =
                "Agotado";

            botonAgregarPedido.disabled = true;

            botonAgregarPedido.textContent =
                "Producto agotado";
        }

        mostrarCaracteristicas(
            producto.caracteristicas
        );

        contenedorDetalle.hidden = false;
        productoNoEncontrado.hidden = true;
    }

    /**
     * Muestra el mensaje de producto no encontrado.
     */
    function mostrarProductoNoEncontrado() {
        productoActual = null;

        contenedorDetalle.hidden = true;
        productoNoEncontrado.hidden = false;
    }

    /**
     * Agrega el producto actual al pedido.
     */
    function agregarAlPedido() {
        if (!productoActual) {
            alert(
                "No se encontró la información del producto."
            );

            return;
        }

        if (productoActual.existencia <= 0) {
            alert(
                "Este producto se encuentra agotado."
            );

            return;
        }

        const pedido = obtenerPedido();

        const productoExistente = pedido.find(
            producto =>
                normalizarId(producto.id) ===
                normalizarId(productoActual.id)
        );

        if (productoExistente) {
            const cantidadActual =
                convertirNumero(
                    productoExistente.cantidad,
                    1
                );

            if (
                cantidadActual >=
                productoActual.existencia
            ) {
                alert(
                    "No puedes agregar más unidades que las disponibles."
                );

                return;
            }

            productoExistente.cantidad =
                cantidadActual + 1;

            productoExistente.precio =
                productoActual.precio;

            productoExistente.existencia =
                productoActual.existencia;
        } else {
            const productoPedido = {
                id: productoActual.id,
                codigo:
                    productoActual.codigo ||
                    "Sin código",
                nombre:
                    productoActual.nombre ||
                    "Producto sin nombre",
                precio:
                    productoActual.precio,
                existencia:
                    productoActual.existencia,
                imagen:
                    productoActual.imagen ||
                    "",
                cantidad: 1
            };

            pedido.push(productoPedido);
        }

        const guardadoCorrectamente =
            guardarPedido(pedido);

        if (!guardadoCorrectamente) {
            alert(
                "No fue posible guardar el producto en el pedido."
            );

            return;
        }

        alert(
            `${productoActual.nombre} fue agregado al pedido.`
        );
    }

    /**
     * Carga el archivo JSON y busca el producto seleccionado.
     */
    async function cargarDetalleProducto() {
        const idProducto =
            obtenerIdProducto();

        if (!idProducto) {
            console.error(
                "La dirección no contiene un identificador de producto."
            );

            mostrarProductoNoEncontrado();

            return;
        }

        try {
            const respuesta = await fetch(
                "productos.json"
            );

            if (!respuesta.ok) {
                throw new Error(
                    `Error HTTP: ${respuesta.status}`
                );
            }

            const datos = await respuesta.json();

            /*
             * Permite utilizar cualquiera de estas estructuras:
             *
             * 1. Un arreglo directo:
             *    [producto1, producto2]
             *
             * 2. Un objeto:
             *    { "productos": [producto1, producto2] }
             */
            const productos = Array.isArray(datos)
                ? datos
                : datos.productos;

            if (!Array.isArray(productos)) {
                throw new Error(
                    "El archivo productos.json no contiene una lista válida de productos."
                );
            }

            const productoEncontrado =
                productos.find(
                    producto =>
                        normalizarId(
                            producto.id
                        ) === idProducto
                );

            if (!productoEncontrado) {
                console.error(
                    `No existe un producto con el identificador ${idProducto}.`
                );

                mostrarProductoNoEncontrado();

                return;
            }

            mostrarDetalle(
                productoEncontrado
            );
        } catch (error) {
            console.error(
                "Error al cargar el producto:",
                error
            );

            mostrarProductoNoEncontrado();
        }
    }

    botonAgregarPedido.addEventListener(
        "click",
        agregarAlPedido
    );

    cargarDetalleProducto();

    console.log(
        "detalle.js se cargó correctamente."
    );
}

document.addEventListener(
    "DOMContentLoaded",
    iniciarDetalleProducto
);