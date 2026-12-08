import { qs } from "../utils/helpers.mjs";

export default class BankView {
  constructor() {
    this.list = qs("#bank-list");
    this.template = qs("#bank-card");
    this.searchInput = qs("#bank-search");
    this.sortSelect = qs("#bank-sort");
    this.status = qs("#bank-status");
  }

  getSearchTerm() {
    return this.searchInput.value.trim().toLowerCase();
  }

  getSortOrder() {
    return this.sortSelect.value;
  }

  setStatus(text) {
    this.status.textContent = text;
  }

  /**
   * Renders one <li> per bank from the #bank-card template.
   * TODO: this.list.innerHTML = "";
   *       rates.forEach((rate) => {
   *         const clone = this.template.content.cloneNode(true);
   *         const item = clone.querySelector("li");
   *         clone.querySelector(".bank-name").textContent = rate.bank;
   *         clone.querySelector(".bank-monthly").textContent = `${rate.monthlyRate}% / month`;
   *         clone.querySelector(".bank-yearly").textContent = `${rate.yearlyRate}% / year`;
   *         item.dataset.rate = rate.monthlyRate;        // read back on click
   *         item.dataset.position = rate.position;       // li[data-position="1"] is highlighted in CSS
   *         clone.querySelector(".use-rate").addEventListener("click", () => onUseRate(item.dataset.rate));
   *         this.list.appendChild(clone);
   *       });
   * @param {Array<object>} rates result of BcbService.getVehicleRates()
   * @param {(rate: string) => void} onUseRate callback run when the user clicks "Use"
   */
    render(rates, onUseRate) {
    this.list.innerHTML = "";
    rates.forEach((rate) => {
      const clone = this.template.content.cloneNode(true);
      const item = clone.querySelector("li");
      clone.querySelector(".bank-name").textContent = rate.bank;
      clone.querySelector(".bank-monthly").textContent = `${rate.monthlyRate.toFixed(2)}% / month`;
      clone.querySelector(".bank-yearly").textContent = `${rate.yearlyRate.toFixed(2)}% / year`;
      item.dataset.rate = rate.monthlyRate;
      item.dataset.position = rate.position;
      clone.querySelector(".use-rate").addEventListener("click", () => onUseRate(item.dataset.rate));
      this.list.appendChild(clone);
    });
  }
}
