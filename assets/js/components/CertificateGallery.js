/**
 * Galeri sertifikat: merender kartu dari data,
 * lalu membuka ImageDialog saat kartu diklik.
 */
export class CertificateGallery {
  /**
   * @param {Object} options
   * @param {HTMLElement} options.container  Elemen tempat kartu dirender
   * @param {import('../data/certificates.js').Certificate[]} options.items
   * @param {import('./ImageDialog.js').ImageDialog} options.dialog
   * @param {string} [options.basePath]      Folder gambar sertifikat
   */
  constructor({ container, items, dialog, basePath = 'assets/img/certificates/' }) {
    this.container = container;
    this.items = items;
    this.dialog = dialog;
    this.basePath = basePath;
  }

  render() {
    const cards = this.items.map((item) => this.#createCard(item));
    this.container.replaceChildren(...cards);
  }

  /**
   * @param {import('../data/certificates.js').Certificate} item
   * @returns {HTMLButtonElement}
   */
  #createCard(item) {
    const src = this.basePath + item.file;
    const alt = `Sertifikat ${item.title}`;

    const card = document.createElement('button');
    card.type = 'button';
    card.className = item.featured ? 'cert wide' : 'cert';

    const thumb = document.createElement('div');
    thumb.className = 'th pix';
    const img = document.createElement('img');
    img.src = src;
    img.alt = alt;
    thumb.append(img);

    const info = document.createElement('div');
    const title = document.createElement('b');
    title.textContent = item.title;
    const issuer = document.createElement('span');
    issuer.textContent = item.issuer;
    info.append(title, document.createElement('br'), issuer);

    if (item.description) {
      const description = document.createElement('p');
      description.textContent = item.description;
      info.append(description);
    }

    card.append(thumb, info);
    card.addEventListener('click', () => this.dialog.open({ src, alt, title: item.title }));
    return card;
  }
}
