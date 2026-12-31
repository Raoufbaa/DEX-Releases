import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'DEX POS - Offline-First Desktop POS & Live Web Storefront',
  description:
    'Download DEX - DealExpress Commerce Suite for Windows x64. Hardware-locked .NET 10 / Avalonia 12 POS with live PostgreSQL web storefront sync, 69 Algerian wilayas COD, and auto-updates.',
  icons: {
    icon: '/assets/dex-icon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
