// js/nav.js
const navToggle = document.querySelector(".nav__toggle");
const navList = document.getElementById("nav-list");

function setMenuState(open) {
  if (!navToggle || !navList) return;
  navToggle.setAttribute("aria-expanded", String(open));
  navList.classList.toggle("nav__list--open", open);
}

if (navToggle && navList) {
  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true";
    setMenuState(!expanded);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setMenuState(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) setMenuState(false);
  });
}