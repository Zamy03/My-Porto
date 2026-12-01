/**
 * Dialog untuk menampilkan gambar dalam ukuran besar.
 * Membungkus elemen <dialog> bawaan browser.
 */
export class ImageDialog {
  /**
   * @param {HTMLDialogElement} element
   */
  constructor(element) {
    this.element = element;
    this.image = element.querySelector('[data-dialog-image]');
    this.title = element.querySelector('[data-dialog-title]');
    this.closeButton = element.querySelector('[data-dialog-close]');
    this.#bindEvents();
  }

  /**
   * Buka dialog dengan gambar tertentu.
   * @param {{ src: string, alt: string, title: string }} content
   */
  open({ src, alt, title }) {
    this.image.src = src;
    this.image.alt = alt;
    this.title.textContent = title;

    try {
      this.element.showModal();
    } catch {
      this.element.setAttribute('open', '');
    }
  }

  close() {
    this.element.close();
  }

  #bindEvents() {
    this.closeButton.addEventListener('click', () => this.close());

    // Klik di luar gambar (di area backdrop) menutup dialog.
    this.element.addEventListener('click', (event) => {
      if (event.target === this.element) this.close();
    });
  }
}
