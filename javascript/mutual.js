const slider = document.querySelector("#sidesSlider");
const nextBtn = document.querySelector("#nextBtn");
const prevBtn = document.querySelector("#prevBtn");

if (slider && nextBtn && prevBtn) {
  let isAnimating = false;

  function getStep() {
    const item = slider.querySelector(".food-item");
    const gap = parseFloat(getComputedStyle(slider).gap) || 0;
    return item.getBoundingClientRect().width + gap;
  }

  function waitForScroll() {
    return new Promise((resolve) => {
      let lastPosition = slider.scrollLeft;
      let stillFrames = 0;

      function checkScroll() {
        if (Math.abs(slider.scrollLeft - lastPosition) < 0.5) {
          stillFrames++;
        } else {
          stillFrames = 0;
        }

        lastPosition = slider.scrollLeft;

        if (stillFrames >= 3) {
          resolve();
        } else {
          requestAnimationFrame(checkScroll);
        }
      }

      requestAnimationFrame(checkScroll);
    });
  }

  nextBtn.addEventListener("click", async () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getStep();

    slider.scrollBy({
      left: step,
      behavior: "smooth",
    });

    await waitForScroll();

    slider.appendChild(slider.firstElementChild);
    slider.scrollLeft -= step;

    isAnimating = false;
  });

  prevBtn.addEventListener("click", async () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getStep();

    slider.insertBefore(slider.lastElementChild, slider.firstElementChild);

    slider.scrollLeft += step;

    slider.scrollBy({
      left: -step,
      behavior: "smooth",
    });

    await waitForScroll();

    isAnimating = false;
  });
}
