# Website Sistem Pendaftaran Anggota HIMASI

## 1. Nama Proyek
Website Sistem Pendaftaran Anggota Organisasi Mahasiswa (HIMASI).

## 2. Tujuan
Menyediakan media informasi organisasi dan formulir pendaftaran anggota baru secara online sehingga calon anggota dapat mengisi data dengan mudah dan panitia memperoleh data pendaftaran yang lebih terstruktur.

## 3. Fitur
- Halaman utama berisi profil, kegiatan, dan tujuan organisasi.
- Formulir nama lengkap, NIM, email, program studi, dan alasan bergabung.
- Validasi kolom wajib, panjang minimum nama/alasan, dan format email.
- Notifikasi berhasil atau pesan kesalahan.
- Penyimpanan data demo menggunakan `localStorage` pada browser.
- Navigasi mobile dan layout responsif untuk desktop, tablet, dan smartphone.

## 4. Teknologi
- HTML5: struktur halaman dan elemen formulir semantik.
- CSS3: tata letak, warna, tipografi, animasi sederhana, dan media query.
- JavaScript: validasi, menu mobile, notifikasi, serta penyimpanan demo di `localStorage`.

## 5. Struktur Folder
```text
website-pendaftaran-anggota/
├── index.html
├── style.css
├── script.js
└── README.md
```

## 6. Cara Menjalankan
1. Unduh atau ekstrak folder proyek.
2. Buka folder tersebut di Visual Studio Code atau file explorer.
3. Jalankan `index.html` dengan browser (Chrome, Firefox, atau Edge). Alternatifnya, gunakan ekstensi Live Server di VS Code.
4. Isi formulir untuk mencoba validasi dan notifikasi.

Tidak diperlukan instalasi package atau server untuk menjalankan versi demo ini.

## 7. Pengujian Fitur
| No. | Skenario | Hasil yang diharapkan |
|---|---|---|
| 1 | Membuka halaman di desktop | Semua bagian tampil dan navigasi bekerja |
| 2 | Membuka halaman di tablet/smartphone | Konten menyesuaikan lebar layar |
| 3 | Mengirim formulir kosong | Pesan validasi tampil pada kolom wajib |
| 4 | Mengisi email dengan format salah | Pesan format email tampil |
| 5 | Mengisi nama kurang dari 3 karakter | Validasi nama tampil |
| 6 | Mengisi alasan kurang dari 10 karakter | Validasi alasan tampil |
| 7 | Mengirim semua data dengan benar | Notifikasi berhasil tampil |
| 8 | Membuka DevTools > Application > Local Storage | Data demo tersimpan pada key `himasiRegistrations` |
| 9 | Menekan menu di smartphone | Navigasi terbuka dan dapat ditutup |

## 8. Deployment ke GitHub Pages
1. Login ke GitHub dan buat repository baru, misalnya `website-pendaftaran-anggota`.
2. Unggah `index.html`, `style.css`, `script.js`, dan `README.md` ke root repository.
3. Buka **Settings → Pages**.
4. Pada bagian **Build and deployment**, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
6. Tunggu proses deployment selesai. URL website akan tampil pada halaman GitHub Pages, biasanya berbentuk `https://username.github.io/website-pendaftaran-anggota/`.

## 9. Catatan Pengembangan
Versi ini merupakan prototipe front-end. `localStorage` hanya menyimpan data pada browser/perangkat yang digunakan dan tidak mengirim data ke panitia atau database bersama. Untuk penggunaan organisasi yang sebenarnya, hubungkan formulir ke backend/API dan database, tambahkan autentikasi serta pembatasan akses panitia, kebijakan privasi, dan mekanisme backup. Jangan mengumpulkan data pribadi nyata melalui versi demo ini.
