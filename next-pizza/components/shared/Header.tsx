'use client'

import React, { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'

import { cn } from '@/lib/utils'
import { CartButton, Container, SearchInput } from '@/components/shared'
import { Button } from '../ui'
import { User } from 'lucide-react'
import toast from 'react-hot-toast'

interface Props {
  hasSearch?: boolean
  hasCart?: boolean
  className?: string
}

const Header: React.FC<Props> = ({ hasSearch = true, hasCart = true, className }) => {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  useEffect(() => {
    let toastMessage = ''

    if (searchParams.has('paid')) toastMessage = 'Заказ успешно оплачен! Информация отправлена на почту.'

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
              <p className='text-sm text-gray-400 leading-3'>вкусней уже некуда</p>
            </div>
          </div>
        </Link>

        {hasSearch && (
          <div className="mx-10 flex-1">
            <SearchInput></SearchInput>
          </div>
        )}
        

        {/* правая часть */}
        <div className="flex items-center gap-3">
          <Button variant="outline" className='flex items-center gap-1'>
            <User size={16} />
            Войти
          </Button>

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