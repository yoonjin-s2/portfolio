(() => {
  const flow = document.querySelector("[data-editor-flow]");
  if (!flow) return;

  const prefixNode = flow.querySelector("[data-editor-prefix]");
  const boldNode = flow.querySelector("[data-editor-bold]");
  const suffixNode = flow.querySelector("[data-editor-suffix]");
  const weightNode = flow.querySelector("[data-editor-weight]");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const wait = (duration) => new Promise((resolve) => window.setTimeout(resolve, duration));

  const copy = {
    prefix: "I’m having ",
    bold: "Mexican food",
    suffix: " for lunch today!",
  };

  let runId = 0;
  let isVisible = false;

  const renderWeight = (mode, pressed = false) => {
    const isBoldAction = mode === "bold";
    weightNode.innerHTML = `<b>${isBoldAction ? "B" : "L"}</b> ${isBoldAction ? "Bold" : "Light"}`;
    weightNode.classList.toggle("is-pressed", pressed);
  };

  const setFinalState = () => {
    prefixNode.textContent = copy.prefix;
    boldNode.textContent = copy.bold;
    suffixNode.textContent = copy.suffix;
    renderWeight("bold");
    flow.classList.add("is-complete");
  };

  const typeInto = async (node, text, currentRun) => {
    node.textContent = "";
    for (const character of text) {
      if (currentRun !== runId || !isVisible) return false;
      node.textContent += character;
      await wait(character === " " ? 72 : 105);
    }
    return true;
  };

  const play = async () => {
    const currentRun = ++runId;
    flow.classList.remove("is-complete");
    prefixNode.textContent = "";
    boldNode.textContent = "";
    suffixNode.textContent = "";
    renderWeight("bold");
    await wait(450);

    if (!(await typeInto(prefixNode, copy.prefix, currentRun))) return;
    await wait(350);
    renderWeight("bold", true);
    await wait(420);
    renderWeight("light");
    await wait(180);

    if (!(await typeInto(boldNode, copy.bold, currentRun))) return;
    await wait(420);
    renderWeight("light", true);
    await wait(420);
    renderWeight("bold");
    await wait(180);

    if (!(await typeInto(suffixNode, copy.suffix, currentRun))) return;
    flow.classList.add("is-complete");
    await wait(2200);
    if (currentRun === runId && isVisible) play();
  };

  const updateMotionPreference = () => {
    runId += 1;
    if (reducedMotion.matches) setFinalState();
    else if (isVisible) play();
  };

  const observer = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
    runId += 1;
    if (!isVisible) return;
    if (reducedMotion.matches) setFinalState();
    else play();
  }, { threshold: 0.35 });

  observer.observe(flow);
  reducedMotion.addEventListener?.("change", updateMotionPreference);
})();
