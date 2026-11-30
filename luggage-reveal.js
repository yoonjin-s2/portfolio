(() => {
  const targets = document.querySelectorAll([
    ".lugg-label",
    ".background-copy",
    ".research-copy",
    ".method-text",
    ".exploration-copy-main",
    ".solution-copy",
    ".detail-copy",
    ".mockup-copy"
  ].join(","));

  if (!targets.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  targets.forEach((target) => target.classList.add("lugg-reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12%", threshold: 0.12 });

  targets.forEach((target) => observer.observe(target));
})();
