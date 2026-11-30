(() => {
  const targets = document.querySelectorAll([
    ".meal-overview > h2",
    ".meal-overview > p",
    ".meal-research > h2",
    ".meal-research-copy .research-intro",
    ".meal-research-copy .research-body > p",
    ".consumer-findings article > h3",
    ".consumer-findings article > p",
    ".creator-affinity-current > h3",
    ".creator-affinity-current > p",
    ".research-benchmark > h3",
    ".research-benchmark > p",
    ".meal-strategy > h2",
    ".strategy-grid > article",
    ".meal-wireframe > h2",
    ".meal-wireframe > p",
    ".meal-features > h2",
    ".feature-copy-exact",
    ".feature-card-copy"
  ].join(","));

  if (!targets.length) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  targets.forEach((target) => target.classList.add("meal-reveal"));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { rootMargin: "0px 0px -12%", threshold: 0.12 });

  targets.forEach((target) => observer.observe(target));
})();
