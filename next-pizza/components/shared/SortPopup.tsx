'use client'

import { cn } from '@/lib/utils'
import { ArrowDownWideNarrow, ArrowUpDown, ArrowUpNarrowWide, Heart } from 'lucide-react'
import React, { useState } from 'react'
import { Button, Popover } from '../ui'
import { PopoverContent, PopoverTrigger } from '../ui/popover'
import { useSorting } from '@/hooks'
import { useQuerySorting } from '@/hooks'

interface Props {
  className?: string
}

export enum Sort {
  POPULAR = 'popular',
  PRICE_ASC = 'asc',
  PRICE_DESC = 'desc',
}

export const SortedBy = [
  {
    value: Sort.POPULAR,
    label: 'Популярное',
    icon: Heart,
  },
  {
    value: Sort.PRICE_ASC,
    label: 'По возрастанию цены',
    icon: ArrowUpNarrowWide,
  },
  {
    value: Sort.PRICE_DESC,
    label: 'По убыванию цены',
    icon: ArrowDownWideNarrow,
  },
]

const SortPopup: React.FC<Props> = ({ className }) => {
  const { sortBy: currentSort, setSortBy: setCurrentSort } = useSorting()
  const [isOpen, setIsOpen] = useState(false)
  useQuerySorting(currentSort)

  const filteredSortedBy = SortedBy.filter((item) => item.value !== currentSort.value)

  const handleSortBy = (value: Sort) => {
    setCurrentSort(SortedBy.find((item) => item.value === value) || SortedBy[0])
    setIsOpen(false)
  }

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <div className='flex'>
        <PopoverTrigger asChild>
          <div className={cn(
            'inline-flex items-center gap-1 bg-gray-50 px-5 h-[52px] rounded-2xl cursor-pointer', 
            className,
          )}>
            <ArrowUpDown size={16} />
            <p>Сортировка:</p>
            <b className='text-primary'>{currentSort.label}</b>
          </div>
        </PopoverTrigger>
        <PopoverContent
          className='w-auto'
          align="end"
        >
          <div className="flex flex-col gap-4 justify-end">
            {filteredSortedBy.map(item => (
              <Button key={item.value} variant='link' className="inline-flex items-center gap-1 text-base justify-end" onClick={() => handleSortBy(item.value)}>
                <item.icon size={18} />
                <p>{item.label}</p>
              </Button>
            ))}
          </div>
        </PopoverContent>
      </div>
      
    </Popover>
  )
}

export default SortPopup
