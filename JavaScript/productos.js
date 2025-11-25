// ARRAY DE PRODUCTOS
const productos = [
    { id: 1, nombre: "Pan Artesanal", precio: 4.00, img: "img/pan1.jpg" },
    { id: 2, nombre: "Pan Hojaldrado", precio: 5.50, img: "img/pan2.jpeg" },
    { id: 3, nombre: "Pan de Masa Madre", precio: 6.00, img: "img/pan3.jpeg" },
    { id: 4, nombre: "Masa Madre Premium", precio: 7.50, img: "img/pan masa madre.jpeg" },
    { id: 5, nombre: "Pack Familiar", precio: 15.00, img: "img/panadero haciendo masa.jpg" }
];

// CLASE con encapsulamiento
class Producto {
    #stock;
    constructor(id, nombre, precio, img, stock = 10) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.img = img;
        this.#stock = stock;
    }
    obtenerStock() { return this.#stock; }
    reducirStock(cantidad) { if (this.#stock >= cantidad) this.#stock -= cantidad; }
}

// POLIMORFISMO
class ProductoOferta extends Producto {
    constructor(id, nombre, precio, img, stock, descuento) {
        super(id, nombre, precio, img, stock);
        this.descuento = descuento;
    }
    precioFinal() {
        return this.precio - (this.precio * this.descuento);
    }
}

// MAP de productos
const mapaProductos = new Map();
productos.forEach(p => mapaProductos.set(p.id, p));

// Render dinámico
const contenedor = document.getElementById("lista-productos");

productos.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("producto");

    card.innerHTML = `
        <img src="${p.img}">
        <h3>${p.nombre}</h3>
        <p>S/ ${p.precio.toFixed(2)}</p>
        <button class="btn-agregar" data-id="${p.id}">Agregar al carrito</button>
    `;

    contenedor.appendChild(card);
});

// Evento agregar al carrito
document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-agregar")) {
        const id = Number(e.target.dataset.id);

        let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
        carrito.push(mapaProductos.get(id));
        localStorage.setItem("carrito", JSON.stringify(carrito));

        alert("Producto agregado");
    }
});
