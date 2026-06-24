import { useEffect } from "react";
import PropTypes from "prop-types";
import styles from "./Toast.module.css";

function Toast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = window.setTimeout(onDismiss, 3000);
    return () => window.clearTimeout(timer);
  }, [toast, onDismiss]);

  if (!toast) {
    return null;
  }

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`} role="status" aria-live="polite">
      <span>{toast.message}</span>
      <button type="button" onClick={onDismiss} aria-label="Dismiss notification">
        x
      </button>
    </div>
  );
}

Toast.propTypes = {
  toast: PropTypes.shape({
    id: PropTypes.number.isRequired,
    message: PropTypes.string.isRequired,
    type: PropTypes.oneOf(["success", "warning"]).isRequired
  }),
  onDismiss: PropTypes.func.isRequired
};

export default Toast;
