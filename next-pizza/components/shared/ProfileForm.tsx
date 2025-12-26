'use client'

import React from 'react'
import { zodResolver } from '@hookform/resolvers/zod'
import { FormProvider, useForm } from 'react-hook-form'
import { User } from '@prisma/client'
import toast from 'react-hot-toast'
import { signOut } from 'next-auth/react'

import { FormInput } from './form'
import { Button } from '../ui'
import { formRegisterSchema, TFormRegisterValues } from './modals/authModal/forms/schema'
import Container from './Container'
import Title from './Title'
import { updateUserInfo } from '@/app/actions'
import { useTranslations } from 'next-intl'

interface Props {
  data: User;
}

const ProfileForm: React.FC<Props> = ({ data }) => {
  const t = useTranslations('profile')
  
  const form = useForm({
    resolver: zodResolver(formRegisterSchema),
    defaultValues: {
      fullName: data.fullName,
      email: data.email,
      password: '',
      confirmPassword: '',
    },
  })

  const onSubmit = async (data: TFormRegisterValues) => {
    try {
      await updateUserInfo({
        email: data.email,
        fullName: data.fullName,
        password: data.password,
      })

      toast.error('Данные обновлены 📝', {
        icon: '✅',
      })
    } catch (error) {
      console.error(error)
      return toast.error('Ошибка при обновлении данных', {
        icon: '❌',
      })
    }
  }

  const onClickSignOut = () => {
    signOut({
      callbackUrl: '/',
    })
  }

  return (
    <Container className="my-10">
      <Title text={`Личные данные | ${data.fullName}`} size="md" className="font-bold" />

      <FormProvider {...form}>
        <form className="flex flex-col gap-5 w-96 mt-10" onSubmit={form.handleSubmit(onSubmit)}>
          <FormInput name="email" label={t('email')} required />
          <FormInput name="fullName" label={t('fullName')} required />

          <FormInput type="password" name="password" label={t('password')} required />
          <FormInput type="password" name="confirmPassword" label={t('passwordRepeat')} required />

          <Button disabled={form.formState.isSubmitting} className="text-base mt-10" type="submit">
            {t('saveChanges')}
          </Button>

          <Button
            onClick={onClickSignOut}
            variant="secondary"
            disabled={form.formState.isSubmitting}
            className="text-base"
            type="button">
            {t('signOut')}
          </Button>
        </form>
      </FormProvider>
    </Container>
  )
}

export default ProfileForm