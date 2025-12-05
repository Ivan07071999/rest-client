import { getRequestConfig } from 'next-intl/server';

export default getRequestConfig(async ({ locale }) => {
  const fallbackLocale = 'en';
  const selectedLocale = locale || fallbackLocale;

  try {
    const messages = (await import(`./locales/${selectedLocale}.json`)).default;
    return { locale: selectedLocale, messages };
  } catch (error: unknown) {
    if (error instanceof Error) {
      console.error(
        `Failed to load messages for locale "${selectedLocale}". Falling back to "${fallbackLocale}".`
      );
    }

    const fallbackMessages = (await import(`./locales/${fallbackLocale}.json`))
      .default;
    return { locale: fallbackLocale, messages: fallbackMessages };
  }
});
