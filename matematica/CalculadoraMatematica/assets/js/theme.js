const THEME_KEY = "app_theme";
const COLOR_KEY = "app_color";

const COLORS = {
  blue: {
    name: "Azul",
    primary: "#3b82f6",
    primaryDark: "#2563eb",
    secondary: "#0ea5e9",
  },
  purple: {
    name: "Roxo",
    primary: "#a855f7",
    primaryDark: "#9333ea",
    secondary: "#8b5cf6",
  },
  red: {
    name: "Vermelho",
    primary: "#f16363",
    primaryDark: "#e56b46",
    secondary: "#dc2626",
  },
  green: {
    name: "Verde",
    primary: "#10b981",
    primaryDark: "#059669",
    secondary: "#34d399",
  },
  orange: {
    name: "Laranja",
    primary: "#f97316",
    primaryDark: "#ea580c",
    secondary: "#fb923c",
  },
};

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  const savedColor = localStorage.getItem(COLOR_KEY) || "blue";

  applyTheme(savedTheme);
  applyColor(savedColor);

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", toggleTheme);
    updateThemeToggle(savedTheme);
  }

  const colorBtns = document.querySelectorAll(".color-btn");
  colorBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const color = e.target.dataset.theme;
      applyColor(color);
    });
  });
  applyColor(savedColor);
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.classList.add("dark-mode");
  } else {
    document.documentElement.classList.remove("dark-mode");
  }
  localStorage.setItem(THEME_KEY, theme);
}

function applyColor(colorName) {
  const color = COLORS[colorName];
  if (!color) return;

  document.documentElement.style.setProperty("--primary", color.primary);
  document.documentElement.style.setProperty(
    "--primary-dark",
    color.primaryDark,
  );
  document.documentElement.style.setProperty("--secondary", color.secondary);

  localStorage.setItem(COLOR_KEY, colorName);

  const colorBtns = document.querySelectorAll(".color-btn");
  colorBtns.forEach((btn) => {
    btn.classList.remove("active");
    if (btn.dataset.theme === colorName) {
      btn.classList.add("active");
    }
  });
}

function toggleTheme() {
  const isDark = document.documentElement.classList.contains("dark-mode");
  const newTheme = isDark ? "light" : "dark";
  applyTheme(newTheme);
  updateThemeToggle(newTheme);
}

function updateThemeToggle(theme) {
  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  }
}

document.addEventListener("DOMContentLoaded", initTheme);
