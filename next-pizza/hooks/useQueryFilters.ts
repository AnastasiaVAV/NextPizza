// import { useEffect } from 'react'
// import { Filters } from './useFilters'
// import qs from 'qs'
// import { useRouter } from 'next/navigation'

// export const useQueryFilters = (filters: Filters) => {
//   const router = useRouter()
  
//   useEffect(() => {
//     const params = {
//       ...filters.prices,
//       pizzaTypes: Array.from(filters.pizzaTypes),
//       sizes: Array.from(filters.sizes),
//       ingredients: Array.from(filters.selectedIngredients),
//     }
  
//     const query = qs.stringify(params, {
//       arrayFormat: 'comma',
//     })
  
//     router.push(`?${query}`, {
//       scroll: false,
//     })
//   }, [filters, router])
// }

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
      const params = {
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
      console.log('render')
    }

    isMounted.current = true
  }, [filters, router, searchParams])
}