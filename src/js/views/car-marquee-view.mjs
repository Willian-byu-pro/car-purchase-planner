import { qs, formatBRLShort } from "../utils/helpers.mjs";
import { renderCarArt } from "./car-art.mjs";

export default class CarMarqueeView {
  constructor() {
    this.track = qs("#car-track");
    this.template = qs("#car-card");
  }

  render(cars, onPick) {
    this.track.innerHTML = "";
    this.appendCopy(cars, onPick, false);
    this.appendCopy(cars, onPick, true);
  }

  appendCopy(cars, onPick, isCopy) {
    cars.forEach((car, index) => {
      const clone = this.template.content.cloneNode(true);
      const item = clone.querySelector("li");
      const button = clone.querySelector(".car-button");

      button.dataset.index = index;
      this.fill(button, car);
      button.addEventListener("click", () =>
        onPick(Number(button.dataset.index)),
      );

      if (isCopy) {
        item.setAttribute("aria-hidden", "true");
        button.tabIndex = -1;
      }
      this.track.appendChild(clone);
    });
  }

  fill(button, car) {
    button.querySelector(".car-brand").textContent = car.brand;
    button.querySelector(".car-name").textContent = car.name;
    button.querySelector(".car-meta").textContent = `${car.trim} · ${car.year}`;
    button.querySelector(".car-price").textContent = formatBRLShort(car.price);
    renderCarArt(button.querySelector(".car-art"), car, "");
  }

  update(car, index) {
    this.track
      .querySelectorAll(`.car-button[data-index="${index}"]`)
      .forEach((button) => this.fill(button, car));
  }

  setSelected(index) {
    this.track.querySelectorAll(".car-button").forEach((button) => {
      const selected = Number(button.dataset.index) === index;
      button.classList.toggle("selected", selected);
      button.setAttribute("aria-pressed", String(selected));
      button.querySelector(".car-cta").textContent = selected
        ? "In the example"
        : "Simulate";
    });
  }
}
