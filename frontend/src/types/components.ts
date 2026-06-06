import type { ReactNode } from 'react'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'

export interface ModalProps {
  show: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export type IconButtonVariant =
  | 'primary'
  | 'secondary'
  | 'danger'
  | 'outline-primary'
  | 'outline-danger'

export interface IconButtonProps {
  icon: IconDefinition
  onClick: () => void
  variant?: IconButtonVariant
  label?: string
  ariaLabel: string
}

export interface SearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  ariaLabel?: string
}
