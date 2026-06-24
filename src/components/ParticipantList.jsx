import { useMemo, useState } from "react";
import PropTypes from "prop-types";
import ParticipantCard from "./ParticipantCard";
import SearchFilterBar from "./SearchFilterBar";
import styles from "./ParticipantList.module.css";

function ParticipantList({ participants, onRemoveParticipant }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [workshopFilter, setWorkshopFilter] = useState("All");

  const filteredParticipants = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    return participants.filter((participant) => {
      const matchesWorkshop =
        workshopFilter === "All" || participant.workshopName === workshopFilter;
      const matchesSearch =
        !normalizedSearch ||
        participant.fullName.toLowerCase().includes(normalizedSearch) ||
        participant.email.toLowerCase().includes(normalizedSearch);

      return matchesWorkshop && matchesSearch;
    });
  }, [participants, searchTerm, workshopFilter]);

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <p>Participant list</p>
          <h2>All registered participants</h2>
        </div>
        <span className={styles.countBadge}>{participants.length} total</span>
      </div>

      <SearchFilterBar
        searchTerm={searchTerm}
        workshopFilter={workshopFilter}
        onSearchChange={setSearchTerm}
        onWorkshopChange={setWorkshopFilter}
      />

      {participants.length === 0 ? (
        <div className={styles.emptyState}>
          <div aria-hidden="true">✓</div>
          <h3>No participants yet</h3>
          <p>New registrations will appear here as soon as they are confirmed.</p>
        </div>
      ) : filteredParticipants.length === 0 ? (
        <div className={styles.emptyState}>
          <div aria-hidden="true">⌕</div>
          <h3>No matching participants</h3>
          <p>Adjust the search or workshop filter to see more registrations.</p>
        </div>
      ) : (
        <div className={styles.cardGrid}>
          {filteredParticipants.map((participant) => (
            <ParticipantCard
              key={participant.id}
              participant={participant}
              onRemove={onRemoveParticipant}
            />
          ))}
        </div>
      )}
    </div>
  );
}

ParticipantList.propTypes = {
  participants: PropTypes.arrayOf(PropTypes.object).isRequired,
  onRemoveParticipant: PropTypes.func.isRequired
};

export default ParticipantList;
