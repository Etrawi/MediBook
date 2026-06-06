import { Form } from 'react-bootstrap'
import type { SearchInputProps } from '../../types/components'

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  ariaLabel = 'Search',
}: SearchInputProps) {
  return (
    <Form.Control
      type="search"
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      aria-label={ariaLabel}
    />
  )
}
