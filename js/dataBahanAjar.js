// Data dummy untuk bahan ajar
const dataBahanAjar = [
    {
        id: 1,
        kode: "STSI4209",
        judul: "Sistem Informasi",
        kategori: "Teknik Informatika",
        upbjj: "Jakarta",
        lokasinak: "Rak A-01",
        qty: 150,
        safety: 100,
        catatanHTML: "<span class='text-success'>Stok aman</span>"
    },
    {
        id: 2,
        kode: "EKMA4310",
        judul: "Manajemen Strategik",
        kategori: "Manajemen",
        upbjj: "Bandung",
        lokasinak: "Rak B-03",
        qty: 45,
        safety: 100,
        catatanHTML: "<span class='text-warning'>Stok menipis</span>"
    },
    {
        id: 3,
        kode: "MKWI4201",
        judul: "Bahasa Indonesia",
        kategori: "Bahasa",
        upbjj: "Surabaya",
        lokasinak: "Rak C-02",
        qty: 0,
        safety: 50,
        catatanHTML: "<span class='text-danger'>Stok kosong</span>"
    },
    {
        id: 4,
        kode: "ADBI4201",
        judul: "Pengantar Bisnis",
        kategori: "Bisnis",
        upbjj: "Medan",
        lokasinak: "Rak D-04",
        qty: 200,
        safety: 80,
        catatanHTML: "<span class='text-success'>Stok aman</span>"
    },
    {
        id: 5,
        kode: "ISIP4215",
        judul: "Pengantar Sosiologi",
        kategori: "Sosial",
        upbjj: "Yogyakarta",
        lokasinak: "Rak A-05",
        qty: 20,
        safety: 60,
        catatanHTML: "<span class='text-warning'>Stok menipis</span>"
    }
];

// Data UT Daerah
const upbjjList = [
    "Jakarta", "Bandung", "Surabaya", "Medan", "Yogyakarta", 
    "Semarang", "Makassar", "Denpasar", "Padang", "Palembang"
];

// Data Kategori
const kategoriList = [
    "Teknik Informatika", "Manajemen", "Bahasa", "Bisnis", 
    "Sosial", "Hukum", "Pendidikan", "Ekonomi"
];

// Data Paket untuk Tracking
const paketList = [
    {
        id: 1,
        kode: "PKT001",
        nama: "Paket Semester 1",
        harga: 450000,
        detail: "Buku Modul + CD + Lembar Kerja"
    },
    {
        id: 2,
        kode: "PKT002",
        nama: "Paket Semester 2",
        harga: 520000,
        detail: "Buku Modul + DVD + Buku Panduan"
    },
    {
        id: 3,
        kode: "PKT003",
        nama: "Paket Semester 3",
        harga: 480000,
        detail: "Buku Modul + E-Book + Soal Latihan"
    }
];

// Data Tracking DO awal
const trackingData = [
    {
        id: 1,
        nomorDO: "DO2025-001",
        nim: "123456789",
        nama: "Budi Santoso",
        ekspedisi: "JNE Express",
        paket: "PKT001",
        tanggalKirim: "2025-01-15",
        totalHarga: 450000,
        status: "Dikirim"
    },
    {
        id: 2,
        nomorDO: "DO2025-002",
        nim: "987654321",
        nama: "Siti Aminah",
        ekspedisi: "JNE Regular",
        paket: "PKT002",
        tanggalKirim: "2025-01-10",
        totalHarga: 520000,
        status: "Diterima"
    }
];

// Ekspedisi List
const ekspedisiList = ["JNE Regular", "JNE Express", "TIKI", "POS Indonesia"];