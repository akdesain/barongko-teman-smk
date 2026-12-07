# Barongko — Agent AI Interaktif (Bergaya Dot)

Prototipe Agent AI web yang dapat **berbicara**, **menggerakkan mulut (lip-sync)**, **berkedip otomatis**, dan **melirik mengikuti kursor**, siap di-host gratis di **GitHub Pages**.

## Fitur Utama
- **Animasi Mata & Wajah:** Berkedip acak (termasuk kedip ganda), mengikuti posisi kursor/sentuhan, serta ekspresi alis & pipi (*idle*, *mendengarkan*, *berpikir*, *senang*, *bicara*).
- **Lip-Sync Mulut:** Mulut otomatis terbuka/tertutup mengikuti ritme suara saat berbicara.
- **2 Mode AI:**
  - **Mode Demo (Gratis, langsung jalan):** Tanpa API Key untuk mencoba percakapan & animasi.
  - **Mode Gemini AI:** Masukkan Google Gemini API Key di menu Pengaturan (`⚙️`). Key disimpan hanya di `localStorage` browser Anda (tidak pernah masuk ke kode GitHub).
- **Input Suara (Mic) & Teks:** Mendukung `Web Speech API` (`id-ID`) di browser Chrome/Edge.

## Cara Upload ke GitHub Pages (2 Menit)
1. Buat repository baru di GitHub (misalnya `barongko-ai-agent`).
2. Upload atau `git push` seluruh isi folder `dot-ai-agent` (`index.html`, `style.css`, `app.js`, `README.md`) ke branch `main`.
3. Buka **Settings → Pages** di repository GitHub Anda.
4. Pada bagian **Build and deployment → Branch**, pilih `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, web Agent AI Anda langsung aktif di `https://<username>.github.io/barongko-ai-agent/`.

> **Catatan:** Untuk menggunakan mikrofon (`SpeechRecognition`), halaman harus diakses melalui **HTTPS** (otomatis aktif di GitHub Pages) atau `localhost`.

## Cara Bungkus Jadi APK / Upload ke Google Play Store (via PWABuilder)
Aplikasi ini sudah dilengkapi `manifest.json`, `sw.js`, serta ikon `icon-192.png` dan `icon-512.png` (PWA-ready):
1. Pastikan proyek sudah aktif di **GitHub Pages** (`https://<username>.github.io/barongko-ai-agent/`).
2. Buka [PWABuilder.com](https://www.pwabuilder.com/), tempel URL GitHub Pages Anda, lalu klik **Start**.
3. Pilih **Package for Stores → Android**, atur Package ID (misalnya `id.smk.barongko`), lalu unduh paketnya.
4. Di dalam file ZIP hasil unduhan tersedia:
   - File **`.apk`** untuk langsung dipasang & dites di HP Android.
   - File **`.aab`** (*Android App Bundle*) untuk di-upload ke **Google Play Console**.
5. **Upload ke Google Play Store:**
   - Masuk ke [Google Play Console](https://play.google.com/console) (akun developer berbayar \$25 satu kali).
   - Buat aplikasi baru → upload file **`.aab`**.
   - Pada bagian **Privacy Policy**, masukkan URL: `https://<username>.github.io/barongko-ai-agent/privacy.html` (sudah tersedia di folder ini!).
   - Isi **Data Safety** (deklarasikan penggunaan mikrofon untuk *Speech-to-Text* tanpa penyimpanan audio di server), unggah 2–4 screenshot aplikasi, lalu kirim untuk *review* Google Play.
