import Button from './Button'
import type { User } from '../types/user'

type Props = {
  users: User[]
  onEdit: (user: User) => void
  onDelete: (id: number) => void
  isDeleting?: boolean
}

export default function UserTable({
  users,
  onEdit,
  onDelete,
  isDeleting
}: Props) {
  return (
    <div className="overflow-x-auto rounded-md border bg-white mx-2 sm:mx-0">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-50">
          <tr>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-gray-700">ID</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-gray-700">Name</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-gray-700 hidden sm:table-cell">Email</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-gray-700 hidden sm:table-cell">Company</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-xs sm:text-sm font-medium text-gray-700">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {users.map((u) => (
            <tr key={u.id} className="hover:bg-gray-50">
              <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-900 text-center">{u.id}</td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-900 text-center">{u.name}</td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 text-center hidden sm:table-cell">{u.email}</td>
              <td className="px-2 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-gray-700 text-center hidden sm:table-cell">{u.company?.name ?? '-'}</td>
              <td className="px-2 sm:px-4 py-2 sm:py-3">
                <div className="flex items-center gap-2 sm:gap-3 justify-center">
                  <Button onClick={() => onEdit(u)} variant="primary">Edit</Button>
                  <Button onClick={() => onDelete(u.id)} disabled={isDeleting} variant="danger">Delete</Button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
