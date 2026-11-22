import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import { updateSettings } from '#/services/settings-service'

export function useUpdateSettingsMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateSettings,
    onSuccess: (settings) => {
      queryClient.setQueryData(queryKeys.settings, settings)
    },
  })
}
