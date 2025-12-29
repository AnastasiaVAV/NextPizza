'use client'

import Link from 'next/link'
import React from 'react'
import Title from './Title'
import { Button } from '../ui'
import { Plus } from 'lucide-react'
import { Ingredient } from '@prisma/client'
import { useCart } from '@/hooks'

interface Props {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  ingredients: Ingredient[];
  className?: string;
}

const ProductCard: React.FC<Props> = ({
  id,
  name,
  price,
  imageUrl,
  ingredients,
  className,
}) => {
  const  { items } = useCart()

  return (
    <div className={className}>
      <Link href={`/product/${id}`} scroll={false} className='h-full flex flex-col'>
        <div className="flex justify-center p-6 bg-secondary rounded-lg max-h-[260px] max-w-[283px] aspect-[1.08/1] min-h-32">
          <img className="h-full aspect-square" src={imageUrl} alt={name} />
        </div>

        <Title text={name} size='sm' className='font-bold mb-1 mt-3' />
        <p className="text-sm text-gray-400">
          {ingredients.map(ingredient => ingredient.name).join(', ')}
        </p>

        <div className="flex-1 flex justify-between items-end mt-4">
          <span className="text-[20px]">
            от <b>{price} ₽</b>
          </span>
          {
            items.find(item => item.name === name)
              ? (
                <Button className="text-base font-bold">
                  В корзине
                </Button>
              )
              : (
                <Button variant='secondary' className='text-base font-bold'>
                  <Plus size={20} className='mr-1' />
                  Добавить
                </Button>
              )
          }
        </div>
      </Link>
    </div>
  )
}

export default ProductCard