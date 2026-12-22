import { useMutation, useQueryClient } from '@tanstack/react-query'

import { checkExercise } from '@/api/generated/sdk.gen'

import { unitAnswersQuery } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.consts'
import { applyCheck } from '@/hooks/api/exercises/useUnitAnswers/useUnitAnswers.utils'

export const useCheckExercise = (bookId: string, unitNumber: number, saveChanges: () => Promise<void>) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (exerciseId: string) => {
      await saveChanges()
      return checkExercise({ path: { bookId, exerciseId } })
    },
    onSuccess: (check) =>
      queryClient.setQueryData(
        unitAnswersQuery(bookId, unitNumber).queryKey,
        (current) => current && applyCheck(current, check),
      ),
  })
}
