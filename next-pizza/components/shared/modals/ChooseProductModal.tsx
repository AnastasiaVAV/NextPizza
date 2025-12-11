'use client'

import { Dialog } from '@/components/ui'
import { DialogContent } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import React from 'react'
import { useRouter } from 'next/navigation'
import ChooseProductForm from '../ChooseProductForm'
import { ProductWithRelations } from '@/@types/prisma'
import ChoosePizzaForm from '../ChoosePizzaForm'

interface Props {
  product: ProductWithRelations
  className?: string
}

const ChooseProductModal: React.FC<Props> = ({ product, className }) => {
  const router = useRouter()
  const isPizzaForm = Boolean(product.items[0].pizzaType)

  return (
    <Dialog 
      open={Boolean(product)}
      onOpenChange={() => router.back()}
    >
      <DialogContent 
        className={cn(
          'p-0 w-[1060px] max-w-[1060px] min-h-[500px] bg-white overflow-hidden',
          className,
        )}
      >
        {
          isPizzaForm
            ? (
              <ChoosePizzaForm 
                imageUrl={product.imageUrl} 
                name={product.name} 
                ingredients={product.ingredients} 
                items={product.items}
              />
            )
            : (
              <ChooseProductForm imageUrl={product.imageUrl} name={product.name} />
            )
        }
      </DialogContent>
    </Dialog>
  )
}

export default ChooseProductModal