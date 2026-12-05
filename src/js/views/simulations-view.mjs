import { qs } from "../utils/helpers.mjs";

export default class SimulationsView {
  constructor() {
    this.list = qs("#simulation-list");
    this.template = qs("#simulation-card");
    this.saveButton = qs("#save-simulation");
    this.emptyMessage = qs("#no-simulations");
  }

  /**
   * Renders one <li> per saved simulation from the #simulation-card template.
   * TODO: this.list.innerHTML = ""; this.emptyMessage.hidden = simulations.length > 0;
   *       simulations.forEach((simulation) => {
   *         const clone = this.template.content.cloneNode(true);
   *         const item = clone.querySelector("li");
   *         item.dataset.id = simulation.id;
   *         ".sim-title"   <- vehicle name (or "Custom price" when there is no vehicle)
   *         ".sim-summary" <- `${months}x ${formatBRL(installment)} at ${monthlyRate}% - total ${formatBRL(finalPrice)}`
   *         clone.querySelector(".delete-sim").addEventListener("click", () => onDelete(Number(item.dataset.id)));
   *         this.list.appendChild(clone);
   *       });
   * @param {Array<object>} simulations result of SimulationStore.getAll()
   * @param {(id: number) => void} onDelete callback run when the user clicks "Delete"
   */
  render(simulations, onDelete) {}
}
