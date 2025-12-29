import { Sort, SortedBy } from '@/components/shared/SortPopup'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'

export interface Sorting {
  value: Sort
  label: string
  icon: React.ElementType
}

interface ReturnProps {
  sortBy: Sorting
  setSortBy: (value: Sorting) => void
}

export const useSorting = (): ReturnProps => {
  const searchParams = useSearchParams()

  const [sortBy, setSortBy] = useState<Sorting>(SortedBy.find((item) => item.value === searchParams.get('sortBy')) || SortedBy[0])

  return {
    sortBy,
    setSortBy,
  }
}