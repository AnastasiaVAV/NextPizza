import { Container, Filters, ProductsGroupList, ScrollToTop, Stories, Title, TopBar } from '@/components/shared'
import { findPizzas } from '@/lib'
import { GetSearchParams } from '@/lib/findPizzas'
import { Suspense } from 'react'

export default async function Home (
  { searchParams }: { searchParams: Promise<GetSearchParams> },
) {
  const params = await searchParams
  const categories = await findPizzas(params)
  
  return (
    <>
      <div className='mx-10'>
        <Container className='mt-10'>
          <Title text='Все пиццы' size='lg' className='font-extrabold' />
        </Container>
      </div>
      

      <TopBar categories={categories.filter(category => category.products.length > 0)} />

      <Stories />

      <div className='mx-10'>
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
      </div>
      <ScrollToTop />
    </>
  )
}
