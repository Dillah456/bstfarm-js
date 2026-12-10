-- Schema-only extraction from sql/pt_bst.sql.
-- INSERT data is intentionally excluded.
SET NAMES utf8mb4;
SET FOREIGN_KEY_CHECKS = 0;

CREATE TABLE `akun_coa` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kelompok` enum('Aset','Kewajiban','Modal','Pendapatan','Beban') COLLATE utf8mb4_unicode_ci NOT NULL,
  `golongan` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('PEMASUKAN','PENGELUARAN','NETRAL') COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdById` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `anggaran_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `anggaranId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun` int NOT NULL,
  `bulan` int NOT NULL,
  `nominal` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `anggaran_laba_rugi` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahunMulai` int NOT NULL,
  `bulanMulai` int NOT NULL,
  `durasi` int NOT NULL,
  `createdById` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `aset` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaAset` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jumlah` int NOT NULL DEFAULT '1',
  `kategori` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kondisi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'Aktif',
  `nilaiAset` decimal(15,2) NOT NULL,
  `tanggalPerolehan` datetime(3) DEFAULT NULL,
  `statusAset` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AKTIF',
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `tanggalAkuisisi` datetime(3) DEFAULT NULL,
  `biayaAkuisisi` decimal(15,2) DEFAULT NULL,
  `akunAset` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `akunKredit` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tags` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noTransaksiAset` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transaksiKasId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tagihanId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `metodeSusut` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `masaManfaatBulan` int DEFAULT NULL,
  `nilaiResidu` decimal(15,2) DEFAULT NULL,
  `akunBebanSusut` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `akunAkumulasi` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggalMulaiSusut` datetime(3) DEFAULT NULL,
  `tanggalLepas` datetime(3) DEFAULT NULL,
  `hargaJual` decimal(15,2) DEFAULT NULL,
  `noTransaksiLepas` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `caraLepas` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `keteranganLepas` text COLLATE utf8mb4_unicode_ci,
  `statusPembayaran` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT 'BELUM_DIKONFIRMASI',
  `akunPenerima` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `untungRugi` decimal(15,2) DEFAULT NULL,
  `transaksiKasJualId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tagihanPiutangId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `biaya` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `noBiaya` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jatuhTempo` datetime(3) DEFAULT NULL,
  `kategori` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `penerima` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jumlah` decimal(15,2) NOT NULL,
  `sisa` decimal(15,2) NOT NULL,
  `status` enum('BELUM_LUNAS','LUNAS_SEBAGIAN','LUNAS') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BELUM_LUNAS',
  `tags` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `tagihanId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `transaksiKasId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `blok` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `luasHa` double DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `bukti_transaksi` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `transaksiId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_pembelian` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('PERMINTAAN','PENAWARAN','PESANAN','TUKAR_FAKTUR') COLLATE utf8mb4_unicode_ci NOT NULL,
  `noDokumen` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `departemen` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jatuhTempo` datetime(3) DEFAULT NULL,
  `noRefSupplier` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `syaratPembayaran` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gudang` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `subtotal` decimal(15,2) NOT NULL,
  `total` decimal(15,2) NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BELUM_DITAGIH',
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_pembelian_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `produkId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `diskonPersen` decimal(5,2) NOT NULL DEFAULT '0.00',
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_pembelian_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_pembelian_referensi` (
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_penjualan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('PENAWARAN','PESANAN','PROFORMA','TUKAR_FAKTUR','PENAGIHAN') COLLATE utf8mb4_unicode_ci NOT NULL,
  `noDokumen` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pelangganId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jatuhTempo` datetime(3) DEFAULT NULL,
  `noRefPelanggan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `syaratPembayaran` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `subtotal` decimal(15,2) NOT NULL,
  `total` decimal(15,2) NOT NULL,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'TERBUKA',
  `tagihanId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_penjualan_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `produkId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `diskonPersen` decimal(5,2) NOT NULL DEFAULT '0.00',
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_penjualan_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `dokumen_penjualan_referensi` (
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `faktur_pembelian` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `noFaktur` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jatuhTempo` datetime(3) DEFAULT NULL,
  `noRefSupplier` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `syaratPembayaran` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gudang` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tag` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `subtotal` decimal(15,2) NOT NULL,
  `total` decimal(15,2) NOT NULL,
  `tagihanId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `faktur_pembelian_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fakturId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `produkId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `diskonPersen` decimal(5,2) NOT NULL DEFAULT '0.00',
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `faktur_pembelian_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fakturId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `faktur_pembelian_referensi` (
  `fakturId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `gudang` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AKTIF',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `jadwal_perawatan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `blok` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pohonId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jenis` enum('PUPUK','OBAT','LAIN') COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggalRencana` datetime(3) NOT NULL,
  `status` enum('RENCANA','SELESAI','BATAL') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'RENCANA',
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `createdById` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `karyawan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaLengkap` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jabatan` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `statusKerja` enum('TETAP','TIDAK_TETAP','PENDUKUNG') COLLATE utf8mb4_unicode_ci NOT NULL,
  `gajiPokok` decimal(15,2) NOT NULL,
  `tanggalMasuk` datetime(3) NOT NULL,
  `telepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `tanggalLahir` datetime(3) DEFAULT NULL,
  `jenisKelamin` enum('LAKI_LAKI','PEREMPUAN') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lokasiKerja` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `kontak` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('PELANGGAN','SUPPLIER','KARYAWAN','LAINNYA') COLLATE utf8mb4_unicode_ci NOT NULL,
  `perusahaan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noHp` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noTelepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `kodeKaryawan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jabatan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `statusKerja` enum('TETAP','TIDAK_TETAP','PENDUKUNG') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `lokasiKerja` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggalMasuk` datetime(3) DEFAULT NULL,
  `gajiPokok` decimal(15,2) DEFAULT NULL,
  `tanggalLahir` datetime(3) DEFAULT NULL,
  `jenisKelamin` enum('LAKI_LAKI','PEREMPUAN') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `lowongan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `judul` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `divisi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lokasi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('KERJA','MAGANG') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'KERJA',
  `deskripsi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `kualifikasi` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `deadline` datetime(3) DEFAULT NULL,
  `isActive` tinyint(1) NOT NULL DEFAULT '1',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `panen` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pohonId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggalPanen` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jumlahKg` decimal(10,2) NOT NULL,
  `petugasId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pelamar` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lowonganId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `wa` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `cvUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('KERJA','MAGANG') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'KERJA',
  `status` enum('BARU','SELEKSI','INTERVIEW','DITERIMA','DITOLAK') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BARU',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pelanggan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_beli_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_beli_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_pembelian` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `noPengiriman` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pesananId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `supplierId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamatPengiriman` text COLLATE utf8mb4_unicode_ci,
  `tanggalPengiriman` datetime(3) DEFAULT NULL,
  `noTransaksi` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noRefSupplier` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gudang` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pengiriman_penjualan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `noPengiriman` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pesananId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pelangganId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamatPengiriman` text COLLATE utf8mb4_unicode_ci,
  `tanggalPengiriman` datetime(3) DEFAULT NULL,
  `noTransaksi` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noRefPelanggan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `kirimMelalui` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `noPelacakan` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `gudang` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pesan` text COLLATE utf8mb4_unicode_ci,
  `memo` text COLLATE utf8mb4_unicode_ci,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `persediaan_barang` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaBarang` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kodeAkunCOA` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `stokAwal` int NOT NULL DEFAULT '0',
  `satuan` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `hargaSatuan` decimal(15,2) NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci,
  `fotoUrl` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `barcode` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tipeProduk` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sumberProduk` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hargaBeli` decimal(15,2) DEFAULT NULL,
  `hargaJual` decimal(15,2) DEFAULT NULL,
  `hargaRataRataManual` decimal(15,2) DEFAULT NULL,
  `hargaBeliTerakhirManual` decimal(15,2) DEFAULT NULL,
  `batasMinimum` int NOT NULL DEFAULT '0',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `pohon` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `namaPohon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `varietas` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `lokasiBlok` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggalTanam` datetime(3) NOT NULL,
  `koordinat` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `hasilPanen` decimal(10,2) DEFAULT NULL,
  `pemupukan` text COLLATE utf8mb4_unicode_ci,
  `pengobatan` text COLLATE utf8mb4_unicode_ci,
  `tinggiM` decimal(6,2) DEFAULT NULL,
  `lingkarBatangCm` decimal(6,2) DEFAULT NULL,
  `phTanah` decimal(3,1) DEFAULT NULL,
  `diukurPada` datetime(3) DEFAULT NULL,
  `fotoGeotagUrl` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `latitude` double DEFAULT NULL,
  `longitude` double DEFAULT NULL,
  `geotagAccuracy` double DEFAULT NULL,
  `geotagTimestamp` datetime(3) DEFAULT NULL,
  `geotagSource` enum('GPS','EXIF','MANUAL') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `geotagAdminId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `geotagUpdatedAt` datetime(3) DEFAULT NULL,
  `status` enum('SEHAT','PERLU_PERHATIAN','SAKIT','MATI') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'SEHAT',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `riwayat_gaji` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `karyawanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `bulanTahun` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `totalGaji` decimal(15,2) NOT NULL,
  `status` enum('SUDAH_DIBAYAR','PENDING') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'PENDING',
  `tanggalBayar` datetime(3) DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `riwayat_kesehatan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pohonId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `gejala` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `tindakan` text COLLATE utf8mb4_unicode_ci NOT NULL,
  `fotoUrl` varchar(512) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggalCek` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `petugasId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `riwayat_stok` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `barangId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `jenis` enum('MASUK','KELUAR') COLLATE utf8mb4_unicode_ci NOT NULL,
  `jumlah` int NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci,
  `sumber` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `nilaiPerSatuan` decimal(15,2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `supplier` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `tagihan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('HUTANG','PIUTANG') COLLATE utf8mb4_unicode_ci NOT NULL,
  `pihak` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci,
  `jumlah` decimal(15,2) NOT NULL,
  `sisa` decimal(15,2) NOT NULL,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jatuhTempo` datetime(3) DEFAULT NULL,
  `status` enum('BELUM_LUNAS','LUNAS_SEBAGIAN','LUNAS') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'BELUM_LUNAS',
  `noInvoice` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jenis` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `dokumen` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `transaksi_kas` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tipe` enum('PEMASUKAN','PENGELUARAN','TRANSFER') COLLATE utf8mb4_unicode_ci NOT NULL,
  `kategori` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `sumberDana` enum('KAS','BANK','TABUNGAN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'KAS',
  `sumberDanaTujuan` enum('KAS','BANK','TABUNGAN') COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `jumlah` decimal(15,2) NOT NULL,
  `keterangan` text COLLATE utf8mb4_unicode_ci,
  `tanggal` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `noTransaksi` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `pihak` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `tag` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `deskripsi` text COLLATE utf8mb4_unicode_ci,
  `adminId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tagihanId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `users` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('SUPER_ADMIN','ADMIN_PERTANIAN','ADMIN_KEUANGAN','PETUGAS_LAPANGAN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ADMIN_PERTANIAN',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) COLLATE utf8mb4_unicode_ci NOT NULL,
  `checksum` varchar(64) COLLATE utf8mb4_unicode_ci NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `logs` text COLLATE utf8mb4_unicode_ci,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `applied_steps_count` int UNSIGNED NOT NULL DEFAULT '0'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

ALTER TABLE `akun_coa`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `akun_coa_kode_key` (`kode`),
  ADD KEY `akun_coa_kelompok_idx` (`kelompok`),
  ADD KEY `akun_coa_golongan_idx` (`golongan`),
  ADD KEY `akun_coa_kode_idx` (`kode`),
  ADD KEY `akun_coa_createdById_fkey` (`createdById`);

ALTER TABLE `anggaran_item`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `anggaran_item_anggaranId_kodeAkun_tahun_bulan_key` (`anggaranId`,`kodeAkun`,`tahun`,`bulan`),
  ADD KEY `anggaran_item_anggaranId_idx` (`anggaranId`);

ALTER TABLE `anggaran_laba_rugi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `anggaran_laba_rugi_tahunMulai_bulanMulai_idx` (`tahunMulai`,`bulanMulai`),
  ADD KEY `anggaran_laba_rugi_createdById_fkey` (`createdById`);

ALTER TABLE `aset`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `biaya`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `biaya_noBiaya_key` (`noBiaya`),
  ADD UNIQUE KEY `biaya_tagihanId_key` (`tagihanId`),
  ADD UNIQUE KEY `biaya_transaksiKasId_key` (`transaksiKasId`),
  ADD KEY `biaya_tanggal_idx` (`tanggal`),
  ADD KEY `biaya_status_idx` (`status`),
  ADD KEY `biaya_adminId_fkey` (`adminId`);

ALTER TABLE `blok`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blok_kode_key` (`kode`),
  ADD UNIQUE KEY `blok_nama_key` (`nama`);

ALTER TABLE `bukti_transaksi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bukti_transaksi_transaksiId_idx` (`transaksiId`);

ALTER TABLE `dokumen_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dokumen_pembelian_noDokumen_key` (`noDokumen`),
  ADD KEY `dokumen_pembelian_tipe_idx` (`tipe`),
  ADD KEY `dokumen_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `dokumen_pembelian_tanggal_idx` (`tanggal`),
  ADD KEY `dokumen_pembelian_adminId_fkey` (`adminId`);

ALTER TABLE `dokumen_pembelian_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_pembelian_item_dokumenId_idx` (`dokumenId`),
  ADD KEY `dokumen_pembelian_item_produkId_idx` (`produkId`);

ALTER TABLE `dokumen_pembelian_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_pembelian_lampiran_dokumenId_idx` (`dokumenId`);

ALTER TABLE `dokumen_pembelian_referensi`
  ADD PRIMARY KEY (`dokumenId`,`refId`),
  ADD KEY `dokumen_pembelian_referensi_refId_idx` (`refId`);

ALTER TABLE `dokumen_penjualan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dokumen_penjualan_noDokumen_key` (`noDokumen`),
  ADD UNIQUE KEY `dokumen_penjualan_tagihanId_key` (`tagihanId`),
  ADD KEY `dokumen_penjualan_tipe_idx` (`tipe`),
  ADD KEY `dokumen_penjualan_pelangganId_idx` (`pelangganId`),
  ADD KEY `dokumen_penjualan_tanggal_idx` (`tanggal`),
  ADD KEY `dokumen_penjualan_tagihanId_idx` (`tagihanId`),
  ADD KEY `dokumen_penjualan_adminId_fkey` (`adminId`);

ALTER TABLE `dokumen_penjualan_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_penjualan_item_dokumenId_idx` (`dokumenId`),
  ADD KEY `dokumen_penjualan_item_produkId_idx` (`produkId`);

ALTER TABLE `dokumen_penjualan_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_penjualan_lampiran_dokumenId_idx` (`dokumenId`);

ALTER TABLE `dokumen_penjualan_referensi`
  ADD PRIMARY KEY (`dokumenId`,`refId`),
  ADD KEY `dokumen_penjualan_referensi_refId_idx` (`refId`);

ALTER TABLE `faktur_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `faktur_pembelian_noFaktur_key` (`noFaktur`),
  ADD UNIQUE KEY `faktur_pembelian_tagihanId_key` (`tagihanId`),
  ADD KEY `faktur_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `faktur_pembelian_tanggal_idx` (`tanggal`),
  ADD KEY `faktur_pembelian_tagihanId_idx` (`tagihanId`),
  ADD KEY `faktur_pembelian_adminId_fkey` (`adminId`);

ALTER TABLE `faktur_pembelian_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `faktur_pembelian_item_fakturId_idx` (`fakturId`),
  ADD KEY `faktur_pembelian_item_produkId_idx` (`produkId`);

ALTER TABLE `faktur_pembelian_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `faktur_pembelian_lampiran_fakturId_idx` (`fakturId`);

ALTER TABLE `faktur_pembelian_referensi`
  ADD PRIMARY KEY (`fakturId`,`refId`),
  ADD KEY `faktur_pembelian_referensi_refId_idx` (`refId`);

ALTER TABLE `gudang`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `gudang_kode_key` (`kode`),
  ADD KEY `gudang_status_idx` (`status`);

ALTER TABLE `jadwal_perawatan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jadwal_perawatan_blok_idx` (`blok`),
  ADD KEY `jadwal_perawatan_tanggalRencana_idx` (`tanggalRencana`),
  ADD KEY `jadwal_perawatan_status_idx` (`status`),
  ADD KEY `jadwal_perawatan_pohonId_fkey` (`pohonId`),
  ADD KEY `jadwal_perawatan_createdById_fkey` (`createdById`);

ALTER TABLE `karyawan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `karyawan_statusKerja_idx` (`statusKerja`),
  ADD KEY `karyawan_lokasiKerja_idx` (`lokasiKerja`);

ALTER TABLE `kontak`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kontak_kodeKaryawan_key` (`kodeKaryawan`),
  ADD KEY `kontak_tipe_idx` (`tipe`),
  ADD KEY `kontak_nama_idx` (`nama`);

ALTER TABLE `lowongan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lowongan_isActive_idx` (`isActive`);

ALTER TABLE `panen`
  ADD PRIMARY KEY (`id`),
  ADD KEY `panen_pohonId_idx` (`pohonId`),
  ADD KEY `panen_tanggalPanen_idx` (`tanggalPanen`),
  ADD KEY `panen_petugasId_idx` (`petugasId`);

ALTER TABLE `pelamar`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pelamar_lowonganId_idx` (`lowonganId`),
  ADD KEY `pelamar_status_idx` (`status`);

ALTER TABLE `pelanggan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pelanggan_nama_idx` (`nama`);

ALTER TABLE `pengiriman_beli_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_beli_item_pengirimanId_idx` (`pengirimanId`);

ALTER TABLE `pengiriman_beli_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_beli_lampiran_pengirimanId_idx` (`pengirimanId`);

ALTER TABLE `pengiriman_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_item_pengirimanId_idx` (`pengirimanId`);

ALTER TABLE `pengiriman_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_lampiran_pengirimanId_idx` (`pengirimanId`);

ALTER TABLE `pengiriman_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pengiriman_pembelian_noPengiriman_key` (`noPengiriman`),
  ADD KEY `pengiriman_pembelian_pesananId_idx` (`pesananId`),
  ADD KEY `pengiriman_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `pengiriman_pembelian_adminId_fkey` (`adminId`);

ALTER TABLE `pengiriman_penjualan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pengiriman_penjualan_noPengiriman_key` (`noPengiriman`),
  ADD KEY `pengiriman_penjualan_pesananId_idx` (`pesananId`),
  ADD KEY `pengiriman_penjualan_pelangganId_idx` (`pelangganId`),
  ADD KEY `pengiriman_penjualan_adminId_fkey` (`adminId`);

ALTER TABLE `persediaan_barang`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `persediaan_barang_barcode_key` (`barcode`),
  ADD KEY `persediaan_barang_kategori_idx` (`kategori`),
  ADD KEY `persediaan_barang_namaBarang_idx` (`namaBarang`);

ALTER TABLE `pohon`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pohon_lokasiBlok_idx` (`lokasiBlok`),
  ADD KEY `pohon_status_idx` (`status`),
  ADD KEY `pohon_varietas_idx` (`varietas`),
  ADD KEY `pohon_tanggalTanam_idx` (`tanggalTanam`),
  ADD KEY `pohon_geotagAdminId_idx` (`geotagAdminId`),
  ADD KEY `pohon_geotagTimestamp_idx` (`geotagTimestamp`),
  ADD KEY `pohon_tinggiM_idx` (`tinggiM`),
  ADD KEY `pohon_phTanah_idx` (`phTanah`);

ALTER TABLE `riwayat_gaji`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `riwayat_gaji_karyawanId_bulanTahun_key` (`karyawanId`,`bulanTahun`),
  ADD KEY `riwayat_gaji_status_idx` (`status`);

ALTER TABLE `riwayat_kesehatan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `riwayat_kesehatan_pohonId_idx` (`pohonId`),
  ADD KEY `riwayat_kesehatan_petugasId_idx` (`petugasId`),
  ADD KEY `riwayat_kesehatan_tanggalCek_idx` (`tanggalCek`);

ALTER TABLE `riwayat_stok`
  ADD PRIMARY KEY (`id`),
  ADD KEY `riwayat_stok_barangId_idx` (`barangId`),
  ADD KEY `riwayat_stok_barangId_jenis_idx` (`barangId`,`jenis`),
  ADD KEY `riwayat_stok_tanggal_idx` (`tanggal`);

ALTER TABLE `supplier`
  ADD PRIMARY KEY (`id`),
  ADD KEY `supplier_nama_idx` (`nama`);

ALTER TABLE `tagihan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `tagihan_noInvoice_key` (`noInvoice`),
  ADD KEY `tagihan_tipe_idx` (`tipe`),
  ADD KEY `tagihan_status_idx` (`status`),
  ADD KEY `tagihan_jatuhTempo_idx` (`jatuhTempo`),
  ADD KEY `tagihan_adminId_idx` (`adminId`);

ALTER TABLE `transaksi_kas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaksi_kas_noTransaksi_key` (`noTransaksi`),
  ADD KEY `transaksi_kas_tipe_idx` (`tipe`),
  ADD KEY `transaksi_kas_kategori_idx` (`kategori`),
  ADD KEY `transaksi_kas_sumberDana_idx` (`sumberDana`),
  ADD KEY `transaksi_kas_tanggal_idx` (`tanggal`),
  ADD KEY `transaksi_kas_adminId_idx` (`adminId`),
  ADD KEY `transaksi_kas_tagihanId_idx` (`tagihanId`);

ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`);

ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `akun_coa`
  ADD CONSTRAINT `akun_coa_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `anggaran_item`
  ADD CONSTRAINT `anggaran_item_anggaranId_fkey` FOREIGN KEY (`anggaranId`) REFERENCES `anggaran_laba_rugi` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `anggaran_laba_rugi`
  ADD CONSTRAINT `anggaran_laba_rugi_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `biaya`
  ADD CONSTRAINT `biaya_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `biaya_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `biaya_transaksiKasId_fkey` FOREIGN KEY (`transaksiKasId`) REFERENCES `transaksi_kas` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `bukti_transaksi`
  ADD CONSTRAINT `bukti_transaksi_transaksiId_fkey` FOREIGN KEY (`transaksiId`) REFERENCES `transaksi_kas` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_pembelian`
  ADD CONSTRAINT `dokumen_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `dokumen_pembelian_item`
  ADD CONSTRAINT `dokumen_pembelian_item_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_pembelian_lampiran`
  ADD CONSTRAINT `dokumen_pembelian_lampiran_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_pembelian_referensi`
  ADD CONSTRAINT `dokumen_pembelian_referensi_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_penjualan`
  ADD CONSTRAINT `dokumen_penjualan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_penjualan_pelangganId_fkey` FOREIGN KEY (`pelangganId`) REFERENCES `pelanggan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_penjualan_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `dokumen_penjualan_item`
  ADD CONSTRAINT `dokumen_penjualan_item_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_penjualan_lampiran`
  ADD CONSTRAINT `dokumen_penjualan_lampiran_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `dokumen_penjualan_referensi`
  ADD CONSTRAINT `dokumen_penjualan_referensi_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `faktur_pembelian`
  ADD CONSTRAINT `faktur_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `faktur_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `faktur_pembelian_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `faktur_pembelian_item`
  ADD CONSTRAINT `faktur_pembelian_item_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `faktur_pembelian_lampiran`
  ADD CONSTRAINT `faktur_pembelian_lampiran_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `faktur_pembelian_referensi`
  ADD CONSTRAINT `faktur_pembelian_referensi_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `jadwal_perawatan`
  ADD CONSTRAINT `jadwal_perawatan_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `jadwal_perawatan_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `panen`
  ADD CONSTRAINT `panen_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `panen_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pelamar`
  ADD CONSTRAINT `pelamar_lowonganId_fkey` FOREIGN KEY (`lowonganId`) REFERENCES `lowongan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pengiriman_beli_item`
  ADD CONSTRAINT `pengiriman_beli_item_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pengiriman_beli_lampiran`
  ADD CONSTRAINT `pengiriman_beli_lampiran_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pengiriman_item`
  ADD CONSTRAINT `pengiriman_item_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pengiriman_lampiran`
  ADD CONSTRAINT `pengiriman_lampiran_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `pengiriman_pembelian`
  ADD CONSTRAINT `pengiriman_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_pembelian_pesananId_fkey` FOREIGN KEY (`pesananId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `pengiriman_penjualan`
  ADD CONSTRAINT `pengiriman_penjualan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_penjualan_pelangganId_fkey` FOREIGN KEY (`pelangganId`) REFERENCES `pelanggan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_penjualan_pesananId_fkey` FOREIGN KEY (`pesananId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `pohon`
  ADD CONSTRAINT `pohon_geotagAdminId_fkey` FOREIGN KEY (`geotagAdminId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE `riwayat_gaji`
  ADD CONSTRAINT `riwayat_gaji_karyawanId_fkey` FOREIGN KEY (`karyawanId`) REFERENCES `karyawan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `riwayat_kesehatan`
  ADD CONSTRAINT `riwayat_kesehatan_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `riwayat_kesehatan_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `riwayat_stok`
  ADD CONSTRAINT `riwayat_stok_barangId_fkey` FOREIGN KEY (`barangId`) REFERENCES `persediaan_barang` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE `tagihan`
  ADD CONSTRAINT `tagihan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE `transaksi_kas`
  ADD CONSTRAINT `transaksi_kas_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `transaksi_kas_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

SET FOREIGN_KEY_CHECKS = 1;
