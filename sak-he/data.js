/* SAK-HE — data master & generator data demo (perusahaan fiktif) */
(function () {
'use strict';
const SK = window.SK = window.SK || {};
SK.VERSI = 1;
SK.NAMA = 'SAK-HE';
SK.TAGLINE = 'Sistem Akuntansi Terpadu Dagang & Jasa';

/* Pos laporan: n = nama baris laporan, ak = kategori arus kas bawaan */
SK.LAP = {
  kas:   { n: 'Kas dan setara kas', g: 'AL' },
  piut:  { n: 'Piutang usaha', g: 'AL', ak: 'op_plg' },
  pers:  { n: 'Persediaan', g: 'AL', ak: 'op_pmsk' },
  pjkdm: { n: 'Pajak dibayar di muka', g: 'AL', ak: 'op_pajak' },
  bdm:   { n: 'Biaya dibayar di muka', g: 'AL', ak: 'op_lain' },
  at:    { n: 'Aset tetap - neto', g: 'ATL', ak: 'inv_at' },
  uu:    { n: 'Utang usaha', g: 'LJP', ak: 'op_pmsk' },
  upjk:  { n: 'Utang pajak', g: 'LJP', ak: 'op_pajak' },
  akr:   { n: 'Beban akrual', g: 'LJP', ak: 'op_lain' },
  ubank: { n: 'Utang bank jangka panjang', g: 'LJPj', ak: 'pd_bank' },
  modal: { n: 'Modal saham', g: 'EK', ak: 'pd_modal' },
  sl:    { n: 'Saldo laba', g: 'EK', ak: 'pd_div' },
  pdp:   { n: 'Pendapatan', g: 'LR', ak: 'op_plg' },
  bpp:   { n: 'Beban pokok pendapatan', g: 'LR', ak: 'op_pmsk' },
  bjual: { n: 'Beban penjualan', g: 'LR', ak: 'op_lain' },
  bum:   { n: 'Beban umum dan administrasi', g: 'LR', ak: 'op_lain' },
  plain: { n: 'Pendapatan (beban) operasi lain', g: 'LR', ak: 'op_lain' },
  pinv:  { n: 'Pendapatan investasi', g: 'LR', ak: 'inv_bunga' },
  bkeu:  { n: 'Beban keuangan', g: 'LR', ak: 'pd_bunga' },
  pph:   { n: 'Beban pajak penghasilan', g: 'LR', ak: 'op_pajak' }
};

SK.AK = {
  op_plg: ['op', 'Penerimaan kas dari pelanggan'],
  op_pmsk: ['op', 'Pembayaran kas kepada pemasok'],
  op_kary: ['op', 'Pembayaran kas kepada karyawan'],
  op_lain: ['op', 'Pembayaran beban operasi lainnya'],
  op_pajak: ['op', 'Pembayaran pajak'],
  inv_bunga: ['inv', 'Penerimaan bunga / jasa giro'],
  inv_at: ['inv', 'Perolehan aset tetap'],
  pd_bank: ['pd', 'Pembayaran pokok utang bank'],
  pd_bunga: ['pd', 'Pembayaran bunga'],
  pd_modal: ['pd', 'Setoran modal'],
  pd_div: ['pd', 'Pembayaran dividen']
};

SK.KELOMPOK = {
  PRL: { n: 'Peralatan Kantor & Teknisi', aset: '1601', akum: '1602', beban: '6205', umur: 48 },
  KDR: { n: 'Kendaraan', aset: '1611', akum: '1612', beban: '6105', umur: 96 }
};

/* [kode, nama, tipe (A/L/E/R/X), pos laporan, atribut tambahan] */
const COA = [
  ['1101', 'Kas Kecil', 'A', 'kas', { kas: 1 }],
  ['1102', 'Bank BCA - Giro', 'A', 'kas', { kas: 1 }],
  ['1103', 'Bank Mandiri - Giro', 'A', 'kas', { kas: 1 }],
  ['1201', 'Piutang Usaha', 'A', 'piut'],
  ['1301', 'Persediaan Barang Dagang', 'A', 'pers'],
  ['1401', 'PPN Masukan', 'A', 'pjkdm', { ak: 'op_pmsk' }],
  ['1402', 'PPh 23 Dibayar di Muka', 'A', 'pjkdm', { pot: 1 }],
  ['1403', 'PPh 25 Dibayar di Muka', 'A', 'pjkdm'],
  ['1501', 'Asuransi Dibayar di Muka', 'A', 'bdm'],
  ['1601', 'Peralatan Kantor & Teknisi', 'A', 'at'],
  ['1602', 'Akumulasi Penyusutan Peralatan', 'A', 'at'],
  ['1611', 'Kendaraan', 'A', 'at'],
  ['1612', 'Akumulasi Penyusutan Kendaraan', 'A', 'at'],
  ['2101', 'Utang Usaha', 'L', 'uu'],
  ['2201', 'PPN Keluaran', 'L', 'upjk', { ak: 'op_plg' }],
  ['2202', 'Utang PPN', 'L', 'upjk'],
  ['2203', 'Utang PPh 21', 'L', 'upjk', { pot: 1 }],
  ['2204', 'Utang PPh 23', 'L', 'upjk', { pot: 1 }],
  ['2205', 'Utang PPh 4(2)', 'L', 'upjk', { pot: 1 }],
  ['2206', 'Utang PPh Badan (Pasal 29)', 'L', 'upjk'],
  ['2301', 'Beban Akrual', 'L', 'akr'],
  ['2401', 'Utang Bank Jangka Panjang', 'L', 'ubank'],
  ['3101', 'Modal Saham', 'E', 'modal'],
  ['3201', 'Saldo Laba', 'E', 'sl'],
  ['4101', 'Penjualan Barang', 'R', 'pdp'],
  ['4201', 'Pendapatan Jasa Instalasi & Pemeliharaan', 'R', 'pdp'],
  ['5101', 'Beban Pokok Penjualan Barang', 'X', 'bpp'],
  ['5201', 'Beban Pokok Jasa - Subkontraktor', 'X', 'bpp'],
  ['6101', 'Gaji & Tunjangan Bagian Penjualan', 'X', 'bjual', { ak: 'op_kary' }],
  ['6102', 'Komisi Penjualan', 'X', 'bjual', { ak: 'op_kary' }],
  ['6103', 'Pengiriman & Transportasi', 'X', 'bjual'],
  ['6104', 'Iklan & Promosi', 'X', 'bjual'],
  ['6105', 'Penyusutan Kendaraan', 'X', 'bjual'],
  ['6201', 'Gaji & Tunjangan Administrasi', 'X', 'bum', { ak: 'op_kary' }],
  ['6202', 'Sewa Kantor & Gudang', 'X', 'bum'],
  ['6203', 'Listrik, Air & Internet', 'X', 'bum'],
  ['6204', 'Alat Tulis & Keperluan Kantor', 'X', 'bum'],
  ['6205', 'Penyusutan Peralatan', 'X', 'bum'],
  ['6206', 'Jasa Profesional', 'X', 'bum'],
  ['6207', 'Asuransi', 'X', 'bum'],
  ['6208', 'Administrasi Bank', 'X', 'bum'],
  ['6209', 'Beban Umum Lain-lain', 'X', 'bum'],
  ['7101', 'Pendapatan Jasa Giro', 'R', 'pinv'],
  ['7201', 'Beban Bunga Pinjaman Bank', 'X', 'bkeu'],
  ['7301', 'Pendapatan (Beban) Lain-lain', 'R', 'plain'],
  ['8101', 'Beban Pajak Kini', 'X', 'pph']
];

SK.coaBaku = function () {
  return COA.map(function (r) {
    const a = { kode: r[0], nama: r[1], tipe: r[2], lap: r[3] };
    Object.assign(a, r[4] || {});
    return a;
  });
};

function mulberry32(a) {
  return function () {
    a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

const pad = function (n, w) { return String(n).padStart(w || 2, '0'); };
const tglStr = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
const tambahHari = function (s, n) { const d = new Date(s + 'T00:00:00'); d.setDate(d.getDate() + n); return tglStr(d); };
SK.tambahHari = tambahHari;
SK.tglStr = tglStr;

/* Data demo: PT Sinar Niaga Nusantara (FIKTIF) — distributor perangkat TI & jasa jaringan */
SK.seed = function (opsi) {
  opsi = opsi || {};
  const R = Math.round;
  const rnd = mulberry32(20261213);
  const ri = function (a, b) { return a + Math.floor(rnd() * (b - a + 1)); };
  const ribu = function (x) { return R(x / 1000) * 1000; };
  const AKHIR = opsi.akhir || '2026-12-12';

  const st = {
    versi: SK.VERSI,
    perusahaan: {
      nama: 'PT Sinar Niaga Nusantara',
      bidang: 'Distribusi perangkat teknologi informasi & jasa instalasi jaringan',
      alamat: 'Jl. Contoh Niaga Raya No. 88, Jakarta Selatan 12950',
      kota: 'Jakarta',
      npwp: '0000.0000.0000.0000',
      telp: '(021) 5550-0188',
      email: 'finance@sinarniaga.example',
      tahun: 2026,
      pkp: true,
      bankInfo: 'Bank BCA a.n. PT Sinar Niaga Nusantara - No. Rek. 000-000-0000',
      ttd: 'Direktur Keuangan'
    },
    coa: SK.coaBaku(),
    saldoAwal: {},
    pelanggan: [
      { kode: 'C001', nama: 'PT Mitra Data Persada', kota: 'Jakarta Pusat', npwp: '0000.0000.0000.0001', termin: 30, badan: true },
      { kode: 'C002', nama: 'CV Karya Mandiri Abadi', kota: 'Bekasi', npwp: '0000.0000.0000.0002', termin: 30, badan: true },
      { kode: 'C003', nama: 'RS Sehat Sentosa', kota: 'Tangerang', npwp: '0000.0000.0000.0003', termin: 45, badan: true },
      { kode: 'C004', nama: 'PT Logistik Prima Antarpulau', kota: 'Jakarta Utara', npwp: '0000.0000.0000.0004', termin: 30, badan: true },
      { kode: 'C005', nama: 'Koperasi Karyawan Maju Bersama', kota: 'Depok', npwp: '0000.0000.0000.0005', termin: 30, badan: true },
      { kode: 'C006', nama: 'Toko Cahaya Elektronik', kota: 'Bogor', npwp: '', termin: 14, badan: false },
      { kode: 'C007', nama: 'PT Bumi Konstruksi Mandiri', kota: 'Jakarta Timur', npwp: '0000.0000.0000.0007', termin: 60, badan: true },
      { kode: 'C008', nama: 'Yayasan Pendidikan Cendekia', kota: 'Tangerang Selatan', npwp: '0000.0000.0000.0008', termin: 30, badan: true },
      { kode: 'C009', nama: 'PT Agro Lestari Sejahtera', kota: 'Bandung', npwp: '0000.0000.0000.0009', termin: 30, badan: true },
      { kode: 'C010', nama: 'Pelanggan Tunai (Umum)', kota: '-', npwp: '', termin: 0, badan: false }
    ],
    pemasok: [
      { kode: 'S001', nama: 'PT Distribusi Teknologi Utama', kota: 'Jakarta Barat', npwp: '0000.0000.0000.0101', termin: 30 },
      { kode: 'S002', nama: 'PT Mega Printindo', kota: 'Jakarta Pusat', npwp: '0000.0000.0000.0102', termin: 30 },
      { kode: 'S003', nama: 'CV Sumber Jaringan Nusantara', kota: 'Tangerang', npwp: '0000.0000.0000.0103', termin: 30 },
      { kode: 'S004', nama: 'CV Teknisi Andalan', kota: 'Depok', npwp: '0000.0000.0000.0104', termin: 14 },
      { kode: 'S005', nama: 'PT Solusi Konsultan Bisnis', kota: 'Jakarta Selatan', npwp: '0000.0000.0000.0105', termin: 14 }
    ],
    barang: [
      { kode: 'B001', nama: 'Laptop Bisnis 14 inci', satuan: 'unit', beli: 9200000, jual: 11950000, min: 6, target: 18, qtyAwal: 10, pemasok: 'S001' },
      { kode: 'B002', nama: 'Laptop Pro 15 inci', satuan: 'unit', beli: 13800000, jual: 17550000, min: 3, target: 9, qtyAwal: 5, pemasok: 'S001' },
      { kode: 'B003', nama: 'PC Desktop Kantor', satuan: 'unit', beli: 7400000, jual: 9600000, min: 5, target: 14, qtyAwal: 8, pemasok: 'S001' },
      { kode: 'B004', nama: 'Monitor LED 24 inci', satuan: 'unit', beli: 1650000, jual: 2250000, min: 10, target: 30, qtyAwal: 20, pemasok: 'S001' },
      { kode: 'B005', nama: 'Printer Laser Mono', satuan: 'unit', beli: 2300000, jual: 3075000, min: 5, target: 14, qtyAwal: 10, pemasok: 'S002' },
      { kode: 'B006', nama: 'Printer Multifungsi Ink Tank', satuan: 'unit', beli: 2950000, jual: 3900000, min: 4, target: 12, qtyAwal: 8, pemasok: 'S002' },
      { kode: 'B007', nama: 'UPS 1200VA', satuan: 'unit', beli: 1250000, jual: 1725000, min: 6, target: 20, qtyAwal: 15, pemasok: 'S003' },
      { kode: 'B008', nama: 'Switch 24 Port Gigabit', satuan: 'unit', beli: 2100000, jual: 2900000, min: 3, target: 9, qtyAwal: 6, pemasok: 'S003' },
      { kode: 'B009', nama: 'Access Point Wi-Fi 6', satuan: 'unit', beli: 1350000, jual: 1925000, min: 6, target: 20, qtyAwal: 15, pemasok: 'S003' },
      { kode: 'B010', nama: 'Kabel UTP Cat6 (box 305 m)', satuan: 'box', beli: 1450000, jual: 2025000, min: 5, target: 16, qtyAwal: 12, pemasok: 'S003' },
      { kode: 'B011', nama: 'Toner Laser Original', satuan: 'pcs', beli: 780000, jual: 1095000, min: 12, target: 36, qtyAwal: 30, pemasok: 'S002' },
      { kode: 'B012', nama: 'SSD NVMe 1 TB', satuan: 'pcs', beli: 1150000, jual: 1610000, min: 8, target: 25, qtyAwal: 20, pemasok: 'S001' }
    ],
    jasa: [
      { kode: 'J001', nama: 'Instalasi Jaringan LAN (per titik)', satuan: 'titik', harga: 350000, akun: '4201' },
      { kode: 'J002', nama: 'Kontrak Pemeliharaan TI Bulanan', satuan: 'bulan', harga: 4500000, akun: '4201' },
      { kode: 'J003', nama: 'Instalasi & Konfigurasi Server', satuan: 'paket', harga: 6500000, akun: '4201' },
      { kode: 'J004', nama: 'Servis & Perbaikan Perangkat', satuan: 'unit', harga: 450000, akun: '4201' },
      { kode: 'J005', nama: 'Pelatihan Pengguna', satuan: 'sesi', harga: 2500000, akun: '4201' }
    ],
    aset: [
      { kode: 'AT-001', nama: 'Kendaraan Box Pengiriman', kel: 'KDR', tgl: '2023-07-01', harga: 280000000, umur: 96, residu: 0 },
      { kode: 'AT-002', nama: 'Kendaraan Operasional MPV', kel: 'KDR', tgl: '2024-03-01', harga: 140000000, umur: 96, residu: 0 },
      { kode: 'AT-003', nama: 'Furnitur & Peralatan Kantor', kel: 'PRL', tgl: '2022-01-01', harga: 60000000, umur: 60, residu: 0 },
      { kode: 'AT-004', nama: 'Alat Ukur & Peralatan Teknisi Jaringan', kel: 'PRL', tgl: '2024-01-01', harga: 36000000, umur: 48, residu: 0 }
    ],
    dokumen: [],
    fiskal: { koreksi: [
      { ket: 'Jamuan & sumbangan tanpa daftar nominatif', jumlah: 4500000 },
      { ket: 'Pendapatan jasa giro (PPh final)', jumlah: 0, otomatis: 'giro' }
    ] },
    nextId: 1
  };

  if (opsi.kosong) { /* master saja */ }

  /* hpp awal = harga beli */
  st.barang.forEach(function (b) { b.hppAwal = b.beli; });

  /* akumulasi awal aset (s.d. 31 Des tahun lalu) */
  st.aset.forEach(function (a) {
    const bln = SK.bulanBerjalan(a.tgl, (st.perusahaan.tahun - 1) + '-12-31');
    a.akumAwal = Math.min(a.harga - a.residu, R((a.harga - a.residu) / a.umur) * bln);
  });

  /* saldo awal piutang & utang (rincian per faktur) */
  const AR0 = [
    ['C001', 'INV/2025/12/018', '2025-12-08', 30, 92130000, 4500000],
    ['C002', 'INV/2025/12/024', '2025-12-12', 30, 48951000, 0],
    ['C003', 'INV/2025/11/037', '2025-11-28', 45, 71040000, 6500000],
    ['C004', 'INV/2025/12/031', '2025-12-17', 30, 39960000, 0],
    ['C007', 'INV/2025/10/022', '2025-10-15', 60, 45510000, 0],
    ['C009', 'INV/2025/12/040', '2025-12-22', 30, 67409000, 0]
  ];
  AR0.forEach(function (r) {
    const p = st.pelanggan.find(function (x) { return x.kode === r[0]; });
    (p.saldoAwal = p.saldoAwal || []).push({ no: r[1], tgl: r[2], jt: tambahHari(r[2], r[3]), jumlah: r[4], jasa: r[5] });
  });
  const AP0 = [
    ['S001', 'DTU/INV/2512/0331', '2025-12-10', 30, 132420000],
    ['S002', 'MP-25-1288', '2025-12-15', 30, 54390000],
    ['S003', 'SJN/12/077', '2025-12-19', 30, 41070000],
    ['S004', 'TA-1225-09', '2025-12-26', 14, 20120000]
  ];
  AP0.forEach(function (r) {
    const p = st.pemasok.find(function (x) { return x.kode === r[0]; });
    (p.saldoAwal = p.saldoAwal || []).push({ no: r[1], tgl: r[2], jt: tambahHari(r[2], r[3]), jumlah: r[4], jasa: 0 });
  });

  SK.susunSaldoAwal(st, {
    '1101': 8500000, '1102': 485000000, '1103': 265000000, '1501': 18000000,
    '2202': -14000000, '2203': -6200000, '2204': -1100000, '2205': -2750000,
    '2301': -9500000, '2401': -300000000, '3101': -1000000000
  });

  if (opsi.kosong) return st;

  /* ===================== generator transaksi ===================== */
  const D = st.dokumen;
  const seq = {};
  const idBaru = function () { return 'd' + (st.nextId++).toString(36); };
  const nomor = function (pref, tgl) {
    const k = pref + tgl.slice(5, 7);
    seq[k] = (seq[k] || 0) + 1;
    return pref + '/' + tgl.slice(0, 4) + '/' + tgl.slice(5, 7) + '/' + pad(seq[k], 3);
  };
  const qty = {};
  st.barang.forEach(function (b) { qty[b.kode] = b.qtyAwal; });
  const brg = {}; st.barang.forEach(function (b) { brg[b.kode] = b; });
  const jasaH = {}; st.jasa.forEach(function (j) { jasaH[j.kode] = j.harga; });
  const plg = {}; st.pelanggan.forEach(function (p) { plg[p.kode] = p; });
  const pms = {}; st.pemasok.forEach(function (p) { pms[p.kode] = p; });

  const tunda = {}; /* tanggal -> daftar pelunasan */
  const jadwal = function (tgl, x) { (tunda[tgl] = tunda[tgl] || []).push(x); };
  const bulan = {}; /* rekap pajak per bulan */
  const B = function (m) { return bulan[m] = bulan[m] || { ppnK: 0, ppnM: 0, pph21: 0, pph23: 0, pph42: 0, jual: 0, jasa: 0, barang: 0 }; };
  const kas = { '1101': 8500000 };
  let pokokBank = 300000000;
  let lebihPPN = 0;

  /* pola pelunasan pelanggan (hari) */
  const tundaPlg = { C001: [25, 38], C002: [30, 48], C003: [40, 58], C004: [20, 34], C005: [28, 42], C006: [8, 16], C007: [62, 95], C008: [24, 44], C009: [26, 36] };
  const bobotPlg = ['C001', 'C001', 'C002', 'C002', 'C003', 'C004', 'C004', 'C005', 'C006', 'C006', 'C006', 'C007', 'C008', 'C009', 'C009', 'C010', 'C010', 'C010'];
  const bankPlg = { C001: '1102', C002: '1103', C003: '1102', C004: '1103', C005: '1102', C006: '1102', C007: '1103', C008: '1102', C009: '1103' };
  const bankPms = { S001: '1103', S002: '1103', S003: '1102', S004: '1102', S005: '1102' };
  const musim = [0, 0.85, 0.9, 0.95, 0.9, 1.0, 1.15, 1.0, 1.05, 1.0, 1.05, 1.1, 1.3];

  /* opening AR/AP: jadwalkan pelunasan */
  st.pelanggan.forEach(function (p) {
    (p.saldoAwal || []).forEach(function (s) {
      if (p.kode === 'C007') {
        jadwal('2026-03-16', { t: 'AR', mitra: p.kode, ref: s.no, jumlah: 20000000, pph: 0 });
        return;
      }
      const tgl = tambahHari(s.jt, ri(0, 12));
      jadwal(tgl, { t: 'AR', mitra: p.kode, ref: s.no, jumlah: s.jumlah, pph: p.badan ? R(s.jasa * 0.02) : 0 });
    });
  });
  st.pemasok.forEach(function (p) {
    (p.saldoAwal || []).forEach(function (s) {
      jadwal(s.jt < '2026-01-05' ? '2026-01-05' : s.jt, { t: 'AP', mitra: p.kode, ref: s.no, jumlah: s.jumlah, pph: 0 });
    });
  });

  const tambahDok = function (d) { d.id = idBaru(); D.push(d); return d; };
  const lunasPada = function (tgl) {
    const dt = new Date(tgl + 'T00:00:00');
    if (dt.getDay() === 0) return tambahHari(tgl, 1);
    if (dt.getDay() === 6) return tambahHari(tgl, 2);
    return tgl;
  };

  const jual = function (tgl, mitra, items, bayar) {
    const doc = { jenis: 'JUAL', no: nomor('INV', tgl), tgl: tgl, mitra: mitra, jt: tambahHari(tgl, plg[mitra].termin || 0), bayar: bayar || 'kredit', ppn: true, items: items, ket: '' };
    const t = SK.totJual(doc);
    doc.ket = 'Penjualan ' + (t.barang && t.jasa ? 'barang & jasa' : t.jasa ? 'jasa' : 'barang');
    tambahDok(doc);
    const b = B(+tgl.slice(5, 7)); b.ppnK += t.ppn; b.jual += t.dpp; b.jasa += t.jasa; b.barang += t.barang;
    items.forEach(function (it) { if (it.t === 'B') qty[it.kode] -= it.qty; });
    if (doc.bayar === 'kredit') {
      const r = tundaPlg[mitra];
      const tb = lunasPada(tambahHari(tgl, ri(r[0], r[1])));
      jadwal(tb, { t: 'AR', mitra: mitra, ref: doc.no, jumlah: t.total, pph: plg[mitra].badan ? R(t.jasa * 0.02) : 0 });
    } else {
      kas[doc.bayar] = (kas[doc.bayar] || 0) + t.total;
    }
    return doc;
  };

  const beli = function (tgl, mitra, items, noF, pphRate, tunai) {
    const doc = { jenis: 'BELI', no: nomor('PB', tgl), tgl: tgl, mitra: mitra, jt: tambahHari(tgl, pms[mitra].termin), bayar: tunai || 'kredit', ppn: true, noFaktur: noF, items: items, ket: '' };
    const t = SK.totBeli(doc);
    doc.ket = t.barang ? 'Pembelian persediaan' : (items[0].ket || 'Pembelian');
    tambahDok(doc);
    B(+tgl.slice(5, 7)).ppnM += t.ppn;
    items.forEach(function (it) { if (it.t === 'B') qty[it.kode] += it.qty; });
    if (tunai) { kas[tunai] -= t.total; return doc; }
    const tb = lunasPada(tambahHari(doc.jt, ri(-2, 3)));
    jadwal(tb, { t: 'AP', mitra: mitra, ref: doc.no, jumlah: t.total, pph: pphRate ? R(t.biaya * pphRate) : 0 });
    return doc;
  };

  const kasDok = function (tgl, akunKas, arah, baris, ket, mitra) {
    const doc = { jenis: 'KAS', no: nomor(arah === 'M' ? 'BKM' : 'BKK', tgl), tgl: tgl, akunKas: akunKas, arah: arah, mitra: mitra || '', ket: ket, baris: baris };
    tambahDok(doc);
    const tot = baris.reduce(function (s, b) { return s + b.jumlah; }, 0);
    kas[akunKas] = (kas[akunKas] || 0) + (arah === 'M' ? tot : -tot);
    baris.forEach(function (b) { if (SK.AKUN_KAS[b.akun]) kas[b.akun] = (kas[b.akun] || 0) + (arah === 'M' ? -b.jumlah : b.jumlah); });
    return doc;
  };
  const ju = function (tgl, baris, ket) {
    return tambahDok({ jenis: 'JU', no: nomor('JU', tgl), tgl: tgl, ket: ket, baris: baris });
  };

  let hargaNaik = 1;
  const mulai = new Date('2026-01-02T00:00:00');
  const akhir = new Date(AKHIR + 'T00:00:00');
  for (let dt = new Date(mulai); dt <= akhir; dt.setDate(dt.getDate() + 1)) {
    const tgl = tglStr(dt);
    const m = dt.getMonth() + 1;
    const hari = dt.getDate();
    const dow = dt.getDay();
    const akhirBulan = new Date(dt.getFullYear(), m, 0).getDate() === hari;
    const kerja = dow !== 0;
    if (tgl === '2026-07-01') hargaNaik = 1.025;
    const bm = B(m);
    const bPrev = bulan[m - 1];

    /* --- pembelian persediaan (Senin & Kamis) --- */
    if (dow === 1 || dow === 4) {
      ['S001', 'S002', 'S003'].forEach(function (s) {
        const items = [];
        st.barang.forEach(function (b) {
          if (b.pemasok === s && qty[b.kode] <= b.min) {
            const h = ribu(b.beli * hargaNaik * (1 + (rnd() - 0.5) * 0.05));
            items.push({ t: 'B', kode: b.kode, qty: b.target - qty[b.kode], harga: h, disk: 0 });
          }
        });
        if (items.length) beli(tgl, s, items, s.replace('S00', 'SP') + '-' + tgl.replace(/-/g, '').slice(2) + '-' + ri(100, 999), 0);
      });
    }

    /* --- kontrak pemeliharaan bulanan (hari kerja pertama) --- */
    if (hari === (dow === 0 ? 2 : dow === 6 ? 3 : 1) || (hari === 2 && new Date(dt.getFullYear(), m - 1, 1).getDay() === 0)) {
      if (!bm.kontrak) {
        bm.kontrak = 1;
        jual(tgl, 'C001', [{ t: 'J', kode: 'J002', qty: 1, harga: 4500000, disk: 0 }]);
        jual(tgl, 'C003', [{ t: 'J', kode: 'J002', qty: 2, harga: 4500000, disk: 0 }]);
        jual(tgl, 'C008', [{ t: 'J', kode: 'J002', qty: 1, harga: 4500000, disk: 0 }]);
        if (m >= 4) jual(tgl, 'C004', [{ t: 'J', kode: 'J002', qty: 1, harga: 4500000, disk: 0 }]);
      }
    }

    /* --- penjualan harian --- */
    if (kerja) {
      let n = dow === 6 ? ri(0, 1) : ri(0, 2);
      if (rnd() < musim[m] - 0.85) n++;
      for (let i = 0; i < n; i++) {
        const mitra = bobotPlg[ri(0, bobotPlg.length - 1)];
        const items = [];
        const nb = ri(1, 3);
        const dipakai = {};
        for (let k = 0; k < nb; k++) {
          const b = st.barang[ri(0, st.barang.length - 1)];
          if (dipakai[b.kode]) continue;
          dipakai[b.kode] = 1;
          let q = b.jual < 2000000 ? ri(1, 6) : ri(1, 3);
          if (mitra === 'C010') q = 1;
          if (qty[b.kode] < q) continue;
          const disk = q >= 5 ? 3 : 0;
          items.push({ t: 'B', kode: b.kode, qty: q, harga: R(b.jual * hargaNaik / 1000) * 1000, disk: disk });
        }
        if (mitra !== 'C010' && rnd() < 0.3) {
          const pilihan = [['J001', ri(4, 24)], ['J003', 1], ['J004', ri(1, 4)], ['J005', ri(1, 2)]];
          const pj = pilihan[ri(0, pilihan.length - 1)];
          items.push({ t: 'J', kode: pj[0], qty: pj[1], harga: jasaH[pj[0]], disk: 0 });
        }
        if (!items.length) continue;
        jual(tgl, mitra, items, mitra === 'C010' ? '1102' : 'kredit');
      }
    }

    /* --- pelunasan piutang & utang terjadwal --- */
    const lst = tunda[tgl] || [];
    const grupAR = {}, grupAP = {};
    lst.forEach(function (x) { const g = x.t === 'AR' ? grupAR : grupAP; (g[x.mitra] = g[x.mitra] || []).push(x); });
    Object.keys(grupAR).forEach(function (mitra) {
      const xs = grupAR[mitra];
      const akunKas = bankPlg[mitra] || '1102';
      const pph = xs.reduce(function (s, x) { return s + x.pph; }, 0);
      const doc = { jenis: 'TERIMA', no: nomor('PP', tgl), tgl: tgl, mitra: mitra, akunKas: akunKas, pph23: pph, ket: 'Pelunasan piutang ' + plg[mitra].nama, alok: xs.map(function (x) { return { ref: x.ref, jumlah: x.jumlah }; }) };
      tambahDok(doc);
      kas[akunKas] = (kas[akunKas] || 0) + xs.reduce(function (s, x) { return s + x.jumlah; }, 0) - pph;
    });
    Object.keys(grupAP).forEach(function (mitra) {
      const xs = grupAP[mitra];
      let akunKas = bankPms[mitra] || '1102';
      const jml = xs.reduce(function (s, x) { return s + x.jumlah; }, 0);
      if ((kas[akunKas] || 0) < jml + 50000000) akunKas = akunKas === '1102' ? '1103' : '1102';
      const pph = xs.reduce(function (s, x) { return s + x.pph; }, 0);
      const doc = { jenis: 'BAYAR', no: nomor('PU', tgl), tgl: tgl, mitra: mitra, akunKas: akunKas, pph23: pph, ket: 'Pembayaran utang ' + pms[mitra].nama, alok: xs.map(function (x) { return { ref: x.ref, jumlah: x.jumlah }; }) };
      tambahDok(doc);
      kas[akunKas] = (kas[akunKas] || 0) - jml + pph;
      if (pph) bm.pph23 += pph;
    });

    /* --- penyeimbang saldo bank --- */
    if (kerja && (kas['1103'] || 0) < 90000000 && (kas['1102'] || 0) > (kas['1103'] || 0) + 150000000) {
      kasDok(tgl, '1102', 'K', [{ akun: '1103', ket: 'Pemindahbukuan ke Bank Mandiri', jumlah: 100000000 }], 'Pemindahbukuan antarbank');
    } else if (kerja && (kas['1102'] || 0) < 90000000 && (kas['1103'] || 0) > (kas['1102'] || 0) + 150000000) {
      kasDok(tgl, '1103', 'K', [{ akun: '1102', ket: 'Pemindahbukuan ke Bank BCA', jumlah: 100000000 }], 'Pemindahbukuan antarbank');
    }

    /* --- transaksi rutin bulanan --- */
    if (hari === 5 || (hari === 6 && dow === 1)) {
      if (!bm.listrik && kerja) {
        bm.listrik = 1;
        kasDok(tgl, '1102', 'K', [{ akun: '6203', ket: 'Tagihan listrik, air & internet bulan ' + (m - 1 || 12), jumlah: ribu(ri(4200, 5600) * 1000) }], 'Pembayaran utilitas');
      }
    }
    if (m === 1 && hari === 7) {
      kasDok(tgl, '1102', 'K', [{ akun: '2301', ket: 'Pelunasan beban akrual Desember 2025', jumlah: 9500000 }], 'Pelunasan beban akrual');
    }
    if (hari >= 10 && !bm.setor && kerja) {
      bm.setor = 1;
      const p21 = m === 1 ? 6200000 : bPrev.pph21;
      const p23 = m === 1 ? 1100000 : bPrev.pph23;
      const p42 = m === 1 ? 2750000 : bPrev.pph42;
      const br = [{ akun: '2203', ket: 'Setor PPh 21 masa ' + (m - 1 || 12), jumlah: p21 }];
      if (p23) br.push({ akun: '2204', ket: 'Setor PPh 23 masa ' + (m - 1 || 12), jumlah: p23 });
      if (p42) br.push({ akun: '2205', ket: 'Setor PPh 4(2) masa ' + (m - 1 || 12), jumlah: p42 });
      kasDok(tgl, '1102', 'K', br, 'Penyetoran PPh potong/pungut');
    }
    if (hari === 12 && kerja || hari === 13 && dow === 1) {
      if (!bm.atk) { bm.atk = 1; kasDok(tgl, '1101', 'K', [{ akun: '6204', ket: 'Pembelian ATK & keperluan kantor', jumlah: ribu(ri(800, 1800) * 1000) }], 'Keperluan kantor'); }
    }
    if (hari >= 15 && !bm.pph25 && kerja) {
      bm.pph25 = 1;
      kasDok(tgl, '1102', 'K', [{ akun: '1403', ket: 'Angsuran PPh 25 masa ' + m, jumlah: 2000000 }], 'Setor PPh 25');
    }
    if (hari >= 18 && !bm.lain && kerja) {
      bm.lain = 1;
      kasDok(tgl, '1101', 'K', [{ akun: '6209', ket: 'Konsumsi rapat & keperluan umum', jumlah: ribu(ri(300, 900) * 1000) }], 'Beban umum');
    }
    if (hari >= 20 && !bm.ppn && kerja) {
      bm.ppn = 1;
      const kb = m === 1 ? 14000000 : (bPrev.kb || 0);
      if (kb > 0) kasDok(tgl, '1102', 'K', [{ akun: '2202', ket: 'Setor PPN kurang bayar masa ' + (m - 1 || 12), jumlah: kb }], 'Setor PPN');
    }
    if (dow === 5) {
      kasDok(tgl, '1101', 'K', [{ akun: '6103', ket: 'Biaya pengiriman & BBM minggu ini', jumlah: ribu(ri(600, 1500) * 1000) }], 'Pengiriman & transportasi');
    }
    if ([2, 5, 8, 11].indexOf(m) >= 0 && hari === 9) {
      kasDok(tgl, '1102', 'K', [{ akun: '6104', ket: 'Iklan digital & materi promosi', jumlah: ribu(ri(6000, 9000) * 1000) }], 'Iklan & promosi');
    }
    if (m === 3 && hari === 13) {
      const thrJ = 31000000, thrA = 37000000; const p = R((thrJ + thrA) * 0.04);
      kasDok(tgl, '1102', 'K', [{ akun: '6101', ket: 'THR bagian penjualan', jumlah: thrJ }, { akun: '6201', ket: 'THR bagian administrasi', jumlah: thrA }, { akun: '2203', ket: 'PPh 21 atas THR', jumlah: -p }], 'Pembayaran THR Idulfitri');
      bm.pph21 += p;
    }
    if (hari === 25 || (hari === 24 && dow === 6) || (hari === 26 && dow === 1)) {
      if (!bm.gaji) {
        bm.gaji = 1;
        const gj = 31000000, ga = 37000000;
        const kom = bPrev ? ribu(bPrev.barang * 0.01) : ribu(4000000);
        const p21 = R((gj + ga + kom) * 0.032);
        kasDok(tgl, '1102', 'K', [
          { akun: '6101', ket: 'Gaji & tunjangan bagian penjualan', jumlah: gj },
          { akun: '6201', ket: 'Gaji & tunjangan bagian administrasi', jumlah: ga },
          { akun: '6102', ket: 'Komisi penjualan 1% bulan lalu', jumlah: kom },
          { akun: '2203', ket: 'PPh 21 dipotong', jumlah: -p21 }
        ], 'Pembayaran gaji bulan ' + m);
        bm.pph21 += p21;
        const sewa = 22500000, p42 = R(sewa * 0.1);
        kasDok(tgl, '1103', 'K', [
          { akun: '6202', ket: 'Sewa kantor & gudang bulan ' + m, jumlah: sewa },
          { akun: '2205', ket: 'PPh 4(2) 10% atas sewa', jumlah: -p42 }
        ], 'Pembayaran sewa', 'PT Graha Properti Sentosa');
        bm.pph42 += p42;
      }
    }
    if (hari === 26 && !bm.subkon) {
      bm.subkon = 1;
      const nil = ribu(Math.max(2500000, (bm.jasa || 0) * 0.32));
      beli(tgl, 'S004', [{ t: 'A', akun: '5201', ket: 'Jasa teknisi subkontraktor bulan ' + m, jumlah: nil }], 'TA-' + tgl.replace(/-/g, '').slice(2), 0.02);
    }
    if ([3, 6, 9].indexOf(m) >= 0 && hari === 27) {
      beli(tgl, 'S005', [{ t: 'A', akun: '6206', ket: 'Jasa konsultansi pajak & akuntansi triwulan', jumlah: 7500000 }], 'SKB-' + tgl.replace(/-/g, '').slice(2), 0.02);
    }
    if (tgl === '2026-04-08') {
      beli(tgl, 'S001', [{ t: 'A', akun: '1601', ket: '3 unit laptop operasional kantor', jumlah: 27600000 }], 'DTU/INV/2604/0112', 0, '1102');
      st.aset.push({ kode: 'AT-005', nama: 'Laptop Operasional Kantor (3 unit)', kel: 'PRL', tgl: '2026-04-08', harga: 27600000, umur: 48, residu: 0, akumAwal: 0 });
    }
    if (hari === 28 || (hari === 27 && dow === 6) || (hari === 29 && dow === 1)) {
      if (!bm.bank) {
        bm.bank = 1;
        const bunga = R(pokokBank * 0.0095);
        kasDok(tgl, '1103', 'K', [
          { akun: '2401', ket: 'Angsuran pokok pinjaman investasi', jumlah: 12500000 },
          { akun: '7201', ket: 'Bunga pinjaman bulan ' + m, jumlah: bunga }
        ], 'Angsuran pinjaman bank', 'Bank Mandiri');
        pokokBank -= 12500000;
      }
    }
    if ((kas['1101'] || 0) < 5000000 && kerja) {
      kasDok(tgl, '1102', 'K', [{ akun: '1101', ket: 'Pengisian kembali kas kecil', jumlah: 10000000 }], 'Pengisian kas kecil');
    }
    if (akhirBulan) {
      kasDok(tgl, '1102', 'M', [
        { akun: '7101', ket: 'Jasa giro neto (setelah PPh final)', jumlah: ribu(ri(900, 1600) * 1000) },
        { akun: '6208', ket: 'Biaya administrasi bank', jumlah: -150000 }
      ], 'Jasa giro & administrasi Bank BCA');
      kasDok(tgl, '1103', 'K', [{ akun: '6208', ket: 'Biaya administrasi bank', jumlah: 125000 }], 'Administrasi Bank Mandiri');
      ju(tgl, [
        { akun: '6207', ket: 'Amortisasi asuransi dibayar di muka', d: 1500000, k: 0 },
        { akun: '1501', ket: 'Amortisasi asuransi dibayar di muka', d: 0, k: 1500000 }
      ], 'Amortisasi asuransi bulan ' + m);
      /* kompensasi PPN masa */
      const K = bm.ppnK, M = bm.ppnM + lebihPPN;
      if (K >= M) {
        const br = [{ akun: '2201', ket: 'Tutup PPN keluaran masa ' + m, d: K, k: 0 }, { akun: '1401', ket: 'Kompensasi PPN masukan masa ' + m, d: 0, k: M }];
        if (K - M) br.push({ akun: '2202', ket: 'PPN kurang bayar masa ' + m, d: 0, k: K - M });
        ju(tgl, br, 'Kompensasi PPN masa ' + m);
        bm.kb = K - M; lebihPPN = 0;
      } else {
        ju(tgl, [{ akun: '2201', ket: 'Tutup PPN keluaran masa ' + m, d: K, k: 0 }, { akun: '1401', ket: 'Kompensasi PPN masukan masa ' + m, d: 0, k: K }], 'Kompensasi PPN masa ' + m + ' (lebih bayar dikompensasikan)');
        bm.kb = 0; lebihPPN = M - K;
      }
    }
  }
  return st;
};

SK.AKUN_KAS = { '1101': 1, '1102': 1, '1103': 1 };

/* jumlah bulan penyusutan yang sudah berjalan dari tgl perolehan s.d. tgl (bulan perolehan dihitung penuh) */
SK.bulanBerjalan = function (tglPerolehan, sampai) {
  const a = tglPerolehan.split('-').map(Number), b = sampai.split('-').map(Number);
  return Math.max(0, (b[0] - a[0]) * 12 + (b[1] - a[1]) + 1);
};

/* saldo awal: susun dari subledger + nilai tetap, saldo laba sebagai penyeimbang */
SK.susunSaldoAwal = function (st, tetap) {
  const R = Math.round;
  const sa = {};
  Object.keys(tetap).forEach(function (k) { sa[k] = tetap[k]; });
  sa['1201'] = st.pelanggan.reduce(function (s, p) { return s + (p.saldoAwal || []).reduce(function (t, x) { return t + x.jumlah; }, 0); }, 0);
  sa['2101'] = -st.pemasok.reduce(function (s, p) { return s + (p.saldoAwal || []).reduce(function (t, x) { return t + x.jumlah; }, 0); }, 0);
  sa['1301'] = st.barang.reduce(function (s, b) { return s + R(b.qtyAwal * b.hppAwal); }, 0);
  st.aset.forEach(function (a) {
    const k = SK.KELOMPOK[a.kel];
    if (a.tgl > (st.perusahaan.tahun - 1) + '-12-31') return;
    sa[k.aset] = (sa[k.aset] || 0) + a.harga;
    sa[k.akum] = (sa[k.akum] || 0) - a.akumAwal;
  });
  let tot = 0;
  Object.keys(sa).forEach(function (k) { if (k !== '3201') tot += sa[k]; });
  sa['3201'] = -tot;
  st.saldoAwal = sa;
};
})();
