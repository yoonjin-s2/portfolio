(() => {
  const panel = document.querySelector(".solution-motion");
  if (!panel) return;

  if (!("IntersectionObserver" in window)) {
    panel.classList.add("is-active");
    return;
  }

  const observer = new IntersectionObserver(([entry]) => {
    panel.classList.toggle("is-active", entry.isIntersecting && entry.intersectionRatio >= 0.35);
  }, { threshold: [0, 0.35] });

  observer.observe(panel);
})();
