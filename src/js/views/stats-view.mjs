import { qs, translateFipeMonth } from "../utils/helpers.mjs";

export default class StatsView {
  constructor() {
    this.brands = qs("#stat-brands");
    this.banks = qs("#stat-banks");
    this.rates = qs("#stat-rates");
    this.month = qs("#stat-month");
  }

  setBrands(count) {
    this.brands.textContent = count;
  }

  setRates(summary) {
    this.banks.textContent = summary.count;
    this.rates.textContent = `${summary.min.toFixed(2)}% to ${summary.max.toFixed(2)}%`;
  }

  setMonth(reference) {
    this.month.textContent = translateFipeMonth(reference);
  }
}
