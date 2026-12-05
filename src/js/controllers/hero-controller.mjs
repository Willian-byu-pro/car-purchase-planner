import { buildBreakdown } from "../models/financing.mjs";
import { compareSaveVsFinance } from "../models/comparison.mjs";
import { summarizeRates, pickTypicalRate } from "../models/rate-summary.mjs";
import { formatDate } from "../utils/helpers.mjs";

const DOWN_PERCENT = 20;
const MONTHS = 48;
const ROTATE_MS = 5000;
const SAMPLE_RATE = { bank: "Sample rate", monthlyRate: 1.5 };

export default class HeroController {
  constructor(models, views, onUseCar) {
    this.cars = models.cars;
    this.fipe = models.fipe;
    this.bcb = models.bcb;
    this.heroView = views.hero;
    this.marqueeView = views.marquee;
    this.tickerView = views.ticker;
    this.statsView = views.stats;
    this.onUseCar = onUseCar;

    this.index = 0;
    this.rates = [];
    this.rate = SAMPLE_RATE;
    this.timer = null;
    this.paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  init() {
    const view = this.heroView;
    view.prevButton.addEventListener("click", () =>
      this.handlePick(this.index - 1),
    );
    view.nextButton.addEventListener("click", () =>
      this.handlePick(this.index + 1),
    );
    view.pauseButton.addEventListener("click", () => this.togglePause());
    view.useLink.addEventListener("click", () => this.handleUse());

    view.card.addEventListener("mouseenter", () => clearInterval(this.timer));
    view.card.addEventListener("mouseleave", () => this.startRotation());
    view.card.addEventListener("focusin", () => clearInterval(this.timer));
    view.card.addEventListener("focusout", () => this.startRotation());

    const cars = this.cars.getAll();
    this.marqueeView.render(cars, (index) => this.handlePick(index));
    this.statsView.setMonth(cars[0].reference);
    view.setPaused(this.paused);
    this.select(0);
    this.startRotation();

    this.loadCars();
    this.loadRates();
    this.loadBrandCount();
  }

  select(index) {
    const total = this.cars.getAll().length;
    this.index = (index + total) % total;
    this.renderExample();
    this.marqueeView.setSelected(this.index);
  }

  renderExample() {
    const cars = this.cars.getAll();
    const car = cars[this.index];
    const downPayment = (car.price * DOWN_PERCENT) / 100;
    const breakdown = buildBreakdown(
      car.price,
      downPayment,
      this.rate.monthlyRate,
      MONTHS,
    );
    const comparison = compareSaveVsFinance(breakdown, 0);

    this.heroView.renderCar(car, this.index, cars.length);
    this.heroView.renderDeal({
      downPercent: DOWN_PERCENT,
      bank: this.rate.bank,
      breakdown,
      comparison,
    });
  }

  startRotation() {
    clearInterval(this.timer);
    if (this.paused) {
      return;
    }
    this.timer = setInterval(() => this.select(this.index + 1), ROTATE_MS);
  }

  handlePick(index) {
    this.select(index);
    this.startRotation();
  }

  togglePause() {
    this.paused = !this.paused;
    this.heroView.setPaused(this.paused);
    this.startRotation();
  }

  handleUse() {
    const car = this.cars.getAll()[this.index];
    this.onUseCar(car.price, this.rate.monthlyRate);
  }

  loadCars() {
    this.cars.refresh((car, index) => {
      this.marqueeView.update(car, index);
      this.statsView.setMonth(car.reference);
      if (index === this.index) {
        this.renderExample();
      }
    });
  }

  async loadRates() {
    this.tickerView.setStatus("Loading bank rates...");
    try {
      const rates = await this.bcb.getVehicleRates();
      if (rates.length === 0) {
        throw new Error("The Central Bank API returned no rates");
      }

      this.rates = rates;
      this.rate = pickTypicalRate(rates);
      this.tickerView.render(rates, (index) => this.handleRatePick(index));
      this.tickerView.setSelected(rates.indexOf(this.rate));
      this.tickerView.setPeriod(
        `Prefixed vehicle loans for individuals, reported for ${formatDate(rates[0].period)} to ${formatDate(rates[0].periodEnd)}. Pick a bank to use its rate in the example.`,
      );
      this.tickerView.setStatus(
        `The example uses ${this.rate.monthlyRate.toFixed(2)}% per month, the middle of the ranking (${this.rate.bank}).`,
      );
      this.statsView.setRates(summarizeRates(rates));
      this.renderExample();
    } catch (error) {
      this.tickerView.setStatus(
        `Bank rates are unavailable right now. The example uses a sample rate of ${SAMPLE_RATE.monthlyRate.toFixed(2)}% per month.`,
      );
    }
  }

  handleRatePick(index) {
    this.rate = this.rates[index];
    this.tickerView.setSelected(index);
    this.tickerView.setStatus(
      `Rate set to ${this.rate.monthlyRate.toFixed(2)}% per month (${this.rate.bank}).`,
    );
    this.renderExample();
  }

  async loadBrandCount() {
    try {
      const brands = await this.fipe.getBrands();
      this.statsView.setBrands(brands.length);
    } catch (error) {
      this.statsView.setBrands("-");
    }
  }
}
