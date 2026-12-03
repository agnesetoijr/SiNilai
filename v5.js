// ============================================
// SINILAI - Asisten Rekap Nilai  (Tahap V5)
// Kelompok : 4
// ============================================
const prompt = require("prompt-sync")({ sigint: true });

// ----- BAGIAN B3: FUNGSI NILAI AKHIR (pemilik: Idel Juniah Azimah) -----
function hitungAkhir(tugas, uts, uas, bt, bu, ba) {
    return Math.floor((tugas * bt + uts * bu + uas * ba) / 100);
}

// ----- BAGIAN B5: PREDIKAT LULUS (pemilik: Ririn Riyani) -----
function lulusKah(akhir) {
    return akhir >= 60;
}

// ----- BAGIAN B4: FUNGSI NILAI HURUF (pemilik: Hamzah Rizky) -----
function hurufNilai(akhir) {
    if (akhir >= 85) {
        return "A";
    } else if (akhir >= 70) {
        return "B";
    } else if (akhir >= 60) {
        return "C";
    } else if (akhir >= 50) {
        return "D";
    }
    return "E";
}
// ----- BAGIAN B2: SATPAM INPUT (pemilik: Witari Inka Putri) -----
function bacaJenis() {
    while (true) {
        let jenis = parseInt(prompt("Pilih jenis kelas (1-3): "));
        if (jenis >= 1 && jenis <= 3) {
            return jenis;
        }
        console.log("Maaf, pilihan hanya 1 sampai 3. Coba lagi!");
    }
}

function bacaNilai(label) {
    while (true) {
        let nilai = parseInt(prompt(label + " (0-100): "));
        if (nilai >= 0 && nilai <= 100) {
            return nilai;
        }
        console.log("Maaf, nilai hanya 0 sampai 100. Coba lagi!");
    }
}

// ----- BAGIAN B6: PROSEDUR TAMPILAN (pemilik: M. Arya Araffah) -----
// ----- BAGIAN B6: PROSEDUR TAMPILAN (pemilik: M. Arya Araffah) -----
function cetakGaris(panjang = 40) {
    let garis = "";
    for (let i = 0; i < panjang; i++) {
        garis += "=";
    }
    console.log(garis);
}

function cetakHeader() {
    cetakGaris();
    console.log("      SINILAI - ASISTEN REKAP NILAI");
    cetakGaris();
    console.log("");
}

function cetakJenisKelas() {
    console.log("1. Kelas Teori      (Tugas 30% UTS 30% UAS 40%)");
    console.log("2. Kelas Praktikum  (Tugas 50% UTS 20% UAS 30%)");
    console.log("3. Kelas Proyek     (Tugas 40% UTS 20% UAS 40%)");
}

// ----- BAGIAN B7: KARTU & REKAP (pemilik: Kelompok 4) -----
function cetakKhs(nama, tugas, uts, uas, akhir, huruf) {
    console.log("");
    cetakGaris();
    console.log("        KARTU NILAI SINILAI");
    cetakGaris();
    console.log("Nama       : " + nama);
    console.log("Tugas      : " + tugas);
    console.log("UTS        : " + uts);
    console.log("UAS        : " + uas);
    console.log("Nilai akhir: " + akhir + " (" + huruf + ")");
    if (lulusKah(akhir)) {
        console.log("Status     : LULUS");
    } else {
        console.log("Status     : REMEDIAL");
    }
    cetakGaris();
}

function cetakLaporan(jumlah, total, lulus, tertinggi, terbaik) {
    console.log("");
    cetakGaris();
    console.log("        REKAP KELAS SINILAI");
    cetakGaris();
    let grafik = "";
    for (let i = 0; i < lulus; i++) {
        grafik += "[v]";
    }
    console.log("Mahasiswa : " + jumlah);
    console.log("Lulus     : " + lulus + " " + grafik);
    if (jumlah > 0) {
        console.log("Rata-rata : " + Math.floor(total / jumlah));
    }
    console.log("Tertinggi : " + tertinggi + " a.n. " + terbaik);
    cetakGaris();
}

// ----- BAGIAN B1: PROGRAM UTAMA (pemilik: Agneseto Imanuel Junior Resibera) -----
cetakHeader();
cetakJenisKelas();
let jenis = bacaJenis();

let kelas;
let bt;
let bu;
let ba;

if (jenis === 1) {
    kelas = "Kelas Teori";
    bt = 30;
    bu = 30;
    ba = 40;
} else if (jenis === 2) {
    kelas = "Kelas Praktikum";
    bt = 50;
    bu = 20;
    ba = 30;
} else {
    kelas = "Kelas Proyek";
    bt = 40;
    bu = 20;
    ba = 40;
}

console.log("Kelas aktif: " + kelas);

let jumlah_mhs = 0;
let total_akhir = 0;
let jumlah_lulus = 0;
let nilai_tertinggi = 0;
let nama_terbaik = "-";

let ulang = "y";
while (ulang === "y") {
    console.log("");
    let nama = prompt("Nama mahasiswa: ");
    let tugas = bacaNilai("Nilai Tugas");
    let uts = bacaNilai("Nilai UTS");
    let uas = bacaNilai("Nilai UAS");
    let akhir = hitungAkhir(tugas, uts, uas, bt, bu, ba);
    let huruf = hurufNilai(akhir);
    cetakKhs(nama, tugas, uts, uas, akhir, huruf);

    jumlah_mhs = jumlah_mhs + 1;
    total_akhir = total_akhir + akhir;
    if (lulusKah(akhir)) {
        jumlah_lulus = jumlah_lulus + 1;
    }
    if (akhir > nilai_tertinggi) {
        nilai_tertinggi = akhir;
        nama_terbaik = nama;
    }

    ulang = prompt("Input mahasiswa lain? (y/t): ");
}

cetakLaporan(jumlah_mhs, total_akhir, jumlah_lulus, nilai_tertinggi, nama_terbaik);
console.log("SiNilai selesai. Semoga lulus semua!");