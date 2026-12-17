# WebGIS Kampus ITERA — Siap Publikasi GitHub Pages

Paket ini merupakan hasil pengembangan dari ekspor QGIS2Web yang diberikan. Peta dan lima layer asli dipertahankan, serta ditambahkan panel unduhan publik.

## Fitur
- Peta interaktif QGIS2Web/Leaflet.
- Lima layer: Perairan, Jalan, Bangunan, Benchmark, dan Batas Kawasan ITERA.
- Unduhan tiap layer dalam GeoJSON, Shapefile (ZIP), dan CSV.
- CSV menyertakan atribut serta geometri dalam kolom `geometry_wkt`.
- Dapat diakses publik setelah dipublikasikan melalui GitHub Pages.

## Cara publikasi ke GitHub Pages
1. Masuk ke https://github.com dan buat repository baru, misalnya `webgis-itera`.
2. Pilih **Public** agar website dan berkas unduhan dapat diakses siapa saja.
3. Ekstrak ZIP paket ini di komputer.
4. Unggah **seluruh isi folder** (index.html, css, data, downloads, images, js, layers, legend, webfonts, custom_code, dan README.md) ke direktori utama repository. Jangan hanya mengunggah file ZIP.
5. Di repository, buka **Settings → Pages**.
6. Pada **Build and deployment**, pilih **Deploy from a branch**.
7. Pilih branch `main`, folder `/(root)`, lalu klik **Save**.
8. Tunggu proses deployment selesai. GitHub akan menampilkan alamat website, biasanya `https://USERNAME.github.io/webgis-itera/`.

## Penting
- Repository harus Public untuk memenuhi pilihan akses publik dan penggunaan GitHub Pages pada konfigurasi gratis standar.
- Semua file dan data yang diunggah ke repository publik dapat diunduh siapa saja. Jangan unggah data yang bersifat rahasia atau dibatasi.
- Tautan unduh di panel mengarah ke berkas statis di folder `downloads/`.
- Peta dasar pada ekspor asli menggunakan tile Google (`mt1.google.com/vt/lyrs=s`). Penggunaan tile Google pada website publik perlu memperhatikan ketentuan layanan dan atribusi Google. Sebelum publikasi luas/komersial, pertimbangkan memakai penyedia tile yang secara eksplisit mengizinkan penggunaan tersebut atau Google Maps Platform dengan konfigurasi resmi.
- Uji website setelah deployment: buka link di mode incognito/perangkat lain, coba aktifkan/nonaktifkan layer, buka popup, dan unduh satu contoh dari tiap format.

## Isi folder
- `index.html`: halaman utama dengan panel unduh.
- `data/`: data sumber GeoJSON dalam format JavaScript untuk peta.
- `downloads/`: salinan data unduhan GeoJSON, Shapefile ZIP, dan CSV.
- `css/`, `js/`, `images/`, `legend/`, `layers/`, `webfonts/`, `custom_code/`: aset pendukung ekspor QGIS2Web.
