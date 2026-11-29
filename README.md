# Undangan Pernikahan Online — Farel & Atha (Tradisional Jawa Elegan)

Website undangan pernikahan digital statis berbasis **HTML5, CSS3, dan Vanilla JavaScript** (tanpa framework/library eksternal) yang ringan, responsif (*Mobile-First & Desktop-Friendly*), dan siap langsung di-deploy ke **GitHub Pages**.

---

## Struktur Folder

```text
ex-undangan-pernikahan/
├── index.html                  # Halaman utama undangan pernikahan Farel & Atha
├── css/
│   └── style.css               # Styling tema Tradisional Jawa Elegan & animasi
├── js/
│   └── script.js               # Logika interaktif (cover, musik, countdown, lightbox, scroll reveal)
├── assets/
│   ├── images/                 # Folder foto prewedding berdua (sudah terisi placeholder)
│   │   ├── README.txt          # Panduan ukuran & penamaan file foto
│   │   ├── hero.jpg            # Foto utama prewedding berdua di bagian Hero
│   │   └── galeri-1..4.jpg     # 4 Foto Galeri Prewedding (Grid 2x2)
│   └── audio/
│       └── README.txt          # Panduan penamaan file musik latar (musik.mp3)
└── README.md
```

---

## Panduan Kustomisasi Cepat

### 1. Mengganti Foto Prewedding (`assets/images/`)
Cukup siapkan foto prewedding berdua Anda dan simpan/timpa ke dalam folder `assets/images/` dengan nama file berikut:
- `hero.jpg` — Foto sampul utama mempelai berdua di bagian Hero (disarankan rasio portrait `4:5`, misal `800x1000 px`)
- `galeri-1.jpg` s/d `galeri-4.jpg` — 4 Foto prewedding untuk bagian Galeri Foto (tata letak grid 2x2)

### 2. Menambahkan Musik Latar (`assets/audio/musik.mp3`)
1. Siapkan file musik format `.mp3` (misalnya instrumen Gending Jawa / Gamelan Romantis).
2. Beri nama file **`musik.mp3`**.
3. Letakkan di dalam folder **`assets/audio/musik.mp3`**.
> **Catatan:** Apabila file `assets/audio/musik.mp3` belum dimasukkan, website secara otomatis memutar synthesizer instrumen Gamelan Jawa (*Laras Slendro*) yang lembut menggunakan Web Audio API agar tombol musik tetap berfungsi saat diuji coba.

### 3. Mengubah Tanggal Countdown Timer
Buka `index.html`, cari elemen `#countdown-timer`, lalu ubah atribut `data-wedding-date` sesuai tanggal & jam Akad Nikah Anda (format ISO 8601 WIB `+07:00`):
```html
<div
  id="countdown-timer"
  class="countdown-grid reveal-on-scroll"
  data-wedding-date="2027-02-27T08:00:00+07:00"
>
```

### 4. Menggunakan Nama Tamu Otomatis via URL (`?to=Nama+Tamu`)
Tambahkan parameter `?to=` di akhir URL undangan saat membagikan link ke WhatsApp tamu:
- `https://username.github.io/nama-repo/?to=Bapak+Budi+Santoso+%26+Ibu`
- `https://username.github.io/nama-repo/?to=Keluarga+Besar+Soedjono`

Spasi dapat ditulis menggunakan tanda `+` atau `%20`.

---

## Cara Deploy ke GitHub Pages

1. Buat repository baru di GitHub (misalnya `undangan-farel-atha`).
2. Upload atau push seluruh isi folder ini ke branch `main`:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Undangan Pernikahan Farel & Atha"
   git branch -M main
   git remote add origin https://github.com/USERNAME/NAMA-REPO.git
   git push -u origin main
   ```
3. Buka halaman repository di GitHub, masuk ke menu **Settings** > **Pages**.
4. Pada bagian **Build and deployment** > **Branch**, pilih **`main`** dan folder **`/ (root)`**, lalu klik **Save**.
5. Tunggu sekitar 1–2 menit, dan website undangan siap diakses di `https://USERNAME.github.io/NAMA-REPO/`.
