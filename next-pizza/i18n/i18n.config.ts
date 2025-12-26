export const i18nConfig = {
  locales: ['ru', 'en'],    // Какие языки поддерживаем
  defaultLocale: 'ru',      // Если язык не указан - русский
  localePrefix: 'always',    // Всегда показывать /ru/ или /en/ в URL
} as const

export type Locale = typeof i18nConfig.locales[number]