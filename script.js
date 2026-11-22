const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const nav = document.querySelector(".nav");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector(".sr-only").textContent = "Open menu";
  navLinks.classList.remove("open");
}

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.querySelector(".sr-only").textContent = isOpen ? "Open menu" : "Close menu";
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navLinks.classList.contains("open")) {
    closeMenu();
    menuButton.focus();
  }
});

document.addEventListener("pointerdown", (event) => {
  if (navLinks.classList.contains("open") && !nav.contains(event.target)) {
    closeMenu();
  }
});

document.querySelector("#year").textContent = new Date().getFullYear();
