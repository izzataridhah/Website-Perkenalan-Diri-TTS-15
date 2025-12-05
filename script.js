// Animasi fade-in saat halaman dimuat
document.addEventListener("DOMContentLoaded", () => {
    const container = document.querySelector(".container");
    container.style.opacity = 0;
    container.style.transition = "opacity 1s ease";

    setTimeout(() => {
        container.style.opacity = 1;
    }, 200);
});

// Toggle Dark Mode
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
}

// Alert tombol salam
function sayHello() {
    alert("Halo! Selamat datang di website perkenalan diri saya 😄");
}
