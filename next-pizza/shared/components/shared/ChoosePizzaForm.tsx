import React from 'react'
import Title from './Title'
import { Button } from '../ui'
import PizzaImage from './PizzaImage'
import { cn } from '@/shared/lib/utils'

interface Props {
  imageUrl: string;
  name: string;
  ingredients: any[];
  items: any[];
  onClickAdd?: (itemId: number, ingredients: number[]) => void;
  className?: string;
}

const ChoosePizzaForm: React.FC<Props> = ({ imageUrl, name, ingredients, items, onClickAdd, className }) => {
  const textDetails = '30 смб традиционное тесто 30'
  const totalPrice = '350'
  
  return (
    <div className={cn(className, 'flex flex-1')}>
      <PizzaImage imageUrl={imageUrl} size={30} />

      <div className="w-[490px] bg-[#f7f6f5] p-7">
        <Title text={name} size='md' className='font-extrabold mb-1' />
        <p className='text-gray-400'>{textDetails}</p>
        {/* <GroupVariants
          items={[
            {
              name: 'Маленькая',
              value: '1',
            },
            {
              name: 'Средняя',
              value: '2',
            },
            {
              name: 'Большая',
              value: '3',
            },
          ]}
          selectedValue='1'
        /> */}
        <Button
          className="h-[55px] px-10 text-base rounded-[18px] w-full mt-10">
          Добавить в корзину за {totalPrice} ₽
        </Button>
      </div>
    </div>
  )
}

export default ChoosePizzaForm