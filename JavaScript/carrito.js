let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

const cuerpoTabla = document.querySelector("#tablaCarrito tbody");
const totalCarrito = document.getElementById("totalCarrito");

function mostrarCarrito() {
    cuerpoTabla.innerHTML = "";
    let total = 0;

    carrito.forEach((item, index) => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${item.nombre}</td>
            <td>S/ ${item.precio.toFixed(2)}</td>
            <td>1</td>
            <td>S/ ${item.precio.toFixed(2)}</td>
            <td><button class="btn-eliminar" data-index="${index}">X</button></td>
        `;

        total += item.precio;
        cuerpoTabla.appendChild(fila);
    });

    totalCarrito.textContent = total.toFixed(2);
}

document.addEventListener("click", (e) => {
    if (e.target.classList.contains("btn-eliminar")) {
        const index = e.target.dataset.index;
        carrito.splice(index, 1);

        localStorage.setItem("carrito", JSON.stringify(carrito));
        mostrarCarrito();
    }
});

mostrarCarrito();
