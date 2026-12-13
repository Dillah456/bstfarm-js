import Script from 'next/script';
import { appPath } from '@/src/lib/app-path.js';

export const metadata = {
  title: 'Bumi Surya Farm',
  description: 'Portal operasional dan akuntansi PT Bumi Surya Farm',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head><link rel="stylesheet" href={appPath('/css/style.css')} /></head>
      <body>
        {children}
        <Script src={appPath('/js/app.js')} strategy="beforeInteractive" />
      </body>
    </html>
  );
}
