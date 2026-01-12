'use client'

import { Input } from '@/components/ui'
import React from 'react'

interface Props extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  required?: boolean;
  className?: string;
}

const CheckoutEmailInput: React.FC<Props> = ({ className, ...props }) => {

  return (
    <div className={className}>
      <div className="relative">
        <Input className="h-12 text-md" disabled type='password' value='**********' {...props} />
      </div>
    </div>
  )
}

export default CheckoutEmailInput