import FipeService from "./models/fipe-service.mjs";
import BcbService from "./models/bcb-service.mjs";
import CarImageService from "./models/car-image-service.mjs";
import FeaturedCars from "./models/featured-cars.mjs";
import SimulationStore from "./models/simulation-store.mjs";
import appState from "./models/app-state.mjs";

import MessageView from "./views/message-view.mjs";
import HeroView from "./views/hero-view.mjs";
import CarMarqueeView from "./views/car-marquee-view.mjs";
import RateTickerView from "./views/rate-ticker-view.mjs";
import StatsView from "./views/stats-view.mjs";
import VehicleView from "./views/vehicle-view.mjs";
import SimulatorView from "./views/simulator-view.mjs";
import BankView from "./views/bank-view.mjs";
import SimulationsView from "./views/simulations-view.mjs";

import HeroController from "./controllers/hero-controller.mjs";
import VehicleController from "./controllers/vehicle-controller.mjs";
import SimulatorController from "./controllers/simulator-controller.mjs";
import BankController from "./controllers/bank-controller.mjs";
import SimulationsController from "./controllers/simulations-controller.mjs";

const messages = new MessageView("#messages");

const fipe = new FipeService();
const bcb = new BcbService();

const simulator = new SimulatorController(
  new SimulatorView(),
  appState,
  messages,
);

const hero = new HeroController(
  { cars: new FeaturedCars(fipe, new CarImageService()), fipe, bcb },
  {
    hero: new HeroView(),
    marquee: new CarMarqueeView(),
    ticker: new RateTickerView(),
    stats: new StatsView(),
  },
  (price, rate) => {
    simulator.setPrice(price);
    simulator.setRate(rate);
  },
);

const vehicle = new VehicleController(
  fipe,
  new VehicleView(),
  appState,
  messages,
  (price) => simulator.setPrice(price),
);

const banks = new BankController(
  bcb,
  new BankView(),
  appState,
  messages,
  (rate) => simulator.setRate(rate),
);

const simulations = new SimulationsController(
  new SimulationStore(),
  new SimulationsView(),
  appState,
  messages,
);

hero.init();
vehicle.init();
simulator.init();
banks.init();
simulations.init();
