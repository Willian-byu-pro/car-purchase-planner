export default class BankController {
  constructor(bcbService, view, state, messages, onUseRate) {
    this.bcb = bcbService;
    this.view = view;
    this.state = state;
    this.messages = messages;
    this.onUseRate = onUseRate;
  }

  init() {
    this.view.searchInput.addEventListener("input", () => this.handleFilter());
    this.view.sortSelect.addEventListener("change", () => this.handleFilter());
    this.loadRates();
  }

  /**
   * TODO: this.view.setStatus("Loading bank rates...");
   *       try { this.state.setRates(await this.bcb.getVehicleRates());
   *             this.handleFilter();
   *             this.view.setStatus(`${rates.length} banks - reference ${rates[0].period}`); }
   *       catch (error) { this.view.setStatus("");
   *             this.messages.show("Bank rates are unavailable right now. You can still type a rate.", "error"); }
   */
  async loadRates() {
    this.view.setStatus("Loading bank rates...");
    try {
      const rates = await this.bcb.getVehicleRates();
      this.state.setRates(rates);
      this.handleFilter();
      this.view.setStatus(`${rates.length} banks · week starting ${rates[0].period}`);
    } catch (error) {
      this.view.setStatus("");
      this.messages.show("Bank rates are unavailable right now. You can still type a rate.", "error");
    }
  }

  /**
   * Applies the search text and the sort order to the rates in appState, then renders.
   * TODO: const term = this.view.getSearchTerm();
   *       const filtered = this.state.getRates().filter((rate) => rate.bank.toLowerCase().includes(term));
   *       const sorted = filtered.slice().sort((a, b) =>
   *         this.view.getSortOrder() === "lowest" ? a.monthlyRate - b.monthlyRate : b.monthlyRate - a.monthlyRate);
   *       this.view.render(sorted, this.onUseRate);
   */
  handleFilter() {
    const term = this.view.getSearchTerm();
    const filtered = this.state.getRates().filter((rate) => rate.bank.toLowerCase().includes(term));
    const sorted = filtered.slice().sort((a, b) => {
      if (this.view.getSortOrder() === "lowest") {
        return a.monthlyRate - b.monthlyRate;
      }
      return b.monthlyRate - a.monthlyRate;
    });
    this.view.render(sorted, this.onUseRate);
  }
}
