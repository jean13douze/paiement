const paymentButtons = document.querySelectorAll(".payment-button");
const resultPanel = document.querySelector(".result-panel");
const paymentOptions = document.querySelector(".payment-options");
const loader = document.querySelector(".loader");
const successMessage = document.querySelector(".success-message");
const successDetail = document.querySelector(".success-detail");
const successSound = document.querySelector("#success-sound");
const soundFallback = document.querySelector(".sound-fallback");
const restartButton = document.querySelector(".restart-button");

let pendingPayment;
let resetTimeout;

function resetDemo() {
  window.clearTimeout(pendingPayment);
  window.clearTimeout(resetTimeout);
  pendingPayment = undefined;
  resetTimeout = undefined;
  paymentButtons.forEach((button) => {
    button.disabled = false;
  });
  resultPanel.hidden = true;
  paymentOptions.hidden = false;
  loader.hidden = true;
  successMessage.hidden = true;
  soundFallback.hidden = true;
  successSound.pause();
  successSound.currentTime = 0;
}

paymentButtons.forEach((button) => {
  button.addEventListener("click", () => {
    paymentButtons.forEach((option) => {
      option.disabled = true;
    });

    successMessage.hidden = true;
    loader.hidden = false;
    resultPanel.hidden = false;
    paymentOptions.hidden = true;

    resetTimeout = window.setTimeout(resetDemo, 10000);
    pendingPayment = window.setTimeout(() => {
      loader.hidden = true;
      successMessage.hidden = false;
      successDetail.textContent = `Paiement de 1,50 € fait avec ${button.dataset.method}.`;
      if (typeof navigator.vibrate === "function") {
        navigator.vibrate(200);
      }
      successSound.currentTime = 0;
      successSound.play().catch(() => {
        soundFallback.hidden = false;
      });
      pendingPayment = undefined;
    }, 1400);
  });
});

restartButton?.addEventListener("click", resetDemo);