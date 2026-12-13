/* SAK-HE — buku pembantu, perpajakan, data master, utilitas & event */
(function () {
'use strict';
const SK = window.SK, U = SK.U, R = Math.round;
const e = U.e, fmt = U.fmt, tgl = U.tgl, td = U.td;

/* ================= PIUTANG & UTANG ================= */
function subledger(jenis) {
  const st = U.st, H = U.H, ar = jenis === 'piutang';
  const list = SK.posisiFaktur(ar ? H.ar : H.ap, U.ui.sampai);
  const mitra = ar ? st.pelanggan : st.pemasok;
  const per = {};
  mitra.forEach(function (m) { per[m.kode] = { tot: 0 }; SK.EMBER.forEach(function (x) { per[m.kode][x[0]] = 0; }); });
  list.forEach(function (f) { if (!f.sisa || !per[f.mitra]) return; per[f.mitra].tot += f.sisa; per[f.mitra][SK.ember(f.lewat)] += f.sisa; });
  const T = { tot: 0 }; SK.EMBER.forEach(function (x) { T[x[0]] = 0; });
  let h = U.kepalaLap((ar ? 'Daftar Umur Piutang Usaha' : 'Daftar Umur Utang Usaha'), 'Per ' + U.tglP(U.ui.sampai));
  h += '<div class="card p0"><table class="tbl"><thead><tr><th>Kode</th><th>' + (ar ? 'Pelanggan' : 'Pemasok') + '</th><th class="n">Saldo</th>' + SK.EMBER.map(function (x) { return '<th class="n">' + x[1] + '</th>'; }).join('') + '</tr></thead><tbody>';
  mitra.forEach(function (m) {
    const p = per[m.kode];
    if (!p.tot && !U.ui.p.nol) return;
    T.tot += p.tot; SK.EMBER.forEach(function (x) { T[x[0]] += p[x[0]]; });
    h += '<tr class="klik" data-act="kartu" data-j="' + jenis + '" data-k="' + m.kode + '"><td>' + m.kode + '</td><td>' + e(m.nama) + '</td>' + td(p.tot, 'b') + SK.EMBER.map(function (x, i) { return td(p[x[0]], i >= 3 && p[x[0]] ? 'merah' : ''); }).join('') + '</tr>';
  });
  const gl = SK.saldoPer(H, st, U.ui.sampai)[ar ? '1201' : '2101'] * (ar ? 1 : -1);
  h += '</tbody><tfoot><tr><td colspan="2">Jumlah</td>' + td(T.tot) + SK.EMBER.map(function (x) { return td(T[x[0]]); }).join('') + '</tr><tr><td colspan="2">Persentase</td><td></td>' + SK.EMBER.map(function (x) { return '<td class="n">' + U.pct(T[x[0]], T.tot) + '</td>'; }).join('') + '</tr></tfoot></table></div>';
  h += '<div class="bar">' + (gl === T.tot ? '<b class="ok">✓ Cocok dengan saldo buku besar akun ' + (ar ? '1201' : '2101') + ' (' + fmt(gl) + ')</b>' : '<b class="bad">Selisih dengan buku besar: ' + fmt(gl - T.tot) + '</b>') +
    '<label class="cek"><input type="checkbox" data-p="nol"' + (U.ui.p.nol ? ' checked' : '') + '> Tampilkan mitra bersaldo nol</label><span class="mut">Klik baris untuk melihat kartu ' + (ar ? 'piutang' : 'utang') + '.</span></div>';
  if (ar) h += '<p class="mut">Catatan: piutang lewat jatuh tempo lebih dari 90 hari perlu dievaluasi untuk cadangan kerugian kredit ekspektasian (PSAK 109).</p>';
  return h;
}
U.V.piutang = function () { return subledger('piutang'); };
U.V.utang = function () { return subledger('utang'); };

U.kartu = function (jenis, kode) {
  const st = U.st, H = U.H, ar = jenis === 'piutang';
  const list = (ar ? H.ar : H.ap).filter(function (f) { return f.mitra === kode; });
  const nama = SK.mitraNama(st, ar ? 'p' : 's', kode);
  const ev = [];
  list.forEach(function (f) {
    if (f.tgl <= U.ui.sampai) ev.push({ tgl: f.tgl, no: f.no, ket: (f.awal ? 'Saldo awal ' : 'Faktur ') + f.no, tambah: f.jumlah, kurang: 0, id: f.id });
    f.bayar.forEach(function (b) { if (b.tgl <= U.ui.sampai) ev.push({ tgl: b.tgl, no: b.no, ket: 'Pelunasan ' + f.no, tambah: 0, kurang: b.jumlah, id: b.id }); });
  });
  ev.sort(function (a, b) { return a.tgl < b.tgl ? -1 : a.tgl > b.tgl ? 1 : b.tambah - a.tambah; });
  let s = 0;
  let h = '<h4>Faktur terbuka per ' + tgl(U.ui.sampai) + '</h4><table class="tbl"><thead><tr><th>No. faktur</th><th>Tanggal</th><th>Jatuh tempo</th><th class="n">Nilai</th><th class="n">Dibayar</th><th class="n">Sisa</th><th class="n">Umur</th></tr></thead><tbody>';
  SK.posisiFaktur(list, U.ui.sampai).filter(function (f) { return f.sisa; }).forEach(function (f) {
    h += '<tr><td>' + e(f.no) + '</td><td>' + tgl(f.tgl) + '</td><td>' + tgl(f.jt) + '</td>' + td(f.jumlah) + td(f.dibayar) + td(f.sisa) + '<td class="n' + (f.lewat > 60 ? ' merah' : '') + '">' + (f.lewat > 0 ? f.lewat + ' hr' : 'belum JT') + '</td></tr>';
  });
  h += '</tbody></table><h4>Kartu ' + (ar ? 'piutang' : 'utang') + '</h4><table class="tbl"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>Keterangan</th><th class="n">Bertambah</th><th class="n">Berkurang</th><th class="n">Saldo</th></tr></thead><tbody>';
  ev.forEach(function (x) { s += x.tambah - x.kurang; h += '<tr><td>' + tgl(x.tgl) + '</td><td>' + (x.id ? '<a href="#" data-act="lihat" data-id="' + x.id + '">' + e(x.no) + '</a>' : e(x.no)) + '</td><td>' + e(x.ket) + '</td>' + td(x.tambah) + td(x.kurang) + td(s) + '</tr>'; });
  h += '</tbody></table>';
  U.modal('Kartu ' + (ar ? 'Piutang' : 'Utang') + ' – ' + nama, h, null, true);
};

/* ================= PERSEDIAAN ================= */
U.V.stok = function () {
  const st = U.st, H = U.H;
  let T = [0, 0];
  let h = U.kepalaLap('Mutasi Persediaan Barang Dagang', U.periodeTeks() + ' · metode rata-rata tertimbang bergerak');
  h += '<div class="card p0"><table class="tbl"><thead><tr><th>Kode</th><th>Nama barang</th><th>Satuan</th><th class="n">Qty awal</th><th class="n">Masuk</th><th class="n">Keluar</th><th class="n">Qty akhir</th><th class="n">HPP rata-rata</th><th class="n">Nilai akhir</th><th class="n">Harga jual</th><th>Status</th></tr></thead><tbody>';
  st.barang.forEach(function (b) {
    let q0 = +b.qtyAwal || 0, n0 = R(q0 * (+b.hppAwal || 0)), masuk = 0, keluar = 0, q1, n1;
    const k = H.kartu[b.kode] || [];
    k.forEach(function (x) { if (x.tgl < U.ui.dari) { q0 = x.qty; n0 = x.nilai; } });
    q1 = q0; n1 = n0;
    k.forEach(function (x) { if (x.tgl >= U.ui.dari && x.tgl <= U.ui.sampai) { masuk += x.masuk; keluar += x.keluar; q1 = x.qty; n1 = x.nilai; } });
    T[0] += n0; T[1] += n1;
    const stt = q1 <= 0 ? '<span class="tag merah">Habis</span>' : q1 <= b.min ? '<span class="tag kuning">Pesan ulang</span>' : '<span class="tag hijau">Aman</span>';
    h += '<tr class="klik" data-act="kartustok" data-k="' + b.kode + '"><td>' + b.kode + '</td><td>' + e(b.nama) + '</td><td>' + e(b.satuan) + '</td><td class="n">' + U.fmtQ(q0) + '</td><td class="n">' + U.fmtQ(masuk) + '</td><td class="n">' + U.fmtQ(keluar) + '</td><td class="n"><b>' + U.fmtQ(q1) + '</b></td>' + td(q1 ? n1 / q1 : 0) + td(n1) + td(b.jual) + '<td>' + stt + '</td></tr>';
  });
  const gl = SK.saldoPer(H, st, U.ui.sampai)['1301'];
  h += '</tbody><tfoot><tr><td colspan="8">Jumlah nilai persediaan</td>' + td(T[1]) + '<td colspan="2"></td></tr></tfoot></table></div>';
  h += '<div class="bar">' + (gl === T[1] ? '<b class="ok">✓ Cocok dengan buku besar 1301 (' + fmt(gl) + ')</b>' : '<b class="bad">Selisih dengan buku besar ' + fmt(gl - T[1]) + '</b>') + '<span class="mut">Klik baris untuk kartu stok. HPP dihitung otomatis setiap penjualan.</span></div>';
  return h;
};
U.kartuStok = function (kode) {
  const b = U.st.barang.find(function (x) { return x.kode === kode; });
  const k = U.H.kartu[kode] || [];
  let h = '<table class="tbl"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>Keterangan</th><th class="n">Masuk</th><th class="n">Keluar</th><th class="n">Nilai masuk</th><th class="n">Nilai keluar (HPP)</th><th class="n">Saldo qty</th><th class="n">Saldo nilai</th><th class="n">Rata-rata</th></tr></thead><tbody>';
  h += '<tr class="sub"><td></td><td></td><td>Saldo awal tahun</td><td></td><td></td><td></td><td></td><td class="n">' + U.fmtQ(b.qtyAwal) + '</td>' + td(R(b.qtyAwal * b.hppAwal)) + td(b.hppAwal) + '</tr>';
  k.filter(function (x) { return x.tgl <= U.ui.sampai; }).forEach(function (x) {
    h += '<tr><td>' + tgl(x.tgl) + '</td><td><a href="#" data-act="lihat" data-id="' + x.id + '">' + e(x.no) + '</a></td><td>' + e(x.ket) + '</td><td class="n">' + (x.masuk ? U.fmtQ(x.masuk) : '') + '</td><td class="n">' + (x.keluar ? U.fmtQ(x.keluar) : '') + '</td>' + td(x.nilaiMasuk) + td(x.nilaiKeluar) + '<td class="n">' + U.fmtQ(x.qty) + '</td>' + td(x.nilai) + td(x.qty ? x.nilai / x.qty : 0) + '</tr>';
  });
  h += '</tbody></table>';
  U.modal('Kartu Stok – ' + b.kode + ' ' + b.nama, h, null, true);
};

/* ================= ASET TETAP ================= */
U.V.aset = function () {
  const st = U.st;
  const reg = SK.registerAset(U.H, st, U.ui.dari, U.ui.sampai);
  let T = [0, 0, 0, 0];
  let h = '<div class="bar"><button class="btn pri" data-act="master" data-t="aset">+ Aset tetap</button><span class="mut">Penyusutan garis lurus dijurnal otomatis setiap akhir bulan (bulan perolehan dihitung penuh). Pembelian aset dicatat lewat menu Pembelian (baris biaya/aset), lalu daftarkan di sini.</span></div>';
  h += U.kepalaLap('Register Aset Tetap', U.periodeTeks());
  h += '<div class="card p0"><table class="tbl"><thead><tr><th>Kode</th><th>Nama aset</th><th>Kelompok</th><th>Tgl perolehan</th><th class="n">Umur (bln)</th><th class="n">Harga perolehan</th><th class="n">Penyusutan/bln</th><th class="n">Penyusutan periode</th><th class="n">Akumulasi</th><th class="n">Nilai buku</th><th class="no-csv"></th></tr></thead><tbody>';
  reg.forEach(function (a) {
    if (!a.ada) return;
    T[0] += a.harga; T[1] += a.bebanPeriode; T[2] += a.akum; T[3] += a.nb;
    h += '<tr><td>' + e(a.kode) + '</td><td>' + e(a.nama) + '</td><td>' + e(SK.KELOMPOK[a.kel].n) + '</td><td>' + tgl(a.tgl) + '</td><td class="n">' + a.umur + '</td>' + td(a.harga) + td(a.perBulan) + td(a.bebanPeriode) + td(a.akum) + td(a.nb) + '<td class="aksi no-csv"><button class="mini" data-act="master" data-t="aset" data-k="' + e(a.kode) + '">Ubah</button></td></tr>';
  });
  h += '</tbody><tfoot><tr><td colspan="5">Jumlah</td>' + td(T[0]) + '<td></td>' + td(T[1]) + td(T[2]) + td(T[3]) + '<td></td></tr></tfoot></table></div>';
  const s = SK.saldoPer(U.H, st, U.ui.sampai);
  const gl = (s['1601'] || 0) + (s['1602'] || 0) + (s['1611'] || 0) + (s['1612'] || 0);
  h += '<div class="bar">' + (gl === T[3] ? '<b class="ok">✓ Nilai buku cocok dengan buku besar aset tetap (' + fmt(gl) + ')</b>' : '<b class="bad">Selisih register vs buku besar: ' + fmt(gl - T[3]) + ' — pastikan setiap pembelian aset sudah didaftarkan.</b>') + '</div>';
  return h;
};

/* ================= PPN ================= */
U.V.ppn = function () {
  const st = U.st, H = U.H, th = st.perusahaan.tahun;
  const M = [];
  for (let m = 1; m <= 12; m++) M.push({ m: m, dk: 0, nk: 0, pk: 0, dm: 0, nm: 0, pm: 0, setor: 0, nfk: 0, nfm: 0 });
  H.docs.forEach(function (d) {
    if (d.tgl > U.ui.sampai) return;
    const x = M[+d.tgl.slice(5, 7) - 1];
    if (d.jenis === 'JUAL' && d.ppn) { const t = H.info[d.id].tot; x.dk += t.dpp; x.nk += t.dppnl; x.pk += t.ppn; x.nfk++; }
    if (d.jenis === 'BELI' && d.ppn) { const t = H.info[d.id].tot; x.dm += t.dpp; x.nm += t.dppnl; x.pm += t.ppn; x.nfm++; }
  });
  H.J.forEach(function (l) { if (l.akun === '2202' && l.d && l.tgl <= U.ui.sampai && l.jenis !== 'JU') M[+l.tgl.slice(5, 7) - 1].setor += l.d; });
  let h = U.kepalaLap('Rekapitulasi PPN per Masa Pajak', 'Tahun ' + th + ' s.d. ' + U.tglP(U.ui.sampai) + ' · tarif 12% × DPP nilai lain 11/12');
  h += '<div class="card p0"><table class="tbl"><thead><tr><th>Masa</th><th class="n">Faktur keluaran</th><th class="n">DPP keluaran</th><th class="n">PPN keluaran</th><th class="n">Faktur masukan</th><th class="n">DPP masukan</th><th class="n">PPN masukan</th><th class="n">Kurang (lebih) bayar</th><th class="n">Disetor bulan ini</th></tr></thead><tbody>';
  let T = [0, 0, 0, 0, 0, 0, 0, 0], lebih = 0;
  M.forEach(function (x) {
    if (!x.nfk && !x.nfm && !x.setor) return;
    const kb = x.pk - x.pm - lebih;
    lebih = kb < 0 ? -kb : 0;
    T[0] += x.nfk; T[1] += x.dk; T[2] += x.pk; T[3] += x.nfm; T[4] += x.dm; T[5] += x.pm; T[6] += kb; T[7] += x.setor;
    h += '<tr class="klik" data-act="ppnmasa" data-m="' + x.m + '"><td>' + SK.BULAN[x.m - 1] + '</td><td class="n">' + x.nfk + '</td>' + td(x.dk) + td(x.pk) + '<td class="n">' + x.nfm + '</td>' + td(x.dm) + td(x.pm) + td(kb, kb < 0 ? 'hijau' : '') + td(x.setor) + '</tr>';
  });
  h += '</tbody><tfoot><tr><td>Jumlah</td><td class="n">' + T[0] + '</td>' + td(T[1]) + td(T[2]) + '<td class="n">' + T[3] + '</td>' + td(T[4]) + td(T[5]) + '<td></td>' + td(T[7]) + '</tr></tfoot></table></div>';
  h += '<p class="mut">Angka dalam kurung = lebih bayar yang dikompensasikan ke masa berikutnya. Kompensasi PPN dijurnal setiap akhir bulan (Dr PPN Keluaran, Cr PPN Masukan & Utang PPN). Klik baris untuk daftar faktur per masa.</p>';
  return h;
};
U.ppnMasa = function (m) {
  const st = U.st, H = U.H;
  const L = H.docs.filter(function (d) { return (d.jenis === 'JUAL' || d.jenis === 'BELI') && d.ppn && +d.tgl.slice(5, 7) === m && d.tgl <= U.ui.sampai; });
  const tabel = function (jenis) {
    let T = [0, 0, 0];
    let h = '<table class="tbl"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>' + (jenis === 'JUAL' ? 'Pembeli' : 'Penjual / no. faktur') + '</th><th>NPWP</th><th class="n">DPP</th><th class="n">DPP nilai lain</th><th class="n">PPN</th></tr></thead><tbody>';
    L.filter(function (d) { return d.jenis === jenis; }).forEach(function (d) {
      const t = H.info[d.id].tot, mm = (jenis === 'JUAL' ? st.pelanggan : st.pemasok).find(function (x) { return x.kode === d.mitra; }) || {};
      T[0] += t.dpp; T[1] += t.dppnl; T[2] += t.ppn;
      h += '<tr><td>' + tgl(d.tgl) + '</td><td><a href="#" data-act="lihat" data-id="' + d.id + '">' + e(d.no) + '</a></td><td>' + e(mm.nama || '') + (d.noFaktur ? ' <span class="mut">' + e(d.noFaktur) + '</span>' : '') + '</td><td>' + e(mm.npwp || '-') + '</td>' + td(t.dpp) + td(t.dppnl) + td(t.ppn) + '</tr>';
    });
    return h + '</tbody><tfoot><tr><td colspan="4">Jumlah</td>' + td(T[0]) + td(T[1]) + td(T[2]) + '</tr></tfoot></table>';
  };
  U.modal('PPN Masa ' + SK.BULAN[m - 1] + ' ' + st.perusahaan.tahun, '<h4>Pajak keluaran</h4>' + tabel('JUAL') + '<h4>Pajak masukan</h4>' + tabel('BELI'), null, true);
};

/* ================= PPh POTONG / PUNGUT ================= */
U.V.pph = function () {
  const H = U.H, st = U.st;
  const akun = [['2203', 'PPh 21'], ['2204', 'PPh 23'], ['2205', 'PPh 4(2)']];
  const M = [];
  for (let m = 1; m <= 12; m++) M.push({ m: m });
  H.J.forEach(function (l) {
    if (l.tgl > U.ui.sampai) return;
    const x = M[+l.tgl.slice(5, 7) - 1];
    akun.forEach(function (a) { if (l.akun === a[0]) { x[a[0] + 'p'] = (x[a[0] + 'p'] || 0) + l.k; x[a[0] + 's'] = (x[a[0] + 's'] || 0) + l.d; } });
    if (l.akun === '1402') x.kr23 = (x.kr23 || 0) + l.d;
    if (l.akun === '1403') x.p25 = (x.p25 || 0) + l.d;
  });
  let h = U.kepalaLap('Rekapitulasi PPh Pemotongan/Pemungutan & Kredit Pajak', 'Tahun ' + st.perusahaan.tahun + ' s.d. ' + U.tglP(U.ui.sampai));
  h += '<div class="card p0 scroll"><table class="tbl"><thead><tr><th rowspan="2">Masa</th>' + akun.map(function (a) { return '<th colspan="2" class="c">' + a[1] + '</th>'; }).join('') + '<th colspan="2" class="c">Kredit pajak PPh badan</th></tr><tr>' + akun.map(function () { return '<th class="n">Dipotong</th><th class="n">Disetor</th>'; }).join('') + '<th class="n">PPh 23 dipotong pelanggan</th><th class="n">Angsuran PPh 25</th></tr></thead><tbody>';
  const T = {};
  M.forEach(function (x) {
    const isi = Object.keys(x).length > 1;
    if (!isi) return;
    h += '<tr><td>' + SK.BULAN[x.m - 1] + '</td>' + akun.map(function (a) { T[a[0] + 'p'] = (T[a[0] + 'p'] || 0) + (x[a[0] + 'p'] || 0); T[a[0] + 's'] = (T[a[0] + 's'] || 0) + (x[a[0] + 's'] || 0); return td(x[a[0] + 'p']) + td(x[a[0] + 's']); }).join('') + td(x.kr23) + td(x.p25) + '</tr>';
    T.kr23 = (T.kr23 || 0) + (x.kr23 || 0); T.p25 = (T.p25 || 0) + (x.p25 || 0);
  });
  const s = SK.saldoPer(H, st, U.ui.sampai);
  h += '</tbody><tfoot><tr><td>Jumlah</td>' + akun.map(function (a) { return td(T[a[0] + 'p']) + td(T[a[0] + 's']); }).join('') + td(T.kr23) + td(T.p25) + '</tr><tr><td>Saldo utang per ' + tgl(U.ui.sampai) + '</td>' + akun.map(function (a) { return '<td></td>' + td(-(s[a[0]] || 0)); }).join('') + td(s['1402']) + td(s['1403']) + '</tr></tfoot></table></div>';
  h += '<p class="mut">Kolom "Dipotong" termasuk saldo awal yang disetor pada Januari. PPh 21 dihitung manual pada transaksi gaji (baris negatif ke akun 2203); PPh 23 dipotong otomatis dari pelunasan utang/piutang.</p>';
  return h;
};

/* ================= ESTIMASI PPh BADAN ================= */
U.V.pphbadan = function () {
  const st = U.st;
  const r = SK.pphBadan(U.H, st, U.ui.sampai);
  const row = function (l, v, c) { return '<tr class="' + (c || '') + '"><td>' + l + '</td>' + td(v) + '</tr>'; };
  let h = U.kepalaLap('Estimasi PPh Badan Terutang', 'Tahun pajak ' + st.perusahaan.tahun + ' – data s.d. ' + U.tglP(U.ui.sampai));
  h += '<div class="grid g2"><div class="card p0"><table class="tbl lapk"><tbody>';
  h += row('Peredaran bruto (pendapatan usaha)', r.omzet) + row('Laba sebelum pajak penghasilan (komersial)', r.lbSebelumPajak, 'sub');
  h += '<tr class="hd"><td colspan="2">Koreksi fiskal positif (negatif)</td></tr>';
  r.koreksi.forEach(function (k) { h += row('<span class="ind">' + e(k.ket) + (k.otomatis ? ' <span class="mut">(otomatis)</span>' : '') + '</span>', k.jumlah); });
  h += row('Jumlah koreksi fiskal', r.totKor, 'sub') + row('Penghasilan kena pajak (dibulatkan ribuan)', r.pkp, 'sub');
  h += row('PKP memperoleh fasilitas 50% (tarif 11%)', r.fas) + row('PKP tarif penuh 22%', r.nonFas) + row('PPh badan terutang', r.pajak, 'tot');
  h += row('Kredit pajak PPh 23 dipotong pelanggan', -r.kr23) + row('Kredit pajak angsuran PPh 25', -r.kr25) + row(r.kurang >= 0 ? 'PPh Pasal 29 kurang bayar' : 'PPh lebih bayar', r.kurang, 'tot');
  h += '</tbody></table></div><div class="card"><h3>Dasar perhitungan</h3><p>' + e(r.metode) + '.</p><p class="mut">Pasal 31E UU PPh: wajib pajak badan dalam negeri dengan peredaran bruto sampai dengan Rp50 miliar mendapat pengurangan 50% tarif atas PKP dari bagian peredaran bruto sampai dengan Rp4,8 miliar. Bagian PKP yang memperoleh fasilitas = (Rp4,8 miliar ÷ peredaran bruto) × PKP.</p>' +
    '<h3 class="mt">Koreksi fiskal</h3><table class="tbl form">' + (st.fiskal.koreksi || []).map(function (k, i) {
      return '<tr><td><input type="text" data-kor="' + i + '" data-kf="ket" value="' + e(k.ket) + '"' + (k.otomatis ? ' readonly' : '') + '></td><td>' + (k.otomatis ? '<span class="mut">otomatis</span>' : '<input type="number" class="n" data-kor="' + i + '" data-kf="jumlah" value="' + (k.jumlah || 0) + '">') + '</td><td>' + (k.otomatis ? '' : '<button class="ico" data-act="korhapus" data-i="' + i + '">✕</button>') + '</td></tr>';
    }).join('') + '</table><div class="bar"><button class="btn" data-act="kortambah">+ Koreksi</button><button class="btn pri" data-act="postpph">Posting jurnal beban pajak (31 Des)</button></div>' +
    '<p class="mut kecil">Posting membuat Jurnal Umum tanggal 31 Desember: Dr Beban Pajak Kini, Cr PPh 23 & PPh 25 dibayar di muka, Cr Utang PPh Badan. Estimasi ini belum memperhitungkan seluruh ketentuan (mis. kompensasi kerugian, PPh final).</p></div></div>';
  return h;
};

/* ================= MASTER DATA ================= */
const SKEMA = {
  pelanggan: { judul: 'Pelanggan', list: 'pelanggan', f: [['kode', 'Kode'], ['nama', 'Nama', 'w2'], ['kota', 'Kota / alamat', 'w2'], ['npwp', 'NPWP / NIK'], ['termin', 'Termin (hari)', '', 'num'], ['badan', 'Pemotong PPh 23 (badan)', '', 'cek']] },
  pemasok: { judul: 'Pemasok', list: 'pemasok', f: [['kode', 'Kode'], ['nama', 'Nama', 'w2'], ['kota', 'Kota / alamat', 'w2'], ['npwp', 'NPWP'], ['termin', 'Termin (hari)', '', 'num']] },
  barang: { judul: 'Barang', list: 'barang', f: [['kode', 'Kode'], ['nama', 'Nama barang', 'w2'], ['satuan', 'Satuan'], ['beli', 'Harga beli standar', '', 'num'], ['jual', 'Harga jual', '', 'num'], ['min', 'Stok minimum', '', 'num'], ['target', 'Stok ideal', '', 'num'], ['qtyAwal', 'Qty saldo awal', '', 'num'], ['hppAwal', 'HPP saldo awal / unit', '', 'num']] },
  jasa: { judul: 'Jasa', list: 'jasa', f: [['kode', 'Kode'], ['nama', 'Nama jasa', 'w2'], ['satuan', 'Satuan'], ['harga', 'Tarif', '', 'num'], ['akun', 'Akun pendapatan', '', 'akunR']] },
  aset: { judul: 'Aset Tetap', list: 'aset', f: [['kode', 'Kode'], ['nama', 'Nama aset', 'w2'], ['kel', 'Kelompok', '', 'kel'], ['tgl', 'Tanggal perolehan', '', 'date'], ['harga', 'Harga perolehan', '', 'num'], ['umur', 'Umur manfaat (bulan)', '', 'num'], ['residu', 'Nilai residu', '', 'num'], ['akumAwal', 'Akumulasi awal tahun', '', 'num']] },
  coa: { judul: 'Akun', list: 'coa', key: 'kode', f: [['kode', 'Kode akun'], ['nama', 'Nama akun', 'w2'], ['tipe', 'Tipe', '', 'tipe'], ['lap', 'Pos laporan', '', 'lap'], ['saldo', 'Saldo awal (debit +, kredit −)', '', 'num']] }
};
const SUB_AKUN = { '1201': 'piutang (saldo awal per faktur pelanggan)', '2101': 'utang (saldo awal per faktur pemasok)', '1301': 'persediaan (qty & HPP awal per barang)', '1601': 'register aset tetap', '1602': 'register aset tetap', '1611': 'register aset tetap', '1612': 'register aset tetap' };

U.formMaster = function (t, kode) {
  const sk = SKEMA[t], st = U.st;
  const list = st[sk.list];
  const lama = kode ? list.find(function (x) { return x.kode === kode; }) : null;
  const o = lama ? JSON.parse(JSON.stringify(lama)) : {};
  if (t === 'coa' && lama) o.saldo = st.saldoAwal[kode] || 0;
  if (!lama) {
    if (t === 'aset') Object.assign(o, { kel: 'PRL', tgl: U.ui.sampai, umur: 48, residu: 0, akumAwal: 0 });
    if (t === 'jasa') o.akun = '4201';
    if (t === 'coa') Object.assign(o, { tipe: 'X', lap: 'bum', saldo: 0 });
    if (t === 'pelanggan' || t === 'pemasok') o.termin = 30;
  }
  U.formM = { t: t, lama: kode || null, o: o };
  let h = '<div class="fgrid">';
  sk.f.forEach(function (f) {
    const v = o[f[0]];
    let isi;
    if (f[3] === 'num') isi = '<input type="number" step="any" class="n" data-m="' + f[0] + '" data-num="1" value="' + (v == null ? '' : v) + '">';
    else if (f[3] === 'cek') isi = '<span class="cekbox"><input type="checkbox" data-m="' + f[0] + '"' + (v ? ' checked' : '') + '> Ya</span>';
    else if (f[3] === 'date') isi = '<input type="date" data-m="' + f[0] + '" value="' + e(v || '') + '">';
    else if (f[3] === 'kel') isi = '<select data-m="kel">' + Object.keys(SK.KELOMPOK).map(function (k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + SK.KELOMPOK[k].n + '</option>'; }).join('') + '</select>';
    else if (f[3] === 'akunR') isi = '<select data-m="akun">' + U.akunOpsi(v, function (a) { return a.tipe === 'R'; }) + '</select>';
    else if (f[3] === 'tipe') isi = '<select data-m="tipe">' + [['A', 'Aset'], ['L', 'Liabilitas'], ['E', 'Ekuitas'], ['R', 'Pendapatan'], ['X', 'Beban']].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === v ? ' selected' : '') + '>' + x[1] + '</option>'; }).join('') + '</select>';
    else if (f[3] === 'lap') isi = '<select data-m="lap">' + Object.keys(SK.LAP).map(function (k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + SK.LAP[k].n + '</option>'; }).join('') + '</select>';
    else isi = '<input type="text" data-m="' + f[0] + '" value="' + e(v == null ? '' : v) + '"' + (f[0] === 'kode' && lama ? ' readonly' : '') + '>';
    if (t === 'coa' && f[0] === 'saldo' && SUB_AKUN[kode]) isi = '<input type="text" readonly value="' + fmt(o.saldo) + '"><small class="mut">dari ' + SUB_AKUN[kode] + '</small>';
    h += '<label class="fld ' + (f[2] || '') + '"><span>' + f[1] + '</span>' + isi + '</label>';
  });
  h += '</div>';
  if (t === 'coa') h += '<p class="mut kecil">Kas & bank: tandai sebagai akun kas melalui kode yang ada. Setelah mengubah saldo awal, gunakan tombol "Seimbangkan ke Saldo Laba" pada halaman Bagan Akun bila perlu.</p>';
  const foot = (lama ? '<button class="btn merah" data-act="mhapus">Hapus</button>' : '') + '<button class="btn" data-act="tutup">Batal</button><button class="btn pri" data-act="msimpan">Simpan</button>';
  U.modal((lama ? 'Ubah ' : 'Tambah ') + sk.judul, h, foot);
};
U.simpanMaster = function () {
  const M = U.formM, sk = SKEMA[M.t], st = U.st, o = M.o;
  document.querySelectorAll('#modal [data-m]').forEach(function (el) { o[el.dataset.m] = el.type === 'checkbox' ? el.checked : el.dataset.num ? (el.value === '' ? 0 : +el.value) : el.value.trim(); });
  if (!o.kode || !o.nama) { U.toast('Kode dan nama wajib diisi.', 'err'); return; }
  const list = st[sk.list];
  if (!M.lama && list.some(function (x) { return x.kode === o.kode; })) { U.toast('Kode ' + o.kode + ' sudah ada.', 'err'); return; }
  if (M.t === 'aset' && (!o.umur || o.umur <= 0 || !o.harga)) { U.toast('Harga perolehan dan umur manfaat wajib diisi.', 'err'); return; }
  if (M.t === 'coa') {
    const saldo = o.saldo; delete o.saldo;
    if (!SUB_AKUN[o.kode]) { if (saldo) st.saldoAwal[o.kode] = saldo; else delete st.saldoAwal[o.kode]; }
    if (M.lama) { const a = list.find(function (x) { return x.kode === M.lama; }); a.nama = o.nama; a.tipe = o.tipe; a.lap = o.lap; }
    else list.push({ kode: o.kode, nama: o.nama, tipe: o.tipe, lap: o.lap });
    list.sort(function (a, b) { return a.kode < b.kode ? -1 : 1; });
  } else {
    if (M.lama) { const i = list.findIndex(function (x) { return x.kode === M.lama; }); list[i] = Object.assign(list[i], o); }
    else list.push(o);
    if (M.t === 'barang' || M.t === 'aset') SK.susunSaldoAwalUlang(st);
  }
  U.simpan(); U.tutup(); U.render(); U.toast(sk.judul + ' ' + o.kode + ' tersimpan.', 'ok');
};
U.hapusMaster = function () {
  const M = U.formM, st = U.st, sk = SKEMA[M.t], k = M.lama;
  let dipakai = false;
  if (M.t === 'pelanggan' || M.t === 'pemasok') dipakai = st.dokumen.some(function (d) { return d.mitra === k; }) || ((st[sk.list].find(function (x) { return x.kode === k; }) || {}).saldoAwal || []).length;
  if (M.t === 'barang' || M.t === 'jasa') dipakai = st.dokumen.some(function (d) { return (d.items || []).some(function (it) { return it.kode === k; }); });
  if (M.t === 'coa') dipakai = U.H.J.some(function (l) { return l.akun === k; }) || !!st.saldoAwal[k] || st.jasa.some(function (j) { return j.akun === k; });
  if (dipakai) { U.toast('Tidak dapat dihapus karena sudah dipakai dalam transaksi / saldo awal.', 'err'); return; }
  if (!window.confirm('Hapus ' + sk.judul + ' ' + k + '?')) return;
  st[sk.list] = st[sk.list].filter(function (x) { return x.kode !== k; });
  if (M.t === 'aset') SK.susunSaldoAwalUlang(st);
  U.simpan(); U.tutup(); U.render(); U.toast(sk.judul + ' ' + k + ' dihapus.', 'ok');
};
/* saldo awal turunan dari buku pembantu, sisanya dipertahankan; saldo laba menyeimbangkan */
SK.susunSaldoAwalUlang = function (st) {
  const tetap = {};
  Object.keys(st.saldoAwal).forEach(function (k) { if (!SUB_AKUN[k] && k !== '3201') tetap[k] = st.saldoAwal[k]; });
  SK.susunSaldoAwal(st, tetap);
};

