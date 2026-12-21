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

const portrait = document.querySelector(".photo img");
if (portrait) {
  const showMonogram = () => { portrait.hidden = true; };
  portrait.addEventListener("error", showMonogram);
  if (portrait.complete && !portrait.naturalWidth) showMonogram();
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("arriving");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".spread > h2").forEach(heading => observer.observe(heading));
}
