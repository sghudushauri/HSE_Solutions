const button = document.querySelector(".menu-toggle");
const navigation = document.getElementById("primary-navigation");
const bar = button && button.closest(".bar");
const header = bar && bar.closest("header");

if (!button || !navigation || !bar || !header) {
  throw new Error("The mobile navigation controls are missing.");
}

const setMenuOpen = (isOpen) => {
  button.setAttribute("aria-expanded", String(isOpen));
  button.setAttribute("aria-label", isOpen ? button.dataset.closeLabel : button.dataset.openLabel);
  bar.classList.toggle("menu-open", isOpen);
  header.classList.toggle("menu-open", isOpen);
};

button.addEventListener("click", () => {
  setMenuOpen(button.getAttribute("aria-expanded") !== "true");
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

document.addEventListener("click", (event) => {
  if (!bar.contains(event.target)) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    button.focus();
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 1040) {
    setMenuOpen(false);
  }
});
