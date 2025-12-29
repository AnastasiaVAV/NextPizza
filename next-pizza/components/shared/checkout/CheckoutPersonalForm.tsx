import React from 'react'
import WhiteBlock from '../WhiteBlock'
import FormInput from '../form/FormInput'

interface Props {
  className?: string
}

const EmailDescription = () => {
  return (
    <p className="text-xs text-gray-400">
      В поле email используйте следующую почту – <b>volkovaanastasia301@gmail.com</b>
    </p>
  )
}

const CheckoutPersonalForm: React.FC<Props> = ({ className }) => {
  return (
    <WhiteBlock title='2. Персональные данные' endAdornment={<EmailDescription />} className={className}>
      <div className="grid grid-cols-2 gap-5">
        <FormInput name="firstName" className="text-base" placeholder="Имя" />
        <FormInput name="lastName" className="text-base" placeholder="Фамилия" />
        <FormInput name="email" className="text-base" placeholder="E-Mail" />
        <FormInput name="phone" className="text-base" placeholder="Телефон" />
      </div>
    </WhiteBlock>
  )
}

export default CheckoutPersonalForm