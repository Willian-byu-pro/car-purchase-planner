export default class SimulationStore {
  constructor() {
    this.key = "cpp-simulations";
  }

  /**
   
   * @returns {Array<object>}
   */
  getAll() {
    return [];
  }

  /**
  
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
