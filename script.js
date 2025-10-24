// Scroll to top
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = () => {
    scrollBtn.style.display = window.scrollY > 200 ? "block" : "none";
};
scrollBtn.onclick = () => window.scrollTo({ top: 0, behavior: "smooth" });

// Dark mode toggle
const toggle = document.getElementById("modeToggle");
toggle.onclick = () => {
    document.body.classList.toggle("dark-mode");
    toggle.textContent = document.body.classList.contains("dark-mode") ? "☀️" : "🌙";
};

// Pop-up modal on "Get Started"
document.getElementById("getStarted").onclick = () => {
    alert("Welcome to Techify! Let's get started 🚀");
};
