/**
 * Data sertifikat dan penghargaan.
 * Tambah sertifikat baru cukup dengan menambah satu objek di sini.
 *
 * @typedef {Object} Certificate
 * @property {string}  file        Nama file di assets/img/certificates/
 * @property {string}  title       Nama sertifikat
 * @property {string}  issuer      Penerbit dan tanggal
 * @property {string}  [description] Keterangan tambahan (opsional)
 * @property {boolean} [featured]  Tampilkan lebar di baris pertama
 */

/** @type {Certificate[]} */
export const certificates = [
  {
    file: 'mahasiswa-berprestasi.jpg',
    title: 'Mahasiswa Berprestasi, Kolaborasi Penelitian Hilirisasi Teknologi',
    issuer: 'ULBI · Sep 2026',
    description:
      'Atas kolaborasi riset bersama Perum DAMRI dalam Program Hilirisasi Riset Ajakan Industri Kemendiktisaintek 2025.',
    featured: true,
  },
  {
    file: 'bnsp-teknisi-muda-jaringan.jpg',
    title: 'Teknisi Muda Jaringan Komputer',
    issuer: 'BNSP · LSP ULBI · Okt 2026',
  },
  {
    file: 'sap01-sap-overview.jpg',
    title: 'SAP01 – SAP Overview',
    issuer: 'SAP UPP · EDUGATE · Jul 2024',
  },
  {
    file: 'sap-bc400-abap-workbench.jpg',
    title: 'BC400 – Introduction to the ABAP Workbench',
    issuer: 'SAP UPP · EDUGATE · Feb 2025',
  },
  {
    file: 'oracle-java-fundamentals-course.jpg',
    title: 'Java Fundamentals – Course Completion',
    issuer: 'Oracle Academy · Jan 2023',
  },
  {
    file: 'oracle-java-fundamentals-final-exam.jpg',
    title: 'Java Fundamentals – Final Exam',
    issuer: 'Oracle Academy · Jan 2023',
  },
];
