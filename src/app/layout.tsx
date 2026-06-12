import type { Metadata } from 'next';
import './globals.css';
import HexagonMenu from '@/components/layout/HexagonMenu';

export const metadata: Metadata = {
  title: 'کاستومارت | سفارش آثار هنری سفارشی',
  description: 'ارتباط مستقیم با هنرمندان و سفارش آثار هنری دلخواه',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-[#FAF9F6] font-vazirmatn">
        <main className="min-h-screen pb-20">{children}</main>
        <HexagonMenu />
      </body>
    </html>
  );
}