export default class SimulationsController {
  constructor(store, view, state, messages) {
    this.store = store;
    this.view = view;
    this.state = state;
    this.messages = messages;
  }

  init() {
    this.view.saveButton.addEventListener("click", () => this.handleSave());
    this.refresh();
  }

  /**
   * TODO: const simulation = this.state.getSimulation();
   *       if (!simulation) { this.messages.show("Calculate a simulation first.", "error"); return; }
   *       this.store.save({ vehicle: this.state.getVehicle(), breakdown: simulation.breakdown, comparison: simulation.comparison });
   *       this.messages.show("Simulation saved.", "success"); this.refresh();
   */
  handleSave() {
    const simulation = this.state.getSimulation();
    if (!simulation) {
      this.messages.show("Calculate a simulation first.", "error");
      return;
    }
    this.store.save({
      vehicle: this.state.getVehicle(),
      breakdown: simulation.breakdown,
      comparison: simulation.comparison,
    });
    this.messages.show("Simulation saved.", "success");
    this.refresh();
  }

  /**
   * TODO: this.store.remove(id); this.messages.show("Simulation deleted.", "info"); this.refresh();
   * @param {number} id
   */
  handleDelete(id) {
    this.store.remove(id);
    this.messages.show("Simulation deleted.", "info");
    this.refresh();
  }

  refresh() {
    this.view.render(this.store.getAll(), (id) => this.handleDelete(id));
  }
}
