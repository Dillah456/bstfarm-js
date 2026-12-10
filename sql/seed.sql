USE kebun;
INSERT INTO AkunCOA (kode, nama, golongan, tipe) VALUES
 ('1-1100','Kas','Aset','NETRAL'), ('1-2100','Peralatan Kebun','Aset','NETRAL'),
 ('4-1000','Penjualan Bibit','Pendapatan','PEMASUKAN'),
 ('5-1000','Beban Gaji','Beban','PENGELUARAN'), ('5-2000','Beban Listrik','Beban','PENGELUARAN');
INSERT INTO Kontak (nama, tipe) VALUES ('CV Tani Makmur','PELANGGAN'), ('UD Pupuk Subur','SUPPLIER');
INSERT INTO Barang (nama, satuan, harga_beli, harga_jual) VALUES ('Bibit Alpukat','pcs',8000,15000), ('Pupuk NPK','kg',18000,22000);
INSERT INTO Aset (akunCOAId, nama, nilai_perolehan, tanggal_perolehan, kondisi) VALUES (2,'Traktor Mini',45000000,'2026-06-15','BAIK');
INSERT INTO TransaksiKas (akunCOAId, arah, jumlah, tanggal) VALUES (4,'KELUAR',3000000,'2026-12-05'), (5,'KELUAR',450000,'2026-12-07');
