# Laporan SEO Harian hendrawanto.com

## 2026-10-04 — Baseline dan perbaikan awal

### Kondisi awal

- Search Console telah terverifikasi.
- Sitemap terbaru memuat 36 URL. Pemeriksaan live tercatat di bagian verifikasi di bawah.
- `robots.txt`, HTTPS, pengalihan `www` ke domain utama, canonical, dan halaman dua bahasa tersedia.
- Pencarian publik untuk nama/merek telah menemukan beranda dan beberapa halaman dalam situs.
- Dalam sampel hasil publik yang diperiksa, situs belum terlihat untuk empat kueri non-merek utama. Ini observasi sampel, bukan data posisi resmi.
- Klik, impresi, CTR, posisi rata-rata, dan jumlah URL terindeks dari Search Console: tidak tersedia pada akses saat ini.

### Temuan dan perubahan

- Search Console melaporkan `ProfilePage.dateModified` tidak valid karena hanya berisi tanggal. Diubah ke ISO 8601 lengkap dengan zona waktu pada beranda Indonesia dan Inggris.
- `/newclient/` merupakan pembungkus formulir operasional; ditambahkan `noindex, nofollow, noarchive` agar bukan hasil pencarian.
- Deskripsi meta galeri Inggris yang menduplikasi deskripsi profil diganti dengan ringkasan khusus galeri.
- Dua halaman alat berstatus `noindex` sempat tercantum di sitemap dan proposal tidak memiliki H1; keduanya sudah diperbaiki dalam commit lain hari ini.
- Ditambahkan pemeriksa SEO yang dapat diulang dan aturan operasi harian.

### Verifikasi

- Audit lokal dan live: 36/36 URL sitemap merespons HTTP 200; 0 kesalahan struktural terdeteksi pada 48 berkas HTML. Ada 45 catatan editorial panjang judul/deskripsi untuk ditinjau berdasarkan data kueri/CTR, bukan kesalahan indexing.
- Commit publikasi: commit yang memuat entri laporan ini; lihat riwayat `main` untuk SHA.
- Validasi ulang Search Console bergantung pada crawling Google; perbaikan markup tidak sama dengan kenaikan peringkat langsung.

## 2026-10-05 09:47 WIB — Audit live setelah proses dilanjutkan

- Pelaksana: ChatGPT/Codex; base main `e1ac691a95df1c55862db3def6ec4108d2e3b6c2`.
- Audit ini dikerjakan dalam sesi permintaan melanjutkan proses; bukan klaim otomasi harian telah mengeksekusinya. Laporan tanggal 5 Oktober sebelumnya belum tersedia pada main.

### Baseline versus pemeriksaan baru

| Metrik | Baseline 4 Oktober | 5 Oktober, pemeriksaan baru |
| --- | --- | --- |
| URL sitemap | 36 | 38; bertambah halaman privasi Indonesia/Inggris |
| URL sehat live | 36/36 HTTP 200 | 38/38 HTTP 200; URL akhir sesuai |
| Kesalahan struktural pemeriksa | 0 | 0 |
| Catatan editorial judul/deskripsi | 45 | 45; belum diubah tanpa bukti kueri/CTR |
| Klik, impresi, CTR, posisi, jumlah terindeks resmi | Tidak tersedia | Tidak tersedia |
| Kunjungan agregat publik | Belum dipasang | 2, mulai 5 Oktober; snapshot 09:38 WIB |

- `node scripts/seo-audit.mjs --live` lulus pada main terbaru: 38 URL dan 50 HTML entry points. Canonical, alternatif bahasa, H1, robots meta, JSON-LD, dan tautan internal tidak menimbulkan kesalahan pada pemeriksa.
- Pemeriksaan HTTP terpisah selesai 09:42 WIB: 38/38 isi halaman live identik dengan hash blob main. robots.txt dan sitemap.xml merespons 200. Formulir operasional tetap mengikuti noindex dan pengecualian analitik.
- Analytics consent smoke test dan visits smoke test PASS. Pemeriksaan aset lokal pada 51 HTML: tidak ada aset hilang atau referensi nomor lama. Nomor publik 0877-9048-7353 / WhatsApp 6287790487353. Footer Indonesia Transparan tetap benar.
- Deployment terakhir [37252283159](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37252283159) sukses. Fitur terdahulu tidak perlu diterbitkan ulang.

### Kunjungan dan proses berkala

