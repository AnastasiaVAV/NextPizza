import { prisma } from '@/prisma/prisma-client'
import { ChooseProductModal } from '@/shared/components/shared'
import { notFound } from 'next/navigation'

export default async function ProductModalPage ({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const product = await prisma.product.findFirst({
    where: { 
      id: Number(id),
    },
    include: {
      ingredients: true,
      items: true,
    },
  })

  if (!product) return notFound()

  return (
    <ChooseProductModal product={product} />
  )
}

// 'use client'

// export default function ProductModalPage () {
//   console.log('MODAL IS RENDERING')
  
//   return (
//     <div style={{
//       position: 'fixed',
//       top: '50px',
//       left: '50px',
//       backgroundColor: 'red',
//       color: 'white',
//       padding: '20px',
//       zIndex: 9999,
//     }}>
//       11111111111111111111
//     </div>
//   )
// }