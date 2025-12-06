import './ExpenseFilter.css';

const ExpenseFilter = ({ selectedCategory, onCategoryChange, onSearchChange, searchTerm }) => {
  const categories = ['All', 'Food', 'Travel', 'Shopping', 'Bills', 'Other'];

  return (
    <div className="expense-filter">
      <div className="filter-group">
        <label htmlFor="category-filter">Filter by Category:</label>
        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
        >
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="search-filter">Search by Title:</label>
        <input
          type="text"
          id="search-filter"
          placeholder="Search expenses..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>
    </div>
  );
};

export default ExpenseFilter;

