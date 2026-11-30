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

  const comparison = document.querySelector(".theme-redesign-panel");
  const beforeTab = comparison?.querySelector(".before-tab");
  const afterTab = comparison?.querySelector(".after-tab");
  const beforeState = comparison?.querySelector(".theme-before-state");
  const afterState = comparison?.querySelector(".theme-after-state");
  if (!comparison || !beforeTab || !afterTab || !beforeState || !afterState) return;

  let selectedState = "before";
  const renderComparison = (state) => {
    const isAfter = state === "after";
    comparison.classList.toggle("show-after", isAfter);
    beforeTab.setAttribute("aria-selected", String(!isAfter));
    afterTab.setAttribute("aria-selected", String(isAfter));
    beforeState.setAttribute("aria-hidden", String(isAfter));
    afterState.setAttribute("aria-hidden", String(!isAfter));
  };

  [[beforeTab, "before"], [afterTab, "after"]].forEach(([tab, state]) => {
    tab.addEventListener("pointerenter", () => renderComparison(state));
    tab.addEventListener("pointerleave", () => renderComparison(selectedState));
    tab.addEventListener("focus", () => renderComparison(state));
    tab.addEventListener("blur", () => renderComparison(selectedState));
    tab.addEventListener("click", () => {
      selectedState = state;
      renderComparison(selectedState);
    });
  });
})();
