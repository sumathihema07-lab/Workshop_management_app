import PropTypes from "prop-types";
import styles from "./FormField.module.css";

function FormField({
  id,
  label,
  error,
  hint,
  isFocused,
  children,
  counter,
  counterTone = "neutral",
  delayIndex = 0
}) {
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;

  return (
    <div className={styles.field} style={{ animationDelay: `${delayIndex * 80}ms` }}>
      <label htmlFor={id}>{label}</label>
      {children}
      <div className={styles.metaRow}>
        <span id={error ? errorId : helpId} className={error ? styles.error : styles.hint}>
          {error || (isFocused ? hint : "")}
        </span>
        {counter ? (
          <span className={`${styles.counter} ${styles[counterTone]}`}>{counter}</span>
        ) : null}
      </div>
    </div>
  );
}

FormField.propTypes = {
  id: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  error: PropTypes.string,
  hint: PropTypes.string,
  isFocused: PropTypes.bool,
  children: PropTypes.node.isRequired,
  counter: PropTypes.string,
  counterTone: PropTypes.oneOf(["neutral", "warning", "danger"]),
  delayIndex: PropTypes.number
};

export default FormField;
