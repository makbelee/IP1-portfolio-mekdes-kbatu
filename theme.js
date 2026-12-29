// js/theme.js
const STORAGE_KEY = "ip1_portfolio_theme";
const root = document.documentElement;
const toggleBtn = document.getElementById("theme-toggle");

function readTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) || "light";
  } catch (err) {
    return "light";
  }
}

function writeTheme(theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch (err) {
    // Ignore storage errors in restricted contexts
  }
}

function applyTheme(theme) {
  const next = theme === "dark" ? "dark" : "light";
  root.dataset.theme = next;
  if (toggleBtn) {
    const isDark = next === "dark";
    toggleBtn.setAttribute("aria-pressed", String(isDark));
    toggleBtn.textContent = isDark ? "Light Theme" : "Dark Theme";
  }
}

applyTheme(readTheme());

if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    const current = root.dataset.theme === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    writeTheme(next);
  });
}