import { useMutation, useQueryClient } from '@tanstack/react-query'
import { queryKeys } from '#/hooks/queries/query-keys'
import {
  changePassword,
  login,
  logout,
  updateProfile,
} from '#/services/auth-service'
import type { AdminSession, AdminUser } from '#/types/admin'

export function useLoginMutation() {
  const queryClient = useQueryClient() 
  return useMutation({
    mutationFn: login,
    onSuccess: (session) => {
      queryClient.setQueryData(queryKeys.session, session)
    },
  })
}

export function useLogoutMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: logout,
    onSuccess: () => {
      queryClient.clear()
    },
  })
}

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: updateProfile,
    onSuccess: (user: AdminUser) => {
      queryClient.setQueryData<AdminSession | null>(
        queryKeys.session,
        (current) =>
          current ? { ...current, user } : current,
      )
    },
  })
}

export function useChangePasswordMutation() {
  return useMutation({ mutationFn: changePassword })
}
