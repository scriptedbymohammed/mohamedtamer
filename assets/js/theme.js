(() => {
  const themeKey = "portfolio-theme";
  const root = document.documentElement;
  const savedTheme = localStorage.getItem(themeKey);
  root.dataset.theme = savedTheme === "light" ? "light" : "dark";

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#theme-toggle");
    if (!toggle) return;

    function updateToggle() {
      const isLight = root.dataset.theme === "light";
      const nextTheme = isLight ? "dark" : "light";
      toggle.textContent = `${nextTheme === "light" ? "Light" : "Dark"} mode`;
      toggle.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
    }

    toggle.addEventListener("click", () => {
      const nextTheme = root.dataset.theme === "light" ? "dark" : "light";
      root.dataset.theme = nextTheme;
      localStorage.setItem(themeKey, nextTheme);
      updateToggle();
    });

    updateToggle();
  });
})();
