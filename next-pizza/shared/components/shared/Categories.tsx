'use client'

import { cn } from '@/shared/lib/utils'
import { useCategoryStore } from '@/shared/store/category'
import { Category } from '@prisma/client'
import React from 'react'

interface Props {
  items: Category[]
  className?: string
}

const Categories: React.FC<Props> = ({ items, className }) => {
  const categoryActiveId = useCategoryStore(state => state.activeId)

  return (
    <div className={cn('inline-flex gap-1 bg-gray-50 p-1 rounded-2xl', className)}>
      {items.map((category, index) => (
        <a 
          className={cn(
            'flex items-center font-bold h-11 rounded-2xl px-5',
            categoryActiveId === category.id && 'bg-white shadow-md shadow-gray-200 text-primary',
          )} 
          key={index}
          href={`/#${category.name}`}
        >
          <button>
            {category.name}
          </button>
        </a>
      ))}
    </div>
  )
}

export default Categories