// ============================================
// SINILAI - Asisten Rekap Nilai  (Tahap V2)
// Kelompok : 4
// ============================================
const prompt = require("prompt-sync")({ sigint: true });
// ----- BAGIAN B2: SATPAM INPUT (pemilik: Witari) -----
function baca_jenis() {
    while (true) {
        let jenis = parseInt(prompt("Pilih jenis kelas (1-3): "));
        if (jenis >= 1 && jenis <= 3) {
            return jenis;
        }
        console.log("Maaf, pilihan hanya 1 sampai 3. Coba lagi!");
    }
}

function baca_nilai(label) {
    while (true) {
        let nilai = parseInt(prompt(label + " (0-100): "));
        if (nilai >= 0 && nilai <= 100) {
            return nilai;
        }
        console.log("Maaf, nilai hanya 0 sampai 100. Coba lagi!");
    }
}

// ----- BAGIAN B1: PROGRAM UTAMA (pemilik: Seto) -----
function main() {
    console.log("=== SINILAI - ASISTEN REKAP NILAI ===");

    console.log("1. Kelas Teori (Tugas 30% UTS 30% UAS 40%)");
    console.log("2. Kelas Praktikum (Tugas 50% UTS 20% UAS 30%)");
    console.log("3. Kelas Proyek (Tugas 40% UTS 20% UAS 40%)");
    let jenis = baca_jenis();         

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

    let ulang = "y";
    while (ulang === "y") {
        console.log("");
        let nama = prompt("Nama mahasiswa: ");
        let tugas = baca_nilai("Nilai Tugas");    
        let uts = baca_nilai("Nilai UTS");       
        let uas = baca_nilai("Nilai UAS");        
        console.log(nama + " : " + tugas + " " + uts + " " + uas); 
        ulang = prompt("Input mahasiswa lain? (y/t): ");
    }

    console.log("SiNilai selesai. Semoga lulus semua!");
}

main();