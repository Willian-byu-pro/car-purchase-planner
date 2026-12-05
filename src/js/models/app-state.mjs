const appState = (function () {
  let vehicle = null;
  let rates = [];
  let simulation = null;

  return {
    setVehicle(value) {
      vehicle = value;
    },
    getVehicle() {
      return vehicle;
    },
    setRates(value) {
      rates = value;
    },
    getRates() {
      return rates;
    },
    setSimulation(value) {
      simulation = value;
    },
    getSimulation() {
      return simulation;
    },
  };
})();

export default appState;
