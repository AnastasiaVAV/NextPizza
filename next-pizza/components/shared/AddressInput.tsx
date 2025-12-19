'use client'

import React from 'react'
import { AddressSuggestions } from 'react-dadata'
import 'react-dadata/dist/react-dadata.css'

interface Props {
  onChange?: (value?: string) => void;
}

const AddressInput: React.FC<Props> = ({ onChange }) => {
  return (
    <AddressSuggestions
      token="2fc2b59b9a5355a2835391451d4e135997174247"
      onChange={(data) => onChange?.(data?.value)}
    />
  )
}

export default AddressInput
