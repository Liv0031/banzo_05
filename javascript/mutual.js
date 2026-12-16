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

  // Flyt carousel-positionen uden animation
  function instantScroll(position) {
    const oldBehavior = slider.style.scrollBehavior;
    const oldSnap = slider.style.scrollSnapType;

    slider.style.scrollBehavior = "auto";
    slider.style.scrollSnapType = "none";

    slider.scrollLeft = position;

    // Tving browseren til at opdatere positionen
    slider.offsetWidth;

    slider.style.scrollSnapType = oldSnap;
    slider.style.scrollBehavior = oldBehavior;
  }

  // Vent indtil scroll faktisk er begyndt og derefter er stoppet
  function waitForScroll() {
    return new Promise((resolve) => {
      let lastPosition = slider.scrollLeft;
      let hasMoved = false;
      let stillFrames = 0;
      let totalFrames = 0;

      function checkScroll() {
        const currentPosition = slider.scrollLeft;

        if (Math.abs(currentPosition - lastPosition) > 0.5) {
          hasMoved = true;
          stillFrames = 0;
        } else if (hasMoved) {
          stillFrames++;
        }

        lastPosition = currentPosition;
        totalFrames++;

        if ((hasMoved && stillFrames >= 6) || totalFrames >= 180) {
          resolve();
          return;
        }

        requestAnimationFrame(checkScroll);
      }

      requestAnimationFrame(checkScroll);
    });
  }

  // Næste
  nextBtn.addEventListener("click", async () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getStep();

    slider.scrollBy({
      left: step,
      behavior: "smooth",
    });

    await waitForScroll();

    const currentPosition = slider.scrollLeft;

    slider.appendChild(slider.firstElementChild);

    instantScroll(currentPosition - step);

    isAnimating = false;
  });

  // Forrige
  prevBtn.addEventListener("click", async () => {
    if (isAnimating) return;
    isAnimating = true;

    const step = getStep();

    instantScroll(slider.scrollLeft + step);

    slider.insertBefore(slider.lastElementChild, slider.firstElementChild);

    slider.scrollBy({
      left: -step,
      behavior: "smooth",
    });

    await waitForScroll();

    isAnimating = false;
  });
}
