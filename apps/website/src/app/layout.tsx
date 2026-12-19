import type { Metadata } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono, Space_Grotesk } from 'next/font/google';
import { ThemePreferencesApplier } from '@/components/ThemePreferencesApplier';
import '@/styles/globals.css';

const sansFont = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const displayFont = Space_Grotesk({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
});

const monoFont = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'STUDYVERSE — Nền tảng Học tập Tương tác THPT',
  description:
    'Hệ sinh thái học tập tương tác cho học sinh phổ thông Việt Nam: Bản đồ kiến thức, Đánh giá định kỳ 4 học phần, Ôn tập liên tục và Trợ lý học tập AI.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${sansFont.variable} ${displayFont.variable} ${monoFont.variable} dark`}
    >
      <body className="antialiased selection:bg-violet-500/40 selection:text-white">
        <ThemePreferencesApplier />
        {children}
      </body>
    </html>
  );
}
