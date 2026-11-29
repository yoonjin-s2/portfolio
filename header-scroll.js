(() => {
  const header = document.querySelector("[data-scroll-header]");
  if (!header) return;

  let previousY = Math.max(0, window.scrollY);
  let ticking = false;

  const revealHeader = () => header.classList.remove("is-hidden");
  const hideHeader = () => header.classList.add("is-hidden");

  const updateHeader = () => {
    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - previousY;
    const atTop = currentY < 24;

    header.classList.toggle("is-at-top", atTop);

    if (atTop) {
      revealHeader();
    } else if (delta < 0) {
      revealHeader();
    } else if (delta > 0 && currentY > 96) {
      hideHeader();
    }

    previousY = currentY;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });

  window.addEventListener("wheel", (event) => {
    if (window.scrollY > 24 && event.deltaY < 0) revealHeader();
  }, { passive: true });

  updateHeader();
})();
