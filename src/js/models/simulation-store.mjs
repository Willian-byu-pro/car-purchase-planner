export default class SimulationStore {
  constructor() {
    this.key = "cpp-simulations";
  }

  

  /**
   * Saves a simulation to local storage.
   * @param {object} simulation
   */
  

  getAll() {
    return JSON.parse(localStorage.getItem(this.key)) || [];
  }

  save(simulation) {
    const list = this.getAll();
    simulation.id = Date.now();
    list.push(simulation);
    localStorage.setItem(this.key, JSON.stringify(list));
  }



  /**
   * TODO: const list = this.getAll().filter((item) => item.id !== id);
   *       localStorage.setItem(this.key, JSON.stringify(list));
   * @param {number} id
   */
  remove(id) {
    const list = this.getAll().filter((item) => item.id !== id);
    localStorage.setItem(this.key, JSON.stringify(list));
  }
}
