type Props = { message: string }

export default function SuccessMessage({ message }: Props) {
  if (!message) return null
  return (
    <div className="p-3 rounded-md bg-green-50 border border-green-200 text-green-800">
      {message}
    </div>
  )
}
