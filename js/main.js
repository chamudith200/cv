"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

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
