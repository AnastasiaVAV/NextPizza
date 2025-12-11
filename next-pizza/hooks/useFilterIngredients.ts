import { Ingredient } from '@prisma/client'
import { useSet } from 'react-use'

interface ReturnProps {
  selectedIngredients: Set<string>
  onAddId: (id: string) => void
}

export const useFilterIngredients = (values: string[] = []): ReturnProps => {
  const [selectedIds, { toggle }] = useSet(new Set<string>(values))

  return {
    selectedIngredients: selectedIds,
    onAddId: toggle,
  }
}