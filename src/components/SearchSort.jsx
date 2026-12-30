function SearchSort({ search, setSearch, sortBy, setSortBy }) {
  return (
    <div className="search-sort">
      <div className="search-box">
        <span>⌕</span>

        <input
          type="text"
          placeholder="Search tasks..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="sort-box">
        <label htmlFor="sort">Sort by:</label>

        <select
          id="sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="date">Due Date</option>
          <option value="priority">Priority</option>
        </select>
      </div>
    </div>
  );
}

export default SearchSort;