// import createMiddleware from 'next-intl/middleware'
// import { i18nConfig } from './i18n/i18n.config'

// export default createMiddleware(i18nConfig)

// export const config = {
//   // Обрабатываем все пути, кроме API и статики
//   matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
// }

import createMiddleware from 'next-intl/middleware'

export default createMiddleware({
  locales: ['ru', 'en'],
  defaultLocale: 'ru',
  localePrefix: 'always', // Всегда /ru/ или /en/
})

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
}