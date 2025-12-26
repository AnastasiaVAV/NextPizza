import { Container, Filters, ProductsGroupList, Stories, Title, TopBar } from '@/components/shared'
import { findPizzas } from '@/lib'
import { GetSearchParams } from '@/lib/findPizzas'
import { Suspense } from 'react'
import { getTranslations } from 'next-intl/server'

export default async function Home (
  { searchParams }: { searchParams: Promise<GetSearchParams> },
) {
  const params = await searchParams
  const categories = await findPizzas(params)

  const t = await getTranslations('root')

  return (
    <>
      <Container className='mt-10'>
        <Title text={t('title')} size='lg' className='font-extrabold' />
      </Container>

      <TopBar categories={categories.filter(category => category.products.length > 0)} />

      <Stories />

      <Container className='mt-10 pb-14'>
        <div className='flex gap-[80px]'>
          {/* Фильтрация */}
          <div className='w-[250px]'>
            <Suspense>
              <Filters />
            </Suspense>
          </div>

          {/* Список товаров */}
          <div className="flex-1">
            <div className="flex flex-col gap-16">
              {categories.map(category => (
                category.products.length > 0 && (
                  <ProductsGroupList
                    key={category.id}
                    title={category.name}
                    items={category.products}
                    categoryId={category.id}
                  />
                )
              ))}
            </div>
          </div>
        </div>
      </Container>
    </>
  )
}
