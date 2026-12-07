import { qs } from "../utils/helpers.mjs";

export default class MessageView {
  constructor(selector) {
    this.box = qs(selector);
    this.timer = null;
  }

  /**
   * Shows a message for 4 seconds. The CSS uses [data-type="error"] / [data-type="success"].
   * TODO: this.box.textContent = text; this.box.dataset.type = type; this.box.classList.add("visible");
   *       clearTimeout(this.timer); this.timer = setTimeout(() => this.box.classList.remove("visible"), 4000);
   * @param {string} text
   * @param {"info" | "success" | "error"} type
   */
    show(text, type) {
    this.box.textContent = text;
    this.box.dataset.type = type;
    this.box.classList.add("visible");
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.box.classList.remove("visible"), 4000);
  }
}
