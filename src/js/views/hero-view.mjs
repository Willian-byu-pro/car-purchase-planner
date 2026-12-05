import { qs, formatBRLShort, translateFipeMonth } from "../utils/helpers.mjs";
import { renderCarArt } from "./car-art.mjs";

function twoDigits(number) {
  return number < 10 ? `0${number}` : String(number);
}

export default class HeroView {
  constructor() {
    this.card = qs("#example-card");
    this.prevButton = qs("#example-prev");
    this.nextButton = qs("#example-next");
    this.pauseButton = qs("#example-pause");
    this.useLink = qs("#example-use");

    this.art = qs("#example-art");
    this.credit = qs("#example-credit");
    this.counter = qs("#example-counter");
    this.progress = qs("#example-progress");
    this.title = qs("#example-title");
    this.trim = qs("#example-trim");
    this.price = qs("#example-price");
    this.note = qs("#example-note");

    this.downChip = qs("#example-down");
    this.termChip = qs("#example-term");
    this.rateChip = qs("#example-rate");
    this.bankChip = qs("#example-bank");
    this.installment = qs("#example-installment");
    this.interest = qs("#example-interest");
    this.bar = qs("#example-bar");
    this.segmentDown = qs("#example-seg-down");
    this.segmentFinanced = qs("#example-seg-financed");
    this.segmentInterest = qs("#example-seg-interest");
    this.legendDown = qs("#example-down-value");
    this.legendFinanced = qs("#example-financed-value");
    this.legendInterest = qs("#example-interest-value");
    this.save = qs("#example-save");
  }

  renderCar(car, position, total) {
    const name = `${car.brand} ${car.name}`;
    this.title.textContent = name;
    this.trim.textContent = `${car.trim} · ${car.year} · ${car.fuel}`;
    this.price.textContent = formatBRLShort(car.price);
    this.note.textContent = `Estimate from the FIPE table, reference ${translateFipeMonth(car.reference)}. A real offer depends on the bank and on your credit profile.`;
    this.counter.textContent = `${twoDigits(position + 1)} / ${twoDigits(total)}`;
    this.progress.style.width = `${((position + 1) / total) * 100}%`;

    renderCarArt(this.art, car, name);
    if (car.photo && car.photo.page) {
      this.credit.href = car.photo.page;
      this.credit.hidden = false;
    } else {
      this.credit.hidden = true;
    }

    this.art.classList.toggle("slide-a", position % 2 === 0);
    this.art.classList.toggle("slide-b", position % 2 === 1);
  }

  renderDeal(deal) {
    const numbers = deal.breakdown;
    const down = formatBRLShort(numbers.downPayment);
    const financed = formatBRLShort(numbers.financedAmount);
    const interest = formatBRLShort(numbers.totalInterest);

    this.downChip.textContent = `${deal.downPercent}% down`;
    this.termChip.textContent = `${numbers.months} months`;
    this.rateChip.textContent = `${numbers.monthlyRate.toFixed(2)}% / month`;
    this.bankChip.textContent = deal.bank;
    this.installment.textContent = formatBRLShort(numbers.installment);
    this.interest.textContent = interest;

    this.segmentDown.style.width = `${(numbers.downPayment / numbers.finalPrice) * 100}%`;
    this.segmentFinanced.style.width = `${(numbers.financedAmount / numbers.finalPrice) * 100}%`;
    this.segmentInterest.style.width = `${(numbers.totalInterest / numbers.finalPrice) * 100}%`;
    this.legendDown.textContent = down;
    this.legendFinanced.textContent = financed;
    this.legendInterest.textContent = interest;
    this.bar.setAttribute(
      "aria-label",
      `Total you pay ${formatBRLShort(numbers.finalPrice)}: down payment ${down}, financed ${financed}, interest ${interest}`,
    );

    this.save.textContent = `Save ${formatBRLShort(deal.comparison.monthlySaving)} a month instead and pay cash in ${deal.comparison.monthsToSave} months. You keep ${interest} in interest.`;
  }

  setPaused(isPaused) {
    document.body.classList.toggle("motion-paused", isPaused);
    this.pauseButton.setAttribute("aria-pressed", String(isPaused));
  }
}
