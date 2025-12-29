import { useEffect, useRef } from 'react'
import { Filters } from './useFilters'
import qs from 'qs'
import { useRouter, useSearchParams } from 'next/navigation'

export const useQueryFilters = (filters: Filters) => {
  const isMounted = useRef(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  
  useEffect(() => {
    if (isMounted.current) {
      const currentParams = Object.fromEntries(searchParams.entries())
      
      const params = {
        ...currentParams,
        ...filters.prices,
        pizzaTypes: Array.from(filters.pizzaTypes),
        sizes: Array.from(filters.sizes),
        ingredients: Array.from(filters.selectedIngredients),
      }
    
      const query = qs.stringify(params, {
        arrayFormat: 'comma',
      })
      
      // Проверяем, отличается ли новый query от текущего
      const currentQuery = searchParams.toString()
      
      if (query !== currentQuery) {
        router.replace(`?${query}`, {
          scroll: false,
        })
      }
    }

    isMounted.current = true
  }, [filters, router, searchParams])
}