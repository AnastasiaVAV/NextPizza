import { useEffect, useRef } from 'react'
import qs from 'qs'
import { useRouter, useSearchParams } from 'next/navigation'
import { Sorting } from './useSorting'

export const useQuerySorting = (sorting: Sorting) => {
  const isMounted = useRef(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  
  useEffect(() => {
    if (isMounted.current) {
      const currentParams = Object.fromEntries(searchParams.entries())

      const params = {
        ...currentParams,
        sortBy: sorting.value,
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
  }, [sorting, router, searchParams])
}