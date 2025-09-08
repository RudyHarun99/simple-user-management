type Props = {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export default function Pagination({
  page,
  totalPages,
  onChange
}: Props) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <div className="mt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div className="text-sm text-gray-600">Page {page} of {totalPages}</div>
      <div className="flex items-center gap-2 flex-wrap">
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onChange(Math.max(1, page - 1))}
          disabled={page <= 1}
        >Prev</button>
        <div className="flex items-center gap-1">
          {pages.map((n) => (
            <button
              key={n}
              onClick={() => onChange(n)}
              className={`min-w-8 px-3 py-1 border rounded ${n === page ? 'bg-gray-600 text-white border-gray-600' : 'bg-white text-gray-800 hover:bg-gray-50'}`}
            >
              {n}
            </button>
          ))}
        </div>
        <button
          className="px-3 py-1 border rounded disabled:opacity-50"
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          disabled={page >= totalPages}
        >Next</button>
      </div>
    </div>
  )
}
