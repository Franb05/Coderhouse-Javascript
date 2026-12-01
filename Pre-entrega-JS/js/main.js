// Modelado: clase y datos

const stockMaximo = 10;

// Valida la cantidad de una venta
function validarDatos(stock, cantidadSolicitada) {
    if (cantidadSolicitada <= 0 || cantidadSolicitada > stock || cantidadSolicitada % 1 !== 0) {
        return false;
    }
    return true;
}

// Calcula el stock restante
const calcularStockRestante = (stock, cantidad) => stock - cantidad;

// Clase Producto
class Producto {

    constructor(id, nombre, stock, precio) {
        this.id = id;
        this.nombre = nombre;
        this.stock = stock;
        this.precio = precio;
    }

    // Descuenta unidades del stock. Devuelve true si la venta se hizo y false si no
    vender(cantidad) {
        if (validarDatos(this.stock, cantidad)) {
            this.stock = calcularStockRestante(this.stock, cantidad);
            return true;
        }
        return false;
    }
}

// Productos del simulador
const producto0 = new Producto("A0", "Teclado", 10, 20000);
const producto2 = new Producto("A2", "Auriculares", 8, 40000);
const producto3 = new Producto("A3", "Play Station 5", 4, 750000);
const producto5 = new Producto("A5", "Tablet", 6, 300000);
const producto6 = new Producto("A6", "Teclado inalambrico", 5, 25000);
const producto7 = new Producto("A7", "Mouse inalambrico", 7, 15000);

// Array de productos
const productos = [
    producto6,
    producto0,
    producto7,
    producto2,
    producto3,
    producto5
];

// Número para generar el id de los productos nuevos
let proximoId = 8;


// Selección de elementos del DOM 

const inputNombre = document.querySelector("#input-nombre");
const inputPrecio = document.querySelector("#input-precio");
const inputStock = document.querySelector("#input-stock");
const btnAgregar = document.querySelector("#btn-agregar");
const inputBuscador = document.querySelector("#input-buscador");
const inputId = document.querySelector("#input-id");
const btnBuscarId = document.querySelector("#btn-buscar-id");
const inputPrecioMinimo = document.querySelector("#input-precio-minimo");
const btnFiltrar = document.querySelector("#btn-filtrar");
const mensaje = document.querySelector("#mensaje");
const contenedorProductos = document.querySelector("#contenedor-productos");
const valorInventario = document.querySelector("#valor-inventario");


// Renderizado dinámico 

// Muestra un mensaje en pantalla. El tipo es la clase de CSS: "mensaje-ok" o "mensaje-error"
function mostrarMensaje(texto, tipo) {
    mensaje.textContent = texto;
    mensaje.className = tipo;
}

// Calcula el valor total del inventario y lo muestra en pantalla
function calcularValorInventario(lista) {
    const valorTotal = lista.reduce(
        (acumulador, producto) => acumulador + producto.precio * producto.stock,
        0
    );

    valorInventario.textContent = "Valor total del inventario: $" + valorTotal;
}

// Dibuja en pantalla la lista de productos que recibe
function renderizarProductos(lista) {

    if (lista.length === 0) {
        contenedorProductos.innerHTML = "<p>No hay productos para mostrar.</p>";
        return;
    }

    let html = "";

    lista.forEach((producto) => {
        html += `
            <div class="producto">
                <div>
                    <h3>${producto.nombre}</h3>
                    <p>ID: ${producto.id} | Stock: ${producto.stock}</p>
                    <p>Precio: $${producto.precio}</p>
                </div>
                <div class="acciones">
                    <input type="number" id="cantidad-${producto.id}" class="input-cantidad" value="1">
                    <button id="comprar-${producto.id}">Comprar</button>
                    <button id="eliminar-${producto.id}" class="btn-eliminar">Eliminar</button>
                </div>
            </div>
        `;
    });

    contenedorProductos.innerHTML = html;

    // Los botones recién existen después del innerHTML, por eso los eventos se asignan acá
    lista.forEach((producto) => {
        const btnComprar = document.getElementById("comprar-" + producto.id);
        const btnEliminar = document.getElementById("eliminar-" + producto.id);

        btnComprar.addEventListener("click", () => comprarProducto(producto.id));
        btnEliminar.addEventListener("click", () => eliminarProducto(producto.id));
    });
}

