const glow = document.querySelector(".glow");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (glow && finePointer.matches && !reduceMotion.matches) {
  let frame = 0;
  let x = 0;
  let y = 0;

  window.addEventListener("pointermove", (event) => {
    x = event.clientX;
    y = event.clientY;
    if (frame) return;
    frame = requestAnimationFrame(() => {
      glow.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      glow.classList.add("is-on");
      frame = 0;
    });
  });

  document.addEventListener("pointerleave", () => {
    glow.classList.remove("is-on");
  });
}
