'use client'

import { Dialog, DialogContent } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import React from 'react'
import { useRouter } from 'next/navigation'
import ChooseProductForm from '../ChooseProductForm'
import { ProductWithRelations } from '@/@types/prisma'
import ChoosePizzaForm from '../ChoosePizzaForm'
import { useCartStore } from '@/store'
import toast from 'react-hot-toast'
import ProductForm from '../ProductForm'

interface Props {
  product: ProductWithRelations
  className?: string
}

const ChooseProductModal: React.FC<Props> = ({ product, className }) => {
  const router = useRouter()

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
        <ProductForm product={product} onSubmit={() => router.back()} />
      </DialogContent>
    </Dialog>
  )
}

export default ChooseProductModal