// Actualiza la vista: aplica el buscador por nombre y el precio mínimo, y vuelve a dibujar
function mostrarProductos() {
    const texto = inputBuscador.value.trim().toLowerCase();
    const textoPrecio = inputPrecioMinimo.value.trim();

    let filtrados = productos.filter(
        (producto) => producto.nombre.toLowerCase().includes(texto)
    );

    if (textoPrecio !== "") {
        const precioMinimo = Number(textoPrecio);
        filtrados = filtrados.filter((producto) => producto.precio >= precioMinimo);
    }

    renderizarProductos(filtrados);
    calcularValorInventario(productos);
}


// Gestión de eventos 

// Agrega un producto nuevo con los datos de los inputs
function agregarProducto() {
    const nombre = inputNombre.value.trim();
    const precio = Number(inputPrecio.value);
    const stock = Number(inputStock.value);

    if (nombre === "" || precio <= 0 || stock <= 0 || stock % 1 !== 0) {
        mostrarMensaje("Completá nombre, precio y stock con valores válidos.", "mensaje-error");
        return;
    }

    const nuevoProducto = new Producto("A" + proximoId, nombre, stock, precio);
    proximoId++;

    productos.push(nuevoProducto);

    inputNombre.value = "";
    inputPrecio.value = "";
    inputStock.value = "";

    mostrarMensaje("Se agregó el producto: " + nombre, "mensaje-ok");
    mostrarProductos();
}

// Vende la cantidad indicada del producto
function comprarProducto(id) {
    const producto = productos.find((item) => item.id === id);
    const cantidad = Number(document.getElementById("cantidad-" + id).value);

    if (producto.vender(cantidad)) {
        mostrarMensaje("Compraste " + cantidad + " unidad(es) de " + producto.nombre + ". Stock restante: " + producto.stock, "mensaje-ok");
    } else {
        mostrarMensaje("Cantidad inválida o stock insuficiente.", "mensaje-error");
    }

    mostrarProductos();
}

// Elimina un producto del array
function eliminarProducto(id) {
    const producto = productos.find((item) => item.id === id);
    const indice = productos.indexOf(producto);

    productos.splice(indice, 1);

    mostrarMensaje("Se eliminó el producto: " + producto.nombre, "mensaje-ok");
    mostrarProductos();
}

// Busca un producto por su ID y muestra sus datos en pantalla
function buscarPorId() {
    const idBuscado = inputId.value.trim().toLowerCase();

    const productoEncontrado = productos.find(
        (producto) => producto.id.toLowerCase() === idBuscado
    );

    if (productoEncontrado) {
        mostrarMensaje(
            "Producto encontrado: " + productoEncontrado.nombre +
            " | Stock: " + productoEncontrado.stock +
            " | Precio: $" + productoEncontrado.precio,
            "mensaje-ok"
        );
    } else {
        mostrarMensaje("No existe ningún producto con ese ID.", "mensaje-error");
    }
}

// Aplica el filtro por precio mínimo
function filtrarPorPrecio() {
    const textoPrecio = inputPrecioMinimo.value.trim();

    if (textoPrecio === "") {
        mostrarMensaje("Se quitó el filtro por precio.", "mensaje-ok");
    } else if (Number(textoPrecio) < 0) {
        mostrarMensaje("Ingresá un precio válido.", "mensaje-error");
        return;
    } else {
        mostrarMensaje("Mostrando productos desde $" + textoPrecio, "mensaje-ok");
    }

    mostrarProductos();
}

// Eventos de click
btnAgregar.addEventListener("click", agregarProducto);
btnBuscarId.addEventListener("click", buscarPorId);
btnFiltrar.addEventListener("click", filtrarPorPrecio);

// Evento de teclado: filtra la lista mientras se escribe en el buscador
inputBuscador.addEventListener("keyup", mostrarProductos);


// ===== Inicio =====
mostrarProductos();