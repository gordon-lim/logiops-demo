import { useState, useEffect } from 'react'
import { useDebounce } from '../lib/hooks'

interface SearchInputProps {
  placeholder?: string
  onSearch: (query: string) => void
  debounceMs?: number
}

export default function SearchInput({ placeholder = 'Search...', onSearch, debounceMs = 300 }: SearchInputProps) {
  const [value, setValue] = useState('')
  const debouncedValue = useDebounce(value, debounceMs)

  // Trigger search when debounced value changes
  useEffect(() => {
    onSearch(debouncedValue)
  }, [debouncedValue])

  return (
    <input
      type="text"
      value={value}
      onChange={(e) => setValue(e.target.value)}
      placeholder={placeholder}
      style={{
        padding: '0.5rem 0.75rem',
        border: '1px solid #d1d5db',
        borderRadius: 6,
        fontSize: '0.875rem',
        width: '100%',
        maxWidth: 320,
      }}
    />
  )
}
