import Script from 'next/script';

export const metadata = {
  title: 'Bumi Surya Farm',
  description: 'Portal operasional dan akuntansi PT Bumi Surya Farm',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head><link rel="stylesheet" href="/css/style.css" /></head>
      <body>
        {children}
        <Script src="/js/app.js" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
