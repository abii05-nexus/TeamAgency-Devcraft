const ThemeState = {
  get current() {
    return document.documentElement.getAttribute("data-theme") || "dark";
  },
  set current(val) {
    document.documentElement.setAttribute("data-theme", val);
    localStorage.setItem("theme", val);
  },
  toggle() {
    const next = this.current === "dark" ? "light" : "dark";
    this.current = next;
    return next;
  }
};
