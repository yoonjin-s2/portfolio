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
          button.setAttribute("aria-pressed", String(!hidden));
        });
      });
    });
  });

  const reorderDemo = document.querySelector("[data-reorder-demo]");
  if (reorderDemo) {
    const draggedCard = reorderDemo.querySelector(".reorder-card-a");
    const returningCard = reorderDemo.querySelector(".reorder-card-a");
    const secondPhotoCard = reorderDemo.querySelector(".reorder-card-b");
    const completedSecondCard = reorderDemo.querySelector(".reorder-final-third");
    const completedDraggedCard = reorderDemo.querySelector(".reorder-final-second");
    const placeLeadCard = reorderDemo.querySelector(".reorder-card-a");
    const modeButtons = reorderDemo.querySelectorAll("[data-reorder-mode]");
    const initialDraggedSource = draggedCard?.getAttribute("src") || "";
    const initialSecondSource = secondPhotoCard?.getAttribute("src") || "";
    const completedDraggedSource = completedDraggedCard?.getAttribute("src") || "";
    const completedSecondSource = completedSecondCard?.getAttribute("src") || "";
    let replayTimer = 0;
    let isReorderVisible = reduceMotion || !("IntersectionObserver" in window);
    let reorderMode = "photos";

    const clearReplayTimer = () => {
      window.clearTimeout(replayTimer);
      replayTimer = 0;
    };

    const showCompletedPhotoCards = () => {
      if (draggedCard && completedDraggedSource) draggedCard.setAttribute("src", completedDraggedSource);
      if (secondPhotoCard && completedSecondSource) secondPhotoCard.setAttribute("src", completedSecondSource);
    };

    const restoreInitialPhotoCards = () => {
      if (draggedCard && initialDraggedSource) draggedCard.setAttribute("src", initialDraggedSource);
      if (secondPhotoCard && initialSecondSource) secondPhotoCard.setAttribute("src", initialSecondSource);
    };

    const resetPhotoReorder = () => {
      reorderDemo.classList.remove("is-returning", "is-reorder-complete", "is-reordering");
      restoreInitialPhotoCards();
    };

    const resetPlaceReorder = () => {
      reorderDemo.classList.remove("is-places-running", "is-places-complete");
    };

    const resetAllReorders = () => {
      resetPhotoReorder();
      resetPlaceReorder();
    };

    const playForward = () => {
      if (!isReorderVisible) return;
      clearReplayTimer();
      resetAllReorders();
      void reorderDemo.offsetWidth;
      reorderDemo.classList.add("is-reordering");
    };

    const playReturn = () => {
      if (!isReorderVisible) return;
      reorderDemo.classList.add("is-returning");
    };

    const playPlaces = () => {
      if (!isReorderVisible) return;
      clearReplayTimer();
      resetAllReorders();
      void reorderDemo.offsetWidth;
      reorderDemo.classList.add("is-places-running");
    };

    const selectReorderMode = (mode) => {
      reorderMode = mode;
      clearReplayTimer();
      resetAllReorders();
      reorderDemo.classList.toggle("is-places-mode", mode === "places");
      reorderDemo.setAttribute(
        "aria-label",
        mode === "places"
          ? "Place photo cards merge into two groups and swap their order"
          : "The first photo is dragged to the center position and then returned to the first position",
      );
      modeButtons.forEach((button) => {
        button.setAttribute("aria-selected", String(button.dataset.reorderMode === mode));
      });
      if (!isReorderVisible) return;
      if (reduceMotion) {
        if (mode === "places") reorderDemo.classList.add("is-places-complete");
        else {
          showCompletedPhotoCards();
          reorderDemo.classList.add("is-reordering", "is-reorder-complete");
        }
        return;
      }
      if (mode === "places") playPlaces();
      else playForward();
    };

    modeButtons.forEach((button) => {
      button.addEventListener("click", () => selectReorderMode(button.dataset.reorderMode));
    });

    draggedCard?.addEventListener("animationend", (event) => {
      if (event.animationName !== "reorder-card-a") return;
      if (reorderMode !== "photos") return;
      showCompletedPhotoCards();
      reorderDemo.classList.add("is-reorder-complete");
      replayTimer = window.setTimeout(playReturn, 1200);
    });

    returningCard?.addEventListener("animationend", (event) => {
      if (event.animationName !== "reorder-return-card-a") return;
      if (reorderMode !== "photos") return;
      selectReorderMode("places");
    });

    placeLeadCard?.addEventListener("animationend", (event) => {
      if (event.animationName !== "reorder-place-card-a") return;
      if (reorderMode !== "places") return;
      reorderDemo.classList.add("is-places-complete");
      replayTimer = window.setTimeout(() => selectReorderMode("photos"), 900);
    });

    if (reduceMotion) {
      showCompletedPhotoCards();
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
            resetAllReorders();
            return;
          }
          replayTimer = window.setTimeout(() => {
            if (reorderMode === "places") playPlaces();
            else playForward();
          }, 350);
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
