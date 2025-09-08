import { useState, useEffect } from 'react'
import Button from './Button'

export type UserFormValues = {
  name: string;
  email: string;
  companyName: string;
}

type UserFormProps = {
  initial?: UserFormValues
  submitLabel?: string
  onSubmit: (values: UserFormValues) => void
  onCancel?: () => void
  pending?: boolean
}

export default function UserForm({
  initial,
  submitLabel = 'Save',
  onSubmit,
  onCancel,
  pending
}: UserFormProps) {
  const [name, setName] = useState(initial?.name ?? '')
  const [email, setEmail] = useState(initial?.email ?? '')
  const [companyName, setCompanyName] = useState(initial?.companyName ?? '')

  useEffect(() => {
    setName(initial?.name ?? '')
    setEmail(initial?.email ?? '')
    setCompanyName(initial?.companyName ?? '')
  }, [initial?.name, initial?.email, initial?.companyName])

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name || !email) return
    onSubmit({ name, email, companyName })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="space-y-1">
        <label className="text-sm text-gray-700">Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Name"
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm text-gray-700">Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Email"
        />
      </div>
      <div className="space-y-1">
        <label className="text-sm text-gray-700">Company Name</label>
        <input
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Company Name"
        />
      </div>
      <div className="flex justify-end gap-2 pt-2">
        {onCancel && (
          <Button type="button" onClick={onCancel} variant="danger">Cancel</Button>
        )}
        <Button type="submit" disabled={pending} variant="primary">
          {pending ? 'Saving...' : submitLabel}
        </Button>
      </div>
    </form>
  )
}
