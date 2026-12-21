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

const specialsList = document.querySelector("#specials-list");

function renderSpecials(specials) {
  specialsList.replaceChildren();

  if (specials.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "specials-message";
    emptyMessage.textContent = "This week's specials will be announced soon.";
    specialsList.append(emptyMessage);
    return;
  }

  specials.forEach((special, index) => {
    const card = document.createElement("article");
    card.className = "bake-card";

    const cardTop = document.createElement("div");
    cardTop.className = "bake-card-top";

    const number = document.createElement("div");
    number.className = "bake-number";
    number.textContent = String(index + 1).padStart(2, "0");
    cardTop.append(number);

    if (special.soldOut) {
      const badge = document.createElement("span");
      badge.className = "sold-out-badge";
      badge.textContent = "Sold out";
      cardTop.append(badge);
    }

    const content = document.createElement("div");
    const name = document.createElement("h3");
    name.textContent = special.name;
    const description = document.createElement("p");
    description.textContent = special.description;
    content.append(name, description);
    card.append(cardTop, content);
    specialsList.append(card);
  });
}

async function loadSpecials() {
  try {
    const response = await fetch("./specials.json", { cache: "no-cache" });
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const specials = await response.json();
    if (!Array.isArray(specials)) {
      throw new TypeError("specials.json must contain an array");
    }

    specials.forEach((special, index) => {
      if (
        !special ||
        typeof special.name !== "string" ||
        !special.name.trim() ||
        typeof special.description !== "string" ||
        typeof special.soldOut !== "boolean"
      ) {
        throw new TypeError(`Special ${index + 1} must have a name, description, and soldOut boolean`);
      }
    });

    renderSpecials(specials);
    specialsList.setAttribute("aria-busy", "false");
  } catch (error) {
    console.error("Could not load this week's specials:", error);
    const errorMessage = document.createElement("p");
    errorMessage.className = "specials-message error";
    errorMessage.textContent = "This week's specials couldn't be loaded. Please try again later.";
    specialsList.replaceChildren(errorMessage);
    specialsList.setAttribute("aria-busy", "false");
  }
}

loadSpecials();

document.querySelector("#year").textContent = new Date().getFullYear();
