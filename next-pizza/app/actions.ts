'use server'

import { PayOrderTemplate } from '@/components/shared/emailTemplates'
import { CheckoutFormValues } from '@/constants'
import { createPayment, sendEmail } from '@/lib'
import { prisma } from '@/prisma/prisma-client'
import { OrderStatus } from '@prisma/client'
import { cookies } from 'next/headers'

export async function createOrder (data: CheckoutFormValues) {
  try {
    const cookieStore = await cookies()
    const cartToken = cookieStore.get('cartToken')?.value

    if (!cartToken) throw new Error('Cart token not found')

    /* Находим корзину по токену */
    const userCart = await prisma.cart.findFirst({
      include: {
        user: true,
        items: {
          include: {
            ingredients: true,
            productItem: {
              include: {
                product: true,
              },
            },
          },
        },
      },
      where: {
        token: cartToken,
      },
    })

    /* Если корзина не найдена возвращаем ошибку */
    if (!userCart) throw new Error('Cart not found')

    /* Если корзина пустая возвращаем ошибку */
    if (userCart?.totalAmount === 0) throw new Error('Cart is empty')

    /* Создаем заказ */
    const order = await prisma.order.create({
      data: {
        token: cartToken,
        fullName: data.firstName + ' ' + data.lastName,
        email: data.email,
        phone: data.phone,
        address: data.address,
        comment: data.comment,
        totalAmount: userCart.totalAmount,
        status: OrderStatus.PENDING,
        // items: JSON.stringify(userCart.items),
        // items: JSON.parse(JSON.stringify(userCart.items)),
        items: userCart.items,
      },
    })

    /* Очищаем корзину */
    await prisma.cart.update({
      where: {
        id: userCart.id,
      },
      data: {
        totalAmount: 0,
      },
    })

    await prisma.cartItem.deleteMany({
      where: {
        cartId: userCart.id,
      },
    })

    // Создаем платеж
    const paymentData = await createPayment({
      amount: order.totalAmount,
      orderId: order.id,
      description: 'Оплата заказа #' + order.id,
    })

    if (!paymentData) throw new Error('Payment data not found')

    // Обновляем заказ
    await prisma.order.update({
      where: {
        id: order.id,
      },
      data: {
        paymentId: paymentData.id,
      },
    })

    const paymentUrl = paymentData.confirmation.confirmation_url
    
    // отправляем письмо
    await sendEmail(
      data.email,
      'Next Pizza / Оплатите заказ #' + order.id,
      PayOrderTemplate({
        orderId: order.id,
        totalAmount: order.totalAmount,
        paymentUrl,
      }),
    )

    return paymentUrl
  } catch (err) {
    console.log('[CreateOrder] Server error', err)
  }
}