import { cn } from '@/lib/utils'
import React from 'react'
import { CountButton, Image, Info, Price } from './cartItemDetails'
import { CartItemProps } from './cartItemDetails/cartItemDetails.types'
import { Trash2Icon } from 'lucide-react'

interface Props extends CartItemProps {
  onClickCountButton?: (type: 'plus' | 'minus') => void
  onClickRemove: () => void
  className?: string
}

const CartDrawerItem: React.FC<Props> = ({
  // id,
  imageUrl,
  name,
  price,
  quantity,
  details,
  disabled,
  onClickCountButton,
  onClickRemove,
  className,
}) => {
  return (
    <div
      className={cn(
        'flex bg-white p-5 gap-6',
        { 'opacity-50 pointer-events-none': disabled },
        className,
      )}
    >
      <Image src={imageUrl} alt={name} />

      <div className='flex-1'>
        <Info name={name} details={details} />
        
        <hr className="my-3" />

        <div className="flex items-center justify-between">
          <CountButton onClick={onClickCountButton} value={quantity} />

          <div className="flex items-center gap-3">
            <Price value={price} />
            <Trash2Icon
              onClick={onClickRemove}
              className="text-gray-400 cursor-pointer hover:text-gray-600"
              size={16}
            />
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartDrawerItem