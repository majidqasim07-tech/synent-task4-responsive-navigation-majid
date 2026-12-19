const menuToggle = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#primary-navigation");
const dropdown = document.querySelector(".nav-dropdown");
const dropdownToggle = document.querySelector(".dropdown-toggle");

document.querySelector("#year").textContent = new Date().getFullYear();

function closeNavigation(restoreFocus = false) {
  if (!menuToggle || !navigation) return;
  menuToggle.setAttribute("aria-expanded", "false");
  navigation.classList.remove("is-open");
  if (dropdown && dropdownToggle) {
    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }
  if (restoreFocus) menuToggle.focus();
}

menuToggle?.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  navigation.classList.toggle("is-open", isOpen);
  if (!isOpen && dropdown && dropdownToggle) {
    dropdown.classList.remove("open");
    dropdownToggle.setAttribute("aria-expanded", "false");
  }
});

dropdownToggle?.addEventListener("click", () => {
  const isOpen = dropdownToggle.getAttribute("aria-expanded") !== "true";
  dropdownToggle.setAttribute("aria-expanded", String(isOpen));
  dropdown.classList.toggle("open", isOpen);
});

navigation?.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", () => closeNavigation());
});

document.addEventListener("click", (event) => {
  if (dropdown && !dropdown.contains(event.target)) {
    dropdown.classList.remove("open");
    dropdownToggle?.setAttribute("aria-expanded", "false");
  }
  if (navigation && menuToggle && !navigation.contains(event.target) && !menuToggle.contains(event.target)) {
    closeNavigation();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const menuWasOpen = menuToggle?.getAttribute("aria-expanded") === "true";
    const dropdownWasOpen = dropdownToggle?.getAttribute("aria-expanded") === "true";
    if (menuWasOpen || dropdownWasOpen) closeNavigation(menuWasOpen);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 700) closeNavigation();
});