const root = document.documentElement;

// Theme toggle: follows the system until the visitor chooses.
const toggle = document.querySelector(".theme");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme || (systemDark.matches ? "dark" : "light")) === "dark";
const sync = () => {
  const next = isDark() ? "Light" : "Dark";
  toggle.textContent = next;
  toggle.setAttribute("aria-label", `${next} theme: switch`);
};
toggle.hidden = false;
sync();
systemDark.addEventListener("change", sync);
toggle.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) { /* private mode */ }
  sync();
});

// Mobile menu: close on outside click, link click or Escape.
const menu = document.querySelector(".menu");
document.addEventListener("click", event => {
  if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false;
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.open) {
    menu.open = false;
    menu.querySelector("summary").focus();
  }
});

// Publication theme filter.
const filter = document.querySelector(".filter");
if (filter) {
  filter.hidden = false;
  const status = document.querySelector(".filter-count");
  const apply = key => {
    let shown = 0;
    document.querySelectorAll(".pub").forEach(pub => {
      pub.hidden = Boolean(key) && !pub.dataset.topics.split(" ").includes(key);
      if (!pub.hidden) shown += 1;
    });
    document.querySelectorAll(".pub-section").forEach(section => {
      section.hidden = !section.querySelector(".pub:not([hidden])");
    });
    filter.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
    status.textContent = key ? `Showing ${shown} publications in this theme.` : "";
  };
  filter.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (button) apply(button.dataset.filter);
  });
  // A direct link to a filtered-out entry clears the filter.
  addEventListener("hashchange", () => apply(""));
}
