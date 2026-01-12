import React from 'react'
import WhiteBlock from '../WhiteBlock'
import FormInput from '../form/FormInput'
import CheckoutEmailInput from './CheckoutEmailInput'

interface Props {
  className?: string
}

const CheckoutPersonalForm: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title='2. Персональные данные' className={className}>
      <div className="grid grid-cols-2 gap-5">
        <FormInput name="firstName" className="text-base" placeholder="Имя" />
        <FormInput name="lastName" className="text-base" placeholder="Фамилия" />
        <CheckoutEmailInput className="text-base" placeholder="E-Mail" />
        <FormInput name="phone" className="text-base" placeholder="Телефон" />
      </div>
    </WhiteBlock>
  )
}

export default CheckoutPersonalForm