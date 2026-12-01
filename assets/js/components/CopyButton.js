/**
 * Tombol yang menyalin teks ke clipboard
 * dan memberi umpan balik singkat di label tombol.
 */
export class CopyButton {
  /**
   * @param {HTMLButtonElement} button
   * @param {Object} options
   * @param {string} options.text           Teks yang disalin
   * @param {string} [options.successLabel]
   * @param {string} [options.failLabel]
   * @param {number} [options.resetAfter]   Milidetik sebelum label kembali
   */
  constructor(button, { text, successLabel = 'Tersalin!', failLabel = 'Salin manual ya', resetAfter = 2000 }) {
    this.button = button;
    this.text = text;
    this.successLabel = successLabel;
    this.failLabel = failLabel;
    this.resetAfter = resetAfter;
    this.defaultLabel = button.textContent;

    this.button.addEventListener('click', () => this.copy());
  }

  async copy() {
    try {
      await navigator.clipboard.writeText(this.text);
      this.#flash(this.successLabel);
    } catch {
      this.#flash(this.failLabel);
    }
  }

  #flash(label) {
    this.button.textContent = label;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      this.button.textContent = this.defaultLabel;
    }, this.resetAfter);
  }
}
