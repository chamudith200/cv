"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  if ("IntersectionObserver" in window) {
    // Mark the project in the middle of the screen. CSS only shows this on
    // touch screens and narrow windows; with a mouse, hover does the job.
    const projects = document.querySelectorAll(".project");
    const projectObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          entry.target.classList.toggle("is-current", entry.isIntersecting);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    projects.forEach((p) => projectObserver.observe(p));

    // Mark section labels while they're pinned to the top of the screen.
    // A pinned label sits at top: 0, so it's cut by the -1px root margin.
    const labels = document.querySelectorAll(".block__label");
    const labelObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const stuck =
            entry.intersectionRatio < 1 && entry.boundingClientRect.top < 1;
          entry.target.classList.toggle("is-stuck", stuck);
        }
      },
      { rootMargin: "-1px 0px 0px 0px", threshold: [1] }
    );
    labels.forEach((l) => labelObserver.observe(l));
  }

  // The copy button stays hidden unless the Clipboard API is available
  // (it needs a secure context: https or localhost).
  const button = document.querySelector(".copy");
  if (!button || !navigator.clipboard || !window.isSecureContext) return;

  button.hidden = false;
  let timer;

  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = "copied";
    } catch {
      button.textContent = "couldn't copy";
    }
    clearTimeout(timer);
    timer = setTimeout(() => {
      button.textContent = "copy";
    }, 1600);
  });
});
