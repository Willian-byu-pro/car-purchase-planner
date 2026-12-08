import { parseBRL } from "../utils/helpers.mjs";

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



  /** Loads the list of car brands into the brand select element */
  async loadBrands() {
    try {
      const brands = await this.fipe.getBrands();
      this.view.fillSelect(this.view.brandSelect, brands, "Select a brand");
    } catch (error) {
      this.messages.show("Could not load the brands. Please refresh the page.", "error");
    }
  }


  async handleBrandChange() {
    const brandId = this.view.getSelection().brandId;
    this.view.resetSelect(this.view.modelSelect, "Select a brand first");
    this.view.resetSelect(this.view.yearSelect, "Select a model first");
    if (!brandId) {
      return;
    }
    this.view.setLoading(this.view.modelSelect, true);
    try {
      const models = await this.fipe.getModels(brandId);
      this.view.setLoading(this.view.modelSelect, false);
      this.view.fillSelect(this.view.modelSelect, models, "Select a model");
    } catch (error) {
      this.view.setLoading(this.view.modelSelect, false);
      this.view.resetSelect(this.view.modelSelect, "Select a brand first");
      this.messages.show("Could not load the models. Please try again.", "error");
    }
  }


  async handleModelChange() {
    const selection = this.view.getSelection();
    this.view.resetSelect(this.view.yearSelect, "Select a model first");
    if (!selection.modelId) {
      return;
    }
    this.view.setLoading(this.view.yearSelect, true);
    try {
      const years = await this.fipe.getYears(selection.brandId, selection.modelId);
      this.view.setLoading(this.view.yearSelect, false);
      this.view.fillSelect(this.view.yearSelect, years, "Select a year");
    } catch (error) {
      this.view.setLoading(this.view.yearSelect, false);
      this.view.resetSelect(this.view.yearSelect, "Select a model first");
      this.messages.show("Could not load the years. Please try again.", "error");
    }
  }

  /**
   * @param {SubmitEvent} event
   */
  async handleSearch(event) {
    event.preventDefault();
    const selection = this.view.getSelection();
    try {
      const details = await this.fipe.getPrice(selection.brandId, selection.modelId, selection.yearId);
      this.state.setVehicle(details);
      this.view.renderVehicle(details);
      this.onPriceFound(parseBRL(details.Valor));
    } catch (error) {
      this.messages.show("Could not load the FIPE price. Please try again.", "error");
    }
  }
}
