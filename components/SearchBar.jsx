"use client";

export default function SearchBar({
  search,
  setSearch,
}) {
  return (
    <div className="search-box">

      <div className="search-input">

        <span className="search-icon">
          🔍
        </span>

        <input
          type="text"
          value={search}
          onChange={(event) =>
            setSearch(event.target.value)
          }
          placeholder="Search tasks..."
          aria-label="Search tasks"
        />

      </div>

    </div>
  );
}