import { useMemo, useState } from 'react'
import {
  useUsers,
  useCreateUser,
  useDeleteUser,
  useUpdateUser
} from './api/users'
import type { User } from './types/user'
import type { UserFormValues } from './components/UserForm'
import Modal from './components/Modal'
import UserForm from './components/UserForm'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import Button from './components/Button'
import Search from './components/Search'
import UserTable from './components/UserTable'
import Pagination from './components/Pagination'
import SuccessMessage from './components/SuccessMessage'
import { useTemporaryMessage } from './hooks/useTemporaryMessage'

function App() {
  const { data: users = [], isLoading, isError, error } = useUsers()
  const createUser = useCreateUser()
  const deleteUser = useDeleteUser()
  const updateUser = useUpdateUser()

  const [isAddOpen, setIsAddOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const pageSize = 5

  const [editingId, setEditingId] = useState<number | null>(null)
  const [editName, setEditName] = useState('')
  const [editEmail, setEditEmail] = useState('')
  // Provide current company name to the form
  const [editCompany, setEditCompany] = useState('')
  const { message, setMessage } = useTemporaryMessage()

  const filtered = useMemo(() => {
    const s = search.trim().toLowerCase()
    const list = s
      ? users.filter(u => u.name.toLowerCase().includes(s))
      : users
    const start = (page - 1) * pageSize
    return {
      total: list.length,
      items: list.slice(start, start + pageSize),
    }
  }, [users, search, page])

  const totalPages = Math.max(1, Math.ceil(filtered.total / pageSize))

  function handleAdd(values: UserFormValues) {
    createUser.mutate(values, {
      onSuccess: (data) => {
        setIsAddOpen(false)
        setMessage(data?.message || 'User created successfully')
      }
    })
  }

  function startEdit(u: User) {
    setEditingId(u.id)
    setEditName(u.name)
    setEditEmail(u.email)
    // Provide current company name to the form
    setEditCompany(u.company?.name ?? '')
  }

  function cancelEdit() {
    setEditingId(null)
    setEditName('')
    setEditEmail('')
    setEditCompany('')
  }

  function saveEdit(id: number, values: UserFormValues) {
    const { name, email, companyName } = values
    if (!name || !email) return
    updateUser.mutate({
      id,
      name,
      email,
      companyName
    }, {
      onSuccess: (data) => {
        cancelEdit()
        setMessage(data?.message || 'User updated successfully')
      }
    })
  }

  function handleDelete(id: number) {
    deleteUser.mutate(id, {
      onSuccess: (data) => {
        setMessage(data?.message || 'User deleted successfully')
      }
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <h1 className="text-xl sm:text-2xl font-semibold text-gray-900 mb-6">User Management</h1>

        <div className="mb-6">
          <Button
            onClick={() => setIsAddOpen(true)}
            variant="primary"
          >Add User</Button>
        </div>

        <div className="mb-4 flex items-center gap-3">
          <Search
            value={search}
            onChange={(v) => { setSearch(v); setPage(1) }}
            placeholder="Search by name..." />
        </div>

        {isLoading && <LoadingSpinner />}
        {isError && <ErrorMessage message={(error as any)?.message ?? 'Error loading users'} />}
        {message && (
          <div className="my-3">
            <SuccessMessage message={message} />
          </div>
        )}
        
        {!isLoading && !isError && (
          <UserTable
            users={filtered.items}
            onEdit={startEdit}
            onDelete={handleDelete}
            isDeleting={deleteUser.isPending}
          />
        )}

        <Pagination
          page={page}
          totalPages={totalPages}
          onChange={setPage} />
        
      </div>
      <Modal open={isAddOpen} onClose={() => setIsAddOpen(false)} title="Add User">
        <UserForm
          onSubmit={handleAdd}
          pending={createUser.isPending}
          submitLabel="Add"
          onCancel={() => setIsAddOpen(false)} />
      </Modal>

      <Modal open={editingId !== null} onClose={cancelEdit} title="Edit User">
        <UserForm
          initial={{ name: editName, email: editEmail, companyName: editCompany }}
          onSubmit={(values) => saveEdit(editingId!, values)}
          pending={updateUser.isPending}
          submitLabel="Save"
          onCancel={cancelEdit}
        />
      </Modal>
    </div>
  )
}

export default App
