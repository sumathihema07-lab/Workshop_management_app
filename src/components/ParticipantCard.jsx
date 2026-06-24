import { useState } from "react";
import PropTypes from "prop-types";
import styles from "./ParticipantCard.module.css";

function truncateText(text, maxLength = 92) {
  if (!text) {
    return "No special requirements";
  }

  return text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;
}

function ParticipantCard({ participant, onRemove }) {
  const [isConfirming, setIsConfirming] = useState(false);

  return (
    <article className={styles.card}>
      <div className={styles.cardHeader}>
        <div>
          <h3>{participant.fullName}</h3>
          <p>{participant.email}</p>
        </div>
        <span>{participant.count} seats</span>
      </div>

      <dl className={styles.detailGrid}>
        <div>
          <dt>Workshop</dt>
          <dd>{participant.workshopName}</dd>
        </div>
        <div>
          <dt>Date</dt>
          <dd>{participant.preferredDate}</dd>
        </div>
        <div className={styles.fullRow}>
          <dt>Special Requirements</dt>
          <dd>{truncateText(participant.specialRequirements)}</dd>
        </div>
      </dl>

      {isConfirming ? (
        <div className={styles.confirmRow} role="group" aria-label={`Confirm removal of ${participant.fullName}`}>
          <span>Remove this entry?</span>
          <button type="button" onClick={() => onRemove(participant.id)}>
            Yes
          </button>
          <button type="button" onClick={() => setIsConfirming(false)}>
            No
          </button>
        </div>
      ) : (
        <button
          className={styles.removeButton}
          type="button"
          title="Ask before removing this participant"
          onClick={() => setIsConfirming(true)}
        >
          Remove
        </button>
      )}
    </article>
  );
}

ParticipantCard.propTypes = {
  participant: PropTypes.shape({
    id: PropTypes.string.isRequired,
    fullName: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    workshopName: PropTypes.string.isRequired,
    preferredDate: PropTypes.string.isRequired,
    count: PropTypes.number.isRequired,
    specialRequirements: PropTypes.string
  }).isRequired,
  onRemove: PropTypes.func.isRequired
};

export default ParticipantCard;
