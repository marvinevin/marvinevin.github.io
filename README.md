# Portofolio Yordan Ryquel Marvine

Website portofolio statis (HTML, CSS, JavaScript). Tidak perlu instalasi apa pun.

## Struktur
- `index.html` — isi dan struktur halaman
- `css/style.css` — seluruh tampilan (warna ada di bagian `:root` paling atas)
- `js/script.js` — menu mobile, animasi scroll, penanda section aktif, dan lightbox foto
- `assets/` — foto asli

## Melihat di komputer
Buka folder ini di VS Code, pasang ekstensi **Live Server**, klik kanan `index.html`, lalu pilih **Open with Live Server**.

## Publikasi lewat GitHub Pages
1. Buat repository baru di github.com, misalnya `portofolio`, set **Public**.
2. Unggah semua isi folder ini (bukan folder pembungkusnya) ke repository tersebut.
3. Buka **Settings → Pages**. Pada **Branch**, pilih `main` dan folder `/ (root)`, lalu **Save**.
4. Tunggu 1–2 menit. Alamat web muncul di halaman yang sama, biasanya `https://USERNAME.github.io/portofolio/`.

## Memperbarui di kemudian hari
Edit file di VS Code, lalu di terminal:

    git add .
    git commit -m "Perbarui portofolio"
    git push

Atau pakai panel **Source Control** di VS Code (Commit lalu Sync Changes). Perubahan tampil di web sekitar 1–2 menit kemudian.

## Bagian yang paling sering diubah
- Teks pengalaman, organisasi, prestasi, dan pelatihan: `index.html`, cari nama section (`id="experience"`, `id="leadership"`, dan seterusnya).
- Foto: ganti file di `assets/` dengan nama yang sama, atau ubah `src` di `index.html`.
- Warna: variabel di awal `css/style.css`.
