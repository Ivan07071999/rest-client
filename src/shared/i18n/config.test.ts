import { defaultLocale, isAppLocale, locales } from './config';

describe('i18n config', () => {
  it('exposes supported locales', () => {
    expect(locales).toEqual(['en', 'ru']);
    expect(defaultLocale).toBe('en');
  });

  it('accepts only supported locales', () => {
    expect(isAppLocale('en')).toBe(true);
    expect(isAppLocale('ru')).toBe(true);
    expect(isAppLocale('fr')).toBe(false);
    expect(isAppLocale('')).toBe(false);
  });
});