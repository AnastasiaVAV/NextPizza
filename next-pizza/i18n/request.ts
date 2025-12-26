import { getRequestConfig } from 'next-intl/server'
import * as ru from '../messages/ru.json'
import * as en from '../messages/en.json'

export default getRequestConfig(async ({ requestLocale }) => {
  // Этот код выполняется на сервере для КАЖДОГО запроса
  const requestedLocale = await requestLocale
  const locale = requestedLocale || 'ru' // Получаем язык из URL
  
  return {
    locale, // Передаем язык
    messages: locale === 'en' ? en : ru,
  }
})