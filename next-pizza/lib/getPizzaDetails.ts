import { mapPizzaType, PizzaSize, PizzaType } from '@/constants/pizza'
import { calcTotalPizzaPrice } from './calcTotalPizzaPrice'
import { Ingredient, ProductItem } from '@prisma/client'

export const getPizzaDetails = (
  type: PizzaType,
  size: PizzaSize,
  items: ProductItem[], 
  ingredients: Ingredient[],
  selectedIngredients: Set<number>,
) => {
  const textDetails = `${size} см, ${mapPizzaType[type]} пицца`
  const totalPrice = calcTotalPizzaPrice(type, size, items, ingredients, selectedIngredients)

  return {
    textDetails,
    totalPrice,
  }
}