function tabelMaster(t, kolom, barisFn, tombol) {
  const sk = SKEMA[t], list = U.st[sk.list];
  const q = (U.ui.p['q' + t] || '').toLowerCase();
  let h = '<div class="bar"><input type="search" placeholder="Cari…" data-p="q' + t + '" value="' + e(U.ui.p['q' + t] || '') + '"><button class="btn pri" data-act="master" data-t="' + t + '">+ ' + (tombol || sk.judul) + '</button></div>';
  h += '<div class="card p0"><table class="tbl"><thead><tr>' + kolom.map(function (k) { return '<th' + (k[1] ? ' class="n"' : '') + '>' + k[0] + '</th>'; }).join('') + '<th class="no-csv"></th></tr></thead><tbody>';
  list.filter(function (x) { return !q || (x.kode + ' ' + x.nama).toLowerCase().indexOf(q) >= 0; }).forEach(function (x) {
    h += '<tr>' + barisFn(x) + '<td class="aksi no-csv"><button class="mini" data-act="master" data-t="' + t + '" data-k="' + e(x.kode) + '">Ubah</button></td></tr>';
  });
  return h + '</tbody></table></div>';
}
U.V.pelanggan = function () {
  const sal = {}; SK.posisiFaktur(U.H.ar, U.ui.sampai).forEach(function (f) { sal[f.mitra] = (sal[f.mitra] || 0) + f.sisa; });
  return tabelMaster('pelanggan', [['Kode'], ['Nama'], ['Kota'], ['NPWP'], ['Termin', 1], ['PPh 23'], ['Saldo piutang', 1]], function (x) {
    return '<td>' + e(x.kode) + '</td><td>' + e(x.nama) + '</td><td>' + e(x.kota || '') + '</td><td>' + e(x.npwp || '-') + '</td><td class="n">' + (x.termin || 0) + ' hr</td><td>' + (x.badan ? 'Ya' : '-') + '</td>' + td(sal[x.kode]);
  });
};
U.V.pemasok = function () {
  const sal = {}; SK.posisiFaktur(U.H.ap, U.ui.sampai).forEach(function (f) { sal[f.mitra] = (sal[f.mitra] || 0) + f.sisa; });
  return tabelMaster('pemasok', [['Kode'], ['Nama'], ['Kota'], ['NPWP'], ['Termin', 1], ['Saldo utang', 1]], function (x) {
    return '<td>' + e(x.kode) + '</td><td>' + e(x.nama) + '</td><td>' + e(x.kota || '') + '</td><td>' + e(x.npwp || '-') + '</td><td class="n">' + (x.termin || 0) + ' hr</td>' + td(sal[x.kode]);
  });
};
U.V.barang = function () {
  return '<h3 class="judul-sub">Barang dagang</h3>' + tabelMaster('barang', [['Kode'], ['Nama'], ['Satuan'], ['Harga beli', 1], ['Harga jual', 1], ['Margin', 1], ['Stok kini', 1], ['Min', 1]], function (x) {
    return '<td>' + e(x.kode) + '</td><td>' + e(x.nama) + '</td><td>' + e(x.satuan) + '</td>' + td(x.beli) + td(x.jual) + '<td class="n">' + U.pct(x.jual - x.beli, x.jual) + '</td><td class="n">' + (U.H.stok[x.kode] ? U.H.stok[x.kode].qty : 0) + '</td><td class="n">' + (x.min || 0) + '</td>';
  }) + '<h3 class="judul-sub">Jasa</h3>' + tabelMaster('jasa', [['Kode'], ['Nama'], ['Satuan'], ['Tarif', 1], ['Akun pendapatan']], function (x) {
    return '<td>' + e(x.kode) + '</td><td>' + e(x.nama) + '</td><td>' + e(x.satuan) + '</td>' + td(x.harga) + '<td>' + e(x.akun + ' ' + U.akunNama(x.akun)) + '</td>';
  });
};
U.V.coa = function () {
  const st = U.st;
  let D = 0, K = 0;
  Object.keys(st.saldoAwal).forEach(function (k) { const v = st.saldoAwal[k]; if (v > 0) D += v; else K -= v; });
  const tipeN = { A: 'Aset', L: 'Liabilitas', E: 'Ekuitas', R: 'Pendapatan', X: 'Beban' };
  let h = '<div class="bar"><b>Saldo awal per 31 Desember ' + (st.perusahaan.tahun - 1) + ':</b> Debit ' + fmt(D) + ' · Kredit ' + fmt(K) + (D === K ? ' <b class="ok">✓ seimbang</b>' : ' <b class="bad">selisih ' + fmt(D - K) + '</b> <button class="btn" data-act="seimbangkan">Seimbangkan ke Saldo Laba</button>') + '</div>';
  return h + tabelMaster('coa', [['Kode'], ['Nama akun'], ['Tipe'], ['Pos laporan'], ['Kategori arus kas'], ['Saldo awal debit', 1], ['Saldo awal kredit', 1]], function (x) {
    const v = st.saldoAwal[x.kode] || 0;
    const ak = x.kas ? 'kas & setara kas' : (SK.AK[x.ak || (SK.LAP[x.lap] || {}).ak] || ['', '-'])[1];
    return '<td><a href="#/bb/' + x.kode + '">' + x.kode + '</a></td><td>' + e(x.nama) + '</td><td>' + tipeN[x.tipe] + '</td><td>' + e((SK.LAP[x.lap] || {}).n || x.lap) + '</td><td class="kecil">' + e(ak) + '</td>' + td(v > 0 ? v : 0) + td(v < 0 ? -v : 0);
  }, 'Akun');
};
U.V.perusahaan = function () {
  const P = U.st.perusahaan;
  const f = [['nama', 'Nama perusahaan', 'w2'], ['bidang', 'Bidang usaha', 'w2'], ['alamat', 'Alamat', 'w4'], ['kota', 'Kota'], ['npwp', 'NPWP'], ['telp', 'Telepon'], ['email', 'Email'], ['bankInfo', 'Rekening untuk faktur', 'w4'], ['ttd', 'Penandatangan faktur', 'w2']];
  let h = '<div class="card"><div class="fgrid">' + f.map(function (x) { return '<label class="fld ' + (x[2] || '') + '"><span>' + x[1] + '</span><input type="text" data-co="' + x[0] + '" value="' + e(P[x[0]] || '') + '"></label>'; }).join('') +
    '<label class="fld"><span>Tahun buku</span><input type="text" readonly value="' + P.tahun + '"></label><label class="fld w2"><span>Status PPN</span><span class="cekbox"><input type="checkbox" data-co="pkp"' + (P.pkp ? ' checked' : '') + '> Pengusaha Kena Pajak (default PPN pada penjualan)</span></label></div>' +
    '<div class="bar"><button class="btn pri" data-act="simpanco">Simpan profil</button></div></div>';
  h += '<div class="card"><h3>Tentang SAK-HE</h3><p><b>SAK-HE — ' + e(SK.TAGLINE) + '</b> adalah sistem akuntansi berbasis web untuk perusahaan dagang dan jasa: penjualan & pembelian dengan PPN, persediaan rata-rata bergerak, piutang & utang dengan umur, kas & bank, aset tetap dengan penyusutan otomatis, laporan keuangan format PSAK 118, serta rekap PPN, PPh potong/pungut dan estimasi PPh badan Pasal 31E.</p><p class="mut">Versi demo: data disimpan di penyimpanan lokal browser (localStorage) perangkat Anda dan tidak dikirim ke server.</p></div>';
  return h;
};

