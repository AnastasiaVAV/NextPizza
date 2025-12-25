import { z } from 'zod'

export const checkoutFormSchema = z.object({
  firstName: z.string().trim().min(2, { message: 'Имя должно содержать не менее 2-х символов' }),
  lastName: z.string().trim().min(2, { message: 'Фамилия должна содержать не менее 2-х символов' }),
  email: z.string().trim().email('Введите корректную почту'),
  phone: z.string().trim().min(10, { message: 'Введите корректный номер телефона' }),
  address: z.string().trim().min(5, { message: 'Введите корректный адрес' }),
  comment: z.string().trim().optional(),
})

export type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;
