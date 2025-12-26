'use client'

import React from 'react'
import Title from './Title'
import { Input, RangeSlider } from '../ui'
import CheckboxFiltersGroup from './CheckboxFiltersGroup'
import { useIngredients, useFilters, useQueryFilters } from '@/hooks'
import { useTranslations } from 'next-intl'

interface Props {
  className?: string
}

const Filters: React.FC<Props> = ({ className }) => {
  const { ingredients, loading } = useIngredients()
  const filters = useFilters()
  useQueryFilters(filters)
  const t = useTranslations('filters')

  const items = ingredients.map(ingredient => ({
    text: ingredient.name,
    value: String(ingredient.id),
  }))

  return (
    <div className={className}>
      <Title text={t('title')} size='sm' className='font-bold mb-5' />

      {/* Type */}
      <CheckboxFiltersGroup
        title={t('type.title')}
        name="pizzaTypes"
        className="mb-5"
        onClickCheckbox={filters.setPizzaTypes}
        selected={filters.pizzaTypes}
        items={[
          { text: t('type.thin'), value: '1' },
          { text: t('type.traditional'), value: '2' },
        ]}
      />

      {/* Size */}
      <CheckboxFiltersGroup
        title={t('size.title')}
        name="sizes"
        className="mb-5"
        onClickCheckbox={filters.setSizes}
        selected={filters.sizes}
        items={[
          { text: t('size.small'), value: '20' },
          { text: t('size.medium'), value: '30' },
          { text: t('size.large'), value: '40' },
        ]}
      />

      {/* Price */}
      <div className="mt-5 border-y border-y-neutral-100 py-6 pb-7">
        <p className="font-bold mb-3">{t('price')}</p>
        <div className="flex gap-3 mb-5">
          <Input 
            type="number" 
            min={0} 
            max={1000} 
            value={String(filters.prices.priceFrom)} 
            placeholder="0" 
            onChange={e => filters.updatePrice('priceFrom', Number(e.target.value))}
          />
          <Input 
            type="number" 
            min={100} 
            max={1000} 
            value={String(filters.prices.priceTo)} 
            placeholder="1000" 
            onChange={e => filters.updatePrice('priceTo', Number(e.target.value))}
          />
        </div>
        <RangeSlider 
          min={0} 
          max={1000} 
          step={10} 
          value={[filters.prices.priceFrom || 0, filters.prices.priceTo || 1000]} 
          onValueChange={([priceFrom, priceTo]) => filters.setPrices({ priceFrom, priceTo })}
        />
      </div>

      {/* Ingredients */}
      <CheckboxFiltersGroup
        className="mt-5"
        name='ingredients'
        title={t('ingredients.title')}
        limit={6}
        loading={loading}
        defaultItems={items.slice(0, 6)}
        items={items}
        onClickCheckbox={filters.setSelectedIngredients}
        selected={filters.selectedIngredients}
      />
    </div>
  )
}

export default Filters