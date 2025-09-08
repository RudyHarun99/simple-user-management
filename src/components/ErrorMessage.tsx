type Props = { message?: string }

export default function ErrorMessage({ message }: Props) {
  return (
    <div className="p-4 rounded-md bg-red-50 border border-red-200 text-red-800">
      {message || 'Something went wrong'}
    </div>
  )
}
