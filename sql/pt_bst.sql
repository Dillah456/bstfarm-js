-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: localhost:3306
-- Generation Time: Nov 26, 2026 at 05:00 PM
-- Server version: 8.0.30
-- PHP Version: 8.3.9

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `pt_bst`
--

-- --------------------------------------------------------

--
-- Table structure for table `akun_coa`
--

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

--
-- Dumping data for table `akun_coa`
--

INSERT INTO `akun_coa` (`id`, `kode`, `nama`, `kelompok`, `golongan`, `tipe`, `deskripsi`, `isActive`, `createdById`, `createdAt`, `updatedAt`) VALUES
('cmuz3ecsl0000o00kj9rv3duf', '1101', 'Kas', 'Aset', 'Kas & Setara', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:04.966', '2026-10-20 15:33:07.954'),
('cmuz3ed5q0001o00kha6obzmd', '1102', 'Piutang', 'Aset', 'Piutang Usaha', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.438', '2026-10-20 15:33:09.148'),
('cmuz3ed6f0002o00kql2y8bjc', '1103', 'Bank', 'Aset', 'Kas & Setara', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.463', '2026-10-20 15:33:09.211'),
('cmuz3ed740003o00k7slrn9m6', '1104', 'Tabungan', 'Aset', 'Kas & Setara', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.488', '2026-10-20 15:33:09.264'),
('cmuz3ed7s0004o00kvlp46t8p', '1105', 'Persediaan Pupuk & Obat-obatan', 'Aset', 'Persediaan', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.512', '2026-10-20 15:33:09.319'),
('cmuz3ed8g0005o00k6q5mzs1a', '1106', 'Persediaan Pakan Ternak/Ikan', 'Aset', 'Persediaan', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.536', '2026-10-20 15:33:09.402'),
('cmuz3ed940006o00k18s4kb58', '1107', 'Persediaan Bibit/Benih', 'Aset', 'Persediaan', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.560', '2026-10-20 15:33:09.459'),
('cmuz3ed9t0007o00kujebi54n', '1201', 'Tanah', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.585', '2026-10-20 15:33:09.514'),
('cmuz3edah0008o00kzhf96d6r', '1202', 'Bangunan dan Instalasi', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.609', '2026-10-20 15:33:09.607'),
('cmuz3edb50009o00kakowfx1d', '1203', 'Mesin dan Peralatan Pertanian/Peternakan', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.633', '2026-10-20 15:33:09.658'),
('cmuz3edbt000ao00k7h9fqnb5', '1204', 'Perabotan dan Peralatan Kantor/Villa', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.657', '2026-10-20 15:33:09.714'),
('cmuz3edcj000bo00kpmp7ik87', '1205', 'Tanaman Produktif', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.683', '2026-10-20 15:33:09.760'),
('cmuz3edd7000co00k5i9rwg11', '1206', 'Ternak', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.707', '2026-10-20 15:33:09.814'),
('cmuz3eddv000do00kfrdje5i1', '1207', 'Ikan Budidaya', 'Aset', 'Aset Tetap', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.731', '2026-10-20 15:33:09.874'),
('cmuz3edek000eo00kn4ekcy86', '2101', 'Utang Usaha', 'Kewajiban', 'Utang', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.756', '2026-10-20 15:33:09.935'),
('cmuz3edf8000fo00kbrtpdr9d', '2102', 'Utang Gaji / Kasbon Karyawan', 'Kewajiban', 'Utang', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.780', '2026-10-20 15:33:10.018'),
('cmuz3edfw000go00kqnrj2x6o', '2103', 'Utang Pajak', 'Kewajiban', 'Utang', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.804', '2026-10-20 15:33:10.078'),
('cmuz3edgv000ho00k1ild2zra', '2104', 'Utang Lain-lain', 'Kewajiban', 'Utang', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.839', '2026-10-20 15:33:10.170'),
('cmuz3edhk000io00k9i1104o5', '3101', 'Modal Disetor / Setoran Pemilik (Bapak)', 'Modal', 'Modal', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.864', '2026-10-20 15:33:10.234'),
('cmuz3edi8000jo00kr0q4blsd', '3102', 'Modal Disetor / Setoran Pemilik (Riki)', 'Modal', 'Modal', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.888', '2026-10-20 15:33:10.323'),
('cmuz3ediw000ko00kd1fi0nrz', '3103', 'Prive / Penarikan Modal', 'Modal', 'Modal', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.912', '2026-10-20 15:33:10.383'),
('cmuz3edjl000lo00kc3t98ybr', '3104', 'Laba Ditahan (Akumulasi)', 'Modal', 'Laba Ditahan', 'NETRAL', NULL, 1, NULL, '2026-10-08 12:25:05.937', '2026-10-20 15:33:10.432'),
('cmuz3edkb000mo00kiilbuae0', '4101', 'Pendapatan Penjualan Hasil Kebun', 'Pendapatan', 'Pendapatan Usaha', 'PEMASUKAN', NULL, 1, NULL, '2026-10-08 12:25:05.963', '2026-10-20 15:33:10.498'),
('cmuz3edky000no00kr0uzriwf', '4102', 'Pendapatan Penjualan Ternak (Ayam)', 'Pendapatan', 'Pendapatan Usaha', 'PEMASUKAN', NULL, 1, NULL, '2026-10-08 12:25:05.986', '2026-10-20 15:33:10.583'),
('cmuz3edlm000oo00k0n20gzpr', '4103', 'Pendapatan Penjualan Ikan', 'Pendapatan', 'Pendapatan Usaha', 'PEMASUKAN', NULL, 1, NULL, '2026-10-08 12:25:06.010', '2026-10-20 15:33:10.638'),
('cmuz3edm9000po00k9w09m0a9', '4104', 'Pendapatan Lain-lain', 'Pendapatan', 'Pendapatan Lainnya', 'PEMASUKAN', NULL, 1, NULL, '2026-10-08 12:25:06.033', '2026-10-20 15:33:10.732'),
('cmuz3edmy000qo00kxnp38654', '4105', 'Penerimaan Piutang Usaha', 'Pendapatan', 'Pendapatan Lainnya', 'PEMASUKAN', NULL, 1, NULL, '2026-10-08 12:25:06.058', '2026-10-20 15:33:10.784'),
('cmuz3edo5000ro00kmpu6vgn7', '5101', 'Beban Upah dan Gaji Pekerja', 'Beban', 'Beban Tenaga Kerja', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.101', '2026-10-20 15:33:10.836'),
('cmuz3edqd000so00ktszx8kte', '5201', 'Beban Pupuk dan Obat-obatan', 'Beban', 'Beban Produksi', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.181', '2026-10-20 15:33:10.894'),
('cmuz3edu4000to00kt6hlom32', '5202', 'Beban Pakan dan Obat Ternak', 'Beban', 'Beban Produksi', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.316', '2026-10-20 15:33:10.953'),
('cmuz3edvc000uo00kfv3bjkwn', '5203', 'Beban Pembelian Bibit/Benih Tanaman Semusim', 'Beban', 'Beban Produksi', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.360', '2026-10-20 15:33:11.040'),
('cmuz3edwl000vo00k0792oofc', '5204', 'Beban Pembelian Bibit/DOC/Ternak', 'Beban', 'Beban Produksi', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.405', '2026-10-20 15:33:11.098'),
('cmuz3edx9000wo00kowfmqha6', '5205', 'Beban Panen dan Pengolahan Hasil Ternak', 'Beban', 'Beban Produksi', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.429', '2026-10-20 15:33:11.160'),
('cmuz3edxw000xo00kjbzwpkh8', '5301', 'Beban Perlengkapan Kebun', 'Beban', 'Beban Perlengkapan & Peralatan', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.452', '2026-10-20 15:33:11.245'),
('cmuz3edyk000yo00kbkd3y83s', '5302', 'Beban Peralatan Kecil', 'Beban', 'Beban Perlengkapan & Peralatan', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.476', '2026-10-20 15:33:11.303'),
('cmuz3edz8000zo00kxsqtcl61', '5401', 'Beban Transportasi dan BBM', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.500', '2026-10-20 15:33:11.354'),
('cmuz3edzw0010o00k5hovv78d', '5402', 'Beban Lain-lain/Belum Teridentifikasi', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.524', '2026-10-20 15:33:11.419'),
('cmuz3ee0k0011o00kh3foyw25', '5403', 'Beban Sewa Tanah/Garapan', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.548', '2026-10-20 15:33:11.501'),
('cmuz3ee180012o00kq2ftqn99', '5404', 'Beban Listrik', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.572', '2026-10-20 15:33:11.558'),
('cmuz3ee1w0013o00k94sj0ajn', '5405', 'Beban Air/PDAM', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.596', '2026-10-20 15:33:11.624'),
('cmuz3ee2k0014o00kv2ui3r63', '5406', 'Beban Internet/Telepon/WIFI', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.620', '2026-10-20 15:33:11.709'),
('cmuz3ee370015o00k94u9q5u3', '5407', 'Beban Pajak', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.643', '2026-10-20 15:33:11.760'),
('cmuz3ee3x0016o00kp6g121bh', '5408', 'Beban Penyusutan Aset Tetap', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.669', '2026-10-20 15:33:11.808'),
('cmuz3ee4l0017o00k1q8a792m', '5409', 'Beban Perawatan & Reparasi', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.693', '2026-10-20 15:33:11.860'),
('cmuz3ee590018o00k5rxggb3n', '5410', 'Beban Administrasi & Umum', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.717', '2026-10-20 15:33:11.919'),
('cmuz3ee5w0019o00kfjp0mer0', '5411', 'Beban Perlengkapan Kantor / ATK', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.740', '2026-10-20 15:33:12.012'),
('cmuz3ee6k001ao00kqlha11mp', '5412', 'Beban Konsumsi', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.764', '2026-10-20 15:33:12.073'),
('cmuz3ee78001bo00koi5llxax', '5413', 'Beban Mess', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.788', '2026-10-20 15:33:12.134'),
('cmuz3ee7v001co00k5q2el3hr', '5414', 'Beban Perlengkapan & Pemeliharaan Jaringan Air', 'Beban', 'Beban Operasional', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.811', '2026-10-20 15:33:12.218'),
('cmuz3ee8j001do00klezqksiy', '5501', 'Pelunasan Hutang Usaha', 'Beban', 'Pelunasan Hutang', 'PENGELUARAN', NULL, 1, NULL, '2026-10-08 12:25:06.835', '2026-10-20 15:33:12.273');

-- --------------------------------------------------------

--
-- Table structure for table `anggaran_item`
--

CREATE TABLE `anggaran_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `anggaranId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kodeAkun` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tahun` int NOT NULL,
  `bulan` int NOT NULL,
  `nominal` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `anggaran_laba_rugi`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `aset`
--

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

--
-- Dumping data for table `aset`
--

INSERT INTO `aset` (`id`, `namaAset`, `jumlah`, `kategori`, `kondisi`, `status`, `nilaiAset`, `tanggalPerolehan`, `statusAset`, `deskripsi`, `tanggalAkuisisi`, `biayaAkuisisi`, `akunAset`, `akunKredit`, `tags`, `noTransaksiAset`, `transaksiKasId`, `tagihanId`, `metodeSusut`, `masaManfaatBulan`, `nilaiResidu`, `akunBebanSusut`, `akunAkumulasi`, `tanggalMulaiSusut`, `tanggalLepas`, `hargaJual`, `noTransaksiLepas`, `caraLepas`, `keteranganLepas`, `statusPembayaran`, `akunPenerima`, `untungRugi`, `transaksiKasJualId`, `tagihanPiutangId`, `createdAt`, `updatedAt`) VALUES
('AST-001', 'Truk Pengangkut Buah', 1, 'Mesin & Peralatan Pertanian/Peternakan', 'Baik', 'Aktif', 250000000.00, '2026-01-15 07:00:00.000', 'AKTIF', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'BELUM_DIKONFIRMASI', NULL, NULL, NULL, NULL, '2026-09-14 11:34:26.969', '2026-10-20 15:33:14.380'),
('AST-002', 'Mesin Genset', 1, 'Mesin & Peralatan Pertanian/Peternakan', 'Baik', 'Aktif', 35000000.00, '2026-02-01 07:00:00.000', 'AKTIF', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'BELUM_DIKONFIRMASI', NULL, NULL, NULL, NULL, '2026-09-14 11:34:26.995', '2026-10-20 15:33:14.435'),
('AST-003', 'Traktor', 1, 'Mesin & Peralatan Pertanian/Peternakan', 'Baik', 'Aktif', 180000000.00, '2026-01-20 07:00:00.000', 'AKTIF', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'BELUM_DIKONFIRMASI', NULL, NULL, NULL, NULL, '2026-09-14 11:34:27.018', '2026-10-20 15:33:14.485'),
('AST-004', 'Gudang Penyimpanan', 1, 'Bangunan & Instalasi', 'Baik', 'Aktif', 90000000.00, '2025-12-10 07:00:00.000', 'AKTIF', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'BELUM_DIKONFIRMASI', NULL, NULL, NULL, NULL, '2026-09-14 11:34:27.043', '2026-10-20 15:33:14.537'),
('AST-005', 'Kursi', 1, 'Perabotan & Peralatan Kantor/Villa', 'Rusak Ringan', 'Tidak Digunakan', 2300000.00, '2026-09-09 07:00:00.000', 'AKTIF', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 'BELUM_DIKONFIRMASI', NULL, NULL, NULL, NULL, '2026-09-14 11:34:27.066', '2026-10-20 15:33:14.625');

-- --------------------------------------------------------

--
-- Table structure for table `biaya`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `blok`
--

CREATE TABLE `blok` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `luasHa` double DEFAULT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `blok`
--

INSERT INTO `blok` (`id`, `kode`, `nama`, `luasHa`, `createdAt`) VALUES
('cmu0r0t3u000f2w0k7six4wj7', 'A', 'Blok A', 30, '2026-09-14 11:34:27.546'),
('cmu0r0t4k000g2w0kqq9htv09', 'B', 'Blok B', 30, '2026-09-14 11:34:27.572'),
('cmu0r0t56000h2w0kpe0831yn', 'C', 'Blok C', 30, '2026-09-14 11:34:27.594'),
('cmu0r0t5y000i2w0k0iw75r7v', 'D', 'Blok D', 30, '2026-09-14 11:34:27.622');

-- --------------------------------------------------------

--
-- Table structure for table `bukti_transaksi`
--

CREATE TABLE `bukti_transaksi` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `transaksiId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_pembelian`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_pembelian_item`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_pembelian_lampiran`
--

CREATE TABLE `dokumen_pembelian_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_pembelian_referensi`
--

CREATE TABLE `dokumen_pembelian_referensi` (
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_penjualan`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_penjualan_item`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_penjualan_lampiran`
--

CREATE TABLE `dokumen_penjualan_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `dokumen_penjualan_referensi`
--

CREATE TABLE `dokumen_penjualan_referensi` (
  `dokumenId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `faktur_pembelian`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `faktur_pembelian_item`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `faktur_pembelian_lampiran`
--

CREATE TABLE `faktur_pembelian_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fakturId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `faktur_pembelian_referensi`
--

CREATE TABLE `faktur_pembelian_referensi` (
  `fakturId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `refId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `gudang`
--

CREATE TABLE `gudang` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kode` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `status` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'AKTIF',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `jadwal_perawatan`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `karyawan`
--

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

--
-- Dumping data for table `karyawan`
--

INSERT INTO `karyawan` (`id`, `namaLengkap`, `jabatan`, `statusKerja`, `gajiPokok`, `tanggalMasuk`, `telepon`, `email`, `alamat`, `tanggalLahir`, `jenisKelamin`, `lokasiKerja`, `createdAt`, `updatedAt`) VALUES
('EMP-001', 'Joko Tani', 'Mandor', 'TETAP', 3500000.00, '2023-01-10 07:00:00.000', '081234567890', 'joko.tani@ptbst.id', 'Perumahan Bumi Surya, Blok A', '1985-06-15 07:00:00.000', 'LAKI_LAKI', 'Blok A', '2026-09-14 11:34:26.848', '2026-10-20 15:33:14.013');

-- --------------------------------------------------------

--
-- Table structure for table `kontak`
--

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

--
-- Dumping data for table `kontak`
--

INSERT INTO `kontak` (`id`, `nama`, `tipe`, `perusahaan`, `email`, `noHp`, `noTelepon`, `alamat`, `catatan`, `kodeKaryawan`, `jabatan`, `statusKerja`, `lokasiKerja`, `tanggalMasuk`, `gajiPokok`, `tanggalLahir`, `jenisKelamin`, `createdAt`, `updatedAt`) VALUES
('cmuz3eew0001fo00kvlaynkey', 'Joko Tani', 'KARYAWAN', NULL, 'joko.tani@ptbst.id', '081234567890', NULL, 'Perumahan Bumi Surya, Blok A', 'Migrasi dari Data Karyawan', 'EMP-001', 'Mandor', 'TETAP', 'Blok A', '2023-01-10 07:00:00.000', 3500000.00, '1985-06-15 07:00:00.000', 'LAKI_LAKI', '2026-10-08 12:25:07.680', '2026-10-20 15:33:14.127');

-- --------------------------------------------------------

--
-- Table structure for table `lowongan`
--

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

--
-- Dumping data for table `lowongan`
--

INSERT INTO `lowongan` (`id`, `judul`, `divisi`, `lokasi`, `tipe`, `deskripsi`, `kualifikasi`, `deadline`, `isActive`, `createdAt`, `updatedAt`) VALUES
('cmvgfgg9i0000x40k2ffxvg7z', 'Admin Keuangan', 'Keuangan', 'Kantor Kebun', 'KERJA', 'Mengelola pembukuan kas, faktur, dan laporan keuangan bulanan perkebunan.', 'Pendidikan D3/S1 Akuntansi\nMahir Excel & software akuntansi\nTeliti dan jujur', '2026-11-30 07:00:00.000', 1, '2026-10-20 15:34:43.159', '2026-10-20 15:34:43.159'),
('cmvgfggdj0001x40kb8cindbn', 'Petugas Lapangan Pohon', 'Operasional', 'Blok A-D', 'KERJA', 'Pendataan pohon, input kesehatan pohon via scan QR, dan pelaporan panen harian.', 'SMA/SMK sederajat\nMau bekerja di lapangan\nMenguasai smartphone', '2026-11-15 07:00:00.000', 1, '2026-10-20 15:34:43.303', '2026-10-20 15:34:43.303'),
('cmvgfgghv0002x40kxmoarlao', 'Magang Digital Marketing', 'Pemasaran', 'Kantor Kebun', 'MAGANG', 'Membantu konten media sosial, dokumentasi kebun, dan katalog produk durian, alpukat, dan jambu.', 'Mahasiswa tingkat akhir / fresh graduate\nSuka konten & foto/video\nDurasi 3-6 bulan', '2026-12-15 07:00:00.000', 1, '2026-10-20 15:34:43.459', '2026-10-20 15:34:43.459');

-- --------------------------------------------------------

--
-- Table structure for table `panen`
--

CREATE TABLE `panen` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pohonId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `tanggalPanen` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `jumlahKg` decimal(10,2) NOT NULL,
  `petugasId` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `catatan` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pelamar`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `pelanggan`
--

CREATE TABLE `pelanggan` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_beli_item`
--

CREATE TABLE `pengiriman_beli_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_beli_lampiran`
--

CREATE TABLE `pengiriman_beli_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_item`
--

CREATE TABLE `pengiriman_item` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `deskripsi` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `kuantitas` decimal(12,2) NOT NULL,
  `unit` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `jumlah` decimal(15,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_lampiran`
--

CREATE TABLE `pengiriman_lampiran` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `pengirimanId` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileName` varchar(255) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileUrl` varchar(512) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileType` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `fileSize` int NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_pembelian`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `pengiriman_penjualan`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `persediaan_barang`
--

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

--
-- Dumping data for table `persediaan_barang`
--

INSERT INTO `persediaan_barang` (`id`, `namaBarang`, `kategori`, `kodeAkunCOA`, `stokAwal`, `satuan`, `hargaSatuan`, `keterangan`, `fotoUrl`, `barcode`, `tipeProduk`, `sumberProduk`, `hargaBeli`, `hargaJual`, `hargaRataRataManual`, `hargaBeliTerakhirManual`, `batasMinimum`, `createdAt`, `updatedAt`) VALUES
('BRG-001', 'Bibit Durian Montong', 'Bibit/Benih', NULL, 120, 'polybag', 35000.00, 'Okulasi, tinggi ±40cm, siap tanam', NULL, NULL, 'BARANG', NULL, NULL, 35000.00, NULL, NULL, 20, '2026-10-08 12:44:22.274', '2026-10-20 15:33:14.679'),
('BRG-002', 'Bibit Durian Bawor', 'Bibit/Benih', NULL, 45, 'polybag', 40000.00, 'Okulasi, tinggi ±40cm, siap tanam', '/uploads/produk/1792522885379-lh4ihtdgpoi.jpg', NULL, 'BARANG', NULL, NULL, 40000.00, NULL, NULL, 20, '2026-10-08 12:44:22.307', '2026-10-21 02:01:30.222'),
('BRG-003', 'Bibit Alpukat Mentega', 'Bibit/Benih', NULL, 8, 'polybag', 25000.00, 'Sambung pucuk, sehat, siap tanam', '/uploads/produk/1792522868799-zhjzuc3efo.jpg', NULL, 'BARANG', NULL, NULL, 25000.00, NULL, NULL, 20, '2026-10-08 12:44:22.333', '2026-10-21 02:01:13.527'),
('BRG-004', 'Bibit Jambu Kristal', 'Bibit/Benih', NULL, 64, 'polybag', 20000.00, 'Cangkok unggul, cepat berbuah', '/uploads/produk/1792522805663-i9ah18aa0yc.jpg', NULL, 'BARANG', NULL, NULL, 20000.00, NULL, NULL, 20, '2026-10-08 12:44:22.360', '2026-10-21 02:00:11.379');

-- --------------------------------------------------------

--
-- Table structure for table `pohon`
--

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

--
-- Dumping data for table `pohon`
--

INSERT INTO `pohon` (`id`, `namaPohon`, `varietas`, `lokasiBlok`, `tanggalTanam`, `koordinat`, `hasilPanen`, `pemupukan`, `pengobatan`, `tinggiM`, `lingkarBatangCm`, `phTanah`, `diukurPada`, `fotoGeotagUrl`, `latitude`, `longitude`, `geotagAccuracy`, `geotagTimestamp`, `geotagSource`, `geotagAdminId`, `geotagUpdatedAt`, `status`, `createdAt`, `updatedAt`) VALUES
('PHN-BLK-02', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 24.00, 7.0, '2026-10-21 12:53:15.203', '/uploads/pohon-geotag/1792561993175-akomod207fp.jpg', -6.927978, 106.850098, NULL, '2026-10-21 12:53:13.988', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:30:05.718', 'SEHAT', '2026-10-21 12:53:15.213', '2026-11-09 11:30:05.718'),
('PHN-BLK-03', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 20.00, 6.0, '2026-10-21 12:55:50.664', '/uploads/pohon-geotag/1792562148719-9e1hg2jdqwa.jpg', -6.927978, 106.850098, NULL, '2026-10-21 12:55:49.700', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:29:50.968', 'SEHAT', '2026-10-21 12:55:50.668', '2026-11-09 11:29:50.968'),
('PHN-BLK-04', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 30.00, 6.9, '2026-10-21 13:26:35.723', '/uploads/pohon-geotag/1792563993767-d33zhfmf4pq.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:26:34.491', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:26:35.732', 'SEHAT', '2026-10-21 13:26:35.732', '2026-10-21 13:26:35.732'),
('PHN-BLK-05', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 22.00, 7.0, '2026-10-21 13:30:01.158', '/uploads/pohon-geotag/1792564199230-0p3iuviea8o.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:30:00.209', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:30:01.161', 'SEHAT', '2026-10-21 13:30:01.161', '2026-10-21 13:30:01.161'),
('PHN-BLK-06', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 32.00, 7.0, '2026-10-21 13:33:27.030', '/uploads/pohon-geotag/1792564405032-r5rbxrepni.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:33:26.044', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:33:27.033', 'SEHAT', '2026-10-21 13:33:27.033', '2026-10-21 13:33:27.033'),
('PHN-BLK-07', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 32.00, 7.0, '2026-10-21 13:39:44.264', '/uploads/pohon-geotag/1792564781676-eivjpw3yn0b.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:39:42.647', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:39:44.275', 'SEHAT', '2026-10-21 13:39:44.275', '2026-10-21 13:39:44.275'),
('PHN-BLK-08', 'Durian', 'Durian Kim Hong', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 2.55, 30.00, 6.9, '2026-10-21 13:47:41.351', '/uploads/pohon-geotag/1792565259355-ftiaibjmcp9.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:47:40.138', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:47:41.359', 'SEHAT', '2026-10-21 13:47:41.359', '2026-10-21 13:47:41.359'),
('PHN-BLK-09', 'Durian', 'Durian Sultan', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.70, NULL, 7.0, '2026-10-21 13:52:24.754', '/uploads/pohon-geotag/1792565542776-efvdq8lc6tp.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:52:23.572', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:52:24.759', 'SEHAT', '2026-10-21 13:52:24.759', '2026-10-21 13:52:24.759'),
('PHN-BLK-10', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 30.00, 6.9, '2026-10-21 13:56:39.197', '/uploads/pohon-geotag/1792565797253-49g1bj75l36.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:56:38.265', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:56:39.200', 'SEHAT', '2026-10-21 13:56:39.200', '2026-10-21 13:56:39.200'),
('PHN-BLK-100', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 17.00, 7.0, '2026-11-05 12:16:07.862', '/uploads/pohon-geotag/1793855765473-xtkdazksg6m.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:16:07.306', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:16:07.864', 'SEHAT', '2026-11-05 12:16:07.864', '2026-11-05 12:16:07.864'),
('PHN-BLK-101', 'Durian', 'Durian Bawor', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 22.00, 7.0, '2026-11-05 12:23:39.877', '/uploads/pohon-geotag/1793856217807-t0n7dyrlnv.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:23:39.728', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:23:39.887', 'SEHAT', '2026-11-05 12:23:39.887', '2026-11-05 12:23:39.887'),
('PHN-BLK-102', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 10.00, 6.9, '2026-11-05 12:24:53.584', '/uploads/pohon-geotag/1793856291717-jesloxo6skq.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:24:53.781', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:24:53.588', 'SEHAT', '2026-11-05 12:24:53.588', '2026-11-05 12:24:53.588'),
('PHN-BLK-103', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 13.00, 6.9, '2026-11-05 12:26:20.454', '/uploads/pohon-geotag/1793856378451-334lwhyj48o.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:26:20.292', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:26:20.456', 'SEHAT', '2026-11-05 12:26:20.456', '2026-11-05 12:26:20.456'),
('PHN-BLK-104', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 7.00, 6.9, '2026-11-05 12:27:36.872', '/uploads/pohon-geotag/1793856455031-0sdr7gyqvg4.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:27:37.095', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:27:36.875', 'SEHAT', '2026-11-05 12:27:36.875', '2026-11-05 12:27:36.875'),
('PHN-BLK-105', 'Durian', 'Durian Montong', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.88, NULL, 7.0, '2026-11-05 12:28:46.656', '/uploads/pohon-geotag/1793856524641-ek5vh7avmce.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:28:46.483', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:28:46.659', 'SEHAT', '2026-11-05 12:28:46.659', '2026-11-05 12:28:46.659'),
('PHN-BLK-106', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 17.00, 7.0, '2026-11-05 12:37:13.326', '/uploads/pohon-geotag/1793857030778-3hyw09hip7b.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:37:10.948', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:37:13.337', 'SEHAT', '2026-11-05 12:37:13.337', '2026-11-05 12:37:13.337'),
('PHN-BLK-107', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 16.00, 7.0, '2026-11-05 12:38:25.361', '/uploads/pohon-geotag/1793857103413-1qf6t9w6abv.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:38:25.382', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:38:25.376', 'SEHAT', '2026-11-05 12:38:25.376', '2026-11-05 12:38:25.376'),
('PHN-BLK-108', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 19.00, 7.0, '2026-11-05 12:39:34.732', '/uploads/pohon-geotag/1793857171369-qo4li8rsman.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:39:33.234', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:39:34.736', 'SEHAT', '2026-11-05 12:39:34.736', '2026-11-05 12:39:34.736'),
('PHN-BLK-109', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 18.00, 7.0, '2026-11-05 12:40:21.685', '/uploads/pohon-geotag/1793857219810-rupfktbbveb.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:40:21.674', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:40:21.688', 'SEHAT', '2026-11-05 12:40:21.688', '2026-11-05 12:40:21.688'),
('PHN-BLK-11', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 6.9, '2026-10-21 13:59:33.029', '/uploads/pohon-geotag/1792565970831-22o9ug92fux.jpg', -6.927978, 106.850098, NULL, '2026-10-21 13:59:31.841', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:29:33.748', 'SEHAT', '2026-10-21 13:59:33.032', '2026-11-09 11:29:33.748'),
('PHN-BLK-110', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 23.00, 6.9, '2026-11-05 12:41:22.272', '/uploads/pohon-geotag/1793857280449-hc3a1vwzf9t.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:41:22.307', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:41:22.276', 'SEHAT', '2026-11-05 12:41:22.276', '2026-11-05 12:41:22.276'),
('PHN-BLK-111', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 26.00, 7.0, '2026-11-05 12:42:31.045', '/uploads/pohon-geotag/1793857349157-20648dndlvp.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:42:31.236', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:42:31.048', 'SEHAT', '2026-11-05 12:42:31.048', '2026-11-05 12:42:31.048'),
('PHN-BLK-112', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 29.00, 7.0, '2026-11-05 12:43:28.850', '/uploads/pohon-geotag/1793857406458-2jduec072ag.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:43:28.214', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:43:28.861', 'SEHAT', '2026-11-05 12:43:28.861', '2026-11-05 12:43:28.861'),
('PHN-BLK-113', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 8.00, 7.0, '2026-11-05 12:44:25.758', '/uploads/pohon-geotag/1793857463670-7ezkhcriyet.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:44:25.543', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:44:25.763', 'SEHAT', '2026-11-05 12:44:25.763', '2026-11-05 12:44:25.763'),
('PHN-BLK-114', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 12.00, 7.0, '2026-11-05 12:45:13.378', '/uploads/pohon-geotag/1793857511515-vuvw6t0yd4.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:45:13.602', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:45:13.380', 'SEHAT', '2026-11-05 12:45:13.380', '2026-11-05 12:45:13.380'),
('PHN-BLK-115', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 12.00, 7.0, '2026-11-05 12:45:58.940', '/uploads/pohon-geotag/1793857556706-pxi8f37mk3.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:45:58.572', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:45:58.940', 'SEHAT', '2026-11-05 12:45:58.940', '2026-11-05 12:45:58.940'),
('PHN-BLK-116', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 30.00, 7.0, '2026-11-05 12:47:32.995', '/uploads/pohon-geotag/1793857650851-rwkcx9sj0f.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:47:32.920', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:47:32.998', 'SEHAT', '2026-11-05 12:47:32.998', '2026-11-05 12:47:32.998'),
('PHN-BLK-117', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 20.00, 7.0, '2026-11-05 12:48:33.230', '/uploads/pohon-geotag/1793857711265-ssmztnwc1rf.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:48:33.137', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:48:33.233', 'SEHAT', '2026-11-05 12:48:33.233', '2026-11-05 12:48:33.233'),
('PHN-BLK-118', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 11.00, 7.0, '2026-11-05 12:49:41.558', '/uploads/pohon-geotag/1793857779597-tl56bj23exm.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:49:41.682', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:49:41.560', 'SEHAT', '2026-11-05 12:49:41.560', '2026-11-05 12:49:41.560'),
('PHN-BLK-119', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 23.00, 7.0, '2026-11-05 12:50:32.105', '/uploads/pohon-geotag/1793857830231-8ahty3xsudn.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:50:32.316', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:50:32.107', 'SEHAT', '2026-11-05 12:50:32.107', '2026-11-05 12:50:32.107'),
('PHN-BLK-12', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 6.7, '2026-10-21 14:02:23.053', '/uploads/pohon-geotag/1792566141052-h81c7jkhsgt.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:02:22.067', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:02:23.056', 'SEHAT', '2026-10-21 14:02:23.056', '2026-10-21 14:02:23.056'),
('PHN-BLK-120', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 29.00, 7.0, '2026-11-05 12:51:24.372', '/uploads/pohon-geotag/1793857882567-z55yxxh7ohr.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:51:24.648', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:51:24.372', 'SEHAT', '2026-11-05 12:51:24.372', '2026-11-05 12:51:24.372'),
('PHN-BLK-121', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 26.00, 7.0, '2026-11-05 12:52:17.324', '/uploads/pohon-geotag/1793857935460-yf6ds8fbxzd.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:52:16.842', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:52:17.327', 'SEHAT', '2026-11-05 12:52:17.327', '2026-11-05 12:52:17.327'),
('PHN-BLK-122', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 24.00, 7.0, '2026-11-05 12:53:06.450', '/uploads/pohon-geotag/1793857984581-139s7ob9qlyr.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:53:06.667', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:53:06.452', 'SEHAT', '2026-11-05 12:53:06.452', '2026-11-05 12:53:06.452'),
('PHN-BLK-123', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 25.00, 7.0, '2026-11-05 12:53:56.417', '/uploads/pohon-geotag/1793858034121-xkryiy762g8.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:53:56.191', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:53:56.419', 'SEHAT', '2026-11-05 12:53:56.419', '2026-11-05 12:53:56.419'),
('PHN-BLK-124', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 32.00, 7.0, '2026-11-05 12:54:51.585', '/uploads/pohon-geotag/1793858089492-1bqbqu5w2cd.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:54:51.365', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:30:42.886', 'PERLU_PERHATIAN', '2026-11-05 12:54:51.587', '2026-11-09 11:30:42.886'),
('PHN-BLK-125', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 30.00, 7.0, '2026-11-05 12:55:47.738', '/uploads/pohon-geotag/1793858145513-ooi6eqfjlm.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:55:47.380', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:55:47.738', 'SEHAT', '2026-11-05 12:55:47.738', '2026-11-05 12:55:47.738'),
('PHN-BLK-126', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 10.00, 7.0, '2026-11-05 12:56:32.085', '/uploads/pohon-geotag/1793858190138-p4m2iis26q8.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:56:32.018', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:56:32.088', 'SEHAT', '2026-11-05 12:56:32.088', '2026-11-05 12:56:32.088'),
('PHN-BLK-127', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 14.00, 6.5, '2026-11-05 12:58:43.837', '/uploads/pohon-geotag/1793858239788-wgpe4k2mb5.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:57:21.510', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:58:43.843', 'SEHAT', '2026-11-05 12:57:21.627', '2026-11-05 12:58:43.843'),
('PHN-BLK-128', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.50, NULL, 7.0, '2026-11-05 12:58:16.596', '/uploads/pohon-geotag/1793858294639-qnz1eib7w9s.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:58:16.736', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:58:16.600', 'SEHAT', '2026-11-05 12:58:16.600', '2026-11-05 12:58:16.600'),
('PHN-BLK-129', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.75, NULL, 7.0, '2026-11-05 12:59:43.362', '/uploads/pohon-geotag/1793858381432-2vbd2xbzkpc.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:59:43.497', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:59:43.364', 'SEHAT', '2026-11-05 12:59:43.364', '2026-11-05 12:59:43.364'),
('PHN-BLK-13', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 18.00, 6.5, '2026-10-21 14:04:35.652', '/uploads/pohon-geotag/1792566273669-z6it81h9y5h.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:04:34.700', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:04:35.655', 'SEHAT', '2026-10-21 14:04:35.655', '2026-10-21 14:04:35.655'),
('PHN-BLK-14', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 22.00, 6.5, '2026-10-21 14:06:35.997', '/uploads/pohon-geotag/1792566394062-aedxt5ollr.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:06:35.093', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:06:35.999', 'SEHAT', '2026-10-21 14:06:35.999', '2026-10-21 14:06:35.999'),
('PHN-BLK-15', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 23.00, 6.9, '2026-10-21 14:09:18.939', '/uploads/pohon-geotag/1792566556453-eqiv94b2cv.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:09:16.690', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:09:18.941', 'SEHAT', '2026-10-21 14:09:18.941', '2026-10-21 14:09:18.941'),
('PHN-BLK-16', 'Durian', 'Durian Sunan', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, NULL, 7.0, '2026-10-21 14:11:58.447', '/uploads/pohon-geotag/1792566716477-jwa3jimbslp.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:11:57.302', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:11:58.448', 'SEHAT', '2026-10-21 14:11:58.448', '2026-10-21 14:11:58.448'),
('PHN-BLK-17', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 25.00, 7.0, '2026-10-21 14:15:57.332', '/uploads/pohon-geotag/1792566954985-uc19uw5mpu.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:15:55.754', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:15:57.342', 'SEHAT', '2026-10-21 14:15:57.342', '2026-10-21 14:15:57.342'),
('PHN-BLK-18', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 13.00, 7.0, '2026-10-21 14:19:39.472', '/uploads/pohon-geotag/1792567177405-u3pw2bwnbhd.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:19:38.432', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:19:39.475', 'SEHAT', '2026-10-21 14:19:39.475', '2026-10-21 14:19:39.475'),
('PHN-BLK-19', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 28.00, 6.9, '2026-10-21 14:22:09.155', '/uploads/pohon-geotag/1792567327186-qzz0piqtyfk.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:22:08.220', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:22:09.158', 'SEHAT', '2026-10-21 14:22:09.158', '2026-10-21 14:22:09.158'),
('PHN-BLK-20', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 11.00, 6.9, '2026-10-21 14:24:58.188', '/uploads/pohon-geotag/1792567496243-y2vzhz8nad.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:24:57.040', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:24:58.190', 'SEHAT', '2026-10-21 14:24:58.190', '2026-10-21 14:24:58.190'),
('PHN-BLK-21', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 10.00, 7.0, '2026-10-21 14:26:40.544', '/uploads/pohon-geotag/1792567598306-7w3w2kvb7v6.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:26:38.400', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:26:40.555', 'SEHAT', '2026-10-21 14:26:40.555', '2026-10-21 14:26:40.555'),
('PHN-BLK-22', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 24.00, 5.9, '2026-10-21 14:28:14.207', '/uploads/pohon-geotag/1792567691920-a1qhuyvzznp.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:28:12.750', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:28:14.213', 'SEHAT', '2026-10-21 14:28:14.213', '2026-10-21 14:28:14.213'),
('PHN-BLK-23', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 18.00, 6.4, '2026-10-21 14:30:06.736', '/uploads/pohon-geotag/1792567804835-f3hn910d6ut.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:30:05.889', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:30:06.738', 'SEHAT', '2026-10-21 14:30:06.738', '2026-10-21 14:30:06.738'),
('PHN-BLK-24', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 23.00, 6.9, '2026-10-21 14:32:32.276', '/uploads/pohon-geotag/1792567950010-0b2mtl6krgik.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:32:31.062', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:32:32.278', 'SEHAT', '2026-10-21 14:32:32.278', '2026-10-21 14:32:32.278'),
('PHN-BLK-25', 'Durian', 'Durian Anghea', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.70, NULL, 5.9, '2026-10-21 14:36:53.558', '/uploads/pohon-geotag/1792568211602-x2er5ocnabd.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:36:52.435', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:36:53.560', 'SEHAT', '2026-10-21 14:36:53.560', '2026-10-21 14:36:53.560'),
('PHN-BLK-26', 'Durian', 'Durian Pelangi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.61, NULL, 6.0, '2026-10-21 14:39:35.220', '/uploads/pohon-geotag/1792568373226-t2fz1plw2o9.jpg', -6.927978, 106.850098, NULL, '2026-10-21 14:39:32.886', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 14:39:35.222', 'SEHAT', '2026-10-21 14:39:35.222', '2026-10-21 14:39:35.222'),
('PHN-BLK-27', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 10.00, 6.9, '2026-10-21 15:13:28.426', '/uploads/pohon-geotag/1792570405488-wnnrge0p8p8.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:13:24.725', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:13:28.437', 'SEHAT', '2026-10-21 15:13:28.437', '2026-10-21 15:13:28.437'),
('PHN-BLK-28', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 25.00, 7.0, '2026-10-21 15:15:49.556', '/uploads/pohon-geotag/1792570547285-89mp4o37nrl.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:15:48.094', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:15:49.561', 'SEHAT', '2026-10-21 15:15:49.561', '2026-10-21 15:15:49.561'),
('PHN-BLK-29', 'Durian', 'Durian D.Lai', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.40, NULL, 7.0, '2026-10-21 15:17:55.799', '/uploads/pohon-geotag/1792570673821-po6yzy8r7t.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:17:54.889', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:17:55.802', 'SEHAT', '2026-10-21 15:17:55.802', '2026-10-21 15:17:55.802'),
('PHN-BLK-30', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 29.00, 7.0, '2026-10-21 15:20:02.580', '/uploads/pohon-geotag/1792570800611-c9zmftyfqj.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:20:01.652', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:20:02.582', 'SEHAT', '2026-10-21 15:20:02.582', '2026-10-21 15:20:02.582'),
('PHN-BLK-31', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 16.00, 7.0, '2026-10-21 15:23:59.129', '/uploads/pohon-geotag/1792571037226-cwsvrd1cdes.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:23:58.320', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:23:59.132', 'SEHAT', '2026-10-21 15:23:59.132', '2026-10-21 15:23:59.132'),
('PHN-BLK-32', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 24.00, 7.0, '2026-10-21 15:26:31.038', '/uploads/pohon-geotag/1792571188790-kaq18oqkz3h.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:26:29.894', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:26:31.040', 'SEHAT', '2026-10-21 15:26:31.040', '2026-10-21 15:26:31.040'),
('PHN-BLK-33', 'Durian', 'Durian Lokal 1', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 42.00, 7.0, '2026-10-21 15:28:02.792', '/uploads/pohon-geotag/1792571280565-raiks1o8ub.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:28:01.657', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:28:02.793', 'SEHAT', '2026-10-21 15:28:02.793', '2026-10-21 15:28:02.793'),
('PHN-BLK-34', 'Durian', 'Durian Lokal 2', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 43.00, 7.0, '2026-10-21 15:32:05.644', '/uploads/pohon-geotag/1792571523686-5volx4wf3b8.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:32:04.576', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:32:05.647', 'SEHAT', '2026-10-21 15:32:05.647', '2026-10-21 15:32:05.647'),
('PHN-BLK-35', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 19.00, 7.0, '2026-10-21 15:33:45.110', '/uploads/pohon-geotag/1792571623271-f51c72veox.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:33:42.858', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:33:45.112', 'SEHAT', '2026-10-21 15:33:45.112', '2026-10-21 15:33:45.112'),
('PHN-BLK-36', 'Durian', 'Durian Petruk', 'Blok B', '2026-10-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.57, NULL, 7.0, '2026-10-21 15:35:19.942', '/uploads/pohon-geotag/1792571717981-aeu2ii3jdle.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:35:17.940', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:35:19.945', 'SEHAT', '2026-10-21 15:35:19.945', '2026-10-21 15:35:19.945'),
('PHN-BLK-37', 'Durian', 'Durian Hepe', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, 1.72, NULL, 6.0, '2026-10-21 15:36:59.603', '/uploads/pohon-geotag/1792571817729-w7nw2eql3r.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:36:58.580', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:36:59.605', 'SEHAT', '2026-10-21 15:36:59.605', '2026-10-21 15:36:59.605'),
('PHN-BLK-38', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 24.00, 6.8, '2026-10-21 15:39:28.658', '/uploads/pohon-geotag/1792571966400-tn4c06ntc0o.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:39:27.128', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:39:28.669', 'SEHAT', '2026-10-21 15:39:28.669', '2026-10-21 15:39:28.669'),
('PHN-BLK-39', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-10-21 15:41:04.487', '/uploads/pohon-geotag/1792572062173-3gct7bhuvi8.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:41:03.075', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:41:04.491', 'SEHAT', '2026-10-21 15:41:04.491', '2026-10-21 15:41:04.491'),
('PHN-BLK-40', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 28.00, 6.8, '2026-10-21 15:43:20.922', '/uploads/pohon-geotag/1792572198924-s0yw8z5f4.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:43:19.826', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:43:20.924', 'SEHAT', '2026-10-21 15:43:20.924', '2026-10-21 15:43:20.924'),
('PHN-BLK-41', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 16.00, 7.0, '2026-10-21 15:44:16.361', '/uploads/pohon-geotag/1792572254481-sy99b7a244n.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:44:15.374', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:44:16.364', 'SEHAT', '2026-10-21 15:44:16.364', '2026-10-21 15:44:16.364'),
('PHN-BLK-42', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-10-21 15:47:18.773', '/uploads/pohon-geotag/1792572436439-92ogkonl4kr.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:47:17.562', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:47:18.773', 'SEHAT', '2026-10-21 15:47:18.773', '2026-10-21 15:47:18.773'),
('PHN-BLK-43', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-10-21 15:51:32.944', '/uploads/pohon-geotag/1792572690095-6j9gef33gsj.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:51:30.135', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:51:32.953', 'SEHAT', '2026-10-21 15:51:32.953', '2026-10-21 15:51:32.953'),
('PHN-BLK-44', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 19.00, 7.0, '2026-10-21 15:55:03.520', '/uploads/pohon-geotag/1792572901355-hlt1w287k3c.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:55:02.248', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:55:03.530', 'SEHAT', '2026-10-21 15:55:03.530', '2026-10-21 15:55:03.530'),
('PHN-BLK-45', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.927978, 106.850098', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-10-21 15:56:39.032', '/uploads/pohon-geotag/1792572997106-ubjgudpreqs.jpg', -6.927978, 106.850098, NULL, '2026-10-21 15:56:38.170', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 15:56:39.036', 'SEHAT', '2026-10-21 15:56:39.036', '2026-10-21 15:56:39.036'),
('PHN-BLK-46', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 15.00, 7.0, '2026-10-22 10:46:29.967', '/uploads/pohon-geotag/1792640787907-gf2ka42cy0m.jpg', -6.922411, 106.857758, NULL, '2026-10-22 10:46:30.490', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 10:46:29.976', 'SEHAT', '2026-10-22 10:46:29.976', '2026-10-22 10:46:29.976'),
('PHN-BLK-47', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 42.00, 6.9, '2026-10-22 11:15:57.814', '/uploads/pohon-geotag/1792642555523-n4v0o3yeqa.jpg', -6.92325, 106.858223, NULL, '2026-10-22 11:15:56.717', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:29:18.488', 'SEHAT', '2026-10-22 11:15:57.826', '2026-11-09 11:29:18.488'),
('PHN-BLK-48', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 7.00, 7.0, '2026-10-22 11:19:54.070', '/uploads/pohon-geotag/1792642792033-1i7d7kriu2t.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:19:54.606', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 11:19:54.075', 'SEHAT', '2026-10-22 11:19:54.075', '2026-10-22 11:19:54.075'),
('PHN-BLK-49', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 27.00, 7.0, '2026-10-22 11:28:31.879', '/uploads/pohon-geotag/1792643309829-io76ls78chq.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:28:32.585', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 11:28:31.889', 'SEHAT', '2026-10-22 11:28:31.889', '2026-10-22 11:28:31.889'),
('PHN-BLK-50', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 19.00, 6.9, '2026-10-22 11:39:23.325', '/uploads/pohon-geotag/1792643961340-99m7i2cmayq.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:39:23.912', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:29:02.828', 'SEHAT', '2026-10-22 11:39:23.334', '2026-11-09 11:29:02.828'),
('PHN-BLK-51', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 30.00, 7.0, '2026-10-22 11:46:33.352', '/uploads/pohon-geotag/1792644391433-84iykk9ep0u.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:46:34.271', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 11:46:33.352', 'SEHAT', '2026-10-22 11:46:33.352', '2026-10-22 11:46:33.352'),
('PHN-BLK-52', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 16.00, 7.0, '2026-10-22 11:49:41.657', '/uploads/pohon-geotag/1792644579316-y20qkmhl9so.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:49:41.990', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:28:39.345', 'SEHAT', '2026-10-22 11:49:41.659', '2026-11-09 11:28:39.345'),
('PHN-BLK-53', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 15.00, 7.0, '2026-10-22 11:54:44.358', '/uploads/pohon-geotag/1792644882340-c3cpahbiunb.jpg', -6.922411, 106.857758, NULL, '2026-10-22 11:54:45.235', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:28:24.890', 'SEHAT', '2026-10-22 11:54:44.360', '2026-11-09 11:28:24.890'),
('PHN-BLK-54', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 30.00, 7.0, '2026-10-22 12:00:11.600', '/uploads/pohon-geotag/1792645209580-923b8lpvr6e.jpg', -6.922411, 106.857758, NULL, '2026-10-22 12:00:11.654', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:28:05.563', 'SEHAT', '2026-10-22 12:00:11.602', '2026-11-09 11:28:05.563'),
('PHN-BLK-55', 'Durian', 'Durian Montong', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 18.00, 7.0, '2026-10-22 12:07:07.160', '/uploads/pohon-geotag/1792645625169-ligrkhg02ms.jpg', -6.922411, 106.857758, NULL, '2026-10-22 12:07:06.996', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:27:45.930', 'SEHAT', '2026-10-22 12:07:07.162', '2026-11-09 11:27:45.930'),
('PHN-BLK-56', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 13.00, 6.2, '2026-10-22 13:00:12.961', '/uploads/pohon-geotag/1792648810834-op3nuq5qdq.jpg', -6.922411, 106.857758, NULL, '2026-10-22 13:00:12.759', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 13:00:12.972', 'SEHAT', '2026-10-22 13:00:12.972', '2026-10-22 13:00:12.972'),
('PHN-BLK-57', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.922411, 106.857758', NULL, NULL, NULL, NULL, 11.00, 6.0, '2026-10-22 13:14:31.287', '/uploads/pohon-geotag/1792649668155-21uy7to0q26.jpg', -6.922411, 106.857758, NULL, '2026-10-22 13:14:28.568', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-22 13:14:31.296', 'SEHAT', '2026-10-22 13:14:31.296', '2026-10-22 13:14:31.296'),
('PHN-BLK-58', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 30.00, 7.0, '2026-10-26 08:56:14.519', '/uploads/pohon-geotag/1792979772007-0kyvyzbp09y.jpg', -6.92325, 106.858223, NULL, '2026-10-26 08:56:11.228', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:27:20.732', 'SEHAT', '2026-10-26 08:56:14.526', '2026-11-09 11:27:20.732'),
('PHN-BLK-59', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 31.00, 7.0, '2026-10-26 09:02:09.658', '/uploads/pohon-geotag/1792980127299-tcudituo7f8.jpg', -6.92325, 106.858223, NULL, '2026-10-26 09:01:56.243', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:27:03.019', 'SEHAT', '2026-10-26 09:02:09.666', '2026-11-09 11:27:03.019'),
('PHN-BLK-60', 'Durian', 'Durian Cane', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, NULL, NULL, NULL, '/uploads/pohon-geotag/1792980560961-yerkzmbh5w.jpg', -6.92325, 106.858223, NULL, '2026-10-26 09:09:20.129', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-09 11:26:41.164', 'SEHAT', '2026-10-26 09:09:23.567', '2026-11-09 11:26:41.164'),
('PHN-BLK-61', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 21.00, 5.0, '2026-10-26 09:16:00.394', '/uploads/pohon-geotag/1792980958319-v5p4ffmtxqe.jpg', -6.92325, 106.858223, NULL, '2026-10-26 09:15:56.504', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-26 09:16:00.405', 'SEHAT', '2026-10-26 09:16:00.405', '2026-10-26 09:16:00.405'),
('PHN-BLK-62', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 30.00, 6.2, '2026-10-26 09:17:34.998', '/uploads/pohon-geotag/1792981053114-13yxyiovunsa.jpg', -6.92325, 106.858223, NULL, '2026-10-26 09:17:32.693', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-26 09:17:35.003', 'SEHAT', '2026-10-26 09:17:35.003', '2026-10-26 09:17:35.003'),
('PHN-BLK-63', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 19.00, 7.0, '2026-10-26 09:20:06.593', '/uploads/pohon-geotag/1792981204583-6yre4msfey4.jpg', -6.92325, 106.858223, NULL, '2026-10-26 09:20:03.002', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-26 09:20:06.595', 'SEHAT', '2026-10-26 09:20:06.595', '2026-10-26 09:20:06.595'),
('PHN-BLK-64', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 19.00, 7.0, '2026-10-27 11:02:06.572', '/uploads/pohon-geotag/1793073724170-m3gozq5avg.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:02:05.901', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:02:06.581', 'SEHAT', '2026-10-27 11:02:06.581', '2026-10-27 11:02:06.581'),
('PHN-BLK-65', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 22.00, 7.0, '2026-10-27 11:08:01.156', '/uploads/pohon-geotag/1793074079158-7khuvhoihdd.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:08:01.110', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:08:01.166', 'SEHAT', '2026-10-27 11:08:01.166', '2026-10-27 11:08:01.166'),
('PHN-BLK-66', 'Durian', 'Durian Bawor', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 10.00, 7.0, '2026-10-27 11:09:15.258', '/uploads/pohon-geotag/1793074152711-hhrcd43lje.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:09:14.524', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:09:15.261', 'SEHAT', '2026-10-27 11:09:15.261', '2026-10-27 11:09:15.261'),
('PHN-BLK-67', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 24.00, 7.0, '2026-10-27 11:14:23.361', '/uploads/pohon-geotag/1793074461348-3xrypf4a2i.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:14:23.234', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:14:23.363', 'SEHAT', '2026-10-27 11:14:23.363', '2026-10-27 11:14:23.363'),
('PHN-BLK-68', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 18.00, 6.5, '2026-10-27 11:16:56.043', '/uploads/pohon-geotag/1793074614094-lj0igdxurx.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:16:55.901', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:16:56.047', 'SEHAT', '2026-10-27 11:16:56.047', '2026-10-27 11:16:56.047'),
('PHN-BLK-69', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 9.00, 6.0, '2026-10-27 11:21:01.971', '/uploads/pohon-geotag/1793074859936-s8bv23uqwm.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:21:01.975', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:21:01.973', 'SEHAT', '2026-10-27 11:21:01.973', '2026-10-27 11:21:01.973'),
('PHN-BLK-70', 'Durian', 'Durian Duri Hitam ', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 26.00, 6.9, '2026-10-27 11:22:38.720', '/uploads/pohon-geotag/1793074956846-ukeb6sx281q.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:22:38.671', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:22:38.722', 'SEHAT', '2026-10-27 11:22:38.722', '2026-10-27 11:22:38.722'),
('PHN-BLK-71', 'Durian', 'Durian Musang King', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 13.00, 7.0, '2026-10-27 11:23:54.509', '/uploads/pohon-geotag/1793075032572-phvkeyevjzn.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:23:54.412', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:23:54.511', 'SEHAT', '2026-10-27 11:23:54.511', '2026-10-27 11:23:54.511'),
('PHN-BLK-72', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 28.00, 7.0, '2026-10-27 11:24:57.050', '/uploads/pohon-geotag/1793075095144-5whhnfyyr66.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:24:56.932', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:24:57.052', 'SEHAT', '2026-10-27 11:24:57.052', '2026-10-27 11:24:57.052'),
('PHN-BLK-73', 'Durian', 'Durian Cumasi', 'Blok B', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 28.00, 7.0, '2026-10-27 11:26:06.044', '/uploads/pohon-geotag/1793075164070-4jvfhh72fty.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:26:06.111', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:26:06.045', 'SEHAT', '2026-10-27 11:26:06.045', '2026-10-27 11:26:06.045'),
('PHN-BLK-74', 'Durian', 'Durian Matahari', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.70, NULL, 7.6, '2026-10-27 11:29:35.640', '/uploads/pohon-geotag/1793075236943-rc1gk4r0cms.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:27:18.991', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:29:35.645', 'SEHAT', '2026-10-27 11:27:19.129', '2026-10-27 11:29:35.645'),
('PHN-BLK-75', 'Durian', 'Durian Blih', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.75, NULL, 7.0, '2026-10-27 11:28:57.101', '/uploads/pohon-geotag/1793075335171-s7qqrugnwva.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:28:57.022', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:28:57.108', 'SEHAT', '2026-10-27 11:28:57.108', '2026-10-27 11:28:57.108'),
('PHN-BLK-76', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 2.50, 5.00, 6.5, '2026-10-27 11:35:27.522', '/uploads/pohon-geotag/1793075725491-79uge4tnn9.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:35:27.557', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:35:27.524', 'SEHAT', '2026-10-27 11:35:27.524', '2026-10-27 11:35:27.524'),
('PHN-BLK-77', 'Durian', 'Durian Kan Yao', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.80, NULL, 7.0, '2026-10-27 11:36:48.449', '/uploads/pohon-geotag/1793075806219-cgq91qdjb3p.jpg', -6.92325, 106.858223, NULL, '2026-10-27 11:36:48.072', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 11:36:48.451', 'SEHAT', '2026-10-27 11:36:48.451', '2026-10-27 11:36:48.451'),
('PHN-BLK-78', 'Durian', 'Durian Gundul', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.03, NULL, 6.0, '2026-10-27 13:34:14.187', '/uploads/pohon-geotag/1793082852206-pxghr3h4wtr.jpg', -6.92325, 106.858223, NULL, '2026-10-27 13:34:14.475', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 13:34:14.194', 'SEHAT', '2026-10-27 13:34:14.194', '2026-10-27 13:34:14.194'),
('PHN-BLK-79', 'Durian', 'Durian Nokracip', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.60, NULL, 7.0, '2026-10-27 13:36:45.200', '/uploads/pohon-geotag/1793083003245-4bfvl0iepvh.jpg', -6.92325, 106.858223, NULL, '2026-10-27 13:36:45.484', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 13:36:45.201', 'SEHAT', '2026-10-27 13:36:45.201', '2026-10-27 13:36:45.201'),
('PHN-BLK-80', 'Durian', 'Durian Musang Queen', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.94, NULL, 7.0, '2026-10-27 13:37:48.274', '/uploads/pohon-geotag/1793083065554-ijs1hj05eak.jpg', -6.92325, 106.858223, NULL, '2026-10-27 13:37:47.708', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-27 13:37:48.276', 'SEHAT', '2026-10-27 13:37:48.276', '2026-10-27 13:37:48.276'),
('PHN-BLK-81', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 23.00, 7.0, '2026-10-29 10:23:02.970', '/uploads/pohon-geotag/1793244180183-rvi14l5bj2q.jpg', -6.92325, 106.858223, NULL, '2026-10-29 10:23:16.225', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-29 10:23:02.979', 'SEHAT', '2026-10-29 10:23:02.979', '2026-10-29 10:23:02.979'),
('PHN-BLK-82', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 22.00, 7.0, '2026-10-29 12:36:57.574', '/uploads/pohon-geotag/1793252215301-fvdvmu09mwd.jpg', -6.92325, 106.858223, NULL, '2026-10-29 12:37:12.408', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-29 12:36:57.582', 'SEHAT', '2026-10-29 12:36:57.582', '2026-10-29 12:36:57.582'),
('PHN-BLK-83', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-10-29 12:38:54.722', '/uploads/pohon-geotag/1793252332716-tqz58zjwd2s.jpg', -6.92325, 106.858223, NULL, '2026-10-29 12:39:09.575', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-29 12:38:54.726', 'SEHAT', '2026-10-29 12:38:54.726', '2026-10-29 12:38:54.726'),
('PHN-BLK-84', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 16.00, 7.0, '2026-10-29 12:40:08.931', '/uploads/pohon-geotag/1793252406976-92ltdxw9j9f.jpg', -6.92325, 106.858223, NULL, '2026-10-29 12:40:23.989', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-29 12:40:08.933', 'SEHAT', '2026-10-29 12:40:08.933', '2026-10-29 12:40:08.933'),
('PHN-BLK-85', 'Durian', 'Durian Super Tembaga ', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.30, NULL, 7.0, '2026-10-29 12:41:19.052', '/uploads/pohon-geotag/1793252477074-xm5z13vwvg.jpg', -6.92325, 106.858223, NULL, '2026-10-29 12:41:34.189', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-29 12:41:19.056', 'SEHAT', '2026-10-29 12:41:19.056', '2026-10-29 12:41:19.056'),
('PHN-BLK-86', 'Durian', 'Durian Sunan', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.40, NULL, 6.8, '2026-11-05 11:24:47.192', '/uploads/pohon-geotag/1793852684512-pbr8ck1ezjb.jpg', -6.92325, 106.858223, NULL, '2026-11-05 11:24:46.145', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 11:24:47.204', 'SEHAT', '2026-11-05 11:24:47.204', '2026-11-05 11:24:47.204'),
('PHN-BLK-87', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.32, NULL, 6.9, '2026-11-05 11:32:30.640', '/uploads/pohon-geotag/1793853147525-m4vebtgxlve.jpg', -6.92325, 106.858223, NULL, '2026-11-05 11:32:27.779', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 11:32:30.651', 'SEHAT', '2026-11-05 11:32:30.651', '2026-11-05 11:32:30.651'),
('PHN-BLK-88', 'Durian', 'Durian Tupai King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 0.97, NULL, 6.8, '2026-11-05 12:00:20.424', '/uploads/pohon-geotag/1793854817188-onx94bt19s.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:00:17.319', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:00:20.433', 'SEHAT', '2026-11-05 12:00:20.433', '2026-11-05 12:00:20.433'),
('PHN-BLK-89', 'Durian', 'Durian Bawor', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-11-05 12:01:50.079', '/uploads/pohon-geotag/1793854907785-6p6ldslvmr7.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:01:49.782', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:01:50.084', 'SEHAT', '2026-11-05 12:01:50.084', '2026-11-05 12:01:50.084'),
('PHN-BLK-90', 'Durian', 'Durian Bawor', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 24.00, 7.0, '2026-11-05 12:02:52.497', '/uploads/pohon-geotag/1793854970492-0i0jmw1varro.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:02:52.528', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:02:52.499', 'SEHAT', '2026-11-05 12:02:52.499', '2026-11-05 12:02:52.499'),
('PHN-BLK-91', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 23.00, 7.0, '2026-11-05 12:04:03.560', '/uploads/pohon-geotag/1793855041579-hkfrbcnfrn9.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:04:03.633', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:04:03.563', 'SEHAT', '2026-11-05 12:04:03.563', '2026-11-05 12:04:03.563'),
('PHN-BLK-92', 'Durian', 'Durian Bawor', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 21.00, 7.0, '2026-11-05 12:04:59.167', '/uploads/pohon-geotag/1793855097163-y15rk85dgq.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:04:59.214', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:04:59.168', 'SEHAT', '2026-11-05 12:04:59.168', '2026-11-05 12:04:59.168'),
('PHN-BLK-93', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 20.00, 7.0, '2026-11-05 12:06:24.444', '/uploads/pohon-geotag/1793855182201-ttfqozdh6ol.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:06:24.149', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:06:24.454', 'SEHAT', '2026-11-05 12:06:24.454', '2026-11-05 12:06:24.454');
INSERT INTO `pohon` (`id`, `namaPohon`, `varietas`, `lokasiBlok`, `tanggalTanam`, `koordinat`, `hasilPanen`, `pemupukan`, `pengobatan`, `tinggiM`, `lingkarBatangCm`, `phTanah`, `diukurPada`, `fotoGeotagUrl`, `latitude`, `longitude`, `geotagAccuracy`, `geotagTimestamp`, `geotagSource`, `geotagAdminId`, `geotagUpdatedAt`, `status`, `createdAt`, `updatedAt`) VALUES
('PHN-BLK-94', 'Durian', 'Durian Masmuar', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, 1.88, NULL, 7.0, '2026-11-05 12:08:15.738', '/uploads/pohon-geotag/1793855293760-nikjcckenuq.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:08:15.755', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:08:15.743', 'SEHAT', '2026-11-05 12:08:15.743', '2026-11-05 12:08:15.743'),
('PHN-BLK-95', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 6.00, 7.0, '2026-11-05 12:09:13.701', '/uploads/pohon-geotag/1793855351719-mpkb0r37r0b.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:09:13.767', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:09:13.703', 'SEHAT', '2026-11-05 12:09:13.703', '2026-11-05 12:09:13.703'),
('PHN-BLK-96', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 13.00, 7.0, '2026-11-05 12:11:48.967', '/uploads/pohon-geotag/1793855507038-nj3vyu30aze.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:11:49.076', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:11:48.970', 'SEHAT', '2026-11-05 12:11:48.970', '2026-11-05 12:11:48.970'),
('PHN-BLK-97', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 13.00, 7.0, '2026-11-05 12:12:57.116', '/uploads/pohon-geotag/1793855574736-uay6mvlq84f.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:12:56.793', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:12:57.116', 'SEHAT', '2026-11-05 12:12:57.116', '2026-11-05 12:12:57.116'),
('PHN-BLK-98', 'Durian', 'Durian Duri Hitam', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 23.00, 7.0, '2026-11-05 12:13:55.186', '/uploads/pohon-geotag/1793855633216-tikgpnvokkq.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:13:55.272', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:13:55.188', 'SEHAT', '2026-11-05 12:13:55.188', '2026-11-05 12:13:55.188'),
('PHN-BLK-99', 'Durian', 'Durian Musang King', 'Blok C', '2023-09-21 07:00:00.000', '-6.92325, 106.858223', NULL, NULL, NULL, NULL, 9.00, 7.0, '2026-11-05 12:14:42.924', '/uploads/pohon-geotag/1793855681073-wjc6cryujb.jpg', -6.92325, 106.858223, NULL, '2026-11-05 12:14:42.913', 'GPS', 'cmu0r0s4g00002w0k99r4nilu', '2026-11-05 12:14:42.926', 'SEHAT', '2026-11-05 12:14:42.926', '2026-11-05 12:14:42.926'),
('PHN-BLK-A01', 'Durian', 'Durian Cumasi', 'Blok A', '2026-10-01 07:00:00.000', '-2.983, 104.752', NULL, NULL, NULL, 1.80, 45.00, 6.5, '2026-10-21 12:49:07.037', '/uploads/pohon-geotag/1792561744251-h7qkn8juig9.jpg', -2.983, 104.752, NULL, '2026-10-21 12:49:01.993', 'MANUAL', 'cmu0r0s4g00002w0k99r4nilu', '2026-10-21 13:44:47.911', 'SEHAT', '2026-10-21 12:49:07.047', '2026-10-21 13:44:47.911');

-- --------------------------------------------------------

--
-- Table structure for table `riwayat_gaji`
--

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

--
-- Dumping data for table `riwayat_gaji`
--

INSERT INTO `riwayat_gaji` (`id`, `karyawanId`, `bulanTahun`, `totalGaji`, `status`, `tanggalBayar`, `createdAt`, `updatedAt`) VALUES
('cmu0r0sl900042w0k0yg641bi', 'EMP-001', '2026-08', 3500000.00, 'SUDAH_DIBAYAR', '2026-08-31 07:00:00.000', '2026-09-14 11:34:26.877', '2026-10-20 15:33:14.062');

-- --------------------------------------------------------

--
-- Table structure for table `riwayat_kesehatan`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `riwayat_stok`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `supplier`
--

CREATE TABLE `supplier` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `telepon` varchar(191) COLLATE utf8mb4_unicode_ci DEFAULT NULL,
  `alamat` text COLLATE utf8mb4_unicode_ci,
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `tagihan`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `transaksi_kas`
--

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

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `nama` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `email` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `password` varchar(191) COLLATE utf8mb4_unicode_ci NOT NULL,
  `role` enum('SUPER_ADMIN','ADMIN_PERTANIAN','ADMIN_KEUANGAN','PETUGAS_LAPANGAN') COLLATE utf8mb4_unicode_ci NOT NULL DEFAULT 'ADMIN_PERTANIAN',
  `createdAt` datetime(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `nama`, `email`, `password`, `role`, `createdAt`, `updatedAt`) VALUES
('cmu0r0s4g00002w0k99r4nilu', 'Super Admin', 'super@ptbst.id', '$2b$10$lOaWjrszMhI9M9mpu02WU.FitqS6csbTxGb35C7a2FbtsfK0YjEZa', 'SUPER_ADMIN', '2026-09-14 11:34:26.272', '2026-09-14 11:34:26.272'),
('cmu0r0s7q00012w0ks1mra9nm', 'Budi Pertanian', 'budi@ptbst.id', '$2b$10$lOaWjrszMhI9M9mpu02WU.FitqS6csbTxGb35C7a2FbtsfK0YjEZa', 'ADMIN_PERTANIAN', '2026-09-14 11:34:26.390', '2026-09-14 11:34:26.390'),
('cmu0r0sat00022w0kgsdxrwvk', 'Siti Keuangan', 'siti@ptbst.id', '$2b$10$lOaWjrszMhI9M9mpu02WU.FitqS6csbTxGb35C7a2FbtsfK0YjEZa', 'ADMIN_KEUANGAN', '2026-09-14 11:34:26.501', '2026-09-14 11:34:26.501'),
('cmu0r0sdv00032w0kzuexoib6', 'Petugas Lapangan', 'petugas@ptbst.id', '$2b$10$BKwz1QqtNh.za7.OtECuc.DiNMi2EmN6UNWx9kqJ6xfqkYPgDvjCK', 'PETUGAS_LAPANGAN', '2026-09-14 11:34:26.611', '2026-09-14 11:34:26.611');

-- --------------------------------------------------------

--
-- Table structure for table `_prisma_migrations`
--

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

--
-- Dumping data for table `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('0781f667-1a39-4ca6-8b89-763519b6f7f2', '02aa15a3ee02ba66ccd7b868686a1a0578f292fd6df6646521b7e43b04437671', '2026-11-25 16:47:06.374', '20261125000000_add_riwayat_stok_nilai_per_satuan', NULL, NULL, '2026-11-25 16:47:06.349', 1),
('17ee5932-6c38-4230-8f2c-15fce77174de', '59d8fd022181b8b9033f07b9235d26e2ccb5305a72a3ede796b290eb794fc32d', '2026-11-18 06:18:29.952', '20261118000000_init', NULL, NULL, '2026-11-18 06:18:27.355', 1);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `akun_coa`
--
ALTER TABLE `akun_coa`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `akun_coa_kode_key` (`kode`),
  ADD KEY `akun_coa_kelompok_idx` (`kelompok`),
  ADD KEY `akun_coa_golongan_idx` (`golongan`),
  ADD KEY `akun_coa_kode_idx` (`kode`),
  ADD KEY `akun_coa_createdById_fkey` (`createdById`);

--
-- Indexes for table `anggaran_item`
--
ALTER TABLE `anggaran_item`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `anggaran_item_anggaranId_kodeAkun_tahun_bulan_key` (`anggaranId`,`kodeAkun`,`tahun`,`bulan`),
  ADD KEY `anggaran_item_anggaranId_idx` (`anggaranId`);

--
-- Indexes for table `anggaran_laba_rugi`
--
ALTER TABLE `anggaran_laba_rugi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `anggaran_laba_rugi_tahunMulai_bulanMulai_idx` (`tahunMulai`,`bulanMulai`),
  ADD KEY `anggaran_laba_rugi_createdById_fkey` (`createdById`);

--
-- Indexes for table `aset`
--
ALTER TABLE `aset`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `biaya`
--
ALTER TABLE `biaya`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `biaya_noBiaya_key` (`noBiaya`),
  ADD UNIQUE KEY `biaya_tagihanId_key` (`tagihanId`),
  ADD UNIQUE KEY `biaya_transaksiKasId_key` (`transaksiKasId`),
  ADD KEY `biaya_tanggal_idx` (`tanggal`),
  ADD KEY `biaya_status_idx` (`status`),
  ADD KEY `biaya_adminId_fkey` (`adminId`);

--
-- Indexes for table `blok`
--
ALTER TABLE `blok`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `blok_kode_key` (`kode`),
  ADD UNIQUE KEY `blok_nama_key` (`nama`);

--
-- Indexes for table `bukti_transaksi`
--
ALTER TABLE `bukti_transaksi`
  ADD PRIMARY KEY (`id`),
  ADD KEY `bukti_transaksi_transaksiId_idx` (`transaksiId`);

--
-- Indexes for table `dokumen_pembelian`
--
ALTER TABLE `dokumen_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dokumen_pembelian_noDokumen_key` (`noDokumen`),
  ADD KEY `dokumen_pembelian_tipe_idx` (`tipe`),
  ADD KEY `dokumen_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `dokumen_pembelian_tanggal_idx` (`tanggal`),
  ADD KEY `dokumen_pembelian_adminId_fkey` (`adminId`);

--
-- Indexes for table `dokumen_pembelian_item`
--
ALTER TABLE `dokumen_pembelian_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_pembelian_item_dokumenId_idx` (`dokumenId`),
  ADD KEY `dokumen_pembelian_item_produkId_idx` (`produkId`);

--
-- Indexes for table `dokumen_pembelian_lampiran`
--
ALTER TABLE `dokumen_pembelian_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_pembelian_lampiran_dokumenId_idx` (`dokumenId`);

--
-- Indexes for table `dokumen_pembelian_referensi`
--
ALTER TABLE `dokumen_pembelian_referensi`
  ADD PRIMARY KEY (`dokumenId`,`refId`),
  ADD KEY `dokumen_pembelian_referensi_refId_idx` (`refId`);

--
-- Indexes for table `dokumen_penjualan`
--
ALTER TABLE `dokumen_penjualan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `dokumen_penjualan_noDokumen_key` (`noDokumen`),
  ADD UNIQUE KEY `dokumen_penjualan_tagihanId_key` (`tagihanId`),
  ADD KEY `dokumen_penjualan_tipe_idx` (`tipe`),
  ADD KEY `dokumen_penjualan_pelangganId_idx` (`pelangganId`),
  ADD KEY `dokumen_penjualan_tanggal_idx` (`tanggal`),
  ADD KEY `dokumen_penjualan_tagihanId_idx` (`tagihanId`),
  ADD KEY `dokumen_penjualan_adminId_fkey` (`adminId`);

--
-- Indexes for table `dokumen_penjualan_item`
--
ALTER TABLE `dokumen_penjualan_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_penjualan_item_dokumenId_idx` (`dokumenId`),
  ADD KEY `dokumen_penjualan_item_produkId_idx` (`produkId`);

--
-- Indexes for table `dokumen_penjualan_lampiran`
--
ALTER TABLE `dokumen_penjualan_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `dokumen_penjualan_lampiran_dokumenId_idx` (`dokumenId`);

--
-- Indexes for table `dokumen_penjualan_referensi`
--
ALTER TABLE `dokumen_penjualan_referensi`
  ADD PRIMARY KEY (`dokumenId`,`refId`),
  ADD KEY `dokumen_penjualan_referensi_refId_idx` (`refId`);

--
-- Indexes for table `faktur_pembelian`
--
ALTER TABLE `faktur_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `faktur_pembelian_noFaktur_key` (`noFaktur`),
  ADD UNIQUE KEY `faktur_pembelian_tagihanId_key` (`tagihanId`),
  ADD KEY `faktur_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `faktur_pembelian_tanggal_idx` (`tanggal`),
  ADD KEY `faktur_pembelian_tagihanId_idx` (`tagihanId`),
  ADD KEY `faktur_pembelian_adminId_fkey` (`adminId`);

--
-- Indexes for table `faktur_pembelian_item`
--
ALTER TABLE `faktur_pembelian_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `faktur_pembelian_item_fakturId_idx` (`fakturId`),
  ADD KEY `faktur_pembelian_item_produkId_idx` (`produkId`);

--
-- Indexes for table `faktur_pembelian_lampiran`
--
ALTER TABLE `faktur_pembelian_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `faktur_pembelian_lampiran_fakturId_idx` (`fakturId`);

--
-- Indexes for table `faktur_pembelian_referensi`
--
ALTER TABLE `faktur_pembelian_referensi`
  ADD PRIMARY KEY (`fakturId`,`refId`),
  ADD KEY `faktur_pembelian_referensi_refId_idx` (`refId`);

--
-- Indexes for table `gudang`
--
ALTER TABLE `gudang`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `gudang_kode_key` (`kode`),
  ADD KEY `gudang_status_idx` (`status`);

--
-- Indexes for table `jadwal_perawatan`
--
ALTER TABLE `jadwal_perawatan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jadwal_perawatan_blok_idx` (`blok`),
  ADD KEY `jadwal_perawatan_tanggalRencana_idx` (`tanggalRencana`),
  ADD KEY `jadwal_perawatan_status_idx` (`status`),
  ADD KEY `jadwal_perawatan_pohonId_fkey` (`pohonId`),
  ADD KEY `jadwal_perawatan_createdById_fkey` (`createdById`);

--
-- Indexes for table `karyawan`
--
ALTER TABLE `karyawan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `karyawan_statusKerja_idx` (`statusKerja`),
  ADD KEY `karyawan_lokasiKerja_idx` (`lokasiKerja`);

--
-- Indexes for table `kontak`
--
ALTER TABLE `kontak`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `kontak_kodeKaryawan_key` (`kodeKaryawan`),
  ADD KEY `kontak_tipe_idx` (`tipe`),
  ADD KEY `kontak_nama_idx` (`nama`);

--
-- Indexes for table `lowongan`
--
ALTER TABLE `lowongan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `lowongan_isActive_idx` (`isActive`);

--
-- Indexes for table `panen`
--
ALTER TABLE `panen`
  ADD PRIMARY KEY (`id`),
  ADD KEY `panen_pohonId_idx` (`pohonId`),
  ADD KEY `panen_tanggalPanen_idx` (`tanggalPanen`),
  ADD KEY `panen_petugasId_idx` (`petugasId`);

--
-- Indexes for table `pelamar`
--
ALTER TABLE `pelamar`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pelamar_lowonganId_idx` (`lowonganId`),
  ADD KEY `pelamar_status_idx` (`status`);

--
-- Indexes for table `pelanggan`
--
ALTER TABLE `pelanggan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pelanggan_nama_idx` (`nama`);

--
-- Indexes for table `pengiriman_beli_item`
--
ALTER TABLE `pengiriman_beli_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_beli_item_pengirimanId_idx` (`pengirimanId`);

--
-- Indexes for table `pengiriman_beli_lampiran`
--
ALTER TABLE `pengiriman_beli_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_beli_lampiran_pengirimanId_idx` (`pengirimanId`);

--
-- Indexes for table `pengiriman_item`
--
ALTER TABLE `pengiriman_item`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_item_pengirimanId_idx` (`pengirimanId`);

--
-- Indexes for table `pengiriman_lampiran`
--
ALTER TABLE `pengiriman_lampiran`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pengiriman_lampiran_pengirimanId_idx` (`pengirimanId`);

--
-- Indexes for table `pengiriman_pembelian`
--
ALTER TABLE `pengiriman_pembelian`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pengiriman_pembelian_noPengiriman_key` (`noPengiriman`),
  ADD KEY `pengiriman_pembelian_pesananId_idx` (`pesananId`),
  ADD KEY `pengiriman_pembelian_supplierId_idx` (`supplierId`),
  ADD KEY `pengiriman_pembelian_adminId_fkey` (`adminId`);

--
-- Indexes for table `pengiriman_penjualan`
--
ALTER TABLE `pengiriman_penjualan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `pengiriman_penjualan_noPengiriman_key` (`noPengiriman`),
  ADD KEY `pengiriman_penjualan_pesananId_idx` (`pesananId`),
  ADD KEY `pengiriman_penjualan_pelangganId_idx` (`pelangganId`),
  ADD KEY `pengiriman_penjualan_adminId_fkey` (`adminId`);

--
-- Indexes for table `persediaan_barang`
--
ALTER TABLE `persediaan_barang`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `persediaan_barang_barcode_key` (`barcode`),
  ADD KEY `persediaan_barang_kategori_idx` (`kategori`),
  ADD KEY `persediaan_barang_namaBarang_idx` (`namaBarang`);

--
-- Indexes for table `pohon`
--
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

--
-- Indexes for table `riwayat_gaji`
--
ALTER TABLE `riwayat_gaji`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `riwayat_gaji_karyawanId_bulanTahun_key` (`karyawanId`,`bulanTahun`),
  ADD KEY `riwayat_gaji_status_idx` (`status`);

--
-- Indexes for table `riwayat_kesehatan`
--
ALTER TABLE `riwayat_kesehatan`
  ADD PRIMARY KEY (`id`),
  ADD KEY `riwayat_kesehatan_pohonId_idx` (`pohonId`),
  ADD KEY `riwayat_kesehatan_petugasId_idx` (`petugasId`),
  ADD KEY `riwayat_kesehatan_tanggalCek_idx` (`tanggalCek`);

--
-- Indexes for table `riwayat_stok`
--
ALTER TABLE `riwayat_stok`
  ADD PRIMARY KEY (`id`),
  ADD KEY `riwayat_stok_barangId_idx` (`barangId`),
  ADD KEY `riwayat_stok_barangId_jenis_idx` (`barangId`,`jenis`),
  ADD KEY `riwayat_stok_tanggal_idx` (`tanggal`);

--
-- Indexes for table `supplier`
--
ALTER TABLE `supplier`
  ADD PRIMARY KEY (`id`),
  ADD KEY `supplier_nama_idx` (`nama`);

--
-- Indexes for table `tagihan`
--
ALTER TABLE `tagihan`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `tagihan_noInvoice_key` (`noInvoice`),
  ADD KEY `tagihan_tipe_idx` (`tipe`),
  ADD KEY `tagihan_status_idx` (`status`),
  ADD KEY `tagihan_jatuhTempo_idx` (`jatuhTempo`),
  ADD KEY `tagihan_adminId_idx` (`adminId`);

--
-- Indexes for table `transaksi_kas`
--
ALTER TABLE `transaksi_kas`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `transaksi_kas_noTransaksi_key` (`noTransaksi`),
  ADD KEY `transaksi_kas_tipe_idx` (`tipe`),
  ADD KEY `transaksi_kas_kategori_idx` (`kategori`),
  ADD KEY `transaksi_kas_sumberDana_idx` (`sumberDana`),
  ADD KEY `transaksi_kas_tanggal_idx` (`tanggal`),
  ADD KEY `transaksi_kas_adminId_idx` (`adminId`),
  ADD KEY `transaksi_kas_tagihanId_idx` (`tagihanId`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_key` (`email`);

--
-- Indexes for table `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- Constraints for dumped tables
--

--
-- Constraints for table `akun_coa`
--
ALTER TABLE `akun_coa`
  ADD CONSTRAINT `akun_coa_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `anggaran_item`
--
ALTER TABLE `anggaran_item`
  ADD CONSTRAINT `anggaran_item_anggaranId_fkey` FOREIGN KEY (`anggaranId`) REFERENCES `anggaran_laba_rugi` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `anggaran_laba_rugi`
--
ALTER TABLE `anggaran_laba_rugi`
  ADD CONSTRAINT `anggaran_laba_rugi_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `biaya`
--
ALTER TABLE `biaya`
  ADD CONSTRAINT `biaya_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `biaya_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `biaya_transaksiKasId_fkey` FOREIGN KEY (`transaksiKasId`) REFERENCES `transaksi_kas` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `bukti_transaksi`
--
ALTER TABLE `bukti_transaksi`
  ADD CONSTRAINT `bukti_transaksi_transaksiId_fkey` FOREIGN KEY (`transaksiId`) REFERENCES `transaksi_kas` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_pembelian`
--
ALTER TABLE `dokumen_pembelian`
  ADD CONSTRAINT `dokumen_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_pembelian_item`
--
ALTER TABLE `dokumen_pembelian_item`
  ADD CONSTRAINT `dokumen_pembelian_item_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_pembelian_lampiran`
--
ALTER TABLE `dokumen_pembelian_lampiran`
  ADD CONSTRAINT `dokumen_pembelian_lampiran_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_pembelian_referensi`
--
ALTER TABLE `dokumen_pembelian_referensi`
  ADD CONSTRAINT `dokumen_pembelian_referensi_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_penjualan`
--
ALTER TABLE `dokumen_penjualan`
  ADD CONSTRAINT `dokumen_penjualan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_penjualan_pelangganId_fkey` FOREIGN KEY (`pelangganId`) REFERENCES `pelanggan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `dokumen_penjualan_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_penjualan_item`
--
ALTER TABLE `dokumen_penjualan_item`
  ADD CONSTRAINT `dokumen_penjualan_item_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_penjualan_lampiran`
--
ALTER TABLE `dokumen_penjualan_lampiran`
  ADD CONSTRAINT `dokumen_penjualan_lampiran_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `dokumen_penjualan_referensi`
--
ALTER TABLE `dokumen_penjualan_referensi`
  ADD CONSTRAINT `dokumen_penjualan_referensi_dokumenId_fkey` FOREIGN KEY (`dokumenId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `faktur_pembelian`
--
ALTER TABLE `faktur_pembelian`
  ADD CONSTRAINT `faktur_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `faktur_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `faktur_pembelian_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `faktur_pembelian_item`
--
ALTER TABLE `faktur_pembelian_item`
  ADD CONSTRAINT `faktur_pembelian_item_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `faktur_pembelian_lampiran`
--
ALTER TABLE `faktur_pembelian_lampiran`
  ADD CONSTRAINT `faktur_pembelian_lampiran_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `faktur_pembelian_referensi`
--
ALTER TABLE `faktur_pembelian_referensi`
  ADD CONSTRAINT `faktur_pembelian_referensi_fakturId_fkey` FOREIGN KEY (`fakturId`) REFERENCES `faktur_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `jadwal_perawatan`
--
ALTER TABLE `jadwal_perawatan`
  ADD CONSTRAINT `jadwal_perawatan_createdById_fkey` FOREIGN KEY (`createdById`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `jadwal_perawatan_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `panen`
--
ALTER TABLE `panen`
  ADD CONSTRAINT `panen_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `panen_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pelamar`
--
ALTER TABLE `pelamar`
  ADD CONSTRAINT `pelamar_lowonganId_fkey` FOREIGN KEY (`lowonganId`) REFERENCES `lowongan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_beli_item`
--
ALTER TABLE `pengiriman_beli_item`
  ADD CONSTRAINT `pengiriman_beli_item_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_beli_lampiran`
--
ALTER TABLE `pengiriman_beli_lampiran`
  ADD CONSTRAINT `pengiriman_beli_lampiran_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_pembelian` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_item`
--
ALTER TABLE `pengiriman_item`
  ADD CONSTRAINT `pengiriman_item_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_lampiran`
--
ALTER TABLE `pengiriman_lampiran`
  ADD CONSTRAINT `pengiriman_lampiran_pengirimanId_fkey` FOREIGN KEY (`pengirimanId`) REFERENCES `pengiriman_penjualan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_pembelian`
--
ALTER TABLE `pengiriman_pembelian`
  ADD CONSTRAINT `pengiriman_pembelian_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_pembelian_pesananId_fkey` FOREIGN KEY (`pesananId`) REFERENCES `dokumen_pembelian` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_pembelian_supplierId_fkey` FOREIGN KEY (`supplierId`) REFERENCES `supplier` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `pengiriman_penjualan`
--
ALTER TABLE `pengiriman_penjualan`
  ADD CONSTRAINT `pengiriman_penjualan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_penjualan_pelangganId_fkey` FOREIGN KEY (`pelangganId`) REFERENCES `pelanggan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `pengiriman_penjualan_pesananId_fkey` FOREIGN KEY (`pesananId`) REFERENCES `dokumen_penjualan` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `pohon`
--
ALTER TABLE `pohon`
  ADD CONSTRAINT `pohon_geotagAdminId_fkey` FOREIGN KEY (`geotagAdminId`) REFERENCES `users` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;

--
-- Constraints for table `riwayat_gaji`
--
ALTER TABLE `riwayat_gaji`
  ADD CONSTRAINT `riwayat_gaji_karyawanId_fkey` FOREIGN KEY (`karyawanId`) REFERENCES `karyawan` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `riwayat_kesehatan`
--
ALTER TABLE `riwayat_kesehatan`
  ADD CONSTRAINT `riwayat_kesehatan_petugasId_fkey` FOREIGN KEY (`petugasId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `riwayat_kesehatan_pohonId_fkey` FOREIGN KEY (`pohonId`) REFERENCES `pohon` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `riwayat_stok`
--
ALTER TABLE `riwayat_stok`
  ADD CONSTRAINT `riwayat_stok_barangId_fkey` FOREIGN KEY (`barangId`) REFERENCES `persediaan_barang` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `tagihan`
--
ALTER TABLE `tagihan`
  ADD CONSTRAINT `tagihan_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

--
-- Constraints for table `transaksi_kas`
--
ALTER TABLE `transaksi_kas`
  ADD CONSTRAINT `transaksi_kas_adminId_fkey` FOREIGN KEY (`adminId`) REFERENCES `users` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE,
  ADD CONSTRAINT `transaksi_kas_tagihanId_fkey` FOREIGN KEY (`tagihanId`) REFERENCES `tagihan` (`id`) ON DELETE SET NULL ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
