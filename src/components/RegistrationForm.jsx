import { useMemo, useRef, useState } from "react";
import PropTypes from "prop-types";
import FormField from "./FormField";
import { getWorkshopCapacity, WORKSHOP_NAMES } from "../constants/workshops";
import { useFormValidation } from "../hooks/useFormValidation";
import styles from "./RegistrationForm.module.css";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  workshopName: WORKSHOP_NAMES[0],
  preferredDate: "",
  count: "1",
  specialRequirements: ""
};

const todayString = () => new Date().toISOString().split("T")[0];

const schema = {
  fullName: [(value) => (!value.trim() ? "Full name is required." : "")],
  email: [
    (value) => (!value.trim() ? "Email address is required." : ""),
    (value) => (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? "Enter a valid email address." : "")
  ],
  phone: [
    (value) => (!value.trim() ? "Phone number is required." : ""),
    (value) => (!/^\d{10}$/.test(value) ? "Phone must be exactly 10 digits." : "")
  ],
  workshopName: [(value) => (!value ? "Choose a workshop." : "")],
  preferredDate: [
    (value) => (!value ? "Preferred date is required." : ""),
    (value) => (value < todayString() ? "Date must be today or in the future." : "")
  ],
  count: [
    (value) => (!value ? "Participant count is required." : ""),
    (value) => (Number(value) < 1 || Number(value) > 10 ? "Choose between 1 and 10 participants." : "")
  ],
  specialRequirements: [
    (value) => (value.length > 300 ? "Special requirements must be 300 characters or fewer." : "")
  ]
};

