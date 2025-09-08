export type Company = { name: string }

export type User = {
  id: number
  name: string
  email: string
  company?: Company
}

export type CreateUserFormPayload = {
  name: string
  email: string
  companyName: string
}

export type UpdateUserFormPayload = {
  id: number
  name: string
  email: string
  companyName: string
}