/* ================= DATA & PANDUAN ================= */
U.V.data = function () {
  const n = U.st.dokumen.length, kb = Math.round(JSON.stringify(U.st).length / 1024);
  return '<div class="grid g2"><div class="card"><h3>Cadangan data</h3><p>' + n + ' dokumen transaksi · ±' + kb + ' KB tersimpan di browser ini.</p><div class="bar"><button class="btn pri" data-act="ekspor">Unduh cadangan (.json)</button><label class="btn">Pulihkan dari file<input type="file" accept=".json,application/json" id="fImpor" hidden></label></div><p class="mut kecil">File cadangan dapat dibuka kembali di browser/perangkat lain.</p></div>' +
    '<div class="card"><h3>Atur ulang</h3><div class="bar kolom"><button class="btn" data-act="reset">Muat ulang data contoh (Jan–Des 2026)</button><button class="btn" data-act="kosongkan">Kosongkan transaksi, pertahankan master & saldo awal</button></div><p class="mut kecil">Gunakan "Kosongkan transaksi" untuk mencoba mencatat transaksi sendiri dari awal tahun.</p></div></div>';
};
U.V.panduan = function () {
  return '<div class="card prose"><h3>Alur kerja SAK-HE</h3><ol>' +
    '<li><b>Pengaturan</b> — isi profil perusahaan, bagan akun & saldo awal, pelanggan, pemasok, barang dan jasa. Saldo awal piutang/utang dicatat per faktur, persediaan per barang (qty & HPP), aset tetap melalui register.</li>' +
    '<li><b>Penjualan</b> — buat faktur barang dan/atau jasa. Sistem menjurnal piutang/kas, pendapatan, PPN keluaran, sekaligus HPP dan pengurangan persediaan (rata-rata tertimbang bergerak).</li>' +
    '<li><b>Pembelian</b> — catat pembelian persediaan, biaya, atau aset tetap beserta PPN masukan.</li>' +
    '<li><b>Penerimaan piutang / Pembayaran utang</b> — pilih faktur yang dilunasi; PPh 23 yang dipotong dicatat otomatis sebagai kredit pajak atau utang pajak.</li>' +
    '<li><b>Kas & Bank</b> — transaksi kas lain (gaji, sewa, listrik, setoran pajak, pemindahbukuan). Gunakan angka negatif untuk potongan.</li>' +
    '<li><b>Jurnal Umum</b> — penyesuaian non-kas (amortisasi, akrual, kompensasi PPN, koreksi). Penyusutan aset tetap dibuat otomatis.</li>' +
    '<li><b>Laporan</b> — atur periode di bagian atas, lalu buka Posisi Keuangan, Laba Rugi (format PSAK 118, bisa per bulan), Perubahan Ekuitas dan Arus Kas metode langsung. Semua laporan dapat dicetak/disimpan PDF dan diunduh ke Excel.</li></ol>' +
    '<h3>Kontrol otomatis</h3><ul><li>Setiap dokumen dijurnal seimbang; neraca saldo & posisi keuangan menampilkan status seimbang.</li><li>Buku pembantu piutang, utang, persediaan dan aset tetap direkonsiliasi ke buku besar.</li><li>Arus kas direkonsiliasi ke saldo kas & bank.</li><li>Faktur yang sudah dilunasi tidak dapat dihapus; nomor bukti tidak boleh ganda.</li></ul>' +
    '<h3>Ketentuan perpajakan yang dipakai</h3><ul><li>PPN 12% × DPP nilai lain 11/12 untuk barang/jasa non-mewah (PMK 131/2024).</li><li>PPh 23 2% atas jasa, PPh 4(2) 10% atas sewa bangunan, PPh 21 dihitung manual pada transaksi gaji.</li><li>Estimasi PPh badan dengan fasilitas Pasal 31E untuk peredaran bruto s.d. Rp50 miliar.</li></ul>' +
    '<p class="mut">Data demo adalah perusahaan fiktif; kemiripan nama dengan entitas nyata tidak disengaja.</p></div>';
};

