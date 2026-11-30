(() => {
  const stage = document.querySelector(".theme-stage");
  if (!stage) return;

  const designWidth = 1440;
  const designHeight = 4080;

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
  let autoSwitchTimer = null;
  let hasAutoSwitched = false;
  const renderComparison = (state) => {
    const isAfter = state === "after";
    comparison.classList.toggle("show-after", isAfter);
    beforeTab.setAttribute("aria-selected", String(!isAfter));
    afterTab.setAttribute("aria-selected", String(isAfter));
    beforeState.setAttribute("aria-hidden", String(isAfter));
    afterState.setAttribute("aria-hidden", String(!isAfter));
  };

  [[beforeTab, "before"], [afterTab, "after"]].forEach(([tab, state]) => {
    const selectState = () => {
      selectedState = state;
      renderComparison(selectedState);
    };

    tab.addEventListener("pointerenter", selectState);
    tab.addEventListener("focus", selectState);
    tab.addEventListener("click", selectState);
  });

  const visibilityObserver = new IntersectionObserver(
    ([entry]) => {
      const isFullyVisible = entry.intersectionRatio >= 0.98;

      if (!isFullyVisible) {
        window.clearTimeout(autoSwitchTimer);
        autoSwitchTimer = null;
        return;
      }

      if (hasAutoSwitched || autoSwitchTimer) return;
      autoSwitchTimer = window.setTimeout(() => {
        selectedState = "after";
        renderComparison(selectedState);
        hasAutoSwitched = true;
        autoSwitchTimer = null;
        visibilityObserver.disconnect();
      }, 2000);
    },
    { threshold: [0, 0.98, 1] },
  );

  visibilityObserver.observe(comparison);
})();
