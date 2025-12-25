import { cn } from '@/lib/utils'

interface Props {
  src: string
  alt?: string
  className?: string
}

export const CartItemDetailsImage: React.FC<Props> = ({ src, alt = 'cart item', className }) => {
  return <img className={cn('w-[60px] h-[60px]', className)} src={src} alt={alt} />
}
