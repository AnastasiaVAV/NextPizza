'use client'

import React, { useState } from 'react'
import { FormProvider, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { registerUser } from '@/app/actions'
import { TFormRegisterValues, formRegisterSchema } from './schema'
import { FormInput } from '../../../form'
import { Button } from '@/components/ui'

interface Props {
  onClose?: VoidFunction;
  onClickLogin?: VoidFunction;
}

const RegisterForm: React.FC<Props> = ({ 
  onClose,
  onClickLogin,
}) => {
  const [maskedPassword, setMaskedPassword] = useState(true)
  const [maskedConfirmPassword, setMaskedConfirmPassword] = useState(true)

  const form = useForm<TFormRegisterValues>({
    resolver: zodResolver(formRegisterSchema),
    defaultValues: {
      email: '',
      fullName: '',
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data: TFormRegisterValues) => {
    try {
      await registerUser({
        email: data.email,
        fullName: data.fullName,
        password: data.password,
      })

      toast.error('Регистрация успешна 📝. Подтвердите свою почту', {
        icon: '✅',
      })

      onClose?.()
    } catch (error) {
      console.error(error)
      return toast.error('Неверный E-Mail или пароль', {
        icon: '❌',
      })
    }
  }

  return (
    <FormProvider {...form}>
      <form className="flex flex-col gap-5" onSubmit={form.handleSubmit(onSubmit)}>
        <FormInput name="email" label="E-Mail" required />
        <FormInput name="fullName" label="Полное имя" required />
        <FormInput name="password" label="Пароль" type={maskedPassword ? 'password' : 'text'} masked={maskedPassword} setMasked={() => setMaskedPassword(v => !v)}  required />
        <FormInput name="confirmPassword" label="Подтвердите пароль" type={maskedConfirmPassword ? 'password' : 'text'} masked={maskedConfirmPassword} setMasked={() => setMaskedConfirmPassword(v => !v)} required />

        <Button loading={form.formState.isSubmitting} className="h-12 text-base" type="submit">
          Зарегистрироваться
        </Button>
      </form>
    </FormProvider>
  )
}

export default RegisterForm
