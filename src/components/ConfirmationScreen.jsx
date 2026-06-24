import { useEffect, useRef } from "react";
import PropTypes from "prop-types";
import styles from "./ConfirmationScreen.module.css";

function ConfirmationScreen({ participant, onRegisterAnother, onViewParticipants }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const focusableSelector = "button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";
    const panel = panelRef.current;
    const focusableElements = Array.from(panel.querySelectorAll(focusableSelector));

    focusableElements[0]?.focus();

    const trapFocus = (event) => {
      if (event.key !== "Tab" || focusableElements.length === 0) {
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    panel.addEventListener("keydown", trapFocus);
    return () => panel.removeEventListener("keydown", trapFocus);
  }, []);

  return (
    <section ref={panelRef} className={styles.confirmation} tabIndex="-1" aria-labelledby="confirmation-title">
      <div className={styles.checkmark} aria-hidden="true">
        <svg viewBox="0 0 56 56" role="img">
          <circle cx="28" cy="28" r="26" />
          <path d="M17 29.5 24.5 37 40 20" />
        </svg>
      </div>
      <h2 id="confirmation-title">Registration Confirmed!</h2>
      <p className={styles.lede}>The workshop seat reservation has been saved locally.</p>

      <dl className={styles.summaryCard}>
        <div>
          <dt>Name</dt>
          <dd>{participant.fullName}</dd>
        </div>
        <div>
          <dt>Email</dt>
          <dd>{participant.email}</dd>
        </div>
        <div>
          <dt>Phone</dt>
          <dd>{participant.phone}</dd>
        </div>
        <div>
          <dt>Workshop</dt>
          <dd>{participant.workshopName}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{participant.preferredDate}</dd>
        </div>
        <div>
          <dt>Participants</dt>
          <dd>{participant.count}</dd>
        </div>
        <div className={styles.fullRow}>
          <dt>Special Requirements</dt>
          <dd>{participant.specialRequirements || "None shared"}</dd>
        </div>
      </dl>

      <div className={styles.actionRow}>
        <button type="button" onClick={onRegisterAnother}>
          Register Another Person
        </button>
        <button type="button" onClick={onViewParticipants}>
          View All Participants
        </button>
      </div>
    </section>
  );
}

ConfirmationScreen.propTypes = {
  participant: PropTypes.shape({
    fullName: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    phone: PropTypes.string.isRequired,
    workshopName: PropTypes.string.isRequired,
    preferredDate: PropTypes.string.isRequired,
    count: PropTypes.number.isRequired,
    specialRequirements: PropTypes.string
  }).isRequired,
  onRegisterAnother: PropTypes.func.isRequired,
  onViewParticipants: PropTypes.func.isRequired
};

export default ConfirmationScreen;
