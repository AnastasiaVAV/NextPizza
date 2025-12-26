'use client'

import { useLocale } from 'next-intl'
import { useRouter, usePathname, useSearchParams } from 'next/navigation'
import { cn } from '@/lib/utils'
import { Container } from '@/components/shared'
import { Button } from '../ui'

interface Props {
  className?: string
}

const LanguageSwitcher: React.FC<Props> = ({ className }) => {
  const locale = useLocale()
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  const switchLanguage = (newLocale: string) => {
    if (newLocale === locale) return

    const segments = pathname.split('/')
    const newPathname = ['',
      newLocale,
      ...segments.slice(2),
    ].join('/')

    const query = searchParams.toString()
    const url = query ? `${newPathname}?${query}` : newPathname
    router.push(url, { scroll: false })
  }

  return (
    <Container className={cn('pr-5 flex items-center gap-2', className)}>
      <Button
        onClick={() => switchLanguage('ru')}
        disabled={locale === 'ru'}
        variant={locale === 'ru' ? 'outline' : 'secondary'}
      >
        RU
      </Button>

      <Button
        onClick={() => switchLanguage('en')}
        disabled={locale === 'en'}
        variant={locale === 'en' ? 'outline' : 'secondary'}
      >
        EN
      </Button>
    </Container>
  )
}

export default LanguageSwitcher
