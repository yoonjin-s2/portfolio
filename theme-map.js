(() => {
  const stage = document.querySelector(".theme-stage");
  if (!stage) return;

  const designWidth = 1440;
  const designHeight = 4000;

  const resize = () => {
    const scale = Math.min(1, window.innerWidth / designWidth);
    document.documentElement.style.setProperty("--theme-scale", String(scale));
    stage.style.height = `${designHeight * scale}px`;
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });
})();
