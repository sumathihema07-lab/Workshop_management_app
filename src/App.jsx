import { useMemo, useRef, useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import ParticipantList from "./components/ParticipantList";
import ConfirmationScreen from "./components/ConfirmationScreen";
import Toast from "./components/Toast";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { WORKSHOP_NAMES } from "./constants/workshops";
import styles from "./App.module.css";

function App() {
  const [participants, setParticipants] = useLocalStorage("workshopParticipants", []);
  const [confirmedParticipant, setConfirmedParticipant] = useState(null);
  const [toast, setToast] = useState(null);
  const listRef = useRef(null);

  const totalSeats = WORKSHOP_NAMES.length * 50;
  const reservedSeats = useMemo(
    () => participants.reduce((sum, participant) => sum + Number(participant.count || 0), 0),
    [participants]
  );

  const showToast = (message, type = "success") => {
    setToast({ id: Date.now(), message, type });
  };

  const addParticipant = (participant) => {
    setParticipants((current) => [...current, participant]);
    setConfirmedParticipant(participant);
    showToast("Registration saved successfully.", "success");
  };

  const removeParticipant = (participantId) => {
    setParticipants((current) => current.filter((participant) => participant.id !== participantId));
    showToast("Participant removed.", "warning");
  };

  const scrollToParticipants = () => {
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className={styles.appShell}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.brandMark} aria-hidden="true">
            WR
          </div>
          <div>
            <h1>Workshop Registration</h1>
            <p>Reserve seats, confirm details, and manage participants in one focused workspace.</p>
          </div>
        </div>
      </header>

      <main className={styles.main}>
        {confirmedParticipant ? (
          <ConfirmationScreen
            participant={confirmedParticipant}
            onRegisterAnother={() => setConfirmedParticipant(null)}
            onViewParticipants={scrollToParticipants}
          />
        ) : (
          <section className={styles.registrationGrid} aria-label="Registration workspace">
            <RegistrationForm
              participants={participants}
              onAddParticipant={addParticipant}
              onDuplicate={(workshopName) =>
                showToast(`Already registered for ${workshopName}.`, "warning")
              }
            />
            <aside className={styles.statsPanel} aria-label="Registration statistics">
              <p className={styles.kicker}>Live capacity</p>
              <strong>{Math.max(totalSeats - reservedSeats, 0)}</strong>
              <span>spots available across all workshops</span>
              <div className={styles.statList}>
                <div>
                  <b>{participants.length}</b>
                  <span>Total registrations</span>
                </div>
                <div>
                  <b>{reservedSeats}</b>
                  <span>Reserved seats</span>
                </div>
              </div>
            </aside>
          </section>
        )}

        <section ref={listRef} className={styles.listSection}>
          <ParticipantList participants={participants} onRemoveParticipant={removeParticipant} />
        </section>
      </main>

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}

export default App;
