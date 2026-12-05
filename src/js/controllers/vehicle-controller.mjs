export default class VehicleController {
  constructor(fipeService, view, state, messages, onPriceFound) {
    this.fipe = fipeService;
    this.view = view;
    this.state = state;
    this.messages = messages;
    this.onPriceFound = onPriceFound;
  }

  init() {
    this.view.brandSelect.addEventListener("change", () =>
      this.handleBrandChange(),
    );
    this.view.modelSelect.addEventListener("change", () =>
      this.handleModelChange(),
    );
    this.view.form.addEventListener("submit", (event) =>
      this.handleSearch(event),
    );
    this.loadBrands();
  }

  /**
   * TODO: try { const brands = await this.fipe.getBrands();
   *             this.view.fillSelect(this.view.brandSelect, brands, "Select a brand"); }
   *       catch (error) { this.messages.show("Could not load the brands. Please refresh the page.", "error"); }
   */
  async loadBrands() {}

  /**
   * TODO: reset model and year selects; setLoading(modelSelect, true);
   *       const models = await this.fipe.getModels(this.view.getSelection().brandId);
   *       fillSelect(modelSelect, models, "Select a model"); on error show a message; finally setLoading(false).
   */
  async handleBrandChange() {}

  /**
   * TODO: same idea with this.fipe.getYears(brandId, modelId) -> fillSelect(yearSelect, years, "Select a year").
   */
  async handleModelChange() {}

  /**
   * TODO: event.preventDefault();
   *       const { brandId, modelId, yearId } = this.view.getSelection();
   *       const details = await this.fipe.getPrice(brandId, modelId, yearId);
   *       this.state.setVehicle(details); this.view.renderVehicle(details);
   *       this.onPriceFound(parseBRL(details.Valor));   // import parseBRL from "../utils/helpers.mjs"
   *       on error: this.messages.show("Could not load the FIPE price. Please try again.", "error").
   * @param {SubmitEvent} event
   */
  async handleSearch(event) {}
}