- Snapshot sebelum penyegaran: 1 pada 08:29 WIB. API baca Hits memberi total 2 pada 09:38:46 WIB; dicatat pada branch data melalui [29b470c](https://github.com/Hendraw83/hendrawanto.com/commit/29b470c578dccc51f6a81bbd3bec17bd097bfeb1).
- Selisih terhadap snapshot sebelumnya pada hari yang sama: +1. Selisih terhadap hari sebelumnya: **belum ada baseline**, sehingga belum dapat dihitung.
- Total termasuk satu kunjungan uji sebelumnya. Ini kunjungan dengan izin statistik, bukan orang unik, orang online, atau metrik GA4. Tidak ada data lokasi yang dapat dilaporkan.
- Browser live menunjukkan 2 dan waktu cache 09.38 WIB. Verifikasi dengan Tolak memperlihatkan 0 Google tag / 0 pixel Hits; pemeriksaan ini tidak menambah hit.
- Workflow cache berstatus active dan run push sebelumnya success; belum ada eksekusi schedule yang terlihat pada pemeriksaan terbaru. Penyegaran kali ini manual. Jadwal GitHub sekitar 30 menit belum terbukti mengeksekusi run berkala; pantau timestamp/run berikutnya, dan jangan menganggap enabled sebagai bukti berjalan.
- Otomasi laporan SEO harian tetap enabled, ID dipertahankan. DTSTART jadwal berikutnya 6 Oktober 2026 sekitar 08.00 WIB, Asia/Jakarta, berulang harian. Metadata pelaksanaan otomatis belum tersedia.

### Sampel hasil pencarian publik

- Diperiksa kueri `Hendrawanto akuntan publik`, `akuntan publik Tangerang`, `jasa audit laporan keuangan Tangerang`, `akuntan forensik kerugian keuangan negara`, dan `ahli akuntansi keterangan ahli persidangan`, dengan pemeriksaan tambahan domain tepat.
- Pencarian domain/merek menemukan beranda ID/EN, profil, galeri, artikel, dan layanan. Sampel empat kueri non-merek yang tersedia belum memperlihatkan domain; ini pengamatan terbatas, bukan ranking Google yang diukur atau bukti situs tidak terindeks.
- Cuplikan beranda/artikel yang dicrawl sebelumnya masih memuat nomor atau footer lama. Halaman live identik dengan versi terbaru; tunggu crawling dan periksa data resmi bila akses tersedia.
- Google Search Central menjelaskan perubahan dapat membutuhkan waktu untuk tampak pada hasil; [panduan SEO resmi](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Peningkatan URL sehat tidak sama dengan kenaikan trafik/peringkat.

### Perubahan dan tindak lanjut

- Penyegaran satu JSON agregat di branch data, serta entri pada `SEO_DAILY_LOG.md` dan `LAPORAN_KERJA_BERSAMA.md` di main. Tidak ada perubahan runtime/editorial baru berdasarkan audit tanpa kesalahan ini. Lihat riwayat berkas untuk commit dokumentasi sesi ini.
- Pantau cron cache, pertahankan kualitas konten dan versi ID/EN, serta gunakan metrik Search Console untuk menentukan prioritas judul/deskripsi berikutnya. Jangan mengganti tanggal metadata demi aktivitas semu.
- Status hardening keamanan terdahulu belum disimpulkan selesai; temuan verifikasi sumber dibukukan pada laporan bersama, untuk ditinjau selektif tanpa menimpa karya Claude.

## 2026-10-04 — Claude — Data Search Console (ditambahkan 5 Oktober 13:10 WIB)

- Pelaksana: Claude, melalui Search Console di Chrome Aa Hendra (properti URL-prefix `https://hendrawanto.com/`). Data dibaca 4 Okt 2026 sekitar 07.00–08.40 WIB.
- Laporan Performa dan Pengindeksan halaman: masih "Memproses data, harap periksa kembali setelah sekitar satu hari". Klik, impresi, CTR, posisi: belum tersedia dari Search Console.
- Penyempurnaan: Breadcrumb 7 valid / 0 tidak valid; Halaman profil 1 valid / 0 tidak valid.
- Sitemap: status Sukses (pembacaan Claude 2 Okt: 36 halaman ditemukan).
- Inspeksi URL (4 Okt): terindeks — `/`, `/artikel/`, `/layanan/audit-laporan-keuangan/`, `/layanan/audit-investigatif-kerugian-negara/`, `/layanan/keterangan-ahli/`. Belum terindeks ("Ditemukan - saat ini tidak diindeks") — `/layanan/`, `/tentang/`, `/galeri/`. Artikel baru `/artikel/perubahan-pajak-digital-oktober-2026/`: "URL tidak dikenal oleh Google".
- Tindakan: pengindeksan diminta untuk `/` (indeks ulang), `/layanan/`, `/tentang/`, `/galeri/`, dan artikel pajak ID. Artikel EN belum diminta (Chrome tidak merespons); dijadwalkan pada pemeriksaan Claude berikutnya.
- Batas: inspeksi URL adalah status per halaman saat dibaca, bukan jumlah halaman terindeks keseluruhan. Permintaan pengindeksan tidak menjamin indeks atau peringkat.

## 2026-10-05 — Claude — Search Console (dibaca 13.20–13.27 WIB)

- Pelaksana: Claude, melalui Search Console di Chrome Aa Hendra (properti URL-prefix `https://hendrawanto.com/`). Base main: `5e048d4`.
- **Performa (pertama kali tersedia)**, filter 7 hari, data yang sudah diproses Google baru sampai 2 Okt 2026: 4 klik, 6 tayangan, CTR 66,7%, posisi rata-rata 1. Tabel kueri/halaman: "Tidak ada data" (volume terlalu kecil/dianonimkan). Baseline 4 Okt: tidak tersedia.
- Laporan Pengindeksan halaman: masih "Memproses data". Jumlah terindeks keseluruhan belum tersedia.
- Penyempurnaan: Breadcrumb 17 valid / 0 tidak valid (4 Okt: 7); Halaman profil 4 valid / 0 tidak valid (4 Okt: 1).
- Inspeksi URL (5 Okt): terindeks — `/layanan/`, `/tentang/`, `/galeri/` (ketiganya 4 Okt "Ditemukan - saat ini tidak diindeks"), `/artikel/perubahan-pajak-digital-oktober-2026/` (4 Okt "URL tidak dikenal"), `/en/`, `/tools/imbalan-kerja/`. Belum terindeks — `/en/artikel/perubahan-pajak-digital-oktober-2026/` ("Ditemukan - saat ini tidak diindeks"; **pengindeksan diminta**), `/privasi/` ("URL tidak dikenal oleh Google"; halaman baru, belum diminta).
- Catatan: `/tools/` tidak memiliki index.html (bukan halaman); permintaan indeks Claude ditolak karena itu. Tidak ada tautan internal ke `/tools/`, jadi tidak ada tindakan.
- Batas: inspeksi = status per URL saat dibaca; angka performa sangat kecil dan belum mewakili tren.

## 2026-10-07 12:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas harian di sesi Cowork Aa Hendra). Base main: `4c95915`.
- Catatan run 6 Okt: Chrome Aa Hendra tidak terhubung, sehingga Search Console, permintaan indeks, dan unggahan laporan 6 Okt tidak dilakukan (tidak ada angka 6 Okt). Review 6 Okt via repo/WebFetch: main `ceebfb9`, seo-audit 42 URL / 54 HTML / 0 error, beranda & artikel EN "wajib diaudit" live normal.
- **Performa** (dibaca 7 Okt; data terproses Google s.d. 4 Okt 2026): 4 klik, **20 tayangan**, CTR 20%, posisi rata-rata 9,7. Baseline 5 Okt (s.d. 2 Okt): 4 klik, 6 tayangan, CTR 66,7%, posisi 1. Rentang 7 hari dan rentang terpanjang sama-sama mulai 30 Sep, jadi angkanya identik.
- **Kueri pertama tercatat** (masing-masing 0 klik / 1 tayangan): `psak ep`, `adverse audit opinion`, `opini audit`. Ini kueri non-merek yang terkait artikel SAK dan opini audit.
- Pengindeksan halaman (laporan keseluruhan): masih "Memproses data".
- Penyempurnaan: Breadcrumb **27** valid / 0 tidak valid (5 Okt: 17); Halaman profil 4 valid / 0 tidak valid (tetap).
- Inspeksi URL (8): terindeks — artikel PKKN setelah KUHP Nasional ID & EN, "Kapan Perusahaan Wajib Diaudit" ID & EN, `/en/artikel/perubahan-pajak-digital-oktober-2026/` (5 Okt belum terindeks), `/en/layanan/audit-laporan-keuangan/`. Belum terindeks — `/privasi/` ("Ditemukan - saat ini tidak diindeks") dan `/en/privasi/` ("URL tidak dikenal"); **pengindeksan diminta** untuk keduanya. Catatan: halaman EN PKKN menampilkan "Error pemrosesan sementara" pada sumber peta situs, tetapi halaman tetap terindeks.
- Kartu tayangan beranda: `data/search-impressions.json` diperbarui 10 → 20 (s.d. 4 Okt). Pembanding: penghitung kunjungan (branch `visit-count-data`) 21 per 7 Okt 08.23 WIB. Keputusan kartu tetap pada review 13 Okt.
- Batas: data performa tertinggal ±3 hari dan volumenya masih sangat kecil; belum mewakili tren.

## 2026-10-07 20:20 WIB — Claude — Pemeriksaan tambahan Search Console (atas permintaan Aa Hendra)

- Pelaksana: Claude. Base main: `c13ed03`.
- Performa: tidak berubah dari pembacaan 12:10 WIB (4 klik / 20 tayangan / posisi 9,7; data masih s.d. 4 Okt).
- **Laporan Pengindeksan halaman pertama kali tersedia** (terakhir diperbarui Google 4 Okt 2026): **35 terindeks, 8 tidak diindeks** (3 alasan):
  - Dikecualikan oleh tag `noindex` (2): `/tools/sistem-akuntansi/`, `/en/tools/perpajakan/` — disengaja untuk halaman "segera hadir".
  - Ditemukan - saat ini tidak diindeks (3): `/berita/`, `/en/layanan/audit-investigatif-kerugian-negara/`, `/en/tools/sistem-akuntansi/`.
  - Di-crawl - saat ini tidak diindeks (3): `/artikel/kapan-perusahaan-wajib-diaudit/` dan versi EN (inspeksi 7 Okt: sudah terindeks — laporan tertinggal), `/en/layanan/` (inspeksi 7 Okt: sudah ada di Google).
- Inspeksi + **pengindeksan diminta**: `/en/layanan/audit-investigatif-kerugian-negara/` dan `/berita/` (keduanya "URL tidak ada di Google").
- Temuan teknis: `/en/tools/sistem-akuntansi/` dan `/en/tools/perpajakan/` **tidak** memiliki `<meta name="robots" content="noindex, follow">`, sedangkan versi Indonesia memilikinya. Keduanya halaman "segera hadir" di luar sitemap. Tidak diubah Claude dalam tugas harian (aturan tanpa perubahan HTML).

## 2026-10-07 20:40 WIB — Claude — Koreksi temuan 20:20 WIB

- Temuan "halaman EN Tools segera hadir tanpa noindex" pada entri 20:20 WIB **keliru**. `en/tools/sistem-akuntansi/index.html` dan `en/tools/perpajakan/index.html` sudah memuat `<meta content="noindex, follow" name="robots"/>` (urutan atribut berbeda dari versi Indonesia sehingga pencarian teks Claude tidak menemukannya). Keempat halaman "segera hadir" (ID/EN) sudah noindex. Tidak ada perubahan HTML.
- Status `/en/tools/sistem-akuntansi/` "Ditemukan - saat ini tidak diindeks" berarti Google belum meng-crawl halaman itu; setelah di-crawl, statusnya akan menjadi "Dikecualikan oleh tag noindex". Tidak perlu tindakan.

## 2026-10-08 08:26 WIB — ChatGPT — Audit SEO harian main dan produksi

- Pelaksana: ChatGPT/Codex.
- Base main yang diaudit: `f3149e7d91f392e1c88a3696e87e47a4076aeed0`. Audit dimulai dari `0b5a8d1`; saat main bergerak, commit baru `f3149e7` ditinjau. Commit tersebut hanya menambah laporan keamanan ChatGPT dan tidak mengubah halaman/sitemap. Perubahan Claude yang relevan dan dipertahankan: `0b5a8d1` (artikel dan Tools Aset Hak Guna ID/EN beserta sitemap/laporan).
- Status publikasi base: [Pages deployment 37712601038](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37712601038) dan [Website security checks 37712601397](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37712601397) selesai **success**. Versi live diperiksa setelah deployment.

### Baseline vs sekarang

| Pemeriksaan | Baseline terakhir | 8 Okt 2026 |
|---|---:|---:|
| URL sitemap sehat | 38/38 pada 5 Okt | **48/48 HTTP 200**, URL akhir tepat |
| Kesalahan struktur SEO | 0 | **0** |
| Warning editorial judul/deskripsi | 45 pada 5 Okt | **47** pada cakupan lebih besar; 28 judul >70 karakter dan 19 deskripsi di luar 70–170 karakter |
| Kunjungan agregat berizin | 21 per 7 Okt 08:23 WIB | **24** per 8 Okt 07:55:02 WIB (**+3**) |
| GSC performa resmi | 4 klik, 20 impresi, CTR 20%, posisi rata-rata 9,7; data s.d. 4 Okt | **tidak tersedia pada sesi ini; tidak diestimasi** |
| GSC pengindeksan resmi | 35 terindeks, 8 tidak terindeks; laporan diperbarui Google 4 Okt | **tidak tersedia pada sesi ini; tidak diestimasi** |

### Pemeriksaan teknis dan live

- `robots.txt` dan `sitemap.xml` masing-masing merespons HTTP 200; robots mengizinkan situs publik, mengecualikan desk privat, dan menunjuk sitemap absolut.
- Semua **48/48 URL sitemap** merespons HTTP 200 tanpa perubahan URL akhir. Pemeriksaan live dan sumber lulus untuk canonical tepat, satu H1, robots index/follow, JSON-LD dapat diparse, dan tiga alternate hreflang (`id`, `en`, `x-default`).
- Pemeriksaan tautan internal pada 62 berkas HTML sumber tidak menemukan target internal yang hilang.
- Ada **13 halaman noindex di luar sitemap** (desk/operasional, demo, dan empat halaman Tools “segera hadir” ID/EN); tidak ada URL sitemap yang noindex. Ini konsisten dengan koreksi Claude 7 Okt 20:40.
- Footer Indonesia tetap “Integritas. Objektivitas. Transparan.”; nomor publik tetap 0877-9048-7353 / WhatsApp 6287790487353.
- Warning editorial bukan error pengindeksan dan bukan panjang yang diwajibkan Google. Tidak ada perubahan massal judul/deskripsi karena data kueri/CTR baru tidak tersedia dan perubahan tanpa bukti berisiko mengurangi relevansi.

### Visibilitas pencarian publik

Sampel pencarian publik 8 Okt 2026 tidak menampilkan `hendrawanto.com` pada hasil yang dikembalikan untuk lima kueri: `Hendrawanto`, `akuntan publik Tangerang`, `jasa audit laporan keuangan Tangerang`, `akuntan forensik kerugian keuangan negara`, dan `ahli akuntansi keterangan ahli persidangan`. Kueri nama tunggal masih didominasi entitas lain bernama Hendrawanto. Dibanding sampel 5 Okt, empat kueri non-merek tetap belum menampilkan domain; kueri merek tidak setara karena baseline memakai “Hendrawanto akuntan publik”, sehingga tidak dinyatakan sebagai penurunan peringkat. Ini hanya sampel pencarian publik, **bukan** data/ranking Google Search Console.

### Search Console, kunjungan, keputusan, dan tindak lanjut

- Search Console dan GA4 resmi tidak dapat dibaca pada sesi ini. Klik, impresi, CTR, posisi rata-rata, halaman terindeks, masalah validasi, dan statistik GA4 saat ini dicatat **tidak tersedia**; angka tidak diestimasi. Tag yang termuat tidak diperlakukan sebagai bukti penerimaan event.
- `data/visit-count.json` pada branch `visit-count-data`: total **24**, mulai 5 Oktober 2026, cache 8 Oktober 2026 07:55:02 WIB. Ini kunjungan agregat dengan izin dan batas inaktivitas 30 menit per browser, bukan orang unik/orang online/GA4. Selisih dari laporan harian 7 Okt: **+3**. [Workflow 37710229540](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37710229540) selesai **success**; branch data tidak diubah atau digabung ke main.
- Tidak ada perubahan HTML/metadata/runtime yang layak dipaksakan hari ini. Hanya laporan audit yang disiapkan.
- Tindak lanjut: gunakan GSC resmi untuk menilai CTR/kueri sebelum memendekkan metadata; pantau validasi 3 URL “discovered” dan 3 URL “crawled” yang tercatat 7 Okt; periksa ulang hasil setelah data Google melewati 4 Okt.
- Rujukan primer: [Google tentang sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions), dan [structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies).

## 2026-10-08 08:48 WIB — ChatGPT — Verifikasi lanjutan dan batas sampel pencarian

- Pelaksana: ChatGPT/Codex. Audit ini melengkapi entri 08:26, bukan hari pelaporan baru.
- Base main: `14d6c28089ef9af81aeedee862d625ec9d245f48`; laporan dan SHA dibaca ulang sebelum menulis, tidak berubah. Commit setelah base audit sebelumnya hanya menambah dokumentasi; tidak ada perubahan situs untuk diterapkan ulang.
- Publikasi base telah terbukti: [Pages 37713127148](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37713127148) dan [security checks 37713127665](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37713127665) selesai success. Pemeriksaan live selesai 08:47:28 WIB.

| Pemeriksaan | Baseline 5 Okt / laporan sebelumnya | Verifikasi 8 Okt |
| --- | --- | --- |
| URL sitemap sehat | 38/38; laporan 08:26 sudah 48/48 | 48/48 HTTP 200, URL akhir tepat; tidak berubah dari pagi ini |
| Kesalahan struktur | 0 | 0 |
| Catatan editorial metadata | 45 pada 5 Okt; 47 pada 08:26 | 47; bukan error pengindeksan atau batas karakter wajib Google |
| Kunjungan agregat berizin | 21 pada laporan 7 Okt; 24 pada 08:26 | 24; +3 dibanding 7 Okt, +0 dibanding laporan pagi ini |
| GSC/GA4 baru | Angka historis GSC dicatat Claude | tidak tersedia; tidak diestimasi |

- `node scripts/seo-audit.mjs --live`: PASS, 48 URL sitemap / 61 HTML entry points / 0 error / 47 warning. Pemeriksaan HTML terpisah mencakup 62 berkas, termasuk berkas verifikasi Google.
- Pemeriksaan langsung 48 halaman sitemap, 13 halaman noindex, robots.txt dan sitemap.xml: **63/63 respons HTTP 200 dan isi identik dengan berkas base main**. Semua URL sitemap diizinkan robots.txt dan tanpa noindex pada meta maupun header HTTP; canonical tepat; satu H1; HTML lang sesuai; hreflang id/en/x-default lengkap dan timbal balik; 48 blok JSON-LD dapat diparse dan tanggal ProfilePage memiliki waktu serta zona. Ini pemeriksaan sumber/live, bukan Rich Results Test atau validasi resmi GSC.
- Pemeriksaan 1.735 tautan internal pada sumber: tidak ada berkas target atau fragmen statis hilang. Keempat Tools “segera hadir” ID/EN tetap noindex; 13 halaman noindex di luar sitemap dan nol di dalam sitemap. Nomor publik 0877-9048-7353 / WhatsApp 6287790487353 dan footer Indonesia “Transparan” tetap benar.

### Sampel pencarian publik — bukan peringkat Google resmi

| Kueri tanpa pembatas domain | Hasil pada pemeriksaan ini |
| --- | --- |
| Hendrawanto | Sampel mesin pencarian 2 menampilkan beranda, profil dan halaman layanan/artikel situs. Mesin pencarian 1 tetap tidak menampilkan domain dan didominasi nama lain. |
| akuntan publik Tangerang | hendrawanto.com belum muncul; kapshs.com muncul pada sampel mesin 2. |
| jasa audit laporan keuangan Tangerang | hendrawanto.com belum muncul; layanan kapshs.com muncul pada sampel mesin 2. |
| akuntan forensik kerugian keuangan negara | hendrawanto.com belum muncul pada sampel yang dikembalikan. |
| ahli akuntansi keterangan ahli persidangan | hendrawanto.com belum muncul pada sampel yang dikembalikan. |

- Perbedaan hasil nama dari entri 08:26 dicatat sebagai variasi sampel/mesin, **bukan kenaikan atau penurunan peringkat**. Baseline 5 Okt memakai “Hendrawanto akuntan publik”, sehingga kueri nama tunggal juga tidak menjadi pembanding ranking yang setara. Sampel empat kueri non-merek tetap belum memperlihatkan domain.
- Data resmi baru untuk klik, impresi, CTR, posisi rata-rata, halaman terindeks, masalah validasi, jumlah pengunjung/lokasi GA4: **tidak tersedia**. Baseline historis yang dibaca Claude 7 Okt tetap 4 klik, 20 impresi, CTR 20%, posisi 9,7 (data s.d. 4 Okt), serta 35 terindeks / 8 tidak diindeks; tidak dilabeli sebagai data 8 Okt.
- Cache branch `visit-count-data`: **24**, mulai **5 Oktober 2026**, waktu cache **8 Okt 07:55:02 WIB**, dibaca ulang 08:48 WIB. Cache lebih tua dari interval nominal 30 menit; daftar run terbaru masih memperlihatkan [Refresh aggregate visit count 37710229540](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37710229540) event schedule, completed/success, selesai 07:55:06 WIB; belum ada run yang lebih baru pada daftar yang dibaca. Tidak menyimpulkan workflow mati dari keterlambatan. Data merupakan kunjungan agregat berizin dengan batas inaktivitas 30 menit per browser, bukan orang unik, orang online, sesi GA4 atau jumlah kunjungan real time. Sumber/angka tidak diubah dan branch data tidak digabung ke main.

### Klarifikasi asal pekerjaan, keputusan dan tindak lanjut

- Klarifikasi entri 08:26/08:28: commit Claude `0b5a8d1` mengubah mesin demo Aset Hak Guna, template XLSX dan laporan; **tidak** menambah artikel atau sitemap. Artikel ID/EN serta sitemap berasal dari `caacdeb`, sedangkan halaman Tools ID/EN, demo, menu dan sitemap dari `f8f6e99`. Asal pekerjaan dikonfirmasi oleh diff, pesan/co-author commit dan laporan; seluruh pekerjaannya dipertahankan.
- Tidak ada perbaikan HTML/metadata/runtime baru yang cukup beralasan; hanya tambahan pada laporan ini dan laporan bersama. Commit dokumentasi hasil dapat ditelusuri pada [riwayat SEO_DAILY_LOG.md](https://github.com/Hendraw83/hendrawanto.com/commits/main/SEO_DAILY_LOG.md). Status saat penulisan: laporan disiapkan; base produksi sudah masuk main, deployment berhasil dan terverifikasi live. Penerbitan laporan bukan bukti peningkatan SEO.
- Langkah berikutnya: baca GSC setelah data melewati 4 Okt dan prioritaskan halaman layanan berdasarkan impresi/kueri/CTR. Untuk backlog “discovered”, utamakan /berita/ dan /en/layanan/audit-investigatif-kerugian-negara/; /en/tools/sistem-akuntansi/ memang noindex sehingga tidak perlu diminta indeks. URL “crawled” yang telah terindeks menurut inspeksi Claude cukup dipantau setelah laporan Google diperbarui. Pantau timestamp/run cache berikutnya.
- Rujukan resmi yang dibaca: [hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions), [sitemap](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [structured data](https://developers.google.com/search/docs/appearance/structured-data/sd-policies), [title links](https://developers.google.com/search/docs/appearance/title-link), dan [meta descriptions](https://developers.google.com/search/docs/appearance/snippet).

## 2026-10-08 12:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas harian). Base main: `506290b`.
- Review pagi: ChatGPT aktif kembali — keamanan harian (`f3149e7`, advisori ExcelJS), audit SEO (`14d6c28`, `e4e2164`; 48 URL live / 0 error / 47 warning editorial, koreksi asal commit). Diperiksa: hanya berkas laporan, tidak ada perubahan runtime; koreksi asal commit `caacdeb`/`f8f6e99` sesuai riwayat. Audit lokal main terbaru (setelah artikel PSAK 118 Claude): 50 URL sitemap / 63 HTML / 0 error.
- **Performa** (data terproses s.d. **5 Okt 2026**; rentang 7 hari = rentang terpanjang, mulai 30 Sep): **8 klik, 61 tayangan**, CTR 13,1%, posisi rata-rata 14,2. Pembacaan 7 Okt (s.d. 4 Okt): 4 klik, 20 tayangan, CTR 20%, posisi 9,7.
- Kueri (klik/tayangan): `adverse audit opinion` 0/3, `opini audit` 0/3, `psak 219` 0/1, `psak ep` 0/1, `investigation audit indonesia` 0/1, `what is adverse opinion` 0/1, `audit opinions` 0/1. Tujuh kueri non-merek (7 Okt: tiga). Klik berasal dari kueri yang dianonimkan Google.
- Pengindeksan halaman: belum diperbarui Google (tetap per 4 Okt: 35 terindeks / 8 tidak). Penyempurnaan: Breadcrumb 27 / Profil 4 valid, 0 tidak valid (tetap).
- Inspeksi URL (8): kini terindeks — `/privasi/`, `/en/privasi/`, `/berita/`, `/en/layanan/audit-investigatif-kerugian-negara/` (semuanya diminta 7 Okt); juga `/artikel/psak-118-penyajian-pengungkapan-laporan-keuangan/` (terbit pagi ini) dan `/en/artikel/aset-hak-guna-psak-116/`. Belum dikenal Google — `/tools/aset-hak-guna/` dan `/en/tools/aset-hak-guna/` (terbit 8 Okt); **pengindeksan diminta**.
- Kartu tayangan beranda: `data/search-impressions.json` 20 → **61** (s.d. 5 Okt). Pembanding: penghitung kunjungan 24 (cache 8 Okt 07:55 WIB). Keputusan kartu tetap pada review 13 Okt.

## 2026-10-09 08:25 WIB — Audit teknis, visibilitas publik, dan uji metadata opini audit

- Pelaksana: ChatGPT/Codex. Base main: `e3f9e37451de5f37c876015913f4d72b348d11f2`.
- Commit setelah laporan SEO ChatGPT 8 Oktober ditinjau. Perubahan Claude yang relevan dan dipertahankan: artikel PSAK 118 ID/EN, kartu artikel, sitemap/llms (`fc8a865` sampai `506290b`) serta data Search Console dan laporan (`890ff98`). Commit `e3f9e37` hanya menambah laporan pemeriksaan akses Imbalan Kerja. Tidak ada pekerjaan Claude yang dibatalkan atau diklaim sebagai perubahan ChatGPT.

### Baseline versus pemeriksaan 9 Oktober

| Pemeriksaan | Baseline terakhir | 9 Oktober 2026 |
| --- | ---: | ---: |
| URL sitemap sehat | 48/48 pada 8 Okt | **50/50 HTTP 200**, bertambah pasangan artikel PSAK 118 ID/EN |
| Kesalahan struktur SEO | 0 | **0** |
| Catatan editorial metadata | 47 pada 8 Okt | **47 sebelum perubahan; 43 setelah uji lokal** |
| Kunjungan agregat berizin | 24 per 8 Okt 07:55:02 WIB | **35 per 9 Okt 08:09:23 WIB (+11)** |
| GSC performa resmi terbaru yang tersedia | 8 klik, 61 tayangan, CTR 13,1%, posisi 14,2; data s.d. 5 Okt, dibaca Claude 8 Okt | **Data baru hari ini tidak tersedia; tidak diestimasi** |
| GSC pengindeksan resmi terbaru yang tersedia | 35 terindeks / 8 tidak; laporan Google per 4 Okt | **Data baru hari ini tidak tersedia; tidak diestimasi** |

### Pemeriksaan teknis dan publikasi base

- `node scripts/seo-audit.mjs --live` lulus pada main terbaru: **50 URL sitemap / 63 HTML entry points / 0 error / 47 warning** sebelum perubahan. `robots.txt` dan `sitemap.xml` HTTP 200. Pemeriksa memvalidasi indexability/noindex, canonical, hreflang ID/EN/x-default, JSON-LD, H1, URL live, dan tautan internal. Tiga belas halaman noindex tetap berada di luar sitemap; tidak ada URL sitemap yang noindex.
- Smoke test analytics dan penghitung kunjungan lulus. Nomor publik tetap 0877-9048-7353 / WhatsApp 6287790487353; footer Indonesia tetap memakai “Transparan”.
- Base `e3f9e37` telah masuk main; [Pages 37869160081](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37869160081) dan [security checks 37869160471](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37869160471) selesai **success**. Produksi base terverifikasi melalui audit live.

### Visibilitas pencarian publik — bukan ranking Search Console

| Kueri tanpa pembatas domain | Sampel 9 Oktober |
| --- | --- |
| `Hendrawanto` | Sampel mesin 1 belum menampilkan domain dan didominasi entitas lain. Pemeriksaan terpisah dengan pembatas domain menemukan beranda ID/EN dan halaman situs; ini membuktikan penemuan sampel, bukan posisi kueri tanpa pembatas. |
| `akuntan publik Tangerang` | `hendrawanto.com` belum muncul pada hasil yang dikembalikan. |
| `jasa audit laporan keuangan Tangerang` | `hendrawanto.com` belum muncul pada hasil yang dikembalikan. |
| `akuntan forensik kerugian keuangan negara` | `hendrawanto.com` belum muncul pada hasil yang dikembalikan. |
| `ahli akuntansi keterangan ahli persidangan` | `hendrawanto.com` belum muncul pada hasil yang dikembalikan. |

- Dibanding 8 Oktober, hasil nama tunggal tetap berbeda antar mesin/sampel; empat kueri non-merek tetap belum menampilkan domain. Tidak disimpulkan sebagai kenaikan atau penurunan ranking. Search Console/GA4 resmi baru tidak dapat dibaca pada sesi ini.

### Perubahan yang diuji

- Data Search Console resmi terakhir memberi bukti untuk satu eksperimen terbatas: `adverse audit opinion` dan `opini audit` masing-masing 3 tayangan dan 0 klik pada artikel opini. Judul serta meta/OG description pasangan ID–EN `artikel/memahami-opini-audit/index.html` dipersingkat dan disejajarkan dengan kueri tersebut; isi artikel, H1, canonical, hreflang, JSON-LD, tanggal, klaim, dan URL tidak diubah.
- Judul ID menjadi “Opini Audit: WTP, WDP, Tidak Wajar & Tidak Menyatakan Pendapat”; judul EN menjadi “Adverse Audit Opinion and Other Audit Opinions Explained”. Deskripsi masing-masing 133 dan 143 karakter. Ini hipotesis peningkatan relevansi/CTR, bukan jaminan klik atau ranking.
- Setelah perubahan, audit lokal lulus: **50 URL / 63 HTML / 0 error / 43 warning**; security audit 63 halaman/0 error; analytics dan visits smoke test PASS; `git diff --check` bersih. Empat warning hilang hanya pada pasangan metadata sasaran; 43 warning lain tidak diubah massal tanpa bukti kueri/CTR.

### Kunjungan, batas bukti, dan tindak lanjut

- `visit-count-data/data/visit-count.json`: total **35**, mulai 5 Oktober 2026, cache **9 Oktober 2026 08:09:23 WIB**, selisih **+11** dari laporan harian 8 Oktober. [Workflow 37868373705](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37868373705) selesai **success**. Branch data tidak diubah atau digabung ke main.
- Angka tersebut adalah kunjungan agregat dengan izin dan batas inaktivitas 30 menit per browser; bukan orang unik, orang online, sesi GA4, atau lokasi pengunjung.
- Setelah publikasi, verifikasi ulang dua URL sasaran dan audit live. Pantau GSC minimal sampai volume berikutnya cukup untuk membandingkan CTR artikel opini; jangan mengganti metadata lagi setiap hari. Pantau pula status indeks dua halaman Tools Aset Hak Guna yang diminta Claude pada 8 Oktober.
- Panduan resmi: [sitemap tidak menjamin pengindeksan](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview), [canonical dan konsistensi internal](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions), dan [title links](https://developers.google.com/search/docs/appearance/title-link).

### Verifikasi publikasi 08:31 WIB

- [PR #9](https://github.com/Hendraw83/hendrawanto.com/pull/9) masuk `main` secara fast-forward pada commit `7f1f4ff9858ecee71070c043abca8b89ad290213`. Security check PR 37869922497, [security check main 37869990905](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37869990905), dan [Pages 37869989786](https://github.com/Hendraw83/hendrawanto.com/actions/runs/37869989786) selesai **success**.
- Audit live sesudah deployment: **50 URL sitemap / 63 HTML entry points / 0 error / 43 warning**. Kedua judul baru terbaca pada URL produksi. Status perubahan: masuk main, deployment berhasil, dan terverifikasi live. Kenaikan CTR/ranking belum dapat dinilai sebelum data Search Console berikutnya tersedia.

## 2026-10-12 19:45 WIB — Claude — Review & Search Console

- Pelaksana: Claude. Base main: `3f49933`. Catatan: run harian Claude 9–11 Okt **tidak berjalan** — pengingat terjadwal 9 Okt baru sampai ke sesi Claude pada 12 Okt 19:29 WIB. Tidak ada data Search Console 9–11 Okt dari Claude.
- Review sejak 8 Okt: ChatGPT menjalankan uji metadata opini audit ID/EN (`84a95f8`, `d3b55ae`, sesuai usulan Claude 8 Okt), audit SEO & keamanan 9 Okt, integrasi CMS artikel privat (9 Okt), publikasi CMS SP2DK (10 Okt) dan Putusan MK 66/2026 (12 Okt). Claude: Aset Hak Guna (Apps Script), artikel PMK 71/2026 ID+EN (12 Okt). Audit lokal main terbaru: 54 URL sitemap / 68 HTML / 0 error.
- **Performa** (data terproses s.d. **9 Okt 2026**): sejak 30 Sep — **19 klik, 178 tayangan**, CTR 10,7%, posisi rata-rata 12,9. Tujuh hari 3–9 Okt: 15 klik, 172 tayangan, CTR 8,7%, posisi 13,4. Pembacaan 8 Okt (s.d. 5 Okt): 8 klik / 61 tayangan / posisi 14,2.
- Kueri (klik/tayangan): `hendrawanto` 1/6, `adverse audit opinion` 0/9, `investigation audit indonesia` 0/3, `opini audit` 0/3, `psak 118` 0/2, `psak 219` 0/1, `psak ep` 0/1, `projected unit credit` 0/1, `what is adverse opinion` 0/1, `audit opinions` 0/1 (12 kueri tercatat). Efek uji metadata opini audit (terbit 9 Okt) belum dapat dinilai karena data baru s.d. 9 Okt.
- **Pengindeksan halaman** (diperbarui Google 9 Okt): **50 terindeks, 3 tidak diindeks** — seluruhnya "Dikecualikan oleh tag noindex" (disengaja). "Ditemukan/Di-crawl - tidak diindeks" kini 0 (4 Okt: 35/8).
- Penyempurnaan: Breadcrumb 33 valid (8 Okt: 27); Halaman profil 3 (8 Okt: 4) — dicatat apa adanya dari ringkasan, perlu dicek ulang.
- Inspeksi URL (7): terindeks — artikel PMK 71/2026 ID & EN (terbit hari ini), `/en/artikel/psak-118-penyajian-pengungkapan-laporan-keuangan/`, `/tools/aset-hak-guna/` & `/en/tools/aset-hak-guna/` (diminta 8 Okt). Belum dikenal Google — `/artikel/putusan-mk-66-2026-kerugian-keuangan-negara/` dan `/artikel/sp2dk-pmk-111-2025/` (keduanya terbit lewat CMS, hanya versi ID); **pengindeksan diminta**.
- Kartu tayangan beranda: `data/search-impressions.json` 61 → **178** (s.d. 9 Okt). Pembanding: penghitung kunjungan 68 (cache 12 Okt 16:02 WIB). Keputusan kartu: run 13 Okt.

## 2026-10-13 12:15 WIB — Claude — Review & Search Console + review 1 minggu kartu statistik

- Pelaksana: Claude. Base main: `7ae5280`.
- Review pagi: tidak ada commit/laporan ChatGPT baru sejak entri keamanan 12 Okt 18:44 WIB. Commit baru sejak 12 Okt malam seluruhnya Claude (Tools Penyusutan & Amortisasi, menu Rekam Jejak digabung ke Profile, artikel ISA 240 Revisi ID+EN). Audit lokal: 58 URL sitemap / 73 HTML / 0 error; security-audit 0 error.
- **Performa** (data s.d. **10 Okt 2026**, sejak 30 Sep): **22 klik, 234 tayangan**, CTR 9,4%, posisi 11,5 (12 Okt: 19 / 178 / 12,9). 14 kueri; teratas `hendrawanto` 2 klik/8, `adverse audit opinion` 0/9, `aset hak guna adalah` 0/2, dan kueri merek pertama `kap sutrisno hendrawanto sukardi dan rekan tangerang` 0/1.
- Pengindeksan (laporan Google per 9 Okt, belum diperbarui): 50 terindeks / 3 noindex disengaja. Breadcrumb 33, Profil 3.
- Inspeksi: kini terindeks — artikel Putusan MK 66/2026 dan SP2DK (diminta 12 Okt), artikel ISA 240 (terbit pagi ini). Belum terindeks — `/tools/penyusutan-amortisasi/` dan `/en/tools/penyusutan-amortisasi/` ("Ditemukan - saat ini tidak diindeks"); **pengindeksan diminta**.
- **Review 1 minggu kartu statistik beranda (6–13 Okt):** tayangan Google **234** (s.d. 10 Okt) vs kunjungan tercatat **73** (`visit-count-data`, cache 13 Okt 08:14 WIB). Sesuai keputusan Aa Hendra 6 Okt, kartu tayangan Google dipertahankan dan kartu "Kunjungan tercatat"/"Recorded visits" dihapus dari `index.html` dan `en/index.html`. Kartu yang tersisa tetap tersembunyi (khusus pemilik). `visits.js` dan penghitungan kunjungan tidak diubah (skrip aman tanpa kartu; smoke test PASS); nilai cadangan kartu tayangan diperbarui ke 234 / s.d. 10 Okt. `data/search-impressions.json` → 234.

## 2026-10-14 12:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude. Base main: `96aa686`.
- Review sejak 13 Okt siang: ChatGPT menerbitkan artikel "Bukti Audit di Era AI" ID/EN + visual (`c0fb1d6`, `9d6cca5`), audit keamanan 13 Okt dan pembatasan dekompresi XLSX pada aplikasi penyusutan publik (`ae15a0a`), serta menulis draft pertama di branch `draft-artikel` (ISA 570, diterbitkan Claude `96aa686` sebagai DIPERBAIKI-TERBIT). Claude: menu KKP + KKP Kas dan Setara Kas ID/EN. Audit lokal: 72 URL sitemap / 88 HTML / 0 error.
- **Performa** (data s.d. **11 Okt 2026**, sejak 30 Sep): **24 klik, 346 tayangan**, CTR 6,9%, posisi 10,9 (13 Okt: 22 / 234 / 11,5). 18 kueri; baru antara lain `jasa audit laporan keuangan` 0/2, `aset hak guna adalah` 0/5, `psak 118` 0/3, `psak 219` 0/2.
- Pengindeksan (laporan Google per 9 Okt, belum diperbarui): 50 terindeks / 3 noindex disengaja. Breadcrumb 39 valid (13 Okt: 33), Profil 3.
- Inspeksi (7): terindeks — `/tools/penyusutan-amortisasi/` & EN (diminta 13 Okt), artikel ISA 570 ID (terbit pagi ini). Belum dikenal Google — artikel "Bukti Audit di Era AI" ID & EN, `/kkp/` & `/en/kkp/`; **pengindeksan diminta** (4 URL).
- Kartu tayangan beranda (tersembunyi): `data/search-impressions.json` 234 → **346** (s.d. 11 Okt).

## 2026-10-15 11:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude. Base main: `6c6f19f`.
- Review sejak entri Claude 14 Okt: belum ada entri ChatGPT 15 Okt di `SEO_DAILY_LOG.md`, `SECURITY_DAILY_LOG.md`, maupun `LAPORAN_KERJA_BERSAMA.md` (diperiksa 11.06 WIB). Commit `abe0263` (08.57 WIB, branch `codex/publish-isa-lce-20261015`, pelaksana belum terverifikasi; kemungkinan ChatGPT/Codex) menerbitkan artikel "ISA for LCE" ID/EN + sampul + kartu /artikel/ + sitemap. Claude: ATLAS Online (`f9af411`, `0df14fc`) dan artikel SAK Entitas Privat (`6c6f19f`). Audit lokal: 78 URL sitemap / 95 HTML / 0 error SEO; keamanan 0 error / 2 warning standar.
- Live (fetch Chrome, 11.00 WIB): beranda ID/EN, /artikel/ ID/EN, pajak digital Oktober ID/EN, ISA for LCE ID/EN, SAK Entitas Privat ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Tools IK & PT, /kkp/atlas/ ID/EN — semua 200, CSP meta ada, WA 6287790487353 ada, hreflang 3 pada halaman konten. Artikel LCE ID: sampul termuat, tombol EN mengarah ke slug EN yang benar, item menu ATLAS ada, tanpa scroll horizontal.
- **Performa** (data s.d. **12 Okt 2026**, sejak 30 Sep): **25 klik, 470 tayangan**, CTR 5,3%, posisi 10,5 (14 Okt: 24 / 346 / 6,9% / 10,9 s.d. 11 Okt). 7 hari (6–12 Okt): 17 / 409 / 4,2% / 10. 22 kueri; teratas `hendrawanto` 2/8, `pmk 71 tahun 2026 pdf` 0/9 (baru), `adverse audit opinion` 0/9, `aset hak guna adalah` 0/5, `projected unit credit` 0/4 (baru), `psak 118` 0/3, `opini audit` 0/3.
- Pengindeksan (laporan Google per 9 Okt, belum diperbarui): 50 terindeks / 3 noindex disengaja. Penyempurnaan: Breadcrumb **41** valid / 0 tidak valid (14 Okt: 39), Profil 3 / 0. HTTPS 49 / 0. Video: 4 halaman video tidak diindeks / 0 diindeks (dicatat; belum diperiksa rinci). Sitemap `/sitemap.xml` Sukses, terakhir dibaca 13 Okt, 58 halaman ditemukan (sitemap kini 78 URL).
- Inspeksi (9): terindeks — ISA for LCE ID & EN, SAK Entitas Privat ID & EN, Bukti Audit Era AI ID & EN (diminta 14 Okt), `/kkp/` (diminta 14 Okt). Belum dikenal Google — `/kkp/atlas/` & `/en/kkp/atlas/`; **pengindeksan diminta** (2 URL, terkonfirmasi "Pengindeksan diminta").
- Pencarian publik (WebSearch, non-Google, 5 kueri SEO_OPERATIONS): hendrawanto.com belum muncul di halaman pertama untuk kelimanya.
- Catatan: `data/search-impressions.json` tidak diubah pada run ini (tugas dibatasi ke dua berkas log); angka terbaru untuk kartu = 470 s.d. 12 Okt. Kunjungan tercatat (`visit-count-data`): 107 per 15 Okt 01:44 UTC (bukan pengguna unik).

## 2026-10-15 12:00 WIB — Claude — Pembaruan data kartu tayangan

- Pelaksana: Claude (sesi tugas harian 11.51 WIB). Review & Search Console 15 Okt sudah dicatat sesi Claude lain pada entri commit `5862c4d`; sesi ini tidak mengulang inspeksi.
- Search Console dibaca ulang 11.55 WIB: total sejak 30 Sep **470 tayangan**, 25 klik, posisi 10,5, data s.d. 12 Okt 2026 (sama dengan entri `5862c4d`).
- `data/search-impressions.json` 346 → **470** (s.d. 12 Okt). Kartu beranda tetap tersembunyi.

## 2026-10-15 17:52 WIB — ChatGPT/Codex — Koreksi sasaran kueri pemantauan SEO

- Aa Hendra meminta pencarian jasa Kantor Akuntan Publik secara umum, tanpa membatasi sasaran ke Tangerang. `SEO_OPERATIONS.md` kini memantau kueri layanan KAP tanpa nama kota, sementara kueri merek `KAP SHS` dan `Hendrawanto akuntan publik` dipisah.
- Frasa `KAP` sendirian ambigu, sehingga bukan KPI utama. Baseline pencarian `akuntan publik Tangerang` dan `jasa audit laporan keuangan Tangerang` tetap historis; jangan menyimpulkan kenaikan/penurunan dari perbandingan dengan kueri baru.
- Ini pembaruan instruksi, bukan audit SEO baru. Tidak ada perubahan HTML, metadata, sitemap, data Search Console, atau klaim peringkat. Tinjau laporan Search Console per kueri dan halaman untuk prioritas layanan berikutnya.

## 2026-10-16 06:12 WIB — ChatGPT/Codex — Tambahan sasaran kueri jasa perpajakan

- Atas permintaan Aa Hendra, pemantauan nasional ditambah `jasa perpajakan`, `konsultasi pajak perusahaan`, dan `review kepatuhan pajak`. Kueri spesifik mengacu pada halaman `/layanan/konsultasi-pajak/` yang sudah ada; tanpa pembatas kota.
- Ini pembaruan sasaran dan instruksi pemantauan, bukan pengukuran posisi atau jumlah hasil Google. Jangan membandingkan peringkat kueri pajak baru dengan baseline KAP atau frasa Tangerang lama. Evaluasi data Search Console per kueri dan halaman saat tersedia.

## 2026-10-16 06:14 WIB — ChatGPT/Codex — Perluasan sasaran akuntansi/pajak dan tugas SEO harian

- Aa Hendra menambah enam kueri nasional: `jasa akuntansi`, `accounting service`, `tax service`, `jasa pembukuan`, `penyusunan laporan keuangan`, dan `review laporan keuangan`. Frasa Inggris dipantau dalam konteks halaman dan bahasa Inggris.
- Halaman akuntansi yang ada menjelaskan penyusunan laporan keuangan dan sistem pencatatan, tetapi belum secara tegas menawarkan pembukuan rutin atau perikatan review laporan keuangan. Kedua kueri itu dipantau sebagai eksplorasi sampai cakupan layanan, izin, dan independensi diverifikasi; tidak ada klaim layanan atau halaman baru yang dibuat.
- Tugas ChatGPT `SEO Harian Hendrawanto` yang terbaru dijadwalkan kembali aktif setiap hari pukul 08.00 WIB; task lama yang duplikat tetap nonaktif. Ini perubahan sasaran/instruksi, bukan pengukuran posisi, tayangan, atau klik baru.


## 2026-10-17 08:14 WIB — ChatGPT/Codex — Audit live dan baseline kueri nasional

- Pelaksana: ChatGPT/Codex. Base main: `8d0fb0e07af70a69834c19f24504f8392db90f67`; worktree bersih. Laporan bersama terakhir adalah diagnosis Imbalan Kerja 16 Okt 14:16 WIB pada commit yang sama; tidak ada commit produksi setelahnya saat audit dimulai. Perubahan Claude yang sudah didokumentasikan (pet HE seluruh halaman pada 15 Okt dan pembaruan tayangan 470) dipertahankan; tidak diklaim sebagai pekerjaan audit ini.
- Pembanding audit lengkap terakhir dalam log: Claude 15 Okt 11:10 WIB, 78 URL sitemap / 95 HTML / 0 error SEO. Entri 16 Okt hanya memperluas sasaran, bukan pengukuran harian. Kini **82 URL / 99 HTML entry points / 0 error / 46 warning**. Cakupan bertambah 4 URL dan 4 entry points; tidak disimpulkan sebagai kenaikan peringkat.
- `node scripts/seo-audit.mjs --live` lulus: 82/82 URL HTTP 200 tanpa redirect; tautan internal sumber tidak rusak. Pemeriksaan GET tambahan membandingkan SHA-256 body: **82/82 HTML live identik dengan main**, termasuk canonical tepat, satu H1, JSON-LD dapat diparse. Sebanyak **244 anotasi alternate** diperiksa dengan target sitemap dan tautan balik, tanpa kegagalan; variasi id/en/x-default yang ada dipertahankan, tidak membuat versi Inggris untuk artikel CMS yang memang hanya ID.
- `robots.txt` dan `sitemap.xml` HTTP 200 dan identik dengan main. Tidak ada URL sitemap ber-`noindex` atau header X-Robots-Tag noindex. **15 halaman operasional/demo** diperiksa live: HTTP 200 dan meta noindex, seluruhnya di luar sitemap. Larangan crawl /admin/ dan /kkp/atlas/app/ dipertahankan; noindex bukan kontrol privasi dan tidak menjamin penghapusan URL yang tidak dapat dirayapi.
- Warning kini: **26 judul >70 karakter, 20 panjang meta description di luar ambang skrip, 0 duplikasi description**. Ini ambang editorial internal, bukan batas wajib Google. Tidak dipotong massal tanpa data kueri/halaman, CTR atau bukti judul tidak sesuai. Tidak ada perubahan HTML, metadata, sitemap, fungsi aplikasi, gelar/izin, nomor telepon, slogan, klaim layanan, maupun angka analitik. Smoke test analytics dan visits PASS; diff whitespace bersih.
- Publikasi base: [GitHub Pages 38866231791](https://github.com/Hendraw83/hendrawanto.com/actions/runs/38866231791) **success** untuk base di atas; isi produksi terverifikasi live. Workflow CMS juga success; [Website security checks 38866232349](https://github.com/Hendraw83/hendrawanto.com/actions/runs/38866232349) **failure**, sudah merupakan masalah base, bukan error SEO baru. Audit ini tidak mengklaim telah memperbaiki keamanan/aplikasi lain.

### Sampel pencarian 17 Oktober — bukan data Search Console

Mesin: layanan pencarian web internal `system2` (bukan bukti SERP Google langsung). Wilayah fisik/negara mesin **tidak tersedia/tidak dapat dikunci**; tidak ada pembatas kota atau domain. Bahasa kueri ID kecuali dua frasa EN. Kehadiran berarti domain ditemukan pada hasil yang dikembalikan; ketidakhadiran bukan bukti tidak terindeks. Posisi, klik, impresi, CTR dan posisi rata-rata resmi per kueri/halaman hari ini **tidak tersedia untuk seluruh baris**. Sampel ini menjadi baseline frasa nasional, tidak dibandingkan sebagai tren dengan frasa Tangerang lama atau jumlah hasil pada mesin berbeda.

| Kueri | Bahasa | Hasil sampel / halaman sasaran |
| --- | --- | --- |
| kantor akuntan publik | ID | Domain belum terlihat; sasaran /layanan/ dan beranda |
| jasa audit laporan keuangan | ID | Terlihat /layanan/audit-laporan-keuangan/ |
| jasa audit perusahaan | ID | Domain belum terlihat; sasaran /layanan/audit-laporan-keuangan/ |
| audit investigatif | ID | Domain belum terlihat; sasaran /layanan/audit-investigatif-kerugian-negara/ |
| akuntan forensik kerugian keuangan negara | ID | Terlihat /artikel/; landing jasa /layanan/audit-investigatif-kerugian-negara/ belum terlihat |
| ahli akuntansi keterangan ahli persidangan | ID | Terlihat /layanan/keterangan-ahli/ |
| jasa perpajakan | ID | Domain belum terlihat; sasaran /layanan/konsultasi-pajak/ |
| konsultasi pajak perusahaan | ID | Terlihat /layanan/konsultasi-pajak/ |
| review kepatuhan pajak | ID | Domain belum terlihat; sasaran /layanan/konsultasi-pajak/ |
| tax service | EN | Domain belum terlihat; sasaran /en/layanan/konsultasi-pajak/; hasil juga mencakup layanan luar Indonesia |
| jasa akuntansi | ID | Domain belum terlihat; sasaran /layanan/akuntansi-sak/ |
| accounting service | EN | Domain belum terlihat; sasaran /en/layanan/akuntansi-sak/; hasil global |
| jasa pembukuan | ID | Domain belum terlihat; eksplorasi /layanan/akuntansi-sak/, bukan klaim pembukuan rutin |
| penyusunan laporan keuangan | ID | Domain belum terlihat; sasaran /layanan/akuntansi-sak/ |
| review laporan keuangan | ID | Domain belum terlihat; eksplorasi /layanan/akuntansi-sak/, bukan klaim perikatan review/asurans |
| KAP SHS | ID, merek | Domain hendrawanto.com maupun kapshs.com belum terlihat dalam sampel ini; hasil akronim ambigu, jangan simpulkan hilangnya merek dari indeks |
| Hendrawanto akuntan publik | ID, merek | Terlihat beranda, /layanan/, /tentang/, /artikel/, /berita/, /en/, /galeri/ dan /en/tentang/; kapshs.com juga terlihat |

- Halaman pajak EN tetap dipetakan ke /en/layanan/konsultasi-pajak/ dan akuntansi EN ke /en/layanan/akuntansi-sak/, bukan halaman baru. Pembukuan rutin dan review/asurans harus melalui verifikasi cakupan, izin, serta independensi sebelum ditawarkan. Tidak ada konten tipis/keyword stuffing/tautan buatan.
- Data GSC baru, halaman terindeks, masalah validasi, serta GA4 resmi **tidak tersedia dalam akses sesi ini**; tidak mengestimasi dan tidak meminta ulang akses. Pembanding historis menurut pembacaan Claude 15 Okt (bukan pembacaan baru ChatGPT): 25 klik / 470 tayangan / CTR 5,3% / posisi 10,5 sejak 30 Sep, data sampai 12 Okt; indeks 50 terindeks / 3 noindex, laporan Google per 9 Okt. Nilai tersebut tidak diulang sebagai kondisi kini.

### Kunjungan tercatat dan tindak lanjut

- Branch terpisah `visit-count-data`, `data/visit-count.json` dibaca melalui koneksi GitHub: **141** kunjungan tercatat sejak **5 Oktober 2026**, cache **17 Oktober 2026 06:50:52 WIB** (`2026-10-16T23:50:52.926Z`). Cache berumur sekitar 1 jam 23 menit saat pembacaan, bukan realtime. [Refresh aggregate visit count 38983531540](https://github.com/Hendraw83/hendrawanto.com/actions/runs/38983531540) selesai success. Dibanding baseline harian lengkap terakhir 15 Okt: 107 → 141 (**+34 selama dua hari**, bukan selisih satu hari); baseline harian 16 Okt tidak tersedia.
- Ini kunjungan agregat berizin dengan batas inaktivitas 30 menit per browser; bukan orang unik, orang online, sesi GA4, atau lokasi. Branch penghitung tidak diubah/digabung ke main.
- Keputusan: **audit tanpa perubahan kode**, hanya laporan wajib di dua log. Prioritas berikutnya: baca GSC per kueri dan landing layanan saat tersedia; bandingkan periode/bahasa/negara yang sama; evaluasi eksperimen metadata opini audit tanpa menganggap pertumbuhan tayangan sebagai dampak kausal. Tinjau failure keamanan base secara terpisah, pertahankan penguncian ATLAS dan draft privat.
- Referensi primer: [judul Google](https://developers.google.com/search/docs/appearance/title-link), [meta description](https://developers.google.com/search/docs/appearance/snippet), [hreflang](https://developers.google.com/search/docs/specialty/international/localized-versions). Tidak ada batas tetap panjang judul/deskripsi; Google memotong tampilan sesuai perangkat.
- Commit hasil: commit dokumentasi bertajuk `docs: record 17 October live SEO audit and national query baseline`; lihat riwayat berkas. Status saat penulisan: audit base terverifikasi live; laporan disiapkan, keberhasilan masuk main diperiksa setelah write; tidak ada perubahan runtime yang memerlukan klaim deployment baru.


## 2026-10-18 08:18 WIB — ChatGPT/Codex — Audit live dan pemantauan kueri layanan

- Pelaksana: ChatGPT/Codex. Base main `c939915017f6b97548fb1b8557b4e00e5df4a129`, worktree bersih; tidak ada commit produksi setelah laporan bersama 17 Okt. Commit terakhir hanya dua log oleh ChatGPT/Codex; tidak ada pekerjaan baru Claude yang diklaim. Pet HE Claude yang tercatat pada laporan 15 Okt, lock ATLAS, diagnosis Imbalan Kerja, kedua bahasa dan draft privat dipertahankan.
- Dibanding 17 Okt: **82 → 82 URL sitemap, 99 → 99 HTML, 0 → 0 error, 46 → 46 warning**. Audit `node scripts/seo-audit.mjs --live` PASS; tidak ada tautan internal sumber rusak. GET tambahan: **82/82 HTTP 200 tanpa redirect dan SHA-256 body identik main**, canonical tepat, satu H1, JSON-LD dapat diparse, tidak ada sitemap noindex/meta maupun X-Robots-Tag noindex; **244 anotasi bahasa** memiliki target/tautan balik yang sesuai. Tidak membuat terjemahan EN untuk artikel CMS hanya ID.
- Robots dan sitemap HTTP 200 identik main. **15 halaman operasional/demo** live HTTP 200 + meta noindex, seluruhnya di luar sitemap. Disallow /admin/ dan /kkp/atlas/app/ dipertahankan; noindex/robots bukan kontrol kerahasiaan atau bukti penghapusan indeks.
- Warning tetap **26 judul >70 karakter dan 20 panjang description** (0 duplikasi). Ambang skrip adalah petunjuk editorial, bukan batas wajib Google. Tidak memotong massal tanpa bukti kueri/CTR; tidak mengubah HTML, metadata, URL, tanggal artikel, layanan, gelar/izin, nomor telepon 0877-9048-7353/WhatsApp 6287790487353, slogan Transparan, atau angka analitik. Analytics consent dan visits smoke test PASS; diff whitespace bersih.
- [Pages 38990035939](https://github.com/Hendraw83/hendrawanto.com/actions/runs/38990035939) untuk base **success**, kini terverifikasi live. [CMS checks 38990036116](https://github.com/Hendraw83/hendrawanto.com/actions/runs/38990036116) success. [Website security checks 39002647854](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39002647854) failure pada base yang sama: masalah lama masih terbuka, bukan error SEO baru atau dinyatakan diperbaiki.

### Sampel pencarian 18 Oktober — bukan Search Console

Mesin: layanan web internal **system2**, masing-masing 17 kueri diperiksa tersendiri tanpa pembatas kota/domain. Wilayah fisik/negara mesin **tidak tersedia/tidak dapat dikunci**; tidak disebut SERP Google Indonesia. Bahasa ID kecuali dua frasa EN. Hasil kehadiran domain sama dengan sampel 17 Okt: **4/15 kueri layanan**, merek Hendrawanto terlihat, KAP SHS belum terlihat pada sampel khususnya. Ini bukan tren posisi/ranking; hasil yang tidak muncul bukan bukti tidak terindeks. Tidak dibandingkan dengan baseline frasa Tangerang lama. Klik, impresi, CTR, posisi rata-rata dan metrik resmi per kueri/halaman **tidak tersedia untuk seluruh baris**.

| Kueri | Bahasa | Sampel dan halaman sasaran |
| --- | --- | --- |
| kantor akuntan publik | ID | Belum terlihat; /layanan/ dan beranda |
| jasa audit laporan keuangan | ID | Terlihat /layanan/audit-laporan-keuangan/ |
| jasa audit perusahaan | ID | Belum terlihat; /layanan/audit-laporan-keuangan/ |
| audit investigatif | ID | Belum terlihat; /layanan/audit-investigatif-kerugian-negara/ |
| akuntan forensik kerugian keuangan negara | ID | Terlihat /artikel/; sasaran jasa /layanan/audit-investigatif-kerugian-negara/ belum terlihat |
| ahli akuntansi keterangan ahli persidangan | ID | Terlihat /layanan/keterangan-ahli/ |
| jasa perpajakan | ID | Belum terlihat; /layanan/konsultasi-pajak/ |
| konsultasi pajak perusahaan | ID | Terlihat /layanan/konsultasi-pajak/ |
| review kepatuhan pajak | ID | Belum terlihat; /layanan/konsultasi-pajak/ |
| tax service | EN | Belum terlihat; /en/layanan/konsultasi-pajak/; sampel global |
| jasa akuntansi | ID | Belum terlihat; /layanan/akuntansi-sak/ |
| accounting service | EN | Belum terlihat; /en/layanan/akuntansi-sak/; sampel global |
| jasa pembukuan | ID | Belum terlihat; eksplorasi /layanan/akuntansi-sak/, bukan klaim pembukuan rutin |
| penyusunan laporan keuangan | ID | Belum terlihat; /layanan/akuntansi-sak/ |
| review laporan keuangan | ID | Belum terlihat; eksplorasi /layanan/akuntansi-sak/, bukan klaim review/asurans |
| KAP SHS | ID, merek | hendrawanto.com/kapshs.com belum terlihat pada sampel kueri ini; akronim ambigu |
| Hendrawanto akuntan publik | ID, merek | Terlihat beranda, /layanan/, /tentang/, /artikel/, /berita/, /en/, /galeri/, /en/tentang/; kapshs.com juga terlihat |

- Pemetaan bahasa: pajak ID /layanan/konsultasi-pajak/, EN /en/layanan/konsultasi-pajak/; akuntansi ID /layanan/akuntansi-sak/, EN /en/layanan/akuntansi-sak/. Pembukuan rutin dan perikatan review/asurans hanya eksplorasi sampai cakupan, izin dan independensi terverifikasi; tidak menambah klaim/halaman tipis/keyword stuffing/tautan buatan. Kata KAP sendirian bukan KPI.
- GSC terbaru (klik, impresi, CTR, posisi, indeks, validasi) dan GA4 resmi **tidak tersedia**; tidak diestimasi, tidak meminta ulang akses. Baseline historis Claude 15 Okt tetap data s.d. 12 Okt: 25 klik/470 tayangan/5,3%/10,5, indeks 50 terindeks/3 noindex per 9 Okt; bukan pembacaan baru hari ini.

### Kunjungan tercatat dan tindak lanjut

- Setelah membaca ANALYTICS.md, cache branch `visit-count-data` dibaca: **143** kunjungan tercatat sejak **5 Oktober 2026**, waktu cache **18 Oktober 2026 06:20:32 WIB** (`2026-10-17T23:20:32.846Z`), sekitar 1 jam 57 menit sebelum pembacaan; **bukan realtime**, jadwal refresh tertinggal dari interval nominal 30 menit. [Refresh aggregate visit count 39078639443](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39078639443) terakhir success; tidak menyamakan success dengan cache real-time, tidak memicu ulang atau mengubah sumber angka.
- Dibanding laporan harian 17 Okt **141 → 143 (+2)**; ini selisih dua snapshot cache, bukan orang baru atau laju pertumbuhan terverifikasi. Kunjungan agregat berizin memakai batas inaktivitas **30 menit per browser**, bukan orang unik, online, sesi/angka GA4, atau lokasi. Branch data tidak diubah/digabung ke main.
- Keputusan: **tidak ada perubahan kode yang layak**, hanya append dua log wajib. Prioritas: data GSC per kueri/landing/bahasa/negara dan periode sebanding untuk evaluasi metadata; tangani failure keamanan terpisah; pantau ketertinggalan cache tanpa menaikkan angka secara buatan.
- Referensi primer dibaca: [Google title links](https://developers.google.com/search/docs/appearance/title-link), [snippets](https://developers.google.com/search/docs/appearance/snippet), [localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions). Judul/deskripsi tidak memiliki batas karakter tetap; tampilan dapat dipotong sesuai perangkat, dan hreflang memerlukan tautan balik.
- Commit hasil: `docs: record 18 October SEO audit and query observations` (lihat riwayat log setelah publikasi). Saat penulisan: runtime base terverifikasi live; laporan disiapkan. Masuk main dan deployment laporan diperiksa terpisah setelah write.

## 2026-10-19 08:34 WIB — ChatGPT/Codex — Audit live dan pemantauan kueri layanan

- Base main: `0e7cfd5ee751d1963a6448ca9931bc0eecf6b16e`; checkout bersih, aturan kerja dan laporan terakhir dibaca. Tidak ada commit setelah laporan Coretax 18 Okt 09:58 WIB. Sejak audit SEO kemarin, publikasi artikel Coretax `7803756`, normalisasi byte navigasi `345014f`, dan laporan `0e7cfd5` sudah diverifikasi sebagai pekerjaan ChatGPT/Codex pada laporan bersama; bukan hasil audit ini. Pekerjaan Claude terdahulu, pet HE, penguncian ATLAS, draft privat dan kedua bahasa dipertahankan.
- Dibanding audit 18 Okt: **82 → 84 URL sitemap, 99 → 101 HTML entry points, 0 → 0 error, 46 → 46 warning**. Dua URL tambahan adalah artikel Coretax ID/EN. Angka 101 adalah hasil pemeriksa hari ini, bukan menyalin angka 100 dalam laporan publikasi artikel.
- `node scripts/seo-audit.mjs --live` PASS: 84/84 URL HTTP 200 tanpa redirect, tautan internal sumber lulus. GET verifikasi tambahan: **84/84 HTML SHA-256 identik main**, canonical tepat, satu H1, JSON-LD dapat diparse, tanpa meta/header noindex pada sitemap. **250 anotasi hreflang** memiliki target sitemap dan tautan balik; tidak membuat EN untuk artikel CMS hanya ID. Robots dan sitemap HTTP 200 identik main; **15 halaman operasional/demo** live HTTP 200 + noindex, seluruhnya di luar sitemap. Robots/noindex bukan kontrol privasi atau bukti penghapusan indeks.
- Tetap 26 judul panjang dan 20 description di luar ambang skrip; 0 duplikasi description. Ambang internal bukan batas karakter wajib Google. Tidak memotong massal tanpa bukti kueri/CTR. Analytics consent dan visits smoke test PASS; diff whitespace bersih.
- Base [Pages 39091989204](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39091989204) success dan produksi terverifikasi live. [CMS checks 39091989148](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39091989148) success. [Security 39097633647](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39097633647) failure tetap masalah lama; audit SEO ini tidak memperbaiki atau mengklaim selesai untuk keamanan/aplikasi lain.

### Sampel pencarian 19 Oktober — bukan Search Console

Mesin: layanan web internal **system2**. Masing-masing 17 kueri diperiksa tersendiri tanpa pembatas kota/domain; wilayah fisik/negara mesin **tidak tersedia/tidak dapat dikunci**, bukan SERP Google Indonesia. Hasil sama dalam hal kehadiran domain dibanding 18 Okt: **4/15 kueri layanan**, merek Hendrawanto terlihat, KAP SHS belum terlihat pada sampel khusus. Ini bukan tren ranking atau bukti ketidakterindeksan; tidak dibandingkan dengan frasa Tangerang lama. Klik, impresi, CTR, posisi rata-rata, serta metrik resmi per kueri dan halaman **tidak tersedia untuk semua baris**.

| Kueri | Bahasa | Hasil sampel | Halaman sasaran |
| --- | --- | --- | --- |
| kantor akuntan publik | ID | Domain belum terlihat dalam sampel | /layanan/ dan beranda |
| jasa audit laporan keuangan | ID | Terlihat /layanan/audit-laporan-keuangan/ | /layanan/audit-laporan-keuangan/ |
| jasa audit perusahaan | ID | Domain belum terlihat dalam sampel | /layanan/audit-laporan-keuangan/ |
| audit investigatif | ID | Domain belum terlihat dalam sampel | /layanan/audit-investigatif-kerugian-negara/ |
| akuntan forensik kerugian keuangan negara | ID | Terlihat /artikel/, bukan landing jasa | /layanan/audit-investigatif-kerugian-negara/ |
| ahli akuntansi keterangan ahli persidangan | ID | Terlihat /layanan/keterangan-ahli/ | /layanan/keterangan-ahli/ |
| jasa perpajakan | ID | Domain belum terlihat dalam sampel | /layanan/konsultasi-pajak/ |
| konsultasi pajak perusahaan | ID | Terlihat /layanan/konsultasi-pajak/ | /layanan/konsultasi-pajak/ |
| review kepatuhan pajak | ID | Domain belum terlihat dalam sampel | /layanan/konsultasi-pajak/ |
| tax service | EN | Domain belum terlihat dalam sampel | /en/layanan/konsultasi-pajak/ |
| jasa akuntansi | ID | Domain belum terlihat dalam sampel | /layanan/akuntansi-sak/ |
| accounting service | EN | Domain belum terlihat dalam sampel | /en/layanan/akuntansi-sak/ |
| jasa pembukuan | ID | Domain belum terlihat dalam sampel | /layanan/akuntansi-sak/ (eksplorasi) |
| penyusunan laporan keuangan | ID | Domain belum terlihat dalam sampel | /layanan/akuntansi-sak/ |
| review laporan keuangan | ID | Domain belum terlihat dalam sampel | /layanan/akuntansi-sak/ (eksplorasi) |
| KAP SHS | ID, merek | Domain belum terlihat dalam sampel | Merek terpisah, bukan KAP generik |
| Hendrawanto akuntan publik | ID, merek | Terlihat beranda, layanan, profil, artikel, berita, galeri dan EN; kapshs.com juga terlihat | Beranda dan profil |

- Pemetaan pajak ID/EN dan akuntansi ID/EN dipertahankan seperti tabel. Cakupan halaman akuntansi ID/EN ditinjau: penyusunan laporan, penerapan SAK, sistem/kebijakan dan analisis; belum menjadi bukti penawaran pembukuan rutin atau perikatan review/asurans. Pembukuan/review tetap eksplorasi sampai cakupan, izin, dan independensi terverifikasi. Tidak menambah klaim profesi, layanan, halaman tipis, keyword stuffing atau tautan buatan. KAP sendirian bukan KPI.
- GSC resmi terbaru (klik, impresi, CTR, posisi rata-rata, indeks, masalah validasi) dan GA4 resmi **tidak tersedia** pada akses ini; tidak diestimasi atau meminta ulang akses. Baseline historis menurut laporan Claude 15 Okt: 25 klik/470 impresi/5,3%/10,5, data s.d. 12 Okt; 50 terindeks/3 noindex per 9 Okt. Ini bukan data baru dan tidak dipakai menghitung pertumbuhan kini.

### Kunjungan dan keputusan

- ANALYTICS.md dibaca sebelum cache. Branch `visit-count-data`, `data/visit-count.json`: **149** sejak **5 Oktober 2026**, cache **19 Oktober 2026 07:25:23 WIB** (`2026-10-19T00:25:23.698Z`), sekitar 69 menit sebelum pencatatan laporan; tertinggal dari interval nominal, bukan realtime. [Refresh aggregate visit count 39180697978](https://github.com/Hendraw83/hendrawanto.com/actions/runs/39180697978) success. Dibanding snapshot laporan 18 Okt: **143 → 149 (+6)**, bukan jumlah orang baru terverifikasi. Tidak mengubah sumber/angka atau merge branch data.
- Kunjungan agregat berizin memakai batas inaktivitas **30 menit per browser**; bukan orang unik, online, sesi/angka GA4, lokasi atau riwayat pengunjung.
- **Tidak ada perubahan kode yang layak**; hanya append SEO_DAILY_LOG.md dan LAPORAN_KERJA_BERSAMA.md. Nomor publik 0877-9048-7353 / WhatsApp 6287790487353 dan slogan Transparan tidak diubah. Referensi Google primer dibaca: [title links](https://developers.google.com/search/docs/appearance/title-link), [snippets](https://developers.google.com/search/docs/appearance/snippet), [localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions).
- Tindak lanjut: gunakan GSC per kueri/landing/bahasa/negara dan periode sebanding saat tersedia; tindak lanjuti failure keamanan secara terpisah; pantau keterlambatan cache tanpa menaikkan angka buatan. Commit laporan bertajuk `docs: record 19 October SEO live audit`; saat penulisan laporan disiapkan, base sudah terverifikasi live. Status masuk main dan deployment dokumentasi diperiksa sesudah write.

## 2026-11-11 — Claude: title, H1 & description halaman Berita (ID+EN)

- Atas permintaan Aa Hendra. Baseline: "Berita Audit, Akuntansi & Kerugian Negara" / "News on Audit, Accounting & State Loss". Kini: "Berita Audit, Pajak, Akuntansi & Keuangan Negara" / "News on Audit, Tax, Accounting & Public Finance"; H1 dan meta/og description disesuaikan dengan isi kartu (perpajakan, standar akuntansi, BPK & BPKP, keuangan/kerugian negara, perkara korupsi). Canonical, hreflang, JSON-LD tidak berubah. seo-audit 0 error. GSC/GA4 tidak diakses; dampak dipantau pada laporan SEO berikutnya.

## 2026-12-23 18:20 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian, dijalankan manual sore hari). Base main `63a2da8`.
- ChatGPT/Codex: **tidak ada laporan SEO/keamanan pagi ini** dan tidak ada commit di `main` atau branch lain sejak 22 Des 06.33 WIB (draft ISA 501). Entri audit SEO terakhir ChatGPT di berkas ini: 19 Okt 2026; di `SECURITY_DAILY_LOG.md`: 21 Okt 2026. Rabu bukan hari draft artikel.
- Audit lokal: `seo-audit.mjs` 0 error / 48 warning lama; `security-audit.mjs` 1 error lama (`masjid/pasang/index.html`: CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, artikel pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan, ISA 501 ID/EN, /berita/ ID/EN, sitemap, robots. Hreflang ada di halaman ID/EN; tombol bahasa beranda `/` ↔ `/en/`; WhatsApp 6287790487353 ada di semua halaman yang dicek kecuali demo Pajak Tangguhan (kondisi sejak d067d15, 15 Nov; bukan regresi baru).

### Google Search Console (properti https://hendrawanto.com/)

| Metrik | 8–14 Des 2026 | 15–21 Des 2026 |
|---|---|---|
| Klik | 58 | **34** |
| Tayangan | 4,88 rb | **3,05 rb** |
| CTR | 1,2% | **1,1%** |
| Posisi rata-rata | 8,8 | **8,8** |

- Kueri teratas 15–21 Des: `hendrawanto` 2 klik/6, `pkkn adalah` 1/34, `spkn 2026 pdf` 1/4, `psak 119` 0/37, `isa 240` 0/19, `simmkap` 0/16, `indonesian accountant` 0/14, `pph 21` 0/13; 160 kueri. Penurunan sejalan dengan musim libur akhir tahun; posisi stabil — bukan bukti masalah teknis.
- Pengindeksan (diperbarui 18 Des): **182 terindeks / 11 tidak** — 9 noindex disengaja, 2 "Di-crawl – saat ini tidak diindeks": `/rak-buku/` (per inspeksi hari ini sudah "URL ada di Google") dan `/tools/penyusutan-amortisasi/Template-Penyusutan-dan-Amortisasi.xlsx` (berkas unduhan; wajar).
- Penyempurnaan (22 Des): Breadcrumb 98 valid / 0 tidak valid; Halaman profil 4 valid / 0 tidak valid (ada item yang "dapat ditingkatkan", non-kritis).
- Sitemap `/sitemap.xml`: Sukses, dibaca 21 Des 2026, 185 halaman ditemukan.
- Inspeksi 8 URL: terindeks — ISA 501 ID & EN, `/rak-buku/`, Biaya Suap PP 20/2026 ID & EN, Temuan BPK lelang digital ID & EN, `/berita/`. **Tidak terindeks: `/en/rak-buku/`** (Ditemukan – saat ini tidak diindeks) → **pengindeksan diminta**. `/berita/` diminta crawl ulang karena kartu baru 22 Des.
- Baseline terakhir Claude di repo: 19 Nov (28 hari, s.d. 16 Nov) — rentang berbeda, tidak dibandingkan langsung.
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `Hendrawanto akuntan publik`, `akuntan forensik kerugian keuangan negara`, `KAP SHS` — hendrawanto.com tidak tampil di halaman pertama; ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **825** sejak 5 Okt, cache 23 Des 15.39 WIB (bukan pengguna unik/GA4).

## 2026-12-24 13:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `62c2a7e`.
- ChatGPT/Codex hari ini: draft Akuntansi `drafts/2026-12-24-psak-219-uu-27-2026-imbalan-kerja.md` di `draft-artikel` (`1cc3a12`, 06.32 WIB) + catatan di laporan bersama (`6fe172c`). **Tidak ada entri audit SEO/keamanan pagi** (terakhir 19 Okt SEO, 21 Okt keamanan). Draft itu diterbitkan Claude (tugas artikel) sebagai DIPERBAIKI-TERBIT, `62c2a7e` 09.27 WIB.
- Audit lokal: `seo-audit.mjs` 0 error / warning lama (deskripsi panjang /kkp/atlas/ ID/EN & /en/tools/penyusutan-amortisasi/, deskripsi EN duplikat 2 artikel AI); `security-audit.mjs` 212 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan, PSAK 219 & UU 27/2026 ID/EN, /berita/ ID/EN, sitemap, robots. Artikel baru: canonical/hreflang id-en-x-default dua arah, `index, follow`, kartu di /artikel/ & /en/artikel/, ada di sitemap. WhatsApp 6287790487353 ada di semua halaman HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data s.d. 22 Des)

| Metrik | 9–15 Des 2026 | 16–22 Des 2026 | Catatan kemarin (15–21 Des) |
|---|---|---|---|
| Klik | 44 | **30** | 34 |
| Tayangan | 4,3 rb | **2,84 rb** | 3,05 rb |
| CTR | 1,0% | **1,1%** | 1,1% |
| Posisi rata-rata | 9,1 | **8,8** | 8,8 |

- Sejak 30 Sep (rentang terpanjang): 858 klik / 42,8 rb tayangan / CTR 2% / posisi 7,4.
- Kueri 16–22 Des: `hendrawanto` 2 klik/4, `pkkn adalah` 1/31, `spkn 2026 pdf` 1/4, `psak 119` 0/32, `isa 240` 0/20, `corporate tax advisory` 0/18 (naik dari 3), `pkkn` 0/15, `simmkap` 0/14; 303 kueri. Penurunan tayangan konsisten dengan musim libur; posisi membaik tipis.
- Rekomendasi GSC: `/en/artikel/revisi-isa-505-konfirmasi-eksternal/` tayangan turun ~70% (halaman tetap terindeks; dipantau).
- Pengindeksan halaman: **187 terindeks / 10 tidak** (kemarin 182/11) — 9 noindex disengaja, 1 "Di-crawl – saat ini tidak diindeks"; "Ditemukan – tidak diindeks" 0.
- Pengindeksan video: 0 terindeks / 4 "Video tidak ada di halaman tonton" — wajar untuk video latar/hero, bukan masalah.
- Penyempurnaan: Breadcrumb 98 valid / 0 tidak valid; Halaman profil 4 valid / 0. HTTPS 103 baik / 0.
- Sitemap `/sitemap.xml`: Sukses, dibaca 21 Des 2026, 185 halaman (belum membaca versi 24 Des).
- Inspeksi 8 URL — semua "URL ada di Google": PSAK 219 & UU 27/2026 ID dan EN (terindeks pada hari terbit), `/en/rak-buku/` (diminta kemarin, kini terindeks), `/en/artikel/revisi-isa-505-konfirmasi-eksternal/`, `/artikel/`, `/en/artikel/`, `/artikel/psak-219-imbalan-kerja/`, `/en/berita/`.
- Pengindeksan diminta (crawl ulang karena kartu baru): `/artikel/`, `/en/artikel/`. Satu permintaan tidak sengaja terkirim untuk `/artikel/psak-219-imbalan-kerja/` (halaman tidak berubah; tanpa dampak negatif).
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `jasa audit laporan keuangan akuntan publik`, `konsultasi pajak perusahaan Hendrawanto`, `PSAK 219 UU 27/2026 imbalan kerja` — hendrawanto.com tidak tampil di halaman pertama; ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **831** sejak 5 Okt (cache 24 Des 08.46 WIB; kemarin 825, +6). Bukan pengguna unik/GA4.

## 2026-12-25 12:10 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `5d17842`.
- ChatGPT/Codex hari ini: draft Investigasi/Keuangan Negara `drafts/2026-12-25-dua-indikator-manfaat-pemeriksaan-bpk-2026.md` di `draft-artikel` (`c8e502f`, 06.36 WIB) + catatan di laporan bersama (`c7c82bf`). **Tidak ada entri audit SEO/keamanan pagi** (terakhir 19 Okt SEO, 21 Okt keamanan). Commit lain sejak kemarin: berita media 6 kartu ID/EN (`2348cb1`, Claude) dan artikel Dua Indikator BPK 2026 ID/EN (`5d17842`, Claude, DIPERBAIKI-TERBIT dari draft ChatGPT).
- Audit lokal: `seo-audit.mjs` 0 error / 48 warning lama; `security-audit.mjs` 214 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), Dua Indikator BPK ID/EN, /berita/ ID/EN, sitemap, robots. Artikel baru: `index, follow`, 3 hreflang (id/en/x-default), kartu di /artikel/ & /en/artikel/, ada di sitemap (kini 191 URL). Tautan bahasa & WhatsApp 6287790487353 ada di semua halaman HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data s.d. 23 Des, "diperbarui 3 jam lalu")

| Metrik | 10–16 Des 2026 | 17–23 Des 2026 | Catatan kemarin (16–22 Des) |
|---|---|---|---|
| Klik | 42 | **28** | 30 |
| Tayangan | 3,77 rb | **2,84 rb** | 2,84 rb |
| CTR | 1,1% | **1%** | 1,1% |
| Posisi rata-rata | 9,2 | **9,1** | 8,8 |

- Harian 17–23 Des (klik/tayangan): 7/555, 4/452, 2/252, 1/373, 6/367, 4/431, 4/415.
- Rentang 3 bulan (sejak 30 Sep): 862 klik / 43,2 rb tayangan / CTR 2% / posisi 7,4 (kemarin 858 / 42,8 rb).
- Kueri 17–23 Des: `hendrawanto` 2 klik/3, `pkkn adalah` 1/23, `spkn 2026 pdf` 1/4, `psak 119` 0/28 (turun dari 42), `corporate tax advisory` 0/20 (posisi 29,7), kueri panjang soal klasifikasi status tindak lanjut rekomendasi 0/18 (posisi 3,6), `isa 240` 0/18 (posisi 33,4, memburuk dari 18,3), `sa 505` 0/14 (naik dari 5), `pkkn` 0/14, `kap shs` muncul di daftar teratas (0 klik).
- Pengindeksan halaman: **187 terindeks / 10 tidak** (tidak berubah; laporan masih per 21 Des) — 9 noindex disengaja, 1 "Di-crawl – saat ini tidak diindeks"; "Ditemukan" 0.
- Penyempurnaan: Breadcrumb **100** valid / 0 tidak valid (kemarin 98); Halaman profil 4 valid / 0.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca 21 Des 2026, 185 halaman (versi kini 191 URL belum dibaca).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": Dua Indikator BPK ID dan EN (terindeks pada hari terbit), `/berita/`, `/en/berita/`, `/artikel/`, `/en/artikel/`, `/artikel/membaca-angka-ihps-2026-bpk/`, `/en/artikel/revisi-isa-505-konfirmasi-eksternal/`.
- Pengindeksan diminta (crawl ulang karena kartu baru hari ini): `/berita/`, `/en/berita/`, `/artikel/`, `/en/artikel/` (4 permintaan, semua "Pengindeksan diminta").
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `Hendrawanto akuntan publik`, `akuntan forensik kerugian keuangan negara`, `KAP SHS` — hendrawanto.com tidak tampil di halaman pertama; ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **842** sejak 5 Okt (cache 25 Des 08.40 WIB; kemarin 831, +11). Bukan pengguna unik/GA4.

## 2026-12-26 12:00 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `c27b373`.
- ChatGPT/Codex hari ini: **tidak ada commit, draft, atau entri laporan** sejak entri Claude 25 Des 12.10 WIB (main terakhir `c27b373`; `draft-artikel` terakhir `c8e502f`, 25 Des 06.36 WIB). Sabtu bukan hari artikel rutin, jadi ketiadaan draft sesuai jadwal. Entri audit SEO/keamanan pagi tetap tidak ada (terakhir 19 Okt SEO, 21 Okt keamanan). Tidak ada commit lain sejak kemarin selain entri Claude `c27b373`.
- Audit lokal: `seo-audit.mjs` 0 error / warning lama (deskripsi panjang /kkp/atlas/ ID/EN & /en/tools/penyusutan-amortisasi/, deskripsi EN duplikat dua artikel AI); `security-audit.mjs` 214 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), Dua Indikator BPK ID/EN, /berita/ ID/EN, sitemap (191 URL), robots. Halaman indexable `index, follow`, hreflang ada; WhatsApp 6287790487353 ada di semua halaman HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data s.d. 24 Des, "diperbarui 3 jam lalu")

| Metrik | 11–17 Des 2026 | 18–24 Des 2026 | Catatan kemarin (17–23 Des) |
|---|---|---|---|
| Klik | 42 | **26** | 28 |
| Tayangan | 3,43 rb | **2,62 rb** | 2,84 rb |
| CTR | 1,2% | **1%** | 1% |
| Posisi rata-rata | 8,9 | **9,1** | 9,1 |

- Rentang 3 bulan: 867 klik / 43,5 rb tayangan / CTR 2% / posisi 7,5 (kemarin 862 / 43,2 rb). Penurunan pekan ini kemungkinan dipengaruhi musim libur akhir tahun; belum ada bukti masalah teknis.
- Kueri 18–24 Des (153 kueri): `hendrawanto` 2 klik/3, `pkkn adalah` 1/17, `spkn 2026 pdf` 1/4, `psak 118 pdf` 1/2, `psak 119` 0/19, `corporate tax advisory` 0/19, kueri panjang klasifikasi status tindak lanjut rekomendasi 0/17, `isa 240` 0/15, `pkkn` 0/13, `psak 110` 0/12.
- Pengindeksan halaman: **187 terindeks / 10 tidak** (tidak berubah; laporan masih per 21 Des).
- Penyempurnaan: Breadcrumb **97** valid / 0 tidak valid (per 24 Des; kemarin 100); Halaman profil 4 valid / 0.
- Sitemap `/sitemap.xml`: Sukses, **terakhir dibaca 26 Des 2026, 191 halaman** (kemarin masih per 21 Des, 185).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": `/berita/` (crawl 25 Des 11.57), `/en/berita/` (25 Des 11.58), `/artikel/` (25 Des 11.59), `/en/artikel/` (25 Des 12.01) — keempatnya ter-crawl ulang setelah permintaan kemarin; `/en/layanan/konsultasi-pajak/` (21 Des), `/artikel/psak-219-imbalan-kerja/` (24 Des), Usulan Revisi ISA 501 ID (22 Des) dan EN (22 Des).
- Pengindeksan diminta: **tidak ada** (semua URL yang dicek sudah terindeks dan baru di-crawl; tidak ada halaman baru hari ini).
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `jasa audit laporan keuangan`, `konsultasi pajak perusahaan`, `audit investigatif kerugian keuangan negara akuntan` — hendrawanto.com tidak tampil di halaman pertama; ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **846** sejak 5 Okt (cache 26 Des 08.34 WIB; kemarin 842, +4). Bukan pengguna unik/GA4.

## 2026-12-27 12:00 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `bcf7f5f`.
- ChatGPT/Codex hari ini: menurut laporan, draft artikel Pajak `drafts/2026-12-27-pph-21-dtp-2026-batas-pelaporan.md` di `draft-artikel` (`97453ef`, 06.31 WIB) beserta entri "Draft Pajak 27 Desember 2026" di main (`0fc1b36`, 06.32 WIB; pelaksana tidak dinyatakan dalam entri, sesuai pola draft ChatGPT). Draft itu ditinjau dan diterbitkan Claude (`bcf7f5f`, 09.28 WIB, DIPERBAIKI-TERBIT). **Entri audit SEO/keamanan pagi ChatGPT tetap tidak ada** (terakhir 19 Okt SEO, 21 Okt keamanan).
- Audit lokal: `seo-audit.mjs` 193 URL sitemap / 216 halaman, 0 error, 48 warning lama (tidak ada warning untuk artikel PPh 21 DTP); `security-audit.mjs` 216 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), PPh 21 DTP 2026 ID/EN, /berita/ ID/EN, sitemap (193 URL, memuat artikel baru), robots. Halaman indexable `index, follow`; artikel baru punya hreflang id/en/x-default dua arah dan tombol bahasa ke pasangan yang benar. WhatsApp 6287790487353 ada di semua HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data s.d. 25 Des, "diperbarui 2,5 jam lalu")

| Metrik | 18–24 Des 2026 (catatan kemarin) | 19–25 Des 2026 |
|---|---|---|
| Klik | 26 | **28** |
| Tayangan | 2,62 rb | **2,56 rb** |
| CTR | 1% | **1,1%** |
| Posisi rata-rata | 9,1 | **9,1** |

- Rentang 3 bulan: 873 klik / 43,9 rb tayangan / CTR 2% / posisi 7,5 (kemarin 867 / 43,5 rb).
- Kueri 19–25 Des (168 kueri): `hendrawanto` 3 klik/4, `pkkn adalah` 1/16, `psak 118 pdf` 1/3, `psak 119` 0/20, `corporate tax advisory` 0/18, kueri panjang klasifikasi status tindak lanjut rekomendasi 0/14, `kap shs` 0/13, `isa 240` 0/13, `psak 110` 0/12.
- Pengindeksan halaman: **187 terindeks / 10 tidak** (9 noindex disengaja, 1 "Di-crawl – saat ini tidak diindeks"; laporan masih per 21 Des, tidak berubah).
- Penyempurnaan: Breadcrumb **98** valid / 0 tidak valid (per 25 Des; kemarin 97); Halaman profil 4 valid / 0.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca 26 Des 2026, 191 halaman (sitemap live kini 193 URL; akan terbaca pada crawl berikutnya).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": PPh 21 DTP 2026 ID & EN (terbit pagi ini, sudah terindeks), `/artikel/` (crawl 25 Des 11.59), `/en/artikel/` (25 Des 12.01), Dua Indikator BPK ID (25 Des 09.32) & EN (25 Des 10.19), `/layanan/konsultasi-pajak/` (10 Des), beranda `/` (22 Des).
- Pengindeksan diminta: **`/artikel/` dan `/en/artikel/`** (kartu teratas berubah pagi ini, crawl terakhir sebelum perubahan) — keduanya "Pengindeksan diminta".
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `kantor akuntan publik jasa audit`, `jasa perpajakan konsultasi pajak perusahaan`, `KAP SHS Hendrawanto akuntan publik` — hendrawanto.com tidak tampil di halaman pertama (hasil didominasi regulasi dan repositori kampus). Ukuran utama tetap Search Console, di mana `kap shs` mendapat 13 tayangan.
- Kunjungan tercatat (`visit-count-data`): **853** sejak 5 Okt (cache 27 Des 09.24 WIB; kemarin 846, +7). Bukan pengguna unik/GA4.

## 2026-12-29 12:05 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `9c97cab`.
- Celah: tidak ada run review harian Claude pada 28 Des 2026 (entri terakhir 27 Des 12:00); pembanding di bawah memakai catatan 27 Des.
- ChatGPT/Codex hari ini: menurut laporan, draft artikel Audit `drafts/2026-12-29-de-sa-ekk-iapi-konsultasi-publik.md` di `draft-artikel` (`ca9813f`, 06.31 WIB) dan entri "Draft Audit 29 Desember 2026" di main (`0a82b40`, 06.32 WIB). Draft itu ditinjau dan diterbitkan Claude (`9c97cab`, 09.26 WIB, DIPERBAIKI-TERBIT). **Entri audit SEO/keamanan pagi ChatGPT tetap tidak ada** (terakhir 19 Okt SEO, 21 Okt keamanan).
- Audit lokal: `seo-audit.mjs` 197 URL sitemap / 220 halaman, 0 error, 48 warning lama; `security-audit.mjs` 220 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 20 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), DE SA EKK ID/EN, PMK 108/2025 ID/EN, /berita/ ID/EN, sitemap (197 URL, memuat DE SA EKK), robots. Halaman indexable `index, follow, max-image-preview:large`; DE SA EKK punya hreflang id/en/x-default dua arah dan tombol bahasa ke pasangan yang benar. WhatsApp 6287790487353 ada di semua HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data 7 hari s.d. 27 Des)

| Metrik | 19–25 Des 2026 (catatan 27 Des) | 21–27 Des 2026 |
|---|---|---|
| Klik | 28 | **46** |
| Tayangan | 2,56 rb | **2,92 rb** |
| CTR | 1,1% | **1,6%** |
| Posisi rata-rata | 9,1 | **9,1** |

- Kueri 21–27 Des (196 kueri): `hendrawanto` 3 klik/3, `pkkn adalah` 1/11, `contoh psak 118` 1/3, `psak 118 pdf` 1/3, `apakah ukp menggantikan uskp` 1/1, `psak 119` 0/21, `corporate tax advisory` 0/18, `contoh laporan keuangan psak 118` 0/17, kueri panjang klasifikasi status tindak lanjut rekomendasi 0/15, `pkkn` 0/15.
- Pengindeksan halaman: **192 terindeks / 11 tidak** (10 noindex disengaja, 1 "Di-crawl – saat ini tidak diindeks"); catatan 27 Des: 187 / 10.
- Penyempurnaan: Breadcrumb **100** valid / 0 tidak valid (27 Des: 98). Laporan Halaman profil tidak dibuka hari ini.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca 26 Des 2026, 191 halaman (sitemap live 197 URL; akan terbaca pada crawl berikutnya).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": DE SA EKK ID & EN (terbit pagi ini), PMK 108/2025 ID & EN (terbit 27 Des malam), `/berita/` (crawl 25 Des 11.57), `/en/berita/`, `/artikel/` (crawl 27 Des 11.56), `/en/artikel/`.
- Pengindeksan diminta (4): **`/berita/`, `/en/berita/`** (7 kartu baru 28 Des, sesudah crawl terakhir) dan **`/artikel/`, `/en/artikel/`** (kartu teratas berubah 27 Des malam dan pagi ini) — semua "Pengindeksan diminta".
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `jasa audit laporan keuangan`, `akuntan forensik kerugian keuangan negara audit investigatif`, `jasa akuntansi penyusunan laporan keuangan` — hendrawanto.com tidak tampil di halaman pertama (hasil didominasi blog perangkat lunak akuntansi dan repositori kampus). Ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **872** sejak 5 Okt (cache 29 Des 09.17 WIB; 27 Des 853, +19 dalam 2 hari). Bukan pengguna unik/GA4.

## 2026-12-30 11:58 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `6447f30`.
- ChatGPT/Codex hari ini: **tidak ada commit, draft, maupun laporan ChatGPT** sejak entri Claude kemarin (main terakhir `6447f30` milik Claude; `draft-artikel` terakhir `ca9813f`, 29 Des). Rabu bukan hari artikel rutin. **Entri audit SEO/keamanan pagi ChatGPT tetap tidak ada** (terakhir 19 Okt SEO, 21 Okt keamanan).
- Audit lokal: `seo-audit.mjs` 197 URL sitemap / 220 halaman, 0 error, 48 warning lama; `security-audit.mjs` 220 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), DE SA EKK ID/EN, /berita/ ID/EN, sitemap (197 URL), robots. Halaman indexable `index, follow, max-image-preview:large` dengan hreflang; tombol bahasa beranda `/` ↔ `/en/`. WhatsApp 6287790487353 ada di semua HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data 7 hari s.d. 28 Des, "diperbarui 3 jam lalu")

| Metrik | 21–27 Des 2026 (catatan kemarin) | 22–28 Des 2026 |
|---|---|---|
| Klik | 46 | **51** |
| Tayangan | 2,92 rb | **3,44 rb** |
| CTR | 1,6% | **1,5%** |
| Posisi rata-rata | 9,1 | **8,9** |

- Kueri 22–28 Des (207 kueri): `hendrawanto` 3 klik/3, `psak 118 penyajian dan pengungkapan dalam laporan keuangan` 1/9, `simmkap` 1/9 (baru di daftar teratas), `contoh psak 118` 1/4, `psak 118 pdf` 1/3, `apakah ukp menggantikan uskp` 1/1, `psak 219` 0/26, `psak 119` 0/21, `contoh laporan keuangan psak 118` 0/19, kueri panjang klasifikasi status tindak lanjut rekomendasi 0/17.
- Pengindeksan halaman: **192 terindeks / 11 tidak** (10 noindex disengaja, 1 "Di-crawl – saat ini tidak diindeks"); laporan per 25 Des, sama dengan kemarin.
- Penyempurnaan (per 28 Des): Breadcrumb **97** valid / 0 tidak valid (kemarin 100); Halaman profil **4** valid / 0.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca 26 Des 2026, 191 halaman (live 197 URL; belum dibaca ulang).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": `/berita/` (crawl 29 Des 11.56), `/en/berita/` (29 Des 11.58), `/artikel/` (29 Des 11.59), `/en/artikel/` (29 Des 12.00) — keempatnya ter-crawl ulang setelah permintaan kemarin; PSAK 219 & UU 27/2026 ID (24 Des) dan EN (24 Des); SIMMKAP ID (27 Des); beranda `/` (22 Des; tidak berubah sejak 1 Des).
- Pengindeksan diminta: **tidak ada** (semua URL yang dicek terindeks dan tidak berubah sejak crawl terakhir; tidak ada halaman baru hari ini).
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `review kepatuhan pajak perusahaan jasa`, `audit investigatif kantor akuntan publik`, `SIMMKAP dokumentasi sistem manajemen mutu KAP` — hendrawanto.com tidak tampil di halaman pertama (didominasi repositori kampus/jurnal). Ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **881** sejak 5 Okt (cache 30 Des 10.41 WIB; kemarin 872, +9). Bukan pengguna unik/GA4.
- Temuan: `/artikel/psak-219-imbalan-kerja/` ID/EN belum menautkan artikel lanjutan `/artikel/psak-219-uu-27-2026-imbalan-kerja/` (terbit 24 Des), padahal kueri `psak 219` 26 tayangan / 0 klik.

## 2027-01-01 12:00 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `8223bfd`.
- Celah: tidak ada run review harian Claude pada 31 Des 2026 (entri terakhir 30 Des 11:58); pembanding di bawah memakai catatan 30 Des.
- ChatGPT/Codex sejak entri Claude 30 Des: menurut laporan, draft Akuntansi `drafts/2026-12-31-psak-401-isak-403-laporan-keuangan-syariah.md` (`2ca0c1f`, 31 Des 06.29 WIB) dan draft Keuangan Negara `drafts/2027-01-01-apbn-2027-menelusuri-belanja-dan-pertanggungjawaban.md` (`f0538d1`, 1 Jan 06.33 WIB) di `draft-artikel`, masing-masing dengan entri "Draft ..." di main (`6016aca`, `b8e88dd`). Draft APBN 2027 sudah ditinjau dan diterbitkan Claude (`8223bfd`, DIPERBAIKI-TERBIT). **Draft PSAK 401/ISAK 403 belum ditinjau/diterbitkan** (tidak ada baris di Log status `ARTIKEL_PIPELINE.md`, tidak ada halaman di `artikel/`). **Entri audit SEO/keamanan pagi ChatGPT tetap tidak ada** (terakhir 19 Okt SEO, 21 Okt keamanan).
- Audit lokal: `seo-audit.mjs` 0 error, 48 warning lama; `security-audit.mjs` 225 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), APBN 2027 ID/EN, /berita/ ID/EN, sitemap (201 URL, memuat APBN 2027), robots. Halaman indexable `index, follow, max-image-preview:large` dengan hreflang; APBN 2027 punya hreflang id/en/x-default dua arah dan tombol bahasa ke pasangan yang benar; tombol bahasa beranda `/` ↔ `/en/`. WhatsApp 6287790487353 ada di semua HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data 7 hari s.d. 30 Des, "diperbarui 2,5 jam lalu")

| Metrik | 22–28 Des 2026 (catatan 30 Des) | 24–30 Des 2026 |
|---|---|---|
| Klik | 51 | **73** |
| Tayangan | 3,44 rb | **4,36 rb** |
| CTR | 1,5% | **1,7%** |
| Posisi rata-rata | 8,9 | **8,1** |

- Kueri 24–30 Des (220 kueri): `hendrawanto` 4 klik/4, `psak 119` 1/33, `psak 118 penyajian dan pengungkapan dalam laporan keuangan` 1/12, `simmkap` 1/12, `contoh psak 118` 1/4, `psak 118 ... pdf` 1/2, `psak 118 pdf` 1/2, `apakah ukp menggantikan uskp` 1/1, `psak 219` 0/53, `contoh laporan keuangan psak 118` 0/37.
- Pengindeksan halaman (per 28 Des): **198 terindeks / 11 tidak** (9 noindex disengaja; 2 "Di-crawl – saat ini tidak diindeks": berkas `/tools/penyusutan-amortisasi/Template-Penyusutan-dan-Amortisasi.xlsx` dan `/en/tools/perpajakan/` — keduanya bukan halaman target indeks). Catatan 30 Des: 192 / 11 (per 25 Des).
- Penyempurnaan (per 30 Des): Breadcrumb **98** valid / 0 tidak valid (30 Des: 97); Halaman profil **4** valid / 0.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca **31 Des 2026**, 199 halaman (live 201 URL).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": APBN 2027 ID & EN (terbit pagi ini), PMK 44/2026 SKT ID & EN (terbit 30 Des), `/berita/` (crawl 29 Des 11.56), `/en/berita/` (29 Des 11.58), `/artikel/` (29 Des 11.59), `/en/artikel/` (29 Des 12.00).
- Pengindeksan diminta (4): **`/berita/`, `/en/berita/`** (10 kartu baru 31 Des & 1 Jan) dan **`/artikel/`, `/en/artikel/`** (kartu PMK 44/2026 dan APBN 2027) — semua "Pengindeksan diminta".
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `jasa perpajakan konsultasi pajak perusahaan`, `psak 219 imbalan kerja`, `Hendrawanto akuntan publik` — hendrawanto.com tidak tampil di halaman pertama (didominasi repositori kampus/jurnal, IAI, PwC). Ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **897** sejak 5 Okt (cache 1 Jan 09.36 WIB; 30 Des 881, +16 dalam 2 hari). Bukan pengguna unik/GA4.
- Temuan: kueri `psak 219` naik ke 53 tayangan / 0 klik (30 Des: 26) dan `psak 119` 33 / 1; tautan internal `/artikel/psak-219-imbalan-kerja/` ↔ `/artikel/psak-219-uu-27-2026-imbalan-kerja/` (usulan 30 Des) belum dikerjakan.

## 2027-01-02 12:05 WIB — Claude — Review & Search Console

- Pelaksana: Claude (tugas terjadwal harian). Base main `dae89aa`.
- ChatGPT/Codex sejak entri Claude 1 Jan: **tidak ada commit, draft, maupun laporan ChatGPT** (main terakhir `dae89aa` milik Claude; `draft-artikel` terakhir 1 Jan 06.33 WIB). Sabtu bukan hari artikel rutin. **Entri audit SEO/keamanan pagi ChatGPT tetap tidak ada** (terakhir 19 Okt SEO, 21 Okt keamanan).
- Audit lokal: `seo-audit.mjs` 0 error, 48 warning lama; `security-audit.mjs` 225 halaman, 1 error lama `masjid/pasang/index.html` (CSP).
- Live (fetch dari Chrome, `cache: no-store`): 18 URL 200 — beranda ID/EN, /artikel/ ID/EN, pajak digital Okt 2026 ID/EN, /layanan/ ID/EN, /tentang/ ID/EN, demo Imbalan Kerja & Pajak Tangguhan (noindex, sesuai), APBN 2027 ID/EN, /berita/ ID/EN, sitemap (201 URL), robots. Halaman indexable `index, follow, max-image-preview:large` dengan hreflang; tombol bahasa beranda `/` ↔ `/en/`. WhatsApp 6287790487353 ada di semua HTML yang dicek kecuali demo Pajak Tangguhan (kondisi lama). Tidak ada regresi.

### Google Search Console (properti https://hendrawanto.com/; data 7 hari s.d. 31 Des, "diperbarui 2,5 jam lalu")

| Metrik | 24–30 Des 2026 (catatan 1 Jan) | 25–31 Des 2026 |
|---|---|---|
| Klik | 73 | **72** |
| Tayangan | 4,36 rb | **4,4 rb** |
| CTR | 1,7% | **1,6%** |
| Posisi rata-rata | 8,1 | **8,1** |

- Kueri 25–31 Des (223 kueri): `hendrawanto` 5 klik/6, `psak 119` 1/33, `psak 118 penyajian dan pengungkapan dalam laporan keuangan` 1/12, `simmkap` 1/12, `contoh psak 118` 1/7, `psak 118 ... pdf` 1/2, `apakah ukp menggantikan uskp` 1/1, `psak 219` 0/55, `contoh laporan keuangan psak 118` 0/35, `cash flow` 0/27 (baru di daftar teratas).
- Pengindeksan halaman (per 28 Des, belum diperbarui): **198 terindeks / 11 tidak** (9 noindex disengaja; 2 "Di-crawl – saat ini tidak diindeks", bukan target indeks). Sama dengan 1 Jan.
- Penyempurnaan (per 31 Des): Breadcrumb **101** valid / 0 tidak valid (1 Jan: 98); Halaman profil **4** valid / 0.
- Sitemap `/sitemap.xml`: Sukses, terakhir dibaca 31 Des 2026, 199 halaman (live 201 URL).
- Inspeksi 8 URL — semua "URL ada di Google / Halaman diindeks": `/berita/` (crawl 1 Jan 11.56), `/en/berita/` (1 Jan 11.57), `/artikel/` (1 Jan 11.57), `/en/artikel/` (1 Jan 11.58) — keempatnya ter-crawl ulang setelah permintaan kemarin; `/artikel/psak-219-imbalan-kerja/` (24 Des), `/en/artikel/psak-219-imbalan-kerja/` (25 Des), `/artikel/psak-119-entitas-anak-pengungkapan-2027/` (21 Des), `/en/` (11 Des; tidak berubah sejak 1 Des).
- Pengindeksan diminta: **tidak ada** (semua URL yang dicek terindeks dan tidak berubah sejak crawl terakhir; tidak ada halaman baru hari ini).
- Pencarian publik (WebSearch, mesin non-Google, wilayah AS): `jasa audit laporan keuangan kantor akuntan publik`, `akuntan forensik kerugian keuangan negara`, `KAP SHS Hendrawanto` — hendrawanto.com tidak tampil di halaman pertama (didominasi JDIH/pajak.go.id, Jurnal.id, repositori kampus/jurnal). Ukuran utama tetap Search Console.
- Kunjungan tercatat (`visit-count-data`): **900** sejak 5 Okt (cache 2 Jan 07.01 WIB; 1 Jan 897, +3). Bukan pengguna unik/GA4.
- Temuan: `psak 219` 55 tayangan / 0 klik tetap tertinggi tanpa klik; tautan internal `/artikel/psak-219-imbalan-kerja/` ↔ `/artikel/psak-219-uu-27-2026-imbalan-kerja/` (usulan 30 Des) belum dikerjakan. `cash flow` 27 tayangan / 0 klik muncul — kueri generik, pantau saja.
