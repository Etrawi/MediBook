import { Modal as BSModal, Button } from 'react-bootstrap'
import type { ModalProps } from '../../types/components'
import styles from './Modal.module.css'

export function Modal({ show, onClose, title, children }: ModalProps) {
  return (
    <BSModal show={show} onHide={onClose} aria-labelledby="modal-title">
      <BSModal.Header closeButton>
        <BSModal.Title id="modal-title">{title}</BSModal.Title>
      </BSModal.Header>
      <BSModal.Body>{children}</BSModal.Body>
      <BSModal.Footer className={styles.footer}>
        <Button variant="secondary" onClick={onClose} className={styles.closeBtn}>
          Close
        </Button>
      </BSModal.Footer>
    </BSModal>
  )
}
