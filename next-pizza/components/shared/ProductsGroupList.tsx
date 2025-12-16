'use client'

import React, { useEffect, useRef } from 'react'
import { useIntersection } from 'react-use'
import Title from './Title'
import { cn } from '@/lib/utils'
import ProductCard from './ProductCard'
import { useCategoryStore } from '@/store'
import { ProductWithRelations } from '@/@types/prisma'

interface Props {
  title: string;
  items: ProductWithRelations[];
  categoryId: number;
  className?: string;
  listClassName?: string;
}

const ProductsGroupList: React.FC<Props> = ({
  title,
  items,
  categoryId,
  className,
  listClassName,
}) => {
  const setActiveCategoryId = useCategoryStore(state => state.setActiveId)
  const intersectionRef = useRef<HTMLElement>(null)
  const intersection = useIntersection(intersectionRef  as React.RefObject<HTMLElement>, {
    threshold: 0.4,
  })

  useEffect(() => {
    if (intersection?.isIntersecting) {
      setActiveCategoryId(categoryId)
    }
  }, [categoryId, title, intersection?.isIntersecting, setActiveCategoryId])

  return (
    <div className={className} id={title} ref={intersectionRef}>
      <Title text={title} size='lg' className='font-extrabold mb-5' />
      <div className={cn('grid grid-cols-3 gap-[50px]', listClassName)}>
        {items.map((product, index) => (
          <ProductCard
            key={product.id}
            id={product.id}
            name={product.name}
            price={product.items[0].price}
            imageUrl={product.imageUrl}
            ingredients={product.ingredients}
          />
        ))}
      </div>
    </div>
  )
}

export default ProductsGroupList