(() => {
  const header = document.querySelector("[data-scroll-header]");
  if (!header) return;

  let previousY = Math.max(0, window.scrollY);
  let direction = 0;
  let distance = 0;
  let ticking = false;

  const updateHeader = () => {
    const currentY = Math.max(0, window.scrollY);
    const delta = currentY - previousY;
    const atTop = currentY < 24;
    const nextDirection = Math.sign(delta);

    if (nextDirection && nextDirection !== direction) {
      direction = nextDirection;
      distance = 0;
    }

    distance += Math.abs(delta);

    header.classList.toggle("is-at-top", atTop);

    if (atTop) {
      header.classList.remove("is-hidden");
    } else if (direction > 0 && distance >= 10 && currentY > 96) {
      header.classList.add("is-hidden");
    } else if (direction < 0 && distance >= 4) {
      header.classList.remove("is-hidden");
    }

    previousY = currentY;
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateHeader);
  }, { passive: true });

  updateHeader();
})();
