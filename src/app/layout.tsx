import type { Metadata } from 'next';
import './globals.css';
import ReduxProvider from './ReduxProvider';
import HexagonMenu from '@/components/layout/HexagonMenu';

export const metadata: Metadata = {
  title: 'کاستومارت',
  description: 'سفارش آثار هنری سفارشی',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-[#FAF9F6] font-vazirmatn">
        <ReduxProvider>
          <main className="min-h-screen pb-20">{children}</main>
          <HexagonMenu />
        </ReduxProvider>
      </body>
    </html>
  );
}