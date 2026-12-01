import { certificates } from './data/certificates.js';
import { ImageDialog } from './components/ImageDialog.js';
import { CertificateGallery } from './components/CertificateGallery.js';
import { CopyButton } from './components/CopyButton.js';

/**
 * Titik masuk aplikasi: menyiapkan semua komponen di halaman.
 */
class App {
  static CONTACT_EMAIL = 'ukasyah.azzam03@gmail.com';

  init() {
    const dialog = new ImageDialog(document.getElementById('certificate-dialog'));

    new CertificateGallery({
      container: document.getElementById('certificate-list'),
      items: certificates,
      dialog,
    }).render();

    new CopyButton(document.getElementById('copy-email'), {
      text: App.CONTACT_EMAIL,
    });
  }
}

new App().init();
