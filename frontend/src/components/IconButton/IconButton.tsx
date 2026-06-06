import { Button } from 'react-bootstrap'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconButtonProps } from '../../types/components'
import styles from './IconButton.module.css'

export function IconButton({
  icon,
  onClick,
  variant = 'outline-primary',
  label,
  ariaLabel,
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      size="sm"
      onClick={onClick}
      aria-label={ariaLabel}
      className={`${styles.button} ${label ? styles.buttonWithLabel : ''} me-1`}
    >
      <FontAwesomeIcon icon={icon} />
      {label}
    </Button>
  )
}
