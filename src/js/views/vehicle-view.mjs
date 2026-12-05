import { qs } from "../utils/helpers.mjs";

export default class VehicleView {
  constructor() {
    this.form = qs("#vehicle-form");
    this.brandSelect = qs("#brand");
    this.modelSelect = qs("#model");
    this.yearSelect = qs("#year");
    this.card = qs("#vehicle-card");
  }

  getSelection() {
    return {
      brandId: this.brandSelect.value,
      modelId: this.modelSelect.value,
      yearId: this.yearSelect.value,
    };
  }

  /**
   * Replaces the options of a <select> with a placeholder plus one <option> per item.
   * TODO: select.innerHTML = `<option value="">${placeholder}</option>`;
   *       items.forEach((item) => { const option = document.createElement("option");
   *         option.value = item.codigo; option.textContent = item.nome; select.appendChild(option); });
   *       select.disabled = false;
   * @param {HTMLSelectElement} select
   * @param {Array<{ codigo: string | number, nome: string }>} items
   * @param {string} placeholder
   */
  fillSelect(select, items, placeholder) {}

  /**
   * Leaves only the placeholder and disables the select (used when the brand or model changes).
   * TODO: select.innerHTML = `<option value="">${placeholder}</option>`; select.disabled = true;
   * @param {HTMLSelectElement} select
   * @param {string} placeholder
   */
  resetSelect(select, placeholder) {}

  /**
   * TODO: select.classList.toggle("loading", isLoading); select.disabled = isLoading;
   * @param {HTMLSelectElement} select
   * @param {boolean} isLoading
   */
  setLoading(select, isLoading) {}

  /**
   * Fills #vehicle-card and reveals it (the "visible" class triggers the fade-up animation).
   * TODO: this.card.querySelector(".vehicle-name").textContent = `${details.Marca} ${details.Modelo} ${details.AnoModelo}`;
   *       ".vehicle-price" <- details.Valor;
   *       ".vehicle-meta"  <- `${details.Combustivel} - FIPE ${details.CodigoFipe} - ${details.MesReferencia}`;
   *       this.card.classList.add("visible");
   * @param {object} details FIPE price details
   */
  renderVehicle(details) {}
}
