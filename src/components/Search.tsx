type Props = {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function Search({
  value,
  onChange,
  placeholder = 'Search...'
}: Props) {
  return (
    <div className="w-full sm:max-w-sm">
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="px-3 py-2 border rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  )
}
