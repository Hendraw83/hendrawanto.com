/* SAK-HE — kerangka tampilan, dasbor, buku besar & laporan */
(function () {
'use strict';
const SK = window.SK;
const U = SK.U = SK.U || {};
const R = Math.round;
const KEY = 'sak-he.demo.v1';

const e = U.e = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
const fmt = U.fmt = function (n) { n = R(n || 0); if (!n) return '–'; const s = Math.abs(n).toLocaleString('id-ID'); return n < 0 ? '(' + s + ')' : s; };
const fmtQ = U.fmtQ = function (n) { return (+n || 0).toLocaleString('id-ID', { maximumFractionDigits: 2 }); };
const tgl = U.tgl = function (s) { if (!s) return ''; const p = s.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; };
const tglP = U.tglP = function (s) { if (!s) return ''; const p = s.split('-'); return (+p[2]) + ' ' + SK.BULAN[+p[1] - 1] + ' ' + p[0]; };
const jt = U.jt = function (n) { return (n / 1e6).toLocaleString('id-ID', { maximumFractionDigits: 1 }); };
const pct = U.pct = function (a, b) { return b ? (a / b * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '%' : '–'; };
const td = U.td = function (v, cls) { return '<td class="n' + (cls ? ' ' + cls : '') + '" data-v="' + R(v || 0) + '">' + fmt(v) + '</td>'; };

U.ui = { view: 'beranda', arg: '', dari: '', sampai: '', p: {} };

/* ========== penyimpanan ========== */
U.muat = function () {
  let st = null;
  try { st = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (err) { st = null; }
  if (!st || st.versi !== SK.VERSI) st = SK.seed();
  U.st = st;
  U.simpan(true);
};
U.simpan = function (diam) {
  try { localStorage.setItem(KEY, JSON.stringify(U.st)); }
  catch (err) { if (!diam) U.toast('Browser menolak menyimpan data; perubahan hanya ada sampai halaman ditutup.', 'err'); }
  U.H = SK.hitung(U.st);
};
U.akunNama = function (k) { const a = U.H.akun[k]; return a ? a.nama : k; };
U.akunOpsi = function (pilih, filter) {
  return U.st.coa.filter(filter || function () { return true; }).map(function (a) {
    return '<option value="' + a.kode + '"' + (a.kode === pilih ? ' selected' : '') + '>' + a.kode + ' · ' + e(a.nama) + '</option>';
  }).join('');
};
U.kasOpsi = function (pilih) { return U.akunOpsi(pilih, function (a) { return a.kas; }); };

/* ========== menu ========== */
const MENU = [
  ['Ringkasan', [['beranda', 'Dasbor']]],
  ['Transaksi', [['JUAL', 'Penjualan'], ['BELI', 'Pembelian'], ['TERIMA', 'Penerimaan Piutang'], ['BAYAR', 'Pembayaran Utang'], ['KAS', 'Kas & Bank'], ['JU', 'Jurnal Umum']]],
  ['Buku', [['jurnal', 'Daftar Jurnal'], ['bb', 'Buku Besar'], ['tb', 'Neraca Saldo']]],
  ['Buku Pembantu', [['piutang', 'Piutang & Umur'], ['utang', 'Utang & Umur'], ['stok', 'Persediaan'], ['aset', 'Aset Tetap']]],
  ['Laporan Keuangan', [['posisi', 'Posisi Keuangan'], ['labarugi', 'Laba Rugi'], ['ekuitas', 'Perubahan Ekuitas'], ['aruskas', 'Arus Kas']]],
  ['Perpajakan', [['ppn', 'PPN'], ['pph', 'PPh Potong/Pungut'], ['pphbadan', 'Estimasi PPh Badan']]],
  ['Pengaturan', [['perusahaan', 'Profil Perusahaan'], ['coa', 'Bagan Akun & Saldo Awal'], ['pelanggan', 'Pelanggan'], ['pemasok', 'Pemasok'], ['barang', 'Barang & Jasa'], ['data', 'Data & Cadangan'], ['panduan', 'Panduan']]]
];
U.judul = {};
MENU.forEach(function (g) { g[1].forEach(function (m) { U.judul[m[0]] = m[1]; }); });

const IKON = {
  Ringkasan: 'M3 13h8V3H3zm0 8h8v-6H3zm10 0h8V11h-8zm0-18v6h8V3z',
  Transaksi: 'M4 4h16v4H4zm0 6h16v10H4zm3 3v2h6v-2z',
  Buku: 'M5 3h11l3 3v15H5zm3 5v2h8V8zm0 4v2h8v-2zm0 4v2h5v-2z',
  'Buku Pembantu': 'M4 5h16v3H4zm0 5h10v3H4zm0 5h16v3H4z',
  'Laporan Keuangan': 'M4 20V10h3v10zm6 0V4h3v16zm6 0v-7h3v7z',
  Perpajakan: 'M12 2 3 6v6c0 5 4 9 9 10 5-1 9-5 9-10V6zm-1 13-3-3 1.4-1.4L11 12.2l4.6-4.6L17 9z',
  Pengaturan: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm9 4-2.1-1.2.2-2.4-2.3-.8-.9-2.2-2.4.3L12 3l-1.5 1.7-2.4-.3-.9 2.2-2.3.8.2 2.4L3 12l2.1 1.2-.2 2.4 2.3.8.9 2.2 2.4-.3L12 21l1.5-1.7 2.4.3.9-2.2 2.3-.8-.2-2.4z'
};
U.logo = function (ukuran) {
  return '<svg class="logo" width="' + ukuran + '" height="' + ukuran + '" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="15" fill="#0f2742"/><path d="M14 44h36M14 36h24M14 28h30M14 20h20" stroke="#36c1a0" stroke-width="4" stroke-linecap="round"/><circle cx="47" cy="22" r="7" fill="#f2b544"/></svg>';
};

function shell() {
  const nav = MENU.map(function (g) {
    return '<div class="nav-g"><div class="nav-h"><svg viewBox="0 0 24 24" width="15" height="15"><path d="' + IKON[g[0]] + '" fill="currentColor"/></svg>' + e(g[0]) + '</div>' +
      g[1].map(function (m) { return '<a href="#/' + m[0] + '" data-nav="' + m[0] + '">' + e(m[1]) + '</a>'; }).join('') + '</div>';
  }).join('');
  return '<aside id="side"><div class="brand">' + U.logo(40) + '<div><b>SAK-HE</b><small>' + e(SK.TAGLINE) + '</small></div></div>' +
    '<div class="co" id="co"></div><nav>' + nav + '</nav>' +
    '<div class="side-f">Dikembangkan oleh<br><b>Hendrawanto</b><br><a href="https://hendrawanto.com/" target="_blank" rel="noopener">hendrawanto.com</a></div></aside>' +
    '<div id="wrap"><header id="top"><button class="ico" data-act="menu" aria-label="Menu">☰</button><h1 id="judul"></h1>' +
    '<div class="periode"><label>Periode <input type="date" id="pDari"></label><span>s.d.</span><input type="date" id="pSampai" aria-label="Sampai tanggal"></div>' +
    '<div class="aksi"><button class="btn ghost" data-act="cetak" title="Cetak / simpan PDF">Cetak</button><button class="btn ghost" data-act="csv" title="Unduh tabel (Excel/CSV)">Excel</button></div></header>' +
    '<div class="demo">MODE DEMO · data perusahaan fiktif · tersimpan hanya di browser Anda · <a href="#/data">atur ulang data</a></div>' +
    '<main id="main"></main><footer class="foot">SAK-HE © ' + new Date().getFullYear() + ' · Hendrawanto., SE., Ak., CA., CLI., ASEANCPA., CFI., CPA. · <a href="https://hendrawanto.com/" target="_blank" rel="noopener">hendrawanto.com</a></footer></div>' +
    '<div id="modal" hidden><div class="m-box"><div class="m-head"><h2 id="mJudul"></h2><button class="ico" data-act="tutup" aria-label="Tutup">✕</button></div><div class="m-body" id="mBody"></div><div class="m-foot" id="mFoot"></div></div></div>' +
    '<div id="toast"></div><div id="print"></div>';
}

/* ========== router ========== */
U.V = {};
U.go = function (h) { location.hash = '#/' + h; };
function baca() {
  const h = (location.hash || '#/beranda').slice(2).split('/');
  U.ui.view = U.V[h[0]] ? h[0] : 'beranda';
  U.ui.arg = decodeURIComponent(h.slice(1).join('/') || '');
}
U.render = function () {
  const app = document.getElementById('app');
  if (!app.dataset.siap) {
    app.innerHTML = shell(); app.dataset.siap = '1';
    document.getElementById('pDari').value = U.ui.dari;
    document.getElementById('pSampai').value = U.ui.sampai;
  }
  const P = U.st.perusahaan;
  document.getElementById('co').innerHTML = '<b>' + e(P.nama) + '</b><small>Tahun buku ' + P.tahun + '</small>';
  document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('on', a.dataset.nav === U.ui.view); });
  const t = U.judul[U.ui.view] || '';
  document.getElementById('judul').textContent = t;
  document.title = t + ' · SAK-HE';
  let html;
  try { html = U.V[U.ui.view](); } catch (err) { html = '<div class="card err">Terjadi kesalahan saat menampilkan halaman: ' + e(err.message) + '</div>'; console.error(err); }
  document.getElementById('main').innerHTML = html;
  document.body.classList.remove('nav-buka');
};

/* ========== utilitas UI ========== */
U.toast = function (msg, jenis) {
  const t = document.getElementById('toast');
  const d = document.createElement('div');
  d.className = 'tst ' + (jenis || '');
  d.textContent = msg;
  t.appendChild(d);
  setTimeout(function () { d.remove(); }, 4200);
};
U.modal = function (judul, body, foot, lebar) {
  const m = document.getElementById('modal');
  document.getElementById('mJudul').textContent = judul;
  document.getElementById('mBody').innerHTML = body;
  document.getElementById('mFoot').innerHTML = foot || '<button class="btn" data-act="tutup">Tutup</button>';
  m.className = lebar ? 'lebar' : '';
  m.hidden = false;
};
U.tutup = function () { document.getElementById('modal').hidden = true; U.form = null; };
U.unduh = function (nama, isi, mime) {
  const blob = isi instanceof Blob ? isi : new Blob([isi], { type: mime || 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = nama;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
};
U.kepalaLap = function (judul, sub) {
  const P = U.st.perusahaan;
  return '<div class="lap-head"><div class="lh-co">' + e(P.nama) + '</div><div class="lh-j">' + e(judul) + '</div><div class="lh-s">' + e(sub) + '</div><div class="lh-r">(dalam Rupiah)</div></div>';
};
U.periodeTeks = function () { return 'Untuk periode ' + tglP(U.ui.dari) + ' s.d. ' + tglP(U.ui.sampai); };
U.cetakHTML = function (html) {
  const p = document.getElementById('print');
  p.innerHTML = html;
  document.body.classList.add('mencetak');
  setTimeout(function () { window.print(); }, 60);
};
window.addEventListener('afterprint', function () { document.body.classList.remove('mencetak'); document.getElementById('print').innerHTML = ''; });

U.csv = function () {
  const tb = document.querySelector('#main table.tbl');
  if (!tb) { U.toast('Halaman ini tidak memiliki tabel untuk diunduh.'); return; }
  const rows = ['sep=;'];
  tb.querySelectorAll('tr').forEach(function (tr) {
    const c = [];
    tr.querySelectorAll('th,td').forEach(function (x) {
      if (x.classList.contains('no-csv')) return;
      let v = x.dataset.v !== undefined ? x.dataset.v : x.textContent.trim().replace(/\s+/g, ' ');
      c.push('"' + String(v).replace(/"/g, '""') + '"');
      const span = +x.getAttribute('colspan') || 1;
      for (let i = 1; i < span; i++) c.push('""');
    });
    rows.push(c.join(';'));
  });
  U.unduh('SAK-HE_' + U.ui.view + '_' + U.ui.sampai + '.csv', '﻿' + rows.join('\r\n'), 'text/csv;charset=utf-8');
};

/* ========== grafik SVG ========== */
U.grafikBatang = function (label, seri, tinggi) {
  const W = 680, Ht = tinggi || 250, pl = 46, pb = 26, pt = 14;
  let max = 0; seri.forEach(function (s) { s.v.forEach(function (v) { if (v > max) max = v; }); });
  if (!max) max = 1;
  const langkah = Math.pow(10, Math.floor(Math.log10(max / 4)));
  const tick = Math.ceil(max / 4 / langkah) * langkah; max = tick * 4;
  const ih = Ht - pb - pt, n = label.length, gw = (W - pl - 8) / n, bw = Math.min(16, (gw - 8) / seri.length);
  let s = '<svg viewBox="0 0 ' + W + ' ' + Ht + '" class="chart" role="img">';
  for (let i = 0; i <= 4; i++) {
    const y = pt + ih - ih * i / 4;
    s += '<line x1="' + pl + '" x2="' + W + '" y1="' + y + '" y2="' + y + '" class="gl"/><text x="' + (pl - 6) + '" y="' + (y + 4) + '" class="ax" text-anchor="end">' + jt(tick * i) + '</text>';
  }
  label.forEach(function (lb, i) {
    const x0 = pl + gw * i + (gw - bw * seri.length) / 2;
    seri.forEach(function (sr, j) {
      const v = Math.max(0, sr.v[i] || 0), h = ih * v / max;
      s += '<rect x="' + (x0 + j * bw) + '" y="' + (pt + ih - h) + '" width="' + (bw - 2) + '" height="' + h + '" rx="2" fill="' + sr.c + '"><title>' + e(sr.n + ' ' + lb + ': Rp' + fmt(sr.v[i])) + '</title></rect>';
    });
    s += '<text x="' + (pl + gw * i + gw / 2) + '" y="' + (Ht - 8) + '" class="ax" text-anchor="middle">' + e(lb) + '</text>';
  });
  s += '</svg><div class="legend">' + seri.map(function (sr) { return '<span><i style="background:' + sr.c + '"></i>' + e(sr.n) + '</span>'; }).join('') + '<span class="mut">dalam juta Rupiah</span></div>';
  return s;
};
U.donat = function (bag) {
  const tot = bag.reduce(function (s, b) { return s + Math.max(0, b.v); }, 0) || 1;
  let a = -Math.PI / 2, s = '<svg viewBox="0 0 120 120" class="donut">';
  bag.forEach(function (b) {
    const sudut = Math.max(0, b.v) / tot * Math.PI * 2;
    if (sudut >= Math.PI * 2 - 1e-6) { s += '<circle cx="60" cy="60" r="44" fill="none" stroke="' + b.c + '" stroke-width="20"/>'; return; }
    const x1 = 60 + 44 * Math.cos(a), y1 = 60 + 44 * Math.sin(a), x2 = 60 + 44 * Math.cos(a + sudut), y2 = 60 + 44 * Math.sin(a + sudut);
    s += '<path d="M' + x1 + ' ' + y1 + 'A44 44 0 ' + (sudut > Math.PI ? 1 : 0) + ' 1 ' + x2 + ' ' + y2 + '" fill="none" stroke="' + b.c + '" stroke-width="20"/>';
    a += sudut;
  });
  s += '</svg><div class="legend col">' + bag.map(function (b) { return '<span><i style="background:' + b.c + '"></i>' + e(b.n) + ' <b>' + pct(b.v, tot) + '</b></span>'; }).join('') + '</div>';
  return s;
};

/* rentang bulan di dalam periode */
U.bulanPeriode = function () {
  const out = [];
  const a = U.ui.dari.split('-').map(Number), b = U.ui.sampai.split('-').map(Number);
  for (let y = a[0], m = a[1]; y < b[0] || (y === b[0] && m <= b[1]); m++) {
    if (m > 12) { m = 1; y++; if (y > b[0] || (y === b[0] && m > b[1])) break; }
    const awal = y + '-' + String(m).padStart(2, '0') + '-01';
    const akhir = SK.tglStr(new Date(y, m, 0));
    out.push({ y: y, m: m, dari: awal < U.ui.dari ? U.ui.dari : awal, sampai: akhir > U.ui.sampai ? U.ui.sampai : akhir, lb: SK.BLN[m - 1] });
  }
  return out;
};

/* ================= DASBOR ================= */
U.V.beranda = function () {
  const st = U.st, H = U.H, d = U.ui.dari, s = U.ui.sampai;
  const lr = SK.labaRugi(H, st, d, s);
  const sal = SK.saldoPer(H, st, s);
  const pos = SK.posisi(H, st, s);
  const kas = st.coa.filter(function (a) { return a.kas; }).reduce(function (t, a) { return t + (sal[a.kode] || 0); }, 0);
  const ar = SK.posisiFaktur(H.ar, s).filter(function (f) { return f.sisa; });
  const ap = SK.posisiFaktur(H.ap, s).filter(function (f) { return f.sisa; });
  const arTot = ar.reduce(function (t, f) { return t + f.sisa; }, 0), arLewat = ar.filter(function (f) { return f.lewat > 0; }).reduce(function (t, f) { return t + f.sisa; }, 0);
  const apTot = ap.reduce(function (t, f) { return t + f.sisa; }, 0), ap7 = ap.filter(function (f) { return f.lewat > -8; }).reduce(function (t, f) { return t + f.sisa; }, 0);
  const kpi = function (lbl, v, sub, warna) { return '<div class="kpi ' + (warna || '') + '"><span>' + lbl + '</span><b>Rp ' + jt(v) + ' jt</b><small>' + sub + '</small></div>'; };
  let h = '<div class="kpis">' +
    kpi('Pendapatan', lr.pendapatan, 'periode berjalan', 'k1') +
    kpi('Laba bruto', lr.labaBruto, 'margin ' + pct(lr.labaBruto, lr.pendapatan), 'k2') +
    kpi('Laba sebelum pajak', lr.lsbp, 'margin ' + pct(lr.lsbp, lr.pendapatan), 'k3') +
    kpi('Kas & bank', kas, 'per ' + tgl(s), 'k4') +
    kpi('Piutang usaha', arTot, 'lewat jatuh tempo Rp ' + jt(arLewat) + ' jt', 'k5') +
    kpi('Utang usaha', apTot, 'jatuh tempo ≤ 7 hari Rp ' + jt(ap7) + ' jt', 'k6') + '</div>';
  const bl = U.bulanPeriode();
  const pdp = [], beban = [], laba = [];
  bl.forEach(function (b) { const x = SK.labaRugi(H, st, b.dari, b.sampai); pdp.push(x.pendapatan); beban.push(x.pendapatan - x.laba); laba.push(x.laba); });
  h += '<div class="grid g2"><div class="card"><h3>Pendapatan & beban per bulan</h3>' + U.grafikBatang(bl.map(function (b) { return b.lb; }), [{ n: 'Pendapatan', c: '#1f6feb', v: pdp }, { n: 'Total beban', c: '#f2b544', v: beban }, { n: 'Laba', c: '#2aa58a', v: laba }]) + '</div>';
  const pb = lr.perAkun['4101'] || 0, pj = lr.perAkun['4201'] || 0;
  h += '<div class="card"><h3>Komposisi pendapatan</h3><div class="donut-w">' + U.donat([{ n: 'Penjualan barang', v: pb, c: '#1f6feb' }, { n: 'Jasa instalasi & pemeliharaan', v: pj, c: '#2aa58a' }]) + '</div>';
  /* rasio */
  const ca = pos.al, cl = pos.ljp;
  const hari = Math.max(1, (new Date(s) - new Date(d)) / 864e5 + 1);
  h += '<h3 class="mt">Rasio keuangan</h3><table class="mini"><tr><td>Rasio lancar</td><td class="n">' + (cl ? (ca / cl).toFixed(2) + '×' : '–') + '</td></tr>' +
    '<tr><td>Rasio cepat</td><td class="n">' + (cl ? ((ca - (pos.pos.pers || 0)) / cl).toFixed(2) + '×' : '–') + '</td></tr>' +
    '<tr><td>Utang terhadap ekuitas</td><td class="n">' + (pos.ekuitas ? (pos.liab / pos.ekuitas).toFixed(2) + '×' : '–') + '</td></tr>' +
    '<tr><td>Rata-rata umur piutang (DSO)</td><td class="n">' + (lr.pendapatan ? R(arTot / (lr.pendapatan * 1.11) * hari) + ' hari' : '–') + '</td></tr>' +
    '<tr><td>Rata-rata umur persediaan (DIO)</td><td class="n">' + (lr.bpp ? R((pos.pos.pers || 0) / lr.bpp * hari) + ' hari' : '–') + '</td></tr></table></div></div>';
  /* umur piutang + top pelanggan */
  const em = {}; SK.EMBER.forEach(function (x) { em[x[0]] = 0; });
  ar.forEach(function (f) { em[SK.ember(f.lewat)] += f.sisa; });
  const emMax = Math.max.apply(null, SK.EMBER.map(function (x) { return em[x[0]]; }).concat([1]));
  h += '<div class="grid g3"><div class="card"><h3>Umur piutang per ' + tgl(s) + '</h3>' + SK.EMBER.map(function (x, i) {
    return '<div class="hbar"><span>' + x[1] + '</span><div><i style="width:' + (em[x[0]] / emMax * 100) + '%;background:' + ['#2aa58a', '#7cc4a8', '#f2b544', '#ef8a3c', '#d64545'][i] + '"></i></div><b>' + jt(em[x[0]]) + '</b></div>';
  }).join('') + '<p class="mut kecil">dalam juta Rupiah · <a href="#/piutang">rincian</a></p></div>';
  const top = {};
  H.docs.forEach(function (x) { if (x.jenis === 'JUAL' && x.tgl >= d && x.tgl <= s) top[x.mitra] = (top[x.mitra] || 0) + H.info[x.id].tot.dpp; });
  const topL = Object.keys(top).sort(function (a, b) { return top[b] - top[a]; }).slice(0, 6);
  h += '<div class="card"><h3>Pelanggan terbesar</h3><table class="mini">' + topL.map(function (k) { return '<tr><td>' + e(SK.mitraNama(st, 'p', k)) + '</td><td class="n">' + jt(top[k]) + ' jt</td></tr>'; }).join('') + '</table></div>';
  const tipis = st.barang.filter(function (b) { return H.stok[b.kode] && H.stok[b.kode].qty <= b.min; });
  h += '<div class="card"><h3>Perlu perhatian</h3><ul class="alert">';
  if (tipis.length) tipis.forEach(function (b) { h += '<li class="w">Stok ' + e(b.nama) + ' tinggal ' + H.stok[b.kode].qty + ' ' + e(b.satuan) + ' (min ' + b.min + ')</li>'; });
  ar.filter(function (f) { return f.lewat > 60; }).slice(0, 4).forEach(function (f) { h += '<li class="r">Piutang ' + e(SK.mitraNama(st, 'p', f.mitra)) + ' ' + e(f.no) + ' lewat ' + f.lewat + ' hari (Rp ' + fmt(f.sisa) + ')</li>'; });
  ap.filter(function (f) { return f.lewat > -8; }).slice(0, 4).forEach(function (f) { h += '<li>Utang ' + e(SK.mitraNama(st, 's', f.mitra)) + ' jatuh tempo ' + tgl(f.jt) + ' (Rp ' + fmt(f.sisa) + ')</li>'; });
  if (H.warn.length) h += '<li class="r">' + H.warn.length + ' peringatan sistem: ' + e(H.warn[0]) + '</li>';
  if (Math.abs(pos.selisih) > 0) h += '<li class="r">Neraca tidak seimbang: selisih ' + fmt(pos.selisih) + '</li>';
  else h += '<li class="g">Neraca seimbang · subledger piutang, utang & persediaan cocok dengan buku besar</li>';
  h += '</ul></div></div>';
  /* transaksi terakhir */
  const akhir = st.dokumen.filter(function (x) { return x.tgl <= s; }).sort(function (a, b) { return a.tgl < b.tgl ? 1 : a.tgl > b.tgl ? -1 : (a.no < b.no ? 1 : -1); }).slice(0, 8);
  h += '<div class="card"><h3>Transaksi terakhir</h3><table class="tbl"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>Jenis</th><th>Keterangan</th><th class="n">Nilai</th></tr></thead><tbody>' +
    akhir.map(function (x) { return '<tr class="klik" data-act="lihat" data-id="' + x.id + '"><td>' + tgl(x.tgl) + '</td><td>' + e(x.no) + '</td><td>' + SK.JENIS[x.jenis].n + '</td><td>' + e(x.ket) + '</td>' + td(SK.nilaiDok(x)) + '</tr>'; }).join('') + '</tbody></table></div>';
  return h;
};

/* ================= DAFTAR JURNAL ================= */
U.V.jurnal = function () {
  const H = U.H, p = U.ui.p;
  const q = (p.qj || '').toLowerCase(), jn = p.jj || '';
  const per = {}, urut = [];
  H.J.forEach(function (l) {
    if (l.tgl < U.ui.dari || l.tgl > U.ui.sampai) return;
    if (jn && l.jenis !== jn) return;
    if (!per[l.id]) { per[l.id] = []; urut.push(l.id); }
    per[l.id].push(l);
  });
  const ids = urut.filter(function (id) {
    if (!q) return true;
    return per[id].some(function (l) { return (l.no + ' ' + l.ket + ' ' + l.akun + ' ' + U.akunNama(l.akun)).toLowerCase().indexOf(q) >= 0; });
  });
  const batas = p.jlim || 150;
  let D = 0, K = 0;
  ids.forEach(function (id) { per[id].forEach(function (l) { D += l.d; K += l.k; }); });
  let h = '<div class="bar"><input type="search" placeholder="Cari no. bukti, akun, keterangan…" data-p="qj" value="' + e(p.qj || '') + '">' +
    '<select data-p="jj"><option value="">Semua jenis</option>' + Object.keys(SK.JENIS).map(function (k) { return '<option value="' + k + '"' + (k === jn ? ' selected' : '') + '>' + SK.JENIS[k].n + '</option>'; }).join('') + '</select>' +
    '<span class="mut">' + ids.length + ' voucher · Debit ' + fmt(D) + ' · Kredit ' + fmt(K) + (D === K ? ' <b class="ok">seimbang</b>' : ' <b class="bad">tidak seimbang</b>') + '</span></div>';
  h += '<div class="card p0"><table class="tbl jurnal"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>Akun</th><th>Keterangan</th><th class="n">Debit</th><th class="n">Kredit</th></tr></thead><tbody>';
  ids.slice(0, batas).forEach(function (id) {
    per[id].forEach(function (l, i) {
      h += '<tr class="' + (i === 0 ? 'v1' : '') + '"><td>' + (i === 0 ? tgl(l.tgl) : '') + '</td><td>' + (i === 0 ? '<a href="#" data-act="lihat" data-id="' + id + '">' + e(l.no) + '</a>' : '') + '</td><td class="' + (l.k ? 'ind' : '') + '"><a href="#/bb/' + l.akun + '">' + l.akun + '</a> ' + e(U.akunNama(l.akun)) + '</td><td>' + e(l.ket) + '</td>' + td(l.d) + td(l.k) + '</tr>';
    });
  });
  h += '</tbody></table></div>';
  if (ids.length > batas) h += '<p class="tengah"><button class="btn" data-act="lebih" data-k="jlim" data-n="' + (batas + 300) + '">Tampilkan lebih banyak (' + (ids.length - batas) + ' voucher lagi)</button></p>';
  return h;
};

/* ================= BUKU BESAR ================= */
U.V.bb = function () {
  const st = U.st, H = U.H;
  const kode = U.ui.arg || st.coa[1].kode;
  const a = H.akun[kode];
  if (!a) return '<div class="card">Akun tidak ditemukan.</div>';
  const sAwal = SK.saldoPer(H, st, SK.tambahHari(U.ui.dari, -1))[kode] || 0;
  const normalD = a.tipe === 'A' || a.tipe === 'X';
  let saldo = sAwal, D = 0, K = 0;
  const L = H.J.filter(function (l) { return l.akun === kode && l.tgl >= U.ui.dari && l.tgl <= U.ui.sampai; });
  let h = '<div class="bar"><select data-act="pilihbb" class="lebar">' + U.akunOpsi(kode) + '</select><span class="mut">Saldo normal ' + (normalD ? 'debit' : 'kredit') + ' · ' + SK.LAP[a.lap].n + '</span></div>';
  h += U.kepalaLap('Buku Besar ' + a.kode + ' – ' + a.nama, U.periodeTeks());
  h += '<div class="card p0"><table class="tbl"><thead><tr><th>Tanggal</th><th>No. bukti</th><th>Keterangan</th><th>Mitra</th><th class="n">Debit</th><th class="n">Kredit</th><th class="n">Saldo</th></tr></thead><tbody>';
  const tampil = function (v) { return normalD ? v : -v; };
  h += '<tr class="sub"><td>' + tgl(U.ui.dari) + '</td><td></td><td>Saldo awal</td><td></td><td></td><td></td>' + td(tampil(saldo)) + '</tr>';
  L.forEach(function (l) {
    saldo += l.d - l.k; D += l.d; K += l.k;
    const mn = l.mitra ? (SK.mitraNama(st, 'p', l.mitra) !== l.mitra ? SK.mitraNama(st, 'p', l.mitra) : SK.mitraNama(st, 's', l.mitra)) : '';
    h += '<tr><td>' + tgl(l.tgl) + '</td><td><a href="#" data-act="lihat" data-id="' + l.id + '">' + e(l.no) + '</a></td><td>' + e(l.ket) + '</td><td>' + e(mn) + '</td>' + td(l.d) + td(l.k) + td(tampil(saldo)) + '</tr>';
  });
  h += '</tbody><tfoot><tr><td colspan="4">Jumlah mutasi & saldo akhir</td>' + td(D) + td(K) + td(tampil(saldo)) + '</tr></tfoot></table></div>';
  return h;
};

/* ================= NERACA SALDO ================= */
U.V.tb = function () {
  const rows = SK.neracaSaldo(U.H, U.st, U.ui.dari, U.ui.sampai);
  const sp = function (v) { return v >= 0 ? [v, 0] : [0, -v]; };
  let t = [0, 0, 0, 0, 0, 0];
  let h = U.kepalaLap('Neraca Saldo', U.periodeTeks()) + '<div class="card p0"><table class="tbl"><thead><tr><th rowspan="2">Kode</th><th rowspan="2">Nama akun</th><th colspan="2" class="c">Saldo awal</th><th colspan="2" class="c">Mutasi</th><th colspan="2" class="c">Saldo akhir</th></tr><tr><th class="n">Debit</th><th class="n">Kredit</th><th class="n">Debit</th><th class="n">Kredit</th><th class="n">Debit</th><th class="n">Kredit</th></tr></thead><tbody>';
  rows.forEach(function (r) {
    if (!r.awal && !r.d && !r.k && !U.ui.p.nol) return;
    const a = sp(r.awal), z = sp(r.akhir);
    t[0] += a[0]; t[1] += a[1]; t[2] += r.d; t[3] += r.k; t[4] += z[0]; t[5] += z[1];
    h += '<tr><td><a href="#/bb/' + r.kode + '">' + r.kode + '</a></td><td>' + e(r.nama) + '</td>' + td(a[0]) + td(a[1]) + td(r.d) + td(r.k) + td(z[0]) + td(z[1]) + '</tr>';
  });
  h += '</tbody><tfoot><tr><td colspan="2">Jumlah ' + (t[4] === t[5] ? '<b class="ok">✓ seimbang</b>' : '<b class="bad">tidak seimbang</b>') + '</td>' + t.map(function (v) { return td(v); }).join('') + '</tr></tfoot></table></div>' +
    '<label class="cek"><input type="checkbox" data-p="nol"' + (U.ui.p.nol ? ' checked' : '') + '> Tampilkan akun bersaldo nol</label>';
  return h;
};

/* ================= LAPORAN POSISI KEUANGAN ================= */
U.V.posisi = function () {
  const st = U.st, H = U.H;
  const A = SK.posisi(H, st, U.ui.sampai);
  const B = SK.posisi(H, st, null);
  const awalTh = (st.perusahaan.tahun - 1) + '-12-31';
  const rinci = U.ui.p.rinci;
  const baris = function (lbl, k) {
    let h = '<tr><td class="ind">' + e(lbl) + '</td>' + td(A.pos[k]) + td(B.pos[k]) + '</tr>';
    if (rinci) st.coa.filter(function (a) { return a.lap === k; }).forEach(function (a) {
      if (!A.perAkun[a.kode] && !B.perAkun[a.kode]) return;
      h += '<tr class="rinci"><td class="ind2"><a href="#/bb/' + a.kode + '">' + a.kode + '</a> ' + e(a.nama) + '</td>' + td(A.perAkun[a.kode]) + td(B.perAkun[a.kode]) + '</tr>';
    });
    return h;
  };
  const sub = function (lbl, a, b, cls) { return '<tr class="' + (cls || 'sub') + '"><td>' + e(lbl) + '</td>' + td(a) + td(b) + '</tr>'; };
  const hd = function (lbl) { return '<tr class="hd"><td colspan="3">' + e(lbl) + '</td></tr>'; };
  let h = U.kepalaLap('Laporan Posisi Keuangan', 'Per ' + tglP(U.ui.sampai) + ' dan 31 Desember ' + (st.perusahaan.tahun - 1));
  h += '<div class="card p0 lap"><table class="tbl lapk"><thead><tr><th></th><th class="n">' + tgl(U.ui.sampai) + '</th><th class="n">' + tgl(awalTh) + '</th></tr></thead><tbody>';
  h += hd('ASET') + hd('Aset lancar');
  ['kas', 'piut', 'pers', 'pjkdm', 'bdm'].forEach(function (k) { h += baris(SK.LAP[k].n, k); });
  h += sub('Jumlah aset lancar', A.al, B.al) + hd('Aset tidak lancar') + baris('Aset tetap - neto', 'at') + sub('Jumlah aset tidak lancar', A.atl, B.atl) + sub('JUMLAH ASET', A.aset, B.aset, 'tot');
  h += hd('LIABILITAS DAN EKUITAS') + hd('Liabilitas jangka pendek');
  ['uu', 'upjk', 'akr'].forEach(function (k) { h += baris(SK.LAP[k].n, k); });
  h += sub('Jumlah liabilitas jangka pendek', A.ljp, B.ljp) + hd('Liabilitas jangka panjang') + baris(SK.LAP.ubank.n, 'ubank') + sub('Jumlah liabilitas jangka panjang', A.ljpj, B.ljpj) + sub('Jumlah liabilitas', A.liab, B.liab);
  h += hd('Ekuitas') + baris('Modal saham', 'modal') + baris('Saldo laba awal & penyesuaian', 'sl') + '<tr><td class="ind">Laba tahun berjalan</td>' + td(A.labaBerjalan) + td(0) + '</tr>' + sub('Jumlah ekuitas', A.ekuitas, B.ekuitas) + sub('JUMLAH LIABILITAS DAN EKUITAS', A.liab + A.ekuitas, B.liab + B.ekuitas, 'tot');
  h += '</tbody></table></div><div class="bar"><label class="cek"><input type="checkbox" data-p="rinci"' + (rinci ? ' checked' : '') + '> Tampilkan rincian akun</label>' +
    (A.selisih ? '<b class="bad">Selisih ' + fmt(A.selisih) + '</b>' : '<b class="ok">✓ Aset = Liabilitas + Ekuitas</b>') + '</div>';
  return h;
};

/* ================= LABA RUGI (format PSAK 118) ================= */
U.V.labarugi = function () {
  const st = U.st, H = U.H;
  const bulanan = U.ui.p.lrb;
  const kol = bulanan ? U.bulanPeriode() : [];
  const total = SK.labaRugi(H, st, U.ui.dari, U.ui.sampai);
  const X = kol.map(function (b) { return SK.labaRugi(H, st, b.dari, b.sampai); });
  const rinci = U.ui.p.rinci;
  const tds = function (f) { return X.map(function (x) { return td(f(x)); }).join('') + td(f(total), 'b'); };
  const baris = function (lbl, f, cls, lap, tanda) {
    let h = '<tr class="' + (cls || '') + '"><td class="' + (cls ? '' : 'ind') + '">' + e(lbl) + '</td>' + tds(f) + '</tr>';
    if (rinci && lap) st.coa.filter(function (a) { return a.lap === lap; }).forEach(function (a) {
      if (!total.perAkun[a.kode]) return;
      h += '<tr class="rinci"><td class="ind2"><a href="#/bb/' + a.kode + '">' + a.kode + '</a> ' + e(a.nama) + '</td>' + tds(function (x) { return (x.perAkun[a.kode] || 0) * tanda; }) + '</tr>';
    });
    return h;
  };
  let h = U.kepalaLap('Laporan Laba Rugi dan Penghasilan Komprehensif Lain', U.periodeTeks());
  h += '<div class="card p0 lap' + (bulanan ? ' scroll' : '') + '"><table class="tbl lapk"><thead><tr><th></th>' + kol.map(function (b) { return '<th class="n">' + b.lb + '</th>'; }).join('') + '<th class="n">Jumlah</th></tr></thead><tbody>';
  h += '<tr class="kat"><td colspan="' + (kol.length + 2) + '">Kategori operasi</td></tr>';
  h += baris('Pendapatan', function (x) { return x.pendapatan; }, '', 'pdp', 1);
  h += baris('Beban pokok pendapatan', function (x) { return -x.bpp; }, '', 'bpp', 1);
  h += baris('Laba bruto', function (x) { return x.labaBruto; }, 'sub');
  h += baris('Beban penjualan', function (x) { return -x.bjual; }, '', 'bjual', 1);
  h += baris('Beban umum dan administrasi', function (x) { return -x.bum; }, '', 'bum', 1);
  h += baris('Pendapatan (beban) operasi lain', function (x) { return x.plain; }, '', 'plain', 1);
  h += baris('Laba usaha', function (x) { return x.labaUsaha; }, 'sub');
  h += '<tr class="kat"><td colspan="' + (kol.length + 2) + '">Kategori investasi</td></tr>';
  h += baris('Pendapatan jasa giro', function (x) { return x.pinv; }, '', 'pinv', 1);
  h += baris('Laba sebelum pendanaan dan pajak penghasilan', function (x) { return x.lsbpp; }, 'sub');
  h += '<tr class="kat"><td colspan="' + (kol.length + 2) + '">Kategori pendanaan</td></tr>';
  h += baris('Beban bunga pinjaman', function (x) { return -x.bkeu; }, '', 'bkeu', 1);
  h += baris('Laba sebelum pajak penghasilan', function (x) { return x.lsbp; }, 'sub');
  h += baris('Beban pajak penghasilan', function (x) { return -x.pph; }, '', 'pph', 1);
  h += baris('LABA PERIODE BERJALAN', function (x) { return x.laba; }, 'tot');
  h += baris('Penghasilan komprehensif lain', function () { return 0; });
  h += baris('TOTAL PENGHASILAN KOMPREHENSIF', function (x) { return x.laba; }, 'tot');
  h += '</tbody></table></div><div class="bar"><label class="cek"><input type="checkbox" data-p="lrb"' + (bulanan ? ' checked' : '') + '> Kolom per bulan</label><label class="cek"><input type="checkbox" data-p="rinci"' + (rinci ? ' checked' : '') + '> Tampilkan rincian akun</label>' +
    '<span class="mut">Struktur kategori operasi–investasi–pendanaan dengan subtotal laba usaha mengikuti PSAK 118.</span></div>';
  return h;
};

/* ================= PERUBAHAN EKUITAS ================= */
U.V.ekuitas = function () {
  const st = U.st, H = U.H;
  const s0 = SK.saldoPer(H, st, SK.tambahHari(U.ui.dari, -1));
  const s1 = SK.saldoPer(H, st, U.ui.sampai);
  const thAwal = SK.tahunAwal(st);
  const lb0 = U.ui.dari > thAwal ? SK.labaRugi(H, st, thAwal, SK.tambahHari(U.ui.dari, -1)).laba : 0;
  const lr = SK.labaRugi(H, st, U.ui.dari, U.ui.sampai);
  const modal0 = -(s0['3101'] || 0), modal1 = -(s1['3101'] || 0);
  const sl0 = -(s0['3201'] || 0) + lb0, slMut = -(s1['3201'] || 0) + (s0['3201'] || 0);
  const sl1 = sl0 + lr.laba + slMut;
  let h = U.kepalaLap('Laporan Perubahan Ekuitas', U.periodeTeks());
  h += '<div class="card p0 lap"><table class="tbl lapk"><thead><tr><th></th><th class="n">Modal saham</th><th class="n">Saldo laba</th><th class="n">Jumlah ekuitas</th></tr></thead><tbody>';
  const r = function (lbl, a, b, cls) { return '<tr class="' + (cls || '') + '"><td>' + e(lbl) + '</td>' + td(a) + td(b) + td(a + b) + '</tr>'; };
  h += r('Saldo per ' + tglP(SK.tambahHari(U.ui.dari, -1)), modal0, sl0, 'sub');
  h += r('Setoran (penarikan) modal', modal1 - modal0, 0);
  h += r('Laba periode berjalan', 0, lr.laba);
  h += r('Dividen & penyesuaian saldo laba', 0, slMut);
  h += r('Saldo per ' + tglP(U.ui.sampai), modal1, sl1, 'tot');
  h += '</tbody></table></div>';
  return h;
};

/* ================= ARUS KAS (metode langsung) ================= */
U.V.aruskas = function () {
  const r = SK.arusKas(U.H, U.st, U.ui.dari, U.ui.sampai);
  const row = function (k) { return '<tr><td class="ind">' + SK.AK[k][1] + '</td>' + td(r.kat[k]) + '</tr>'; };
  const g = function (grp) { return Object.keys(SK.AK).filter(function (k) { return SK.AK[k][0] === grp && (r.kat[k] || grp === 'op'); }).map(row).join(''); };
  let h = U.kepalaLap('Laporan Arus Kas', U.periodeTeks());
  h += '<div class="card p0 lap"><table class="tbl lapk"><tbody>';
  h += '<tr class="hd"><td colspan="2">Arus kas dari aktivitas operasi</td></tr>' + g('op') + '<tr class="sub"><td>Kas neto dari aktivitas operasi</td>' + td(r.op) + '</tr>';
  h += '<tr class="hd"><td colspan="2">Arus kas dari aktivitas investasi</td></tr>' + g('inv') + '<tr class="sub"><td>Kas neto dari aktivitas investasi</td>' + td(r.inv) + '</tr>';
  h += '<tr class="hd"><td colspan="2">Arus kas dari aktivitas pendanaan</td></tr>' + g('pd') + '<tr class="sub"><td>Kas neto dari aktivitas pendanaan</td>' + td(r.pd) + '</tr>';
  h += '<tr class="sub"><td>Kenaikan (penurunan) neto kas dan setara kas</td>' + td(r.naik) + '</tr>';
  h += '<tr><td>Kas dan setara kas awal periode</td>' + td(r.kasAwal) + '</tr><tr class="tot"><td>KAS DAN SETARA KAS AKHIR PERIODE</td>' + td(r.kasAkhir) + '</tr>';
  h += '</tbody></table></div><div class="bar">' + (r.selisih ? '<b class="bad">Selisih rekonsiliasi ' + fmt(r.selisih) + '</b>' : '<b class="ok">✓ Cocok dengan saldo kas & bank di buku besar</b>') +
    '<span class="mut">Metode langsung: setiap voucher kas diklasifikasikan menurut akun lawannya. Sesuai PSAK 118, bunga yang dibayar disajikan dalam aktivitas pendanaan dan jasa giro dalam aktivitas investasi.</span></div>';
  return h;
};
})();
