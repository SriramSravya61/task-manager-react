function FilterTabs({ filter, setFilter, remaining }) {
  const filters = ["All", "Active", "Completed"];

  return (
    <div className="filter-section">
      <div className="filter-tabs">
        {filters.map((item) => (
          <button
            key={item}
            className={filter === item ? "filter-btn active" : "filter-btn"}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <p className="task-counter">
        {remaining} {remaining === 1 ? "task" : "tasks"} left
      </p>
    </div>
  );
}

export default FilterTabs;