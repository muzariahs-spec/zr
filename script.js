// Fade-in scroll animation
const elems = document.querySelectorAll(".fade");

function fadeIn() {
    elems.forEach(el => {
        const rect = el.getBoundingClientRect().top;
        if (rect < window.innerHeight - 50) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", fadeIn);
window.addEventListener("load", fadeIn);

// WA button
function chatWA() {
    window.open("https://wa.me/6281234567890", "_blank");
}
