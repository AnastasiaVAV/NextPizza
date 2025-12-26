'use client'

import React, { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/lib/utils'
import { CartButton, Container, LanguageSwitcher, ProfileButton, SearchInput } from '@/components/shared'
import toast from 'react-hot-toast'
import { AuthModal } from './modals/authModal'
import { useTranslations } from 'next-intl'

interface Props {
  hasSearch?: boolean
  hasCart?: boolean
  className?: string
}

const Header: React.FC<Props> = ({ hasSearch = true, hasCart = true, className }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [openAuthModal, setOpenAuthModal] = useState(false)
  const t = useTranslations('root')
  
  useEffect(() => {
    let toastMessage = ''

    if (searchParams.has('paid')) toastMessage = 'Заказ успешно оплачен! Информация отправлена на почту.'
    
    if (searchParams.has('verified')) toastMessage = 'Почта успешно подтверждена!'

    if (toastMessage) {
      setTimeout(() => {
        router.replace('/')
        toast.success(toastMessage, {
          duration: 3000,
        })
      }, 1000)
    }
  }, [searchParams, router])

  return (
    <header className={cn('border-b', className)}>
      <Container className='flex items-center justify-between py-8'>
        {/* левая часть */}
        <Link href='/'>
          <div className='flex items-center gap-4'>
            <Image src='/logo.png' alt='logo' width={35} height={35} />
            <div>
              <h1 className='text-2xl uppercase font-black'>Next Pizza</h1>
              <p className='text-sm text-gray-400 leading-3'>{t('slogan')}</p>
            </div>
          </div>
        </Link>

        {hasSearch && (
          <div className="mx-10 flex-1">
            <SearchInput />
          </div>
        )}
        
        <LanguageSwitcher />
        
        {/* правая часть */}
        <div className="flex items-center gap-3">
          <AuthModal open={openAuthModal} onClose={() => setOpenAuthModal(false)} />
          <ProfileButton onClickSignIn={() => setOpenAuthModal(true)} />

          {hasCart && (
            <div>
              <CartButton />
            </div>
          )}
        </div>
      </Container>
    </header>
  )
}

export default Header