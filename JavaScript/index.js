// Animación de entrada del header
document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector("header");
    header.style.opacity = "0";

    setTimeout(() => {
        header.style.transition = "opacity 1s ease";
        header.style.opacity = "1";
    }, 200);
});

// Evento de scroll
window.addEventListener("scroll", () => {
    const nav = document.querySelector("header");
    if (window.scrollY > 90) {
        nav.style.boxShadow = "0 3px 10px rgba(0,0,0,0.25)";
    } else {
        nav.style.boxShadow = "none";
    }
});

// Evento de teclado
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        alert("Has presionado ESC (Evento de teclado)");
    }
});
