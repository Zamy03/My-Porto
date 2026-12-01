# Portofolio – Ukasyah Abdulloh Azzam

Situs portofolio pribadi sebagai **Data Analyst**: proyek analisis sentimen (Tugas Akhir dan magang di Perum DAMRI), proyek web, serta sertifikat dan penghargaan.

**Live:** https://zamy03.github.io/portfolio/

## Struktur

```
portfolio/
├── index.html
└── assets/
    ├── css/
    │   ├── base.css          # token warna, reset, tipografi, utilitas
    │   ├── sections.css      # navbar, hero, proyek, keahlian, kontak
    │   ├── components.css    # galeri sertifikat dan dialog
    │   └── responsive.css    # breakpoint dan reduced motion
    ├── js/
    │   ├── main.js           # kelas App: inisialisasi semua komponen
    │   ├── components/
    │   │   ├── CertificateGallery.js
    │   │   ├── ImageDialog.js
    │   │   └── CopyButton.js
    │   └── data/
    │       └── certificates.js
    └── img/
        ├── profile.jpg
        ├── projects/
        └── certificates/
```

JavaScript ditulis dengan **ES Modules** dan kelas (`class`). Setiap komponen punya tanggung jawab sendiri, dan data sertifikat dipisah dari tampilan, jadi menambah sertifikat cukup dengan mengedit `assets/js/data/certificates.js`.

## Teknologi

HTML, CSS, JavaScript (ES Modules), Google Fonts (Pixelify Sans, Plus Jakarta Sans).
