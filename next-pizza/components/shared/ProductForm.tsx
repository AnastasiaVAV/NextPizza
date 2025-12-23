'use client'

import { ProductWithRelations } from '@/@types/prisma'
import { useCartStore } from '@/store'
import React from 'react'
import ChoosePizzaForm from './ChoosePizzaForm'
import ChooseProductForm from './ChooseProductForm'
import toast from 'react-hot-toast'

interface Props {
  product: ProductWithRelations
  onSubmit?: VoidFunction
}

const ProductForm: React.FC<Props> = ({ product, onSubmit: _onSubmit }) => {
  const firstItem = product.items[0]
  const isPizzaForm = Boolean(firstItem.pizzaType)
  const addCartItem = useCartStore(state => state.addCartItem)
  const loading = useCartStore(state => state.loading)
  
  const onSubmit = async (productItemId?: number, ingredients?: number[]) => {
    try {
      const itemid = productItemId ?? firstItem.id
  
      await addCartItem({
        productItemId: itemid,
        ingredients,
      })
  
      toast.success(`${product.name} добавлен в корзину`)
      _onSubmit?.()
    }
    catch (error) {
      console.error(error)
      toast.error(`Не удалось добавить ${product.name} в корзину`)
    }
  }
  
  if (isPizzaForm) {
    return (
      <ChoosePizzaForm
        imageUrl={product.imageUrl}
        name={product.name}
        ingredients={product.ingredients}
        items={product.items}
        onSubmit={onSubmit}
        loading={loading}
      />
    )
  }

  return (
    <ChooseProductForm
      imageUrl={product.imageUrl}
      name={product.name}
      onSubmit={onSubmit}
      price={firstItem.price}
      loading={loading}
    />
  )
}

export default ProductForm