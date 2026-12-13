'use client';

import { useState } from 'react';
import financeDummy from '../../data/archive/harian/Data_Akun.json';
import { appPath } from '@/src/lib/app-path.js';

const { previewNotice, summaryCards, cashFlow, balance, transactions } = financeDummy;

const navigation = [
  { href: appPath('/keuangan'), icon: '▦', label: 'Keuangan', active: true },
  { href: appPath('/perkebunan'), icon: '♧', label: 'Perkebunan' },
  { href: appPath('/publik.html'), icon: '⌂', label: 'Halaman Publik' },
  { href: appPath('/petugas.html'), icon: '⌖', label: 'Petugas' },
  { href: appPath('/admin.html'), icon: '◇', label: 'Admin' },
];

const reports = [
  {
    href: appPath('/laba-rugi/kuartal'),
    icon: '▦',
    category: 'LAPORAN',
    title: 'Dashboard Kuartal',
    description: 'Ringkasan laba rugi Q1–Q4.',
    action: 'Buka laporan',
  },
  {
    href: appPath('/laba-rugi/semester?semester=1'),
    icon: 'Ⅰ',
    category: 'LAPORAN',
    title: 'Semester 1',
    description: 'Ringkasan Januari sampai Juni.',
    action: 'Buka laporan',
  },
  {
    href: appPath('/laba-rugi/semester?semester=2'),
    icon: 'Ⅱ',
    category: 'LAPORAN',
    title: 'Semester 2',
    description: 'Ringkasan Juli sampai Desember.',
    action: 'Buka laporan',
  },
  {
    href: appPath('/laba-rugi'),
    icon: '↗',
    category: 'LAPORAN',
    title: 'Laba Rugi',
    description: 'Hitung harian, bulanan, atau tahunan.',
    action: 'Buka laporan',
  },
  {
    href: appPath('/aset'),
    icon: '◇',
    category: 'MODUL',
    title: 'Manajemen Aset',
    description: 'Daftar dan kelola aset perusahaan.',
    action: 'Buka modul',
  },
  {
    href: appPath('/tagihan'),
    icon: '◷',
    category: 'MODUL',
    title: 'Tagihan',
    description: 'Pantau piutang, hutang, dan pelunasan.',
    action: 'Buka modul',
  },
  {
    href: appPath('/pengadaan'),
    icon: '↓',
    category: 'LAPORAN',
    title: 'Pengadaan',
    description: 'Rangkuman pembelian dan supplier.',
    action: 'Buka laporan',
  },
  {
    href: appPath('/penjualan'),
    icon: '↑',
    category: 'LAPORAN',
    title: 'Penjualan',
    description: 'Penjualan dan detail dokumen.',
    action: 'Buka laporan',
  },
];

function ModuleCard({ report }) {
  return (
    <a className="module-card module-finance" href={report.href}>
      <div className="module-card-top">
        <span className="module-icon">{report.icon}</span>
        <span className="module-arrow">↗</span>
      </div>
      <p>{report.category}</p>
      <h3>{report.title}</h3>
      <span>{report.description}</span>
      <b className="module-link">
        {report.action} <i>→</i>
      </b>
    </a>
  );
}

function matchesTransaction(transaction, query) {
  const searchableText = [
    transaction.name,
    transaction.id,
    transaction.category,
    transaction.date,
    transaction.status,
    transaction.amount,
  ].join(' ').toLocaleLowerCase('id');

  return query === '' || searchableText.includes(query);
}

