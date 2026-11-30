(() => {
  const rotator = document.querySelector("[data-feature-one-overlay-rotator]");
  if (!rotator) return;

  const states = [...rotator.querySelectorAll(".feature-one-overlay")];
  if (states.length < 2) return;

  let activeIndex = 0;
  let timer = null;

  const show = (index) => {
    activeIndex = index % states.length;
    states.forEach((state, stateIndex) => {
      state.classList.toggle("is-active", stateIndex === activeIndex);
    });
    rotator.dataset.featureOneOverlayState = String(activeIndex);
  };

  const stop = () => {
    window.clearInterval(timer);
    timer = null;
  };

  const start = () => {
    stop();
    timer = window.setInterval(() => show(activeIndex + 1), 1000);
  };

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
    else start();
  });

  show(0);
  start();
})();
