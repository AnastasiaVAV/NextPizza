import React from 'react'
import WhiteBlock from '../WhiteBlock'
import CheckoutItem from '../CheckoutItem'
import { getCartItemDetails } from '@/lib'
import { PizzaSize, PizzaType } from '@/constants/pizza'
import { CartStateItem } from '@/lib/getCartDetails'
import CheckoutItemSkeleton from '../CheckoutItemSkeleton'

interface Props {
  items: CartStateItem[]
  onClickCountButton: (id: number, quantity: number, type: 'plus' | 'minus') => void
  removeCartItem: (id: number) => void
  loading?: boolean
  className?: string
}

const CheckoutCart: React.FC<Props> = ({ items, onClickCountButton, removeCartItem, loading, className }) => {
  return (
    <WhiteBlock title='1. Корзина' className={className}>
      <div className="flex flex-col gap-5">
        {loading
          ? [...Array(4)].map((_, index) => <CheckoutItemSkeleton key={index} />)
          : items.map(item => (
            <CheckoutItem
              key={item.id}
              id={item.id}
              name={item.name}
              price={item.price}
              imageUrl={item.imageUrl}
              quantity={item.quantity}
              details={getCartItemDetails(item.ingredients, item.pizzaType as PizzaType, item.pizzaSize as PizzaSize)}
              disabled={item.disabled}
              onClickCountButton={(type) => onClickCountButton(item.id, item.quantity, type)}
              onClickRemove={() => removeCartItem(item.id)}
            />
          ))
        }        
      </div>
    </WhiteBlock>
  )
}

export default CheckoutCart