export default function Keuangan() {
  const [query, setQuery] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const normalizedQuery = query.trim().toLocaleLowerCase('id');

  return (
    <div className="app-shell">
      <aside className={`sidebar${menuOpen ? ' open' : ''}`} id="site-sidebar">
        <a className="brand" href={appPath('/publik.html')}>
          <img src={appPath('/img/logo.png')} alt="Bumi Surya Farm" />
          <span>OPERASIONAL</span>
        </a>
        <p className="nav-caption">MENU UTAMA</p>
        <nav className="main-nav" aria-label="Navigasi utama">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              data-nav={item.label.toLowerCase()}
              className={item.active ? 'active' : undefined}
              aria-current={item.active ? 'page' : undefined}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <a className="nav-link" href={appPath('/login.html')}>
            <span className="nav-icon">↪</span>Keluar / Login
          </a>
          <p>Pratinjau dashboard<br />Beberapa angka merupakan data contoh.</p>
        </div>
      </aside>
      {menuOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          aria-label="Tutup menu navigasi"
          onClick={() => setMenuOpen(false)}
          style={{
            position: 'fixed',
            inset: '0 0 0 250px',
            zIndex: 19,
            border: 0,
            background: 'rgba(12, 48, 34, 0.18)',
          }}
        />
      )}

      <main className="main-area">
        <header className="topbar">
          <button
            className="menu-toggle"
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setMenuOpen((isOpen) => !isOpen)}
          >
            ☰
          </button>
          <div className="breadcrumb">Bumi Surya Farm <span>/</span> Keuangan</div>
          <div className="topbar-user">
            <span className="avatar">AF</span>
            <span><b>Admin Finance</b><small>Administrator</small></span>
          </div>
        </header>

        <div className="page-content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">RINGKASAN USAHA</p>
              <h1>Dashboard Keuangan</h1>
              <p className="subheading">Pantau arus kas dan aktivitas keuangan perusahaan.</p>
            </div>
            <button className="button button-outline" onClick={() => window.print()}>
              ↓ <span>Unduh laporan</span>
            </button>
          </div>

          <div className="notice">
            <span>ⓘ</span>
            <p><b>{previewNotice.title}</b> {previewNotice.message}</p>
          </div>

          <section className="stat-grid" aria-label="Ringkasan keuangan">
            {summaryCards.map((card) => (
              <article className="stat-card" key={card.label}>
                <div className="stat-top">
                  <span>{card.label}</span>
                  <span className={`stat-icon ${card.iconClass}`}>{card.icon}</span>
                </div>
                <strong>{card.value}</strong>
                {card.trend ? (
                  <small className={`trend ${card.trend.tone}`}>
                    {card.trend.value} <i>{card.trend.comparison}</i>
                  </small>
                ) : (
                  <small className="muted">{card.detail}</small>
                )}
              </article>
            ))}
          </section>

          <section className="content-grid">
            <article className="panel chart-panel">
              <div className="panel-heading">
                <div><h2>Arus kas</h2><p>{cashFlow.subtitle}</p></div>
                <select aria-label="Periode" defaultValue={cashFlow.periodOptions[0]}>
                  {cashFlow.periodOptions.map((option) => <option key={option}>{option}</option>)}
                </select>
              </div>
              <div className="chart-legend">
                <span><i className="legend-dot income" />{cashFlow.incomeLabel}</span>
                <span><i className="legend-dot expense" />{cashFlow.expenseLabel}</span>
              </div>
              <div className="bar-chart" aria-label={cashFlow.chartLabel}>
                {cashFlow.months.map((month) => (
                  <div className="chart-row" key={month.month}>
                    <span>{month.month}</span>
                    <div className="bar-pair">
                      <i style={{ height: `${month.income}%` }} />
                      <i style={{ height: `${month.expense}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </article>

            <article className="panel balance-panel">
              <div className="panel-heading">
                <div><h2>Ringkasan saldo</h2><p>{balance.subtitle}</p></div>
                <span className="more">•••</span>
              </div>
              <div className="balance-total"><strong>{balance.total}</strong><span>{balance.availableLabel}</span></div>
              {balance.accounts.map((account) => (
                <div className="balance-line" key={account.name}>
                  <span><i className={account.dotClass} />{account.name}</span>
                  <b>{account.value}</b>
                </div>
              ))}
              <a className="text-link" href="#transaksi">Lihat transaksi →</a>
            </article>
          </section>

          <section className="panel table-panel" id="transaksi">
            <div className="panel-heading">
              <div><h2>Transaksi terbaru</h2><p>{transactions.subtitle}</p></div>
              <label className="search-box">
              ⌕
              <input
                type="search"
                placeholder="Cari transaksi..."
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
              </label>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr><th>TRANSAKSI</th><th>KATEGORI</th><th>TANGGAL</th><th>STATUS</th><th className="align-right">JUMLAH</th></tr>
                </thead>
                <tbody>
                  {transactions.rows.map((transaction) => (
                    <tr
                      key={transaction.id}
                      hidden={!matchesTransaction(transaction, normalizedQuery)}
                    >
                      <td><b>{transaction.name}</b><small>{transaction.id}</small></td>
                      <td>{transaction.category}</td>
                      <td>{transaction.date}</td>
                      <td><span className={`badge ${transaction.status === 'Lunas' ? 'badge-green' : 'badge-amber'}`}>{transaction.status}</span></td>
                      <td className={`align-right${transaction.incoming ? ' amount-in' : ''}`}>{transaction.amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="module-section" aria-label="Fitur laporan">
            <div className="section-heading">
              <div><h2>Fitur laporan</h2><p>Buka modul yang terhubung ke data akuntansi.</p></div>
            </div>
            <div className="module-grid">
              {reports.map((report) => <ModuleCard key={report.href} report={report} />)}
            </div>
          </section>

          <footer className="page-footer">
            © 2026 PT Bumi Surya Farm
            <span>Pratinjau dashboard · buka fitur untuk laporan aplikasi</span>
          </footer>
        </div>
      </main>
    </div>
  );
}
