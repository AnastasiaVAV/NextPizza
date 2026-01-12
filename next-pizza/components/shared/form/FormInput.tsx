'use client'

import { useFormContext } from 'react-hook-form'
import { Input } from '@/components/ui'
import React from 'react'
import RequiredSymbol from '../RequiredSymbol'
import ErrorText from '../ErrorText'
import ClearButton from '../ClearButton'
import { Eye, EyeOff } from 'lucide-react'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  name: string;
  label?: string;
  masked?: boolean;
  setMasked?: () => void;
  required?: boolean;
  className?: string;
}

const FormInput: React.FC<Props> = ({ className, name, label, masked, setMasked, required, ...props }) => {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext()

  const value = watch(name)
  const errorText = errors[name]?.message as string

  const onClickClear = () => setValue(name, '', { shouldValidate: true })

  return (
    <div className={className}>
      {label && (
        <p className="font-medium mb-2">
          {label} {required && <RequiredSymbol />}
        </p>
      )}

      <div className="relative">
        <Input className="h-12 text-md" {...register(name)} {...props} />
        {value && <ClearButton onClick={onClickClear} />}
        {masked !== undefined && setMasked && (
          <button
            type="button"
            onClick={setMasked}
            className="absolute right-10 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
          >
            {masked ? <Eye size={20} /> : <EyeOff size={20} />}
          </button>
        )}
      </div>
      {errorText && <ErrorText text={errorText} className="mt-2" />}
    </div>
  )
}

export default FormInput

// <button type="button" onClick={() => setMasked} aria-pressed={!masked}>
//   {masked ? 'Показать' : 'Скрыть'}
// </button>