/* SAK-HE — mesin akuntansi: posting dokumen → jurnal, persediaan (rata-rata bergerak), subledger, laporan */
(function () {
'use strict';
const SK = window.SK = window.SK || {};
const R = Math.round;

SK.ppn = function (dpp, aktif) {
  if (!aktif) return { dppnl: 0, ppn: 0 };
  const dppnl = R(dpp * 11 / 12);            /* DPP nilai lain 11/12 (PMK 131/2024) */
  return { dppnl: dppnl, ppn: R(dppnl * 12 / 100) };
};
SK.netBaris = function (it) { return R((+it.qty || 0) * (+it.harga || 0) * (1 - (+it.disk || 0) / 100)); };
SK.totJual = function (doc) {
  let b = 0, j = 0;
  (doc.items || []).forEach(function (it) { const n = SK.netBaris(it); if (it.t === 'J') j += n; else b += n; });
  const dpp = b + j, p = SK.ppn(dpp, doc.ppn);
  return { barang: b, jasa: j, dpp: dpp, dppnl: p.dppnl, ppn: p.ppn, total: dpp + p.ppn };
};
SK.totBeli = function (doc) {
  let b = 0, a = 0;
  (doc.items || []).forEach(function (it) { if (it.t === 'A') a += R(+it.jumlah || 0); else b += SK.netBaris(it); });
  const dpp = b + a, p = SK.ppn(dpp, doc.ppn);
  return { barang: b, biaya: a, dpp: dpp, dppnl: p.dppnl, ppn: p.ppn, total: dpp + p.ppn };
};
SK.totAlok = function (doc) { return (doc.alok || []).reduce(function (s, a) { return s + R(+a.jumlah || 0); }, 0); };
SK.totKas = function (doc) { return (doc.baris || []).reduce(function (s, b) { return s + R(+b.jumlah || 0); }, 0); };
SK.totJU = function (doc) {
  let d = 0, k = 0;
  (doc.baris || []).forEach(function (b) { d += R(+b.d || 0); k += R(+b.k || 0); });
  return { d: d, k: k };
};
SK.nilaiDok = function (doc) {
  switch (doc.jenis) {
    case 'JUAL': return SK.totJual(doc).total;
    case 'BELI': return SK.totBeli(doc).total;
    case 'TERIMA': case 'BAYAR': return SK.totAlok(doc);
    case 'KAS': return SK.totKas(doc);
    default: return SK.totJU(doc).d;
  }
};

const URUT = { BELI: 1, JU: 2, KAS: 3, JUAL: 4, TERIMA: 5, BAYAR: 6, PENY: 9 };
SK.JENIS = {
  JUAL: { n: 'Penjualan', pref: 'INV' }, BELI: { n: 'Pembelian', pref: 'PB' },
  TERIMA: { n: 'Penerimaan Piutang', pref: 'PP' }, BAYAR: { n: 'Pembayaran Utang', pref: 'PU' },
  KAS: { n: 'Kas & Bank', pref: 'BKK' }, JU: { n: 'Jurnal Umum', pref: 'JU' }, PENY: { n: 'Penyusutan', pref: 'JP' }
};

SK.nomorBaru = function (st, jenis, tgl, arah) {
  let pref = SK.JENIS[jenis].pref;
  if (jenis === 'KAS') pref = arah === 'M' ? 'BKM' : 'BKK';
  const awal = pref + '/' + tgl.slice(0, 4) + '/' + tgl.slice(5, 7) + '/';
  let max = 0;
  st.dokumen.forEach(function (d) { if (d.no && d.no.indexOf(awal) === 0) { const n = parseInt(d.no.slice(awal.length), 10); if (n > max) max = n; } });
  return awal + String(max + 1).padStart(3, '0');
};

/* penyusutan garis lurus bulanan, satu jurnal per bulan */
SK.dokPenyusutan = function (st) {
  const th = st.perusahaan.tahun, out = [];
  const akum = {};
  st.aset.forEach(function (a) { akum[a.kode] = +a.akumAwal || 0; });
  for (let m = 1; m <= 12; m++) {
    const akhir = new Date(th, m, 0);
    const tgl = SK.tglStr(akhir);
    const baris = [], detail = [];
    st.aset.forEach(function (a) {
      if (a.tgl > tgl || a.dilepas && a.dilepas < tgl.slice(0, 8) + '01') return;
      const k = SK.KELOMPOK[a.kel]; if (!k) return;
      const pokok = a.harga - (+a.residu || 0);
      const per = R(pokok / a.umur);
      const sisa = pokok - akum[a.kode];
      const x = Math.min(per, sisa);
      if (x <= 0) return;
      akum[a.kode] += x;
      detail.push({ kode: a.kode, jumlah: x });
      baris.push({ akun: k.beban, ket: 'Penyusutan ' + a.nama, d: x, k: 0 });
      baris.push({ akun: k.akum, ket: 'Penyusutan ' + a.nama, d: 0, k: x });
    });
    if (baris.length) out.push({ id: 'peny-' + m, jenis: 'PENY', no: 'JP/' + th + '/' + String(m).padStart(2, '0'), tgl: tgl, ket: 'Penyusutan aset tetap bulan ' + SK.BULAN[m - 1] + ' ' + th, baris: baris, detail: detail, auto: true });
  }
  return out;
};
SK.BULAN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
SK.BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

SK.hitung = function (st) {
  const akun = {}; st.coa.forEach(function (a) { akun[a.kode] = a; });
  const jasaM = {}; st.jasa.forEach(function (j) { jasaM[j.kode] = j; });
  const brgM = {}; st.barang.forEach(function (b) { brgM[b.kode] = b; });
  const J = [], warn = [], info = {};
  const stok = {}, kartu = {};
  st.barang.forEach(function (b) {
    const q = +b.qtyAwal || 0;
    stok[b.kode] = { qty: q, nilai: R(q * (+b.hppAwal || 0)), avg: +b.hppAwal || +b.beli || 0 };
    kartu[b.kode] = [];
  });
  const ar = {}, ap = {};
  st.pelanggan.forEach(function (p) { (p.saldoAwal || []).forEach(function (s) { ar[s.no] = { no: s.no, tgl: s.tgl, jt: s.jt, mitra: p.kode, jumlah: R(s.jumlah), jasa: R(s.jasa || 0), bayar: [], awal: true }; }); });
  st.pemasok.forEach(function (p) { (p.saldoAwal || []).forEach(function (s) { ap[s.no] = { no: s.no, tgl: s.tgl, jt: s.jt, mitra: p.kode, jumlah: R(s.jumlah), jasa: 0, bayar: [], awal: true }; }); });

  const docs = st.dokumen.concat(SK.dokPenyusutan(st));
  docs.sort(function (a, b) {
    if (a.tgl !== b.tgl) return a.tgl < b.tgl ? -1 : 1;
    if (URUT[a.jenis] !== URUT[b.jenis]) return URUT[a.jenis] - URUT[b.jenis];
    return a.no < b.no ? -1 : a.no > b.no ? 1 : 0;
  });

  docs.forEach(function (d) {
    const L = [];
    const add = function (ak, dd, kk, ket) {
      dd = R(dd || 0); kk = R(kk || 0);
      if (dd < 0) { kk -= dd; dd = 0; }
      if (kk < 0) { dd -= kk; kk = 0; }
      if (!dd && !kk) return;
      if (!akun[ak]) warn.push(d.no + ': akun ' + ak + ' tidak ada di bagan akun');
      L.push({ tgl: d.tgl, no: d.no, jenis: d.jenis, id: d.id, akun: ak, ket: ket || d.ket || '', d: dd, k: kk, mitra: d.mitra || '' });
    };
    const x = { lines: L };
    if (d.jenis === 'JUAL') {
      const t = SK.totJual(d); x.tot = t;
      const kredit = !d.bayar || d.bayar === 'kredit';
      add(kredit ? '1201' : d.bayar, t.total, 0, d.ket);
      const pend = {};
      let hpp = 0;
      d.items.forEach(function (it) {
        const n = SK.netBaris(it);
        const ak = it.t === 'J' ? ((jasaM[it.kode] && jasaM[it.kode].akun) || '4201') : '4101';
        pend[ak] = (pend[ak] || 0) + n;
        if (it.t === 'J') return;
        const s = stok[it.kode];
        if (!s) { warn.push(d.no + ': barang ' + it.kode + ' tidak dikenal'); return; }
        const q = +it.qty || 0;
        let c;
        if (s.qty > 0 && q <= s.qty) c = q === s.qty ? s.nilai : R(s.nilai * q / s.qty);
        else {
          if (s.qty > 0) s.avg = s.nilai / s.qty;
          c = R(s.avg * q);
          warn.push(d.no + ' (' + d.tgl + '): stok ' + it.kode + ' tidak cukup (tersedia ' + s.qty + ', dijual ' + q + ')');
        }
        if (s.qty > 0) s.avg = s.nilai / s.qty;
        s.qty -= q; s.nilai -= c;
        if (s.qty === 0) s.nilai = 0;
        hpp += c;
        kartu[it.kode].push({ tgl: d.tgl, no: d.no, id: d.id, ket: 'Penjualan - ' + mitraNama(st, 'p', d.mitra), masuk: 0, keluar: q, nilaiMasuk: 0, nilaiKeluar: c, qty: s.qty, nilai: s.nilai });
      });
      Object.keys(pend).forEach(function (ak) { add(ak, 0, pend[ak], d.ket); });
      add('2201', 0, t.ppn, 'PPN keluaran ' + d.no);
      if (hpp) { add('5101', hpp, 0, 'HPP ' + d.no); add('1301', 0, hpp, 'HPP ' + d.no); }
      x.hpp = hpp;
      if (kredit) ar[d.no] = { no: d.no, tgl: d.tgl, jt: d.jt || d.tgl, mitra: d.mitra, jumlah: t.total, jasa: t.jasa, bayar: [], id: d.id };
    } else if (d.jenis === 'BELI') {
      const t = SK.totBeli(d); x.tot = t;
      const kredit = !d.bayar || d.bayar === 'kredit';
      d.items.forEach(function (it) {
        if (it.t === 'A') { add(it.akun, +it.jumlah, 0, it.ket || d.ket); return; }
        const n = SK.netBaris(it), q = +it.qty || 0;
        add('1301', n, 0, (brgM[it.kode] ? brgM[it.kode].nama : it.kode) + ' ' + q + ' ' + (brgM[it.kode] ? brgM[it.kode].satuan : ''));
        const s = stok[it.kode];
        if (!s) { warn.push(d.no + ': barang ' + it.kode + ' tidak dikenal'); return; }
        s.qty += q; s.nilai += n;
        if (s.qty > 0) s.avg = s.nilai / s.qty;
        kartu[it.kode].push({ tgl: d.tgl, no: d.no, id: d.id, ket: 'Pembelian - ' + mitraNama(st, 's', d.mitra), masuk: q, keluar: 0, nilaiMasuk: n, nilaiKeluar: 0, qty: s.qty, nilai: s.nilai });
      });
      add('1401', t.ppn, 0, 'PPN masukan ' + (d.noFaktur || d.no));
      add(kredit ? '2101' : d.bayar, 0, t.total, d.ket);
      if (kredit) ap[d.no] = { no: d.no, tgl: d.tgl, jt: d.jt || d.tgl, mitra: d.mitra, jumlah: t.total, jasa: t.biaya, noFaktur: d.noFaktur, bayar: [], id: d.id };
    } else if (d.jenis === 'TERIMA' || d.jenis === 'BAYAR') {
      const tot = SK.totAlok(d), pph = R(+d.pph23 || 0);
      const buku = d.jenis === 'TERIMA' ? ar : ap;
      (d.alok || []).forEach(function (a) {
        const f = buku[a.ref];
        if (!f) { warn.push(d.no + ': faktur ' + a.ref + ' tidak ditemukan'); return; }
        f.bayar.push({ tgl: d.tgl, no: d.no, id: d.id, jumlah: R(+a.jumlah || 0) });
      });
      if (d.jenis === 'TERIMA') {
        add(d.akunKas, tot - pph, 0, d.ket); add('1402', pph, 0, 'PPh 23 dipotong pelanggan'); add('1201', 0, tot, d.ket);
      } else {
        add('2101', tot, 0, d.ket); add(d.akunKas, 0, tot - pph, d.ket); add('2204', 0, pph, 'PPh 23 dipotong atas jasa');
      }
      x.tot = { total: tot, pph: pph, neto: tot - pph };
    } else if (d.jenis === 'KAS') {
      const tot = SK.totKas(d);
      (d.baris || []).forEach(function (b) {
        if (d.arah === 'M') add(b.akun, 0, +b.jumlah, b.ket); else add(b.akun, +b.jumlah, 0, b.ket);
      });
      if (d.arah === 'M') add(d.akunKas, tot, 0, d.ket); else add(d.akunKas, 0, tot, d.ket);
      x.tot = { total: tot };
    } else {
      (d.baris || []).forEach(function (b) { add(b.akun, +b.d, +b.k, b.ket); });
      x.tot = SK.totJU(d);
    }
    let sd = 0, sk = 0; L.forEach(function (l) { sd += l.d; sk += l.k; });
    if (sd !== sk) warn.push(d.no + ': jurnal tidak seimbang (selisih ' + (sd - sk) + ')');
    info[d.id] = x;
    Array.prototype.push.apply(J, L);
  });

  return { J: J, akun: akun, stok: stok, kartu: kartu, ar: Object.keys(ar).map(function (k) { return ar[k]; }), ap: Object.keys(ap).map(function (k) { return ap[k]; }), info: info, docs: docs, warn: warn };
};

function mitraNama(st, t, kode) {
  const l = t === 'p' ? st.pelanggan : st.pemasok;
  const m = l.find(function (x) { return x.kode === kode; });
  return m ? m.nama : (kode || '');
}
SK.mitraNama = mitraNama;

/* ===== agregasi ===== */
SK.tahunAwal = function (st) { return st.perusahaan.tahun + '-01-01'; };

/* saldo (debit positif) per akun: s.d. tanggal (inklusif), opsional sejak tanggal */
SK.saldoPer = function (H, st, sampai, sejak) {
  const s = {};
  st.coa.forEach(function (a) { s[a.kode] = sejak ? 0 : (+st.saldoAwal[a.kode] || 0); });
  H.J.forEach(function (l) {
    if (l.tgl > sampai) return;
    if (sejak && l.tgl < sejak) return;
    s[l.akun] = (s[l.akun] || 0) + l.d - l.k;
  });
  return s;
};

SK.neracaSaldo = function (H, st, dari, sampai) {
  const awal = {}, d = {}, k = {};
  st.coa.forEach(function (a) { awal[a.kode] = +st.saldoAwal[a.kode] || 0; d[a.kode] = 0; k[a.kode] = 0; });
  H.J.forEach(function (l) {
    if (l.tgl > sampai) return;
    if (l.tgl < dari) awal[l.akun] = (awal[l.akun] || 0) + l.d - l.k;
    else { d[l.akun] = (d[l.akun] || 0) + l.d; k[l.akun] = (k[l.akun] || 0) + l.k; }
  });
  return st.coa.map(function (a) {
    return { kode: a.kode, nama: a.nama, tipe: a.tipe, awal: awal[a.kode], d: d[a.kode], k: k[a.kode], akhir: awal[a.kode] + d[a.kode] - k[a.kode] };
  });
};

/* laba rugi (pendapatan positif, beban positif) */
SK.labaRugi = function (H, st, dari, sampai) {
  const pos = {}, perAkun = {};
  Object.keys(SK.LAP).forEach(function (k) { if (SK.LAP[k].g === 'LR') pos[k] = 0; });
  H.J.forEach(function (l) {
    if (l.tgl < dari || l.tgl > sampai) return;
    const a = H.akun[l.akun]; if (!a || (a.tipe !== 'R' && a.tipe !== 'X')) return;
    const v = l.k - l.d; /* kredit positif */
    perAkun[l.akun] = (perAkun[l.akun] || 0) + v;
    pos[a.lap] = (pos[a.lap] || 0) + v;
  });
  const r = {
    pos: pos, perAkun: perAkun,
    pendapatan: pos.pdp, bpp: -pos.bpp, bjual: -pos.bjual, bum: -pos.bum, plain: pos.plain,
    pinv: pos.pinv, bkeu: -pos.bkeu, pph: -pos.pph
  };
  r.labaBruto = r.pendapatan - r.bpp;
  r.labaUsaha = r.labaBruto - r.bjual - r.bum + r.plain;
  r.lsbpp = r.labaUsaha + r.pinv;           /* laba sebelum pendanaan & pajak penghasilan (PSAK 118) */
  r.lsbp = r.lsbpp - r.bkeu;                 /* laba sebelum pajak */
  r.laba = r.lsbp - r.pph;
  return r;
};

SK.posisi = function (H, st, sampai) {
  const s = sampai ? SK.saldoPer(H, st, sampai) : Object.assign({}, st.saldoAwal);
  const pos = {}, perAkun = {};
  let lbr = 0;
  st.coa.forEach(function (a) {
    const v = s[a.kode] || 0;
    if (a.tipe === 'R' || a.tipe === 'X') { lbr -= v; return; }
    const tanda = a.tipe === 'A' ? 1 : -1;
    perAkun[a.kode] = v * tanda;
    pos[a.lap] = (pos[a.lap] || 0) + v * tanda;
  });
  const g = function (keys) { return keys.reduce(function (t, k) { return t + (pos[k] || 0); }, 0); };
  const r = { pos: pos, perAkun: perAkun, labaBerjalan: lbr };
  r.al = g(['kas', 'piut', 'pers', 'pjkdm', 'bdm']);
  r.atl = g(['at']);
  r.aset = r.al + r.atl;
  r.ljp = g(['uu', 'upjk', 'akr']);
  r.ljpj = g(['ubank']);
  r.liab = r.ljp + r.ljpj;
  r.ekuitas = g(['modal', 'sl']) + lbr;
  r.selisih = r.aset - r.liab - r.ekuitas;
  return r;
};

/* arus kas metode langsung: alokasi per voucher berdasarkan akun lawan */
SK.arusKas = function (H, st, dari, sampai) {
  const kat = {}; Object.keys(SK.AK).forEach(function (k) { kat[k] = 0; });
  const perV = {};
  H.J.forEach(function (l) { if (l.tgl >= dari && l.tgl <= sampai) (perV[l.id] = perV[l.id] || []).push(l); });
  const katAkun = function (a) { return a.ak || (SK.LAP[a.lap] && SK.LAP[a.lap].ak) || 'op_lain'; };
  Object.keys(perV).forEach(function (id) {
    const L = perV[id];
    let kasNet = 0;
    L.forEach(function (l) { const a = H.akun[l.akun]; if (a && a.kas) kasNet += l.d - l.k; });
    const non = L.filter(function (l) { const a = H.akun[l.akun]; return !(a && a.kas); });
    if (!non.length) return;
    if (!L.some(function (l) { const a = H.akun[l.akun]; return a && a.kas; })) return;
    let utama = null, besar = -1;
    non.forEach(function (l) { const a = H.akun[l.akun]; if (a && !a.pot && Math.abs(l.k - l.d) > besar) { besar = Math.abs(l.k - l.d); utama = katAkun(a); } });
    non.forEach(function (l) {
      const a = H.akun[l.akun] || {};
      const c = a.pot && utama ? utama : katAkun(a);
      kat[c] = (kat[c] || 0) + (l.k - l.d);
    });
  });
  const sum = function (g) { return Object.keys(SK.AK).filter(function (k) { return SK.AK[k][0] === g; }).reduce(function (t, k) { return t + kat[k]; }, 0); };
  const hariSebelum = SK.tambahHari(dari, -1);
  const kasAkun = st.coa.filter(function (a) { return a.kas; }).map(function (a) { return a.kode; });
  const sAwal = SK.saldoPer(H, st, hariSebelum), sAkhir = SK.saldoPer(H, st, sampai);
  const kasAwal = kasAkun.reduce(function (t, k) { return t + (sAwal[k] || 0); }, 0);
  const kasAkhir = kasAkun.reduce(function (t, k) { return t + (sAkhir[k] || 0); }, 0);
  const r = { kat: kat, op: sum('op'), inv: sum('inv'), pd: sum('pd'), kasAwal: kasAwal, kasAkhir: kasAkhir };
  r.naik = r.op + r.inv + r.pd;
  r.selisih = kasAwal + r.naik - kasAkhir;
  return r;
};

/* subledger piutang/utang per tanggal */
SK.posisiFaktur = function (list, sampai, kecualiId) {
  return list.filter(function (f) { return f.tgl <= sampai; }).map(function (f) {
    const dibayar = f.bayar.filter(function (b) { return b.tgl <= sampai && b.id !== kecualiId; }).reduce(function (s, b) { return s + b.jumlah; }, 0);
    const sisa = f.jumlah - dibayar;
    const umur = Math.floor((new Date(sampai) - new Date(f.jt)) / 864e5);
    return Object.assign({}, f, { dibayar: dibayar, sisa: sisa, lewat: umur });
  });
};
SK.EMBER = [['bjt', 'Belum jatuh tempo'], ['b30', '1–30 hari'], ['b60', '31–60 hari'], ['b90', '61–90 hari'], ['b90p', '> 90 hari']];
SK.ember = function (lewat) { return lewat <= 0 ? 'bjt' : lewat <= 30 ? 'b30' : lewat <= 60 ? 'b60' : lewat <= 90 ? 'b90' : 'b90p'; };

/* register aset per tanggal */
SK.registerAset = function (H, st, dari, sampai) {
  const per = {};
  H.docs.forEach(function (d) {
    if (d.jenis !== 'PENY') return;
    d.detail.forEach(function (x) {
      const p = per[x.kode] = per[x.kode] || { periode: 0, sdAkhir: 0 };
      if (d.tgl <= sampai) p.sdAkhir += x.jumlah;
      if (d.tgl >= dari && d.tgl <= sampai) p.periode += x.jumlah;
    });
  });
  return st.aset.map(function (a) {
    const p = per[a.kode] || { periode: 0, sdAkhir: 0 };
    const ada = a.tgl <= sampai;
    const akum = ada ? (+a.akumAwal || 0) + p.sdAkhir : 0;
    return Object.assign({}, a, { bebanPeriode: p.periode, akum: akum, nb: ada ? a.harga - akum : 0, ada: ada, perBulan: R((a.harga - (+a.residu || 0)) / a.umur) });
  });
};

/* estimasi PPh badan (Pasal 17 + fasilitas Pasal 31E) */
SK.pphBadan = function (H, st, sampai) {
  const dari = SK.tahunAwal(st);
  const lr = SK.labaRugi(H, st, dari, sampai);
  const omzet = lr.pendapatan;
  const koreksi = (st.fiskal.koreksi || []).map(function (k) {
    const j = k.otomatis === 'giro' ? -(lr.perAkun['7101'] || 0) : +k.jumlah || 0;
    return { ket: k.ket, jumlah: j, otomatis: k.otomatis };
  });
  const totKor = koreksi.reduce(function (s, k) { return s + k.jumlah; }, 0);
  const lbSebelumPajak = lr.lsbp;
  const pkpRaw = lbSebelumPajak + totKor;
  const pkp = Math.max(0, Math.floor(pkpRaw / 1000) * 1000);
  let fas = 0, nonFas = pkp, metode = 'Tarif umum 22% (Pasal 17 ayat 1 huruf b)';
  if (omzet <= 50e9 && omzet > 0) {
    fas = omzet <= 4.8e9 ? pkp : R(4.8e9 / omzet * pkp);
    nonFas = pkp - fas;
    metode = 'Fasilitas Pasal 31E: pengurangan 50% tarif atas PKP dari bagian peredaran bruto s.d. Rp4,8 miliar';
  }
  const pajak = R(fas * 0.11) + R(nonFas * 0.22);
  const s = SK.saldoPer(H, st, sampai);
  const kr23 = s['1402'] || 0, kr25 = s['1403'] || 0;
  return { omzet: omzet, lr: lr, koreksi: koreksi, totKor: totKor, lbSebelumPajak: lbSebelumPajak, pkp: pkp, fas: fas, nonFas: nonFas, pajak: pajak, kr23: kr23, kr25: kr25, kurang: pajak - kr23 - kr25, metode: metode };
};

/* terbilang (Rupiah) */
SK.terbilang = function (n) {
  n = Math.floor(Math.abs(n));
  const s = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  const f = function (x) {
    if (x < 12) return s[x];
    if (x < 20) return f(x - 10) + ' belas';
    if (x < 100) return f(Math.floor(x / 10)) + ' puluh ' + f(x % 10);
    if (x < 200) return 'seratus ' + f(x - 100);
    if (x < 1000) return f(Math.floor(x / 100)) + ' ratus ' + f(x % 100);
    if (x < 2000) return 'seribu ' + f(x - 1000);
    if (x < 1e6) return f(Math.floor(x / 1000)) + ' ribu ' + f(x % 1000);
    if (x < 1e9) return f(Math.floor(x / 1e6)) + ' juta ' + f(x % 1e6);
    if (x < 1e12) return f(Math.floor(x / 1e9)) + ' miliar ' + f(x % 1e9);
    return f(Math.floor(x / 1e12)) + ' triliun ' + f(x % 1e12);
  };
  const t = (n === 0 ? 'nol' : f(n)).replace(/\s+/g, ' ').trim() + ' rupiah';
  return t.charAt(0).toUpperCase() + t.slice(1);
};
})();
