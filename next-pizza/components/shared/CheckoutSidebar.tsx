import React from 'react'
import WhiteBlock from './WhiteBlock'
import CheckoutItemDetails from './CheckoutItemDetails'
import { cn } from '@/lib/utils'
import { ArrowRight, Package, Percent, Truck } from 'lucide-react'
import { Button, Skeleton } from '../ui'

interface Props {
  totalAmount: number;
  loading?: boolean;
  submitting?: boolean;
  className?: string
}

const VAT = 15
const DELIVERY_PRICE = 0

const CheckoutSidebar: React.FC<Props> = ({ totalAmount, loading, submitting, className }) => {
  const vatPrice = Math.round(totalAmount * VAT / 100)
  const totalPrice = totalAmount + DELIVERY_PRICE

  return (
    <WhiteBlock className={cn('p-6 sticky top-4', className)}>
      <div className="flex flex-col gap-1">
        <span className="text-xl">Итого:</span>
        {loading 
          ? <Skeleton className='w-48 h-11' />
          : <span className="h-11 text-[34px] font-extrabold">{totalPrice} ₽</span>
        }
      </div>

      <CheckoutItemDetails 
        title={
          <div className="flex items-center">
            <Package size={18} className="mr-2 text-gray-400" />
            Стоимость корзины:
          </div>
        }
        value={loading ? <Skeleton className='w-16 h-6 rounded-[8px]' /> : `${totalAmount} ₽`}
      />
      <CheckoutItemDetails
        title={
          <div className="flex items-center">
            <Percent size={18} className="mr-2 text-gray-400" />
            НДС:
          </div>
        }
        value={loading ? <Skeleton className='w-16 h-6 rounded-[8px]' /> : `${vatPrice} ₽`}
      />
      <CheckoutItemDetails
        title={
          <div className="flex items-center">
            <Truck size={18} className="mr-2 text-gray-400" />
            Доставка:
          </div>
        }
        value={loading ? <Skeleton className='w-16 h-6 rounded-[8px]' /> : `${DELIVERY_PRICE} ₽`}
      />

      <Button
        loading={loading || submitting}
        type="submit"
        className="w-full h-14 rounded-2xl mt-6 text-base font-bold">
        Перейти к оплате
        <ArrowRight className="w-5 ml-2" /> 
      </Button>

      <div className='mt-8 text-gray-400 text-sm'>
        <p>Для тестовой оплаты используйте следующий номер банковской карты – <b>2202474301322987</b> (предоставлено сервисом Юкасса)</p>
      </div>
    </WhiteBlock>
  )
}

export default CheckoutSidebar