-- phpMyAdmin SQL Dump
-- version 5.2.3
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 10, 2026 at 06:32 AM
-- Server version: 10.11.19-MariaDB
-- PHP Version: 8.3.37

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `bstfarmm_ptbst_prod`
--

-- --------------------------------------------------------

--
-- Table structure for table `akuncoa`
--

CREATE TABLE `akuncoa` (
  `id` int(11) NOT NULL,
  `kode` varchar(20) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `golongan` enum('Aset','Kewajiban','Modal','Pendapatan','Beban') NOT NULL,
  `tipe` enum('PEMASUKAN','PENGELUARAN','NETRAL') NOT NULL DEFAULT 'NETRAL'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `akuncoa`
--

INSERT INTO `akuncoa` (`id`, `kode`, `nama`, `golongan`, `tipe`) VALUES
(1, '1101', 'Kas', 'Aset', 'NETRAL'),
(2, '1102', 'Piutang', 'Aset', 'NETRAL'),
(3, '1103', 'Bank', 'Aset', 'NETRAL'),
(4, '1104', 'Tabungan', 'Aset', 'NETRAL'),
(5, '1105', 'Persediaan Pupuk & Obat-obatan', 'Aset', 'NETRAL'),
(6, '1106', 'Persediaan Pakan Ternak/Ikan', 'Aset', 'NETRAL'),
(7, '1107', 'Persediaan Bibit/Benih', 'Aset', 'NETRAL'),
(8, '1201', 'Tanah', 'Aset', 'NETRAL'),
(9, '1202', 'Bangunan dan Instalasi', 'Aset', 'NETRAL'),
(10, '1203', 'Mesin dan Peralatan Pertanian/Peternakan', 'Aset', 'NETRAL'),
(11, '1204', 'Perabotan dan Peralatan Kantor/Villa', 'Aset', 'NETRAL'),
(12, '1205', 'Tanaman Produktif', 'Aset', 'NETRAL'),
(13, '1206', 'Ternak', 'Aset', 'NETRAL'),
(14, '1207', 'Ikan Budidaya', 'Aset', 'NETRAL'),
(15, '2101', 'Utang Usaha', 'Kewajiban', 'NETRAL'),
(16, '2102', 'Utang Gaji / Kasbon Karyawan', 'Kewajiban', 'NETRAL'),
(17, '2103', 'Utang Pajak', 'Kewajiban', 'NETRAL'),
(18, '2104', 'Utang Lain-lain', 'Kewajiban', 'NETRAL'),
(19, '3101', 'Modal Disetor / Setoran Pemilik (Bapak)', 'Modal', 'NETRAL'),
(20, '3102', 'Modal Disetor / Setoran Pemilik (Riki)', 'Modal', 'NETRAL'),
(21, '3103', 'Prive / Penarikan Modal', 'Modal', 'NETRAL'),
(22, '3104', 'Laba Ditahan (Akumulasi)', 'Modal', 'NETRAL'),
(23, '4101', 'Pendapatan Penjualan Hasil Kebun', 'Pendapatan', 'PEMASUKAN'),
(24, '4102', 'Pendapatan Penjualan Ternak (Ayam)', 'Pendapatan', 'PEMASUKAN'),
(25, '4103', 'Pendapatan Penjualan Ikan', 'Pendapatan', 'PEMASUKAN'),
(26, '4104', 'Pendapatan Lain-lain', 'Pendapatan', 'PEMASUKAN'),
(27, '4105', 'Penerimaan Piutang Usaha', 'Pendapatan', 'PEMASUKAN'),
(28, '5101', 'Beban Upah dan Gaji Pekerja', 'Beban', 'PENGELUARAN'),
(29, '5201', 'Beban Pupuk dan Obat-obatan', 'Beban', 'PENGELUARAN'),
(30, '5202', 'Beban Pakan dan Obat Ternak', 'Beban', 'PENGELUARAN'),
(31, '5203', 'Beban Pembelian Bibit/Benih Tanaman Semusim', 'Beban', 'PENGELUARAN'),
(32, '5204', 'Beban Pembelian Bibit/DOC/Ternak', 'Beban', 'PENGELUARAN'),
(33, '5205', 'Beban Panen dan Pengolahan Hasil Ternak', 'Beban', 'PENGELUARAN'),
(34, '5301', 'Beban Perlengkapan Kebun', 'Beban', 'PENGELUARAN'),
(35, '5302', 'Beban Peralatan Kecil', 'Beban', 'PENGELUARAN'),
(36, '5401', 'Beban Transportasi dan BBM', 'Beban', 'PENGELUARAN'),
(37, '5402', 'Beban Lain-lain/Belum Teridentifikasi', 'Beban', 'PENGELUARAN'),
(38, '5403', 'Beban Sewa Tanah/Garapan', 'Beban', 'PENGELUARAN'),
(39, '5404', 'Beban Listrik', 'Beban', 'PENGELUARAN'),
(40, '5405', 'Beban Air/PDAM', 'Beban', 'PENGELUARAN'),
(41, '5406', 'Beban Internet/Telepon/WIFI', 'Beban', 'PENGELUARAN'),
(42, '5407', 'Beban Pajak', 'Beban', 'PENGELUARAN'),
(43, '5408', 'Beban Penyusutan Aset Tetap', 'Beban', 'PENGELUARAN'),
(44, '5409', 'Beban Perawatan & Reparasi', 'Beban', 'PENGELUARAN'),
(45, '5410', 'Beban Administrasi & Umum', 'Beban', 'PENGELUARAN'),
(46, '5411', 'Beban Perlengkapan Kantor / ATK', 'Beban', 'PENGELUARAN'),
(47, '5412', 'Beban Konsumsi', 'Beban', 'PENGELUARAN'),
(48, '5413', 'Beban Mess', 'Beban', 'PENGELUARAN'),
(49, '5414', 'Beban Perlengkapan & Pemeliharaan Jaringan Air', 'Beban', 'PENGELUARAN'),
(50, '5501', 'Pelunasan Hutang Usaha', 'Beban', 'PENGELUARAN');

-- --------------------------------------------------------

--
-- Table structure for table `aset`
--

CREATE TABLE `aset` (
  `id` int(11) NOT NULL,
  `akunCOAId` int(11) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `nilai_perolehan` decimal(18,2) NOT NULL,
  `tanggal_perolehan` date NOT NULL,
  `kondisi` enum('BAIK','PERLU_PERBAIKAN','RUSAK','DILEPAS') NOT NULL DEFAULT 'BAIK'
) ;

--
-- Dumping data for table `aset`
--

INSERT INTO `aset` (`id`, `akunCOAId`, `nama`, `nilai_perolehan`, `tanggal_perolehan`, `kondisi`) VALUES
(1, 10, 'Truk Pengangkut Buah', 250000000.00, '2026-01-15', 'BAIK'),
(2, 10, 'Mesin Genset', 35000000.00, '2026-02-01', 'BAIK'),
(3, 10, 'Traktor', 180000000.00, '2026-01-20', 'BAIK'),
(4, 9, 'Gudang Penyimpanan', 90000000.00, '2025-12-10', 'BAIK'),
(5, 11, 'Kursi', 2300000.00, '2026-09-09', 'PERLU_PERBAIKAN');

-- --------------------------------------------------------

--
-- Table structure for table `barang`
--

CREATE TABLE `barang` (
  `id` int(11) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `barcode` varchar(60) DEFAULT NULL,
  `satuan` varchar(20) NOT NULL,
  `harga_beli` decimal(18,2) NOT NULL DEFAULT 0.00,
  `harga_jual` decimal(18,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `barang`
--

INSERT INTO `barang` (`id`, `nama`, `barcode`, `satuan`, `harga_beli`, `harga_jual`) VALUES
(1, 'Bibit Durian Montong', NULL, 'polybag', 0.00, 35000.00),
(2, 'Bibit Durian Bawor', NULL, 'polybag', 0.00, 40000.00),
(3, 'Bibit Alpukat Mentega', NULL, 'polybag', 0.00, 25000.00),
(4, 'Bibit Jambu Kristal', NULL, 'polybag', 0.00, 20000.00);

-- --------------------------------------------------------

--
-- Table structure for table `kontak`
--

CREATE TABLE `kontak` (
  `id` int(11) NOT NULL,
  `nama` varchar(150) NOT NULL,
  `tipe` enum('PELANGGAN','SUPPLIER','KARYAWAN','LAINNYA') NOT NULL,
  `email` varchar(150) DEFAULT NULL,
  `telepon` varchar(30) DEFAULT NULL,
  `alamat` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `kontak`
--

INSERT INTO `kontak` (`id`, `nama`, `tipe`, `email`, `telepon`, `alamat`) VALUES
(1, 'Joko Tani', 'KARYAWAN', 'joko.tani@ptbst.id', '081234567890', 'Perumahan Bumi Surya, Blok A');

-- --------------------------------------------------------

--
-- Table structure for table `tagihan`
--

CREATE TABLE `tagihan` (
  `id` int(11) NOT NULL,
  `dokumenId` varchar(40) NOT NULL,
  `kontakId` int(11) NOT NULL,
  `jumlah` decimal(18,2) NOT NULL,
  `sisa` decimal(18,2) NOT NULL,
  `jatuh_tempo` date NOT NULL,
  `status` enum('BELUM_LUNAS','LUNAS_SEBAGIAN','LUNAS') NOT NULL DEFAULT 'BELUM_LUNAS'
) ;

-- --------------------------------------------------------

--
-- Table structure for table `transaksikas`
--

CREATE TABLE `transaksikas` (
  `id` int(11) NOT NULL,
  `tagihanId` int(11) DEFAULT NULL,
  `akunCOAId` int(11) NOT NULL,
  `arah` enum('MASUK','KELUAR') NOT NULL,
  `jumlah` decimal(18,2) NOT NULL,
  `tanggal` date NOT NULL
) ;

--
-- Indexes for dumped tables
--

--
-- Indexes for table `akuncoa`
--
ALTER TABLE `akuncoa`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kode` (`kode`);

--
-- Indexes for table `aset`
--
ALTER TABLE `aset`
  ADD PRIMARY KEY (`id`),
  ADD KEY `akunCOAId` (`akunCOAId`);

--
-- Indexes for table `barang`
--
ALTER TABLE `barang`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `kontak`
--
ALTER TABLE `kontak`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `tagihan`
--
ALTER TABLE `tagihan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dokumenId` (`dokumenId`),
  ADD KEY `kontakId` (`kontakId`),
  ADD KEY `idx_tagihan_status_tempo` (`status`,`jatuh_tempo`);

--
-- Indexes for table `transaksikas`
--
ALTER TABLE `transaksikas`
  ADD PRIMARY KEY (`id`),
  ADD KEY `tagihanId` (`tagihanId`),
  ADD KEY `akunCOAId` (`akunCOAId`),
  ADD KEY `idx_kas_tanggal` (`tanggal`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `akuncoa`
--
ALTER TABLE `akuncoa`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=51;

--
-- AUTO_INCREMENT for table `aset`
--
ALTER TABLE `aset`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `barang`
--
ALTER TABLE `barang`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `kontak`
--
ALTER TABLE `kontak`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `tagihan`
--
ALTER TABLE `tagihan`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `transaksikas`
--
ALTER TABLE `transaksikas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `aset`
--
ALTER TABLE `aset`
  ADD CONSTRAINT `aset_ibfk_1` FOREIGN KEY (`akunCOAId`) REFERENCES `akuncoa` (`id`);

--
-- Constraints for table `tagihan`
--
ALTER TABLE `tagihan`
  ADD CONSTRAINT `tagihan_ibfk_1` FOREIGN KEY (`kontakId`) REFERENCES `kontak` (`id`);

--
-- Constraints for table `transaksikas`
--
ALTER TABLE `transaksikas`
  ADD CONSTRAINT `transaksikas_ibfk_1` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`),
  ADD CONSTRAINT `transaksikas_ibfk_2` FOREIGN KEY (`akunCOAId`) REFERENCES `akuncoa` (`id`);
--
-- Table structure for table `pohon`
--

CREATE TABLE `pohon` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nama_varietas` varchar(100) NOT NULL,
  `status` enum('Sehat','Sakit','Mati') NOT NULL DEFAULT 'Sehat',
  `lingkar_dahan` decimal(10,2) DEFAULT NULL,
  `tinggi` decimal(10,2) DEFAULT NULL,
  `ph` decimal(4,2) DEFAULT NULL,
  `kelembapan` decimal(5,2) DEFAULT NULL,
  `dokumentasi` varchar(255) DEFAULT NULL COMMENT 'Path file dokumentasi, bukan binary',
  `longitude` decimal(11,8) DEFAULT NULL,
  `lattitude` decimal(10,8) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_pohon_status` (`status`),
  KEY `idx_pohon_varietas` (`nama_varietas`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

CREATE TABLE users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(100) NOT NULL,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) UNIQUE,
    password VARCHAR(255) NOT NULL,

    role ENUM('petugas', 'admin', 'superadmin')
        NOT NULL DEFAULT 'petugas',

    status ENUM('aktif', 'nonaktif')
        NOT NULL DEFAULT 'aktif',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS `jadwal_tugas` (
  `id` varchar(64) NOT NULL,
  `kegiatan` varchar(150) NOT NULL,
  `tanggal` date NOT NULL,
  `jam_mulai` char(5) NOT NULL,
  `jam_selesai` char(5) NOT NULL,
  `blok` varchar(100) NOT NULL DEFAULT '',
  `pohon_id` int(11) DEFAULT NULL,
  `petugas` varchar(100) NOT NULL,
  `catatan` varchar(1000) NOT NULL DEFAULT '',
  `status` enum('MENUNGGU','BERJALAN','SELESAI','TERTUNDA','DIBATALKAN') NOT NULL DEFAULT 'MENUNGGU',
  `dibuat_pada` timestamp NOT NULL DEFAULT current_timestamp(),
  `diubah_pada` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
  PRIMARY KEY (`id`),
  KEY `idx_jadwal_tanggal` (`tanggal`),
  KEY `idx_jadwal_status` (`status`),
  KEY `idx_jadwal_pohon` (`pohon_id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
