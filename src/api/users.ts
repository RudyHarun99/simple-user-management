import {
  useMutation,
  useQuery,
  useQueryClient
} from '@tanstack/react-query'
import { apiClient } from './client'
import type {
  User,
  UpdateUserFormPayload,
  CreateUserFormPayload
} from '../types/user'

export type ApiMessage = { message?: string }
export type ApiResponse<T> = T & ApiMessage

export function useUsers() {
  const qc = useQueryClient()
  return useQuery({
    queryKey: ['users'],
    queryFn: async () => {
      const previous = qc.getQueryData<User[]>(['users'])
      if (previous) return previous
      const { data } = await apiClient.get<User[]>('/users')
      return data
    },
  })
}

export function useCreateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (
      payload: CreateUserFormPayload
    ): Promise<ApiResponse<User>> => {
      const { name, email, companyName } = payload
      const { data } = await apiClient.post<ApiResponse<User>>('/users', {
        name, email, company: { name: companyName }
      })
      return data
    },
    onMutate: async (payload) => {
      await qc.cancelQueries({ queryKey: ['users'] })
      const previous = qc.getQueryData<User[]>(['users'])
      if (previous) {
        const newId = previous.length ? previous[previous.length - 1].id + 1 : 1
        const { name, email, companyName } = payload
        const optimistic: User = {
          id: newId,
          name,
          email,
          company: { name: companyName },
        }
        qc.setQueryData<User[]>(['users'], [...previous, optimistic])
      }
      return { previous }
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) qc.setQueryData(['users'], context.previous)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useUpdateUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({
      id, name, email, companyName
    }: UpdateUserFormPayload): Promise<ApiResponse<User>> => {
      try {
        const existing = await apiClient.get<ApiResponse<User>>(`/users/${id}`)
        if (existing?.data?.id) {
          const { data } = await apiClient.put<ApiResponse<User>>(`/users/${id}`, {
            name, email, company: { name: companyName }
          })
          return data
        }
        return {
          id, name, email, company: {
            name: companyName
          }
        } as ApiResponse<User>
      } catch (err: any) {
        if (err?.response?.status === 404) {
          return {
            id, name, email, company: {
              name: companyName
            }
          } as ApiResponse<User>
        }
        throw err
      }
    },
    onMutate: async (payload) => {
      await qc.cancelQueries({ queryKey: ['users'] })
      const previous = qc.getQueryData<User[]>(['users'])
      if (previous) {
        const { id, name, email, companyName } = payload
        qc.setQueryData<User[]>(['users'], previous.map(u =>
          u.id === id
            ? { ...u, name, email, company: { name: companyName } }
            : u
        ))
      }
      return { previous }
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) qc.setQueryData(['users'], context.previous)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
    },
  })
}

export function useDeleteUser() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: number): Promise<ApiMessage> => {
      const { data } = await apiClient.delete<ApiMessage>(`/users/${id}`)
      return data
    },
    onMutate: async (id: number) => {
      await qc.cancelQueries({ queryKey: ['users'] })
      const previous = qc.getQueryData<User[]>(['users'])
      if (previous) {
        qc.setQueryData<User[]>(['users'], previous.filter(u => u.id !== id))
      }
      return { previous }
    },
    onError: (_err, _variables, context) => {
      if (context?.previous) qc.setQueryData(['users'], context.previous)
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['users'] })
    },
  })
}
