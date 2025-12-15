'use client'

import { cn } from '@/lib/utils'
import React from 'react'
import Title from './Title'
import { Button } from '../ui'
import PizzaImage from './PizzaImage'
import GroupVariants from './GroupVariants'
import { PizzaSize, PizzaType, pizzaTypes } from '@/constants/pizza'
import IngredientItem from './IngredientItem'
import { Ingredient, ProductItem } from '@prisma/client'
import { getPizzaDetails } from '@/lib'
import { usePizzaOptions } from '@/hooks'

interface Props {
  imageUrl: string;
  name: string;
  ingredients: Ingredient[];
  items: ProductItem[];
  onSubmit: (itemId: number, ingredients: number[]) => void;
  loading?: boolean;
  className?: string;
}

const ChoosePizzaForm: React.FC<Props> = ({ 
  imageUrl,
  name,
  ingredients,
  items,
  onSubmit,
  loading,
  className,
}) => {
  const {  size, type, selectedIngredients, availableSizes, currentItemId, setSize, setType, addIngredient } = usePizzaOptions(items)

  const {  textDetails, totalPrice } = getPizzaDetails(type, size, items, ingredients, selectedIngredients)
  
  const handleClickAdd = () => {
    if (currentItemId) onSubmit(currentItemId, Array.from(selectedIngredients))
  }
  
  return (
    <div className={cn(className, 'flex flex-1')}>
      <PizzaImage imageUrl={imageUrl} size={size} />

      <div className="w-[490px] bg-[#f7f6f5] p-7">
        <Title text={name} size='md' className='font-extrabold mb-1' />

        <p className='text-gray-400'>{textDetails}</p>

        <div className="flex flex-col gap-4 mt-5">
          <GroupVariants
            items={availableSizes}
            value={String(size)}
            onClick={(value) => setSize(Number(value) as PizzaSize)}
          />

          <GroupVariants
            items={pizzaTypes}
            value={String(type)}
            onClick={(value) => setType(Number(value) as PizzaType)}
          />
        </div>

        <div className="bg-gray-50 p-5 rounded-md h-[420px] overflow-auto scrollbar mt-5">
          <div className="grid grid-cols-3 gap-4">
            {ingredients.map(ingredient => (
              <IngredientItem
                key={ingredient.id}
                name={ingredient.name}
                imageUrl={ingredient.imageUrl}
                price={ingredient.price}
                active={selectedIngredients.has(ingredient.id)}
                onClick={() => addIngredient(ingredient.id)}
              /> 
            ))}
          </div>
        </div>

        <Button
          className="h-[55px] px-10 text-base rounded-[18px] w-full mt-10"
          onClick={handleClickAdd}
          loading={loading}
        >
          Добавить в корзину за {totalPrice} ₽
        </Button>
      </div>
    </div>
  )
}

export default ChoosePizzaForm