import { qs } from "../utils/helpers.mjs";

export default class SimulatorView {
  constructor() {
    this.form = qs("#simulator-form");
    this.priceInput = qs("#price");
    this.downPaymentInput = qs("#down-payment");
    this.rateInput = qs("#rate");
    this.monthsInput = qs("#months");
    this.savingInput = qs("#saving");
    this.results = qs("#results");
  }

  getValues() {
    return {
      price: Number(this.priceInput.value),
      downPayment: Number(this.downPaymentInput.value),
      monthlyRate: Number(this.rateInput.value),
      months: Number(this.monthsInput.value),
      monthlySaving: Number(this.savingInput.value),
    };
  }

  setPrice(price) {
    this.priceInput.value = price;
  }

  setRate(rate) {
    this.rateInput.value = rate;
  }

  /**
   * Runs the HTML validation plus one custom rule: the down payment must be lower than the price.
   * TODO: const { price, downPayment } = this.getValues();
   *       this.downPaymentInput.setCustomValidity(downPayment >= price ? "Down payment must be lower than the car price." : "");
   *       return this.form.checkValidity();
   * @returns {boolean}
   */
  validate() {
    return false;
  }

  /**
   * Fills #results and reveals it. Use formatBRL() from utils/helpers.mjs for money.
   * TODO: #installment, #financed-amount, #total-paid, #total-interest, #final-price <- breakdown values;
   *       bars: #bar-price style.width = "100%"; #bar-total style.width = `${(breakdown.finalPrice / breakdown.price) * 100}%`
   *             (cap the price bar at 100% when the total is larger: price / finalPrice);
   *       #comparison <- sentence built from comparison (monthsToSave, interestAvoided, verdict);
   *       this.results.classList.remove("visible"); then add it again so the animation replays.
   * @param {object} breakdown result of buildBreakdown()
   * @param {object} comparison result of compareSaveVsFinance()
   */
  renderResults(breakdown, comparison) {}
}
