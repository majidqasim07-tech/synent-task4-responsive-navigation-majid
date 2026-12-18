const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const dropdown = document.querySelector(".nav-dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");

document.querySelector("#year").textContent = new Date().getFullYear();

function closeMenu({ returnFocus = false } = {}) {
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  dropdown.classList.remove("open");
  dropdownToggle.setAttribute("aria-expanded", "false");
  if (returnFocus) menuToggle.focus();
}

menuToggle.addEventListener("click", () => {
  const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(willOpen));
  navigation.classList.toggle("is-open", willOpen);
  if (!willOpen) closeMenu();
});

dropdownToggle.addEventListener("click", () => {
  const willOpen = dropdownToggle.getAttribute("aria-expanded") !== "true";
  dropdownToggle.setAttribute("aria-expanded", String(willOpen));
  dropdown.classList.toggle("open", willOpen);
});

navigation.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => closeMenu());
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const menuWasOpen = menuToggle.getAttribute("aria-expanded") === "true";
    const dropdownWasOpen = dropdownToggle.getAttribute("aria-expanded") === "true";
    if (menuWasOpen || dropdownWasOpen) closeMenu({ returnFocus: menuWasOpen });
  }
});

document.addEventListener("click", (event) => {
  if (!dropdown.contains(event.target)) {
    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 780) closeMenu();
});