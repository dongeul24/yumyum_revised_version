import type { Metadata } from 'next';
import '@/shared/styles/globals.css';
import { NextIntlClientProvider, hasLocale } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { notFound } from 'next/navigation';

import { routing } from '@/i18n/routing';
import { Header } from '@/widgets/header';
import Footer from '@/widgets/footer/Footer';
import Providers from './providers';

export const metadata: Metadata = {
  title: '냠냠로그',
  description: '식품 영양 성분 검색 및 식단 관리 사이트',
};

export default async function RootLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body className="font-pretendard antialiased">
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          <Providers>
            <main>{children}</main>
          </Providers>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
