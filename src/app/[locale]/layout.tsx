import { notFound } from 'next/navigation';
import { NextIntlClientProvider } from 'next-intl';
import { Header } from '@/shared/ui/Header';
import Footer from '@/shared/ui/Footer/Footer';
import { setupStore } from '@/shared/store/store';

const store = setupStore();

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!locale) {
    console.error('Locale is undefined');
    notFound();
  }

  let messages;
  try {
    messages = (await import(`../../shared/i18n/locales/${locale}.json`))
      .default;
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(`No messages found for locale "${locale}"`);
    }
    notFound();
  }

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider locale={locale} messages={messages}>
          <Header />
          {children}
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
