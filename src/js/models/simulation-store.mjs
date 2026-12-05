export default class SimulationStore {
  constructor() {
    this.key = "cpp-simulations";
  }

  /**
   * TODO: return JSON.parse(localStorage.getItem(this.key)) || [];
   * @returns {Array<object>}
   */
  getAll() {
    return [];
  }

  /**
   * TODO: const list = this.getAll(); simulation.id = Date.now(); list.push(simulation);
   *       localStorage.setItem(this.key, JSON.stringify(list));
   * @param {object} simulation
   */
  save(simulation) {}

  /**
   * TODO: const list = this.getAll().filter((item) => item.id !== id);
   *       localStorage.setItem(this.key, JSON.stringify(list));
   * @param {number} id
   */
  remove(id) {}
}
