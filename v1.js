// ============================================
// SINILAI - Asisten Rekap Nilai  (Tahap V1)
// Kelompok : 4
// ============================================

// ----- BAGIAN B1: PROGRAM UTAMA (pemilik: Agneseto Imanuel Junior Resibera) -----
const prompt = require("prompt-sync")({ sigint: true });

let ulang = "y";
while (ulang === "y") {
console.log("=== SINILAI - ASISTEN REKAP NILAI ===");
    console.log("1. Kelas Teori (Tugas 30% UTS 30% UAS 40%)");
    console.log("2. Kelas Praktikum (Tugas 50% UTS 20% UAS 30%)");
    console.log("3. Kelas Proyek (Tugas 40% UTS 20% UAS 40%)");
    let jenis = parseInt(prompt("Pilih jenis kelas (1-3): "));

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
    // -------------------------------------

    console.log("");

    let nama = prompt("Nama mahasiswa: ");
    console.log(nama + " tercatat di " + kelas);
    ulang = prompt("Input mahasiswa lain? (y/t): ");
}

console.log("SiNilai selesai. Semoga lulus semua!");