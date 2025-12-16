import { useSearchParams } from 'next/navigation'
import { useMemo, useState } from 'react'
import { useSet } from 'react-use'

interface PriceProps {
  priceFrom?: number
  priceTo?: number
}

interface QueryFilters extends PriceProps {
  pizzaTypes: string
  sizes: string[]
  ingredients: string[]
}

export interface Filters {
  pizzaTypes: Set<string>
  sizes: Set<string>
  prices: PriceProps
  selectedIngredients: Set<string>
}

interface ReturnProps extends Filters {
  setPizzaTypes: (value: string) => void
  setSizes: (value: string) => void
  setPrices: (value: PriceProps) => void
  updatePrice: (name: keyof PriceProps, value: number) => void
  setSelectedIngredients: (value: string) => void
}

export const useFilters = (): ReturnProps => {
  const searchParams = useSearchParams() as unknown as Map<keyof QueryFilters, string>

  const [pizzaTypes, { toggle: setPizzaTypes }] = useSet(new Set<string>(
    searchParams.get('pizzaTypes') ? searchParams.get('pizzaTypes')?.split('.') : []),
  )

  const [sizes, { toggle: setSizes }] = useSet(new Set<string>(
    searchParams.get('sizes') ? searchParams.get('sizes')?.split(',') : []),
  )
    
  const [prices, setPrices] = useState<PriceProps>({
    priceFrom: Number(searchParams.get('priceFrom')) || undefined,
    priceTo: Number(searchParams.get('priceTo')) || undefined,
  })

  const updatePrice = (name: keyof PriceProps, value: number) => setPrices(
    prev => ({ ...prev, [name]: value }),
  )

  const [selectedIngredients, { toggle: setSelectedIngredients }] = useSet(new Set<string>(searchParams.get('ingredients')?.split(',')))

  return useMemo(
    () => ({
      pizzaTypes,
      setPizzaTypes, 
      sizes,
      setSizes,
      prices,
      setPrices,
      updatePrice,
      selectedIngredients,
      setSelectedIngredients,
    }),
    [sizes, setPizzaTypes, pizzaTypes, selectedIngredients, prices, setSelectedIngredients, setSizes],
  )
}