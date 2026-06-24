import PropTypes from "prop-types";
import { WORKSHOP_NAMES } from "../constants/workshops";
import styles from "./SearchFilterBar.module.css";

function SearchFilterBar({ searchTerm, workshopFilter, onSearchChange, onWorkshopChange }) {
  return (
    <div className={styles.filterBar} aria-label="Participant filters">
      <label>
        <span>Search</span>
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Name or email"
        />
      </label>
      <label>
        <span>Workshop</span>
        <select value={workshopFilter} onChange={(event) => onWorkshopChange(event.target.value)}>
          <option value="All">All workshops</option>
          {WORKSHOP_NAMES.map((workshopName) => (
            <option key={workshopName} value={workshopName}>
              {workshopName}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}

SearchFilterBar.propTypes = {
  searchTerm: PropTypes.string.isRequired,
  workshopFilter: PropTypes.string.isRequired,
  onSearchChange: PropTypes.func.isRequired,
  onWorkshopChange: PropTypes.func.isRequired
};

export default SearchFilterBar;
