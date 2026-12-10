CREATE TABLE IF NOT EXISTS Kontak (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  tipe ENUM('PELANGGAN','SUPPLIER','KARYAWAN','LAINNYA') NOT NULL,
  email VARCHAR(150), telepon VARCHAR(30), alamat TEXT
);

CREATE TABLE IF NOT EXISTS AkunCOA (
  id INT AUTO_INCREMENT PRIMARY KEY,
  kode VARCHAR(20) NOT NULL UNIQUE,
  nama VARCHAR(150) NOT NULL,
  golongan ENUM('Aset','Kewajiban','Modal','Pendapatan','Beban') NOT NULL,
  tipe ENUM('PEMASUKAN','PENGELUARAN','NETRAL') NOT NULL DEFAULT 'NETRAL'
);

CREATE TABLE IF NOT EXISTS Barang (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL, barcode VARCHAR(60), satuan VARCHAR(20) NOT NULL,
  harga_beli DECIMAL(18,2) NOT NULL DEFAULT 0, harga_jual DECIMAL(18,2) NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS Aset (
  id INT AUTO_INCREMENT PRIMARY KEY,
  akunCOAId INT NOT NULL,
  nama VARCHAR(150) NOT NULL,
  nilai_perolehan DECIMAL(18,2) NOT NULL,
  tanggal_perolehan DATE NOT NULL,
  kondisi ENUM('BAIK','PERLU_PERBAIKAN','RUSAK','DILEPAS') NOT NULL DEFAULT 'BAIK', -- [PERLU KONFIRMASI]
  FOREIGN KEY (akunCOAId) REFERENCES AkunCOA(id),
  CHECK (nilai_perolehan >= 0)
);

-- [UBAH] dokumenId = id dokumen di Archive JSON (VARCHAR, bukan FK). UNIQUE = satu tagihan per dokumen.
CREATE TABLE IF NOT EXISTS Tagihan (
  id INT AUTO_INCREMENT PRIMARY KEY,
  dokumenId VARCHAR(40) NOT NULL UNIQUE,
  kontakId INT NOT NULL,
  jumlah DECIMAL(18,2) NOT NULL,
  sisa DECIMAL(18,2) NOT NULL,
  jatuh_tempo DATE NOT NULL,
  status ENUM('BELUM_LUNAS','LUNAS_SEBAGIAN','LUNAS') NOT NULL DEFAULT 'BELUM_LUNAS',
  FOREIGN KEY (kontakId) REFERENCES Kontak(id),
  CHECK (sisa >= 0 AND sisa <= jumlah),
  INDEX idx_tagihan_status_tempo (status, jatuh_tempo)
);

-- [UBAH] tagihanId boleh NULL: pengeluaran beban (gaji, listrik) tidak selalu terkait tagihan.
CREATE TABLE IF NOT EXISTS TransaksiKas (
  id INT AUTO_INCREMENT PRIMARY KEY,
  tagihanId INT NULL,
  akunCOAId INT NOT NULL,
  arah ENUM('MASUK','KELUAR') NOT NULL,
  jumlah DECIMAL(18,2) NOT NULL,
  tanggal DATE NOT NULL,
  FOREIGN KEY (tagihanId) REFERENCES Tagihan(id),
  FOREIGN KEY (akunCOAId) REFERENCES AkunCOA(id),
  CHECK (jumlah > 0),
  INDEX idx_kas_tanggal (tanggal)
);
