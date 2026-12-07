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
    
  /** slect any options to show in screen to users */
  fillSelect(select, items, placeholder) {
    select.innerHTML = `<option value="">${placeholder}</option>`;
    items.forEach((item) => {
      const option = document.createElement("option");
      option.value = item.codigo;
      option.textContent = item.nome;
      select.appendChild(option);
    });
    select.disabled = false;
  }

  /**
   * Leaves only the placeholder and disables the select (used when the brand or model changes).
   * TODO: select.innerHTML = `<option value="">${placeholder}</option>`; select.disabled = true;
   * @param {HTMLSelectElement} select
   * @param {string} placeholder
   */
  /** resets the select element with a placeholder and disables it */
  resetSelect(select, placeholder) {
    select.innerHTML = `<option value="">${placeholder}</option>`;
    select.disabled = true;
  }

  /**
   * TODO: select.classList.toggle("loading", isLoading); select.disabled = isLoading;
   * @param {HTMLSelectElement} select
   * @param {boolean} isLoading
   */
  /** sets the loading state of the select element */
  setLoading(select, isLoading) {
    select.classList.toggle("loading", isLoading);
    select.disabled = isLoading;
  }

  /**
   * Fills #vehicle-card and reveals it (the "visible" class triggers the fade-up animation).
   * TODO: this.card.querySelector(".vehicle-name").textContent = `${details.Marca} ${details.Modelo} ${details.AnoModelo}`;
   *       ".vehicle-price" <- details.Valor;
   *       ".vehicle-meta"  <- `${details.Combustivel} - FIPE ${details.CodigoFipe} - ${details.MesReferencia}`;
   *       this.card.classList.add("visible");
   * @param {object} details FIPE price details
   */
  /** renders the vehicle details in the UI */
  renderVehicle(details) {
    this.card.querySelector(".vehicle-name").textContent =
      `${details.Marca} ${details.Modelo} ${details.AnoModelo}`;
    this.card.querySelector(".vehicle-price").textContent = details.Valor;
    this.card.querySelector(".vehicle-meta").textContent =
      `${details.Combustivel} · FIPE ${details.CodigoFipe} · ${details.MesReferencia}`;
    this.card.classList.add("visible");
  }
}
