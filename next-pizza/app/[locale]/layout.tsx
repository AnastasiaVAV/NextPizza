import { NextIntlClientProvider } from 'next-intl'
import { notFound } from 'next/navigation'
import ru from '@/messages/ru.json'
import en from '@/messages/en.json'
import { Providers } from '@/components/shared'

const messagesMap: Record<string, any> = { ru, en }

export default async function LocaleLayout ({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  const messages = messagesMap[locale]

  if (!messages) notFound()

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <Providers>
        {children}
      </Providers>
    </NextIntlClientProvider>
  )
}
