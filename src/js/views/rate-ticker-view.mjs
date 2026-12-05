import { qs } from "../utils/helpers.mjs";

export default class RateTickerView {
  constructor() {
    this.track = qs("#rate-track");
    this.template = qs("#rate-pill");
    this.status = qs("#rates-status");
    this.period = qs("#rates-period");
  }

  render(rates, onPick) {
    this.track.innerHTML = "";
    this.appendCopy(rates, onPick, false);
    this.appendCopy(rates, onPick, true);
    this.track.style.animationDuration = `${rates.length * 3}s`;
  }

  appendCopy(rates, onPick, isCopy) {
    rates.forEach((rate, index) => {
      const clone = this.template.content.cloneNode(true);
      const item = clone.querySelector("li");
      const button = clone.querySelector(".rate-pill");

      button.dataset.index = index;
      button.querySelector(".rate-bank").textContent = rate.bank;
      button.querySelector("strong").textContent =
        `${rate.monthlyRate.toFixed(2)}%`;
      button.addEventListener("click", () =>
        onPick(Number(button.dataset.index)),
      );

      if (isCopy) {
        item.setAttribute("aria-hidden", "true");
        button.tabIndex = -1;
      }
      this.track.appendChild(clone);
    });
  }

  setSelected(index) {
    this.track.querySelectorAll(".rate-pill").forEach((button) => {
      const selected = Number(button.dataset.index) === index;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
  }

  setStatus(text) {
    this.status.textContent = text;
  }

  setPeriod(text) {
    this.period.textContent = text;
  }
}
