import { buildBreakdown } from "../models/financing.mjs";
import { compareSaveVsFinance } from "../models/comparison.mjs";

export default class SimulatorController {
  constructor(view, state, messages) {
    this.view = view;
    this.state = state;
    this.messages = messages;
  }

  init() {
    this.view.form.addEventListener("submit", (event) =>
      this.handleSubmit(event),
    );
  }

  /**
   * TODO: event.preventDefault();
   *       if (!this.view.validate()) { this.messages.show("Please check the highlighted fields.", "error"); return; }
   *       const values = this.view.getValues();
   *       const breakdown = buildBreakdown(values.price, values.downPayment, values.monthlyRate, values.months);
   *       const comparison = compareSaveVsFinance(breakdown, values.monthlySaving);
   *       this.state.setSimulation({ breakdown, comparison });
   *       this.view.renderResults(breakdown, comparison);
   *       (import buildBreakdown from "../models/financing.mjs" and compareSaveVsFinance from "../models/comparison.mjs")
   * @param {SubmitEvent} event
   */
    handleSubmit(event) {
    event.preventDefault();
    if (!this.view.validate()) {
      this.messages.show("Please check the highlighted fields.", "error");
      return;
    }
    const values = this.view.getValues();
    const breakdown = buildBreakdown(values.price, values.downPayment, values.monthlyRate, values.months);
    const comparison = compareSaveVsFinance(breakdown, values.monthlySaving);
    this.state.setSimulation({ breakdown, comparison });
    this.view.renderResults(breakdown, comparison);
  }

  setPrice(price) {
    this.view.setPrice(price);
  }

  setRate(rate) {
    this.view.setRate(rate);
    this.messages.show(
      `Rate ${rate}% per month sent to the simulator.`,
      "success",
    );
  }
}
