/* SAK-HE — transaksi: daftar dokumen, formulir, cetak bukti */
(function () {
'use strict';
const SK = window.SK, U = SK.U, R = Math.round;
const e = U.e, fmt = U.fmt, tgl = U.tgl, td = U.td;

const salin = function (o) { return JSON.parse(JSON.stringify(o)); };
U.dok = function (id) { return U.st.dokumen.find(function (d) { return d.id === id; }); };
U.dokSemua = function (id) { return U.H.docs.find(function (d) { return d.id === id; }); };
const mitraL = function (jenis) { return jenis === 'JUAL' || jenis === 'TERIMA' ? 'p' : 's'; };
const namaKas = function (k) { return k === 'kredit' ? 'Kredit' : U.akunNama(k); };

/* ================= DAFTAR DOKUMEN ================= */
function statusFaktur(jenis) {
  const list = jenis === 'JUAL' ? U.H.ar : U.H.ap;
  const m = {};
  SK.posisiFaktur(list, U.ui.sampai).forEach(function (f) { m[f.no] = f; });
  return m;
}
function daftar(jenis) {
  const st = U.st, H = U.H, p = U.ui.p;
  const q = (p['q' + jenis] || '').toLowerCase();
  const L = st.dokumen.filter(function (d) {
    if (d.jenis !== jenis || d.tgl < U.ui.dari || d.tgl > U.ui.sampai) return false;
    if (!q) return true;
    const nm = d.mitra ? SK.mitraNama(st, mitraL(jenis), d.mitra) : '';
    return (d.no + ' ' + nm + ' ' + (d.ket || '') + ' ' + (d.noFaktur || '') + ' ' + (d.mitra || '')).toLowerCase().indexOf(q) >= 0;
  }).sort(function (a, b) { return a.tgl < b.tgl ? 1 : a.tgl > b.tgl ? -1 : (a.no < b.no ? 1 : -1); });
  let h = '<div class="bar"><input type="search" placeholder="Cari nomor, mitra, keterangan…" data-p="q' + jenis + '" value="' + e(p['q' + jenis] || '') + '">';
  if (jenis === 'KAS') h += '<button class="btn pri" data-act="baru" data-j="KAS" data-arah="M">+ Kas masuk</button><button class="btn pri" data-act="baru" data-j="KAS" data-arah="K">+ Kas keluar</button>';
  else h += '<button class="btn pri" data-act="baru" data-j="' + jenis + '">+ ' + SK.JENIS[jenis].n + ' baru</button>';
  h += '<span class="mut">' + L.length + ' dokumen dalam periode</span></div>';
  const aksi = function (d) {
    return '<td class="aksi no-csv"><button class="mini" data-act="lihat" data-id="' + d.id + '">Lihat</button><button class="mini" data-act="ubah" data-id="' + d.id + '">Ubah</button><button class="mini" data-act="cetakdok" data-id="' + d.id + '">Cetak</button><button class="mini merah" data-act="hapus" data-id="' + d.id + '">Hapus</button></td>';
  };
  const batas = p['lim' + jenis] || 200;
  let rows = '', head = '', foot = '';
  if (jenis === 'JUAL' || jenis === 'BELI') {
    const sf = statusFaktur(jenis);
    let T = [0, 0, 0, 0];
    head = '<th>Tanggal</th><th>No. bukti</th>' + (jenis === 'BELI' ? '<th>No. faktur pemasok</th>' : '') + '<th>' + (jenis === 'JUAL' ? 'Pelanggan' : 'Pemasok') + '</th><th>Bayar</th><th class="n">DPP</th><th class="n">PPN</th><th class="n">Total</th><th class="n">Sisa</th><th>Status</th><th class="no-csv"></th>';
    L.forEach(function (d, i) {
      const t = H.info[d.id].tot, f = sf[d.no];
      const sisa = f ? f.sisa : 0;
      let stt = '<span class="tag hijau">Tunai</span>';
      if (f) stt = sisa === 0 ? '<span class="tag hijau">Lunas</span>' : (f.lewat > 0 ? '<span class="tag merah">Lewat ' + f.lewat + ' hr</span>' : (f.dibayar ? '<span class="tag kuning">Sebagian</span>' : '<span class="tag">Belum lunas</span>'));
      T[0] += t.dpp; T[1] += t.ppn; T[2] += t.total; T[3] += sisa;
      if (i >= batas) return;
      rows += '<tr><td>' + tgl(d.tgl) + '</td><td>' + e(d.no) + '</td>' + (jenis === 'BELI' ? '<td>' + e(d.noFaktur || '') + '</td>' : '') + '<td>' + e(SK.mitraNama(st, mitraL(jenis), d.mitra)) + '</td><td>' + e(d.bayar === 'kredit' ? 'Kredit ' + tgl(d.jt) : namaKas(d.bayar)) + '</td>' + td(t.dpp) + td(t.ppn) + td(t.total) + td(sisa) + '<td>' + stt + '</td>' + aksi(d) + '</tr>';
    });
    foot = '<td colspan="' + (jenis === 'BELI' ? 5 : 4) + '">Jumlah</td>' + td(T[0]) + td(T[1]) + td(T[2]) + td(T[3]) + '<td colspan="2"></td>';
  } else if (jenis === 'TERIMA' || jenis === 'BAYAR') {
    let T = [0, 0, 0];
    head = '<th>Tanggal</th><th>No. bukti</th><th>' + (jenis === 'TERIMA' ? 'Pelanggan' : 'Pemasok') + '</th><th>Kas/bank</th><th>Faktur</th><th class="n">Pelunasan</th><th class="n">PPh 23</th><th class="n">' + (jenis === 'TERIMA' ? 'Diterima' : 'Dibayar') + '</th><th class="no-csv"></th>';
    L.forEach(function (d, i) {
      const t = H.info[d.id].tot; T[0] += t.total; T[1] += t.pph; T[2] += t.neto;
      if (i >= batas) return;
      rows += '<tr><td>' + tgl(d.tgl) + '</td><td>' + e(d.no) + '</td><td>' + e(SK.mitraNama(st, mitraL(jenis), d.mitra)) + '</td><td>' + e(U.akunNama(d.akunKas)) + '</td><td class="kecil">' + e(d.alok.map(function (a) { return a.ref; }).join(', ')) + '</td>' + td(t.total) + td(t.pph) + td(t.neto) + aksi(d) + '</tr>';
    });
    foot = '<td colspan="5">Jumlah</td>' + td(T[0]) + td(T[1]) + td(T[2]) + '<td></td>';
  } else if (jenis === 'KAS') {
    let M = 0, K = 0;
    head = '<th>Tanggal</th><th>No. bukti</th><th>Kas/bank</th><th>Keterangan</th><th>Akun lawan</th><th class="n">Masuk</th><th class="n">Keluar</th><th class="no-csv"></th>';
    L.forEach(function (d, i) {
      const t = H.info[d.id].tot.total;
      if (d.arah === 'M') M += t; else K += t;
      if (i >= batas) return;
      rows += '<tr><td>' + tgl(d.tgl) + '</td><td>' + e(d.no) + '</td><td>' + e(U.akunNama(d.akunKas)) + '</td><td>' + e(d.ket) + (d.mitra ? ' <span class="mut">· ' + e(d.mitra) + '</span>' : '') + '</td><td class="kecil">' + e(d.baris.map(function (b) { return U.akunNama(b.akun); }).join(', ')) + '</td>' + td(d.arah === 'M' ? t : 0) + td(d.arah === 'K' ? t : 0) + aksi(d) + '</tr>';
    });
    foot = '<td colspan="5">Jumlah</td>' + td(M) + td(K) + '<td></td>';
  } else {
    let T = 0;
    head = '<th>Tanggal</th><th>No. bukti</th><th>Keterangan</th><th>Akun</th><th class="n">Jumlah</th><th class="no-csv"></th>';
    L.forEach(function (d, i) {
      const t = H.info[d.id].tot.d; T += t;
      if (i >= batas) return;
      rows += '<tr><td>' + tgl(d.tgl) + '</td><td>' + e(d.no) + '</td><td>' + e(d.ket) + '</td><td class="kecil">' + e(d.baris.map(function (b) { return b.akun; }).join(', ')) + '</td>' + td(t) + aksi(d) + '</tr>';
    });
    foot = '<td colspan="4">Jumlah</td>' + td(T) + '<td></td>';
  }
  h += '<div class="card p0"><table class="tbl"><thead><tr>' + head + '</tr></thead><tbody>' + (rows || '<tr><td colspan="11" class="kosong">Belum ada dokumen pada periode ini.</td></tr>') + '</tbody><tfoot><tr>' + foot + '</tr></tfoot></table></div>';
  if (L.length > batas) h += '<p class="tengah"><button class="btn" data-act="lebih" data-k="lim' + jenis + '" data-n="' + (batas + 300) + '">Tampilkan ' + (L.length - batas) + ' dokumen lainnya</button></p>';
  if (jenis === 'JU') h += '<p class="mut">Jurnal penyusutan aset tetap dibuat otomatis setiap akhir bulan dari register aset (lihat <a href="#/aset">Aset Tetap</a>).</p>';
  return h;
}
['JUAL', 'BELI', 'TERIMA', 'BAYAR', 'KAS', 'JU'].forEach(function (j) { U.V[j] = function () { return daftar(j); }; });

/* ================= LIHAT DOKUMEN ================= */
U.lihat = function (id) {
  const d = U.dokSemua(id);
  if (!d) return;
  const st = U.st, info = U.H.info[id];
  let h = '<div class="info-grid"><div><span>No. bukti</span><b>' + e(d.no) + '</b></div><div><span>Tanggal</span><b>' + U.tglP(d.tgl) + '</b></div>';
  if (d.mitra) h += '<div><span>' + (mitraL(d.jenis) === 'p' ? 'Pelanggan' : 'Pemasok') + '</span><b>' + e(d.jenis === 'KAS' ? d.mitra : SK.mitraNama(st, mitraL(d.jenis), d.mitra)) + '</b></div>';
  if (d.jt && d.bayar === 'kredit') h += '<div><span>Jatuh tempo</span><b>' + U.tglP(d.jt) + '</b></div>';
  if (d.noFaktur) h += '<div><span>No. faktur pemasok</span><b>' + e(d.noFaktur) + '</b></div>';
  h += '<div class="w2"><span>Keterangan</span><b>' + e(d.ket || '-') + '</b></div></div>';
  if (d.jenis === 'JUAL' || d.jenis === 'BELI') {
    h += '<table class="tbl"><thead><tr><th>Uraian</th><th class="n">Qty</th><th class="n">Harga</th><th class="n">Disk</th><th class="n">Jumlah</th></tr></thead><tbody>';
    d.items.forEach(function (it) {
      if (it.t === 'A') { h += '<tr><td>' + e(it.akun + ' ' + U.akunNama(it.akun) + (it.ket ? ' – ' + it.ket : '')) + '</td><td></td><td></td><td></td>' + td(it.jumlah) + '</tr>'; return; }
      const m = (it.t === 'J' ? st.jasa : st.barang).find(function (x) { return x.kode === it.kode; }) || { nama: it.kode, satuan: '' };
      h += '<tr><td>' + e(m.nama) + '</td><td class="n">' + U.fmtQ(it.qty) + ' ' + e(m.satuan) + '</td>' + td(it.harga) + '<td class="n">' + (it.disk ? it.disk + '%' : '') + '</td>' + td(SK.netBaris(it)) + '</tr>';
    });
    const t = info.tot;
    h += '</tbody><tfoot><tr><td colspan="4">DPP</td>' + td(t.dpp) + '</tr><tr><td colspan="4">PPN 12% × DPP nilai lain ' + fmt(t.dppnl) + '</td>' + td(t.ppn) + '</tr><tr><td colspan="4">Total</td>' + td(t.total) + '</tr>' +
      (d.jenis === 'JUAL' && info.hpp ? '<tr class="mut"><td colspan="4">Harga pokok penjualan (rata-rata bergerak)</td>' + td(info.hpp) + '</tr>' : '') + '</tfoot></table>';
  }
  h += '<h4>Jurnal</h4><table class="tbl"><thead><tr><th>Akun</th><th>Keterangan</th><th class="n">Debit</th><th class="n">Kredit</th></tr></thead><tbody>';
  let D = 0, K = 0;
  info.lines.forEach(function (l) { D += l.d; K += l.k; h += '<tr><td class="' + (l.k ? 'ind' : '') + '">' + l.akun + ' ' + e(U.akunNama(l.akun)) + '</td><td>' + e(l.ket) + '</td>' + td(l.d) + td(l.k) + '</tr>'; });
  h += '</tbody><tfoot><tr><td colspan="2">Jumlah</td>' + td(D) + td(K) + '</tr></tfoot></table>';
  const foot = d.auto ? '<span class="mut">Jurnal otomatis dari register aset tetap.</span><button class="btn" data-act="cetakdok" data-id="' + id + '">Cetak</button><button class="btn" data-act="tutup">Tutup</button>'
    : '<button class="btn merah" data-act="hapus" data-id="' + id + '">Hapus</button><button class="btn" data-act="cetakdok" data-id="' + id + '">Cetak</button><button class="btn pri" data-act="ubah" data-id="' + id + '">Ubah</button>';
  U.modal(SK.JENIS[d.jenis].n + ' ' + d.no, h, foot, true);
};

/* ================= FORMULIR ================= */
U.baru = function (jenis, arah) {
  const st = U.st;
  const hari = U.ui.sampai;
  const d = { jenis: jenis, no: '', tgl: hari, ket: '' };
  if (jenis === 'JUAL') Object.assign(d, { mitra: st.pelanggan[0].kode, bayar: 'kredit', ppn: st.perusahaan.pkp, jt: SK.tambahHari(hari, st.pelanggan[0].termin || 0), items: [{ t: 'B', kode: st.barang[0].kode, qty: 1, harga: st.barang[0].jual, disk: 0 }] });
  if (jenis === 'BELI') Object.assign(d, { mitra: st.pemasok[0].kode, bayar: 'kredit', ppn: true, noFaktur: '', jt: SK.tambahHari(hari, st.pemasok[0].termin || 0), items: [{ t: 'B', kode: st.barang[0].kode, qty: 1, harga: st.barang[0].beli, disk: 0 }] });
  if (jenis === 'TERIMA') Object.assign(d, { mitra: st.pelanggan[0].kode, akunKas: '1102', pph23: 0, alok: [] });
  if (jenis === 'BAYAR') Object.assign(d, { mitra: st.pemasok[0].kode, akunKas: '1102', pph23: 0, alok: [] });
  if (jenis === 'KAS') Object.assign(d, { arah: arah || 'K', akunKas: '1102', mitra: '', baris: [{ akun: '6209', ket: '', jumlah: 0 }] });
  if (jenis === 'JU') Object.assign(d, { baris: [{ akun: '6209', ket: '', d: 0, k: 0 }, { akun: '2301', ket: '', d: 0, k: 0 }] });
  U.form = { d: d, baru: true };
  U.formTampil();
};
U.ubah = function (id) {
  const d = U.dok(id);
  if (!d) return;
  U.form = { d: salin(d), baru: false, noAsal: d.no };
  U.formTampil();
};

const inp = function (f, v, tipe, extra) { return '<input type="' + (tipe || 'text') + '" data-f="' + f + '" value="' + e(v == null ? '' : v) + '"' + (extra || '') + '>'; };
const num = function (f, v, extra) { return '<input type="number" step="any" class="n" data-f="' + f + '" data-num="1" value="' + (v == null ? '' : v) + '"' + (extra || '') + '>'; };
const sel = function (f, opsi, re) { return '<select data-f="' + f + '"' + (re ? ' data-re="1"' : '') + '>' + opsi + '</select>'; };
const opsiList = function (list, pilih, label) { return list.map(function (x) { return '<option value="' + e(x.kode) + '"' + (x.kode === pilih ? ' selected' : '') + '>' + e(label ? label(x) : x.kode + ' · ' + x.nama) + '</option>'; }).join(''); };
const fld = function (lbl, isi, cls) { return '<label class="fld ' + (cls || '') + '"><span>' + lbl + '</span>' + isi + '</label>'; };

function terpakai(no) {
  return U.st.dokumen.some(function (x) { return (x.jenis === 'TERIMA' || x.jenis === 'BAYAR') && x.alok.some(function (a) { return a.ref === no; }); });
}

U.formHTML = function () {
  const F = U.form, d = F.d, st = U.st;
  const kunciNo = !F.baru && (d.jenis === 'JUAL' || d.jenis === 'BELI') && terpakai(F.noAsal);
  let h = '<div class="fgrid">' + fld('No. bukti', inp('no', d.no, 'text', ' placeholder="otomatis"' + (kunciNo ? ' readonly title="Nomor sudah dipakai pada pelunasan"' : ''))) + fld('Tanggal', inp('tgl', d.tgl, 'date', ' data-re="1"'));
  if (d.jenis === 'JUAL' || d.jenis === 'BELI') {
    const jual = d.jenis === 'JUAL';
    h += fld(jual ? 'Pelanggan' : 'Pemasok', sel('mitra', opsiList(jual ? st.pelanggan : st.pemasok, d.mitra), 1), 'w2');
    h += fld('Pembayaran', sel('bayar', '<option value="kredit"' + (d.bayar === 'kredit' ? ' selected' : '') + '>Kredit (termin)</option>' + U.kasOpsi(d.bayar), 1));
    if (d.bayar === 'kredit') h += fld('Jatuh tempo', inp('jt', d.jt, 'date'));
    if (!jual) h += fld('No. faktur pemasok', inp('noFaktur', d.noFaktur));
    h += fld('PPN', '<span class="cekbox"><input type="checkbox" data-f="ppn" data-re="1"' + (d.ppn ? ' checked' : '') + '> Kena PPN 12% (DPP nilai lain 11/12)</span>', 'w2');
    h += fld('Keterangan', inp('ket', d.ket), 'w4') + '</div>';
    h += '<table class="tbl form"><thead><tr><th>Jenis</th><th>Barang / jasa / akun</th><th class="n">Qty</th><th>Satuan</th><th class="n">Harga</th><th class="n">Disk %</th><th class="n">Jumlah</th><th></th></tr></thead><tbody>';
    d.items.forEach(function (it, i) {
      const p = 'items.' + i + '.';
      if (it.t === 'A') {
        h += '<tr><td><span class="tag">Biaya/aset</span></td><td>' + sel(p + 'akun', U.akunOpsi(it.akun, function (a) { return !a.kas && a.kode !== '1201' && a.kode !== '2101'; })) + '</td><td colspan="4">' + inp(p + 'ket', it.ket, 'text', ' placeholder="uraian"') + '</td><td>' + num(p + 'jumlah', it.jumlah) + '</td><td><button class="ico" data-act="hapusbaris" data-i="' + i + '" title="Hapus baris">✕</button></td></tr>';
        return;
      }
      const list = it.t === 'J' ? st.jasa : st.barang;
      const m = list.find(function (x) { return x.kode === it.kode; }) || {};
      const stok = it.t === 'B' && U.H.stok[it.kode] ? ' <span class="mut kecil">stok ' + U.H.stok[it.kode].qty + '</span>' : '';
      h += '<tr><td><span class="tag ' + (it.t === 'J' ? 'hijau' : 'biru') + '">' + (it.t === 'J' ? 'Jasa' : 'Barang') + '</span></td><td>' + sel(p + 'kode', opsiList(list, it.kode), 1) + '</td><td>' + num(p + 'qty', it.qty) + '</td><td>' + e(m.satuan || '') + stok + '</td><td>' + num(p + 'harga', it.harga) + '</td><td>' + num(p + 'disk', it.disk) + '</td><td class="n" data-ln="' + i + '">' + fmt(SK.netBaris(it)) + '</td><td><button class="ico" data-act="hapusbaris" data-i="' + i + '" title="Hapus baris">✕</button></td></tr>';
    });
    h += '</tbody></table><div class="bar">';
    h += '<button class="btn" data-act="tambahbaris" data-t="B">+ Barang</button>';
    h += jual ? '<button class="btn" data-act="tambahbaris" data-t="J">+ Jasa</button>' : '<button class="btn" data-act="tambahbaris" data-t="A">+ Biaya / aset tetap</button>';
    h += '</div><div id="fTot" class="ftot"></div>';
  } else if (d.jenis === 'TERIMA' || d.jenis === 'BAYAR') {
    const ar = d.jenis === 'TERIMA';
    h += fld(ar ? 'Pelanggan' : 'Pemasok', sel('mitra', opsiList(ar ? st.pelanggan : st.pemasok, d.mitra), 1), 'w2');
    h += fld(ar ? 'Diterima di' : 'Dibayar dari', sel('akunKas', U.kasOpsi(d.akunKas))) + fld('Keterangan', inp('ket', d.ket), 'w4') + '</div>';
    const fakt = SK.posisiFaktur(ar ? U.H.ar : U.H.ap, '9999-12-31', F.baru ? null : d.id).filter(function (f) { return f.mitra === d.mitra && (f.sisa !== 0 || d.alok.some(function (a) { return a.ref === f.no; })); });
    h += '<table class="tbl form"><thead><tr><th>No. faktur</th><th>Tanggal</th><th>Jatuh tempo</th><th class="n">Nilai faktur</th><th class="n">Sisa</th><th class="n">Dilunasi</th><th></th></tr></thead><tbody>';
    if (!fakt.length) h += '<tr><td colspan="7" class="kosong">Tidak ada faktur terbuka untuk mitra ini.</td></tr>';
    fakt.forEach(function (f) {
      let i = d.alok.findIndex(function (a) { return a.ref === f.no; });
      if (i < 0) { d.alok.push({ ref: f.no, jumlah: 0 }); i = d.alok.length - 1; }
      h += '<tr><td>' + e(f.no) + (f.awal ? ' <span class="tag">saldo awal</span>' : '') + '</td><td>' + tgl(f.tgl) + '</td><td>' + tgl(f.jt) + '</td>' + td(f.jumlah) + td(f.sisa) + '<td>' + num('alok.' + i + '.jumlah', d.alok[i].jumlah) + '</td><td><button class="mini" data-act="lunasi" data-i="' + i + '" data-v="' + f.sisa + '">Lunasi</button></td></tr>';
    });
    h += '</tbody></table><div class="fgrid">' + fld('PPh 23 dipotong ' + (ar ? 'pelanggan' : 'oleh perusahaan'), num('pph23', d.pph23)) +
      '<div class="fld"><span>&nbsp;</span><button class="btn" data-act="hitungpph">Hitung 2% atas jasa</button></div></div><div id="fTot" class="ftot"></div>';
  } else if (d.jenis === 'KAS') {
    h += fld('Jenis', sel('arah', '<option value="M"' + (d.arah === 'M' ? ' selected' : '') + '>Kas/bank masuk</option><option value="K"' + (d.arah === 'K' ? ' selected' : '') + '>Kas/bank keluar</option>', 1));
    h += fld('Akun kas/bank', sel('akunKas', U.kasOpsi(d.akunKas))) + fld('Diterima dari / dibayar kepada', inp('mitra', d.mitra), 'w2') + fld('Keterangan', inp('ket', d.ket), 'w4') + '</div>';
    h += '<table class="tbl form"><thead><tr><th>Akun lawan</th><th>Uraian</th><th class="n">Jumlah</th><th></th></tr></thead><tbody>';
    d.baris.forEach(function (b, i) {
      h += '<tr><td>' + sel('baris.' + i + '.akun', U.akunOpsi(b.akun, function (a) { return a.kode !== d.akunKas; })) + '</td><td>' + inp('baris.' + i + '.ket', b.ket) + '</td><td>' + num('baris.' + i + '.jumlah', b.jumlah) + '</td><td><button class="ico" data-act="hapusbaris" data-i="' + i + '">✕</button></td></tr>';
    });
    h += '</tbody></table><div class="bar"><button class="btn" data-act="tambahbaris">+ Baris</button><span class="mut">Isi angka negatif untuk potongan, misalnya PPh 21/4(2) yang dipotong atau biaya administrasi bank pada kas masuk.</span></div><div id="fTot" class="ftot"></div>';
  } else {
    h += fld('Keterangan', inp('ket', d.ket), 'w4') + '</div>';
    h += '<table class="tbl form"><thead><tr><th>Akun</th><th>Uraian</th><th class="n">Debit</th><th class="n">Kredit</th><th></th></tr></thead><tbody>';
    d.baris.forEach(function (b, i) {
      h += '<tr><td>' + sel('baris.' + i + '.akun', U.akunOpsi(b.akun)) + '</td><td>' + inp('baris.' + i + '.ket', b.ket) + '</td><td>' + num('baris.' + i + '.d', b.d) + '</td><td>' + num('baris.' + i + '.k', b.k) + '</td><td><button class="ico" data-act="hapusbaris" data-i="' + i + '">✕</button></td></tr>';
    });
    h += '</tbody></table><div class="bar"><button class="btn" data-act="tambahbaris">+ Baris</button></div><div id="fTot" class="ftot"></div>';
  }
  return h;
};

U.formTotal = function () {
  const d = U.form.d;
  const el = document.getElementById('fTot');
  if (!el) return;
  const r = function (l, v, c) { return '<div class="' + (c || '') + '"><span>' + l + '</span><b>' + fmt(v) + '</b></div>'; };
  let h = '';
  if (d.jenis === 'JUAL') {
    const t = SK.totJual(d);
    h = r('DPP barang', t.barang) + r('DPP jasa', t.jasa) + r('Jumlah DPP', t.dpp) + r('DPP nilai lain (11/12)', t.dppnl) + r('PPN 12%', t.ppn) + r('Total faktur', t.total, 'tot');
    d.items.forEach(function (it, i) { const c = document.querySelector('[data-ln="' + i + '"]'); if (c) c.textContent = fmt(SK.netBaris(it)); });
  } else if (d.jenis === 'BELI') {
    const t = SK.totBeli(d);
    h = r('Persediaan', t.barang) + r('Biaya / aset', t.biaya) + r('Jumlah DPP', t.dpp) + r('DPP nilai lain (11/12)', t.dppnl) + r('PPN masukan', t.ppn) + r('Total tagihan', t.total, 'tot');
    d.items.forEach(function (it, i) { const c = document.querySelector('[data-ln="' + i + '"]'); if (c) c.textContent = fmt(SK.netBaris(it)); });
  } else if (d.jenis === 'TERIMA' || d.jenis === 'BAYAR') {
    const t = SK.totAlok(d);
    h = r('Total pelunasan faktur', t) + r('PPh 23 dipotong', +d.pph23 || 0) + r(d.jenis === 'TERIMA' ? 'Kas/bank diterima' : 'Kas/bank dibayar', t - (+d.pph23 || 0), 'tot');
  } else if (d.jenis === 'KAS') {
    h = r('Total ' + (d.arah === 'M' ? 'kas masuk' : 'kas keluar'), SK.totKas(d), 'tot');
  } else {
    const t = SK.totJU(d);
    h = r('Debit', t.d) + r('Kredit', t.k) + r('Selisih', t.d - t.k, t.d === t.k ? 'tot ok' : 'tot bad');
  }
  el.innerHTML = h;
};

U.formTampil = function () {
  const F = U.form;
  const j = F.d.jenis;
  const judul = (F.baru ? 'Buat ' : 'Ubah ') + (j === 'KAS' ? (F.d.arah === 'M' ? 'Kas Masuk' : 'Kas Keluar') : SK.JENIS[j].n);
  const sc = document.querySelector('#modal .m-body');
  const pos = sc ? sc.scrollTop : 0;
  U.modal(judul, U.formHTML(), '<button class="btn" data-act="tutup">Batal</button><button class="btn pri" data-act="simpandok">Simpan</button>', true);
  U.formTotal();
  if (sc) sc.scrollTop = pos;
};

U.setPath = function (obj, path, v) {
  const k = path.split('.');
  let o = obj;
  for (let i = 0; i < k.length - 1; i++) o = o[k[i]];
  o[k[k.length - 1]] = v;
};

U.formUbahField = function (el, akhir) {
  const F = U.form; if (!F) return;
  const d = F.d, f = el.dataset.f, st = U.st;
  let v = el.type === 'checkbox' ? el.checked : el.value;
  if (el.dataset.num) v = v === '' ? 0 : +v;
  U.setPath(d, f, v);
  if (!akhir) { U.formTotal(); return; }
  if (f === 'mitra' && (d.jenis === 'JUAL' || d.jenis === 'BELI')) {
    const m = (d.jenis === 'JUAL' ? st.pelanggan : st.pemasok).find(function (x) { return x.kode === v; });
    if (m) { d.jt = SK.tambahHari(d.tgl, m.termin || 0); if (d.jenis === 'JUAL' && !m.termin) d.bayar = '1102'; }
  }
  if (f === 'mitra' && (d.jenis === 'TERIMA' || d.jenis === 'BAYAR')) { d.alok = []; d.pph23 = 0; }
  if (f === 'tgl' && d.jt && (d.jenis === 'JUAL' || d.jenis === 'BELI')) {
    const m = (d.jenis === 'JUAL' ? st.pelanggan : st.pemasok).find(function (x) { return x.kode === d.mitra; });
    if (m) d.jt = SK.tambahHari(d.tgl, m.termin || 0);
  }
  if (f === 'bayar' && v === 'kredit' && !d.jt) d.jt = d.tgl;
  const mm = /^items\.(\d+)\.kode$/.exec(f);
  if (mm) {
    const it = d.items[+mm[1]];
    const m = (it.t === 'J' ? st.jasa : st.barang).find(function (x) { return x.kode === v; });
    if (m) it.harga = it.t === 'J' ? m.harga : (d.jenis === 'JUAL' ? m.jual : m.beli);
  }
  if (el.dataset.re) U.formTampil(); else U.formTotal();
};

U.formAksi = function (act, el) {
  const F = U.form; if (!F) return;
  const d = F.d, st = U.st;
  if (act === 'tambahbaris') {
    if (d.items) {
      const t = el.dataset.t;
      if (t === 'A') d.items.push({ t: 'A', akun: '6209', ket: '', jumlah: 0 });
      else { const l = t === 'J' ? st.jasa : st.barang; d.items.push({ t: t, kode: l[0].kode, qty: 1, harga: t === 'J' ? l[0].harga : (d.jenis === 'JUAL' ? l[0].jual : l[0].beli), disk: 0 }); }
    } else if (d.jenis === 'KAS') d.baris.push({ akun: '6209', ket: '', jumlah: 0 });
    else d.baris.push({ akun: '6209', ket: '', d: 0, k: 0 });
  } else if (act === 'hapusbaris') {
    (d.items || d.baris).splice(+el.dataset.i, 1);
  } else if (act === 'lunasi') {
    d.alok[+el.dataset.i].jumlah = +el.dataset.v;
  } else if (act === 'hitungpph') {
    const buku = d.jenis === 'TERIMA' ? U.H.ar : U.H.ap;
    let p = 0;
    d.alok.forEach(function (a) { const f = buku.find(function (x) { return x.no === a.ref; }); if (f && f.jasa && a.jumlah) p += f.jasa * 0.02 * Math.min(1, a.jumlah / f.jumlah); });
    d.pph23 = R(p);
    if (!p) U.toast('Faktur terpilih tidak memuat jasa, PPh 23 = 0.');
  }
  U.formTampil();
};

U.simpanDok = function () {
  const F = U.form, st = U.st;
  const d = salin(F.d);
  const salah = [];
  if (!d.tgl) salah.push('Tanggal wajib diisi.');
  if (d.tgl && d.tgl.slice(0, 4) !== String(st.perusahaan.tahun)) salah.push('Tanggal harus dalam tahun buku ' + st.perusahaan.tahun + '.');
  if (d.jenis === 'JUAL' || d.jenis === 'BELI') {
    d.items = d.items.filter(function (it) { return it.t === 'A' ? +it.jumlah : +it.qty; });
    if (!d.items.length) salah.push('Isi minimal satu baris dengan jumlah/qty.');
    if (d.items.some(function (it) { return it.t !== 'A' && (+it.qty < 0 || +it.harga < 0); })) salah.push('Qty dan harga tidak boleh negatif.');
    if (d.bayar !== 'kredit') delete d.jt;
  }
  if (d.jenis === 'TERIMA' || d.jenis === 'BAYAR') {
    d.alok = d.alok.filter(function (a) { return +a.jumlah; });
    if (!d.alok.length) salah.push('Isi jumlah pelunasan minimal untuk satu faktur.');
    const buku = SK.posisiFaktur(d.jenis === 'TERIMA' ? U.H.ar : U.H.ap, '9999-12-31', F.baru ? null : d.id);
    d.alok.forEach(function (a) { const f = buku.find(function (x) { return x.no === a.ref; }); if (f && a.jumlah > f.sisa) salah.push('Pelunasan ' + a.ref + ' melebihi sisa (' + fmt(f.sisa) + ').'); });
    if (+d.pph23 > SK.totAlok(d)) salah.push('PPh 23 melebihi jumlah pelunasan.');
  }
  if (d.jenis === 'KAS') {
    d.baris = d.baris.filter(function (b) { return +b.jumlah; });
    if (!d.baris.length) salah.push('Isi minimal satu baris.');
    if (SK.totKas(d) <= 0) salah.push('Total kas harus lebih dari nol.');
  }
  if (d.jenis === 'JU') {
    d.baris = d.baris.filter(function (b) { return +b.d || +b.k; });
    const t = SK.totJU(d);
    if (d.baris.length < 2) salah.push('Jurnal minimal dua baris.');
    if (t.d !== t.k) salah.push('Jurnal belum seimbang (selisih ' + fmt(t.d - t.k) + ').');
  }
  if (d.no && st.dokumen.some(function (x) { return x.no === d.no && x.id !== d.id; })) salah.push('Nomor bukti ' + d.no + ' sudah dipakai.');
  if (salah.length) { U.toast(salah.join(' '), 'err'); return; }
  if (!d.no) d.no = SK.nomorBaru(st, d.jenis, d.tgl, d.arah);
  if (!F.baru && F.noAsal !== d.no && terpakai(F.noAsal)) { U.toast('Nomor tidak dapat diubah karena sudah dipakai pada pelunasan.', 'err'); return; }
  const lamaWarn = U.H.warn.length;
  if (F.baru) { d.id = 'd' + (st.nextId++).toString(36); st.dokumen.push(d); }
  else { const i = st.dokumen.findIndex(function (x) { return x.id === d.id; }); st.dokumen[i] = d; }
  U.simpan();
  U.tutup();
  U.render();
  U.toast(SK.JENIS[d.jenis].n + ' ' + d.no + ' tersimpan dan terjurnal.', 'ok');
  if (U.H.warn.length > lamaWarn) U.toast('Peringatan: ' + U.H.warn[U.H.warn.length - 1], 'err');
};

U.hapusDok = function (id) {
  const st = U.st, d = U.dok(id);
  if (!d) return;
  if ((d.jenis === 'JUAL' || d.jenis === 'BELI') && terpakai(d.no)) { U.toast('Tidak dapat dihapus: faktur ' + d.no + ' sudah memiliki pelunasan. Hapus pelunasannya lebih dulu.', 'err'); return; }
  if (!window.confirm('Hapus ' + SK.JENIS[d.jenis].n + ' ' + d.no + '? Jurnalnya ikut terhapus.')) return;
  st.dokumen = st.dokumen.filter(function (x) { return x.id !== id; });
  U.simpan(); U.tutup(); U.render();
  U.toast(d.no + ' dihapus.', 'ok');
};

/* ================= CETAK BUKTI ================= */
U.cetakDok = function (id) {
  const d = U.dokSemua(id), st = U.st, P = st.perusahaan, info = U.H.info[id];
  const kop = '<div class="kop">' + U.logo(46) + '<div><b>' + e(P.nama) + '</b><br>' + e(P.alamat) + '<br>Telp ' + e(P.telp) + ' · ' + e(P.email) + '<br>NPWP ' + e(P.npwp) + '</div></div>';
  let h = '<div class="dok">' + kop;
  const ttd = function (lbl) { return '<div class="ttd">' + lbl.map(function (l) { return '<div><span>' + l + '</span><i></i></div>'; }).join('') + '</div>'; };
  if (d.jenis === 'JUAL') {
    const m = st.pelanggan.find(function (x) { return x.kode === d.mitra; }) || {};
    const t = info.tot;
    h += '<h2>FAKTUR PENJUALAN</h2><div class="dok-info"><div><span>Kepada</span><b>' + e(m.nama) + '</b><br>' + e(m.kota || '') + (m.npwp ? '<br>NPWP ' + e(m.npwp) : '') + '</div><div><span>No. faktur</span><b>' + e(d.no) + '</b><span>Tanggal</span><b>' + U.tglP(d.tgl) + '</b>' + (d.bayar === 'kredit' ? '<span>Jatuh tempo</span><b>' + U.tglP(d.jt) + '</b>' : '<span>Pembayaran</span><b>Tunai – ' + e(U.akunNama(d.bayar)) + '</b>') + '</div></div>';
    h += '<table class="tbl"><thead><tr><th>No</th><th>Uraian</th><th class="n">Qty</th><th class="n">Harga satuan</th><th class="n">Disk</th><th class="n">Jumlah</th></tr></thead><tbody>';
    d.items.forEach(function (it, i) {
      const x = (it.t === 'J' ? st.jasa : st.barang).find(function (y) { return y.kode === it.kode; }) || { nama: it.kode, satuan: '' };
      h += '<tr><td>' + (i + 1) + '</td><td>' + e(x.nama) + '</td><td class="n">' + U.fmtQ(it.qty) + ' ' + e(x.satuan) + '</td>' + td(it.harga) + '<td class="n">' + (it.disk ? it.disk + '%' : '') + '</td>' + td(SK.netBaris(it)) + '</tr>';
    });
    h += '</tbody><tfoot><tr><td colspan="5">Dasar pengenaan pajak (DPP)</td>' + td(t.dpp) + '</tr><tr><td colspan="5">DPP nilai lain (11/12)</td>' + td(t.dppnl) + '</tr><tr><td colspan="5">PPN 12%</td>' + td(t.ppn) + '</tr><tr class="tot"><td colspan="5">TOTAL TAGIHAN</td>' + td(t.total) + '</tr></tfoot></table>';
    h += '<p class="terbilang">Terbilang: <i>' + SK.terbilang(t.total) + '</i></p><p class="kecil">Pembayaran ditransfer ke: ' + e(P.bankInfo) + '</p>' + ttd(['Penerima', 'Hormat kami, ' + e(P.ttd)]);
  } else {
    let judul = 'BUKTI JURNAL MEMORIAL', nilai = info.tot.total || info.tot.d;
    if (d.jenis === 'KAS') judul = d.arah === 'M' ? 'BUKTI KAS/BANK MASUK' : 'BUKTI KAS/BANK KELUAR';
    if (d.jenis === 'TERIMA') { judul = 'BUKTI PENERIMAAN PIUTANG'; nilai = info.tot.neto; }
    if (d.jenis === 'BAYAR') { judul = 'BUKTI PEMBAYARAN UTANG'; nilai = info.tot.neto; }
    if (d.jenis === 'BELI') judul = 'BUKTI PEMBELIAN';
    if (d.jenis === 'PENY') judul = 'BUKTI JURNAL PENYUSUTAN';
    const mn = d.jenis === 'KAS' ? d.mitra : (d.mitra ? SK.mitraNama(st, mitraL(d.jenis), d.mitra) : '');
    h += '<h2>' + judul + '</h2><div class="dok-info"><div>' + (mn ? '<span>' + (d.jenis === 'TERIMA' || d.arah === 'M' ? 'Diterima dari' : 'Dibayar kepada') + '</span><b>' + e(mn) + '</b>' : '') + '<span>Keterangan</span><b>' + e(d.ket || '') + '</b></div><div><span>No. bukti</span><b>' + e(d.no) + '</b><span>Tanggal</span><b>' + U.tglP(d.tgl) + '</b>' + (d.akunKas ? '<span>Kas/bank</span><b>' + e(U.akunNama(d.akunKas)) + '</b>' : '') + '</div></div>';
    h += '<table class="tbl"><thead><tr><th>Akun</th><th>Uraian</th><th class="n">Debit</th><th class="n">Kredit</th></tr></thead><tbody>';
    let D = 0, K = 0;
    info.lines.forEach(function (l) { D += l.d; K += l.k; h += '<tr><td>' + l.akun + ' ' + e(U.akunNama(l.akun)) + '</td><td>' + e(l.ket) + '</td>' + td(l.d) + td(l.k) + '</tr>'; });
    h += '</tbody><tfoot><tr class="tot"><td colspan="2">Jumlah</td>' + td(D) + td(K) + '</tr></tfoot></table>';
    if (d.jenis !== 'JU' && d.jenis !== 'PENY' && d.jenis !== 'BELI') h += '<p class="terbilang">Terbilang: <i>' + SK.terbilang(nilai) + '</i></p>';
    h += ttd(['Dibuat', 'Diperiksa', 'Disetujui', d.jenis === 'JU' || d.jenis === 'PENY' ? 'Dibukukan' : (d.jenis === 'TERIMA' || d.arah === 'M' ? 'Penyetor' : 'Penerima')]);
  }
  h += '<p class="cet-f">Dicetak dari SAK-HE · ' + new Date().toLocaleString('id-ID') + '</p></div>';
  U.cetakHTML(h);
};
})();
