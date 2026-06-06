import { Spinner } from 'react-bootstrap'
import styles from './LoadingSpinner.module.css'

export function LoadingSpinner() {
  return (
    <div className={styles.wrapper} role="status" aria-label="Loading">
      <Spinner animation="border" className={styles.spinner}>
        <span className="visually-hidden">Loading...</span>
      </Spinner>
    </div>
  );
}

export default LoadingSpinner;
