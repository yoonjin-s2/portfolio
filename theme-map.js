(() => {
  const stage = document.querySelector(".theme-stage");
  if (!stage) return;

  const designWidth = 1440;
  const designHeight = 13061;

  const resize = () => {
    const scale = Math.min(1, window.innerWidth / designWidth);
    document.documentElement.style.setProperty("--theme-scale", String(scale));
    stage.style.height = `${designHeight * scale}px`;
  };

  resize();
  window.addEventListener("resize", resize, { passive: true });

  const revealSequences = document.querySelectorAll("[data-reveal-sequence]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealSequences.forEach((sequence) => sequence.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.22, rootMargin: "0px 0px -8% 0px" },
    );
    revealSequences.forEach((sequence) => revealObserver.observe(sequence));
  }

  revealSequences.forEach((sequence) => {
    const toggles = sequence.querySelectorAll(".speech-bubble-toggle");
    toggles.forEach((toggle) => {
      toggle.addEventListener("click", () => {
        const hidden = sequence.classList.toggle("speech-bubbles-hidden");
        toggles.forEach((button) => {
          button.textContent = hidden ? "Show Speech Bubbles" : "Hide Speech Bubbles";
          button.setAttribute("aria-pressed", String(hidden));
        });
      });
    });
  });

  const reorderDemo = document.querySelector("[data-reorder-demo]");
  if (reorderDemo) {
    const draggedCard = reorderDemo.querySelector(".reorder-card-c");
    const returningCard = reorderDemo.querySelector(".reorder-final-first");
    let replayTimer = 0;
    let isReorderVisible = !("IntersectionObserver" in window);

    const clearReplayTimer = () => {
      window.clearTimeout(replayTimer);
      replayTimer = 0;
    };

    const resetReorder = () => {
      reorderDemo.classList.remove("is-returning", "is-reorder-complete", "is-reordering");
    };

    const playForward = () => {
      if (!isReorderVisible) return;
      clearReplayTimer();
      resetReorder();
      void reorderDemo.offsetWidth;
      reorderDemo.classList.add("is-reordering");
    };

    const playReturn = () => {
      if (!isReorderVisible) return;
      reorderDemo.classList.add("is-returning");
    };

    draggedCard?.addEventListener("animationend", (event) => {
      if (event.animationName !== "reorder-card-c") return;
      reorderDemo.classList.add("is-reorder-complete");
      replayTimer = window.setTimeout(playReturn, 1200);
    });

    returningCard?.addEventListener("animationend", (event) => {
      if (event.animationName !== "reorder-return-card-c") return;
      resetReorder();
      replayTimer = window.setTimeout(playForward, 800);
    });

    if (reduceMotion) {
      reorderDemo.classList.add("is-reordering");
      reorderDemo.classList.add("is-reorder-complete");
    } else if (!("IntersectionObserver" in window)) {
      playForward();
    } else {
      const reorderObserver = new IntersectionObserver(
        ([entry]) => {
          isReorderVisible = entry.isIntersecting;
          clearReplayTimer();
          if (!entry.isIntersecting) {
            resetReorder();
            return;
          }
          replayTimer = window.setTimeout(playForward, 350);
        },
        { threshold: 0.65 },
      );
      reorderObserver.observe(reorderDemo);
    }
  }

  const resultVideo = document.querySelector(".creation-result-panel");
  const resultReplay = document.querySelector(".creation-result-replay");
  if (resultVideo && resultReplay) {
    resultReplay.addEventListener("click", () => {
      resultVideo.currentTime = 0;
      const playback = resultVideo.play();
      if (playback?.catch) playback.catch(() => {});
    });
  }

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
