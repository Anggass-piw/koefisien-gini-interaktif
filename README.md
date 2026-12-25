# koefisien-gini-interaktif

![Language](https://img.shields.io/badge/Language-JavaScript-F7DF1E?style=flat-square)
![Category](https://img.shields.io/badge/Domain-Ekonomi%20%26%20UMKM-EC4899?style=flat-square)
![Portfolio](https://img.shields.io/badge/Portfolio-Indonesia%20Applied%20Math-0F172A?style=flat-square)

Aplikasi web statis untuk menjelajahi kurva Lorenz dan koefisien Gini: 10 slider desil, preset distribusi, perhitungan Gini, dan grafik canvas tanpa dependensi.

![Preview koefisien-gini-interaktif](assets/preview.png)

## Struktur Proyek

```
koefisien-gini-interaktif/
├── .gitignore
├── index.html
├── css/
│   ├── style.css
├── js/
│   ├── giniCalc.js
│   ├── lorenz.js
│   ├── sliders.js
```

## Cara Menjalankan

```bash
pip install -r requirements.txt
# Buka index.html langsung di browser, atau:
python3 -m http.server 8000
```

Semua perhitungan berjalan di browser (client-side).

## Catatan Data

Data di folder `data/` adalah data sintetis/contoh yang dihasilkan dengan seed tetap
agar proyek dapat dijalankan langsung. Ganti dengan data asli (BMKG, BPS, OpenStreetMap,
dsb.) dengan skema kolom yang sama.

## Lisensi

MIT

---

> Bagian dari portofolio **100 Proyek Matematika Terapan & Pemodelan Data Indonesia** oleh [@Anggass-piw](https://github.com/Anggass-piw).