function RegistrationForm({ participants, onAddParticipant, onDuplicate }) {
  const [formValues, setFormValues] = useState(initialForm);
  const [focusedField, setFocusedField] = useState("");
  const [duplicateMessage, setDuplicateMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const formRef = useRef(null);
  const { errors, validateForm, handleBlur, clearErrors } = useFormValidation(schema);

  const reservedForWorkshop = useMemo(
    () =>
      participants
        .filter((participant) => participant.workshopName === formValues.workshopName)
        .reduce((sum, participant) => sum + Number(participant.count || 0), 0),
    [participants, formValues.workshopName]
  );

  const spotsAvailable = Math.max(getWorkshopCapacity(formValues.workshopName) - reservedForWorkshop, 0);
  const specialCount = formValues.specialRequirements.length;
  const counterTone = specialCount > 300 ? "danger" : specialCount > 250 ? "warning" : "neutral";

  const updateField = (event) => {
    const { name, value } = event.target;
    setFormValues((current) => ({ ...current, [name]: value }));
    setDuplicateMessage("");
  };

  const resetForm = () => {
    setFormValues(initialForm);
    setDuplicateMessage("");
    clearErrors();
    formRef.current?.querySelector("input, select, textarea")?.focus();
  };

  const submitForm = (event) => {
    event.preventDefault();
    const validation = validateForm(formValues);

    if (!validation.isValid) {
      setShakeKey((key) => key + 1);
      return;
    }

    const duplicate = participants.some(
      (participant) =>
        participant.email.toLowerCase() === formValues.email.trim().toLowerCase() &&
        participant.workshopName === formValues.workshopName
    );

    if (duplicate) {
      const message = `You are already registered for ${formValues.workshopName} with this email address.`;
      setDuplicateMessage(message);
      onDuplicate(formValues.workshopName);
      setShakeKey((key) => key + 1);
      return;
    }

    setIsSubmitting(true);

    window.setTimeout(() => {
      const participant = {
        id: crypto.randomUUID(),
        fullName: formValues.fullName.trim(),
        email: formValues.email.trim(),
        phone: formValues.phone.trim(),
        workshopName: formValues.workshopName,
        preferredDate: formValues.preferredDate,
        count: Number(formValues.count),
        specialRequirements: formValues.specialRequirements.trim(),
        createdAt: new Date().toISOString()
      };

      onAddParticipant(participant);
      setIsSubmitting(false);
      resetForm();
    }, 800);
  };

  return (
    <form
      ref={formRef}
      key={shakeKey}
      className={`${styles.form} ${shakeKey ? styles.shake : ""}`}
      onSubmit={submitForm}
      noValidate
    >
      <div className={styles.formHeader}>
        <div>
          <p>New registration</p>
          <h2>Reserve workshop seats</h2>
        </div>
        <span className={styles.spotsBadge}>{spotsAvailable} spots available</span>
      </div>

      {duplicateMessage ? (
        <div className={styles.warningBanner} role="alert">
          {duplicateMessage}
        </div>
      ) : null}

      <FormField
        id="fullName"
        label="Full Name"
        error={errors.fullName}
        hint="Use the participant's official name."
        isFocused={focusedField === "fullName"}
        delayIndex={0}
      >
        <input
          id="fullName"
          name="fullName"
          value={formValues.fullName}
          onChange={updateField}
          onFocus={() => setFocusedField("fullName")}
          onBlur={() => handleBlur("fullName", formValues)}
          required
        />
      </FormField>

      <FormField
        id="email"
        label="Email Address"
        error={errors.email}
        hint="This email uniquely identifies the registration."
        isFocused={focusedField === "email"}
        delayIndex={1}
      >
        <input
          id="email"
          name="email"
          type="email"
          value={formValues.email}
          onChange={updateField}
          onFocus={() => setFocusedField("email")}
          onBlur={() => handleBlur("email", formValues)}
          required
        />
      </FormField>

      <FormField
        id="phone"
        label="Phone Number"
        error={errors.phone}
        hint="Enter 10 digits without spaces or country code."
        isFocused={focusedField === "phone"}
        delayIndex={2}
      >
        <input
          id="phone"
          name="phone"
          type="tel"
          inputMode="numeric"
          maxLength="10"
          value={formValues.phone}
          onChange={(event) =>
            updateField({ target: { name: "phone", value: event.target.value.replace(/\D/g, "") } })
          }
          onFocus={() => setFocusedField("phone")}
          onBlur={() => handleBlur("phone", formValues)}
          required
        />
      </FormField>

      <div className={styles.twoColumn}>
        <FormField
          id="workshopName"
          label="Workshop Name"
          error={errors.workshopName}
          hint="Only duplicate registrations for the same workshop are blocked."
          isFocused={focusedField === "workshopName"}
          delayIndex={3}
        >
          <select
            id="workshopName"
            name="workshopName"
            value={formValues.workshopName}
            onChange={updateField}
            onFocus={() => setFocusedField("workshopName")}
            onBlur={() => handleBlur("workshopName", formValues)}
          >
            {WORKSHOP_NAMES.map((workshopName) => (
              <option key={workshopName} value={workshopName}>
                {workshopName}
              </option>
            ))}
          </select>
        </FormField>

        <FormField
          id="preferredDate"
          label="Preferred Date"
          error={errors.preferredDate}
          hint="Today or any future date is allowed."
          isFocused={focusedField === "preferredDate"}
          delayIndex={4}
        >
          <input
            id="preferredDate"
            name="preferredDate"
            type="date"
            min={todayString()}
            value={formValues.preferredDate}
            onChange={updateField}
            onFocus={() => setFocusedField("preferredDate")}
            onBlur={() => handleBlur("preferredDate", formValues)}
            required
          />
        </FormField>
      </div>

      <FormField
        id="count"
        label="Number of Participants"
        error={errors.count}
        hint="Reserve between 1 and 10 seats."
        isFocused={focusedField === "count"}
        delayIndex={5}
      >
        <input
          id="count"
          name="count"
          type="number"
          min="1"
          max="10"
          value={formValues.count}
          onChange={updateField}
          onFocus={() => setFocusedField("count")}
          onBlur={() => handleBlur("count", formValues)}
          required
        />
      </FormField>

      <FormField
        id="specialRequirements"
        label="Special Requirements"
        error={errors.specialRequirements}
        hint="Share accessibility, dietary, or equipment needs."
        isFocused={focusedField === "specialRequirements"}
        counter={`${specialCount}/300`}
        counterTone={counterTone}
        delayIndex={6}
      >
        <textarea
          id="specialRequirements"
          name="specialRequirements"
          maxLength="320"
          value={formValues.specialRequirements}
          onChange={updateField}
          onFocus={() => setFocusedField("specialRequirements")}
          onBlur={() => handleBlur("specialRequirements", formValues)}
          rows="4"
        />
      </FormField>

      <button className={styles.submitButton} type="submit" disabled={isSubmitting}>
        {isSubmitting ? <span className={styles.spinner} aria-hidden="true" /> : null}
        {isSubmitting ? "Processing..." : "Confirm Registration"}
      </button>
    </form>
  );
}

RegistrationForm.propTypes = {
  participants: PropTypes.arrayOf(PropTypes.object).isRequired,
  onAddParticipant: PropTypes.func.isRequired,
  onDuplicate: PropTypes.func.isRequired
};

export default RegistrationForm;