/* ================= EVENT ================= */
let tunda = null;
function fokusUlang(key, pos) {
  const el = document.querySelector('[data-p="' + key + '"]');
  if (el) { el.focus(); try { el.setSelectionRange(pos, pos); } catch (err) { /* abaikan */ } }
}
document.addEventListener('click', function (ev) {
  const t = ev.target.closest('[data-act]');
  if (!t) { if (ev.target.id === 'modal') U.tutup(); return; }
  const act = t.dataset.act;
  if (t.tagName === 'A' || t.tagName === 'BUTTON') ev.preventDefault();
  const id = t.dataset.id;
  switch (act) {
    case 'menu': document.body.classList.toggle('nav-buka'); break;
    case 'tutup': U.tutup(); break;
    case 'lihat': U.lihat(id); break;
    case 'ubah': U.tutup(); U.ubah(id); break;
    case 'hapus': U.hapusDok(id); break;
    case 'cetakdok': U.cetakDok(id); break;
    case 'baru': U.baru(t.dataset.j, t.dataset.arah); break;
    case 'simpandok': U.simpanDok(); break;
    case 'tambahbaris': case 'hapusbaris': case 'lunasi': case 'hitungpph': U.formAksi(act, t); break;
    case 'cetak': U.cetakHTML('<div class="lap-print">' + document.getElementById('main').innerHTML + '</div>'); break;
    case 'csv': U.csv(); break;
    case 'lebih': U.ui.p[t.dataset.k] = +t.dataset.n; U.render(); break;
    case 'kartu': U.kartu(t.dataset.j, t.dataset.k); break;
    case 'kartustok': U.kartuStok(t.dataset.k); break;
    case 'ppnmasa': U.ppnMasa(+t.dataset.m); break;
    case 'master': U.formMaster(t.dataset.t, t.dataset.k); break;
    case 'msimpan': U.simpanMaster(); break;
    case 'mhapus': U.hapusMaster(); break;
    case 'seimbangkan': SK.susunSaldoAwalUlang(U.st); U.simpan(); U.render(); U.toast('Saldo laba awal disesuaikan sebagai penyeimbang.', 'ok'); break;
    case 'simpanco': {
      document.querySelectorAll('[data-co]').forEach(function (el) { U.st.perusahaan[el.dataset.co] = el.type === 'checkbox' ? el.checked : el.value.trim(); });
      U.simpan(); U.render(); U.toast('Profil perusahaan tersimpan.', 'ok'); break;
    }
    case 'kortambah': U.st.fiskal.koreksi.push({ ket: 'Koreksi fiskal', jumlah: 0 }); U.simpan(); U.render(); break;
    case 'korhapus': U.st.fiskal.koreksi.splice(+t.dataset.i, 1); U.simpan(); U.render(); break;
    case 'postpph': {
      const st = U.st, th = st.perusahaan.tahun, r = SK.pphBadan(U.H, st, th + '-12-31');
      if (st.dokumen.some(function (d) { return d.pphBadan; })) { U.toast('Jurnal beban pajak sudah pernah diposting. Hapus dulu dari Jurnal Umum bila ingin menghitung ulang.', 'err'); break; }
      if (!r.pajak) { U.toast('PPh badan terutang nol; tidak ada yang diposting.'); break; }
      if (!window.confirm('Posting beban pajak kini Rp' + fmt(r.pajak) + ' per 31 Desember ' + th + '?')) break;
      const tglJ = th + '-12-31';
      const kr23 = Math.min(r.kr23, r.pajak), kr25 = Math.min(r.kr25, r.pajak - kr23);
      const br = [{ akun: '8101', ket: 'Beban pajak kini tahun ' + th, d: r.pajak, k: 0 }];
      if (kr23) br.push({ akun: '1402', ket: 'Kredit PPh 23', d: 0, k: kr23 });
      if (kr25) br.push({ akun: '1403', ket: 'Kredit PPh 25', d: 0, k: kr25 });
      if (r.pajak - kr23 - kr25) br.push({ akun: '2206', ket: 'PPh Pasal 29 kurang bayar', d: 0, k: r.pajak - kr23 - kr25 });
      st.dokumen.push({ id: 'd' + (st.nextId++).toString(36), jenis: 'JU', no: SK.nomorBaru(st, 'JU', tglJ), tgl: tglJ, ket: 'Beban pajak penghasilan badan tahun ' + th, baris: br, pphBadan: true });
      U.simpan(); U.render(); U.toast('Jurnal beban pajak diposting per 31 Desember. Ubah periode s.d. 31/12 untuk melihatnya di laporan.', 'ok');
      break;
    }
    case 'ekspor': U.unduh('SAK-HE-cadangan-' + new Date().toISOString().slice(0, 10) + '.json', JSON.stringify(U.st), 'application/json'); break;
    case 'reset':
      if (window.confirm('Muat ulang data contoh? Semua perubahan Anda di browser ini akan diganti.')) { U.st = SK.seed(); U.simpan(); U.render(); U.toast('Data contoh dimuat ulang.', 'ok'); }
      break;
    case 'kosongkan':
      if (window.confirm('Hapus semua transaksi? Master data dan saldo awal tetap ada.')) {
        U.st.dokumen = []; U.st.aset = U.st.aset.filter(function (a) { return a.tgl < U.st.perusahaan.tahun + '-01-01'; });
        U.simpan(); U.render(); U.toast('Transaksi dikosongkan.', 'ok');
      }
      break;
  }
});
document.addEventListener('input', function (ev) {
  const el = ev.target;
  if (el.dataset.f) { U.formUbahField(el, false); return; }
  if (el.dataset.kor) {
    const k = U.st.fiskal.koreksi[+el.dataset.kor];
    k[el.dataset.kf] = el.dataset.kf === 'jumlah' ? (+el.value || 0) : el.value;
    U.simpan(true);
    clearTimeout(tunda); tunda = setTimeout(function () { const pos = el.selectionStart; const sel = '[data-kor="' + el.dataset.kor + '"][data-kf="' + el.dataset.kf + '"]'; U.render(); const n = document.querySelector(sel); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (err) { /* number */ } } }, 600);
    return;
  }
  if (el.dataset.p && el.type === 'search') {
    U.ui.p[el.dataset.p] = el.value;
    const key = el.dataset.p, pos = el.selectionStart;
    clearTimeout(tunda); tunda = setTimeout(function () { U.render(); fokusUlang(key, pos); }, 250);
  }
});
document.addEventListener('change', function (ev) {
  const el = ev.target;
  if (el.dataset.f) { U.formUbahField(el, true); return; }
  if (el.dataset.p && el.type !== 'search') { U.ui.p[el.dataset.p] = el.type === 'checkbox' ? el.checked : el.value; U.render(); return; }
  if (el.dataset.act === 'pilihbb') { U.go('bb/' + el.value); return; }
  if (el.id === 'pDari' || el.id === 'pSampai') {
    const d = document.getElementById('pDari').value, s = document.getElementById('pSampai').value;
    const th = String(U.st.perusahaan.tahun);
    if (!d || !s || d > s || d.slice(0, 4) !== th || s.slice(0, 4) !== th) {
      U.toast('Periode harus dalam tahun buku ' + th + ' dan tanggal awal ≤ tanggal akhir.', 'err');
      document.getElementById('pDari').value = U.ui.dari; document.getElementById('pSampai').value = U.ui.sampai; return;
    }
    U.ui.dari = d; U.ui.sampai = s; U.render(); return;
  }
  if (el.id === 'fImpor' && el.files[0]) {
    const rd = new FileReader();
    rd.onload = function () {
      try {
        const o = JSON.parse(rd.result);
        if (!o || o.versi !== SK.VERSI || !Array.isArray(o.dokumen) || !Array.isArray(o.coa)) throw new Error('format tidak dikenali');
        U.st = o; U.simpan(); U.render(); U.toast('Data dipulihkan dari cadangan.', 'ok');
      } catch (err) { U.toast('Gagal memulihkan: ' + err.message, 'err'); }
    };
    rd.readAsText(el.files[0]);
  }
});
document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape' && !document.getElementById('modal').hidden) U.tutup(); });
window.addEventListener('hashchange', function () { U.tutup(); const lama = U.ui.view; U.render.baca(); if (lama !== U.ui.view) U.ui.p.jlim = 0; U.render(); window.scrollTo(0, 0); });

U.render.baca = function () {
  const h = (location.hash || '#/beranda').slice(2).split('/');
  U.ui.view = U.V[h[0]] ? h[0] : 'beranda';
  U.ui.arg = decodeURIComponent(h.slice(1).join('/') || '');
};

/* ================= MULAI ================= */
function mulai() {
  U.muat();
  const th = U.st.perusahaan.tahun;
  const kini = SK.tglStr(new Date());
  U.ui.dari = th + '-01-01';
  U.ui.sampai = kini.slice(0, 4) === String(th) ? kini : th + '-12-31';
  U.render.baca();
  U.render();
  const spl = document.getElementById('splash');
  if (spl) spl.remove();
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai); else mulai();
})();
