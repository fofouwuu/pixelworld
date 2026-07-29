"use strict";

// Contenedor de productos destacados.
const contenedorDestacados = document.getElementById(
    "contenedor-destacados"
);

/**
 * Convierte un número al formato de moneda costarricense.
 *
 * @param {number} precio
 * @returns {string}
 */
function formatearPrecio(precio) {
    return new Intl.NumberFormat("es-CR", {
        style: "currency",
        currency: "CRC",
        minimumFractionDigits: 0
    }).format(precio);
}

/**
 * Crea la tarjeta HTML de un producto destacado.
 *
 * @param {Object} producto
 * @returns {HTMLElement}
 */
function crearTarjetaDestacada(producto) {
    const articulo = document.createElement("article");
    articulo.classList.add("tarjeta-producto");

    const imagen = document.createElement("img");
    imagen.src = producto.imagen;
    imagen.alt = producto.nombre;
    imagen.classList.add("imagen-producto");

    const contenido = document.createElement("div");
    contenido.classList.add("contenido-producto");

    const categoria = document.createElement("p");
    categoria.classList.add("categoria-producto");
    categoria.textContent = producto.categoria;

    const nombre = document.createElement("h3");
    nombre.textContent = producto.nombre;

    const descripcion = document.createElement("p");
    descripcion.textContent = producto.descripcion;

    const precio = document.createElement("p");
    precio.classList.add("precio-producto");
    precio.textContent = formatearPrecio(producto.precio);

    const enlace = document.createElement("a");
    enlace.href = `detalle.html?id=${producto.id}`;
    enlace.classList.add("boton", "boton-principal");
    enlace.textContent = "Ver detalles";

    contenido.append(
        categoria,
        nombre,
        descripcion,
        precio,
        enlace
    );

    articulo.append(imagen, contenido);

    return articulo;
}

/**
 * Muestra los productos destacados en la página.
 *
 * @param {Array<Object>} productos
 */
function mostrarProductosDestacados(productos) {
    const destacados = productos
        .filter(producto => producto.destacado === true)
        .slice(0, 6);

    contenedorDestacados.innerHTML = "";

    if (destacados.length === 0) {
        contenedorDestacados.innerHTML = `
            <article class="mensaje-contenido">
                <h3>No hay productos destacados</h3>
                <p>Actualmente no existen productos destacados.</p>
            </article>
        `;

        return;
    }

    destacados.forEach(producto => {
        const tarjeta = crearTarjetaDestacada(producto);
        contenedorDestacados.appendChild(tarjeta);
    });
}

/**
 * Muestra un mensaje cuando ocurre un error.
 */
function mostrarErrorProductos() {
    contenedorDestacados.innerHTML = `
        <article class="mensaje-contenido">
            <h3>No fue posible cargar los productos</h3>
            <p>
                Verifica el archivo productos.json y abre el proyecto
                mediante Live Server.
            </p>
        </article>
    `;
}

/**
 * Carga los productos desde el archivo JSON.
 */
function cargarProductosDestacados() {
    fetch("productos.json")
        .then(respuesta => {
            if (!respuesta.ok) {
                throw new Error(
                    `Error HTTP: ${respuesta.status}`
                );
            }

            return respuesta.json();
        })
        .then(productos => {
            mostrarProductosDestacados(productos);
        })
        .catch(error => {
            console.error(
                "Error al cargar los productos:",
                error
            );

            mostrarErrorProductos();
        });
}

if (contenedorDestacados) {
    cargarProductosDestacados();
}