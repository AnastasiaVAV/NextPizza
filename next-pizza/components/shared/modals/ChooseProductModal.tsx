'use client'

import { Dialog } from '@/components/ui'
import { DialogContent } from '@/components/ui/dialog'
import { cn } from '@/lib/utils'
import React from 'react'
import { useRouter } from 'next/navigation'
import ChooseProductForm from '../ChooseProductForm'
import { ProductWithRelations } from '@/@types/prisma'
import ChoosePizzaForm from '../ChoosePizzaForm'
import { useCartStore } from '@/store'
import toast from 'react-hot-toast'
import loadConfig from 'next/dist/server/config'

interface Props {
  product: ProductWithRelations
  className?: string
}

const ChooseProductModal: React.FC<Props> = ({ product, className }) => {
  const router = useRouter()
  const firstItem = product.items[0]
  const isPizzaForm = Boolean(firstItem.pizzaType)
  const addCartItem = useCartStore(state => state.addCartItem)
  const loading = useCartStore(state => state.loading)

  const onSubmit = async (productItemId: number, ingredients: number[]) => {
    try {
      const itemid = productItemId ?? firstItem.id

      await addCartItem({
        productItemId: itemid,
        ingredients,
      })

      toast.success(`${product.name} добавлен в корзину`)
      router.back()
    }
    catch (error) {
      console.error(error)
      toast.error(`Не удалось добавить ${product.name} в корзину`)
    }
    
  }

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
                onSubmit={onSubmit}
                loading={loading}
              />
            )
            : (
              <ChooseProductForm
                imageUrl={product.imageUrl}
                name={product.name}
                price={firstItem.price}
                onSubmit={onSubmit}
                loading={loading}
              />
            )
        }
      </DialogContent>
    </Dialog>
  )
}

export default ChooseProductModal