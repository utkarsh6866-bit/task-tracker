"use client";

const filters = [
  {
    name: "All",
    icon: "📋",
  },
  {
    name: "Completed",
    icon: "✓",
  },
  {
    name: "Pending",
    icon: "◷",
  },
];

export default function FilterButtons({
  filter,
  setFilter,
}) {
  return (
    <div className="filter-buttons">

      {filters.map((item) => (
        <button
          key={item.name}
          type="button"
          className={
            filter === item.name
              ? "active"
              : ""
          }
          onClick={() => setFilter(item.name)}
        >
          <span>{item.icon}</span>

          {item.name}
        </button>
      ))}

    </div>
  );
}