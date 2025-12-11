import React from 'react'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui'

interface Props {
  className?: string
}

const CartDrawer: React.FC<React.PropsWithChildren<Props>> = ({ className }) => {
  return (
    <div className={className}></div>
  )
}

export default CartDrawer