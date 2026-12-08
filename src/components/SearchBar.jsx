function SearchBar({ value, onChange }) {
  return (
    <div className="search-wrap">
      <svg viewBox="0 0 20 20" aria-hidden="true">
        <circle cx="8.8" cy="8.8" r="5.8" />
        <path d="m13.2 13.2 4 4" />
      </svg>
      <input
        type="search"
        aria-label="Search contacts by name"
        placeholder="Find someone by name..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button
          className="clear-search"
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          ×
        </button>
      )}
    </div>
  );
}

export default SearchBar;
