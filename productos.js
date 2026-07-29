"use strict";

let productos = [];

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
 * Convierte un precio al formato de colones.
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
 * Convierte un valor en texto, lo pasa a minúsculas
 * y elimina los espacios innecesarios.
 *
 * @param {*} texto
 * @returns {string}
 */
function normalizarTexto(texto) {
    return String(texto ?? "")
        .toLowerCase()
        .trim();
}

/**
 * Devuelve el texto de disponibilidad.
 *
 * @param {number} existencia
 * @returns {string}
 */
function obtenerDisponibilidad(existencia) {
    const cantidad = convertirNumero(existencia);

    if (cantidad > 0) {
        return `Disponible: ${cantidad} ${
            cantidad === 1
                ? "unidad"
                : "unidades"
        }`;
    }

    return "Producto agotado";
}

/**
 * Inicializa la página de productos.
 */
function iniciarProductos() {
    const contenedorProductos =
        document.getElementById(
            "contenedor-productos"
        );

    const campoBusqueda =
        document.getElementById(
            "buscar-producto"
        );

    const filtroCategoria =
        document.getElementById(
            "filtro-categoria"
        );

    const filtroDisponibilidad =
        document.getElementById(
            "filtro-disponibilidad"
        );

    const ordenProductos =
        document.getElementById(
            "orden-productos"
        );

    const cantidadResultados =
        document.getElementById(
            "cantidad-resultados"
        );

    const mensajeSinResultados =
        document.getElementById(
            "mensaje-sin-resultados"
        );

    const elementosNecesarios = [
        contenedorProductos,
        campoBusqueda,
        filtroCategoria,
        filtroDisponibilidad,
        ordenProductos,
        cantidadResultados,
        mensajeSinResultados
    ];

    if (
        elementosNecesarios.some(
            elemento => !elemento
        )
    ) {
        console.error(
            "Faltan elementos necesarios en productos.html."
        );

        return;
    }

    /**
     * Crea una tarjeta de producto.
     *
     * @param {Object} producto
     * @returns {HTMLElement}
     */
    function crearTarjetaProducto(producto) {
        const existencia = convertirNumero(
            producto.existencia
        );

        const precioNumero = convertirNumero(
            producto.precio
        );

        const articulo =
            document.createElement("article");

        articulo.classList.add(
            "tarjeta-producto"
        );

        const imagen =
            document.createElement("img");

        imagen.src =
            producto.imagen || "";

        imagen.alt =
            producto.nombre
                ? `Imagen de ${producto.nombre}`
                : "Imagen del producto";

        imagen.classList.add(
            "imagen-producto"
        );

        imagen.loading = "lazy";

        const contenido =
            document.createElement("div");

        contenido.classList.add(
            "contenido-producto"
        );

        const categoria =
            document.createElement("p");

        categoria.classList.add(
            "categoria-producto"
        );

        categoria.textContent =
            producto.categoria ||
            "Sin categoría";

        const nombre =
            document.createElement("h2");

        nombre.textContent =
            producto.nombre ||
            "Producto sin nombre";

        const marca =
            document.createElement("p");

        marca.textContent =
            `Marca: ${
                producto.marca || "Sin marca"
            }`;

        const descripcion =
            document.createElement("p");

        descripcion.textContent =
            producto.descripcion ||
            "Sin descripción disponible.";

        const disponibilidad =
            document.createElement("p");

        disponibilidad.classList.add(
            "disponibilidad-producto"
        );

        disponibilidad.textContent =
            obtenerDisponibilidad(
                existencia
            );

        if (existencia <= 0) {
            disponibilidad.classList.add(
                "agotado"
            );
        }

        const precio =
            document.createElement("p");

        precio.classList.add(
            "precio-producto"
        );

        precio.textContent =
            formatearPrecio(precioNumero);

        const enlace =
            document.createElement("a");

        enlace.href =
            `detalle.html?id=${
                encodeURIComponent(
                    String(producto.id ?? "")
                )
            }`;

        enlace.classList.add(
            "boton",
            "boton-principal"
        );

        enlace.textContent =
            "Ver detalles";

        contenido.append(
            categoria,
            nombre,
            marca,
            descripcion,
            disponibilidad,
            precio,
            enlace
        );

        articulo.append(
            imagen,
            contenido
        );

        return articulo;
    }

    /**
     * Muestra los productos recibidos.
     *
     * @param {Array<Object>} listaProductos
     */
    function mostrarProductos(
        listaProductos
    ) {
        contenedorProductos.textContent = "";

        cantidadResultados.textContent =
            `Productos encontrados: ${
                listaProductos.length
            }`;

        if (listaProductos.length === 0) {
            mensajeSinResultados.hidden =
                false;

            return;
        }

        mensajeSinResultados.hidden = true;

        const fragmento =
            document.createDocumentFragment();

        listaProductos.forEach(
            producto => {
                const tarjeta =
                    crearTarjetaProducto(
                        producto
                    );

                fragmento.appendChild(
                    tarjeta
                );
            }
        );

        contenedorProductos.appendChild(
            fragmento
        );
    }

    /**
     * Ordena una copia del arreglo de productos.
     *
     * @param {Array<Object>} listaProductos
     * @returns {Array<Object>}
     */
    function ordenarLista(
        listaProductos
    ) {
        const listaOrdenada = [
            ...listaProductos
        ];

        const tipoOrden =
            ordenProductos.value;

        if (
            tipoOrden ===
            "precio-menor"
        ) {
            listaOrdenada.sort(
                (productoA, productoB) =>
                    convertirNumero(
                        productoA.precio
                    ) -
                    convertirNumero(
                        productoB.precio
                    )
            );
        }

        if (
            tipoOrden ===
            "precio-mayor"
        ) {
            listaOrdenada.sort(
                (productoA, productoB) =>
                    convertirNumero(
                        productoB.precio
                    ) -
                    convertirNumero(
                        productoA.precio
                    )
            );
        }

        if (
            tipoOrden ===
            "nombre-az"
        ) {
            listaOrdenada.sort(
                (productoA, productoB) =>
                    String(
                        productoA.nombre ?? ""
                    ).localeCompare(
                        String(
                            productoB.nombre ?? ""
                        ),
                        "es",
                        {
                            sensitivity: "base"
                        }
                    )
            );
        }

        return listaOrdenada;
    }

    /**
     * Filtra los productos según los controles.
     */
    function aplicarFiltros() {
        const busqueda =
            normalizarTexto(
                campoBusqueda.value
            );

        const categoriaSeleccionada =
            normalizarTexto(
                filtroCategoria.value
            );

        const disponibilidadSeleccionada =
            filtroDisponibilidad.value;

        let productosFiltrados =
            productos.filter(
                producto => {
                    const nombre =
                        normalizarTexto(
                            producto.nombre
                        );

                    const marca =
                        normalizarTexto(
                            producto.marca
                        );

                    const codigo =
                        normalizarTexto(
                            producto.codigo
                        );

                    const categoria =
                        normalizarTexto(
                            producto.categoria
                        );

                    const existencia =
                        convertirNumero(
                            producto.existencia
                        );

                    const coincideBusqueda =
                        nombre.includes(
                            busqueda
                        ) ||
                        marca.includes(
                            busqueda
                        ) ||
                        codigo.includes(
                            busqueda
                        );

                    const coincideCategoria =
                        categoriaSeleccionada ===
                            "todas" ||
                        categoria ===
                            categoriaSeleccionada;

                    let coincideDisponibilidad =
                        true;

                    if (
                        disponibilidadSeleccionada ===
                        "disponible"
                    ) {
                        coincideDisponibilidad =
                            existencia > 0;
                    }

                    if (
                        disponibilidadSeleccionada ===
                        "agotado"
                    ) {
                        coincideDisponibilidad =
                            existencia <= 0;
                    }

                    return (
                        coincideBusqueda &&
                        coincideCategoria &&
                        coincideDisponibilidad
                    );
                }
            );

        productosFiltrados =
            ordenarLista(
                productosFiltrados
            );

        mostrarProductos(
            productosFiltrados
        );
    }

    /**
     * Muestra un error de carga.
     */
    function mostrarErrorCarga() {
        contenedorProductos.textContent = "";

        const mensaje =
            document.createElement("article");

        mensaje.classList.add(
            "mensaje-contenido"
        );

        const titulo =
            document.createElement("h2");

        titulo.textContent =
            "Error al cargar los productos";

        const texto =
            document.createElement("p");

        texto.textContent =
            "Verifica el archivo productos.json y abre el proyecto con Live Server.";

        mensaje.append(
            titulo,
            texto
        );

        contenedorProductos.appendChild(
            mensaje
        );

        cantidadResultados.textContent =
            "Productos encontrados: 0";

        mensajeSinResultados.hidden = true;
    }

    /**
     * Carga el archivo productos.json.
     */
    async function cargarProductos() {
        try {
            const respuesta = await fetch(
                "productos.json"
            );

            if (!respuesta.ok) {
                throw new Error(
                    `Error HTTP: ${
                        respuesta.status
                    }`
                );
            }

            const datos =
                await respuesta.json();

            /*
             * Permite estas estructuras:
             *
             * 1. Arreglo directo:
             *    [producto1, producto2]
             *
             * 2. Objeto con propiedad productos:
             *    {
             *        "productos": [
             *            producto1,
             *            producto2
             *        ]
             *    }
             */
            const listaProductos =
                Array.isArray(datos)
                    ? datos
                    : datos.productos;

            if (
                !Array.isArray(
                    listaProductos
                )
            ) {
                throw new Error(
                    "productos.json no contiene una lista válida de productos."
                );
            }

            productos =
                listaProductos.map(
                    producto => ({
                        ...producto,
                        precio:
                            convertirNumero(
                                producto.precio
                            ),
                        existencia:
                            convertirNumero(
                                producto.existencia
                            )
                    })
                );

            aplicarFiltros();

            console.log(
                "Productos cargados correctamente:",
                productos
            );
        } catch (error) {
            console.error(
                "Error al cargar los productos:",
                error
            );

            mostrarErrorCarga();
        }
    }

    campoBusqueda.addEventListener(
        "input",
        aplicarFiltros
    );

    filtroCategoria.addEventListener(
        "change",
        aplicarFiltros
    );

    filtroDisponibilidad.addEventListener(
        "change",
        aplicarFiltros
    );

    ordenProductos.addEventListener(
        "change",
        aplicarFiltros
    );

    cargarProductos();

    console.log(
        "productos.js se cargó correctamente."
    );
}

document.addEventListener(
    "DOMContentLoaded",
    iniciarProductos
);