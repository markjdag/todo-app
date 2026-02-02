const FilterBar = ({ filters, onFilterChange, categories }) => {
  return (
    <div className="filter-bar">
      <div className="filter-group">
        <label htmlFor="filter-category">Category:</label>
        <select
          id="filter-category"
          value={filters.category || ''}
          onChange={(e) => onFilterChange('category', e.target.value || null)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-priority">Priority:</label>
        <select
          id="filter-priority"
          value={filters.priority || ''}
          onChange={(e) => onFilterChange('priority', e.target.value || null)}
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="filter-completed">Status:</label>
        <select
          id="filter-completed"
          value={filters.completed === undefined ? '' : filters.completed.toString()}
          onChange={(e) =>
            onFilterChange(
              'completed',
              e.target.value === '' ? undefined : e.target.value === 'true'
            )
          }
        >
          <option value="">All</option>
          <option value="false">Active</option>
          <option value="true">Completed</option>
        </select>
      </div>

      <button
        onClick={() => onFilterChange('reset')}
        className="btn btn-secondary"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default FilterBar;
